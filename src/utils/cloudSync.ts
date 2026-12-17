// Zero-dependency MQTT 3.1.1 (QoS 0 + Retain) over Secure WebSocket (WSS)
// Enables serverless real-time presenter-to-audience sync on GitHub Pages across all devices.

const BROKERS = [
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://broker.emqx.io:8084/mqtt',
];

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function encodeVarInt(value: number): number[] {
  const bytes: number[] = [];
  let x = value;
  do {
    let encoded = x % 128;
    x = Math.floor(x / 128);
    if (x > 0) encoded |= 0x80;
    bytes.push(encoded);
  } while (x > 0);
  return bytes;
}

function encodeString(str: string): Uint8Array<ArrayBuffer> {
  const utf8 = encoder.encode(str);
  const out = new Uint8Array(new ArrayBuffer(2 + utf8.length));
  out[0] = (utf8.length >> 8) & 0xff;
  out[1] = utf8.length & 0xff;
  out.set(utf8, 2);
  return out;
}

function concatBytes(parts: Uint8Array[]): Uint8Array<ArrayBuffer> {
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(new ArrayBuffer(total));
  let offset = 0;
  for (const p of parts) {
    out.set(p, offset);
    offset += p.length;
  }
  return out;
}

function buildPacket(headerByte: number, body: Uint8Array): Uint8Array<ArrayBuffer> {
  const remLen = new Uint8Array(encodeVarInt(body.length));
  const out = new Uint8Array(new ArrayBuffer(1 + remLen.length + body.length));
  out[0] = headerByte;
  out.set(remLen, 1);
  out.set(body, 1 + remLen.length);
  return out;
}

function buildConnectPacket(mqttClientId: string, keepAliveSec = 45): Uint8Array<ArrayBuffer> {
  const protoName = encodeString('MQTT');
  const flags = new Uint8Array([
    0x04, // Protocol Level 4 (MQTT 3.1.1)
    0x02, // Clean Session
    (keepAliveSec >> 8) & 0xff,
    keepAliveSec & 0xff,
  ]);
  const clientIdBytes = encodeString(mqttClientId);
  return buildPacket(0x10, concatBytes([protoName, flags, clientIdBytes]));
}

function buildSubscribePacket(packetId: number, topics: string[]): Uint8Array<ArrayBuffer> {
  const pid = new Uint8Array([(packetId >> 8) & 0xff, packetId & 0xff]);
  const topicParts: Uint8Array[] = [pid];
  for (const t of topics) {
    topicParts.push(encodeString(t));
    topicParts.push(new Uint8Array([0x00])); // QoS 0
  }
  return buildPacket(0x82, concatBytes(topicParts));
}

function buildPublishPacket(topic: string, payload: string, retain: boolean): Uint8Array<ArrayBuffer> {
  const topicBytes = encodeString(topic);
  const payloadBytes = encoder.encode(payload);
  const header = retain ? 0x31 : 0x30; // PUBLISH QoS 0 + optional RETAIN bit
  return buildPacket(header, concatBytes([topicBytes, payloadBytes]));
}

function buildPingReqPacket(): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(new ArrayBuffer(2));
  out[0] = 0xc0;
  out[1] = 0x00;
  return out;
}

export interface MqttMessageHandler {
  (topic: string, payload: string): void;
}

export class CloudMqttClient {
  private ws: WebSocket | null = null;
  private buffer: Uint8Array<ArrayBuffer> = new Uint8Array(new ArrayBuffer(0));
  private brokerIdx = 0;
  private closed = false;
  private connected = false;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private connectTimeout: ReturnType<typeof setTimeout> | null = null;
  private packetId = 1;
  private pendingPublishes: { topic: string; payload: string; retain: boolean }[] = [];
  private connectWaiters: (() => void)[] = [];

  private readonly mqttClientId: string;
  private readonly topics: string[];
  private readonly onMessage: MqttMessageHandler;
  private readonly onStatusChange: (connected: boolean) => void;

  constructor(options: {
    clientId: string;
    topics: string[];
    onMessage: MqttMessageHandler;
    onStatusChange: (connected: boolean) => void;
  }) {
    // Keep MQTT 3.1.1 ClientId <= 22 chars for universal broker compatibility
    this.mqttClientId = `iw_${options.clientId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)}_${Math.random()
      .toString(36)
      .slice(2, 7)}`;
    this.topics = options.topics;
    this.onMessage = options.onMessage;
    this.onStatusChange = options.onStatusChange;
  }

  public start() {
    this.closed = false;
    this.connectNext();
  }

