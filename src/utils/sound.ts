import { assetUrl } from './asset';

class InnovaAudio {
  private bgAudio: HTMLAudioElement | null = null;
  public enabled = true;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.bgAudio) {
      const audio = new Audio(assetUrl('audio/la-culebritica.mp3'));
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0.6;
      this.bgAudio = audio;
    }
    return this.bgAudio;
  }

  public async startMusic(): Promise<boolean> {
    if (!this.enabled) return false;
    const audio = this.ensureAudio();
    if (!audio) return false;
    audio.loop = true;
    if (!audio.paused) return true;
    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }

  public stopMusic() {
    if (this.bgAudio) {
      this.bgAudio.pause();
    }
  }

  public startAmbient(_isPausedRef?: { current: boolean }) {
    void this.startMusic();
  }

  public stopAmbient() {
    this.stopMusic();
  }

  public playTransition(_slideIndex: number) {
    // Keep background instrumental track clean without overlapping synth tones
    if (this.enabled) {
      void this.startMusic();
    }
  }
}

export const innovaAudio = new InnovaAudio();
