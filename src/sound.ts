export type SfxKind = 'start' | 'waypoint' | 'enter' | 'complete' | 'click' | 'crash';

function makeDistortionCurve(amount = 18) {
  const n = 256;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
  }
  return curve;
}

const BASS_NOTES = [55, 55, 65.41, 65.41, 73.42, 73.42, 61.74, 49.0]; // A1, C2, D2, B1/G1 feel
const ARP_CHORDS = [
  [220, 261.63, 329.63, 392.0], // Am7
  [174.61, 220, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 392.0], // G6
  [164.81, 196.0, 246.94, 329.63], // Em7
];

export class CityAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private oscLow: OscillatorNode | null = null;
  private oscMid: OscillatorNode | null = null;
  private radioGain: GainNode | null = null;
  private radioTimer: number | null = null;
  private step = 0;

  public soundEnabled = false;
  public radioEnabled = true;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.85;
      master.connect(ctx.destination);

      // Muscle-car V8 dual-oscillator synth with warm saturation & dynamic lowpass
      const engineGain = ctx.createGain();
      engineGain.gain.value = 0;

      const shaper = ctx.createWaveShaper();
      shaper.curve = makeDistortionCurve(14);
      shaper.oversample = '2x';

      const engineFilter = ctx.createBiquadFilter();
      engineFilter.type = 'lowpass';
      engineFilter.frequency.value = 340;
      engineFilter.Q.value = 2.4;

      const oscLow = ctx.createOscillator();
      oscLow.type = 'sawtooth';
      oscLow.frequency.value = 68;

      const oscMid = ctx.createOscillator();
      oscMid.type = 'triangle';
      oscMid.frequency.value = 136;

      const midGain = ctx.createGain();
      midGain.gain.value = 0.55;

      oscLow.connect(shaper);
      oscMid.connect(midGain);
      midGain.connect(shaper);
      shaper.connect(engineFilter);
      engineFilter.connect(engineGain);
      engineGain.connect(master);

      oscLow.start();
      oscMid.start();

      // Radio bus
      const radioGain = ctx.createGain();
      radioGain.gain.value = 0;
      radioGain.connect(master);

      this.ctx = ctx;
      this.master = master;
      this.engineGain = engineGain;
      this.engineFilter = engineFilter;
      this.oscLow = oscLow;
      this.oscMid = oscMid;
      this.radioGain = radioGain;
    }

    return this.ctx;
  }

  public unlockAndStart(enableRadio = true): boolean {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return false;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      this.soundEnabled = true;
      this.radioEnabled = enableRadio;

      if (this.master) {
        this.master.gain.setTargetAtTime(0.85, ctx.currentTime, 0.04);
      }
      if (this.engineGain) {
        this.engineGain.gain.setTargetAtTime(0.06, ctx.currentTime, 0.08);
      }
      this.syncRadioLoop();
      this.playSfx('start');
      return true;
    } catch {
      this.soundEnabled = false;
      return false;
    }
  }

  public setMuted(muted: boolean) {
    this.soundEnabled = !muted;
    if (!this.ctx || !this.master) return;
    if (!muted && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    this.master.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.05);
    this.syncRadioLoop();
  }

  public toggleRadio(): boolean {
    this.radioEnabled = !this.radioEnabled;
    this.syncRadioLoop();
    return this.radioEnabled;
  }

  private syncRadioLoop() {
    if (!this.ctx || !this.radioGain) return;
    const shouldPlay = this.soundEnabled && this.radioEnabled;
    this.radioGain.gain.setTargetAtTime(shouldPlay ? 0.32 : 0, this.ctx.currentTime, 0.08);

    if (shouldPlay && this.radioTimer === null) {
      // 16th-note pulse at ~108 BPM (~139ms per step)
      this.radioTimer = window.setInterval(() => this.tickRadio(), 145);
    } else if (!shouldPlay && this.radioTimer !== null) {
      window.clearInterval(this.radioTimer);
      this.radioTimer = null;
    }
  }

  private tickRadio() {
    if (!this.ctx || !this.radioGain || !this.soundEnabled || !this.radioEnabled) return;
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    const s = this.step % 32;
    const bar = Math.floor(s / 8) % ARP_CHORDS.length;
    const chord = ARP_CHORDS[bar];

    // Warm synthwave arpeggio on every step
    const arpFreq = chord[s % chord.length];
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(arpFreq, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
    osc.connect(filter);
    filter.connect(env);
    env.connect(this.radioGain);
    osc.start(now);
    osc.stop(now + 0.14);

    // Driving bassline on 8th notes
    if (s % 2 === 0) {
      const bassOsc = this.ctx.createOscillator();
      const bassFilter = this.ctx.createBiquadFilter();
      const bassEnv = this.ctx.createGain();
      const bassFreq = BASS_NOTES[Math.floor(s / 4) % BASS_NOTES.length];
      bassOsc.type = 'sawtooth';
      bassOsc.frequency.setValueAtTime(bassFreq, now);
      bassFilter.type = 'lowpass';
      bassFilter.frequency.setValueAtTime(380, now);
      bassEnv.gain.setValueAtTime(0.0001, now);
      bassEnv.gain.linearRampToValueAtTime(0.16, now + 0.012);
      bassEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      bassOsc.connect(bassFilter);
      bassFilter.connect(bassEnv);
      bassEnv.connect(this.radioGain);
      bassOsc.start(now);
      bassOsc.stop(now + 0.25);
    }

    // Soft analog kick on quarter notes
    if (s % 4 === 0) {
      const kick = this.ctx.createOscillator();
      const kickEnv = this.ctx.createGain();
      kick.type = 'sine';
      kick.frequency.setValueAtTime(115, now);
      kick.frequency.exponentialRampToValueAtTime(42, now + 0.11);
      kickEnv.gain.setValueAtTime(0.24, now);
      kickEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      kick.connect(kickEnv);
      kickEnv.connect(this.radioGain);
      kick.start(now);
      kick.stop(now + 0.15);
    }

    this.step += 1;
  }

  public updateEngine(speed: number, driving: boolean, throttling: boolean) {
    if (!this.ctx || !this.oscLow || !this.oscMid || !this.engineFilter || !this.engineGain) return;
    if (!this.soundEnabled) return;

    const now = this.ctx.currentTime;
    const absSpeed = Math.abs(speed);
    // Simulate subtle 3-gear RPM modulation so accelerating feels alive
    const gearMod = absSpeed > 4.8 ? 0.78 : absSpeed > 2.4 ? 0.88 : 1;
    const baseFreq = driving ? 62 + absSpeed * 22 * gearMod + (throttling ? 10 : 0) : 54;
    const cutoff = driving ? 320 + absSpeed * 145 + (throttling ? 160 : 0) : 220;
    const level = driving ? 0.065 + Math.min(absSpeed / 7.1, 1) * 0.085 + (throttling ? 0.02 : 0) : 0.025;

    this.oscLow.frequency.setTargetAtTime(baseFreq, now, 0.06);
    this.oscMid.frequency.setTargetAtTime(baseFreq * 1.5, now, 0.06);
    this.engineFilter.frequency.setTargetAtTime(cutoff, now, 0.07);
    this.engineGain.gain.setTargetAtTime(level, now, 0.08);
  }

  public playSfx(kind: SfxKind) {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;

    const tone = (freq: number, start: number, dur: number, type: OscillatorType = 'triangle', vol = 0.15) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(vol, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + dur);
      osc.connect(gain);
      gain.connect(this.master!);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    };

    if (kind === 'start') {
      // Ignition rev + crisp synth stab
      tone(110, now, 0.18, 'sawtooth', 0.12);
      tone(165, now + 0.06, 0.22, 'sawtooth', 0.1);
      tone(440, now + 0.05, 0.25, 'triangle', 0.12);
    } else if (kind === 'waypoint') {
      tone(587.33, now, 0.14, 'triangle', 0.14);
      tone(880, now + 0.08, 0.22, 'triangle', 0.14);
    } else if (kind === 'enter') {
      tone(330, now, 0.12, 'triangle', 0.14);
      tone(493.88, now + 0.06, 0.14, 'triangle', 0.14);
      tone(659.25, now + 0.12, 0.24, 'triangle', 0.15);
    } else if (kind === 'complete') {
      [440, 554.37, 659.25, 880].forEach((f, idx) => {
        tone(f, now + idx * 0.07, 0.36, 'triangle', 0.16);
      });
    } else if (kind === 'crash') {
      // Short metallic thud for vehicle impacts.
      tone(96, now, 0.26, 'sawtooth', 0.2);
      tone(52, now + 0.015, 0.3, 'triangle', 0.24);
      tone(38, now + 0.04, 0.32, 'sine', 0.18);
    } else {
      tone(520, now, 0.06, 'sine', 0.08);
    }
  }

  public dispose() {
    if (this.radioTimer !== null) {
      window.clearInterval(this.radioTimer);
      this.radioTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
