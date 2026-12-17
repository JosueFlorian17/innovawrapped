import type { IncomingMessage, ServerResponse } from 'node:http';

export const PRESENTER_PASSWORD: string;

export interface SyncEngine {
  handleRequest: (req: IncomingMessage, res: ServerResponse) => boolean;
  getSnapshot: () => Record<string, unknown>;
}

export function createSyncEngine(): SyncEngine;
