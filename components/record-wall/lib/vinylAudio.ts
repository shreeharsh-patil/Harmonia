import { deriveAudioParams } from './records';

interface AudioSession {
  master: GainNode;
  crackleSrc: AudioBufferSourceNode;
  padOscs: OscillatorNode[];
  timer: number;
}

export class VinylAudioEngine {
  private ctx: AudioContext | null = null;
  private session: AudioSession | null = null;

  private ensureContext(): AudioContext | null {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private midiToFreq(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  start(shelfIndex: number): void {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const params = deriveAudioParams(shelfIndex);
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.32, now + 1.2);
    master.connect(ctx.destination);

    // 1) Soft vinyl crackle (sparse clicks in filtered noise)
    const crackleLen = ctx.sampleRate * 3;
    const crackleBuf = ctx.createBuffer(1, crackleLen, ctx.sampleRate);
    const data = crackleBuf.getChannelData(0);
    let lastNoise = 0;
    for (let i = 0; i < crackleLen; i++) {
      const white = Math.random() * 2 - 1;
      lastNoise = (lastNoise + 0.04 * white) / 1.04;
      let sample = lastNoise * 0.12;
      if (Math.random() < 0.00055) {
        sample += (Math.random() * 2 - 1) * (0.4 + Math.random() * 0.5);
      }
      data[i] = sample;
    }

    const crackleSrc = ctx.createBufferSource();
    crackleSrc.buffer = crackleBuf;
    crackleSrc.loop = true;

    const crackleHp = ctx.createBiquadFilter();
    crackleHp.type = 'highpass';
    crackleHp.frequency.value = 1150;

    const crackleLp = ctx.createBiquadFilter();
    crackleLp.type = 'lowpass';
    crackleLp.frequency.value = 6200;

    const crackleGain = ctx.createGain();
    crackleGain.gain.value = 0.09;

    crackleSrc.connect(crackleHp);
    crackleHp.connect(crackleLp);
    crackleLp.connect(crackleGain);
    crackleGain.connect(master);
    crackleSrc.start(now);

    // 2) Quiet three-note triangle pad
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 620;
    padFilter.Q.value = 0.8;

    const padGain = ctx.createGain();
    padGain.gain.value = 0.16;
    padFilter.connect(padGain);
    padGain.connect(master);

    const chordIndices = [0, 2, 4];
    const padOscs = chordIndices.map((sIdx, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = this.midiToFreq(params.rootMidi + params.scale[sIdx]);
      osc.detune.value = (i - 1) * 3.5;
      const g = ctx.createGain();
      g.gain.value = 0.34;
      osc.connect(g);
      g.connect(padFilter);
      osc.start(now);
      return osc;
    });

    // Subtle echo bus for plucked sine arpeggio
    const arpBus = ctx.createGain();
    arpBus.gain.value = 0.24;
    arpBus.connect(master);

    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = Math.min(0.45, 30 / params.bpm);
    const feedback = ctx.createGain();
    feedback.gain.value = 0.24;
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 1800;

    arpBus.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(delay);
    delayFilter.connect(master);

    // 3) Gentle plucked sine arpeggio on six-note scale
    let step = 0;
    const stepMs = Math.round(60000 / params.bpm / 2);

    const triggerNote = () => {
      if (!this.session || this.session.master !== master) return;
      const t = ctx.currentTime;
      const degree = params.order[step % params.order.length];
      const octaveBump = step % 8 === 6 ? 24 : 12;
      const freq = this.midiToFreq(params.rootMidi + params.scale[degree] + octaveBump);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.45, t + 0.018);
      env.gain.exponentialRampToValueAtTime(0.0008, t + 0.72);

      osc.connect(env);
      env.connect(arpBus);
      osc.start(t);
      osc.stop(t + 0.76);
      step++;
    };

    triggerNote();
    const timer = window.setInterval(triggerNote, stepMs);

    this.session = {
      master,
      crackleSrc,
      padOscs,
      timer,
    };
  }

  stop(): void {
    if (!this.session || !this.ctx) return;
    const s = this.session;
    this.session = null;
    window.clearInterval(s.timer);

    const now = this.ctx.currentTime;
    try {
      s.master.gain.cancelScheduledValues(now);
      s.master.gain.setValueAtTime(Math.max(0.0001, s.master.gain.value), now);
      s.master.gain.linearRampToValueAtTime(0.0001, now + 0.25);
    } catch {
      // Ignore audio node teardown errors
    }

    window.setTimeout(() => {
      try {
        s.crackleSrc.stop();
      } catch {
        // Ignore already-stopped source
      }
      s.padOscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // Ignore already-stopped oscillator
        }
      });
      try {
        s.master.disconnect();
      } catch {
        // Ignore already-disconnected gain
      }
    }, 280);
  }
}
