// Synthesized Web Audio soundscape & transition chimes (zero external audio files needed)

class InnovaAudio {
  private ctx: AudioContext | null = null;
  private padInterval: number | null = null;
  public enabled = false;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public startAmbient(isPausedRef: { current: boolean }) {
    this.stopAmbient();
    const chordFreqs = [130.81, 196.0, 246.94, 293.66]; // C3, G3, B3, D4
    let step = 0;

    this.padInterval = window.setInterval(() => {
      if (!this.enabled || isPausedRef.current) return;
      const ctx = this.getContext();
      if (!ctx) return;
      try {
        const f = chordFreqs[step % chordFreqs.length];
        step++;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.025, now + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.3);
      } catch {
        // Ignore
      }
    }, 2400);
  }

  public stopAmbient() {
    if (this.padInterval !== null) {
      clearInterval(this.padInterval);
      this.padInterval = null;
    }
  }

  public playTransition(slideIndex: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 659.25];
      const freq = notes[slideIndex % notes.length];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.55);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
    } catch {
      // Ignore
    }
  }
}

export const innovaAudio = new InnovaAudio();