  public stop() {
    this.closed = true;
    this.cleanupSocket();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  public isConnected(): boolean {
    return this.connected;
  }

  public waitUntilConnected(timeoutMs = 3500): Promise<boolean> {
    if (this.connected) return Promise.resolve(true);
    return new Promise((resolve) => {
      let done = false;
      const timer = setTimeout(() => {
        if (!done) {
          done = true;
          resolve(this.connected);
        }
      }, timeoutMs);
      this.connectWaiters.push(() => {
        if (!done) {
          done = true;
          clearTimeout(timer);
          resolve(true);
        }
      });
    });
  }

  public publish(topic: string, data: unknown, retain = false) {
    const payload = typeof data === 'string' ? data : JSON.stringify(data);
    if (this.connected && this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(buildPublishPacket(topic, payload, retain));
    } else {
      // Queue latest publish (coalescing retained state publishes so we only send the freshest)
      if (retain) {
        this.pendingPublishes = this.pendingPublishes.filter((p) => !(p.retain && p.topic === topic));
      }
      this.pendingPublishes.push({ topic, payload, retain });
      if (this.pendingPublishes.length > 30) {
        this.pendingPublishes.shift();
      }
    }
  }

  private cleanupSocket() {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.connectTimeout) {
      clearTimeout(this.connectTimeout);
      this.connectTimeout = null;
    }
    if (this.ws) {
      try {
        this.ws.onopen = null;
        this.ws.onmessage = null;
        this.ws.onerror = null;
        this.ws.onclose = null;
        this.ws.close();
      } catch {
        // Ignore
      }
      this.ws = null;
    }
    if (this.connected) {
      this.connected = false;
      this.onStatusChange(false);
    }
    this.buffer = new Uint8Array(new ArrayBuffer(0));
  }

  private scheduleReconnect() {
    if (this.closed) return;
    if (this.reconnectTimer) return;
    this.brokerIdx = (this.brokerIdx + 1) % BROKERS.length;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (!this.closed) this.connectNext();
    }, 1400);
  }

  private connectNext() {
    if (this.closed) return;
    this.cleanupSocket();

    const url = BROKERS[this.brokerIdx];
    let ws: WebSocket;
    try {
      ws = new WebSocket(url, 'mqtt');
    } catch {
      this.scheduleReconnect();
      return;
    }

    ws.binaryType = 'arraybuffer';
    this.ws = ws;

    this.connectTimeout = setTimeout(() => {
      if (!this.connected && !this.closed) {
        this.cleanupSocket();
        this.scheduleReconnect();
      }
    }, 6000);

    ws.onopen = () => {
      if (this.closed || this.ws !== ws) return;
      ws.send(buildConnectPacket(this.mqttClientId, 45));
    };

    ws.onmessage = (event) => {
      if (this.closed || this.ws !== ws) return;
      if (!(event.data instanceof ArrayBuffer)) return;
      const chunk = new Uint8Array(event.data);
      this.buffer = concatBytes([this.buffer, chunk]);
      this.drainBuffer();
    };

    ws.onerror = () => {
      // onclose will handle reconnect
    };

    ws.onclose = () => {
      if (this.ws !== ws) return;
      this.cleanupSocket();
      this.scheduleReconnect();
    };
  }

  private drainBuffer() {
    while (this.buffer.length >= 2) {
      const headerByte = this.buffer[0];
      // Decode MQTT remaining length
      let multiplier = 1;
      let remLen = 0;
      let offset = 1;
      let completeVarInt = false;

      while (offset < this.buffer.length && offset <= 4) {
        const b = this.buffer[offset];
        remLen += (b & 0x7f) * multiplier;
        offset += 1;
        if ((b & 0x80) === 0) {
          completeVarInt = true;
          break;
        }
        multiplier *= 128;
      }

      if (!completeVarInt) return;
      const totalLen = offset + remLen;
      if (this.buffer.length < totalLen) return;

      const body = this.buffer.subarray(offset, totalLen);
      this.buffer = this.buffer.subarray(totalLen);

      const packetType = headerByte & 0xf0;
      if (packetType === 0x20) {
        // CONNACK
        const returnCode = body.length >= 2 ? body[1] : 1;
        if (returnCode === 0) {
          this.handleConnAck();
        } else {
          this.cleanupSocket();
          this.scheduleReconnect();
          return;
        }
      } else if (packetType === 0x30) {
        // PUBLISH
        if (body.length < 2) continue;
        const topicLen = (body[0] << 8) | body[1];
        if (body.length < 2 + topicLen) continue;
        const topic = decoder.decode(body.subarray(2, 2 + topicLen));
        const qos = (headerByte & 0x06) >> 1;
        const payloadStart = 2 + topicLen + (qos > 0 ? 2 : 0);
        if (payloadStart > body.length) continue;
        const payload = decoder.decode(body.subarray(payloadStart));
        this.onMessage(topic, payload);
      }
      // SUBACK (0x90) and PINGRESP (0xd0) require no action
    }
  }

  private handleConnAck() {
    if (this.connectTimeout) {
      clearTimeout(this.connectTimeout);
      this.connectTimeout = null;
    }
    this.connected = true;
    this.onStatusChange(true);

    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(buildSubscribePacket(this.packetId++, this.topics));
      while (this.pendingPublishes.length > 0) {
        const item = this.pendingPublishes.shift()!;
        this.ws.send(buildPublishPacket(item.topic, item.payload, item.retain));
      }
    }

    const waiters = this.connectWaiters.splice(0);
    for (const w of waiters) w();

    if (this.pingTimer) clearInterval(this.pingTimer);
    this.pingTimer = setInterval(() => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        try {
          this.ws.send(buildPingReqPacket());
        } catch {
          // Ignore
        }
      }
    }, 25000);
  }
}

export function getRoomTopicPrefix(): string {
  let room = 'main';
  try {
    const params = new URLSearchParams(window.location.search);
    const custom = params.get('sala')?.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    if (custom) room = custom.slice(0, 32);
  } catch {
    // Ignore
  }
  return `innovawrapped/2026/live/${room}`;
}
