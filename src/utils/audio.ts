// Web Audio API pure synthesizer - zero external dependencies or network issues!

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private isBgmPlaying: boolean = false;
  private bgmInterval: number | null = null;
  private currentStep: number = 0;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted && this.isBgmPlaying) {
      this.stopBGM();
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getIsBgmPlaying(): boolean {
    return this.isBgmPlaying;
  }

  // Play a soft Music Box / Kalimba Note
  public playNote(freq: number, duration: number = 1.2, volume: number = 0.15) {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Sine wave with soft harmonic
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Envelope: Instant attack, gentle decay
      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Ignore audio context errors if blocked before interaction
    }
  }

  // Heartbeat pulse effect
  public playHeartBeat() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(75, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(45, this.ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.2);
    } catch {}
  }

  // Sparkle / Chime
  public playChime(pitchModifier: number = 1) {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5].map(f => f * pitchModifier);
    notes.forEach((f, idx) => {
      setTimeout(() => {
        this.playNote(f, 0.8, 0.08);
      }, idx * 60);
    });
  }

  // Cute Boing / Bounce
  public playBoing() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(540, this.ctx.currentTime + 0.2);

      gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch {}
  }

  // Pop sound (for flowers, envelopes, balloons)
  public playPop() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.09);
    } catch {}
  }

  // Shooting star magic swoosh
  public playMagicSwoosh() {
    if (this.isMuted) return;
    const chords = [392.00, 523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
    chords.forEach((note, index) => {
      setTimeout(() => {
        this.playNote(note, 1.5, 0.09);
      }, index * 80);
    });
  }

  // Paper rustle / envelope open sound
  public playEnvelopeOpen() {
    if (this.isMuted) return;
    this.playPop();
    setTimeout(() => {
      this.playChime(1.2);
    }, 150);
  }

  // Soft Music-Box / Lofi Melody Sequencer
  public startBGM() {
    if (this.isBgmPlaying || this.isMuted) return;
    this.initContext();
    this.isBgmPlaying = true;

    // A comforting, heartwarming Music Box chord progression: Cmaj7 - Am7 - Fmaj7 - G7sus4
    // Frequencies:
    // C4: 261.63, E4: 329.63, G4: 392.00, B4: 493.88
    // A3: 220.00, C4: 261.63, E4: 329.63, G4: 392.00
    // F3: 174.61, A3: 220.00, C4: 261.63, E4: 329.63
    // G3: 196.00, C4: 261.63, D4: 293.66, F4: 349.23

    const melodyPatterns = [
      // Bar 1 - Cmaj7
      { f: 523.25, dur: 1.2 }, { f: 659.25, dur: 1.0 }, { f: 783.99, dur: 1.2 }, { f: 659.25, dur: 0.9 },
      { f: 987.77, dur: 1.4 }, { f: 783.99, dur: 1.0 }, { f: 659.25, dur: 1.1 }, { f: 523.25, dur: 0.9 },
      // Bar 2 - Am7
      { f: 440.00, dur: 1.2 }, { f: 523.25, dur: 1.0 }, { f: 659.25, dur: 1.2 }, { f: 523.25, dur: 0.9 },
      { f: 880.00, dur: 1.4 }, { f: 659.25, dur: 1.0 }, { f: 523.25, dur: 1.1 }, { f: 440.00, dur: 0.9 },
      // Bar 3 - Fmaj7
      { f: 349.23, dur: 1.2 }, { f: 440.00, dur: 1.0 }, { f: 523.25, dur: 1.2 }, { f: 659.25, dur: 0.9 },
      { f: 698.46, dur: 1.4 }, { f: 523.25, dur: 1.0 }, { f: 440.00, dur: 1.1 }, { f: 349.23, dur: 0.9 },
      // Bar 4 - G (sweet resolve)
      { f: 392.00, dur: 1.2 }, { f: 493.88, dur: 1.0 }, { f: 587.33, dur: 1.2 }, { f: 783.99, dur: 1.4 },
      { f: 659.25, dur: 1.2 }, { f: 587.33, dur: 1.0 }, { f: 523.25, dur: 1.8 }, { f: 0, dur: 0.5 }
    ];

    let noteIndex = 0;
    this.bgmInterval = window.setInterval(() => {
      if (!this.isBgmPlaying || this.isMuted) return;
      const note = melodyPatterns[noteIndex % melodyPatterns.length];
      if (note && note.f > 0) {
        this.playNote(note.f, note.dur, 0.07);
        // Add subtle low bass root every 4 notes
        if (noteIndex % 4 === 0) {
          const bassRoots = [130.81, 110.00, 87.31, 98.00];
          const bass = bassRoots[Math.floor((noteIndex % 16) / 4)];
          this.playNote(bass, 1.8, 0.05);
        }
      }
      noteIndex++;
    }, 450);
  }

  public stopBGM() {
    this.isBgmPlaying = false;
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }

  public toggleBGM(): boolean {
    if (this.isBgmPlaying) {
      this.stopBGM();
      return false;
    } else {
      this.setMuted(false);
      this.startBGM();
      return true;
    }
  }
}

export const sound = new SoundEngine();
