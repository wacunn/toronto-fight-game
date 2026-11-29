// ============================================================================
// FISTS OF DOOM: TORONTO — DEFENDER OF THE 6IX
// ============================================================================

// --- HUD ANNOUNCEMENT SYSTEM (Available immediately across all modules) ---
var announcementTimer = null;
function showAnnouncement(text, duration = 2400) {
  const ann = document.getElementById('announcement');
  if (!ann) return;
  ann.innerText = text;
  ann.classList.add('show');
  if (announcementTimer) clearTimeout(announcementTimer);
  announcementTimer = setTimeout(() => {
    const el = document.getElementById('announcement');
    if (el) el.classList.remove('show');
  }, duration);
}
if (typeof window !== 'undefined') window.showAnnouncement = showAnnouncement;

// --- ENHANCED AUDIO SYNTHESIZER (Industrial Metal Riffs & Visceral FX) ---
class EnhancedRetroAudio {
  constructor() {
    this.ctx = null;
    const params = (typeof window !== 'undefined' && window.location) ? new URLSearchParams(window.location.search) : null;
    this.isMuted = params ? (params.get('muted') === '1' || params.get('mute') === '1') : false;
    this.musicTimer = null;
    this.isOCanada = false;
    this.oCanadaTimer = null;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopMusic();
      this.stopOCanada();
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => { });
      }
    } else {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => { });
      }
      this.startMusic();
    }
    const muteBtn = document.getElementById('audio-mute-btn');
    if (muteBtn) {
      muteBtn.innerHTML = this.isMuted ? '🔇 MUTED <span class="ai-key-hint">[M]</span>' : '🔊 SOUND <span class="ai-key-hint">[M]</span>';
      muteBtn.classList.toggle('active', this.isMuted);
    }
    return this.isMuted;
  }

  init() {
    if (this.isMuted) return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.startMusic();
    } else if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playPunch(power = 1, isBerserk = false) {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;

    // Punch whoosh
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = isBerserk ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(320 * power, t);
    osc.frequency.exponentialRampToValueAtTime(50, t + 0.14);
    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.14);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  playImpact(type = 'punch') {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;

    // Meaty sub-bass boom
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';

    // Crunchy bone noise
    const bufferSize = this.ctx.sampleRate * 0.2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.04));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = this.ctx.createGain();

    if (type === 'kick') {
      osc.frequency.setValueAtTime(150, t);
      osc.frequency.exponentialRampToValueAtTime(25, t + 0.25);
      oscGain.gain.setValueAtTime(0.9, t);
      oscGain.gain.exponentialRampToValueAtTime(0.01, t + 0.25);
      noiseGain.gain.setValueAtTime(0.7, t);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.2);
    } else if (type === 'heavy') {
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(30, t + 0.3);
      oscGain.gain.setValueAtTime(1.0, t);
      oscGain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
      noiseGain.gain.setValueAtTime(0.8, t);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.25);
    } else if (type === 'slam') {
      // Massive earthquake ground boom
      osc.frequency.setValueAtTime(240, t);
      osc.frequency.exponentialRampToValueAtTime(18, t + 0.7);
      oscGain.gain.setValueAtTime(1.2, t);
      oscGain.gain.exponentialRampToValueAtTime(0.01, t + 0.7);
      noiseGain.gain.setValueAtTime(1.1, t);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);
    } else if (type === 'glory') {
      // Brutal squelch / execution snap
      osc.frequency.setValueAtTime(280, t);
      osc.frequency.exponentialRampToValueAtTime(40, t + 0.4);
      oscGain.gain.setValueAtTime(1.1, t);
      oscGain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);
      noiseGain.gain.setValueAtTime(1.0, t);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.35);
    } else {
      // Standard punch
      osc.frequency.setValueAtTime(200, t);
      osc.frequency.exponentialRampToValueAtTime(45, t + 0.16);
      oscGain.gain.setValueAtTime(0.65, t);
      oscGain.gain.exponentialRampToValueAtTime(0.01, t + 0.16);
      noiseGain.gain.setValueAtTime(0.5, t);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
    }

    osc.connect(oscGain);
    oscGain.connect(this.ctx.destination);
    noise.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.75);
    noise.start(t);
  }

  playHockeySlapshot() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;

    // 1. Sharp composite wood crack
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(950, t);
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.08);
    gain.gain.setValueAtTime(0.65, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.09);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);

    // 2. High-impact noise slap (puck / slapshot impact)
    const bufSize = Math.floor(this.ctx.sampleRate * 0.15);
    const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.02));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.55, t);
    nGain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
    noise.connect(nGain);
    nGain.connect(this.ctx.destination);
    noise.start(t);

    // 3. Deep bass reverberation
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(120, t);
    subOsc.frequency.exponentialRampToValueAtTime(32, t + 0.28);
    subGain.gain.setValueAtTime(0.85, t);
    subGain.gain.exponentialRampToValueAtTime(0.01, t + 0.28);
    subOsc.connect(subGain);
    subGain.connect(this.ctx.destination);
    subOsc.start(t);
    subOsc.stop(t + 0.3);
  }

  playCrateSmash() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.07));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, t);
    filter.frequency.exponentialRampToValueAtTime(250, t + 0.28);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.8, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(t);
  }

  playExplosion() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, t);
    osc.frequency.exponentialRampToValueAtTime(20, t + 0.8);
    gain.gain.setValueAtTime(1.0, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.8);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.85);
  }

  playPenaltySound() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.setValueAtTime(105, t + 0.12);
    gain.gain.setValueAtTime(0.75, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.32);
  }

  playCivilianGasp() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(360, t);
    osc.frequency.exponentialRampToValueAtTime(540, t + 0.08);
    osc.frequency.exponentialRampToValueAtTime(240, t + 0.24);
    gain.gain.setValueAtTime(0.55, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.24);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.26);
  }

  playRobotClank() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1250, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.18);
    gain.gain.setValueAtTime(0.65, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.2);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.22);
  }

  playAlienScreech() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const carrier = this.ctx.createOscillator();
    const modulator = this.ctx.createOscillator();
    const modGain = this.ctx.createGain();
    const outGain = this.ctx.createGain();

    carrier.type = 'sawtooth';
    modulator.type = 'sine';
    carrier.frequency.setValueAtTime(680, t);
    carrier.frequency.exponentialRampToValueAtTime(240, t + 0.45);

    modulator.frequency.setValueAtTime(45, t);
    modGain.gain.setValueAtTime(340, t);
    modGain.gain.exponentialRampToValueAtTime(20, t + 0.45);

    outGain.gain.setValueAtTime(0.75, t);
    outGain.gain.exponentialRampToValueAtTime(0.01, t + 0.45);

    modulator.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(outGain);
    outGain.connect(this.ctx.destination);

    modulator.start(t);
    carrier.start(t);
    modulator.stop(t + 0.48);
    carrier.stop(t + 0.48);
  }

  playPickup() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const chords = [330, 440, 554.37, 659.25, 880];
    chords.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, t + idx * 0.05);
      gain.gain.setValueAtTime(0.2, t + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, t + idx * 0.05 + 0.18);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t + idx * 0.05);
      osc.stop(t + idx * 0.05 + 0.19);
    });
  }

  playMissionFanfare() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const chords = [523.25, 659.25, 783.99, 1046.50];
    chords.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + idx * 0.08);
      gain.gain.setValueAtTime(0.35, t + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.01, t + idx * 0.08 + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t + idx * 0.08);
      osc.stop(t + idx * 0.08 + 0.38);
    });
  }

  playBerserkRage() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, t);
    osc.frequency.linearRampToValueAtTime(320, t + 0.4);
    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.55);
  }

  startMusic() {
    if (this.musicTimer || !this.ctx || this.isOCanada) return;
    // Heavy Industrial Bass & Kick/Snare pattern (DOOM style)
    const tempo = 132;
    const beat = 60 / tempo;
    const bassline = [36, 36, 39, 36, 42, 36, 39, 38];
    let step = 0;

    const tick = () => {
      if (!this.ctx || this.ctx.state !== 'running' || this.isOCanada || this.isMuted) return;
      const t = this.ctx.currentTime;

      // Heavy Kick on beat 0, 2
      if (step % 4 === 0) {
        const kOsc = this.ctx.createOscillator();
        const kGain = this.ctx.createGain();
        kOsc.frequency.setValueAtTime(130, t);
        kOsc.frequency.exponentialRampToValueAtTime(35, t + 0.09);
        kGain.gain.setValueAtTime(0.25, t);
        kGain.gain.exponentialRampToValueAtTime(0.01, t + 0.09);
        kOsc.connect(kGain);
        kGain.connect(this.ctx.destination);
        kOsc.start(t);
        kOsc.stop(t + 0.1);
      }

      // Snare on beat 2, 6
      if (step % 8 === 4) {
        const sBuf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.1), this.ctx.sampleRate);
        const sData = sBuf.getChannelData(0);
        for (let i = 0; i < sData.length; i++) sData[i] = (Math.random() * 2 - 1) * Math.exp(-i / 800);
        const sNoise = this.ctx.createBufferSource();
        sNoise.buffer = sBuf;
        const sGain = this.ctx.createGain();
        sGain.gain.setValueAtTime(0.18, t);
        sGain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
        sNoise.connect(sGain);
        sGain.connect(this.ctx.destination);
        sNoise.start(t);
      }

      // Distorted Guitar Bass
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      const note = bassline[step % bassline.length];
      const freq = 440 * Math.pow(2, (note - 69) / 12);

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, t);
      filter.frequency.exponentialRampToValueAtTime(300, t + beat * 0.45);

      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.005, t + beat * 0.45);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + beat * 0.48);

      step++;
    };

    this.musicTimer = setInterval(tick, (beat / 2) * 1000);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  startOCanada() {
    if (!this.ctx || this.isMuted) return;
    this.stopMusic();
    this.stopOCanada();
    this.isOCanada = true;

    // "O Canada" National Anthem in E♭ Major (+3 semitones from C Major)
    // 4/4 Time, 88 BPM Marching Cadence
    // Measure-by-Measure Timing Grid matching official vocal/band score:
    const O_CANADA_MELODY = [
      // Bar 1: "O Canada! Our home and native land!"
      { note: 67, len: 2, bass: 39, chord: 51 },  // G4
      { note: 70, len: 1.5, bass: 39, chord: 51 },  // Bb4
      { note: 70, len: 0.5, bass: 39, chord: 51 },  // Bb4
      { note: 63, len: 3, bass: 39, chord: 51 },  // Eb4
      { note: 65, len: 1, bass: 46, chord: 58 },  // F4
      { note: 67, len: 1, bass: 39, chord: 51 },  // G4
      { note: 68, len: 1, bass: 41, chord: 53 },  // Ab4
      { note: 70, len: 1, bass: 39, chord: 51 },  // Bb4
      { note: 72, len: 1, bass: 44, chord: 56 },  // C5
      { note: 65, len: 4, bass: 46, chord: 58 },  // F4
      // Bar 5: "True patriot love in all of us command."
      { note: 67, len: 2, bass: 39, chord: 51 },  // G4
      { note: 69, len: 1.5, bass: 41, chord: 53 },  // A4
      { note: 69, len: 0.5, bass: 41, chord: 53 },  // A4
      { note: 70, len: 3, bass: 46, chord: 58 },  // Bb4
      { note: 72, len: 1, bass: 41, chord: 53 },  // C5
      { note: 74, len: 1, bass: 46, chord: 58 },  // D5
      { note: 74, len: 1, bass: 46, chord: 58 },  // D5
      { note: 72, len: 1, bass: 41, chord: 53 },  // C5
      { note: 72, len: 1, bass: 41, chord: 53 },  // C5
      // Bar 8: last 2 notes = pickup into "With glowing hearts ... The True North strong and free!"
      { note: 70, len: 3, bass: 46, chord: 58 },  // Bb4
      { note: 65, len: 0.75, bass: 46, chord: 58 }, // F4
      { note: 67, len: 0.25, bass: 46, chord: 58 }, // G4
      { note: 68, len: 1.5, bass: 46, chord: 58 },  // Ab4
      { note: 67, len: 0.5, bass: 46, chord: 58 },  // G4
      { note: 65, len: 1, bass: 46, chord: 58 },  // F4
      { note: 67, len: 0.75, bass: 46, chord: 58 }, // G4
      { note: 68, len: 0.25, bass: 46, chord: 58 }, // Ab4
      { note: 70, len: 1.5, bass: 39, chord: 51 },  // Bb4
      { note: 68, len: 0.5, bass: 39, chord: 51 },  // Ab4
      { note: 67, len: 1, bass: 39, chord: 51 },  // G4
      { note: 68, len: 0.75, bass: 39, chord: 51 }, // Ab4
      { note: 70, len: 0.25, bass: 39, chord: 51 }, // Bb4
      { note: 72, len: 1, bass: 44, chord: 56 },  // C5
      { note: 70, len: 1, bass: 39, chord: 51 },  // Bb4
      { note: 68, len: 1, bass: 46, chord: 58 },  // Ab4
      { note: 67, len: 1, bass: 39, chord: 51 },  // G4
      // Bar 12: last 2 notes = pickup into "From far and wide ... We stand on guard for thee."
      { note: 65, len: 3, bass: 46, chord: 58 },  // F4
      { note: 65, len: 0.75, bass: 46, chord: 58 }, // F4
      { note: 67, len: 0.25, bass: 46, chord: 58 }, // G4
      { note: 68, len: 1.5, bass: 46, chord: 58 },  // Ab4
      { note: 67, len: 0.5, bass: 46, chord: 58 },  // G4
      { note: 65, len: 1, bass: 46, chord: 58 },  // F4
      { note: 67, len: 0.75, bass: 46, chord: 58 }, // G4
      { note: 68, len: 0.25, bass: 46, chord: 58 }, // Ab4
      { note: 70, len: 1.5, bass: 39, chord: 51 },  // Bb4
      { note: 68, len: 0.5, bass: 39, chord: 51 },  // Ab4
      { note: 67, len: 1, bass: 39, chord: 51 },  // G4
      { note: 67, len: 1, bass: 39, chord: 51 },  // G4
      { note: 65, len: 1, bass: 46, chord: 58 },  // F4
      { note: 70, len: 1, bass: 46, chord: 58 },  // Bb4
      { note: 70, len: 0.5, bass: 41, chord: 53 },  // Bb4
      { note: 69, len: 0.5, bass: 41, chord: 53 },  // A4
      { note: 67, len: 0.5, bass: 41, chord: 53 },  // G4
      { note: 69, len: 0.5, bass: 41, chord: 53 },  // A4
      { note: 70, len: 4, bass: 46, chord: 58 },  // Bb4
      // Bar 17: "God keep our land glorious and free!"
      { note: 67, len: 2, bass: 39, chord: 51 },  // G4
      { note: 70, len: 1.5, bass: 39, chord: 51 },  // Bb4
      { note: 70, len: 0.5, bass: 39, chord: 51 },  // Bb4
      { note: 63, len: 4, bass: 48, chord: 60 },  // Eb4
      { note: 68, len: 2, bass: 44, chord: 56 },  // Ab4
      { note: 72, len: 1.5, bass: 44, chord: 56 },  // C5
      { note: 72, len: 0.5, bass: 44, chord: 56 },  // C5
      { note: 65, len: 4, bass: 46, chord: 58 },  // F4
      // Bar 21: "O Canada, we stand on guard for thee."
      { note: 70, len: 2, bass: 39, chord: 51 },  // Bb4
      { note: 71, len: 1.5, bass: 43, chord: 55 },  // B4
      { note: 71, len: 0.5, bass: 43, chord: 55 },  // B4
      { note: 72, len: 1, bass: 48, chord: 60 },  // C5
      { note: 68, len: 1, bass: 41, chord: 53 },  // Ab4
      { note: 67, len: 1, bass: 39, chord: 51 },  // G4
      { note: 65, len: 1, bass: 46, chord: 58 },  // F4
      { note: 63, len: 2, bass: 39, chord: 51 },  // Eb4
      { note: 65, len: 2, bass: 46, chord: 58 },  // F4
      { note: 67, len: 4, bass: 39, chord: 51 },  // G4
      // Bar 25: "O Canada, we stand on guard for thee." (final)
      { note: 70, len: 2, bass: 39, chord: 51 },  // Bb4
      { note: 75, len: 1.5, bass: 43, chord: 55 },  // Eb5
      { note: 75, len: 0.5, bass: 43, chord: 55 },  // Eb5
      { note: 72, len: 1, bass: 44, chord: 56 },  // C5
      { note: 68, len: 1, bass: 41, chord: 53 },  // Ab4
      { note: 67, len: 1, bass: 39, chord: 51 },  // G4
      { note: 65, len: 1, bass: 46, chord: 58 },  // F4
      { note: 70, len: 2, bass: 39, chord: 51 },  // Bb4
      { note: 62, len: 2, bass: 46, chord: 58 },  // D4
      { note: 63, len: 4, bass: 39, chord: 51 }   // Eb4
    ];

    const beatDur = 60 / 88;
    let idx = 0;

    const playStep = () => {
      if (!this.isOCanada || !this.ctx || this.ctx.state !== 'running') return;
      const cur = O_CANADA_MELODY[idx % O_CANADA_MELODY.length];
      const dur = cur.len * beatDur;
      const t = this.ctx.currentTime;

      // Heroic dual-oscillator lead with fat chorus
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      const filt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      const f = 440 * Math.pow(2, (cur.note - 69) / 12);
      o1.type = 'sawtooth';
      o1.frequency.setValueAtTime(f, t);

      o2.type = 'square';
      o2.frequency.setValueAtTime(f * 1.004, t);

      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(1800, t);
      filt.frequency.exponentialRampToValueAtTime(800, t + dur * 0.9);

      g.gain.setValueAtTime(0.22, t);
      g.gain.setValueAtTime(0.20, t + dur * 0.85);
      g.gain.exponentialRampToValueAtTime(0.005, t + dur * 0.98);

      o1.connect(filt);
      o2.connect(filt);
      filt.connect(g);
      g.connect(this.ctx.destination);

      o1.start(t);
      o2.start(t);
      o1.stop(t + dur);
      o2.stop(t + dur);

      // Harmony chord
      if (cur.chord) {
        const co = this.ctx.createOscillator();
        const cg = this.ctx.createGain();
        co.type = 'sawtooth';
        co.frequency.setValueAtTime(440 * Math.pow(2, (cur.chord - 69) / 12), t);
        cg.gain.setValueAtTime(0.08, t);
        cg.gain.exponentialRampToValueAtTime(0.005, t + dur * 0.9);
        co.connect(cg);
        cg.connect(this.ctx.destination);
        co.start(t);
        co.stop(t + dur);
      }

      // Heavy bass note
      if (cur.bass) {
        const bo = this.ctx.createOscillator();
        const bg = this.ctx.createGain();
        bo.type = 'triangle';
        bo.frequency.setValueAtTime(440 * Math.pow(2, (cur.bass - 69) / 12), t);
        bg.gain.setValueAtTime(0.22, t);
        bg.gain.exponentialRampToValueAtTime(0.01, t + dur * 0.85);
        bo.connect(bg);
        bg.connect(this.ctx.destination);
        bo.start(t);
        bo.stop(t + dur);
      }

      // Stadium rock kick drum
      const ko = this.ctx.createOscillator();
      const kg = this.ctx.createGain();
      ko.frequency.setValueAtTime(140, t);
      ko.frequency.exponentialRampToValueAtTime(36, t + 0.12);
      kg.gain.setValueAtTime(0.28, t);
      kg.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
      ko.connect(kg);
      kg.connect(this.ctx.destination);
      ko.start(t);
      ko.stop(t + 0.13);

      idx++;
      this.oCanadaTimer = setTimeout(playStep, dur * 1000);
    };

    playStep();
  }

  stopOCanada() {
    this.isOCanada = false;
    if (this.oCanadaTimer) {
      clearTimeout(this.oCanadaTimer);
      this.oCanadaTimer = null;
    }
  }

  playPeaceChime() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + i * 0.08);
        gain.gain.setValueAtTime(0.2, t + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.08 + 0.45);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.08);
        osc.stop(t + i * 0.08 + 0.48);
      });
    } catch (err) { }
  }

  playWalkSignal(dist = 0, isEastWest = true) {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      const vol = Math.min(0.22, 0.45 / (1 + dist * 0.12));
      if (vol < 0.01) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      if (isEastWest) {
        // High rapid chirp
        osc.frequency.setValueAtTime(1150, t);
        osc.frequency.exponentialRampToValueAtTime(750, t + 0.08);
        osc.frequency.setValueAtTime(1150, t + 0.13);
        osc.frequency.exponentialRampToValueAtTime(750, t + 0.21);
      } else {
        // Cuckoo tone (two-tone)
        osc.frequency.setValueAtTime(950, t);
        osc.frequency.setValueAtTime(720, t + 0.11);
      }
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.25);
    } catch (err) { }
  }

  playElevatorDing() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      [659.25, 880.00].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + i * 0.12);
        gain.gain.setValueAtTime(0.25, t + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.12 + 0.7);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.12);
        osc.stop(t + i * 0.12 + 0.75);
      });
    } catch (err) { }
  }

  playElevatorArrival() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      [523.25, 659.25, 1046.50].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t + i * 0.14);
        gain.gain.setValueAtTime(0.28, t + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.14 + 0.85);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.14);
        osc.stop(t + i * 0.14 + 0.9);
      });
    } catch (err) { }
  }

  playElevatorHum(pitch = 1.0) {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(95 * pitch, t);
      osc.frequency.exponentialRampToValueAtTime(140 * pitch, t + 0.6);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.65);
    } catch (err) { }
  }

  playFerryHorn() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      // Resonant deep brassy marine twin-tone horn (146.8 Hz and 220.0 Hz)
      [146.83, 220.00].forEach((freq) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.98, t + 1.8);
        gain.gain.setValueAtTime(0.01, t);
        gain.gain.linearRampToValueAtTime(0.35, t + 0.12);
        gain.gain.setValueAtTime(0.32, t + 1.4);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 2.0);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 2.1);
      });
    } catch (err) { }
  }

  playFerryArrival() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      // Classic ship's brass bell double strike
      [0, 0.22].forEach((offset) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1174.66, t + offset);
        gain.gain.setValueAtTime(0.3, t + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.65);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + offset);
        osc.stop(t + offset + 0.7);
      });
    } catch (err) { }
  }

  playShowdownAlert() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      [440, 554.37, 659.25, 880].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, t + i * 0.1);
        gain.gain.setValueAtTime(0.22, t + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.1 + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.1);
        osc.stop(t + i * 0.1 + 0.28);
      });
    } catch (err) { }
  }

  playShowdownVictory() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t + i * 0.13);
        gain.gain.setValueAtTime(0.3, t + i * 0.13);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.13 + 0.8);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.13);
        osc.stop(t + i * 0.13 + 0.85);
      });
    } catch (err) { }
  }

  playFireworks() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      // Boom
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(35, t + 0.25);
      gain.gain.setValueAtTime(0.35, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.28);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);

      // Crackle sizzle
      const node = this.ctx.createBufferSource();
      const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.4, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < buf.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.1));
      node.buffer = buf;
      const cGain = this.ctx.createGain();
      cGain.gain.setValueAtTime(0.2, t + 0.15);
      cGain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      node.connect(cGain);
      cGain.connect(this.ctx.destination);
      node.start(t + 0.15);
    } catch (err) { }
  }

  playTelescopeClick() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1400, t);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.05);
    } catch (err) { }
  }

  playHomeRunHorn() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      // Dual-blast authentic stadium foghorn chord: 220Hz, 277.18Hz, 329.63Hz, 440Hz
      const freqs = [220, 277.18, 329.63, 440];
      [0, 1.1].forEach(blastStart => {
        const dur = 0.85;
        freqs.forEach(freq => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, t + blastStart);
          gain.gain.setValueAtTime(0.001, t + blastStart);
          gain.gain.linearRampToValueAtTime(0.09, t + blastStart + 0.05);
          gain.gain.setValueAtTime(0.09, t + blastStart + dur - 0.1);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + blastStart + dur);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t + blastStart);
          osc.stop(t + blastStart + dur);
        });
      });
    } catch (err) { }
  }

  playCoinSplash() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      // High coin chime
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1760, t);
      osc.frequency.exponentialRampToValueAtTime(2637, t + 0.15);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.48);
    } catch (err) { }
  }

  playPrestoChime() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(1760, t);
      osc2.frequency.setValueAtTime(2349, t + 0.08);
      gain.gain.setValueAtTime(0.20, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);
      osc1.start(t);
      osc1.stop(t + 0.08);
      osc2.start(t + 0.08);
      osc2.stop(t + 0.28);
    } catch (err) { }
  }

  playSizzle() {
    if (!this.ctx || this.isMuted) return;
    try {
      const t = this.ctx.currentTime;
      // Sizzling bacon frequency burst
      for (let i = 0; i < 4; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1800 + i * 450, t + i * 0.1);
        gain.gain.setValueAtTime(0.08, t + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.1 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.1);
        osc.stop(t + i * 0.1 + 0.38);
      }
    } catch (err) { }
  }
}

const audio = new EnhancedRetroAudio();

// ============================================================================
// ATTACK CONFIGURATION & GAME STATE
// ============================================================================
const ATTACKS = {
  JAB: {
    id: 1,
    name: 'BARE KNUCKLES',
    sub: 'RAPID JABS [L-CLICK / F]',
    damage: 30,
    range: 3.5,
    cooldown: 0.22,
    knockback: 6,
    type: 'punch',
    color: '#ffcc00'
  },
  HOOK: {
    id: 2,
    name: 'BRASS KNUCKLES',
    sub: 'THUNDER HOOK [L-CLICK / F]',
    damage: 75,
    range: 3.8,
    cooldown: 0.42,
    knockback: 16,
    type: 'heavy',
    color: '#ff5500'
  },
  KICK: {
    id: 3,
    name: 'MIGHTY BOOT',
    sub: 'FRONT KICK [L-CLICK / E]',
    damage: 100,
    range: 4.2,
    cooldown: 0.55,
    knockback: 32,
    type: 'kick',
    color: '#00f0ff'
  },
  SLAM: {
    id: 4,
    name: 'METEOR SLAM GAUNTLET',
    sub: 'JUMP + PUNCH [L-CLICK IN AIR]',
    damage: 260,
    range: 8.5, // Large AoE
    cooldown: 0.95,
    knockback: 45,
    type: 'slam',
    color: '#ea80fc'
  }
};

// ============================================================================
// DIFFICULTY CONFIGURATIONS
// ============================================================================
const DIFFICULTY_CONFIGS = {
  easy: {
    key: 'easy',
    name: 'EASY',
    sub: 'TOURIST (75% CITIZENS)',
    tagClass: 'tag-green',
    targetEnemies: 50,
    civilianRatio: 0.75,
    robotRatio: 0.18,
    snatcherRatio: 0.07,
    hpMult: 0.85,
    speedMult: 0.9,
    damageMult: 0.7,
    attackCooldownMult: 1.3,
    aggroDist: 28,
    spawnInterval: 4.5,
    maxAlive: 50
  },
  medium: {
    key: 'medium',
    name: 'MEDIUM',
    sub: 'DEFENDER (50% CITIZENS)',
    tagClass: 'tag-cyan',
    targetEnemies: 55,
    civilianRatio: 0.50,
    robotRatio: 0.35,
    snatcherRatio: 0.15,
    hpMult: 1.0,
    speedMult: 1.0,
    damageMult: 1.0,
    attackCooldownMult: 1.0,
    aggroDist: 35,
    spawnInterval: 3.5,
    maxAlive: 55
  },
  hard: {
    key: 'hard',
    name: 'HARD',
    sub: 'INVASION (25% CITIZENS)',
    tagClass: 'tag-yellow',
    targetEnemies: 65,
    civilianRatio: 0.25,
    robotRatio: 0.50,
    snatcherRatio: 0.25,
    hpMult: 1.35,
    speedMult: 1.15,
    damageMult: 1.4,
    attackCooldownMult: 0.8,
    aggroDist: 48,
    spawnInterval: 2.2,
    maxAlive: 65
  },
  impossible: {
    key: 'impossible',
    name: 'IMPOSSIBLE',
    sub: 'OVERRUN (10% CITIZENS)',
    tagClass: 'tag-red',
    targetEnemies: 88,
    civilianRatio: 0.10,
    robotRatio: 0.55,
    snatcherRatio: 0.35,
    hpMult: 1.75,
    speedMult: 1.35,
    damageMult: 1.9,
    attackCooldownMult: 0.6,
    aggroDist: 65,
    spawnInterval: 1.2,
    maxAlive: 88
  }
};
const DIFFICULTY_ORDER = ['easy', 'medium', 'hard', 'impossible'];

const state = {
  health: 100,
  maxHealth: 100,
  armor: 50,
  maxArmor: 100,
  score: 0,
  kills: 0,
  boxesSmashed: 0,
  totalBoxes: 8,
  difficulty: 'medium',
  spawnTimer: 0,
  activeAttack: ATTACKS.JAB,
  unlocked: {
    [ATTACKS.JAB.id]: true,
    [ATTACKS.HOOK.id]: false,
    [ATTACKS.KICK.id]: false,
    [ATTACKS.SLAM.id]: false
  },
  rage: 0,
  isBerserk: false,
  berserkTimer: 0,
  comboCount: 0,
  comboTimer: 0,
  isAttacking: false,
  attackProgress: 0,
  attackTimer: 0,
  currentAnimType: 'jab',
  attackDuration: 0.22, // length of the CURRENT animation (was wrongly read from activeAttack)
  hitStop: 0,           // brief freeze-frame on impact
  camPunch: 0,          // camera recoil on impact
  screenShake: 0,
  faceExpression: 'neutral',
  faceTimer: 0,
  inGame: false,
  isPaused: false,
  freeMouseMode: false,
  isPointerLocked: false,
  isDead: false,
  gloryTarget: null,
  peamealBoostTimer: 0.0,
  // CN Tower Elevator & Observation Deck State
  inElevator: false,
  onObservationDeck: false,
  deckFloor: 1, // 1 (342m), 2 (348m), or 3 (354m)
  telescopeActive: false,
  telescopeTarget: null,
  telescopeZoomIndex: 0,
  telescopeZooms: [
    { fov: 16, label: '5X WIDE' },
    { fov: 8, label: '10X MEDIUM' },
    { fov: 4, label: '20X EXTREME' }
  ],
  telescopeBaseYaw: 0,
  telescopeBasePitch: 0,
  telescopeOffsetYaw: 0,
  telescopeOffsetPitch: 0,
  // Toronto Island Ferry & Centre Island State
  onFerry: false,
  onIsland: false,
  onSubway: false,
  onTaxi: false,
  isUnderground: false,
  pendingMeleeAttack: null,
  pendingMeleeTimer: 0,
  pendingSlamImpact: null,
  skyShowdownActive: false,
  skyShowdownWave: 0,
  skyShowdownTotalWaves: 3,
  skyShowdownBoss: null,
  skyShowdownCleared: false
};

const _meleeFwd = new THREE.Vector3();
const _meleeDir = new THREE.Vector3();
const _knockDir = new THREE.Vector3();

// ============================================================================
// THREE.JS SETUP & 3D TORONTO OPEN-WORLD ARENA
// ============================================================================
const container = document.getElementById('game-container');
const scene = new THREE.Scene();

const IS_LITE_HW = !!(typeof window !== 'undefined' && window.FOD_HW && window.FOD_HW.lite);
const IS_BALANCED_HW = !!(typeof window !== 'undefined' && window.FOD_HW && window.FOD_HW.balanced);
const IS_PERF_HW = !!(typeof window !== 'undefined' && window.FOD_HW && window.FOD_HW.perfMode);
const IS_WINDOWS = !!(typeof window !== 'undefined' && window.FOD_HW && window.FOD_HW.isWindows);

// Keep far clip at 4500m on all tiers so the 3600m sky dome never clips!
const camera = new THREE.PerspectiveCamera(78, window.innerWidth / window.innerHeight, 0.14, 4500);
camera.position.set(0, 1.7, 0);

const renderer = new THREE.WebGLRenderer({ antialias: !IS_PERF_HW, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
let _adaptivePr = IS_LITE_HW ? 0.85 : (IS_BALANCED_HW ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.5));
try {
  const _savedTier = localStorage.getItem('fod_quality');
  const _savedDpr = parseFloat(localStorage.getItem('fod_dpr') || '');
  const _curTier = (window.FOD_HW && window.FOD_HW.tier) || 'ultra';
  if (_savedTier === _curTier && Number.isFinite(_savedDpr) && _savedDpr >= 0.70 && _savedDpr <= 1.5) {
    _adaptivePr = _savedDpr;
  }
} catch (_) {}
renderer.setPixelRatio(_adaptivePr);
if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
renderer.shadowMap.enabled = !IS_PERF_HW;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.insertBefore(renderer.domElement, container.firstChild);

// --- Filmic tone mapping: rolls off highlights instead of clipping them ---
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

// Image-based lighting for MeshStandardMaterial (hands, boots, fighters, crates).
// --- City Environment Map (Daytime sky reflection + Nighttime neon reflection + Toronto skyline) ---
let nightEnvMap = null, dayEnvMap = null;
function buildCityEnvMap(renderer, isDay) {
  const envScene = new THREE.Scene();
  const c = document.createElement('canvas');
  c.width = 64; c.height = 512;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 512);
  if (isDay) {
    grad.addColorStop(0.0, '#144478');
    grad.addColorStop(0.40, '#417ab0');
    grad.addColorStop(0.49, '#78a5cc');
    grad.addColorStop(0.54, '#485a6b');
    grad.addColorStop(1.0, '#222c36');
  } else {
    grad.addColorStop(0.0, '#05070f');
    grad.addColorStop(0.40, '#151f33');
    grad.addColorStop(0.49, '#1e2d42');
    grad.addColorStop(0.55, '#181e28');
    grad.addColorStop(1.0, '#0a0d14');
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 512);
  // Subtle horizon glow + Toronto skyline silhouette (including CN Tower spire)
  const horizonY = 256;
  g.fillStyle = isDay ? 'rgba(195,222,248,0.42)' : 'rgba(62,118,185,0.34)';
  g.fillRect(0, horizonY - 12, 64, 24);
  const towers = [14, 24, 18, 36, 22, 48, 28, 16, 40, 30, 20, 44, 26, 18, 34, 22];
  for (let i = 0; i < towers.length; i++) {
    const bx = i * 4;
    const bh = towers[i];
    g.fillStyle = isDay ? '#2e4154' : '#090e18';
    g.fillRect(bx, horizonY - bh, 4, bh + 18);
    if (!isDay) {
      g.fillStyle = (i % 3 === 0) ? '#7cf2ff' : '#ffd28a';
      for (let wy = horizonY - bh + 4; wy < horizonY - 2; wy += 6) {
        if ((wy + i) % 4 === 0) g.fillRect(bx + 1, wy, 2, 2);
      }
    }
  }
  // CN Tower silhouette on horizon
  g.fillStyle = isDay ? '#35495c' : '#0a101b';
  g.fillRect(29, horizonY - 82, 2, 84);
  g.fillRect(27, horizonY - 58, 6, 4);
  if (!isDay) {
    g.fillStyle = '#3ef0ff';
    g.fillRect(27, horizonY - 57, 6, 2);
    g.fillStyle = '#ff4f7a';
    g.fillRect(29, horizonY - 83, 2, 3);
  }
  const skyTex = new THREE.CanvasTexture(c);
  if (THREE.sRGBEncoding !== undefined && renderer.outputEncoding === THREE.sRGBEncoding) {
    skyTex.encoding = THREE.sRGBEncoding;
  }
  const tempGeos = [], tempMats = [];
  const skyGeo = new THREE.SphereGeometry(50, 32, 16);
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide });
  tempGeos.push(skyGeo); tempMats.push(skyMat);
  envScene.add(new THREE.Mesh(skyGeo, skyMat));
  const panelGeo = isDay ? new THREE.PlaneGeometry(14, 14) : new THREE.PlaneGeometry(5, 9);
  tempGeos.push(panelGeo);
  const cols = isDay ? [0x88b4dc, 0x77a6d1, 0x9ac1e4, 0x6b9ac7, 0xa8cbe8, 0x7caad4] : [0xffd59a, 0xffb36b, 0x9fd2ff, 0xffffff, 0x70a0d0, 0x63f0ff];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const pm = new THREE.MeshBasicMaterial({ color: cols[i % cols.length] });
    tempMats.push(pm);
    const m = new THREE.Mesh(panelGeo, pm);
    m.position.set(Math.cos(a) * 30, 2 + (i % 3) * 5, Math.sin(a) * 30);
    m.lookAt(0, 4, 0);
    envScene.add(m);
  }
  const topGeo = new THREE.CircleGeometry(10, 24);
  const topMat = new THREE.MeshBasicMaterial({ color: isDay ? 0x6c9dc9 : 0x8090c0 });
  tempGeos.push(topGeo); tempMats.push(topMat);
  const top = new THREE.Mesh(topGeo, topMat);
  top.position.y = 45; top.rotation.x = Math.PI / 2;
  envScene.add(top);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  skyTex.dispose();
  for (let i = 0; i < tempGeos.length; i++) tempGeos[i].dispose();
  for (let i = 0; i < tempMats.length; i++) tempMats[i].dispose();
  return rt.texture;
}

function getMainlandFogDensity() {
  return (city && city.getTimeOfDay && city.getTimeOfDay() === 'day') ? 0.00048 : 0.0018;
}

function getCityTimeOfDay() {
  return (city && city.getTimeOfDay) ? city.getTimeOfDay() : 'night';
}

function syncSceneFog() {
  if (!scene.fog) return;
  const isDay = (getCityTimeOfDay() === 'day');
  if (state.isUnderground) {
    if (scene.fog.color && typeof scene.fog.color.setHex === 'function') scene.fog.color.setHex(0x0c1018);
    scene.fog.density = 0.0085;
    return;
  }
  if (scene.fog.color && typeof scene.fog.color.setHex === 'function') {
    scene.fog.color.setHex(isDay ? 0x8cb7db : 0x0c1322);
  }
  if (state.onPlane) scene.fog.density = 0.00022;
  else if (isDay) scene.fog.density = 0.00048;
  else if (state.onIsland || state.onFerry) scene.fog.density = 0.0014;
  else scene.fog.density = 0.0018;
}

function setCityTimeOfDay(mode, fromNet, byName) {
  const tod = (mode === 'day') ? 'day' : 'night';
  const isDay = (tod === 'day');
  if (city && city.setTimeOfDay) city.setTimeOfDay(tod);
  if (islands && islands.setTimeOfDay) islands.setTimeOfDay(isDay);
  if (traffic && traffic.setTimeOfDay) traffic.setTimeOfDay(isDay);
  if (typeof document !== 'undefined' && document.body && document.body.classList) {
    if (isDay) document.body.classList.add('day-mode');
    else document.body.classList.remove('day-mode');
  }
  if (!IS_LITE_HW) {
    try {
      if (isDay) {
        if (!dayEnvMap) dayEnvMap = buildCityEnvMap(renderer, true);
        scene.environment = dayEnvMap;
      } else {
        if (!nightEnvMap) nightEnvMap = buildCityEnvMap(renderer, false);
        scene.environment = nightEnvMap;
      }
    } catch (e) { }
  }
  if (renderer && typeof renderer.toneMappingExposure === 'number') {
    renderer.toneMappingExposure = isDay ? 0.86 : 1.0;
  }
  if (bloomPass) {
    bloomPass.enabled = true;
    bloomPass.strength = isDay ? 0.0 : 0.85;
    bloomPass.radius = isDay ? 0.2 : 0.5;
    bloomPass.threshold = isDay ? 1.5 : 0.80;
  }
  syncSceneFog();
  const todBadge = document.getElementById('tod-badge');
  if (todBadge) {
    todBadge.innerText = isDay ? '☀️ DAYTIME' : '🌙 NIGHTTIME';
    todBadge.className = isDay ? 'tag tod-day' : 'tag tod-night';
  }
  if (!fromNet && window.multiplayer && window.multiplayer.sendTimeOfDay) {
    window.multiplayer.sendTimeOfDay(tod);
  }
  if (fromNet && byName && typeof showAnnouncement === 'function') {
    showAnnouncement(`${isDay ? '☀️ DAYTIME' : '🌙 NIGHTTIME'} IN TORONTO (${String(byName).toUpperCase()})`, 2200);
  }
  return tod;
}

// --- Bloom post-processing (lit windows, neon, lamps, CN Tower LEDs glow) ---
let composer = null, bloomPass = null, outputEncodingPass = null;
function setupPostFX() {
  if (IS_PERF_HW) return; // Keep Windows integrated GPU / Chromebook fill-rate fast and single-pass
  if (!THREE.EffectComposer || !THREE.RenderPass || !THREE.UnrealBloomPass) return; // scripts not loaded: plain render
  const pr = (renderer && typeof renderer.getPixelRatio === 'function') ? renderer.getPixelRatio() : 1;
  const size = (renderer && typeof renderer.getDrawingBufferSize === 'function')
    ? renderer.getDrawingBufferSize(new THREE.Vector2())
    : new THREE.Vector2(window.innerWidth, window.innerHeight);
  const caps = (renderer && renderer.capabilities) ? renderer.capabilities : {};
  const gl = (renderer && typeof renderer.getContext === 'function') ? renderer.getContext() : null;
  const supportsHalfFloatRT = !!(
    THREE.HalfFloatType && caps.isWebGL2 && gl && typeof gl.getExtension === 'function' &&
    (gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))
  );
  let rt;
  if (pr < 1.75 && caps.isWebGL2 && THREE.WebGLMultisampleRenderTarget) {
    // Only allocate a multisample RT when MSAA samples > 0; RGBA8 avoids ANGLE/Metal MSAA HalfFloat FBO issues
    rt = new THREE.WebGLMultisampleRenderTarget(size.x, size.y, { format: THREE.RGBAFormat });
    rt.samples = 2;
  } else if (THREE.WebGLRenderTarget) {
    const rtOpts = { format: THREE.RGBAFormat };
    if (supportsHalfFloatRT) rtOpts.type = THREE.HalfFloatType;
    rt = new THREE.WebGLRenderTarget(size.x, size.y, rtOpts);
  }
  composer = new THREE.EffectComposer(renderer, rt);
  composer.setPixelRatio(pr);
  composer.setSize(window.innerWidth, window.innerHeight);
  composer.addPass(new THREE.RenderPass(scene, camera));
  const isDayInit = (getCityTimeOfDay() === 'day');
  const halfW = Math.max(1, Math.floor(window.innerWidth * 0.5));
  const halfH = Math.max(1, Math.floor(window.innerHeight * 0.5));
  bloomPass = new THREE.UnrealBloomPass(
    new THREE.Vector2(halfW, halfH),
    isDayInit ? 0.0 : 0.85,
    isDayInit ? 0.2 : 0.5,
    isDayInit ? 1.5 : 0.8
  );
  bloomPass.setSize(halfW, halfH);
  composer.addPass(bloomPass);
  if (THREE.ShaderPass && THREE.sRGBEncoding !== undefined && renderer.outputEncoding === THREE.sRGBEncoding) {
    outputEncodingPass = new THREE.ShaderPass({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform sampler2D tDiffuse;',
        'varying vec2 vUv;',
        'void main() {',
        '  gl_FragColor = texture2D(tDiffuse, vUv);',
        '  #include <encodings_fragment>',
        '}'
      ].join('\n')
    });
    if (outputEncodingPass.material) outputEncodingPass.material.toneMapped = false;
    composer.addPass(outputEncodingPass);
  }
}

// Build Toronto City from real OpenStreetMap data with CN Tower Peace Sanctuary
const city = (typeof window.buildTorontoCity === 'function') ? window.buildTorontoCity(scene) : null;
// Build Dedicated Toronto Islands Archipelago asynchronously after initial UI paint (or on demand)
let islands = null;
if (typeof window !== 'undefined') window.islands = null;
let traffic = null;
let _initialEnemiesSpawned = false;

function ensureIslandsLoaded() {
  if (islands || typeof window.buildTorontoIslands !== 'function') return islands;
  islands = window.buildTorontoIslands(scene);
  if (typeof window !== 'undefined') window.islands = islands;
  if (islands && islands.setTimeOfDay) {
    islands.setTimeOfDay(getCityTimeOfDay() === 'day');
  }
  if (IS_LITE_HW && islands && islands.group) {
    islands.group.visible = !!(player.pos.z > 220 || player.pos.y > 30 || state.onFerry || state.onIsland || state.onPlane);
  }
  return islands;
}

function ensureTrafficLoaded() {
  if (traffic || !city || typeof window.createTraffic !== 'function') return traffic;
  traffic = window.createTraffic(scene, city, audio, { count: IS_LITE_HW ? 16 : (IS_BALANCED_HW ? 22 : 30) });
  if (traffic && traffic.setTimeOfDay) {
    traffic.setTimeOfDay(getCityTimeOfDay() === 'day');
  }
  return traffic;
}

const player = {
  pos: camera.position,
  velocity: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  isGrounded: true,
  bobTimer: 0,
  speed: 7.0,
  sprintSpeed: 11.5,
  jumpStrength: 9.0
};

// Curated Toronto landmark tour index & initial player spawn
let currentTourIndex = 0;
if (city && city.start) {
  player.pos.set(city.start.x, 1.7, city.start.z);
  player.yaw = city.startYaw;
  camera.rotation.order = 'YXZ';
  camera.rotation.y = city.startYaw;
  if (city.spawnLocations && city.start.index !== undefined) {
    currentTourIndex = city.start.index;
  }
}

// Colliders array (for fallback or supplemental obstacles)
const colliders = [];

// Texture Generators
function createProceduralTexture(type) {
  const canvas = document.createElement('canvas');
  const size = (type === 'crate') ? 512 : 256;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (type === 'wall') {
    ctx.fillStyle = '#1c202a';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#2d3345';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 248);
  } else if (type === 'floor') {
    ctx.fillStyle = '#111318';
    ctx.fillRect(0, 0, 256, 256);
  } else if (type === 'crate') {
    ctx.fillStyle = '#8d5b2b';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#623c1a';
    ctx.fillRect(24, 24, 464, 464);
    // Horizontal wood planks and grain detail
    for (let y = 32; y < 480; y += 64) {
      ctx.fillStyle = ((y / 64) % 2 === 0) ? 'rgba(138,88,42,0.28)' : 'rgba(62,36,16,0.28)';
      ctx.fillRect(24, y, 464, 58);
      ctx.fillStyle = 'rgba(28,15,6,0.55)';
      ctx.fillRect(24, y + 58, 464, 4);
    }
    for (let g = 0; g < 60; g++) {
      ctx.fillStyle = (g % 2 === 0) ? 'rgba(42,24,10,0.22)' : 'rgba(176,120,66,0.16)';
      ctx.fillRect(28, 30 + ((g * 37) % 452), 456, 2);
    }
    // Outer frame + diagonal brace + steel corner brackets
    ctx.strokeStyle = '#3d2510';
    ctx.lineWidth = 26;
    ctx.strokeRect(16, 16, 480, 480);
    ctx.beginPath();
    ctx.moveTo(18, 18); ctx.lineTo(494, 494);
    ctx.moveTo(494, 18); ctx.lineTo(18, 494);
    ctx.stroke();
    ctx.fillStyle = '#48505c';
    ctx.fillRect(8, 8, 48, 48); ctx.fillRect(456, 8, 48, 48);
    ctx.fillRect(8, 456, 48, 48); ctx.fillRect(456, 456, 48, 48);
    ctx.fillStyle = '#ffea00';
    ctx.font = 'bold 68px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SUPPLY', 256, 276);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  if (THREE.sRGBEncoding !== undefined && renderer && renderer.outputEncoding === THREE.sRGBEncoding) {
    texture.encoding = THREE.sRGBEncoding;
  }
  return texture;
}

function upgradeSceneTextureQuality() {
  if (!scene || typeof scene.traverse !== 'function') return;
  const caps = (renderer && renderer.capabilities) ? renderer.capabilities : {};
  const maxAniso = (!IS_PERF_HW && typeof caps.getMaxAnisotropy === 'function')
    ? Math.max(1, Math.min(16, caps.getMaxAnisotropy() || 1))
    : 1;
  const srgbOn = (THREE.sRGBEncoding !== undefined && renderer && renderer.outputEncoding === THREE.sRGBEncoding);
  const seen = new Set();
  const slots = ['map', 'emissiveMap', 'roughnessMap', 'bumpMap', 'normalMap', 'alphaMap'];
  const upgradeMat = (mat) => {
    if (!mat) return;
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const tex = mat[slot];
      if (!tex || seen.has(tex)) continue;
      seen.add(tex);
      if (typeof tex.anisotropy === 'number' && maxAniso > 1) {
        tex.anisotropy = Math.max(tex.anisotropy, maxAniso);
      }
      if (srgbOn && (slot === 'map' || slot === 'emissiveMap') && tex.encoding !== THREE.sRGBEncoding) {
        tex.encoding = THREE.sRGBEncoding;
      }
    }
  };
  scene.traverse((obj) => {
    const mat = obj && obj.material;
    if (!mat) return;
    if (Array.isArray(mat)) {
      for (let i = 0; i < mat.length; i++) upgradeMat(mat[i]);
    } else {
      upgradeMat(mat);
    }
  });
}

const crateTex = createProceduralTexture('crate');

if (city) {
  // Lighting, fog and sky are owned by city.js (buildTorontoCity).
  setCityTimeOfDay(city.getTimeOfDay ? city.getTimeOfDay() : 'night', true);
  upgradeSceneTextureQuality();
  const todBadgeEl = document.getElementById('tod-badge');
  if (todBadgeEl) {
    todBadgeEl.addEventListener('click', (e) => {
      e.stopPropagation();
      const nextTod = getCityTimeOfDay() === 'day' ? 'night' : 'day';
      setCityTimeOfDay(nextTod, false);
      showAnnouncement(nextTod === 'day' ? '☀️ SWITCHED TO TORONTO DAYTIME' : '🌙 SWITCHED TO TORONTO NIGHTTIME', 2000);
    });
  }
} else {
  // Fallback Indoor Enclosed Arena if map data failed to load
  scene.fog = new THREE.FogExp2(0x0a0c12, 0.038);
  const ambLight = new THREE.AmbientLight(0x2a2f3d, 1.4);
  scene.add(ambLight);

  const mainLight = new THREE.PointLight(0xff4422, 2.8, 45);
  mainLight.position.set(0, 6, 0);
  scene.add(mainLight);

  const floorTex = createProceduralTexture('floor');
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.7 }));
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const wallTex = createProceduralTexture('wall');
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.65 });
  function addWall(x, z, width, depth, height = 6.2) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), wallMat);
    wall.position.set(x, height / 2, z);
    scene.add(wall);
    colliders.push({ box: new THREE.Box3().setFromObject(wall), mesh: wall });
  }
  addWall(0, -40, 80, 2.5); addWall(0, 40, 80, 2.5);
  addWall(-40, 0, 2.5, 80); addWall(40, 0, 2.5, 80);
}

// ============================================================================
// 3D FIRST-PERSON VIEWMODEL — stylised armoured gauntlets + kicking leg
// ============================================================================
const armsRig = new THREE.Group();
camera.add(armsRig);
scene.add(camera);

// A small key light that rides with the camera so the hands always read,
// even in dark alleys between street lamps (standard FPS viewmodel trick).
const viewmodelLight = new THREE.PointLight(0xffe2c4, 0.3, 1.6, 2);
viewmodelLight.position.set(0.45, 0.5, 0.2);
camera.add(viewmodelLight);

// Rounded box: a box whose vertices are pushed onto a rounded shell, with
// smooth analytic normals. Gives soft, organic shapes without extra libraries.
function roundedBoxGeo(w, h, d, r, seg = 3) {
  r = Math.min(r, w / 2, h / 2, d / 2);
  const g = new THREE.BoxGeometry(w, h, d, seg * 2, seg * 2, seg * 2);
  const p = g.attributes.position, n = g.attributes.normal;
  const ix = w / 2 - r, iy = h / 2 - r, iz = d / 2 - r;
  const v = new THREE.Vector3(), c = new THREE.Vector3(), off = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.set(THREE.MathUtils.clamp(v.x, -ix, ix), THREE.MathUtils.clamp(v.y, -iy, iy), THREE.MathUtils.clamp(v.z, -iz, iz));
    off.subVectors(v, c);
    if (off.lengthSq() < 1e-12) off.fromBufferAttribute(n, i);
    off.normalize();
    p.setXYZ(i, c.x + off.x * r, c.y + off.y * r, c.z + off.z * r);
    n.setXYZ(i, off.x, off.y, off.z);
  }
  return g;
}

const VM_MATS = {
  brass: new THREE.MeshStandardMaterial({ color: 0xd9a845, roughness: 0.22, metalness: 1.0 }),
  denim: new THREE.MeshStandardMaterial({ color: 0x232c3d, roughness: 0.9, metalness: 0.0 }),
  leather: new THREE.MeshStandardMaterial({ color: 0x2b1e16, roughness: 0.38, metalness: 0.05 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.95, metalness: 0.0 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.3, metalness: 1.0 }),
  lace: new THREE.MeshStandardMaterial({ color: 0x6b5232, roughness: 0.9, metalness: 0.0 })
};

function buildArmMesh(isLeft = false) {
  // Stylised armoured gauntlet: the original chunky block look, but beveled,
  // layered and properly lit instead of raw boxes.
  const arm = new THREE.Group();
  arm.rotation.order = 'YXZ';
  const plateMat = new THREE.MeshStandardMaterial({ color: 0x2a303b, roughness: 0.35, metalness: 0.8 });
  const padMat = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.7, metalness: 0.1 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xb8432c, roughness: 0.4, metalness: 0.6 });

  const bracer = new THREE.Mesh(roundedBoxGeo(0.12, 0.11, 0.36, 0.035), padMat);
  bracer.position.z = -0.12; arm.add(bracer);
  const plate = new THREE.Mesh(roundedBoxGeo(0.13, 0.05, 0.3, 0.02), plateMat);
  plate.position.set(0, 0.045, -0.13); arm.add(plate);
  const stripe = new THREE.Mesh(roundedBoxGeo(0.022, 0.052, 0.28, 0.008), trimMat);
  stripe.position.set(0, 0.05, -0.13); arm.add(stripe);
  const cuff = new THREE.Mesh(roundedBoxGeo(0.14, 0.13, 0.05, 0.02), plateMat);
  cuff.position.z = -0.3; arm.add(cuff);

  const fist = new THREE.Group(); fist.position.z = -0.41; arm.add(fist);
  fist.add(new THREE.Mesh(roundedBoxGeo(0.15, 0.13, 0.15, 0.04), padMat));
  const knuckles = new THREE.Mesh(roundedBoxGeo(0.155, 0.075, 0.05, 0.02), plateMat);
  knuckles.position.set(0, 0.025, -0.065); fist.add(knuckles);
  const fingerSeam = new THREE.Mesh(roundedBoxGeo(0.15, 0.006, 0.02, 0.003), padMat);
  [-0.035, 0, 0.035].forEach(x => { const m = fingerSeam.clone(); m.scale.set(0.04, 8, 1); m.position.set(x, -0.025, -0.075); fist.add(m); });
  const thumb = new THREE.Mesh(roundedBoxGeo(0.04, 0.045, 0.09, 0.016), padMat);
  thumb.position.set((isLeft ? 1 : -1) * 0.07, -0.025, -0.03); fist.add(thumb);

  const brass = new THREE.Group();
  const spikeGeo = new THREE.ConeGeometry(0.014, 0.04, 8);
  [-0.054, -0.018, 0.018, 0.054].forEach(x => {
    const sp = new THREE.Mesh(spikeGeo, VM_MATS.brass);
    sp.rotation.x = -Math.PI / 2; sp.position.set(x, 0.03, -0.105); brass.add(sp);
  });
  brass.visible = false; fist.add(brass);
  arm.userData.brass = brass;
  return arm;
}

const rightArm = buildArmMesh(false);
armsRig.add(rightArm);
const leftArm = buildArmMesh(true);
armsRig.add(leftArm);

// ---------------------------------------------------------------------------
// Kicking leg: hip pivot -> thigh -> knee pivot -> shin -> boot (sole faces
// the target at full extension, like a real push kick seen from first person)
// ---------------------------------------------------------------------------
function buildKickLeg() {
  const hip = new THREE.Group();
  const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.08, 0.44, 16), VM_MATS.denim);
  thigh.position.y = -0.22;
  hip.add(thigh);

  const knee = new THREE.Group();
  knee.position.y = -0.44;
  hip.add(knee);
  const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 10), VM_MATS.denim);
  knee.add(kneeCap);
  const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.064, 0.42, 16), VM_MATS.denim);
  shin.position.y = -0.21;
  knee.add(shin);
  const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.082, 0.05, 16), VM_MATS.denim);
  hem.position.y = -0.36;
  knee.add(hem);

  // Combat boot (toe toward -Z when the leg hangs straight down)
  const boot = new THREE.Group();
  boot.position.y = -0.44;
  knee.add(boot);
  const shaft = new THREE.Mesh(roundedBoxGeo(0.118, 0.17, 0.13, 0.04), VM_MATS.leather);
  shaft.position.set(0, 0.02, 0.01);
  boot.add(shaft);
  const vamp = new THREE.Mesh(roundedBoxGeo(0.112, 0.085, 0.25, 0.038), VM_MATS.leather);
  vamp.position.set(0, -0.06, -0.07);
  boot.add(vamp);
  const toeCap = new THREE.Mesh(roundedBoxGeo(0.114, 0.072, 0.075, 0.034), VM_MATS.leather);
  toeCap.position.set(0, -0.068, -0.172);
  boot.add(toeCap);
  // Midsole + lugged outsole
  const sole = new THREE.Mesh(roundedBoxGeo(0.128, 0.03, 0.32, 0.012), VM_MATS.rubber);
  sole.position.set(0, -0.112, -0.062);
  boot.add(sole);
  const heel = new THREE.Mesh(roundedBoxGeo(0.124, 0.032, 0.085, 0.01), VM_MATS.rubber);
  heel.position.set(0, -0.14, 0.05);
  boot.add(heel);
  const lugGeo = roundedBoxGeo(0.11, 0.014, 0.022, 0.005);
  for (let i = 0; i < 6; i++) {
    const lug = new THREE.Mesh(lugGeo, VM_MATS.rubber);
    lug.position.set(0, -0.131, -0.2 + i * 0.03);
    boot.add(lug);
  }
  // Laces + steel eyelets
  const laceGeo = roundedBoxGeo(0.07, 0.008, 0.01, 0.003);
  const eyeletGeo = new THREE.SphereGeometry(0.006, 6, 4);
  for (let i = 0; i < 6; i++) {
    const y = -0.01 + i * 0.022, z = -0.11 + i * 0.022;
    const lace = new THREE.Mesh(laceGeo, VM_MATS.lace);
    lace.position.set(0, y, z - 0.02);
    lace.rotation.x = -0.9;
    boot.add(lace);
    [-1, 1].forEach(sx => {
      const e = new THREE.Mesh(eyeletGeo, VM_MATS.steel);
      e.position.set(sx * 0.04, y, z - 0.02);
      boot.add(e);
    });
  }

  boot.scale.setScalar(1.5);
  hip.userData = { knee, boot };
  return hip;
}

const kickLeg = buildKickLeg();
kickLeg.position.set(0.17, -0.3, 0.1);
kickLeg.scale.setScalar(1.3);
kickLeg.rotation.order = 'YXZ';
kickLeg.visible = false;
armsRig.add(kickLeg);

// Kept for backward compatibility with any code that toggles bootGroup
const bootGroup = kickLeg;

// Canadian Hockey Stick for Berserk Rage Mode
function buildHockeyStickMesh() {
  const stickGroup = new THREE.Group();

  const mapleMat = new THREE.MeshStandardMaterial({
    color: 0xdfad7b,
    roughness: 0.4,
    metalness: 0.1
  });
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x242426,
    roughness: 0.35,
    metalness: 0.3
  });
  const redMat = new THREE.MeshStandardMaterial({
    color: 0xd90429, // Team Canada Crimson Red
    roughness: 0.35,
    metalness: 0.2
  });
  const whiteTapeMat = new THREE.MeshStandardMaterial({
    color: 0xf4f4f5, // Hockey friction tape
    roughness: 0.85,
    metalness: 0.05
  });
  const blackBladeMat = new THREE.MeshStandardMaterial({
    color: 0x18181b, // Black cloth tape on blade
    roughness: 0.9,
    metalness: 0.05
  });
  const gloveMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c, // Red Canadian Hockey Glove
    roughness: 0.55,
    metalness: 0.2
  });
  const gloveCuffMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.6,
    metalness: 0.1
  });

  // 1. RECTANGULAR COMPOSITE SHAFT
  // Length from y = -0.55 up to y = +0.40 (total 0.95m)
  const shaftGeo = new THREE.BoxGeometry(0.032, 0.95, 0.022);
  const shaft = new THREE.Mesh(shaftGeo, carbonMat);
  shaft.position.set(0, -0.05, 0);
  stickGroup.add(shaft);

  // Maple wood face inlay along front of shaft
  const inlayGeo = new THREE.BoxGeometry(0.028, 0.92, 0.003);
  const inlay = new THREE.Mesh(inlayGeo, mapleMat);
  inlay.position.set(0, -0.05, 0.011);
  stickGroup.add(inlay);

  // Butt-end grip tape at bottom handle
  const buttKnob = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.06, 0.028), whiteTapeMat);
  buttKnob.position.set(0, -0.52, 0);
  stickGroup.add(buttKnob);

  const buttGrip = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.18, 0.025), whiteTapeMat);
  buttGrip.position.set(0, -0.42, 0);
  stickGroup.add(buttGrip);

  // Canadian Decals & Racing Stripes on upper shaft
  const stripeGeo1 = new THREE.BoxGeometry(0.035, 0.08, 0.025);
  const stripe1 = new THREE.Mesh(stripeGeo1, redMat);
  stripe1.position.set(0, 0.10, 0);
  stickGroup.add(stripe1);

  const stripeGeo2 = new THREE.BoxGeometry(0.035, 0.03, 0.025);
  const stripe2 = new THREE.Mesh(stripeGeo2, whiteTapeMat);
  stripe2.position.set(0, 0.16, 0);
  stickGroup.add(stripe2);

  const stripeGeo3 = new THREE.BoxGeometry(0.035, 0.08, 0.025);
  const stripe3 = new THREE.Mesh(stripeGeo3, redMat);
  stripe3.position.set(0, 0.22, 0);
  stickGroup.add(stripe3);

  // 2. THE TOP: HOSEL + ONE-PIECE CURVED, TAPED BLADE
  // The blade is a single extruded silhouette (heel -> rounded toe) that is then
  // bent along a curve, so it reads as one smooth hooked blade instead of boxes.
  const bladeGroup = new THREE.Group();
  bladeGroup.position.set(0, 0.40, 0);

  const BLADE_LEN = 0.30;   // heel to toe (m)
  const BLADE_H = 0.074;    // blade height at the heel
  const BLADE_T = 0.012;    // blade thickness
  const PHI0 = 0.35, PHI1 = 1.5;               // blade direction at heel -> toe (the hook)
  const BEND_K = (PHI1 - PHI0) / BLADE_LEN;    // curvature (rad per metre)
  const RISE = 0.1;                            // toe sits slightly higher than the heel
  const HEEL = new THREE.Vector3(-0.03, 0.035, -0.01);

  // Map flat blade coordinates (u along length, v up the height, w through the
  // thickness) onto the curved blade. Centreline is the integral of a direction
  // vector whose angle grows linearly: d(phi) = (-cos phi, 0, -sin phi).
  function bendBladePoint(u, v, w, out) {
    const phi = PHI0 + BEND_K * u;
    const cx = -(Math.sin(phi) - Math.sin(PHI0)) / BEND_K;
    const cz = (Math.cos(phi) - Math.cos(PHI0)) / BEND_K;
    // n = horizontal normal to the blade face
    out.set(HEEL.x + cx + Math.sin(phi) * w, HEEL.y + v + RISE * u, HEEL.z + cz - Math.cos(phi) * w);
    return out;
  }
  function bendGeometry(geo) {
    const p = geo.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      bendBladePoint(p.getX(i), p.getY(i), p.getZ(i), v);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Blade silhouette: straight heel, gently rising top edge, rounded toe.
  // Edges are subdivided so the bend stays smooth.
  const outline = new THREE.Shape();
  const SEG = 28, TOE_R = 0.034, toeStart = BLADE_LEN - TOE_R;
  outline.moveTo(0, 0);
  for (let i = 1; i <= SEG; i++) outline.lineTo(toeStart * i / SEG, 0.004 * Math.sin(Math.PI * i / SEG)); // slight rocker
  const topAt = u => BLADE_H + 0.006 * (u / BLADE_LEN);
  const toeCy = topAt(toeStart) / 2, toeRy = topAt(toeStart) / 2;
  for (let i = 1; i <= 12; i++) {            // elliptical toe
    const a = -Math.PI / 2 + Math.PI * i / 12;
    outline.lineTo(toeStart + Math.cos(a) * TOE_R, toeCy + Math.sin(a) * toeRy);
  }
  for (let i = SEG - 1; i >= 0; i--) outline.lineTo(toeStart * i / SEG, topAt(toeStart * i / SEG));
  outline.closePath();

  const bladeGeo = new THREE.ExtrudeGeometry(outline, {
    depth: BLADE_T, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 2, curveSegments: 4
  });
  bladeGeo.translate(0, 0, -BLADE_T / 2);
  bendGeometry(bladeGeo);

  // Cloth tape texture: black wrap with overlapping diagonal passes + puck scuffs
  const tapeCanvas = document.createElement('canvas');
  tapeCanvas.width = 512; tapeCanvas.height = 128;
  const tctx = tapeCanvas.getContext('2d');
  tctx.fillStyle = '#16171a'; tctx.fillRect(0, 0, 512, 128);
  for (let x = -128; x < 640; x += 22) {          // tape overlap seams
    tctx.strokeStyle = 'rgba(255,255,255,0.09)'; tctx.lineWidth = 2;
    tctx.beginPath(); tctx.moveTo(x, 0); tctx.lineTo(x + 40, 128); tctx.stroke();
    tctx.strokeStyle = 'rgba(0,0,0,0.5)'; tctx.lineWidth = 1;
    tctx.beginPath(); tctx.moveTo(x + 2, 0); tctx.lineTo(x + 42, 128); tctx.stroke();
  }
  for (let i = 0; i < 2500; i++) {                // cloth weave
    tctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.04})`;
    tctx.fillRect(Math.random() * 512, Math.random() * 128, 1, 1);
  }
  for (let i = 0; i < 9; i++) {                   // grey puck marks near the middle of the blade
    tctx.fillStyle = `rgba(140,140,150,${0.15 + Math.random() * 0.2})`;
    tctx.beginPath();
    tctx.ellipse(150 + Math.random() * 220, 30 + Math.random() * 70, 6 + Math.random() * 16, 2 + Math.random() * 4, Math.random(), 0, Math.PI * 2);
    tctx.fill();
  }
  const tapeTex = new THREE.CanvasTexture(tapeCanvas);
  tapeTex.wrapS = tapeTex.wrapT = THREE.RepeatWrapping;
  tapeTex.repeat.set(1 / BLADE_LEN, 1 / 0.08);    // ExtrudeGeometry UVs are in metres
  const bladeTapeMat = new THREE.MeshStandardMaterial({ map: tapeTex, roughness: 0.92, metalness: 0.0 });

  const blade = new THREE.Mesh(bladeGeo, bladeTapeMat);
  bladeGroup.add(blade);

  // White tape band at the heel (a common way players finish the wrap)
  const heelBand = new THREE.ExtrudeGeometry((() => {
    const sh = new THREE.Shape();
    sh.moveTo(0.012, -0.002); sh.lineTo(0.034, -0.002); sh.lineTo(0.034, topAt(0.034) + 0.002); sh.lineTo(0.012, topAt(0.012) + 0.002); sh.closePath();
    return sh;
  })(), { depth: BLADE_T + 0.003, bevelEnabled: false });
  heelBand.translate(0, 0, -(BLADE_T + 0.003) / 2);
  bendGeometry(heelBand);
  bladeGroup.add(new THREE.Mesh(heelBand, whiteTapeMat));

  // Hosel: tapered neck from the top of the shaft into the heel of the blade
  const heelTop = bendBladePoint(0.004, BLADE_H * 0.55, 0, new THREE.Vector3());
  const neckLen = heelTop.length();
  const hosel = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.015, neckLen, 10), carbonMat);
  hosel.position.copy(heelTop).multiplyScalar(0.5);
  hosel.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), heelTop.clone().normalize());
  bladeGroup.add(hosel);

  // Red maple leaf decal, bent onto both faces of the blade near the heel
  const leaf = new THREE.Shape();
  const leafPts = [
    [0, 1], [0.18, 0.62], [0.42, 0.74], [0.36, 0.38], [0.72, 0.52], [0.62, 0.32], [0.92, 0.2],
    [0.5, -0.18], [0.56, -0.36], [0.06, -0.3], [0.06, -0.62], [-0.06, -0.62], [-0.06, -0.3],
    [-0.56, -0.36], [-0.5, -0.18], [-0.92, 0.2], [-0.62, 0.32], [-0.72, 0.52], [-0.36, 0.38], [-0.42, 0.74], [-0.18, 0.62]
  ];
  leafPts.forEach(([x, y], i) => (i ? leaf.lineTo(x, y) : leaf.moveTo(x, y)));
  leaf.closePath();
  const leafRed = new THREE.MeshStandardMaterial({ color: 0xd90429, roughness: 0.4, metalness: 0.1, side: THREE.DoubleSide });
  [1, -1].forEach(side => {
    const g = new THREE.ShapeGeometry(leaf);
    g.scale(0.017, 0.017, 1);
    g.translate(0.075, BLADE_H * 0.5, side * (BLADE_T / 2 + 0.0022));
    bladeGroup.add(new THREE.Mesh(bendGeometry(g), leafRed));
  });

  stickGroup.add(bladeGroup);

  // 3. TWO CANADIAN HOCKEY GLOVES AT HANDLE (BOTTOM)
  // Lower hand (near butt end, y = -0.36)
  const buttGlove = new THREE.Group();
  const bgFist = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.15), gloveMat);
  const bgCuff = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.13), gloveCuffMat);
  bgCuff.position.set(0.02, -0.08, 0);
  buttGlove.add(bgFist);
  buttGlove.add(bgCuff);
  buttGlove.position.set(0, -0.36, 0);
  stickGroup.add(buttGlove);

  // Upper hand (guide/power hand, y = -0.12)
  const powerGlove = new THREE.Group();
  const pgFist = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.15), gloveMat);
  const pgCuff = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.13), gloveCuffMat);
  pgCuff.position.set(0.02, -0.08, 0);
  powerGlove.add(pgFist);
  powerGlove.add(pgCuff);
  powerGlove.position.set(0, -0.12, 0);
  stickGroup.add(powerGlove);

  // First-person idle stance
  stickGroup.position.set(0.22, -0.26, -0.44);
  stickGroup.rotation.set(-0.22, -0.42, 0.38);
  stickGroup.visible = false;

  return stickGroup;
}

const hockeyStick = buildHockeyStickMesh();
armsRig.add(hockeyStick);

// ============================================================================
// SUPPLY CRATES & EXPLOSIVE BARRELS
// ============================================================================
const crates = [];
const crateGeo = new THREE.BoxGeometry(1.8, 1.8, 1.8);
const crateMat = new THREE.MeshStandardMaterial({ map: crateTex, roughness: 0.6 });

const crateLocations = [
  { x: -6, z: -10, loot: 'HOOK', desc: 'BRASS KNUCKLES! UNLOCKED THUNDER HOOK [2]' },
  { x: 8, z: -10, loot: 'KICK', desc: 'COMBAT BOOTS! UNLOCKED MIGHTY KICK [3 / E]' },
  { x: 0, z: -30, loot: 'SLAM', desc: 'METEOR GAUNTLET! UNLOCKED JUMP SLAM [4 / JUMP+ATTACK]' },
  { x: -28, z: -26, loot: 'HEALTH', desc: 'DOUBLE-DOUBLE & HONEY CRULLER! (+50 HP)' },
  { x: 28, z: -26, loot: 'ARMOR', desc: 'LEAFS VINTAGE GOALIE PADS! (+50 SHIELD)' },
  { x: -28, z: 26, loot: 'SLAM', desc: 'METEOR ENERGY RECHARGED! (+150 SCORE)' },
  { x: 28, z: 26, loot: 'HEALTH', desc: 'STREET MEAT HOT DOG & POUTINE! (+50 HP)' },
  { x: 0, z: 20, loot: 'KICK', desc: 'REINFORCED STEEL BOOTS!' }
];

state.totalBoxes = crateLocations.length;

function spawnCrates() {
  crates.forEach(c => {
    if (c.mesh) scene.remove(c.mesh);
  });
  crates.length = 0;

  let spots = [];
  if (city) {
    const pzX = (city.peaceZone ? city.peaceZone.x : city.start.x);
    const pzZ = (city.peaceZone ? city.peaceZone.z : city.start.z);
    const pzR = (city.peaceZone ? city.peaceZone.radius : 55);

    const torontoCrateTargets = [
      { x: pzX + (pzR + 15), z: pzZ + 5, loot: 'HOOK', desc: 'BRASS KNUCKLES! UNLOCKED THUNDER HOOK [2]' },
      { x: pzX - (pzR + 15), z: pzZ - 5, loot: 'KICK', desc: 'COMBAT BOOTS! UNLOCKED MIGHTY KICK [3 / E]' },
      { x: pzX + 10, z: pzZ + (pzR + 18), loot: 'SLAM', desc: 'METEOR GAUNTLET! UNLOCKED JUMP SLAM [4 / JUMP+ATTACK]' },
      { x: pzX - 10, z: pzZ - (pzR + 18), loot: 'HEALTH', desc: 'DOUBLE-DOUBLE & HONEY CRULLER! (+50 HP)' },
      { x: -160, z: -55, loot: 'ARMOR', desc: 'LEAFS VINTAGE GOALIE PADS! (+50 SHIELD)' },
      { x: -220, z: -70, loot: 'SLAM', desc: 'METEOR ENERGY RECHARGED! (+150 SCORE)' },
      { x: -140, z: 120, loot: 'HEALTH', desc: 'STREET MEAT HOT DOG & POUTINE! (+50 HP)' },
      { x: 40, z: 130, loot: 'KICK', desc: 'REINFORCED STEEL BOOTS!' }
    ];

    torontoCrateTargets.forEach(target => {
      let spot = city.findOpenSpot(target.x, target.z, 0, 20, 1.6);
      if (city.isInsidePeaceZone(spot.x, spot.z)) {
        spot = city.findOpenSpot(target.x, target.z, 25, 45, 1.6);
      }
      spots.push({ x: spot.x, z: spot.z, loot: target.loot, desc: target.desc });
    });
  } else {
    spots = crateLocations;
  }

  state.totalBoxes = spots.length;
  const hudBoxesEl = document.getElementById('hud-boxes');
  if (hudBoxesEl) hudBoxesEl.innerText = `${state.boxesSmashed}/${state.totalBoxes}`;
  spots.forEach((loc) => {
    const crate = new THREE.Mesh(crateGeo, crateMat);
    crate.position.set(loc.x, 0.9, loc.z);
    crate.castShadow = true;
    crate.receiveShadow = true;
    scene.add(crate);

    crates.push({
      mesh: crate,
      loot: loc.loot,
      desc: loc.desc,
      hp: 40,
      destroyed: false
    });
  });
}
spawnCrates();

// Loot Pickups (shared geometries, color materials, additive ground halo instead of PointLight)
const pickups = [];
let _pickupGeo = null;
let _pickupHaloGeo = null;
const _pickupMatCache = {};
const _pickupHaloMatCache = {};

function getEffectGroundY(x, y, z) {
  if (islands && islands.isInsideIslands && islands.isInsideIslands(x, z) && islands.floorAt) {
    return islands.floorAt(x, z, y);
  }
  if (city && city.floorAt) return city.floorAt(x, z, y);
  return 0;
}

function spawnPickup(x, y, z, loot, desc) {
  const group = new THREE.Group();
  group.position.set(x, y + 0.6, z);

  let color = 0xffcc00;
  if (loot === 'KICK') color = 0x00f0ff;
  if (loot === 'SLAM') color = 0xea80fc;
  if (loot === 'HEALTH') color = 0x22c55e;
  if (loot === 'ARMOR') color = 0x38bdf8;

  if (!_pickupGeo) _pickupGeo = new THREE.OctahedronGeometry(0.55, 0);
  if (!_pickupHaloGeo) {
    _pickupHaloGeo = new THREE.RingGeometry(0.45, 0.78, 24);
    if (_pickupHaloGeo.rotateX) _pickupHaloGeo.rotateX(-Math.PI / 2);
  }
  if (!_pickupMatCache[color]) {
    _pickupMatCache[color] = new THREE.MeshStandardMaterial({ color: color, emissive: color, emissiveIntensity: 0.65 });
  }
  if (!_pickupHaloMatCache[color]) {
    _pickupHaloMatCache[color] = new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
  }

  const itemMesh = new THREE.Mesh(_pickupGeo, _pickupMatCache[color]);
  group.add(itemMesh);

  const halo = new THREE.Mesh(_pickupHaloGeo, _pickupHaloMatCache[color]);
  halo.position.y = -0.48;
  group.add(halo);
  scene.add(group);

  pickups.push({
    group: group,
    loot: loot,
    desc: desc,
    initialY: y + 0.6,
    collected: false
  });
}

// 3D Particles (Pooled Blood, Splinters, Debris)
const particles = [];
const _debrisPool = [];
const _debrisMatCache = {};
let _debrisBoxGeo = null;
const MAX_ACTIVE_PARTICLES = 180;

function spawnDebris(x, y, z, colorHex, count = 20, speed = 7) {
  if (!_debrisBoxGeo) _debrisBoxGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  if (!_debrisMatCache[colorHex]) {
    _debrisMatCache[colorHex] = new THREE.MeshBasicMaterial({ color: colorHex });
  }
  const mat = _debrisMatCache[colorHex];
  const floorY = getEffectGroundY(x, Math.max(y, player ? player.pos.y : y), z) + 0.08;
  const maxAdd = Math.max(0, MAX_ACTIVE_PARTICLES - particles.length);
  const spawnCount = Math.min(count, maxAdd);

  for (let i = 0; i < spawnCount; i++) {
    let p = _debrisPool.pop();
    if (!p) {
      const pMesh = new THREE.Mesh(_debrisBoxGeo, mat);
      p = {
        mesh: pMesh,
        vx: 0, vy: 0, vz: 0,
        rx: 0, ry: 0,
        floorY: 0.1,
        life: 0, maxLife: 1
      };
    } else {
      p.mesh.material = mat;
    }
    p.mesh.visible = true;
    p.mesh.position.set(x, y, z);
    p.mesh.scale.set(1, 1, 1);
    if (p.mesh.rotation) p.mesh.rotation.set(Math.random() * 3.14, Math.random() * 3.14, 0);
    if (!p.mesh.parent) scene.add(p.mesh);

    const angle = Math.random() * Math.PI * 2;
    const upward = Math.random() * speed + 1.5;
    const spread = Math.random() * speed;
    p.vx = Math.cos(angle) * spread;
    p.vy = upward;
    p.vz = Math.sin(angle) * spread;
    p.rx = (Math.random() - 0.5) * 10;
    p.ry = (Math.random() - 0.5) * 10;
    p.floorY = floorY;
    p.life = 0.6 + Math.random() * 0.4;
    p.maxLife = p.life;
    particles.push(p);
  }
}

// Radial Shockwave Effect for Meteor Slam (pooled, simDt-driven, dynamic surface groundY)
const activeShockwaves = [];
const _shockwavePool = [];
let _shockwaveGeo = null;

function createMeteorShockwave(x, z, groundY) {
  if (!_shockwaveGeo) _shockwaveGeo = new THREE.RingGeometry(0.3, 1.0, 36);
  let sw = _shockwavePool.pop();
  if (!sw) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.95
    });
    const ring = new THREE.Mesh(_shockwaveGeo, mat);
    ring.rotation.x = -Math.PI / 2;
    sw = { ring, radius: 1.0, opacity: 0.95 };
  }
  const baseY = (groundY !== undefined) ? groundY : getEffectGroundY(x, player ? player.pos.y : 0, z);
  sw.radius = 1.0;
  sw.opacity = 0.95;
  sw.ring.visible = true;
  sw.ring.position.set(x, baseY + 0.08, z);
  sw.ring.scale.set(1, 1, 1);
  sw.ring.material.opacity = 0.95;
  if (!sw.ring.parent) scene.add(sw.ring);
  activeShockwaves.push(sw);
}

function updateShockwaves(dt) {
  for (let i = activeShockwaves.length - 1; i >= 0; i--) {
    const sw = activeShockwaves[i];
    sw.radius += dt * 34;
    sw.opacity -= dt * 3.7;
    sw.ring.scale.set(sw.radius, sw.radius, 1);
    sw.ring.material.opacity = Math.max(0, sw.opacity);
    if (sw.opacity <= 0) {
      sw.ring.visible = false;
      activeShockwaves.splice(i, 1);
      if (_shockwavePool.length < 8) _shockwavePool.push(sw);
      else scene.remove(sw.ring);
    }
  }
}

// ============================================================================
// 3D HUMANOID RIVAL FIGHTERS, CIVILIANS & BODY SNATCHERS
// ============================================================================
const enemies = [];

// ---------------------------------------------------------------------------
// MULTIPLAYER ROLE HELPERS
// One browser per room (the host) owns the ambient robots/snatchers/civilians.
// Guests render "mirrors" of them and forward their hits to the host.
// ---------------------------------------------------------------------------
const NET_PREFIX = Math.random().toString(36).slice(2, 6);
let netEnemySeq = 0;
function isNetGuest() {
  return !!(window.multiplayer && window.multiplayer.isGuest && window.multiplayer.isGuest());
}
function isNetHostWithPeers() {
  return !!(window.multiplayer && window.multiplayer.isHostWithPeers && window.multiplayer.isHostWithPeers());
}
// Positions (x,z) of every player whose game we're simulating enemies for (zero per-frame allocs)
const _playerPosPool = [{ x: 0, z: 0 }];
const _playerPosOut = [];
function allPlayerPositions() {
  _playerPosPool[0].x = player.pos.x;
  _playerPosPool[0].z = player.pos.z;
  let count = 1;
  if (isNetHostWithPeers()) {
    window.multiplayer.remotePlayers.forEach(rp => {
      if (!_playerPosPool[count]) _playerPosPool[count] = { x: 0, z: 0 };
      _playerPosPool[count].x = rp.currentPos.x;
      _playerPosPool[count].z = rp.currentPos.z;
      count++;
    });
  }
  _playerPosOut.length = count;
  for (let i = 0; i < count; i++) _playerPosOut[i] = _playerPosPool[i];
  return _playerPosOut;
}
function nearestPlayerDist(x, z) {
  const list = allPlayerPositions();
  let best = Infinity;
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const d = Math.hypot(p.x - x, p.z - z);
    if (d < best) best = d;
  }
  return best;
}

// 1. INNOCENT TORONTONIAN CIVILIANS (Friendly - Do NOT hit!)
const CIVILIAN_ARCHETYPES = [
  {
    name: 'MARK (BAY ST TRADER)',
    kind: 'civilian',
    title: 'INNOCENT CITIZEN',
    hp: 60,
    speed: 2.6,
    damage: 0,
    scale: 0.98,
    skinColor: 0xe5ad82,
    hairColor: 0x27272a,
    vestColor: 0x3b82f6, // blue collared shirt
    pantsColor: 0x1e293b, // slacks
    wrapColor: 0xe5ad82,  // bare hands
    bootColor: 0x0f172a,
    hairStyle: 'shaved',
    tagClass: 'civ'
  },
  {
    name: 'SARAH (QUEEN WEST ARTIST)',
    kind: 'civilian',
    title: 'INNOCENT CITIZEN',
    hp: 55,
    speed: 2.8,
    damage: 0,
    scale: 0.95,
    skinColor: 0xd4976a,
    hairColor: 0x78350f,
    vestColor: 0x10b981, // emerald cardigan
    pantsColor: 0x374151,
    wrapColor: 0xd4976a,  // bare hands
    bootColor: 0x1f2937,
    hairStyle: 'topknot',
    bandanaColor: 0x059669,
    tagClass: 'civ'
  },
  {
    name: 'DEVON (CITYPLACE JOGGER)',
    kind: 'civilian',
    title: 'INNOCENT CITIZEN',
    hp: 70,
    speed: 3.2,
    damage: 0,
    scale: 1.0,
    skinColor: 0xba7a48,
    hairColor: 0x18181b,
    vestColor: 0xf59e0b, // bright amber runner hoodie
    pantsColor: 0x18181b,
    wrapColor: 0xba7a48,  // bare hands
    bootColor: 0xf8fafc, // white runners
    hairStyle: 'bandana',
    bandanaColor: 0x38bdf8,
    tagClass: 'civ'
  },
  {
    name: 'CHLOE (KENSINGTON LOCAL)',
    kind: 'civilian',
    title: 'INNOCENT CITIZEN',
    hp: 55,
    speed: 2.7,
    damage: 0,
    scale: 0.96,
    skinColor: 0xf6d8ae,
    hairColor: 0xb45309,
    vestColor: 0xec4899, // pink vintage jacket
    pantsColor: 0x2563eb, // blue jeans
    wrapColor: 0xf6d8ae,  // bare hands
    bootColor: 0x312e81,
    hairStyle: 'shaved',
    tagClass: 'civ'
  }
];

// 2. ROGUE HUMANOID COMBAT ROBOTS (Hostile - Horizontal single-eye visor)
const ROBOT_ARCHETYPES = [
  {
    name: 'UNIT-01 (CYBER REX)',
    kind: 'robot',
    title: 'ROGUE COMBAT ANDROID',
    hp: 145,
    speed: 3.6,
    damage: 18,
    scale: 1.04,
    skinColor: 0x64748b, // metallic chassis skin
    hairColor: 0x0f172a,
    vestColor: 0x09090b, // carbon armor
    pantsColor: 0x1e293b,
    wrapColor: 0x00f0ff,  // electric blue power fists
    bootColor: 0x0f172a,
    hairStyle: 'visor',
    visorColor: 0x00f0ff, // horizontal rectangular optic visor
    antenna: true,
    tagClass: 'bot'
  },
  {
    name: 'TITAN-V8 (ENFORCER)',
    kind: 'robot',
    title: 'HEAVY ASSAULT UNIT',
    hp: 180,
    speed: 3.1,
    damage: 24,
    scale: 1.10,
    skinColor: 0x475569, // dark gunmetal
    hairColor: 0x18181b,
    vestColor: 0xd97706, // hazard heavy plate
    pantsColor: 0x111827,
    wrapColor: 0xf59e0b,  // heavy industrial clamps
    bootColor: 0x030712,
    hairStyle: 'visor',
    visorColor: 0xff3b30, // crimson optic visor
    antenna: true,
    tagClass: 'bot'
  },
  {
    name: 'NEXUS-9 (INFILTRATOR)',
    kind: 'robot',
    title: 'SPEED COMBAT ANDROID',
    hp: 115,
    speed: 4.4,
    damage: 15,
    scale: 0.98,
    skinColor: 0x94a3b8, // silver alloy
    hairColor: 0x020617,
    vestColor: 0x0284c7, // electric blue frame
    pantsColor: 0x0f172a,
    wrapColor: 0x38bdf8,
    bootColor: 0x020617,
    hairStyle: 'visor',
    visorColor: 0x22c55e, // green scanner optic visor
    antenna: true,
    tagClass: 'bot'
  },
  {
    name: 'VIPER-X (STRIKE ANDROID)',
    kind: 'robot',
    title: 'HIGH-VOLTAGE CYBORG',
    hp: 135,
    speed: 3.9,
    damage: 20,
    scale: 1.02,
    skinColor: 0x334155, // slate cybernetic
    hairColor: 0x09090b,
    vestColor: 0x7c3aed, // purple cyberplating
    pantsColor: 0x18181b,
    wrapColor: 0xa855f7,
    bootColor: 0x0f172a,
    hairStyle: 'visor',
    visorColor: 0xfacc15, // amber scanning visor
    antenna: true,
    tagClass: 'bot'
  }
];

// 3. BODY SNATCHERS (Disguised Alien Parasites - Glowing violet/magenta eyes & neck tendril)
const SNATCHER_ARCHETYPES = [
  {
    name: 'SNATCHER VICTOR',
    kind: 'snatcher',
    title: 'DISGUISED ALIEN PARASITE',
    hp: 160,
    speed: 4.0,
    damage: 22,
    scale: 1.03,
    skinColor: 0xd4a373, // looks human initially
    hairColor: 0x1c1917,
    vestColor: 0x1e293b, // urban jacket
    pantsColor: 0x334155,
    wrapColor: 0xa855f7, // purple alien claws
    bootColor: 0x0f172a,
    hairStyle: 'shaved',
    snatcherGlow: 0xd946ef, // bioluminescent violet/magenta eyes!
    tagClass: 'snatcher'
  },
  {
    name: 'SNATCHER MORGAN',
    kind: 'snatcher',
    title: 'DISGUISED ALIEN PARASITE',
    hp: 140,
    speed: 4.3,
    damage: 19,
    scale: 0.99,
    skinColor: 0xe0a96d,
    hairColor: 0x451a03,
    vestColor: 0x475569,
    pantsColor: 0x1f2937,
    wrapColor: 0xc026d3,
    bootColor: 0x111827,
    hairStyle: 'bandana',
    bandanaColor: 0x701a75,
    snatcherGlow: 0xf43f5e, // pulsing magenta/rose eyes
    tagClass: 'snatcher'
  },
  {
    name: 'SNATCHER VANCE',
    kind: 'snatcher',
    title: 'DISGUISED ALIEN PARASITE',
    hp: 175,
    speed: 3.8,
    damage: 25,
    scale: 1.06,
    skinColor: 0x8a5a36,
    hairColor: 0x09090b,
    vestColor: 0x0f172a,
    pantsColor: 0x3b0764,
    wrapColor: 0xec4899,
    bootColor: 0x020617,
    hairStyle: 'topknot',
    bandanaColor: 0xa855f7,
    snatcherGlow: 0xa855f7, // glowing alien violet eyes
    tagClass: 'snatcher'
  },
  {
    name: 'SNATCHER NYX',
    kind: 'snatcher',
    title: 'DISGUISED ALIEN PARASITE',
    hp: 130,
    speed: 4.5,
    damage: 18,
    scale: 0.97,
    skinColor: 0xf5cac3,
    hairColor: 0x172554,
    vestColor: 0x581c87,
    pantsColor: 0x1e1b4b,
    wrapColor: 0xe879f9,
    bootColor: 0x030712,
    hairStyle: 'shaved',
    snatcherGlow: 0xd946ef,
    tagClass: 'snatcher'
  }
];

// Alias for legacy references
const FIGHTER_ARCHETYPES = ROBOT_ARCHETYPES;

// Shared NPC Geometry, Material, and Nameplate Pools (reduces ~8,250 geos & ~4,950 mats to shared caches)
let _npcGeos = null;
function getNpcGeos() {
  if (_npcGeos) return _npcGeos;
  _npcGeos = {
    hips: new THREE.BoxGeometry(0.48, 0.22, 0.3),
    belt: new THREE.BoxGeometry(0.5, 0.07, 0.32),
    buckle: new THREE.BoxGeometry(0.12, 0.08, 0.34),
    thigh: new THREE.BoxGeometry(0.18, 0.42, 0.2),
    calf: new THREE.BoxGeometry(0.16, 0.4, 0.18),
    boot: new THREE.BoxGeometry(0.18, 0.16, 0.26),
    abdomen: new THREE.BoxGeometry(0.44, 0.24, 0.26),
    chest: new THREE.BoxGeometry(0.56, 0.36, 0.32),
    neck: new THREE.CylinderGeometry(0.08, 0.1, 0.14, 8),
    head: new THREE.BoxGeometry(0.28, 0.32, 0.28),
    eye: new THREE.BoxGeometry(0.06, 0.04, 0.02),
    pupil: new THREE.BoxGeometry(0.03, 0.04, 0.022),
    brow: new THREE.BoxGeometry(0.24, 0.03, 0.03),
    visor: new THREE.BoxGeometry(0.26, 0.065, 0.05),
    earNode: new THREE.CylinderGeometry(0.02, 0.025, 0.08, 6),
    earLight: new THREE.SphereGeometry(0.02, 6, 6),
    sporeSpine: new THREE.CylinderGeometry(0.025, 0.045, 0.28, 6),
    sporeTip: new THREE.SphereGeometry(0.05, 8, 8),
    band: new THREE.BoxGeometry(0.3, 0.08, 0.3),
    tail: new THREE.BoxGeometry(0.08, 0.22, 0.06),
    hairTop: new THREE.BoxGeometry(0.29, 0.1, 0.29),
    knot: new THREE.CylinderGeometry(0.05, 0.06, 0.12, 6),
    buzz: new THREE.BoxGeometry(0.29, 0.08, 0.29),
    bicep: new THREE.BoxGeometry(0.15, 0.3, 0.16),
    forearm: new THREE.BoxGeometry(0.14, 0.28, 0.15),
    fist: new THREE.BoxGeometry(0.18, 0.18, 0.2),
    wristBand: new THREE.CylinderGeometry(0.08, 0.08, 0.06, 8),
    shadow: new THREE.CircleGeometry(0.48, 16)
  };
  return _npcGeos;
}

let _npcStaticMats = null;
function getNpcStaticMats() {
  if (_npcStaticMats) return _npcStaticMats;
  _npcStaticMats = {
    beltMat: new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.4, metalness: 0.5 }),
    buckleMat: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.2, metalness: 0.9 }),
    eyeWhiteMat: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    civPupilMat: new THREE.MeshBasicMaterial({ color: 0x0f172a }),
    unmaskedPupilMat: new THREE.MeshBasicMaterial({ color: 0xff00ea }),
    civBrowMat: new THREE.MeshBasicMaterial({ color: 0x27272a }),
    botBrowMat: new THREE.MeshBasicMaterial({ color: 0x111111 }),
    earNodeMat: new THREE.MeshStandardMaterial({ color: 0x09090b, metalness: 0.8, roughness: 0.2 }),
    tendrilMat: new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      roughness: 0.25,
      metalness: 0.3,
      emissive: 0x9333ea,
      emissiveIntensity: 0.8
    }),
    wristAlienMat: new THREE.MeshBasicMaterial({ color: 0xd946ef }),
    shadowMat: new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.45 })
  };
  return _npcStaticMats;
}

const _npcArchMatCache = {};
function getNpcArchMats(kind, archIndex, arch) {
  const key = `${kind}:${archIndex}`;
  if (_npcArchMatCache[key]) return _npcArchMatCache[key];
  const isCiv = (kind === 'civilian');
  const isBot = (kind === 'robot');
  const isSnatcher = (kind === 'snatcher');
  const skinMat = new THREE.MeshStandardMaterial({
    color: arch.skinColor,
    roughness: isBot ? 0.4 : 0.7,
    metalness: isBot ? 0.5 : 0.05
  });
  const vestMat = new THREE.MeshStandardMaterial({ color: arch.vestColor, roughness: 0.6, metalness: isBot ? 0.3 : 0.1 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: arch.pantsColor, roughness: 0.6, metalness: 0.1 });
  const wrapMat = isCiv ? skinMat : new THREE.MeshStandardMaterial({
    color: arch.wrapColor,
    roughness: 0.5,
    metalness: isBot ? 0.4 : 0.2
  });
  const bootMat = new THREE.MeshStandardMaterial({ color: arch.bootColor, roughness: 0.7, metalness: 0.2 });
  const hairMat = new THREE.MeshStandardMaterial({ color: arch.hairColor, roughness: 0.9, metalness: 0.0 });
  const visorMat = isBot ? new THREE.MeshBasicMaterial({ color: arch.visorColor || 0x00f0ff }) : null;
  const bandanaMat = (arch.hairStyle === 'bandana' && arch.bandanaColor)
    ? new THREE.MeshStandardMaterial({ color: arch.bandanaColor })
    : null;
  const snatcherPupilMat = isSnatcher
    ? new THREE.MeshBasicMaterial({ color: arch.snatcherGlow || 0xd946ef })
    : null;
  const bundle = { skinMat, vestMat, pantsMat, wrapMat, bootMat, hairMat, visorMat, bandanaMat, snatcherPupilMat };
  _npcArchMatCache[key] = bundle;
  return bundle;
}

const NP_WIDTH = 384;
const NP_HEIGHT = 108;
const _sharedFullNpTex = {};
const _dynamicNpPool = [];
const MAX_DYNAMIC_NP_POOL = 32;

function drawNameplateToCtx(npCtx, kind, hp, maxHp, isStaggered, isUnmasked) {
  npCtx.clearRect(0, 0, NP_WIDTH, NP_HEIGHT);
  npCtx.fillStyle = 'rgba(8, 12, 18, 0.92)';
  if (npCtx.roundRect) {
    npCtx.beginPath();
    npCtx.roundRect(9, 9, NP_WIDTH - 18, NP_HEIGHT - 18, 15);
    npCtx.fill();
  } else {
    npCtx.fillRect(9, 9, NP_WIDTH - 18, NP_HEIGHT - 18);
  }

  let borderCol = '#ef4444';
  let titleText = '🔴 ROBOT';
  let barColor = '#ef4444';

  if (isStaggered) {
    borderCol = '#ffea00';
    titleText = '⚡ DIZZY!';
    barColor = '#ffea00';
  } else if (kind === 'civilian') {
    borderCol = '#22c55e';
    titleText = '🟢 CITIZEN';
    barColor = '#22c55e';
  } else if (kind === 'snatcher') {
    borderCol = isUnmasked ? '#f43f5e' : '#c026d3';
    titleText = isUnmasked ? '🟣 SNATCHER (UNMASKED)' : '🟣 ALIEN SNATCHER';
    barColor = '#c026d3';
  }

  npCtx.lineWidth = 6;
  npCtx.strokeStyle = borderCol;
  npCtx.stroke();

  npCtx.font = 'bold 32px "Chakra Petch", "Rajdhani", sans-serif';
  npCtx.fillStyle = borderCol;
  npCtx.textAlign = 'center';
  npCtx.fillText(titleText, NP_WIDTH * 0.5, 48);
  npCtx.textAlign = 'left';

  const barX = 30;
  const barY = 60;
  const barW = NP_WIDTH - 60;
  const barH = 24;
  npCtx.fillStyle = 'rgba(0, 0, 0, 0.75)';
  if (npCtx.roundRect) {
    npCtx.beginPath();
    npCtx.roundRect(barX, barY, barW, barH, 6);
    npCtx.fill();
  } else {
    npCtx.fillRect(barX, barY, barW, barH);
  }

  const pct = maxHp > 0 ? Math.max(0, Math.min(1, hp / maxHp)) : 0;
  if (pct > 0) {
    npCtx.fillStyle = barColor;
    if (npCtx.roundRect) {
      npCtx.beginPath();
      npCtx.roundRect(barX, barY, barW * pct, barH, 6);
      npCtx.fill();
    } else {
      npCtx.fillRect(barX, barY, barW * pct, barH);
    }
  }
}

function getSharedFullNameplateTex(kind) {
  if (_sharedFullNpTex[kind]) return _sharedFullNpTex[kind];
  const c = document.createElement('canvas');
  c.width = NP_WIDTH;
  c.height = NP_HEIGHT;
  const ctx = c.getContext('2d');
  drawNameplateToCtx(ctx, kind, 100, 100, false, false);
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  if (THREE.sRGBEncoding !== undefined && renderer && renderer.outputEncoding === THREE.sRGBEncoding) {
    tex.encoding = THREE.sRGBEncoding;
  }
  tex.needsUpdate = true;
  _sharedFullNpTex[kind] = tex;
  return tex;
}

function acquireDynamicNameplate() {
  if (_dynamicNpPool.length > 0) return _dynamicNpPool.pop();
  const canvas = document.createElement('canvas');
  canvas.width = NP_WIDTH;
  canvas.height = NP_HEIGHT;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  if (THREE.sRGBEncoding !== undefined && renderer && renderer.outputEncoding === THREE.sRGBEncoding) {
    tex.encoding = THREE.sRGBEncoding;
  }
  return { canvas, ctx, tex };
}

function releaseDynamicNameplate(entry) {
  if (!entry) return;
  if (_dynamicNpPool.length < MAX_DYNAMIC_NP_POOL) {
    _dynamicNpPool.push(entry);
  } else if (entry.tex && typeof entry.tex.dispose === 'function') {
    entry.tex.dispose();
  }
}

function disposeFighterRig(rig) {
  if (!rig) return;
  if (rig.root) {
    if (rig.root.parent && typeof rig.root.parent.remove === 'function') rig.root.parent.remove(rig.root);
    else if (scene) scene.remove(rig.root);
  }
  if (typeof rig.releaseResources === 'function') rig.releaseResources();
}

function create3DHumanFighter(x, z, kind = 'robot', archetypeIndex = 0, opts = null) {
  // Support legacy signature create3DHumanFighter(x, z, archetypeIndex)
  if (typeof kind === 'number') {
    opts = (typeof archetypeIndex === 'object') ? archetypeIndex : opts;
    archetypeIndex = kind;
    kind = 'robot';
  }

  let archList = ROBOT_ARCHETYPES;
  if (kind === 'civilian') archList = CIVILIAN_ARCHETYPES;
  else if (kind === 'snatcher') archList = SNATCHER_ARCHETYPES;

  const archIdx = archetypeIndex % archList.length;
  const arch = archList[archIdx];
  const root = new THREE.Group();
  root.position.set(x, 0, z);
  root.scale.set(arch.scale, arch.scale, arch.scale);

  const isCiv = (kind === 'civilian');
  const isBot = (kind === 'robot');
  const isSnatcher = (kind === 'snatcher');
  const skipNameplate = !!(opts && opts.skipNameplate);

  const geos = getNpcGeos();
  const staticMats = getNpcStaticMats();
  const archMats = getNpcArchMats(kind, archIdx, arch);

  const skinMat = archMats.skinMat;
  const vestMat = archMats.vestMat;
  const pantsMat = archMats.pantsMat;
  const wrapMat = archMats.wrapMat;
  const bootMat = archMats.bootMat;
  const hairMat = archMats.hairMat;
  const eyePupilMat = isSnatcher ? archMats.snatcherPupilMat : staticMats.civPupilMat;

  // Bindings for lazy per-instance material cloning when hit-flashing or staggering
  const skinMeshes = [], vestMeshes = [], pantsMeshes = [], bootMeshes = [];
  const wrapMeshes = isCiv ? skinMeshes : [];
  const tendrilMeshes = [];
  const bandanaMeshes = [];

  const matGroups = [
    { mat: skinMat, origHex: skinMat.color.getHex(), meshes: skinMeshes },
    { mat: vestMat, origHex: vestMat.color.getHex(), meshes: vestMeshes },
    { mat: pantsMat, origHex: pantsMat.color.getHex(), meshes: pantsMeshes },
    { mat: bootMat, origHex: bootMat.color.getHex(), meshes: bootMeshes }
  ];
  if (!isCiv) matGroups.push({ mat: wrapMat, origHex: wrapMat.color.getHex(), meshes: wrapMeshes });
  if (isSnatcher) matGroups.push({ mat: staticMats.tendrilMat, origHex: staticMats.tendrilMat.color.getHex(), meshes: tendrilMeshes });
  if (archMats.bandanaMat) matGroups.push({ mat: archMats.bandanaMat, origHex: archMats.bandanaMat.color.getHex(), meshes: bandanaMeshes });

  const flashableMaterials = matGroups.map(g => g.mat);
  const originalColors = matGroups.map(g => g.origHex);
  let hasUniqueMaterials = false;

  function ensureUniqueMaterials() {
    if (hasUniqueMaterials) return;
    hasUniqueMaterials = true;
    for (let i = 0; i < matGroups.length; i++) {
      const grp = matGroups[i];
      const cloned = (typeof grp.mat.clone === 'function') ? grp.mat.clone() : grp.mat;
      grp.mat = cloned;
      flashableMaterials[i] = cloned;
      for (let j = 0; j < grp.meshes.length; j++) {
        grp.meshes[j].material = cloned;
      }
    }
  }

  // --- Pelvis & Hips ---
  const pelvisGroup = new THREE.Group();
  pelvisGroup.position.set(0, 0.9, 0);
  root.add(pelvisGroup);

  const hips = new THREE.Mesh(geos.hips, pantsMat);
  pantsMeshes.push(hips);
  pelvisGroup.add(hips);

  const belt = new THREE.Mesh(geos.belt, staticMats.beltMat);
  belt.position.set(0, 0.08, 0);
  pelvisGroup.add(belt);

  const buckle = new THREE.Mesh(geos.buckle, staticMats.buckleMat);
  buckle.position.set(0, 0.08, 0);
  pelvisGroup.add(buckle);

  // --- Legs ---
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.16, 0.82, 0);
  root.add(leftLegPivot);

  const leftThigh = new THREE.Mesh(geos.thigh, pantsMat);
  leftThigh.position.set(0, -0.2, 0);
  pantsMeshes.push(leftThigh);
  leftLegPivot.add(leftThigh);

  const leftCalfPivot = new THREE.Group();
  leftCalfPivot.position.set(0, -0.4, 0);
  leftLegPivot.add(leftCalfPivot);

  const leftCalf = new THREE.Mesh(geos.calf, pantsMat);
  leftCalf.position.set(0, -0.2, 0);
  pantsMeshes.push(leftCalf);
  leftCalfPivot.add(leftCalf);

  const leftBoot = new THREE.Mesh(geos.boot, bootMat);
  leftBoot.position.set(0, -0.38, 0.04);
  bootMeshes.push(leftBoot);
  leftCalfPivot.add(leftBoot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.16, 0.82, 0);
  root.add(rightLegPivot);

  const rightThigh = new THREE.Mesh(geos.thigh, pantsMat);
  rightThigh.position.set(0, -0.2, 0);
  pantsMeshes.push(rightThigh);
  rightLegPivot.add(rightThigh);

  const rightCalfPivot = new THREE.Group();
  rightCalfPivot.position.set(0, -0.4, 0);
  rightLegPivot.add(rightCalfPivot);

  const rightCalf = new THREE.Mesh(geos.calf, pantsMat);
  rightCalf.position.set(0, -0.2, 0);
  pantsMeshes.push(rightCalf);
  rightCalfPivot.add(rightCalf);

  const rightBoot = new THREE.Mesh(geos.boot, bootMat);
  rightBoot.position.set(0, -0.38, 0.04);
  bootMeshes.push(rightBoot);
  rightCalfPivot.add(rightBoot);

  // --- Upper Body / Torso ---
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.98, 0);
  root.add(torsoPivot);

  const abdomen = new THREE.Mesh(geos.abdomen, vestMat);
  abdomen.position.set(0, 0.1, 0);
  vestMeshes.push(abdomen);
  torsoPivot.add(abdomen);

  // Single shadow caster per NPC (torso chest) — cuts directional shadow draw calls 16x
  const chest = new THREE.Mesh(geos.chest, vestMat);
  chest.position.set(0, 0.36, 0);
  chest.castShadow = true;
  vestMeshes.push(chest);
  torsoPivot.add(chest);

  const neck = new THREE.Mesh(geos.neck, skinMat);
  neck.position.set(0, 0.58, 0);
  skinMeshes.push(neck);
  torsoPivot.add(neck);

  // Head
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.68, 0);
  torsoPivot.add(headPivot);

  const head = new THREE.Mesh(geos.head, skinMat);
  head.position.set(0, 0.16, 0);
  skinMeshes.push(head);
  headPivot.add(head);

  const eyeLeft = new THREE.Mesh(geos.eye, staticMats.eyeWhiteMat);
  eyeLeft.position.set(-0.07, 0.18, 0.142);
  headPivot.add(eyeLeft);
  const pupilLeft = new THREE.Mesh(geos.pupil, eyePupilMat);
  pupilLeft.position.set(-0.07, 0.18, 0.144);
  headPivot.add(pupilLeft);

  const eyeRight = new THREE.Mesh(geos.eye, staticMats.eyeWhiteMat);
  eyeRight.position.set(0.07, 0.18, 0.142);
  headPivot.add(eyeRight);
  const pupilRight = new THREE.Mesh(geos.pupil, eyePupilMat);
  pupilRight.position.set(0.07, 0.18, 0.144);
  headPivot.add(pupilRight);

  const brow = new THREE.Mesh(geos.brow, isCiv ? staticMats.civBrowMat : staticMats.botBrowMat);
  brow.position.set(0, 0.21, 0.144);
  headPivot.add(brow);

  let snatcherParasiteGroup = null;
  if (isBot) {
    const visor = new THREE.Mesh(geos.visor, archMats.visorMat);
    visor.position.set(0, 0.18, 0.146);
    headPivot.add(visor);

    const earNode = new THREE.Mesh(geos.earNode, staticMats.earNodeMat);
    earNode.position.set(-0.16, 0.22, 0);
    earNode.rotation.z = Math.PI / 4;
    headPivot.add(earNode);

    const earLight = new THREE.Mesh(geos.earLight, archMats.visorMat);
    earLight.position.set(-0.19, 0.25, 0);
    headPivot.add(earLight);
  } else if (isSnatcher) {
    snatcherParasiteGroup = new THREE.Group();
    snatcherParasiteGroup.position.set(0, 0.45, 0);
    const tendrilMat = staticMats.tendrilMat;
    [-1, 1].forEach(side => {
      const sporeSpine = new THREE.Mesh(geos.sporeSpine, tendrilMat);
      sporeSpine.position.set(side * 0.16, 0.18, -0.08);
      sporeSpine.rotation.set(0.3, 0, side * 0.35);
      tendrilMeshes.push(sporeSpine);
      snatcherParasiteGroup.add(sporeSpine);

      const sporeTip = new THREE.Mesh(geos.sporeTip, tendrilMat);
      sporeTip.position.set(side * 0.22, 0.32, -0.04);
      tendrilMeshes.push(sporeTip);
      snatcherParasiteGroup.add(sporeTip);
    });
    torsoPivot.add(snatcherParasiteGroup);
  }

  if (arch.hairStyle === 'bandana' && archMats.bandanaMat) {
    const band = new THREE.Mesh(geos.band, archMats.bandanaMat);
    band.position.set(0, 0.24, 0);
    bandanaMeshes.push(band);
    headPivot.add(band);
    const tail = new THREE.Mesh(geos.tail, archMats.bandanaMat);
    tail.position.set(0, 0.18, -0.16);
    tail.rotation.x = 0.2;
    bandanaMeshes.push(tail);
    headPivot.add(tail);
  } else if (arch.hairStyle === 'topknot') {
    const hairTop = new THREE.Mesh(geos.hairTop, hairMat);
    hairTop.position.set(0, 0.33, 0);
    headPivot.add(hairTop);
    const knot = new THREE.Mesh(geos.knot, hairMat);
    knot.position.set(0, 0.42, -0.05);
    headPivot.add(knot);
  } else {
    const buzz = new THREE.Mesh(geos.buzz, hairMat);
    buzz.position.set(0, 0.32, 0);
    headPivot.add(buzz);
  }

  // --- Arms ---
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.35, 0.48, 0);
  torsoPivot.add(leftArmPivot);

  const leftBicep = new THREE.Mesh(geos.bicep, skinMat);
  leftBicep.position.set(0, -0.15, 0);
  skinMeshes.push(leftBicep);
  leftArmPivot.add(leftBicep);

  const leftForearmPivot = new THREE.Group();
  leftForearmPivot.position.set(0, -0.3, 0);
  leftArmPivot.add(leftForearmPivot);

  const leftForearm = new THREE.Mesh(geos.forearm, skinMat);
  leftForearm.position.set(0, -0.14, 0);
  skinMeshes.push(leftForearm);
  leftForearmPivot.add(leftForearm);

  const leftFist = new THREE.Mesh(geos.fist, wrapMat);
  leftFist.position.set(0, -0.3, 0.02);
  wrapMeshes.push(leftFist);
  leftForearmPivot.add(leftFist);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.35, 0.48, 0);
  torsoPivot.add(rightArmPivot);

  const rightBicep = new THREE.Mesh(geos.bicep, skinMat);
  rightBicep.position.set(0, -0.15, 0);
  skinMeshes.push(rightBicep);
  rightArmPivot.add(rightBicep);

  const rightForearmPivot = new THREE.Group();
  rightForearmPivot.position.set(0, -0.3, 0);
  rightArmPivot.add(rightForearmPivot);

  const rightForearm = new THREE.Mesh(geos.forearm, skinMat);
  rightForearm.position.set(0, -0.14, 0);
  skinMeshes.push(rightForearm);
  rightForearmPivot.add(rightForearm);

  const rightFist = new THREE.Mesh(geos.fist, wrapMat);
  rightFist.position.set(0, -0.3, 0.02);
  wrapMeshes.push(rightFist);
  rightForearmPivot.add(rightFist);

  if (isSnatcher) {
    [-1, 1].forEach((side) => {
      const wb = new THREE.Mesh(geos.wristBand, staticMats.wristAlienMat);
      wb.position.set(0, -0.22, 0);
      if (side === -1) leftForearmPivot.add(wb);
      else rightForearmPivot.add(wb);
    });
  }

  const shadowMesh = new THREE.Mesh(geos.shadow, staticMats.shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.set(0, 0.02, 0);
  root.add(shadowMesh);

  // --- Shared / Pooled Overhead 3D Health Bar & Nameplate Sprite (depthTest: true fixes underground bleed) ---
  let nameplateMaterial = null;
  let nameplateSprite = null;
  let dynNpEntry = null;
  let fighterEnemyObj = null;
  let lastNpHp = NaN, lastNpMaxHp = NaN, lastNpStagger = null, lastNpUnmasked = null;

  if (!skipNameplate) {
    const sharedTex = getSharedFullNameplateTex(kind);
    nameplateMaterial = new THREE.SpriteMaterial({
      map: sharedTex,
      depthTest: true,
      alphaTest: 0.05,
      transparent: true
    });
    nameplateSprite = new THREE.Sprite(nameplateMaterial);
    nameplateSprite.scale.set(1.9, 0.54, 1);
    nameplateSprite.position.set(0, 2.2, 0);
    root.add(nameplateSprite);
  }

  function updateNameplate(hp, maxHp, isStaggered) {
    if (!nameplateMaterial) return;
    const isUnmasked = !!(fighterEnemyObj && fighterEnemyObj.unmasked);
    if (hp === lastNpHp && maxHp === lastNpMaxHp && !!isStaggered === lastNpStagger && isUnmasked === lastNpUnmasked) {
      return;
    }
    lastNpHp = hp;
    lastNpMaxHp = maxHp;
    lastNpStagger = !!isStaggered;
    lastNpUnmasked = isUnmasked;

    const isDefaultFull = (!isStaggered && !isUnmasked && hp >= maxHp);
    if (isDefaultFull) {
      if (dynNpEntry) {
        nameplateMaterial.map = getSharedFullNameplateTex(kind);
        releaseDynamicNameplate(dynNpEntry);
        dynNpEntry = null;
      } else {
        nameplateMaterial.map = getSharedFullNameplateTex(kind);
      }
      return;
    }

    if (!dynNpEntry) dynNpEntry = acquireDynamicNameplate();
    drawNameplateToCtx(dynNpEntry.ctx, kind, hp, maxHp, !!isStaggered, isUnmasked);
    dynNpEntry.tex.needsUpdate = true;
    if (nameplateMaterial.map !== dynNpEntry.tex) {
      nameplateMaterial.map = dynNpEntry.tex;
    }
  }

  function unmaskSnatcher() {
    if (snatcherParasiteGroup) {
      snatcherParasiteGroup.scale.set(1.6, 1.6, 1.6);
    }
    pupilLeft.material = staticMats.unmaskedPupilMat;
    pupilRight.material = staticMats.unmaskedPupilMat;
  }

  function releaseResources() {
    if (dynNpEntry) {
      if (nameplateMaterial) nameplateMaterial.map = null;
      releaseDynamicNameplate(dynNpEntry);
      dynNpEntry = null;
    }
    if (nameplateMaterial && typeof nameplateMaterial.dispose === 'function') {
      nameplateMaterial.dispose();
    }
    if (hasUniqueMaterials) {
      for (let i = 0; i < flashableMaterials.length; i++) {
        if (flashableMaterials[i] && typeof flashableMaterials[i].dispose === 'function') {
          flashableMaterials[i].dispose();
        }
      }
      hasUniqueMaterials = false;
    }
  }

  function setEnemyObj(obj) {
    fighterEnemyObj = obj;
  }

  scene.add(root);

  const rig = {
    root,
    pelvisGroup,
    leftLegPivot,
    leftCalfPivot,
    rightLegPivot,
    rightCalfPivot,
    torsoPivot,
    headPivot,
    leftArmPivot,
    leftForearmPivot,
    rightArmPivot,
    rightForearmPivot,
    shadowCaster: chest,
    nameplateSprite,
    updateNameplate,
    unmaskSnatcher,
    ensureUniqueMaterials,
    releaseResources,
    setEnemyObj,
    materials: flashableMaterials,
    originalColors,
    arch,
    kind
  };

  return rig;
}

function pickEnemyTypeForCurrentDifficulty() {
  // If player is on Toronto Centre Island or on the ferry, ONLY peaceful citizens spawn!
  if (state.onFerry || state.onIsland || (player && player.pos && player.pos.z > 950) || (city && city.isInsideCentreIsland && city.isInsideCentreIsland(player.pos.x, player.pos.z))) {
    const archIdx = Math.floor(Math.random() * CIVILIAN_ARCHETYPES.length);
    return { kind: 'civilian', archIdx };
  }

  const cfg = DIFFICULTY_CONFIGS[state.difficulty || 'medium'] || DIFFICULTY_CONFIGS.medium;
  const civRatio = (cfg.civilianRatio !== undefined) ? cfg.civilianRatio : 0.50;
  const botRatio = (cfg.robotRatio !== undefined) ? cfg.robotRatio : 0.35;
  const r = Math.random();
  if (r < civRatio) {
    const archIdx = Math.floor(Math.random() * CIVILIAN_ARCHETYPES.length);
    return { kind: 'civilian', archIdx };
  } else if (r < civRatio + botRatio) {
    const archIdx = Math.floor(Math.random() * ROBOT_ARCHETYPES.length);
    return { kind: 'robot', archIdx };
  } else {
    const archIdx = Math.floor(Math.random() * SNATCHER_ARCHETYPES.length);
    return { kind: 'snatcher', archIdx };
  }
}

function spawnEnemy(x, z, kind = 'robot', archIdx = 0, isGuard = false, guardTitle = null) {
  // Support legacy call: spawnEnemy(x, z, archIdx, isGuard, guardTitle)
  if (typeof kind === 'number') {
    guardTitle = isGuard;
    isGuard = archIdx;
    archIdx = kind;
    kind = 'robot';
  }

  // Centre Island & Toronto Islands are strictly peaceful citizen sanctuary ("with only citizens")
  if (z > 950 || (city && city.isInsideCentreIsland && city.isInsideCentreIsland(x, z))) {
    kind = 'civilian';
    archIdx = Math.floor(Math.random() * CIVILIAN_ARCHETYPES.length);
    isGuard = false;
    guardTitle = null;
  }

  // Citizens / civilians must NEVER spawn on active airport runways or taxiways
  const isRunway = (typeof islands !== 'undefined' && islands && islands.isAirportRunway && islands.isAirportRunway(x, z)) ||
    (typeof city !== 'undefined' && city && city.isAirportRunway && city.isAirportRunway(x, z));
  if (isRunway && (kind === 'civilian' || z > 840)) {
    return null;
  }

  const fighterRig = create3DHumanFighter(x, z, kind, archIdx);
  const groundFloorY = (city && city.floorAt) ? city.floorAt(x, z, 0) : 0;
  fighterRig.root.position.y = groundFloorY;
  const arch = fighterRig.arch;
  const cfg = DIFFICULTY_CONFIGS[state.difficulty || 'medium'] || DIFFICULTY_CONFIGS.medium;

  const maxHp = Math.round(arch.hp * (kind === 'civilian' ? 1.0 : cfg.hpMult) * (isGuard ? 1.25 : 1.0));
  const enemyName = guardTitle || arch.name;
  if (isGuard) {
    fighterRig.arch = Object.assign({}, arch, { name: enemyName });
  }
  fighterRig.updateNameplate(maxHp, maxHp, false);

  const enemyObj = {
    rig: fighterRig,
    sprite: fighterRig.root, // alias for position compatibility
    name: enemyName,
    kind: kind, // 'civilian' | 'robot' | 'snatcher'
    hp: maxHp,
    maxHp: maxHp,
    speed: arch.speed * (kind === 'civilian' ? 1.0 : cfg.speedMult) * (isGuard ? 1.1 : 1.0),
    damage: Math.round(arch.damage * (kind === 'civilian' ? 0 : cfg.damageMult) * (isGuard ? 1.2 : 1.0)),
    attackCooldown: 1.1 / cfg.attackCooldownMult,
    attackTimer: 0.5 + Math.random() * 0.5,
    attackProg: 0,
    aggroDist: isGuard ? 42 : (kind === 'civilian' ? 0 : cfg.aggroDist),
    isPunching: false,
    punchArm: 'right',
    punchHasDealtDamage: false,
    walkPhase: Math.random() * Math.PI * 2,
    flinchTimer: 0,
    isStaggered: false,
    staggerTimer: 0,
    isDead: false,
    isKnockedOut: false,
    koProgress: 0,
    vx: 0,
    vz: 0,
    isMissionGuard: isGuard,
    guardAnchor: isGuard ? { x, z } : null,
    isIslandCitizen: (z > 950 || (city && city.isInsideCentreIsland && city.isInsideCentreIsland(x, z)) || (typeof islands !== 'undefined' && islands && islands.isInsideIslands && islands.isInsideIslands(x, z))),
    // Civilian / Snatcher specific fields
    isFleeing: false,
    fleeTimer: 0,
    unmasked: false,
    wanderAngle: Math.random() * Math.PI * 2,
    wanderTimer: 2.0 + Math.random() * 3.0
  };

  // Network identity (host-authoritative multiplayer sync)
  enemyObj.archIdx = archIdx;
  enemyObj.netId = NET_PREFIX + '-' + (netEnemySeq++);

  // Provide enemyObj reference to rig for nameplate updates
  fighterRig.enemyObj = enemyObj;
  fighterRig.setEnemyObj = (obj) => { fighterEnemyObj = obj; };
  fighterRig.setEnemyObj(enemyObj);
  enemies.push(enemyObj);
  return enemyObj;
}

// Street patrol targets distributed across Downtown Toronto sectors
const ALL_TORONTO_STREET_TARGETS = [
  // Sector 1: Bremner Blvd & CN Tower Perimeter (South)
  { x: -360, z: 290, idx: 0 }, { x: -310, z: 285, idx: 1 }, { x: -410, z: 290, idx: 2 },
  { x: -260, z: 290, idx: 3 }, { x: -210, z: 285, idx: 0 }, { x: -460, z: 290, idx: 1 },
  // Sector 2: Front St Corridor (North of CN Tower)
  { x: -360, z: 120, idx: 2 }, { x: -310, z: 110, idx: 3 }, { x: -420, z: 120, idx: 0 },
  { x: -470, z: 115, idx: 1 }, { x: -260, z: 110, idx: 2 }, { x: -210, z: 115, idx: 3 },
  // Sector 3: Simcoe, Wellington & Metro Hall
  { x: -210, z: -60, idx: 0 }, { x: -160, z: -60, idx: 1 }, { x: -240, z: -100, idx: 2 },
  { x: -180, z: -120, idx: 3 }, { x: -280, z: -70, idx: 0 }, { x: -330, z: -60, idx: 1 },
  // Sector 4: Entertainment District & King St West
  { x: -140, z: -40, idx: 2 }, { x: -150, z: 120, idx: 3 }, { x: -220, z: -160, idx: 0 },
  { x: -280, z: -160, idx: 1 }, { x: -340, z: -170, idx: 2 }, { x: -400, z: -170, idx: 3 },
  { x: -450, z: -180, idx: 0 }, { x: -500, z: -180, idx: 1 },
  // Sector 5: Rogers Centre Plaza & Blue Jays Way
  { x: -440, z: 230, idx: 2 }, { x: -460, z: 180, idx: 3 }, { x: -500, z: 240, idx: 0 },
  { x: -520, z: 300, idx: 1 }, { x: -480, z: 340, idx: 2 }, { x: -540, z: 360, idx: 3 },
  // Sector 6: Roundhouse Park & Steam Whistle
  { x: -220, z: 320, idx: 0 }, { x: -260, z: 340, idx: 1 }, { x: -180, z: 330, idx: 2 },
  { x: -200, z: 360, idx: 3 }, { x: -240, z: 380, idx: 0 }, { x: -160, z: 370, idx: 1 },
  // Sector 7: Financial District (Bay & King, Wellington, TD Centre)
  { x: -80, z: 80, idx: 2 }, { x: 30, z: 140, idx: 3 }, { x: 100, z: -60, idx: 0 },
  { x: -10, z: -120, idx: 1 }, { x: 50, z: -70, idx: 2 }, { x: 120, z: -110, idx: 3 },
  { x: 180, z: -90, idx: 0 }, { x: 230, z: -130, idx: 1 }, { x: 160, z: -170, idx: 2 },
  { x: 220, z: -210, idx: 3 }, { x: 280, z: -180, idx: 0 }, { x: 320, z: -140, idx: 1 },
  // Sector 8: Union Station & Scotiabank Arena
  { x: -100, z: -20, idx: 2 }, { x: -50, z: -20, idx: 3 }, { x: 20, z: -30, idx: 0 },
  { x: 80, z: -20, idx: 1 }, { x: 140, z: -30, idx: 2 }, { x: 200, z: -40, idx: 3 },
  { x: 260, z: 40, idx: 0 }, { x: 240, z: 90, idx: 1 }, { x: 200, z: 120, idx: 2 },
  // Sector 9: Harbourfront / Queens Quay Promenade
  { x: -320, z: 420, idx: 3 }, { x: -240, z: 430, idx: 0 }, { x: -160, z: 440, idx: 1 },
  { x: -80, z: 450, idx: 2 }, { x: 0, z: 460, idx: 3 }, { x: 100, z: 460, idx: 0 },
  { x: 200, z: 450, idx: 1 }, { x: 280, z: 440, idx: 2 }, { x: 340, z: 430, idx: 3 },
  // Sector 10: University Ave & Roy Thomson Hall
  { x: -120, z: -180, idx: 0 }, { x: -70, z: -190, idx: 1 }, { x: -30, z: -220, idx: 2 },
  { x: 20, z: -240, idx: 3 }, { x: 60, z: -280, idx: 0 }, { x: -40, z: -270, idx: 1 },
  // Sector 11: Spadina & CityPlace Corridor
  { x: -580, z: 200, idx: 2 }, { x: -620, z: 260, idx: 3 }, { x: -660, z: 320, idx: 0 },
  { x: -640, z: 380, idx: 1 }, { x: -600, z: 440, idx: 2 }, { x: -680, z: 450, idx: 3 },
  // Sector 12: York St & Lakeshore Boulevard
  { x: -120, z: 220, idx: 0 }, { x: -60, z: 230, idx: 1 }, { x: 0, z: 230, idx: 2 },
  { x: 60, z: 240, idx: 3 }, { x: 120, z: 250, idx: 0 }, { x: 180, z: 260, idx: 1 }
];

var subwayTrainPassengers = [];

function populateEnemies() {
  // Clear any existing ambient enemies (preserve alive mission guards, network mirrors and subway platform citizens)
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    if (!e.isMissionGuard && !e.isRemoteMirror && !e.isSubwayCitizen) {
      disposeFighterRig(e.rig);
      enemies.splice(i, 1);
    }
  }
  if (isNetGuest()) return;   // the host populates the shared city

  const cfg = DIFFICULTY_CONFIGS[state.difficulty || 'medium'] || DIFFICULTY_CONFIGS.medium;

  if (city) {
    const pX = player.pos.x;
    const pZ = player.pos.z;

    // Sort targets by proximity to the player's CURRENT location!
    // Exclude targets that are too close (< 25m) so they don't pop up immediately on the player
    const sortedTargets = ALL_TORONTO_STREET_TARGETS.slice().map(t => {
      return { ...t, dist: Math.hypot(t.x - pX, t.z - pZ) };
    }).filter(t => t.dist >= 25).sort((a, b) => a.dist - b.dist);

    let spawnedCount = 0;
    for (let i = 0; i < sortedTargets.length && spawnedCount < cfg.targetEnemies; i++) {
      const target = sortedTargets[i];
      let spot = city.findOpenSpot(target.x, target.z, 0, 25, 2.0);
      let fromPlayer = Math.hypot(spot.x - pX, spot.z - pZ);
      const fromPeace = Math.hypot(spot.x - city.peaceZone.x, spot.z - city.peaceZone.z);

      if (!city.isInsidePeaceZone(spot.x, spot.z) &&
        fromPeace >= city.peaceZone.radius + 15 &&
        fromPlayer >= 22) {
        const { kind, archIdx } = pickEnemyTypeForCurrentDifficulty();
        spawnEnemy(spot.x, spot.z, kind, archIdx);
        spawnedCount++;
      }
    }

    // If still need more to satisfy target count (e.g. Impossible 88)
    while (spawnedCount < cfg.targetEnemies) {
      const spawned = spawnSingleReinforcement();
      if (spawned) spawnedCount++;
      else break;
    }
    // Lazy-stream island citizens when any player is approaching/on Toronto Islands
    const players = allPlayerPositions();
    if (state.onFerry || state.onIsland || players.some(p => p.z > 550)) {
      ensureIslandCitizensPopulated();
    }
    // Pre-populate peaceful commuters across TTC Subway stations & train cars
    populateSubwayCitizens();
  } else {
    const spawns = [
      [-8, -18, 0], [8, -18, 1], [-20, 16, 2], [20, 16, 3],
      [-26, -10, 0], [26, -10, 1], [0, 28, 2], [-18, -28, 3]
    ];
    spawns.slice(0, cfg.targetEnemies).forEach(([x, z, idx]) => {
      const { kind, archIdx } = pickEnemyTypeForCurrentDifficulty();
      spawnEnemy(x, z, kind, archIdx);
    });
  }
}

function spawnSingleReinforcement(originX, originZ) {
  if (!city || isNetGuest()) return null;
  let pX = originX, pZ = originZ;
  if (pX === undefined) {
    // Spread reinforcements around ALL players so a guest exploring elsewhere still has foes
    const players = allPlayerPositions();
    const o = players[Math.floor(Math.random() * players.length)];
    pX = o.x; pZ = o.z;
  }

  // If spawning on dedicated Toronto Islands archipelago
  const onArchipelago = (typeof islands !== 'undefined' && islands && islands.isInsideIslands && islands.isInsideIslands(pX, pZ)) || pZ > 840;
  if (onArchipelago) {
    for (let attempt = 0; attempt < 10; attempt++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 22 + Math.random() * 45;
      const tx = pX + Math.cos(angle) * dist;
      const tz = pZ + Math.sin(angle) * dist;
      // Prohibit spawning reinforcements on Billy Bishop active runway or taxiways
      const onRwy = (typeof islands !== 'undefined' && islands && islands.isAirportRunway && islands.isAirportRunway(tx, tz)) ||
        (typeof city !== 'undefined' && city && city.isAirportRunway && city.isAirportRunway(tx, tz));
      if (onRwy) continue;
      if (islands && islands.canMoveTo(tx, tz, 0.5, 0.55)) {
        const fromAnyPlayer = nearestPlayerDist(tx, tz);
        if (fromAnyPlayer >= 16) {
          const { kind, archIdx } = pickEnemyTypeForCurrentDifficulty();
          return spawnEnemy(tx, tz, kind, archIdx);
        }
      }
    }
    return null;
  }

  // Try several angles to ensure finding an open walkable street
  for (let attempt = 0; attempt < 8; attempt++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 32 + Math.random() * 45; // 32m to 77m away
    const tx = pX + Math.cos(angle) * dist;
    const tz = pZ + Math.sin(angle) * dist;

    // Check world bounds
    if (city.bounds) {
      if (tx < city.bounds.minX + 15 || tx > city.bounds.maxX - 15 ||
        tz < city.bounds.minZ + 15 || tz > city.bounds.maxZ - 15) {
        continue;
      }
    }

    const spot = city.findOpenSpot(tx, tz, 2, 18, 2.0);
    const fromPeace = Math.hypot(spot.x - city.peaceZone.x, spot.z - city.peaceZone.z);
    const fromOrigin = Math.hypot(spot.x - pX, spot.z - pZ);
    const fromAnyPlayer = nearestPlayerDist(spot.x, spot.z);

    if (!city.isInsidePeaceZone(spot.x, spot.z) &&
      fromPeace >= city.peaceZone.radius + 15 &&
      fromAnyPlayer >= 24 && fromOrigin <= 90) {
      const { kind, archIdx } = pickEnemyTypeForCurrentDifficulty();
      return spawnEnemy(spot.x, spot.z, kind, archIdx);
    }
  }
  return null;
}

function spawnAdditionalEnemies(count) {
  if (!city) return;
  for (let i = 0; i < count; i++) {
    spawnSingleReinforcement();
  }
}

let islandLeaveUnloadTimer = 0;
function ensureIslandCitizensPopulated() {
  if (!city) return;
  ensureIslandsLoaded();
  if (!enemies.some(e => e.isIslandCitizen)) {
    populateCentreIslandCitizens();
  }
  islandLeaveUnloadTimer = 0;
}

function unloadDistantIslandCitizens() {
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    if (e.isIslandCitizen && !e.isRemoteMirror && !e.isMissionGuard) {
      disposeFighterRig(e.rig);
      enemies.splice(i, 1);
    }
  }
}

function populateCentreIslandCitizens() {
  if (!city) return;
  const IZ = o => ((typeof islands !== 'undefined' && islands && islands.Z_BASE) ? islands.Z_BASE : 1200) + o;

  // Pre-populate Centre Island attractions with generous Torontonian citizens & tourists (175+ people)
  const islandSpots = [
    // North Island Ferry Terminal & Arrival Plaza
    [0, IZ(5)], [0, IZ(15)], [-6, IZ(10)], [6, IZ(10)], [12, IZ(18)], [-12, IZ(18)], [18, IZ(25)], [-8, IZ(28)],
    [5, IZ(32)], [-5, IZ(32)], [14, IZ(35)], [22, IZ(38)], [10, IZ(40)], [-10, IZ(40)], [2, IZ(22)],

    // Pizza Pizza & Subway outdoor dining patio
    [12, IZ(44)], [12, IZ(52)], [14, IZ(64)], [6, IZ(55)], [6, IZ(65)], [16, IZ(48)], [16, IZ(58)],
    [20, IZ(44)], [20, IZ(52)], [20, IZ(62)], [20, IZ(70)], [24, IZ(48)], [24, IZ(66)], [8, IZ(48)],

    // Toronto Island BBQ & Beer Co. dining deck, smoker patio & bar
    [62, IZ(60)], [68, IZ(60)], [74, IZ(62)], [60, IZ(70)], [66, IZ(70)], [72, IZ(70)], [58, IZ(80)],
    [64, IZ(80)], [70, IZ(80)], [76, IZ(75)], [56, IZ(88)], [62, IZ(88)], [68, IZ(88)], [74, IZ(85)],
    [80, IZ(70)], [80, IZ(80)],

    // Park Washroom & Public Lockers Building
    [12, IZ(82)], [14, IZ(88)], [16, IZ(92)], [18, IZ(85)], [20, IZ(85)], [10, IZ(92)], [22, IZ(90)], [14, IZ(95)],

    // First Bridge (North Arrival Bridge over North Lagoon)
    [28, IZ(122)], [28, IZ(128)], [28, IZ(135)], [28, IZ(142)], [28, IZ(150)], [26, IZ(125)], [30, IZ(132)], [26, IZ(145)], [30, IZ(152)],

    // Shaded Wooded Path to Centreville
    [40, IZ(165)], [48, IZ(170)], [55, IZ(172)], [62, IZ(176)], [70, IZ(180)], [78, IZ(184)], [85, IZ(188)], [92, IZ(190)],
    [100, IZ(192)], [108, IZ(195)], [115, IZ(196)], [122, IZ(198)], [130, IZ(200)], [138, IZ(200)],

    // Centreville Turn-of-the-Century Victorian Village Square & Town Hall
    [155, IZ(195)], [160, IZ(190)], [165, IZ(195)], [170, IZ(190)], [175, IZ(190)], [180, IZ(185)], [185, IZ(190)],
    [190, IZ(195)], [195, IZ(195)], [200, IZ(200)], [205, IZ(200)], [210, IZ(195)], [215, IZ(200)], [220, IZ(195)],
    [225, IZ(195)], [230, IZ(200)], [180, IZ(178)], [180, IZ(205)], [170, IZ(210)], [190, IZ(210)], [165, IZ(215)],
    [175, IZ(215)], [185, IZ(220)], [195, IZ(220)], [205, IZ(215)], [215, IZ(215)], [150, IZ(215)], [160, IZ(225)],

    // Centreville Railway Station Platform (Beasley Bear Express)
    [155, IZ(165)], [160, IZ(165)], [165, IZ(165)], [170, IZ(165)], [155, IZ(168)], [160, IZ(168)], [165, IZ(168)],

    // Far Enough Farm (Historic 1959 Petting Farm, Big Red Barn & Paddocks)
    [265, IZ(185)], [275, IZ(180)], [285, IZ(175)], [295, IZ(175)], [305, IZ(175)], [315, IZ(175)], [325, IZ(175)],
    [270, IZ(165)], [285, IZ(165)], [295, IZ(165)], [310, IZ(165)], [320, IZ(165)], [280, IZ(195)], [295, IZ(195)],
    [310, IZ(195)], [325, IZ(195)], [285, IZ(205)], [300, IZ(205)], [315, IZ(205)],

    // Manitou Bridge over Long Pond
    [0, IZ(235)], [0, IZ(245)], [0, IZ(255)], [0, IZ(265)], [0, IZ(275)], [-2, IZ(240)], [2, IZ(250)], [-2, IZ(260)], [2, IZ(270)],

    // Grand Fountain Plaza
    [0, IZ(292)], [-8, IZ(298)], [8, IZ(298)], [-12, IZ(310)], [12, IZ(310)], [-8, IZ(322)], [8, IZ(322)], [0, IZ(326)],
    [-6, IZ(304)], [6, IZ(304)], [-6, IZ(316)], [6, IZ(316)], [0, IZ(300)], [0, IZ(318)],

    // Grand Formal Gardens & twin sunken Reflecting Pools (East & West)
    [0, IZ(340)], [0, IZ(360)], [0, IZ(380)], [0, IZ(400)], [0, IZ(420)], [-10, IZ(350)], [10, IZ(350)],
    [-18, IZ(360)], [-18, IZ(380)], [-18, IZ(400)], [18, IZ(360)], [18, IZ(380)], [18, IZ(400)],
    [-26, IZ(350)], [-26, IZ(410)], [26, IZ(350)], [26, IZ(410)], [-34, IZ(380)], [34, IZ(380)],

    // William Meany Hedge Maze (South Centre Island, West of Avenue - at the 1888 antique school bell & paths!)
    [-35, IZ(385)], [-45, IZ(385)], [-55, IZ(385)], [-65, IZ(385)], [-75, IZ(385)], [-85, IZ(385)],
    [-55, IZ(370)], [-75, IZ(370)], [-55, IZ(400)], [-75, IZ(400)], [-65, IZ(410)], [-65, IZ(360)],
    [-45, IZ(370)], [-45, IZ(400)], [-85, IZ(370)], [-85, IZ(400)],

    // South Beach Cafe & Grill beachfront patio
    [34, IZ(455)], [28, IZ(458)], [40, IZ(458)], [34, IZ(462)], [26, IZ(452)], [42, IZ(452)], [30, IZ(465)], [38, IZ(465)],

    // Toronto Island Bicycle Rental & Surrey quadricycles
    [-34, IZ(455)], [-28, IZ(458)], [-40, IZ(458)], [-34, IZ(462)], [-26, IZ(452)], [-42, IZ(452)], [-30, IZ(465)], [-38, IZ(465)],

    // Beach Lockers & changing rooms
    [-10, IZ(452)], [-5, IZ(452)], [10, IZ(452)], [0, IZ(455)],

    // Centre Island South Beach Boardwalk & 120m Pier (Lake Ontario)
    [0, IZ(470)], [0, IZ(490)], [0, IZ(510)], [0, IZ(530)], [0, IZ(550)], [0, IZ(570)], [0, IZ(585)],
    [-3, IZ(480)], [3, IZ(500)], [-3, IZ(520)], [3, IZ(540)], [-3, IZ(560)], [3, IZ(575)],
    [-35, IZ(450)], [35, IZ(450)], [-70, IZ(450)], [70, IZ(450)],

    // Olympic Island Great Lawn (skyline panorama)
    [-160, IZ(330)], [-140, IZ(320)], [-180, IZ(340)], [-150, IZ(350)], [-170, IZ(310)],

    // Gibraltar Point 1808 Lighthouse Sanctuary
    [-480, IZ(305)], [-460, IZ(330)], [-470, IZ(290)], [-490, IZ(320)],

    // Ward's Island Summer Village & Ward's Cafe patio
    [1050, IZ(85)], [1040, IZ(70)], [1020, IZ(40)], [1140, IZ(0)], [1060, IZ(95)], [1030, IZ(60)],

    // Algonquin Island cottage lanes & footbridge
    [540, IZ(80)], [520, IZ(60)], [750, IZ(60)], [560, IZ(90)], [530, IZ(70)],

    // Hanlan's Point dock & ball diamonds
    [-720, IZ(-80)], [-780, IZ(0)], [-740, IZ(-40)], [-760, IZ(-20)]
  ];

  islandSpots.forEach(([ix, iz], idx) => {
    // Only spawn if spot is open and not crowded
    const nearby = enemies.some(e => !e.isDead && Math.hypot(e.rig.root.position.x - ix, e.rig.root.position.z - iz) < 3.2);
    if (!nearby) {
      const archIdx = idx % CIVILIAN_ARCHETYPES.length;
      const cit = spawnEnemy(ix, iz, 'civilian', archIdx);
      if (cit) cit.isIslandCitizen = true;
    }
  });
}

function setDifficulty(diffKey, announce = true) {
  if (!DIFFICULTY_CONFIGS[diffKey]) return;
  state.difficulty = diffKey;
  const cfg = DIFFICULTY_CONFIGS[diffKey];

  // Update in-game HUD badge
  const diffBadge = document.getElementById('diff-badge');
  if (diffBadge) {
    diffBadge.innerText = `DIFF: ${cfg.name}`;
    diffBadge.className = `tag ${cfg.tagClass}`;
  }

  // Update menu start modal buttons
  document.querySelectorAll('.diff-btn').forEach(btn => {
    if (btn.getAttribute('data-diff') === diffKey) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Adjust existing live enemies to new multipliers
  enemies.forEach(enemy => {
    if (enemy.isDead || enemy.isKnockedOut) return;
    if (enemy.kind !== 'civilian') {
      enemy.speed = enemy.rig.arch.speed * cfg.speedMult;
      enemy.damage = Math.round(enemy.rig.arch.damage * cfg.damageMult);
      enemy.attackCooldown = (1.1 / cfg.attackCooldownMult);
      enemy.aggroDist = cfg.aggroDist;
    }
  });

  // Scale active enemy population (host only; guests see the host's city)
  // Island civilians and peaceful citizens are strictly preserved and never culled!
  const aliveEnemies = enemies.filter(e => !e.isDead && !e.isRemoteMirror && e.kind !== 'civilian' && !e.isIslandCitizen);
  if (isNetGuest()) {
    // nothing: difficulty of the shared city is the host's setting
  } else if (aliveEnemies.length < cfg.targetEnemies) {
    spawnAdditionalEnemies(cfg.targetEnemies - aliveEnemies.length);
  } else if (aliveEnemies.length > cfg.targetEnemies) {
    const excess = aliveEnemies.length - cfg.targetEnemies;
    const sorted = aliveEnemies.slice().sort((a, b) => {
      const da = a.rig.root.position.distanceTo(player.pos);
      const db = b.rig.root.position.distanceTo(player.pos);
      return db - da; // remove furthest first
    });
    for (let i = 0; i < excess; i++) {
      const e = sorted[i];
      disposeFighterRig(e.rig);
      const idx = enemies.indexOf(e);
      if (idx !== -1) enemies.splice(idx, 1);
    }
  }

  if (announce) {
    showAnnouncement(`⚡ DIFFICULTY: ${cfg.name} — ${cfg.sub} ⚡`);
    audio.playImpact('heavy');
  }
}

function cycleDifficulty(dir) {
  const curIdx = DIFFICULTY_ORDER.indexOf(state.difficulty || 'medium');
  let nextIdx = curIdx + dir;
  if (nextIdx < 0) nextIdx = 0;
  if (nextIdx >= DIFFICULTY_ORDER.length) nextIdx = DIFFICULTY_ORDER.length - 1;
  if (nextIdx !== curIdx) {
    setDifficulty(DIFFICULTY_ORDER[nextIdx], true);
  }
}

function ensureInitialEnemiesLoaded() {
  if (_initialEnemiesSpawned) return;
  _initialEnemiesSpawned = true;
  populateEnemies();
}

// ============================================================================
// CITY EXPLORATION MISSIONS (BOXES, GUARDS & LANDMARK GOALS)
// ============================================================================
const MISSION_LANDMARKS = [
  {
    id: 'royalYork',
    name: 'Fairmont Royal York',
    sub: 'Château Front Entrance (Front St)',
    coords: [176.0, -172.0]
  },
  {
    id: 'unionStation',
    name: 'Union Station',
    sub: 'Sir John A. Macdonald Plaza',
    coords: [262.0, -158.0]
  },
  {
    id: 'royThomson',
    name: 'Roy Thomson Hall',
    sub: 'King Street West Plaza',
    coords: [-229.0, -338.0]
  },
  {
    id: 'stLawrence',
    name: 'St. Lawrence Market',
    sub: 'Front Street Clock Pavilion',
    coords: [956.0, -455.0]
  },
  {
    id: 'ripleys',
    name: "Ripley's Aquarium",
    sub: 'Bremner Marine Walkway',
    coords: [-216.0, 215.0]
  },
  {
    id: 'roundhouse',
    name: 'John St Roundhouse',
    sub: 'Railway Museum Locomotive Yard',
    coords: [-204.0, 335.0]
  },
  {
    id: 'gooderham',
    name: 'Gooderham Flatiron',
    sub: 'Wellington Apex Plaza',
    coords: [765.0, -491.0]
  },
  {
    id: 'pecautSquare',
    name: 'David Pecaut Square',
    sub: 'Metro Hall Civic Green',
    coords: [-245.0, -240.0]
  },
  {
    id: 'rogersCentre',
    name: 'Rogers Centre',
    sub: 'Bremner Boulevard Gate',
    coords: [-460.0, 390.0]
  }
];

const MISSION_COLORS = [
  { id: 'red', name: 'Red Box', title: 'RUBY CONTAINER', hex: '#ef4444', threeHex: 0xef4444, glow: 'rgba(239, 68, 68, 0.4)' },
  { id: 'blue', name: 'Blue Box', title: 'SAPPHIRE CONTAINER', hex: '#3b82f6', threeHex: 0x3b82f6, glow: 'rgba(59, 130, 246, 0.4)' },
  { id: 'green', name: 'Green Box', title: 'EMERALD CONTAINER', hex: '#10b981', threeHex: 0x10b981, glow: 'rgba(16, 185, 129, 0.4)' },
  { id: 'yellow', name: 'Yellow Box', title: 'AMBER CONTAINER', hex: '#f59e0b', threeHex: 0xf59e0b, glow: 'rgba(245, 158, 11, 0.4)' },
  { id: 'purple', name: 'Purple Box', title: 'AMETHYST CONTAINER', hex: '#a855f7', threeHex: 0xa855f7, glow: 'rgba(168, 85, 247, 0.4)' },
  { id: 'cyan', name: 'Cyan Box', title: 'DIAMOND CONTAINER', hex: '#06b6d4', threeHex: 0x06b6d4, glow: 'rgba(6, 182, 212, 0.4)' },
  { id: 'orange', name: 'Orange Box', title: 'TOPAZ CONTAINER', hex: '#f97316', threeHex: 0xf97316, glow: 'rgba(249, 115, 22, 0.4)' }
];

const missionState = {
  active: false,
  landmark: null,
  color: null,
  boxObj: null,
  pos: { x: 0, y: 0.9, z: 0 },
  guards: [],
  completedCount: 0,
  state: 'ready' // 'ready', 'active', 'completed', 'cooldown'
};

function createMissionCrateMesh(color) {
  const group = new THREE.Group();

  // 1. Outer high-tech carbon crate frame
  const frameGeo = new THREE.BoxGeometry(1.6, 1.6, 1.6);
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.85,
    roughness: 0.35
  });
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  frameMesh.castShadow = true;
  group.add(frameMesh);

  // 2. Glowing inner core crystal
  const coreGeo = new THREE.BoxGeometry(1.22, 1.22, 1.22);
  const coreMat = new THREE.MeshStandardMaterial({
    color: color.threeHex,
    emissive: color.threeHex,
    emissiveIntensity: 1.8,
    metalness: 0.2,
    roughness: 0.2
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  group.add(coreMesh);

  // 3. Neon trim bands
  const bandMat = new THREE.MeshBasicMaterial({ color: color.threeHex });
  const band1 = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.22, 1.64), bandMat);
  const band2 = new THREE.Mesh(new THREE.BoxGeometry(1.64, 1.64, 0.22), bandMat);
  group.add(band1);
  group.add(band2);

  // 4. Ground Pulse Ring
  const ringGeo = new THREE.RingGeometry(0.8, 2.4, 32);
  const ringMat = new THREE.MeshBasicMaterial({
    color: color.threeHex,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = -0.78;
  group.add(ringMesh);

  // 5. Sky Beacon Beam (180m high light beam visible across downtown!)
  const beamGeo = new THREE.CylinderGeometry(0.4, 3.5, 180, 16, 1, true);
  const beamMat = new THREE.MeshBasicMaterial({
    color: color.threeHex,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const beamMesh = new THREE.Mesh(beamGeo, beamMat);
  beamMesh.position.y = 90;
  group.add(beamMesh);

  // 6. Point light casting dynamic colored illumination
  const light = new THREE.PointLight(color.threeHex, 2.8, 24);
  light.position.y = 1.0;
  group.add(light);

  return {
    group,
    coreMesh,
    ringMesh,
    beamMesh,
    light
  };
}

function spawnMissionGuards(targetPos, color) {
  const guards = [];
  const guardCount = 3;

  for (let i = 0; i < guardCount; i++) {
    const angle = (i / guardCount) * Math.PI * 2 + Math.random() * 0.3;
    const dist = 5.5 + Math.random() * 3.5; // 5.5m to 9m around box
    let gx = targetPos.x + Math.cos(angle) * dist;
    let gz = targetPos.z + Math.sin(angle) * dist;

    if (city) {
      const open = city.findOpenSpot(gx, gz, 0, 8, 1.8);
      gx = open.x;
      gz = open.z;
    }

    const archIdx = 1 + (i % 3);
    const guardTitle = `[SENTRY] ${color.name.toUpperCase()} GUARD`;
    const guard = spawnEnemy(gx, gz, archIdx, true, guardTitle);
    if (guard) {
      guards.push(guard);
    }
  }

  return guards;
}

function startNextMission() {
  if (!city) return;

  // Clean up any existing mission visuals
  if (missionState.boxObj && missionState.boxObj.group) {
    scene.remove(missionState.boxObj.group);
    missionState.boxObj = null;
  }

  // Filter out the most recent landmark to avoid consecutive repeats
  const availableLandmarks = MISSION_LANDMARKS.filter(lm => !missionState.landmark || lm.id !== missionState.landmark.id);
  const nextLm = availableLandmarks[Math.floor(Math.random() * availableLandmarks.length)];

  // Pick random color
  const nextColor = MISSION_COLORS[Math.floor(Math.random() * MISSION_COLORS.length)];

  // Find walkable coordinate right at the landmark's designated outdoor entrance or plaza
  const lmCoords = nextLm.coords;
  let spot = city.findOpenSpot(lmCoords[0], lmCoords[1], 1, 6, 1.8);
  if (!spot || !city.canMoveTo(spot.x, spot.z, 0.8)) {
    spot = { x: lmCoords[0], z: lmCoords[1] };
  }
  if (city.isInsidePeaceZone(spot.x, spot.z)) {
    // If inside peace zone, search outward so mission box is outside peace sanctuary
    spot = city.findOpenSpot(lmCoords[0], lmCoords[1], 62, 85, 2.0);
  }

  const boxPos = { x: spot.x, y: 0.9, z: spot.z };
  const boxObj = createMissionCrateMesh(nextColor);
  boxObj.group.position.set(boxPos.x, boxPos.y, boxPos.z);
  scene.add(boxObj.group);

  // Spawn sentry squad guarding the box
  const guards = spawnMissionGuards(boxPos, nextColor);

  missionState.active = true;
  missionState.landmark = nextLm;
  missionState.color = nextColor;
  missionState.boxObj = boxObj;
  missionState.pos = boxPos;
  missionState.guards = guards;
  missionState.state = 'active';

  // Update HUD
  updateMissionHUD();

  // Announce mission
  showAnnouncement(`🎯 NEW MISSION: GET THE ${nextColor.name.toUpperCase()} AT ${nextLm.name.toUpperCase()}! 🎯`);
  audio.playPickup();
}

function completeMission() {
  if (!missionState.active || missionState.state !== 'active') return;

  missionState.state = 'completed';
  missionState.active = false;
  missionState.completedCount++;

  const lmName = missionState.landmark ? missionState.landmark.name : 'LANDMARK';
  const colName = missionState.color ? missionState.color.name : 'CONTAINER';
  const colHex = missionState.color ? missionState.color.threeHex : 0x00f0ff;
  const mPos = { x: missionState.pos.x, y: missionState.pos.y, z: missionState.pos.z };

  try {
    // Visual celebrations: colored fireworks & debris
    spawnDebris(mPos.x, 1.2, mPos.z, colHex, 50, 14);
    spawnDebris(mPos.x, 1.8, mPos.z, 0xffffff, 30, 9);
    triggerScreenShake(20);

    // Audio fanfare
    audio.playMissionFanfare();
    audio.playCrateSmash();

    // Rewards: +1500 score, vitality heal, shield, rage
    state.score += 1500;
    state.health = Math.min(state.maxHealth || 100, state.health + 40);
    state.armor = Math.min(state.maxArmor || 100, state.armor + 40);
    state.rage = Math.min(100, state.rage + 35);
    updateHUDHealth();
    updateRageBar();
    const hudScore = document.getElementById('hud-score');
    if (hudScore) hudScore.innerText = state.score;

    showAnnouncement(`🏆 MISSION ACCOMPLISHED! RETRIEVED THE ${colName.toUpperCase()} AT ${lmName.toUpperCase()}! (+1500 PTS) 🏆`);
  } catch (err) {
    console.error('Error during mission celebration:', err);
  }

  // Remove box mesh from scene
  if (missionState.boxObj && missionState.boxObj.group) {
    scene.remove(missionState.boxObj.group);
    missionState.boxObj = null;
  }

  // Release surviving guards so they become standard roamers
  if (missionState.guards) {
    missionState.guards.forEach(g => {
      if (g && !g.isDead) {
        g.isMissionGuard = false;
      }
    });
    missionState.guards = [];
  }

  // Update HUD to show victory and next mission timer
  const trackerEl = document.getElementById('mission-tracker');
  if (trackerEl) trackerEl.classList.add('completed');
  const titleEl = document.getElementById('mission-title');
  if (titleEl) titleEl.innerText = `✅ ${colName.toUpperCase()} SECURED!`;
  const locEl = document.getElementById('mission-location');
  if (locEl) locEl.innerText = `+1500 PTS • HEALTH & SHIELD RESTORED!`;
  const statusPill = document.getElementById('mission-status-pill');
  if (statusPill) statusPill.innerText = `NEXT MISSION IN 4s...`;

  setTimeout(() => {
    if (trackerEl) trackerEl.classList.remove('completed');
    startNextMission();
  }, 4000);
}

function updateMission(dt) {
  if (!missionState.active || !missionState.boxObj) return;

  const bGroup = missionState.boxObj.group;
  const time = Date.now() * 0.003;

  // Bob & spin box
  bGroup.rotation.y += dt * 1.6;
  bGroup.position.y = 0.9 + Math.sin(time) * 0.16;

  // Pulse ground ring
  if (missionState.boxObj.ringMesh) {
    const ringScale = 1.0 + Math.sin(time * 2.0) * 0.18;
    missionState.boxObj.ringMesh.scale.set(ringScale, ringScale, ringScale);
  }

  // Distance from player to box
  const dist = Math.hypot(player.pos.x - missionState.pos.x, player.pos.z - missionState.pos.z);

  // Proximity collection check (< 3.8 meters - walking into the glowing aura)
  if (dist < 3.8) {
    completeMission();
    return;
  }

  // Guard behavior: if player is within 42m of box, alert all guards to aggressively rush player
  if (dist < 42) {
    missionState.guards.forEach(g => {
      if (g && !g.isDead && !g.isKnockedOut) {
        g.aggroDist = 65;
      }
    });
  }

  // Update HUD distance & compass direction
  updateMissionHUD(dist);
}

const _missionHudCache = {
  inited: false,
  trackerEl: null, pulseEl: null, titleEl: null, locEl: null, distEl: null, dirEl: null, statusPill: null,
  display: '', hex: '', glow: '', title: '', loc: '', distText: '', arrow: '', statusText: '', statusColor: ''
};
function updateMissionHUD(dist) {
  if (!_missionHudCache.inited) {
    _missionHudCache.inited = true;
    _missionHudCache.trackerEl = document.getElementById('mission-tracker');
    _missionHudCache.pulseEl = document.getElementById('mission-pulse');
    _missionHudCache.titleEl = document.getElementById('mission-title');
    _missionHudCache.locEl = document.getElementById('mission-location');
    _missionHudCache.distEl = document.getElementById('mission-distance');
    _missionHudCache.dirEl = document.getElementById('mission-dir');
    _missionHudCache.statusPill = document.getElementById('mission-status-pill');
  }
  const c = _missionHudCache;
  const trackerEl = c.trackerEl;
  if (!trackerEl) return;

  if (!missionState.active || !missionState.landmark || !missionState.color) {
    if (missionState.state !== 'completed' && c.display !== 'none') {
      c.display = 'none';
      trackerEl.style.display = 'none';
    }
    return;
  }
  if (c.display !== 'flex') {
    c.display = 'flex';
    trackerEl.style.display = 'flex';
  }

  const d = (dist !== undefined) ? dist : Math.hypot(player.pos.x - missionState.pos.x, player.pos.z - missionState.pos.z);
  const roundedDist = Math.round(d);
  const hex = missionState.color.hex;
  const glow = missionState.color.glow || 'rgba(0, 240, 255, 0.15)';

  if (c.hex !== hex || c.glow !== glow) {
    c.hex = hex; c.glow = glow;
    trackerEl.style.borderLeftColor = hex;
    trackerEl.style.boxShadow = `0 8px 28px rgba(0, 0, 0, 0.75), 0 0 16px ${glow}`;
    if (c.pulseEl) {
      c.pulseEl.style.background = hex;
      c.pulseEl.style.boxShadow = `0 0 8px ${hex}`;
    }
  }

  if (c.titleEl) {
    const nextTitle = `GET THE ${missionState.color.name.toUpperCase()}`;
    if (c.title !== nextTitle) {
      c.title = nextTitle;
      c.titleEl.innerText = nextTitle;
      c.titleEl.style.color = '#ffffff';
    }
  }

  if (c.locEl) {
    const nextLoc = `📍 ${missionState.landmark.name} (${missionState.landmark.sub})`;
    if (c.loc !== nextLoc) {
      c.loc = nextLoc;
      c.locEl.innerText = nextLoc;
    }
  }

  if (c.distEl) {
    const nextDistText = `📐 ${roundedDist}m`;
    if (c.distText !== nextDistText) {
      c.distText = nextDistText;
      c.distEl.innerText = nextDistText;
    }
  }

  if (c.dirEl) {
    const dx = missionState.pos.x - player.pos.x;
    const dz = missionState.pos.z - player.pos.z;
    const relAngle = Math.atan2(dx, dz) - player.yaw;
    const norm = (relAngle + Math.PI) % (Math.PI * 2) - Math.PI;
    let arrow = '↑ AHEAD';
    if (norm > Math.PI * 0.75 || norm < -Math.PI * 0.75) arrow = '↓ BEHIND';
    else if (norm > Math.PI * 0.25) arrow = '→ RIGHT';
    else if (norm < -Math.PI * 0.25) arrow = '← LEFT';
    else if (norm > 0.1) arrow = '↗ AHEAD-R';
    else if (norm < -0.1) arrow = '↖ AHEAD-L';
    if (c.arrow !== arrow) {
      c.arrow = arrow;
      c.dirEl.innerText = arrow;
    }
  }

  if (c.statusPill) {
    let nextStatus, nextCol;
    if (roundedDist <= 6.5) {
      nextStatus = '🎯 HIT / WALK OVER CRATE!';
      nextCol = '#facc15';
    } else {
      let aliveGuards = 0;
      for (let i = 0; i < missionState.guards.length; i++) {
        const g = missionState.guards[i];
        if (g && !g.isDead && !g.isKnockedOut) aliveGuards++;
      }
      if (aliveGuards > 0) {
        nextStatus = `⚔️ ${aliveGuards} GUARD${aliveGuards > 1 ? 'S' : ''}`;
        nextCol = '#ef4444';
      } else {
        nextStatus = '🔓 UNGUARDED';
        nextCol = '#10b981';
      }
    }
    if (c.statusText !== nextStatus) {
      c.statusText = nextStatus;
      c.statusPill.innerText = nextStatus;
    }
    if (c.statusColor !== nextCol) {
      c.statusColor = nextCol;
      c.statusPill.style.color = nextCol;
    }
  }
}

// Start first city exploration objective
if (city) {
  startNextMission();
}

// ============================================================================
// TORONTO ISLAND FERRIES (3 ISLAND DOCKS + MAINLAND + AIRPORT FERRY) CONTROLLER
// ============================================================================

const FERRY_DOCKS = [
  {
    id: 'mainland',
    label: 'MAINLAND TORONTO',
    name: 'Jack Layton Ferry Terminal',
    sub: 'Queens Quay & Bay St · Downtown Toronto',
    boardX: 712,
    boardZ: 318,
    slipX: 726,
    slipZ: 330,
    yaw: 0,
    onIsland: false
  },
  {
    id: 'centre',
    label: 'CENTRAL ISLAND DOCK',
    name: 'Centre Island Dock',
    sub: 'Avenue of the Islands · Centreville & Maze',
    boardX: 0,
    boardZ: 1192,
    slipX: 0,
    slipZ: 1146,
    yaw: Math.PI,
    onIsland: true
  },
  {
    id: 'hanlans',
    label: 'WEST ISLAND DOCK',
    name: "Hanlan's Point Dock",
    sub: 'Billy Bishop Airport & Hanlan\'s Beach',
    boardX: -720,
    boardZ: 1090,
    slipX: -720,
    slipZ: 1036,
    yaw: Math.PI,
    onIsland: true
  },
  {
    id: 'wards',
    label: 'EAST ISLAND DOCK',
    name: "Ward's Island Dock",
    sub: 'Forest Cottages · Ward\'s Cafe & East Beach',
    boardX: 1140,
    boardZ: 1180,
    slipX: 1140,
    slipZ: 1126,
    yaw: Math.PI,
    onIsland: true
  }
];

const ferryPanel = { open: false, highlight: 1 };

function currentFerryDockIndex() {
  let best = 0, bestD = Infinity;
  FERRY_DOCKS.forEach((d, i) => {
    const dist = Math.hypot(player.pos.x - d.boardX, player.pos.z - d.boardZ);
    if (dist < bestD) { bestD = dist; best = i; }
  });
  return best;
}

function buildFerryPanel() {
  const list = document.getElementById('ferry-dock-list');
  if (!list) return;
  const here = currentFerryDockIndex();
  list.innerHTML = '';
  FERRY_DOCKS.forEach((d, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'elev-floor-btn' + (i === here ? ' is-here' : '') + (i === ferryPanel.highlight ? ' is-highlight' : '');
    btn.dataset.dock = d.id;
    btn.innerHTML =
      `<span class="elev-floor-key">${i + 1}</span>` +
      `<span class="elev-floor-text"><span class="elev-floor-label">${d.label}</span>` +
      `<span class="elev-floor-name">${d.name}</span>` +
      `<span class="elev-floor-sub">${i === here ? 'You are here' : d.sub}</span></span>`;
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      selectFerryDock(i);
    });
    list.appendChild(btn);
  });
}

function openFerryPanel() {
  if (state.onFerry || state.inElevator || !city || !city.islandFerry) return;
  const here = currentFerryDockIndex();
  // Pre-highlight Centre Island when on mainland, or Mainland when on any island dock
  ferryPanel.highlight = here === 0 ? 1 : 0;
  ferryPanel.open = true;
  buildFerryPanel();
  const el = document.getElementById('ferry-panel');
  if (el) el.classList.remove('hidden');
  audio.playElevatorDing();

  if (document.pointerLockElement) {
    document.exitPointerLock();
  }
}

function closeFerryPanel() {
  if (!ferryPanel.open) return;
  ferryPanel.open = false;
  const el = document.getElementById('ferry-panel');
  if (el) el.classList.add('hidden');

  if (state.inGame && !state.freeMouseMode && !state.isPaused && !state.isDead && !state.onFerry && !state.inElevator) {
    requestSafePointerLock(container);
  }
}

function moveFerryHighlight(delta) {
  const n = FERRY_DOCKS.length;
  ferryPanel.highlight = (ferryPanel.highlight + delta + n) % n;
  buildFerryPanel();
}

function selectFerryDock(idx) {
  if (idx < 0 || idx >= FERRY_DOCKS.length) return;
  const here = currentFerryDockIndex();
  closeFerryPanel();
  if (idx === here) {
    return;
  }
  const destId = FERRY_DOCKS[idx].id;
  startFerryRide('to_' + destId, FERRY_DOCKS[here].id);
}

window.openFerryPanel = openFerryPanel;
window.closeFerryPanel = closeFerryPanel;
window.selectFerryDock = selectFerryDock;

// ============================================================================
// TORONTO BECK TAXI SYSTEM (5 Pickup Stands -> 5 Fixed Destination Hubs)
// Asymmetric one-way dispatch: players can ONLY hail taxis at the 5 non-destination
// pickup stands (Union Station, Eaton Centre, Chinatown, St. Lawrence Market,
// Liberty Village) and ONLY ride to the 5 drop-off hubs (Near CN Tower, City Hall,
// Ontario Place, Jack Layton Ferry Terminal, Billy Bishop Airport Ferry), so
// taxis help cross the expanded city without enabling arbitrary box-to-box chaining.
// ============================================================================
const FALLBACK_TAXI_PICKUPS = [
  { id: 'union', name: 'Union Station', sub: 'Front St W Colonnade Stand', x: 262.0, z: -182.0, cabX: 256.0, cabZ: -187.0, cabYaw: Math.PI * 0.42 },
  { id: 'eaton', name: 'Eaton Centre', sub: 'Yonge St & Dundas Gate Stand', x: 372.0, z: -1032.0, cabX: 378.0, cabZ: -1026.0, cabYaw: Math.PI },
  { id: 'chinatown', name: 'Chinatown', sub: 'Spadina Ave & Dundas Gate Stand', x: -540.0, z: -1035.0, cabX: -545.0, cabZ: -1039.0, cabYaw: -Math.PI / 2 },
  { id: 'stLawrence', name: 'St. Lawrence Market', sub: 'Front St E & Market Curb Stand', x: 908.0, z: -548.0, cabX: 912.0, cabZ: -553.0, cabYaw: -2.1 },
  { id: 'libertyVillage', name: 'Liberty Village', sub: 'East Liberty St Carpet Lofts Stand', x: -1760.0, z: 152.0, cabX: -1754.0, cabZ: 158.0, cabYaw: -Math.PI / 2 }
];

function getTaxiPickups() {
  return (city && city.taxiStands && Array.isArray(city.taxiStands.stands) && city.taxiStands.stands.length > 0)
    ? city.taxiStands.stands
    : FALLBACK_TAXI_PICKUPS;
}

const TAXI_DESTINATIONS = [
  {
    id: 'cnTower',
    label: '01',
    name: 'Near CN Tower',
    sub: 'Bremner Blvd & John St Curb (SkyDome / Plaza)',
    dropX: -238.0, dropZ: 228.0,
    cabX: -232.0, cabZ: 236.0,
    arrivalYaw: 0.52
  },
  {
    id: 'cityHall',
    label: '02',
    name: 'City Hall / Nathan Phillips Sq.',
    sub: 'Queen St West Curb (Toronto Sign & Towers)',
    dropX: 75.0, dropZ: -770.0,
    cabX: 75.0, cabZ: -763.0,
    arrivalYaw: 0.0
  },
  {
    id: 'ontarioPlace',
    label: '03',
    name: 'Ontario Place',
    sub: 'Lake Shore Blvd W & Remembrance Dr Entrance',
    dropX: -1812.0, dropZ: 412.0,
    cabX: -1812.0, cabZ: 392.0,
    arrivalYaw: Math.PI
  },
  {
    id: 'ferryTerminal',
    label: '04',
    name: 'Jack Layton Ferry Terminal',
    sub: 'Queens Quay & Bay Terminal Forecourt',
    dropX: 708.0, dropZ: 255.0,
    cabX: 704.0, cabZ: 240.0,
    arrivalYaw: Math.PI
  },
  {
    id: 'airportFerry',
    label: '05',
    name: 'Billy Bishop Airport Ferry',
    sub: 'Bathurst Quay / Eireann Quay Slip',
    dropX: -1048.0, dropZ: 650.0,
    cabX: -1056.0, cabZ: 652.0,
    arrivalYaw: 2.85
  }
];

const taxiPanel = { open: false, highlight: 0, stand: null };
let taxiRoadGraphCache = null;

function buildTaxiRoadGraph() {
  if (taxiRoadGraphCache) return taxiRoadGraphCache;
  const roads = (city && Array.isArray(city.trafficRoads)) ? city.trafficRoads : [];
  const nodes = [];
  const segs = [];
  const mergeGrid = new Map();

  function addNode(x, z) {
    const gx = Math.round(x / 4), gz = Math.round(z / 4);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const arr = mergeGrid.get((gx + dx) + ',' + (gz + dz));
        if (!arr) continue;
        for (let k = 0; k < arr.length; k++) {
          const idx = arr[k];
          if (Math.hypot(nodes[idx].x - x, nodes[idx].z - z) < 5.0) return idx;
        }
      }
    }
    const id = nodes.length;
    nodes.push({ x, z, adj: [] });
    const key = gx + ',' + gz;
    if (!mergeGrid.has(key)) mergeGrid.set(key, []);
    mergeGrid.get(key).push(id);
    return id;
  }

  for (let ri = 0; ri < roads.length; ri++) {
    const r = roads[ri];
    if (!r || r.y > 1 || !r.pts || r.pts.length < 2) continue;
    for (let i = 0; i < r.pts.length - 1; i++) {
      const a = addNode(r.pts[i][0], r.pts[i][1]);
      const b = addNode(r.pts[i + 1][0], r.pts[i + 1][1]);
      if (a !== b) {
        const d = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].z - nodes[b].z);
        if (d > 0.1) {
          nodes[a].adj.push([b, d]);
          nodes[b].adj.push([a, d]);
          segs.push([a, b]);
        }
      }
    }
  }

  // Bucket segments on a coarse 24m grid so T-junction linking completes in < 15ms
  const segBuckets = new Map();
  for (let si = 0; si < segs.length; si++) {
    const [a, b] = segs[si];
    const minBx = Math.floor(Math.min(nodes[a].x, nodes[b].x) / 24);
    const maxBx = Math.floor(Math.max(nodes[a].x, nodes[b].x) / 24);
    const minBz = Math.floor(Math.min(nodes[a].z, nodes[b].z) / 24);
    const maxBz = Math.floor(Math.max(nodes[a].z, nodes[b].z) / 24);
    for (let bx = minBx; bx <= maxBx; bx++) {
      for (let bz = minBz; bz <= maxBz; bz++) {
        const bk = bx + ',' + bz;
        if (!segBuckets.has(bk)) segBuckets.set(bk, []);
        segBuckets.get(bk).push(si);
      }
    }
  }

  const baseCount = nodes.length;
  for (let i = 0; i < baseCount; i++) {
    const p = nodes[i];
    const pbx = Math.floor(p.x / 24), pbz = Math.floor(p.z / 24);
    const checked = new Set();
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const bucket = segBuckets.get((pbx + dx) + ',' + (pbz + dz));
        if (!bucket) continue;
        for (let bi = 0; bi < bucket.length; bi++) {
          const si = bucket[bi];
          if (checked.has(si)) continue;
          checked.add(si);
          const [a, b] = segs[si];
          if (a === i || b === i) continue;
          const ax = nodes[a].x, az = nodes[a].z;
          const vx = nodes[b].x - ax, vz = nodes[b].z - az;
          const l2 = vx * vx + vz * vz;
          if (l2 < 1) continue;
          const t = ((p.x - ax) * vx + (p.z - az) * vz) / l2;
          if (t > 0.01 && t < 0.99) {
            const px = ax + vx * t, pz = az + vz * t;
            const d = Math.hypot(p.x - px, p.z - pz);
            if (d < 8.0) {
              const da = Math.hypot(p.x - ax, p.z - az);
              const db = Math.hypot(p.x - nodes[b].x, p.z - nodes[b].z);
              p.adj.push([a, da]); nodes[a].adj.push([i, da]);
              p.adj.push([b, db]); nodes[b].adj.push([i, db]);
            }
          }
        }
      }
    }
  }

  taxiRoadGraphCache = { nodes };
  return taxiRoadGraphCache;
}

function findTaxiRoadPath(fromStand, dest) {
  const graph = buildTaxiRoadGraph();
  const nodes = graph.nodes;
  const startPt = { x: fromStand.cabX !== undefined ? fromStand.cabX : fromStand.x, z: fromStand.cabZ !== undefined ? fromStand.cabZ : fromStand.z };
  const endPt = { x: dest.cabX !== undefined ? dest.cabX : dest.dropX, z: dest.cabZ !== undefined ? dest.cabZ : dest.dropZ };

  if (nodes.length < 2) return [startPt, endPt];

  function nearestNodeIdx(px, pz) {
    let best = 0, bestD = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      const d = Math.hypot(nodes[i].x - px, nodes[i].z - pz);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }

  const s = nearestNodeIdx(startPt.x, startPt.z);
  const g = nearestNodeIdx(endPt.x, endPt.z);
  const gScore = new Float64Array(nodes.length).fill(Infinity);
  const prev = new Int32Array(nodes.length).fill(-1);
  const visited = new Uint8Array(nodes.length);
  gScore[s] = 0;
  const open = [s];
  const gx = nodes[g].x, gz = nodes[g].z;

  while (open.length > 0) {
    let bestIdx = 0;
    let bestF = gScore[open[0]] + Math.hypot(nodes[open[0]].x - gx, nodes[open[0]].z - gz);
    for (let i = 1; i < open.length; i++) {
      const f = gScore[open[i]] + Math.hypot(nodes[open[i]].x - gx, nodes[open[i]].z - gz);
      if (f < bestF) { bestF = f; bestIdx = i; }
    }
    const u = open.splice(bestIdx, 1)[0];
    if (u === g) break;
    if (visited[u]) continue;
    visited[u] = 1;
    const adj = nodes[u].adj;
    for (let i = 0; i < adj.length; i++) {
      const v = adj[i][0], w = adj[i][1];
      const nd = gScore[u] + w;
      if (nd < gScore[v]) {
        gScore[v] = nd;
        prev[v] = u;
        open.push(v);
      }
    }
  }

  const pts = [startPt];
  if (s === g || prev[g] >= 0) {
    const rev = [];
    for (let cur = g; cur >= 0; cur = prev[cur]) {
      rev.push({ x: nodes[cur].x, z: nodes[cur].z });
    }
    for (let i = rev.length - 1; i >= 0; i--) {
      const p = rev[i];
      const last = pts[pts.length - 1];
      if (Math.hypot(p.x - last.x, p.z - last.z) > 2.0) pts.push(p);
    }
  }
  const tail = pts[pts.length - 1];
  if (Math.hypot(endPt.x - tail.x, endPt.z - tail.z) > 1.5) pts.push(endPt);

  // Corner-fillet smoothing so intersection turns sweep gently instead of snapping camera headings
  const smoothed = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
    const dIn = Math.hypot(p1.x - p0.x, p1.z - p0.z);
    const dOut = Math.hypot(p2.x - p1.x, p2.z - p1.z);
    const cutIn = Math.min(10.0, dIn * 0.35);
    const cutOut = Math.min(10.0, dOut * 0.35);
    if (dIn > 4 && dOut > 4) {
      const ax = p1.x - ((p1.x - p0.x) / dIn) * cutIn;
      const az = p1.z - ((p1.z - p0.z) / dIn) * cutIn;
      const bx = p1.x + ((p2.x - p1.x) / dOut) * cutOut;
      const bz = p1.z + ((p2.z - p1.z) / dOut) * cutOut;
      const mx = 0.25 * ax + 0.5 * p1.x + 0.25 * bx;
      const mz = 0.25 * az + 0.5 * p1.z + 0.25 * bz;
      smoothed.push({ x: ax, z: az }, { x: mx, z: mz }, { x: bx, z: bz });
    } else {
      smoothed.push(p1);
    }
  }
  smoothed.push(pts[pts.length - 1]);
  return smoothed;
}

const taxiController = {
  isMoving: false,
  fromStand: null,
  toDest: null,
  routePts: [],
  cumDist: [0],
  totalDist: 0,
  progress: 0,
  duration: 7.0,
  heading: 0,
  lastHeading: 0,
  cabMesh: null,
  hiddenStandCab: null
};

function evalTaxiRoute(u) {
  const pts = taxiController.routePts;
  const cum = taxiController.cumDist;
  const total = taxiController.totalDist;
  if (!pts || pts.length < 2 || total <= 0.01) {
    const p = (pts && pts[0]) || { x: player.pos.x, z: player.pos.z };
    return { x: p.x, z: p.z, heading: taxiController.heading };
  }
  const targetD = Math.max(0, Math.min(total, u * total));
  let lo = 0, hi = pts.length - 2;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (cum[mid] <= targetD) lo = mid;
    else hi = mid - 1;
  }
  const a = pts[lo], b = pts[lo + 1];
  const segLen = Math.max(0.001, cum[lo + 1] - cum[lo]);
  const f = (targetD - cum[lo]) / segLen;
  const x = a.x + (b.x - a.x) * f;
  const z = a.z + (b.z - a.z) * f;
  const heading = Math.atan2(b.x - a.x, b.z - a.z);
  return { x, z, heading };
}

function findNearbyTaxiStand(maxDist = 11.5) {
  if (!player || !player.pos || state.onIsland || state.onFerry || state.onPlane || state.onStreetcar || state.onSubway || state.onTaxi || state.inElevator) {
    return null;
  }
  const feet = player.pos.y - EYE_HEIGHT;
  if (feet < -2.0 || feet > 15.0) return null;
  const stands = getTaxiPickups();
  let best = null, bestD = maxDist;
  for (let i = 0; i < stands.length; i++) {
    const st = stands[i];
    const dStand = Math.hypot(player.pos.x - st.x, player.pos.z - st.z);
    const dCab = (st.cabX !== undefined) ? Math.hypot(player.pos.x - st.cabX, player.pos.z - st.cabZ) : dStand;
    const d = Math.min(dStand, dCab);
    if (d < bestD) { bestD = d; best = st; }
  }
  return best;
}

function buildTaxiPanel() {
  const listEl = document.getElementById('taxi-dest-list');
  if (!listEl) return;
  const titleEl = document.getElementById('taxi-panel-title');
  if (titleEl && taxiPanel.stand) {
    titleEl.innerText = `🚕 BECK TAXI • ${taxiPanel.stand.name.toUpperCase()}`;
  }
  listEl.innerHTML = '';
  TAXI_DESTINATIONS.forEach((d, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'elev-floor-btn' + (i === taxiPanel.highlight ? ' is-highlight' : '');
    btn.innerHTML =
      `<span class="elev-floor-key">${i + 1}</span>` +
      `<span class="elev-floor-text">` +
      `<span class="elev-floor-label">${d.label} • DROP-OFF HUB</span>` +
      `<span class="elev-floor-name">${d.name}</span>` +
      `<span class="elev-floor-sub">${d.sub}</span>` +
      `</span>`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectTaxiDest(i);
    });
    listEl.appendChild(btn);
  });
}

function openTaxiPanel(stand) {
  const near = stand || findNearbyTaxiStand();
  if (!near || state.onTaxi || state.onFerry || state.inElevator || state.onPlane || state.onStreetcar || state.onSubway) return false;
  taxiPanel.stand = near;
  taxiPanel.highlight = Math.max(0, Math.min(TAXI_DESTINATIONS.length - 1, taxiPanel.highlight));
  taxiPanel.open = true;
  buildTaxiPanel();
  const el = document.getElementById('taxi-panel');
  if (el) el.classList.remove('hidden');
  if (audio && audio.playElevatorDing) audio.playElevatorDing();
  if (document.pointerLockElement && document.exitPointerLock) {
    document.exitPointerLock();
  }
  return true;
}

function closeTaxiPanel() {
  if (!taxiPanel.open) return;
  taxiPanel.open = false;
  const el = document.getElementById('taxi-panel');
  if (el) el.classList.add('hidden');
  if (state.inGame && !state.freeMouseMode && !state.isPaused && !state.isDead && !state.onTaxi && !state.onFerry && !state.inElevator && container && container.requestPointerLock && !document.pointerLockElement) {
    requestSafePointerLock(container);
  }
}

function moveTaxiHighlight(delta) {
  const n = TAXI_DESTINATIONS.length;
  taxiPanel.highlight = (taxiPanel.highlight + delta + n) % n;
  buildTaxiPanel();
}

function selectTaxiDest(idx) {
  if (idx < 0 || idx >= TAXI_DESTINATIONS.length) return false;
  const origin = taxiPanel.stand || findNearbyTaxiStand();
  closeTaxiPanel();
  if (!origin) return false;
  return startTaxiRide(origin, TAXI_DESTINATIONS[idx]);
}

function startTaxiRide(fromStandOrId, destOrId) {
  if (state.onTaxi || state.onFerry || state.inElevator || state.onPlane || state.onStreetcar || state.onSubway) return false;
  const pickups = getTaxiPickups();
  const fromStand = typeof fromStandOrId === 'string'
    ? pickups.find(s => s.id === fromStandOrId)
    : (fromStandOrId || findNearbyTaxiStand());
  const dest = typeof destOrId === 'string'
    ? TAXI_DESTINATIONS.find(d => d.id === destOrId)
    : destOrId;
  if (!fromStand || !dest) return false;

  const routePts = findTaxiRoadPath(fromStand, dest);
  const cum = [0];
  let total = 0;
  for (let i = 1; i < routePts.length; i++) {
    total += Math.hypot(routePts[i].x - routePts[i - 1].x, routePts[i].z - routePts[i - 1].z);
    cum.push(total);
  }

  taxiController.fromStand = fromStand;
  taxiController.toDest = dest;
  taxiController.routePts = routePts;
  taxiController.cumDist = cum;
  taxiController.totalDist = total;
  taxiController.progress = 0;
  taxiController.duration = Math.max(5.0, Math.min(12.0, 3.6 + total * 0.0024));
  taxiController.isMoving = true;
  state.onTaxi = true;
  state.onIsland = false;
  state.isUnderground = false;

  if (fromStand.cabMesh) {
    fromStand.cabMesh.visible = false;
    taxiController.hiddenStandCab = fromStand.cabMesh;
  } else {
    taxiController.hiddenStandCab = null;
  }

  if (!taxiController.cabMesh && city && city.taxiStands && city.taxiStands.createCabMesh) {
    taxiController.cabMesh = city.taxiStands.createCabMesh(true);
    scene.add(taxiController.cabMesh);
  }

  const startSample = evalTaxiRoute(0);
  const nextSample = evalTaxiRoute(Math.min(1, 0.02));
  const initHeading = Math.hypot(nextSample.x - startSample.x, nextSample.z - startSample.z) > 0.01
    ? Math.atan2(nextSample.x - startSample.x, nextSample.z - startSample.z)
    : startSample.heading;

  taxiController.heading = initHeading;
  taxiController.lastHeading = initHeading;
  const gY = (city && city.floorAt) ? city.floorAt(startSample.x, startSample.z, 0) : 0;

  if (taxiController.cabMesh) {
    taxiController.cabMesh.visible = true;
    taxiController.cabMesh.position.set(startSample.x, gY, startSample.z);
    taxiController.cabMesh.rotation.y = initHeading;
  }

  player.pos.set(
    startSample.x + Math.sin(initHeading) * 0.12,
    gY + 1.44,
    startSample.z + Math.cos(initHeading) * 0.12
  );
  player.yaw = initHeading + Math.PI;
  player.pitch = -0.04;
  player.velocity.set(0, 0, 0);
  camera.rotation.order = 'YXZ';
  camera.rotation.y = player.yaw;
  camera.rotation.x = player.pitch;

  if (traffic && traffic.ringGong) traffic.ringGong();
  else if (audio && audio.playPickup) audio.playPickup();
  if (typeof showAnnouncement === 'function') {
    showAnnouncement(`🚕 BECK TAXI: En route to ${dest.name}...`, 2800);
  }
  return true;
}

function arriveTaxi() {
  const dest = taxiController.toDest;
  taxiController.isMoving = false;
  state.onTaxi = false;
  if (taxiController.hiddenStandCab) {
    taxiController.hiddenStandCab.visible = true;
    taxiController.hiddenStandCab = null;
  }
  if (taxiController.cabMesh) {
    taxiController.cabMesh.visible = false;
  }
  if (dest) {
    const fl = (city && city.floorAt) ? city.floorAt(dest.dropX, dest.dropZ, 0) : 0;
    player.pos.set(dest.dropX, fl + EYE_HEIGHT, dest.dropZ);
    player.yaw = dest.arrivalYaw !== undefined ? dest.arrivalYaw : 0;
    player.pitch = -0.02;
    player.velocity.set(0, 0, 0);
    player.isGrounded = true;
    camera.rotation.order = 'YXZ';
    camera.rotation.y = player.yaw;
    camera.rotation.x = player.pitch;
    if (audio && audio.playElevatorDing) audio.playElevatorDing();
    if (typeof showAnnouncement === 'function') {
      showAnnouncement(`🚕 ARRIVED AT ${dest.name.toUpperCase()} • Fixed Drop-Off Hub`, 3000);
    }
  }
  taxiController.toDest = null;
  taxiController.fromStand = null;
}

function updateTaxi(dt) {
  if (!taxiController.isMoving || !state.onTaxi) return;
  taxiController.progress += dt / Math.max(0.5, taxiController.duration);
  const prog = Math.max(0, Math.min(1, taxiController.progress));
  const ease = prog * prog * (3 - 2 * prog);
  const sample = evalTaxiRoute(ease);

  // Smooth tangent heading from finite lookahead along route
  const ahead = evalTaxiRoute(Math.min(1, ease + 0.015));
  const behind = evalTaxiRoute(Math.max(0, ease - 0.015));
  const dx = ahead.x - behind.x, dz = ahead.z - behind.z;
  const heading = (Math.hypot(dx, dz) > 0.01) ? Math.atan2(dx, dz) : sample.heading;

  let dHeading = heading - taxiController.lastHeading;
  while (dHeading > Math.PI) dHeading -= Math.PI * 2;
  while (dHeading < -Math.PI) dHeading += Math.PI * 2;
  player.yaw += dHeading;
  taxiController.lastHeading = heading;
  taxiController.heading = heading;

  const gY = (city && city.floorAt) ? city.floorAt(sample.x, sample.z, 0) : 0;
  if (taxiController.cabMesh) {
    taxiController.cabMesh.position.set(sample.x, gY, sample.z);
    taxiController.cabMesh.rotation.y = heading;
  }

  player.pos.set(
    sample.x + Math.sin(heading) * 0.12,
    gY + 1.44,
    sample.z + Math.cos(heading) * 0.12
  );
  player.velocity.set(0, 0, 0);

  if (taxiController.progress >= 1.0) {
    arriveTaxi();
  }
}

window.TAXI_PICKUPS = getTaxiPickups;
window.TAXI_DESTINATIONS = TAXI_DESTINATIONS;
window.findNearbyTaxiStand = findNearbyTaxiStand;
window.openTaxiPanel = openTaxiPanel;
window.closeTaxiPanel = closeTaxiPanel;
window.selectTaxiDest = selectTaxiDest;
window.startTaxiRide = startTaxiRide;
window.updateTaxi = updateTaxi;
window.arriveTaxi = arriveTaxi;
window.taxiController = taxiController;
window.taxiPanel = taxiPanel;

const ferryController = {
  isMoving: false,
  dir: 'to_island',
  fromDock: 'mainland',
  toDock: 'centre',
  isAirportFerry: false,
  waypoints: [],
  progress: 0,
  duration: 8.5
};

const FERRY_WATER_Y = -0.65;

// Default Mainland <-> Centre Island route
const FERRY_WAYPOINTS = [
  { x: 726, z: 330 },
  { x: 550, z: 530 },
  { x: 360, z: 740 },
  { x: 170, z: 950 },
  { x: 0, z: 1146 }
];

function getFerryRouteWaypoints(fromId, toId) {
  if (fromId === 'airport_mainland' && toId === 'airport_island') {
    return [
      { x: -1060, z: 720 },
      { x: -1060, z: 760 },
      { x: -1060, z: 802 },
      { x: -1060, z: 842 }
    ];
  }
  if (fromId === 'airport_island' && toId === 'airport_mainland') {
    return [
      { x: -1060, z: 842 },
      { x: -1060, z: 802 },
      { x: -1060, z: 760 },
      { x: -1060, z: 720 }
    ];
  }
  const routesFromMainland = {
    centre: [
      { x: 726, z: 330 },
      { x: 726, z: 450 },  // Back straight south out of Jack Layton slip
      { x: 690, z: 590 },  // Reach open harbour fairway south of all quays
      { x: 460, z: 740 },
      { x: 230, z: 940 },
      { x: 0, z: 1080 },
      { x: 0, z: 1146 }
    ],
    hanlans: [
      { x: 726, z: 330 },
      { x: 726, z: 450 },  // Back straight south out of Jack Layton slip into open water
      { x: 600, z: 585 },  // Open harbour fairway well clear of Harbour Square & mainland piers (z >= 580)
      { x: 160, z: 690 },  // Deep mid-harbour transit sailing west across Inner Harbour
      { x: -240, z: 810 },
      { x: -560, z: 940 },
      { x: -720, z: 1036 }
    ],
    wards: [
      { x: 726, z: 330 },
      { x: 726, z: 450 },  // Back straight south out of Jack Layton slip
      { x: 760, z: 580 },  // Open harbour fairway
      { x: 920, z: 730 },
      { x: 1050, z: 910 },
      { x: 1140, z: 1060 },
      { x: 1140, z: 1126 }
    ]
  };
  if (fromId === 'mainland' && routesFromMainland[toId]) {
    return routesFromMainland[toId];
  }
  if (toId === 'mainland' && routesFromMainland[fromId]) {
    return routesFromMainland[fromId].slice().reverse();
  }
  // Inter-island harbour ferry hop along the open Inner Harbour north of the island piers
  const fromDock = FERRY_DOCKS.find(d => d.id === fromId) || FERRY_DOCKS[0];
  const toDock = FERRY_DOCKS.find(d => d.id === toId) || FERRY_DOCKS[1];
  const midX = (fromDock.slipX + toDock.slipX) / 2;
  return [
    { x: fromDock.slipX, z: fromDock.slipZ },
    { x: fromDock.slipX * 0.72 + midX * 0.28, z: 990 },
    { x: midX, z: 955 },
    { x: toDock.slipX * 0.72 + midX * 0.28, z: 990 },
    { x: toDock.slipX, z: toDock.slipZ }
  ];
}
const getFerryRoute = getFerryRouteWaypoints;
if (typeof window !== 'undefined') window.getFerryRoute = getFerryRouteWaypoints;

function evalFerrySpline(prog, dir) {
  const p = Math.max(0, Math.min(1, prog));
  let waypoints = ferryController.waypoints && ferryController.waypoints.length >= 2
    ? ferryController.waypoints
    : (dir === 'to_mainland' ? FERRY_WAYPOINTS.slice().reverse() : FERRY_WAYPOINTS);

  const first = waypoints[0];
  const second = waypoints[1];
  const last = waypoints[waypoints.length - 1];
  const prevLast = waypoints[waypoints.length - 2];
  const p_minus_1 = { x: first.x - (second.x - first.x), z: first.z - (second.z - first.z) };
  const p_plus_1 = { x: last.x + (last.x - prevLast.x), z: last.z + (last.z - prevLast.z) };
  const pts = [p_minus_1, ...waypoints, p_plus_1];

  const numSegs = waypoints.length - 1;
  const seg_t = p * numSegs;
  const seg = Math.min(numSegs - 1, Math.floor(seg_t));
  const t = seg_t - seg;

  const p0 = pts[seg];
  const p1 = pts[seg + 1];
  const p2 = pts[seg + 2];
  const p3 = pts[seg + 3];

  const t2 = t * t;
  const t3 = t2 * t;

  const x = 0.5 * ((2 * p1.x) +
    (-p0.x + p2.x) * t +
    (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
    (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
  const z = 0.5 * ((2 * p1.z) +
    (-p0.z + p2.z) * t +
    (2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * t2 +
    (-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * t3);

  return { x, z };
}

function startFerryRide(dir, explicitFromId) {
  if (ferryController.isMoving || !city || !city.islandFerry) return;
  closeFerryPanel();

  let fromId = explicitFromId || FERRY_DOCKS[currentFerryDockIndex()].id;
  let toId = 'centre';
  let isAirport = false;

  if (dir === 'airport_to_island') {
    fromId = 'airport_mainland';
    toId = 'airport_island';
    isAirport = true;
  } else if (dir === 'airport_to_mainland') {
    fromId = 'airport_island';
    toId = 'airport_mainland';
    isAirport = true;
  } else if (dir === 'to_mainland') {
    if (fromId === 'mainland') fromId = 'centre';
    toId = 'mainland';
  } else if (dir === 'to_hanlans') {
    toId = 'hanlans';
  } else if (dir === 'to_wards') {
    toId = 'wards';
  } else {
    // 'to_island' or 'to_centre'
    if (!explicitFromId) fromId = 'mainland';
    toId = 'centre';
  }

  ferryController.dir = dir;
  ferryController.fromDock = fromId;
  ferryController.toDock = toId;
  ferryController.isAirportFerry = isAirport;
  ferryController.waypoints = getFerryRouteWaypoints(fromId, toId);
  ferryController.isMoving = true;
  ferryController.progress = 0;
  ferryController.duration = isAirport ? 4.5 : 8.5;
  state.onFerry = true;
  syncSceneFog();
  ensureIslandCitizensPopulated();
  audio.playFerryHorn();

  // Face forward over the bow at initial boarding, while allowing full 360° free look during the voyage!
  const curPos = evalFerrySpline(0, dir);
  const nxtPos = evalFerrySpline(0.02, dir);
  const initialHeading = Math.atan2(nxtPos.x - curPos.x, nxtPos.z - curPos.z);
  ferryController.lastHeading = initialHeading;
  ferryController.heading = initialHeading;
  // Camera forward vector at yaw is (-sin(yaw), 0, -cos(yaw)), so yaw = heading + Math.PI faces forward along (dx, dz)!
  const forwardYaw = initialHeading + Math.PI;
  player.yaw = forwardYaw;
  player.pitch = -0.04;
  camera.rotation.order = 'YXZ';
  camera.rotation.y = forwardYaw;
  camera.rotation.x = player.pitch;

  const ferry = isAirport ? city.islandFerry.airportFerryMesh : city.islandFerry.ferryMesh;
  if (ferry) {
    ferry.isPlayerFerry = true;
  }
  player.velocity.set(0, 0, 0);
}

function updateFerry(dt) {
  if (!ferryController.isMoving || !city || !city.islandFerry) return;
  const ferry = ferryController.isAirportFerry
    ? (city.islandFerry.airportFerryMesh || city.islandFerry.ferryMesh)
    : city.islandFerry.ferryMesh;
  if (!ferry) return;

  ferryController.progress += dt / ferryController.duration;
  const prog = Math.max(0, Math.min(1, ferryController.progress));
  // Smooth cubic Hermite curve easing
  const easeProg = prog * prog * (3 - 2 * prog);

  const curPos = evalFerrySpline(easeProg, ferryController.dir);
  const nextPos = evalFerrySpline(Math.min(1, easeProg + 0.015), ferryController.dir);
  const prevPos = evalFerrySpline(Math.max(0, easeProg - 0.015), ferryController.dir);
  const heading = Math.atan2(nextPos.x - prevPos.x, nextPos.z - prevPos.z);

  if (ferryController.lastHeading !== undefined) {
    let dHeading = heading - ferryController.lastHeading;
    while (dHeading > Math.PI) dHeading -= Math.PI * 2;
    while (dHeading < -Math.PI) dHeading += Math.PI * 2;
    player.yaw += dHeading;
  }
  ferryController.lastHeading = heading;
  ferryController.heading = heading;

  const fx = curPos.x;
  const fz = curPos.z;

  const waterY = (city && city.waterY !== undefined) ? city.waterY : FERRY_WATER_Y;
  const bob = Math.sin(prog * Math.PI * 6) * 0.12;
  ferry.position.set(fx, waterY + bob, fz);
  ferry.rotation.y = heading;

  // Keep player on the forward upper sun deck overlooking the bow as the vessel glides into the destination slip!
  const fwdDist = ferryController.isAirportFerry ? 4.5 : 11.0;
  const deckH = ferryController.isAirportFerry ? 2.1 : 6.75;
  const fwdX = fx + Math.sin(heading) * fwdDist;
  const fwdZ = fz + Math.cos(heading) * fwdDist;
  player.pos.set(fwdX, waterY + deckH + EYE_HEIGHT + bob, fwdZ);
  player.velocity.set(0, 0, 0);
  syncSceneFog();

  if (ferryController.progress >= 1.0) {
    arriveFerry(ferryController.dir);
  }
}

function arriveFerry(dir) {
  ferryController.isMoving = false;
  state.onFerry = false;
  audio.playFerryArrival();

  const waterY = (city && city.waterY !== undefined) ? city.waterY : FERRY_WATER_Y;

  if (ferryController.isAirportFerry) {
    const aFerry = city.islandFerry.airportFerryMesh;
    if (ferryController.toDock === 'airport_island') {
      state.onIsland = true;
      syncSceneFog();
      const islFloor = (city && city.floorAt) ? city.floorAt(-1060, 870) : 0.55;
      player.pos.set(-1060, islFloor + EYE_HEIGHT, 870);
      player.yaw = Math.PI; // facing south (+Z) toward Billy Bishop Terminal & Porter Q400s
      player.velocity.set(0, 0, 0);
      player.isGrounded = true;
      camera.rotation.order = 'YXZ';
      camera.rotation.y = Math.PI;
      if (aFerry) {
        aFerry.position.set(-1060, waterY, 842);
        aFerry.rotation.y = 0;
      }
      ensureIslandCitizensPopulated();
    } else {
      state.onIsland = false;
      syncSceneFog();
      const mainFloor = (city && city.floorAt) ? city.floorAt(-1060, 702) : 0.55;
      player.pos.set(-1060, mainFloor + EYE_HEIGHT, 702);
      player.yaw = 0; // facing north (-Z) toward Bathurst Quay & downtown
      player.velocity.set(0, 0, 0);
      player.isGrounded = true;
      camera.rotation.order = 'YXZ';
      camera.rotation.y = 0;
      if (aFerry) {
        aFerry.position.set(-1060, waterY, 720);
        aFerry.rotation.y = Math.PI;
      }
    }
    return;
  }

  const ferry = city.islandFerry.ferryMesh;
  const destDock = FERRY_DOCKS.find(d => d.id === ferryController.toDock) || (dir === 'to_mainland' ? FERRY_DOCKS[0] : FERRY_DOCKS[1]);

  if (destDock.onIsland) {
    state.onIsland = true;
    syncSceneFog();
    const islandFloor = (city && city.floorAt) ? city.floorAt(destDock.boardX, destDock.boardZ) : 0.55;
    player.pos.set(destDock.boardX, islandFloor + EYE_HEIGHT, destDock.boardZ);
    player.yaw = destDock.yaw;
    player.velocity.set(0, 0, 0);
    player.isGrounded = true;
    camera.rotation.order = 'YXZ';
    camera.rotation.y = destDock.yaw;

    if (ferry) {
      ferry.position.set(destDock.slipX, waterY, destDock.slipZ);
      ferry.rotation.y = 0;
    }

    ensureIslandCitizensPopulated();
  } else {
    state.onIsland = false;
    syncSceneFog();
    const mainFloor = (city && city.floorAt) ? city.floorAt(712, 318) : 0.5;
    player.pos.set(712, mainFloor + EYE_HEIGHT, 318);
    player.yaw = 0; // facing north (-Z) towards Queens Quay & downtown
    player.velocity.set(0, 0, 0);
    player.isGrounded = true;
    camera.rotation.order = 'YXZ';
    camera.rotation.y = 0;

    if (ferry) {
      ferry.position.set(726, waterY, 330);
      ferry.rotation.y = 0.05;
    }
  }
}

// ============================================================================
// PORTER AIRLINES DASH 8-400 (Q400) SCENIC CITY FLIGHT & FREE-PILOT SYSTEM
// ============================================================================

const porterFlightController = {
  isFlying: false,
  freePilot: false,
  viewMode: 'window', // 'window' | 'cockpit' | 'chase'
  progress: 0,
  duration: 42.0,
  x: -1360,
  y: 2.45,
  z: 1030,
  heading: Math.PI / 2,
  lastHeading: Math.PI / 2,
  pitch: 0,
  roll: 0,
  speed: 68.0
};

const PORTER_FLIGHT_WAYPOINTS = [
  { x: -1360, y: 2.45, z: 1030 },  // 0: Runway 08 threshold at Billy Bishop Airport (CYTZ)
  { x: -940, y: 8.0, z: 1030 },  // 1: Takeoff roll & rotation at Eastern end of Runway 08
  { x: 180, y: 135, z: 880 },  // 2: Climb-out over Inner Harbour & Centre Island
  { x: 1480, y: 265, z: 420 },  // 3: Banking north over Port Lands Cherry St Bridges
  { x: 1420, y: 325, z: -520 },  // 4: Overflying Distillery Historic District & East Downtown
  { x: 420, y: 355, z: -2150 }, // 5: Midtown Bloor-Yonge Supertalls & Eaton Centre
  { x: -520, y: 355, z: -2250 }, // 6: ROM Crystal, Queen's Park Legislature & Casa Loma view
  { x: -1650, y: 310, z: -1150 }, // 7: West End turn toward High Park & Humber Bay
  { x: -2350, y: 225, z: 180 },  // 8: Overflying Humber Bay Arch Bridge & Exhibition Place
  { x: -2050, y: 125, z: 780 },  // 9: Descending past Ontario Place Cinesphere & BMO Field
  { x: -1680, y: 42, z: 1030 },  // 10: Short final over Western Gap channel
  { x: -1360, y: 2.45, z: 1030 }   // 11: Touchdown & rollout on Runway 08
];

function evalPorterFlightSpline(prog) {
  const pts = PORTER_FLIGHT_WAYPOINTS;
  const n = pts.length - 1;
  const p = Math.max(0, Math.min(1, prog));
  const segF = p * n;
  const seg = Math.min(n - 1, Math.floor(segF));
  const t = segF - seg;
  const p0 = pts[Math.max(0, seg - 1)];
  const p1 = pts[seg];
  const p2 = pts[seg + 1];
  const p3 = pts[Math.min(n, seg + 2)];
  const t2 = t * t, t3 = t2 * t;
  const catmull = (a, b, c, d) => 0.5 * (
    (2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3
  );
  return {
    x: catmull(p0.x, p1.x, p2.x, p3.x),
    y: Math.max(2.45, catmull(p0.y, p1.y, p2.y, p3.y)),
    z: catmull(p0.z, p1.z, p2.z, p3.z)
  };
}

function startPorterFlight(viewMode) {
  if (porterFlightController.isFlying || state.onFerry || state.inElevator || state.onTaxi) return;
  if (state.onStreetcar) disembarkStreetcar();

  porterFlightController.isFlying = true;
  porterFlightController.freePilot = false;
  porterFlightController.viewMode = viewMode || 'window';
  porterFlightController.progress = 0;
  porterFlightController.x = -1360;
  porterFlightController.y = 2.45;
  porterFlightController.z = 1030;
  porterFlightController.heading = Math.PI / 2;
  porterFlightController.lastHeading = Math.PI / 2;
  porterFlightController.pitch = 0;
  porterFlightController.roll = 0;
  state.onPlane = true;
  syncSceneFog(); // crisp 6km aerial visibility across Greater Toronto!
  ensureIslandCitizensPopulated();

  // Point camera out the left window (-X relative to plane, which is North toward the CN Tower & Downtown Skyline on takeoff!)
  player.yaw = porterFlightController.viewMode === 'window' ? (porterFlightController.heading - Math.PI / 2) : (porterFlightController.heading + Math.PI);
  player.pitch = -0.10;
  player.velocity.set(0, 0, 0);
  camera.rotation.order = 'YXZ';
  camera.rotation.y = player.yaw;
  camera.rotation.x = player.pitch;

  if (audio && audio.playFerryHorn) audio.playFerryHorn();
}

function cyclePorterFlightView() {
  if (!state.onPlane) return false;
  const modes = ['window', 'cockpit', 'chase'];
  const nextIdx = (modes.indexOf(porterFlightController.viewMode) + 1) % modes.length;
  porterFlightController.viewMode = modes[nextIdx];
  if (porterFlightController.viewMode === 'window') {
    player.yaw = porterFlightController.heading - Math.PI / 2;
    player.pitch = -0.06;
  } else {
    player.yaw = porterFlightController.heading + Math.PI;
    player.pitch = -0.08;
  }
  return true;
}

function togglePorterFreePilot() {
  if (!state.onPlane) return false;
  porterFlightController.freePilot = !porterFlightController.freePilot;
  if (porterFlightController.freePilot && porterFlightController.y < 80) {
    porterFlightController.y = 220;
  }
  return true;
}

const _flightEyeLocal = new THREE.Vector3();
function updatePorterFlight(dt) {
  if (!porterFlightController.isFlying || !state.onPlane) return;

  const planeMesh = (typeof islands !== 'undefined' && islands && islands.flightPlane) ? islands.flightPlane : null;

  if (porterFlightController.freePilot) {
    let turnInput = 0;
    if (keys['KeyA'] || keys['ArrowLeft']) turnInput += 1;
    if (keys['KeyD'] || keys['ArrowRight']) turnInput -= 1;
    let climbInput = 0;
    if (keys['KeyW'] || keys['ArrowUp']) climbInput += 1;
    if (keys['KeyS'] || keys['ArrowDown']) climbInput -= 1;

    const dHeading = turnInput * 0.65 * dt;
    porterFlightController.heading += dHeading;
    player.yaw += dHeading;
    porterFlightController.roll += (turnInput * 0.38 - porterFlightController.roll) * Math.min(1, dt * 5);
    porterFlightController.pitch += (climbInput * 0.22 - porterFlightController.pitch) * Math.min(1, dt * 5);

    const spd = 95.0;
    porterFlightController.x += Math.sin(porterFlightController.heading) * spd * dt;
    porterFlightController.z += Math.cos(porterFlightController.heading) * spd * dt;
    porterFlightController.y = Math.max(45, Math.min(520, porterFlightController.y + climbInput * 48 * dt));
  } else {
    porterFlightController.progress += dt / porterFlightController.duration;
    if (porterFlightController.progress >= 1.0) {
      landPorterFlight();
      return;
    }
    const p = porterFlightController.progress;
    const cur = evalPorterFlightSpline(p);
    const nxt = evalPorterFlightSpline(Math.min(1, p + 0.008));
    const prv = evalPorterFlightSpline(Math.max(0, p - 0.008));

    const dx = nxt.x - prv.x, dy = nxt.y - prv.y, dz = nxt.z - prv.z;
    const horizDist = Math.hypot(dx, dz) || 1;
    const heading = Math.atan2(dx, dz);

    let dHeading = heading - porterFlightController.lastHeading;
    while (dHeading > Math.PI) dHeading -= Math.PI * 2;
    while (dHeading < -Math.PI) dHeading += Math.PI * 2;
    player.yaw += dHeading;

    const turnRate = dHeading / Math.max(0.008, dt);
    const targetRoll = Math.max(-0.42, Math.min(0.42, turnRate * 0.45));
    porterFlightController.roll += (targetRoll - porterFlightController.roll) * Math.min(1, dt * 6);
    porterFlightController.pitch = Math.max(-0.25, Math.min(0.28, Math.atan2(dy, horizDist)));
    porterFlightController.heading = heading;
    porterFlightController.lastHeading = heading;
    porterFlightController.x = cur.x;
    porterFlightController.y = cur.y;
    porterFlightController.z = cur.z;
  }

  const fx = porterFlightController.x;
  const fy = porterFlightController.y;
  const fz = porterFlightController.z;
  const h = porterFlightController.heading;
  const sinH = Math.sin(h), cosH = Math.cos(h);
  // Right vector perpendicular to travel heading (sinH, cosH) is (-cosH, sinH); Left is (cosH, -sinH)
  const leftX = cosH, leftZ = -sinH;

  if (planeMesh) {
    planeMesh.position.set(fx, fy, fz);
    planeMesh.rotation.order = 'YXZ';
    // In buildPorterDash8Q400, local -Z is nose forward, so rotation.y = heading + Math.PI points nose along (sinH, cosH)
    planeMesh.rotation.y = h + Math.PI;
    planeMesh.rotation.x = porterFlightController.pitch;
    planeMesh.rotation.z = porterFlightController.roll;
  }

  // Exact 3D local eye position relative to the aircraft coordinate frame (zero alloc)
  const eyeLocal = _flightEyeLocal;
  if (porterFlightController.viewMode === 'cockpit') {
    // Flight deck captain's seat looking over the glareshield (y=0.22) and EFIS controls out the front/side windshields!
    eyeLocal.set(-0.48, 0.56, -13.10);
  } else if (porterFlightController.viewMode === 'chase') {
    // Smooth third-person aerial chase perspective
    eyeLocal.set(0, 5.8, 28.0);
  } else {
    // Cabin Seat 6A window seat (inside fuselage at x = -1.08, window eye level at y = 0.40, z = -2.80)
    eyeLocal.set(-1.08, 0.40, -2.80);
  }

  if (planeMesh && planeMesh.rotation) {
    if (typeof eyeLocal.applyEuler === 'function') {
      eyeLocal.applyEuler(planeMesh.rotation);
    } else {
      const ry = planeMesh.rotation.y || 0;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const rx = eyeLocal.x * cosY + eyeLocal.z * sinY;
      const rz = -eyeLocal.x * sinY + eyeLocal.z * cosY;
      eyeLocal.x = rx;
      eyeLocal.z = rz;
    }
  }
  player.pos.set(fx + eyeLocal.x, fy + eyeLocal.y, fz + eyeLocal.z);
  player.velocity.set(0, 0, 0);
  syncSceneFog();
}

function landPorterFlight() {
  porterFlightController.isFlying = false;
  porterFlightController.freePilot = false;
  state.onPlane = false;
  state.onIsland = true;
  syncSceneFog();
  ensureIslandCitizensPopulated();

  const planeMesh = (typeof islands !== 'undefined' && islands && islands.flightPlane) ? islands.flightPlane : null;
  if (planeMesh) {
    planeMesh.position.set(-1360, 2.45, 1030);
    planeMesh.rotation.set(0, -Math.PI / 2, 0);
  }

  // Disembark on Billy Bishop Terminal Apron facing the terminal & Q400 gate
  const floorY = (islands && islands.floorAt) ? islands.floorAt(-1060, 965) : 0.55;
  player.pos.set(-1060, floorY + EYE_HEIGHT, 965);
  player.yaw = 0;
  player.pitch = 0;
  player.velocity.set(0, 0, 0);
  player.isGrounded = true;
  camera.rotation.order = 'YXZ';
  camera.rotation.y = 0;
  camera.rotation.x = 0;
  camera.rotation.z = 0;
}

window.startPorterFlight = startPorterFlight;
window.updatePorterFlight = updatePorterFlight;
window.landPorterFlight = landPorterFlight;
window.cyclePorterFlightView = cyclePorterFlightView;
window.togglePorterFreePilot = togglePorterFreePilot;

// ============================================================================
// RIDEABLE TTC FLEXITY OUTLOOK STREETCARS (504 KING, 510 SPADINA, 509 HARBOURFRONT)
// ============================================================================

const streetcarController = {
  activeCar: null,
  lastHeading: 0,
  announceTimer: 0,
  localX: 0.0,
  localZ: 3.2,
  targetStop: null
};

const streetcarPanel = {
  open: false,
  highlight: 0,
  routeId: '509',
  originStop: null,
  atUnionLoop: false
};

function getStreetcarRoutes() {
  if (traffic && Array.isArray(traffic.scRoutes) && traffic.scRoutes.length) return traffic.scRoutes;
  if (city && Array.isArray(city.streetcarRoutes)) return city.streetcarRoutes;
  return [];
}

function isAtUnionStreetcarLoop() {
  const ub = (city && city.subway && city.subway.unionStreetcarLoop) || (city && city.streetcarNetwork && city.streetcarNetwork.unionLoop);
  if (!ub || player.pos.y >= -6.0) return false;
  return Math.hypot(player.pos.x - ub.x, player.pos.z - ub.z) < 12.5;
}

function findNearbyStreetcarStop(maxDist) {
  const routes = getStreetcarRoutes();
  const lim = maxDist || 16.0;
  if (isAtUnionStreetcarLoop()) {
    const r509 = routes.find(r => r.id === '509') || routes[0];
    const uStop = r509 && r509.namedStops ? r509.namedStops.find(s => s.isUnionLoop) : null;
    if (uStop) return { route: r509, stop: uStop, atUnionLoop: true, dist: 0 };
  }
  if (player.pos.y < -6.0) return null;
  let best = null, bestD = lim;
  for (let ri = 0; ri < routes.length; ri++) {
    const rt = routes[ri];
    const list = rt.namedStops || [];
    for (let si = 0; si < list.length; si++) {
      const st = list[si];
      const d = Math.hypot(player.pos.x - st.x, player.pos.z - st.z);
      if (d < bestD) {
        bestD = d;
        best = { route: rt, stop: st, atUnionLoop: false, dist: d };
      }
    }
  }
  return best;
}

function getActiveStreetcarRouteObj() {
  const routes = getStreetcarRoutes();
  if (!routes.length) return null;
  return routes.find(r => r.id === streetcarPanel.routeId) || routes[0];
}

function getCurrentStopOnRoute(rt) {
  if (!rt || !rt.namedStops || !rt.namedStops.length) return -1;
  if (isAtUnionStreetcarLoop()) {
    return rt.namedStops.findIndex(s => s.isUnionLoop);
  }
  const refX = (state.onStreetcar && streetcarController.activeCar) ? streetcarController.activeCar.vx : player.pos.x;
  const refZ = (state.onStreetcar && streetcarController.activeCar) ? streetcarController.activeCar.vz : player.pos.z;
  let bestIdx = -1, bestD = 38.0;
  rt.namedStops.forEach((s, i) => {
    const d = Math.hypot(refX - s.x, refZ - s.z);
    if (d < bestD) { bestD = d; bestIdx = i; }
  });
  return bestIdx;
}

function buildStreetcarPanel() {
  const listEl = document.getElementById('streetcar-stop-list');
  const tabsEl = document.getElementById('streetcar-route-tabs');
  const titleEl = document.getElementById('streetcar-panel-title');
  const routes = getStreetcarRoutes();
  if (!routes.length) return;
  let rt = getActiveStreetcarRouteObj();
  if (!rt) rt = routes[0];
  streetcarPanel.routeId = rt.id;

  if (titleEl) {
    titleEl.innerText = streetcarPanel.atUnionLoop
      ? '🚊 UNION UNDERGROUND STREETCAR LOOP'
      : `🚊 ${(rt.name || rt.id).toUpperCase()} • PICK STOP`;
  }

  if (tabsEl) {
    tabsEl.innerHTML = '';
    const available = (streetcarPanel.atUnionLoop && !state.onStreetcar)
      ? routes.filter(r => r.id === '509' || r.id === '510')
      : routes;
    if (!available.some(r => r.id === rt.id) && available.length) {
      rt = available[0];
      streetcarPanel.routeId = rt.id;
    }
    available.forEach(r => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'sc-route-tab' + (r.id === rt.id ? ' is-active' : '');
      tab.innerText = r.name || r.id;
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        streetcarPanel.routeId = r.id;
        streetcarPanel.highlight = 0;
        buildStreetcarPanel();
      });
      tabsEl.appendChild(tab);
    });
  }

  if (!listEl) return;
  listEl.innerHTML = '';
  const stops = rt.namedStops || [];
  const hereIdx = getCurrentStopOnRoute(rt);
  const refD = (state.onStreetcar && streetcarController.activeCar && streetcarController.activeCar.route === rt)
    ? streetcarController.activeCar.d
    : (hereIdx >= 0 ? stops[hereIdx].d : (rt.len ? rt.len * 0.5 : 0));

  stops.forEach((st, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isHere = i === hereIdx && !state.onStreetcar;
    btn.className = 'elev-floor-btn' + (isHere ? ' is-here' : '') + (i === streetcarPanel.highlight ? ' is-highlight' : '');
    let dirTag = '';
    if (isHere) dirTag = 'HERE';
    else if (st.isUnionLoop) dirTag = '🚇 SUBWAY TRANSFER';
    else if (st.isCNE) dirTag = '🎡 CNE';
    else dirTag = st.d >= refD ? '▲ EAST / SOUTH' : '▼ WEST / NORTH';

    btn.innerHTML =
      `<span class="elev-floor-key">${i + 1}</span>` +
      `<span class="elev-floor-text">` +
      `<span class="elev-floor-label">${rt.id} LINE • ${dirTag}</span>` +
      `<span class="elev-floor-name">${st.name}</span>` +
      `<span class="elev-floor-sub">${st.sub || ''}</span>` +
      `</span>`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectStreetcarStop(i);
    });
    listEl.appendChild(btn);
  });
}

function openStreetcarPanel(opts) {
  if (state.onTaxi || state.onFerry || state.inElevator || state.onPlane || state.onSubway) return false;
  const routes = getStreetcarRoutes();
  if (!routes.length) return false;

  const atUnion = (opts && opts.atUnionLoop) || isAtUnionStreetcarLoop();
  const nearStopInfo = (!state.onStreetcar) ? findNearbyStreetcarStop(20.0) : null;
  const activeRoute = (state.onStreetcar && streetcarController.activeCar && streetcarController.activeCar.route)
    ? streetcarController.activeCar.route
    : (opts && opts.routeId && routes.find(r => r.id === opts.routeId))
    || (nearStopInfo && nearStopInfo.route)
    || (atUnion ? (routes.find(r => r.id === '509') || routes[0]) : routes[0]);

  streetcarPanel.routeId = activeRoute.id;
  streetcarPanel.atUnionLoop = !!atUnion;
  streetcarPanel.originStop = nearStopInfo ? nearStopInfo.stop : null;
  const hereIdx = getCurrentStopOnRoute(activeRoute);
  const stops = activeRoute.namedStops || [];
  let defaultHighlight = 0;
  if (atUnion) {
    const cneIdx = stops.findIndex(s => s.isCNE);
    defaultHighlight = cneIdx >= 0 ? cneIdx : 0;
  } else if (hereIdx === 0 && stops.length > 1) {
    defaultHighlight = stops.length - 1;
  } else if (hereIdx > 0) {
    defaultHighlight = 0;
  }
  streetcarPanel.highlight = Math.max(0, Math.min(Math.max(0, stops.length - 1), defaultHighlight));
  streetcarPanel.open = true;
  buildStreetcarPanel();

  const el = document.getElementById('streetcar-panel');
  if (el) el.classList.remove('hidden');
  if (audio && audio.playElevatorDing) audio.playElevatorDing();
  if (typeof document !== 'undefined' && document.pointerLockElement && document.exitPointerLock) {
    document.exitPointerLock();
  }
  return true;
}

function closeStreetcarPanel() {
  if (!streetcarPanel.open) return;
  streetcarPanel.open = false;
  const el = document.getElementById('streetcar-panel');
  if (el) el.classList.add('hidden');
  if (state.inGame && !state.freeMouseMode && !state.isPaused && !state.isDead && !state.onTaxi && !state.onFerry && !state.inElevator && container && container.requestPointerLock && typeof document !== 'undefined' && !document.pointerLockElement) {
    requestSafePointerLock(container);
  }
}

function cycleStreetcarRouteTab(delta) {
  const routes = getStreetcarRoutes();
  const available = (streetcarPanel.atUnionLoop && !state.onStreetcar)
    ? routes.filter(r => r.id === '509' || r.id === '510')
    : routes;
  if (!available.length) return;
  const idx = available.findIndex(r => r.id === streetcarPanel.routeId);
  const next = available[(idx + delta + available.length) % available.length];
  streetcarPanel.routeId = next.id;
  streetcarPanel.highlight = 0;
  buildStreetcarPanel();
}

function moveStreetcarHighlight(delta) {
  const rt = getActiveStreetcarRouteObj();
  const n = rt && rt.namedStops ? rt.namedStops.length : 0;
  if (!n) return;
  streetcarPanel.highlight = (streetcarPanel.highlight + delta + n) % n;
  buildStreetcarPanel();
}

function selectStreetcarStop(idxOrStopId, routeIdOverride) {
  const routes = getStreetcarRoutes();
  const rt = routeIdOverride
    ? (routes.find(r => r.id === routeIdOverride) || getActiveStreetcarRouteObj())
    : getActiveStreetcarRouteObj();
  if (!rt || !rt.namedStops || !rt.namedStops.length) return false;

  let stopIdx = -1;
  if (typeof idxOrStopId === 'number') {
    stopIdx = idxOrStopId;
  } else if (typeof idxOrStopId === 'string') {
    stopIdx = rt.namedStops.findIndex(s => s.id === idxOrStopId);
  }
  if (stopIdx < 0 || stopIdx >= rt.namedStops.length) return false;

  const targetStop = rt.namedStops[stopIdx];
  const wasAtUnionLoop = streetcarPanel.atUnionLoop || isAtUnionStreetcarLoop();
  const originStop = streetcarPanel.originStop;
  closeStreetcarPanel();

  let sc = (state.onStreetcar && streetcarController.activeCar) ? streetcarController.activeCar : null;
  let dispatchedNew = false;
  if (!sc || sc.route !== rt) {
    // Dispatch the nearest streetcar on the chosen route (moving a non-player car onto the boarding stop cleanly)
    const candidates = (traffic && Array.isArray(traffic.streetcars))
      ? traffic.streetcars.filter(c => c && c.route === rt)
      : [];
    if (!candidates.length) return false;

    let originD = null;
    if (originStop && originStop.routeId === rt.id) originD = originStop.d;
    else if (wasAtUnionLoop) {
      const uStop = rt.namedStops.find(s => s.isUnionLoop);
      if (uStop) originD = uStop.d;
    } else {
      const nearHere = findNearbyStreetcarStop(40.0);
      if (nearHere && nearHere.route === rt) originD = nearHere.stop.d;
      else {
        // Fallback: closest named stop to current player coords
        let bestS = rt.namedStops[0], bestDist = Infinity;
        rt.namedStops.forEach(s => {
          const d = Math.hypot(player.pos.x - s.x, player.pos.z - s.z);
          if (d < bestDist) { bestDist = d; bestS = s; }
        });
        originD = bestS.d;
      }
    }

    // If player clicked the exact stop they are already standing on
    if (originD !== null && Math.abs(targetStop.d - originD) < 8.0) {
      if (typeof showAnnouncement === 'function') {
        showAnnouncement(`📍 ALREADY AT ${targetStop.name.toUpperCase()}`, 2200);
      }
      return true;
    }

    candidates.sort((a, b) => Math.abs(a.d - originD) - Math.abs(b.d - originD));
    sc = candidates[0];
    if (state.onStreetcar && streetcarController.activeCar && streetcarController.activeCar !== sc) {
      // Detach cleanly from previous streetcar before transferring lines
      const prev = streetcarController.activeCar;
      prev.hasPlayer = false;
      prev.expressTargetD = null;
      if (prev.group) prev.group.visible = true;
      state.onStreetcar = false;
      streetcarController.activeCar = null;
    }
    sc.d = Math.max(rt.endLo, Math.min(rt.endHi, originD));
    dispatchedNew = true;
  }

  const prevDir = sc.dir;
  const wantDir = targetStop.d >= sc.d ? 1 : -1;
  if (traffic && traffic.setStreetcarDirection) traffic.setStreetcarDirection(sc, wantDir);
  else sc.dir = wantDir;
  if (dispatchedNew || prevDir !== sc.dir) {
    if (traffic && traffic.clearStreetcarZone) traffic.clearStreetcarZone(sc);
    else if (traffic && traffic.placeStreetcar) traffic.placeStreetcar(sc);
    sc.speed = 0;
  }
  sc.expressTargetD = Math.max(rt.endLo, Math.min(rt.endHi, targetStop.d));
  sc.servedD = -1e9;
  sc.mode = 'run';
  streetcarController.targetStop = targetStop;

  // Clear underground state cleanly upon boarding Queens Quay / Union Streetcar tunnel car
  state.isUnderground = false;
  syncSceneFog();

  if (!state.onStreetcar || streetcarController.activeCar !== sc) {
    boardStreetcar(sc);
  } else {
    if (traffic && traffic.placeStreetcar) traffic.placeStreetcar(sc);
    player.yaw = sc.vh + Math.PI;
    camera.rotation.y = player.yaw;
    streetcarController.lastHeading = sc.vh;
    if (city && city.streetcarInterior && city.streetcarInterior.updateRouteSign) {
      city.streetcarInterior.updateRouteSign(`${sc.sign} • NEXT: ${targetStop.name.toUpperCase()}`);
    }
  }
  if (typeof showAnnouncement === 'function') {
    showAnnouncement(`🚊 BOUND FOR ${targetStop.name.toUpperCase()} (${rt.name.toUpperCase()})`, 3200);
  }
  return true;
}

function reverseActiveStreetcar() {
  if (!state.onStreetcar || !streetcarController.activeCar) return false;
  const sc = streetcarController.activeCar;
  sc.expressTargetD = null;
  streetcarController.targetStop = null;
  const newDir = -sc.dir;
  if (traffic && traffic.setStreetcarDirection) traffic.setStreetcarDirection(sc, newDir);
  else sc.dir = newDir;
  if (traffic && traffic.placeStreetcar) traffic.placeStreetcar(sc);
  sc.servedD = -1e9;
  sc.mode = 'run';
  if (city && city.streetcarInterior && city.streetcarInterior.updateRouteSign) {
    city.streetcarInterior.updateRouteSign(sc.sign || '504 KING');
  }
  player.yaw = sc.vh + Math.PI;
  camera.rotation.y = player.yaw;
  streetcarController.lastHeading = sc.vh;
  if (traffic && traffic.ringGong) traffic.ringGong();
  if (typeof showAnnouncement === 'function') {
    showAnnouncement(`🔄 REVERSED DIRECTION: ${sc.sign}`, 2600);
  }
  return true;
}

function findNearbyStreetcar(maxDist) {
  if (!traffic || !Array.isArray(traffic.streetcars)) return null;
  const lim = maxDist || 10.5;
  let best = null, bestD = lim;
  for (let i = 0; i < traffic.streetcars.length; i++) {
    const sc = traffic.streetcars[i];
    if (!sc || sc.mode === 'hidden') continue;
    const d = Math.hypot(player.pos.x - sc.vx, player.pos.z - sc.vz);
    if (d < bestD) {
      bestD = d;
      best = sc;
    }
  }
  return best;
}

function boardStreetcar(sc) {
  const car = sc || findNearbyStreetcar(14.0);
  if (!car || state.onFerry || state.inElevator || state.onPlane || state.onTaxi) return false;

  if (streetcarController.activeCar && streetcarController.activeCar.group) {
    streetcarController.activeCar.hasPlayer = false;
    streetcarController.activeCar.expressTargetD = null;
    streetcarController.activeCar.group.visible = true;
  }
  streetcarController.activeCar = car;
  streetcarController.lastHeading = car.vh;
  streetcarController.announceTimer = 4.5;
  // Start on the streetcar's local interior grid (center aisle at localX=0, localZ=3.2m facing forward)
  streetcarController.localX = 0.0;
  streetcarController.localZ = 3.2;
  car.hasPlayer = true;
  car.boardGrace = 2.0;
  car.mode = 'run';
  if (car.group) car.group.visible = false;
  if (city && city.streetcarInterior && city.streetcarInterior.group) {
    const headerSign = streetcarController.targetStop
      ? `${car.sign || '504 KING'} • TO: ${streetcarController.targetStop.name.toUpperCase()}`
      : (car.sign || '504 KING');
    city.streetcarInterior.updateRouteSign(headerSign);
    city.streetcarInterior.group.position.set(car.vx, 0.05, car.vz);
    city.streetcarInterior.group.rotation.y = car.vh;
    city.streetcarInterior.group.visible = true;
  }
  state.onStreetcar = true;
  state.isUnderground = false;
  syncSceneFog();

  if (traffic && traffic.ringGong) traffic.ringGong();
  // Face forward along the streetcar aisle (camera forward at yaw is (-sin(yaw), -cos(yaw)))
  player.yaw = car.vh + Math.PI;
  player.pitch = -0.02;
  player.velocity.set(0, 0, 0);
  camera.rotation.order = 'YXZ';
  camera.rotation.y = player.yaw;
  camera.rotation.x = player.pitch;
  updateStreetcarRide(0.0);
  return true;
}

function updateStreetcarRide(dt) {
  if (!state.onStreetcar || !streetcarController.activeCar) return;
  const sc = streetcarController.activeCar;
  if (sc.mode === 'hidden') {
    sc.mode = 'run';
  }
  // Auto-disembark cleanly when an express stop ride reaches its selected destination stop
  if (streetcarController.targetStop && sc.expressTargetD === null) {
    const arrivedStop = streetcarController.targetStop;
    streetcarController.targetStop = null;
    disembarkStreetcar(arrivedStop);
    return;
  }
  // Hide exterior solid box of the active car and show the full panoramic walkable interior cabin
  if (sc.group) sc.group.visible = false;
  if (city && city.streetcarInterior && city.streetcarInterior.group) {
    city.streetcarInterior.group.visible = true;
    city.streetcarInterior.group.position.set(sc.vx, 0.05, sc.vz);
    city.streetcarInterior.group.rotation.y = sc.vh;
  }

  let dHeading = sc.vh - streetcarController.lastHeading;
  while (dHeading > Math.PI) dHeading -= Math.PI * 2;
  while (dHeading < -Math.PI) dHeading += Math.PI * 2;
  player.yaw += dHeading;
  camera.rotation.y = player.yaw;
  streetcarController.lastHeading = sc.vh;

  // Walkable local interior coordinate grid (W/A/S/D moves player along the streetcar aisle & windows!)
  const scFwdX = Math.sin(sc.vh), scFwdZ = Math.cos(sc.vh);
  const scLeftX = Math.cos(sc.vh), scLeftZ = -Math.sin(sc.vh);
  const lookFwdX = -Math.sin(player.yaw), lookFwdZ = -Math.cos(player.yaw);
  const lookRightX = Math.cos(player.yaw), lookRightZ = -Math.sin(player.yaw);
  let moveX = 0, moveZ = 0;
  if (keys['KeyW'] || keys['ArrowUp']) { moveX += lookFwdX; moveZ += lookFwdZ; }
  if (keys['KeyS'] || keys['ArrowDown']) { moveX -= lookFwdX; moveZ -= lookFwdZ; }
  if (keys['KeyD']) { moveX += lookRightX; moveZ += lookRightZ; }
  if (keys['KeyA']) { moveX -= lookRightX; moveZ -= lookRightZ; }
  const moveLen = Math.hypot(moveX, moveZ);
  if (moveLen > 0.001 && dt > 0) {
    moveX /= moveLen;
    moveZ /= moveLen;
    const localVelZ = moveX * scFwdX + moveZ * scFwdZ;
    const localVelX = moveX * scLeftX + moveZ * scLeftZ;
    const walkSpd = 3.8;
    streetcarController.localX = Math.max(-0.52, Math.min(0.52, streetcarController.localX + localVelX * walkSpd * dt));
    streetcarController.localZ = Math.max(-12.0, Math.min(11.2, streetcarController.localZ + localVelZ * walkSpd * dt));
  }

  // Transform player's local interior coordinates (localX, localZ) onto the external world grid
  const wx = sc.vx + scLeftX * streetcarController.localX + scFwdX * streetcarController.localZ;
  const wz = sc.vz + scLeftZ * streetcarController.localX + scFwdZ * streetcarController.localZ;
  player.pos.set(wx, 0.05 + 0.38 + EYE_HEIGHT, wz);
  player.velocity.set(0, 0, 0);
}

function disembarkStreetcar(arrivedStop) {
  if (!state.onStreetcar) return false;
  const sc = streetcarController.activeCar;
  const targetStop = arrivedStop || streetcarController.targetStop;
  state.onStreetcar = false;
  streetcarController.activeCar = null;
  streetcarController.targetStop = null;
  if (city && city.streetcarInterior && city.streetcarInterior.group) {
    city.streetcarInterior.group.visible = false;
  }

  if (traffic && traffic.ringGong) traffic.ringGong();
  if (sc) {
    if (sc.group) sc.group.visible = true;
    sc.hasPlayer = false;
    sc.expressTargetD = null;
    sc.boardGrace = 3.0;
    sc.mode = 'dwell';
    sc.timer = 3.5;
    sc.speed = 0;

    // Arriving at Union Station Underground Loop transfers player seamlessly onto Union Underground Platform
    const ub = (city && city.subway && city.subway.unionStreetcarLoop) || (city && city.streetcarNetwork && city.streetcarNetwork.unionLoop);
    if (arrivedStop && arrivedStop.isUnionLoop && ub) {
      state.isUnderground = true;
      syncSceneFog();
      player.pos.set(ub.exitX, ub.y + EYE_HEIGHT, ub.exitZ);
      player.yaw = ub.exitYaw !== undefined ? ub.exitYaw : Math.PI;
      player.pitch = 0;
      camera.rotation.order = 'YXZ';
      camera.rotation.y = player.yaw;
      camera.rotation.x = 0;
      if (traffic && traffic.setStreetcarDirection && sc.route) {
        sc.d = Math.max(sc.route.endLo + 20, sc.route.endHi - 12);
        traffic.setStreetcarDirection(sc, -1);
        if (traffic.placeStreetcar) traffic.placeStreetcar(sc);
      }
      player.velocity.set(0, 0, 0);
      player.isGrounded = true;
      if (typeof showAnnouncement === 'function') {
        showAnnouncement('🚊 UNION UNDERGROUND STREETCAR LOOP — WALK SOUTH TO LINE 1 SUBWAY!', 3600);
      }
      return true;
    }

    // Step out onto the right-hand sidewalk / boarding platform relative to streetcar travel direction
    const rx = -sc.fz, rz = sc.fx;
    let outX = sc.vx + rx * 4.2;
    let outZ = sc.vz + rz * 4.2;
    if (city && !city.canMoveTo(outX, outZ, 0.5, 0)) {
      outX = sc.vx - rx * 4.2;
      outZ = sc.vz - rz * 4.2;
      if (!city.canMoveTo(outX, outZ, 0.5, 0)) {
        outX = sc.vx;
        outZ = sc.vz;
      }
    }
    state.isUnderground = false;
    syncSceneFog();
    const floorY = (city && city.floorAt) ? city.floorAt(outX, outZ) : 0;
    player.pos.set(outX, floorY + EYE_HEIGHT, outZ);
    if (arrivedStop && typeof showAnnouncement === 'function') {
      showAnnouncement(`🚊 ARRIVED AT ${arrivedStop.name.toUpperCase()}`, 3000);
    }
  }
  player.velocity.set(0, 0, 0);
  player.isGrounded = true;
  return true;
}

window.streetcarPanel = streetcarPanel;
window.findNearbyStreetcarStop = findNearbyStreetcarStop;
window.openStreetcarPanel = openStreetcarPanel;
window.closeStreetcarPanel = closeStreetcarPanel;
window.selectStreetcarStop = selectStreetcarStop;
window.reverseActiveStreetcar = reverseActiveStreetcar;
window.boardStreetcar = boardStreetcar;
window.updateStreetcarRide = updateStreetcarRide;
window.disembarkStreetcar = disembarkStreetcar;

// ============================================================================
// WALKABLE TTC LINE 1 TORONTO ROCKET SUBWAY INTERIOR & LOCAL GRID CONTROLLER
// ============================================================================

const subwayController = {
  localX: 0.0,
  localZ: 0.0,
  lastHeading: Math.PI
};

function boardSubwayTrainAtWorldPos(wx, wz, snapLook) {
  if (!city || !city.subway || !city.subway.state) return false;
  state.onSubway = true;
  state.isUnderground = true;
  syncSceneFog();
  const tState = city.subway.state;
  tState.hasPlayer = true;
  if (tState.isStopped && tState.stopTimer > 2.5) {
    tState.stopTimer = 2.5;
  }
  const h = tState.heading !== undefined ? tState.heading : Math.PI;
  subwayController.lastHeading = h;
  const rotY = h + Math.PI;
  const axisZX = Math.sin(rotY), axisZZ = Math.cos(rotY);
  const axisXX = Math.cos(rotY), axisXZ = -Math.sin(rotY);
  const dx = wx - tState.x;
  const dz = wz - tState.z;
  const rawLocalX = dx * axisXX + dz * axisXZ;
  const rawLocalZ = dx * axisZX + dz * axisZZ;
  subwayController.localX = snapLook ? 0.0 : Math.max(-1.05, Math.min(1.05, rawLocalX));
  subwayController.localZ = Math.max(-34.2, Math.min(34.2, rawLocalZ));
  if (snapLook) {
    player.yaw = subwayController.lastHeading + Math.PI;
    player.pitch = -0.02;
    camera.rotation.order = 'YXZ';
    camera.rotation.y = player.yaw;
    camera.rotation.x = player.pitch;
  }
  player.velocity.set(0, 0, 0);
  updateSubwayRide(0.0);
  return true;
}

function boardSubwayTrain() {
  return boardSubwayTrainAtWorldPos(player.pos.x, player.pos.z, true);
}

function checkAutoBoardSubway() {
  if (state.onSubway || player.pos.y >= -6.0 || !city || !city.subway || !city.subway.state) return false;
  const tState = city.subway.state;
  if (tState.isStopped && tState.doorsOpen &&
    Math.abs(player.pos.x - tState.x) <= 1.65 &&
    Math.abs(player.pos.z - tState.z) <= 35.0) {
    return boardSubwayTrainAtWorldPos(player.pos.x, player.pos.z, false);
  }
  return false;
}

function updateSubwayRide(dt) {
  if (!state.onSubway || !city || !city.subway) return;
  const tState = city.subway.state;
  tState.hasPlayer = true;
  const h = tState.heading !== undefined ? tState.heading : Math.PI;

  let dHeading = h - subwayController.lastHeading;
  while (dHeading > Math.PI) dHeading -= Math.PI * 2;
  while (dHeading < -Math.PI) dHeading += Math.PI * 2;
  player.yaw += dHeading;
  camera.rotation.y = player.yaw;
  subwayController.lastHeading = h;

  // Local axes of rocketTrain (which has rotation.y = h + Math.PI)
  const rotY = h + Math.PI;
  const axisZX = Math.sin(rotY), axisZZ = Math.cos(rotY);
  const axisXX = Math.cos(rotY), axisXZ = -Math.sin(rotY);

  // Walkable local interior coordinate grid across all 4 Open-Gangway Cars (localZ = -34.2..+34.2m)
  const lookFwdX = -Math.sin(player.yaw), lookFwdZ = -Math.cos(player.yaw);
  const lookRightX = Math.cos(player.yaw), lookRightZ = -Math.sin(player.yaw);
  let moveX = 0, moveZ = 0;
  if (keys['KeyW'] || keys['ArrowUp']) { moveX += lookFwdX; moveZ += lookFwdZ; }
  if (keys['KeyS'] || keys['ArrowDown']) { moveX -= lookFwdX; moveZ -= lookFwdZ; }
  if (keys['KeyD']) { moveX += lookRightX; moveZ += lookRightZ; }
  if (keys['KeyA']) { moveX -= lookRightX; moveZ -= lookRightZ; }
  const moveLen = Math.hypot(moveX, moveZ);
  const canStepOutToPlatform = !!(tState.isStopped && tState.doorsOpen);
  if (moveLen > 0.001 && dt > 0) {
    moveX /= moveLen;
    moveZ /= moveLen;
    const localVelZ = moveX * axisZX + moveZ * axisZZ;
    const localVelX = moveX * axisXX + moveZ * axisXZ;
    const walkSpd = 3.8;
    const maxLocalX = canStepOutToPlatform ? 1.75 : 1.12;
    subwayController.localX = Math.max(-1.12, Math.min(maxLocalX, subwayController.localX + localVelX * walkSpd * dt));
    subwayController.localZ = Math.max(-34.2, Math.min(34.2, subwayController.localZ + localVelZ * walkSpd * dt));
  } else if (!canStepOutToPlatform) {
    subwayController.localX = Math.max(-1.12, Math.min(1.12, subwayController.localX));
  }

  const wx = tState.x + axisXX * subwayController.localX + axisZX * subwayController.localZ;
  const wz = tState.z + axisXZ * subwayController.localX + axisZZ * subwayController.localZ;

  // Seamless walk-out onto the station platform when stopped with doors open
  if (canStepOutToPlatform && subwayController.localX > 1.48) {
    state.onSubway = false;
    tState.hasPlayer = false;
    tState.stopTimer = Math.max(tState.stopTimer, 6.0);
    player.pos.set(tState.x + 2.15, city.subway.platformY + EYE_HEIGHT, wz);
    player.velocity.set(0, 0, 0);
    player.isGrounded = true;
    return;
  }

  player.pos.set(wx, tState.y + 1.10 + EYE_HEIGHT, wz);
  player.velocity.set(0, 0, 0);
}

function disembarkSubwayTrain() {
  if (!state.onSubway) return false;
  state.onSubway = false;
  if (city && city.subway && city.subway.state) {
    city.subway.state.hasPlayer = false;
    city.subway.state.stopTimer = Math.max(city.subway.state.stopTimer, 6.0);
  }
  const curStop = (city && city.subway && city.subway.stations)
    ? (city.subway.stations[city.subway.state.currentStopIdx] || city.subway.stations[0])
    : { name: 'Station', x: 265, z: -140 };
  const exitZ = Math.max(curStop.z - 34.0, Math.min(curStop.z + 34.0, player.pos.z));
  player.pos.set(curStop.x, (city && city.subway) ? city.subway.platformY + EYE_HEIGHT : -14.0 + EYE_HEIGHT, exitZ);
  player.velocity.set(0, 0, 0);
  return true;
}

function teleportToRandomSubwayEntrance() {
  if (state.telescopeActive) exitTelescope();
  if (elevatorPanel && elevatorPanel.open) closeElevatorPanel();
  if (ferryPanel && ferryPanel.open) closeFerryPanel();
  if (taxiPanel && taxiPanel.open) closeTaxiPanel();
  if (streetcarPanel && streetcarPanel.open) closeStreetcarPanel();
  if (state.onTaxi) arriveTaxi();
  if (state.onFerry) state.onFerry = false;
  if (state.onPlane) landPorterFlight();
  if (state.onStreetcar) disembarkStreetcar();
  if (state.onSubway) disembarkSubwayTrain();

  const stations = (city && city.subway && Array.isArray(city.subway.stations)) ? city.subway.stations : [];
  if (stations.length === 0) return null;

  // Pick a random station (preferring a different one if already standing near one so repeated Shift+T cycles stations)
  let candidates = stations.filter(s => Math.hypot(player.pos.x - s.streetX, player.pos.z - s.streetZ) > 12);
  if (candidates.length === 0) candidates = stations;
  const st = candidates[Math.floor(Math.random() * candidates.length)];
  const stIdx = stations.indexOf(st);

  // Place player right at the street-level entrance doorway (s = -2.0m along the staircase axis),
  // facing directly down the open physical stairs into the subway station!
  const ux = (st.stair && st.stair.ux !== undefined) ? st.stair.ux : 0;
  const uz = (st.stair && st.stair.uz !== undefined) ? st.stair.uz : -1;
  const entX = st.streetX - ux * 2.0;
  const entZ = st.streetZ - uz * 2.0;
  const downStairsYaw = Math.atan2(ux, uz) + Math.PI;
  const stFloor = (city && city.floorAt) ? city.floorAt(entX, entZ, 0) : 0;
  player.pos.set(entX, stFloor + EYE_HEIGHT, entZ);
  player.yaw = downStairsYaw;
  player.pitch = -0.18;
  player.velocity.set(0, 0, 0);
  player.isGrounded = true;
  camera.rotation.order = 'YXZ';
  camera.rotation.y = downStairsYaw;
  camera.rotation.x = -0.18;
  state.onIsland = false;
  state.isUnderground = false;
  syncSceneFog();

  // Position the 6-car TTC Rocket train at this station platform with doors open so it's ready when you head downstairs
  if (city.subway.state && stIdx >= 0) {
    const tState = city.subway.state;
    tState.currentStopIdx = stIdx;
    tState.nextStopIdx = (stIdx + 1) % stations.length;
    tState.isStopped = true;
    tState.doorsOpen = true;
    tState.stopTimer = 9.0;
    tState.progress = 0;
    tState.x = st.x - 7.4;
    tState.z = st.z;
    tState.heading = Math.PI;
    if (city.subway.train) {
      city.subway.train.position.set(tState.x, tState.y, tState.z);
      city.subway.train.rotation.y = 0;
    }
  }
  if (typeof updateObservationDeck === 'function') updateObservationDeck(0);
  return st;
}

function populateSubwayCitizens() {
  if (!city || !city.subway) return;

  // 1. Platform Commuters across all 5 TTC Line 1 Subway Stations (3 per platform = 15 total)
  if (Array.isArray(city.subway.stations)) {
    city.subway.stations.forEach((st, sIdx) => {
      const spots = [
        { dx: -2.0, dz: -18.0, arch: (sIdx * 3 + 0) % CIVILIAN_ARCHETYPES.length },
        { dx: 1.6, dz: 4.0, arch: (sIdx * 3 + 1) % CIVILIAN_ARCHETYPES.length },
        { dx: -1.2, dz: 21.0, arch: (sIdx * 3 + 2) % CIVILIAN_ARCHETYPES.length }
      ];
      spots.forEach(sp => {
        const px = st.x + sp.dx;
        const pz = st.z + sp.dz;
        const already = enemies.some(e => !e.isDead && e.isSubwayCitizen && Math.hypot(e.rig.root.position.x - px, e.rig.root.position.z - pz) < 3.0);
        if (!already) {
          const cit = spawnEnemy(px, pz, 'civilian', sp.arch);
          if (cit) {
            cit.isSubwayCitizen = true;
            cit.subwayStationId = st.id;
            cit.platformY = city.subway.platformY;
            cit.rig.root.position.y = city.subway.platformY;
          }
        }
      });
    });
  }

  // 2. Train Passengers inside the Toronto Rocket Subway Cars (3 per car = 12 total passengers)
  if (Array.isArray(city.subway.cars) && subwayTrainPassengers.length === 0) {
    city.subway.cars.forEach((car, cIdx) => {
      // Commuter 1: Seated on crimson velvet bench (facing right)
      const seatLeft = create3DHumanFighter(0, 0, 'civilian', (cIdx * 2) % CIVILIAN_ARCHETYPES.length, { skipNameplate: true });
      seatLeft.root.position.set(-1.08, 0.95, -2.5);
      seatLeft.root.rotation.y = Math.PI / 2;
      seatLeft.leftLegPivot.rotation.x = -Math.PI / 2;
      seatLeft.leftCalfPivot.rotation.x = Math.PI / 2;
      seatLeft.rightLegPivot.rotation.x = -Math.PI / 2;
      seatLeft.rightCalfPivot.rotation.x = Math.PI / 2;
      seatLeft.pelvisGroup.position.set(0, 0.52, 0);
      seatLeft.torsoPivot.position.set(0, 0.52, 0);
      seatLeft.leftArmPivot.rotation.set(-0.2, 0, 0.15);
      seatLeft.rightArmPivot.rotation.set(-0.2, 0, -0.15);
      car.add(seatLeft.root);
      subwayTrainPassengers.push(seatLeft);

      // Commuter 2: Seated on priority blue bench (facing left)
      const seatRight = create3DHumanFighter(0, 0, 'civilian', (cIdx * 2 + 1) % CIVILIAN_ARCHETYPES.length, { skipNameplate: true });
      seatRight.root.position.set(1.08, 0.95, 2.5);
      seatRight.root.rotation.y = -Math.PI / 2;
      seatRight.leftLegPivot.rotation.x = -Math.PI / 2;
      seatRight.leftCalfPivot.rotation.x = Math.PI / 2;
      seatRight.rightLegPivot.rotation.x = -Math.PI / 2;
      seatRight.rightCalfPivot.rotation.x = Math.PI / 2;
      seatRight.pelvisGroup.position.set(0, 0.52, 0);
      seatRight.torsoPivot.position.set(0, 0.52, 0);
      seatRight.leftArmPivot.rotation.set(-0.2, 0, 0.15);
      seatRight.rightArmPivot.rotation.set(-0.2, 0, -0.15);
      car.add(seatRight.root);
      subwayTrainPassengers.push(seatRight);

      // Commuter 3: Standing holding central stanchion pole
      const standing = create3DHumanFighter(0, 0, 'civilian', (cIdx * 2 + 2) % CIVILIAN_ARCHETYPES.length, { skipNameplate: true });
      standing.root.position.set(0.24, 1.04, 0.0);
      standing.root.rotation.y = -Math.PI / 4;
      standing.rightArmPivot.rotation.set(-1.6, 0, 0.25);
      standing.rightForearmPivot.rotation.set(-0.5, 0, 0);
      car.add(standing.root);
      subwayTrainPassengers.push(standing);
    });
  }
}

window.populateSubwayCitizens = populateSubwayCitizens;
window.boardSubwayTrain = boardSubwayTrain;
window.updateSubwayRide = updateSubwayRide;
window.disembarkSubwayTrain = disembarkSubwayTrain;
window.teleportToRandomSubwayEntrance = teleportToRandomSubwayEntrance;

// ============================================================================
// CN TOWER GLASS ELEVATOR, 2-FLOOR OBSERVATION DECK & SKY SHOWDOWN SYSTEMS
// ============================================================================

const EYE_HEIGHT = 1.7;

const elevatorController = {
  cabY: 0.15,
  startY: 0.15,
  targetY: 0.15,
  fromStop: 0,
  targetStop: 0,
  isMoving: false,
  direction: 0,
  progress: 0,
  duration: 5.5,
  doorProgress: 1.0, // 0 = closed, 1 = open
  state: 'ground',
  humTimer: 0
};

// Floor-select panel state
const elevatorPanel = { open: false, highlight: 0 };

function elevatorStops() {
  return (city && city.cnElevator && city.cnElevator.stops) || [];
}

// Which stop the player is standing at, by feet height
function currentStopIndex() {
  const feet = player.pos.y - EYE_HEIGHT;
  const stops = elevatorStops();
  let best = 0, bestD = Infinity;
  stops.forEach((s, i) => {
    const d = Math.abs(feet - s.feet);
    if (d < bestD) { bestD = d; best = i; }
  });
  return best;
}

function buildElevatorPanel() {
  const list = document.getElementById('elevator-floor-list');
  if (!list) return;
  const stops = elevatorStops();
  const here = currentStopIndex();
  list.innerHTML = '';
  // Top floor first, like a real elevator panel
  for (let i = stops.length - 1; i >= 0; i--) {
    const s = stops[i];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'elev-floor-btn' + (i === here ? ' is-here' : '') + (i === elevatorPanel.highlight ? ' is-highlight' : '');
    btn.dataset.stop = String(i);
    btn.innerHTML =
      `<span class="elev-floor-key">${i + 1}</span>` +
      `<span class="elev-floor-text"><span class="elev-floor-label">${s.label}</span>` +
      `<span class="elev-floor-name">${s.name}</span>` +
      `<span class="elev-floor-sub">${i === here ? 'You are here' : s.sub}</span></span>`;
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      selectElevatorFloor(i);
    });
    list.appendChild(btn);
  }
}

function openElevatorPanel() {
  if (state.inElevator || !city || !city.cnElevator) return;
  const here = currentStopIndex();
  const n = elevatorStops().length;
  // Pre-select the most likely trip: ground -> Level 1, anywhere up top -> ground
  elevatorPanel.highlight = here === 0 ? 1 : 0;
  if (elevatorPanel.highlight >= n) elevatorPanel.highlight = 0;
  elevatorPanel.open = true;
  buildElevatorPanel();
  const el = document.getElementById('elevator-panel');
  if (el) el.classList.remove('hidden');
  audio.playElevatorDing();

  // Free mouse cursor from pointer lock so player can easily move mouse and click floor buttons!
  if (document.pointerLockElement) {
    document.exitPointerLock();
  }
}

function closeElevatorPanel() {
  if (!elevatorPanel.open) return;
  elevatorPanel.open = false;
  const el = document.getElementById('elevator-panel');
  if (el) el.classList.add('hidden');

  // Re-acquire pointer lock if playing in mouse-look mode and not paused
  if (state.inGame && !state.freeMouseMode && !state.isPaused && !state.isDead && !state.inElevator) {
    requestSafePointerLock(container);
  }
}

function moveElevatorHighlight(delta) {
  const n = elevatorStops().length;
  if (!n) return;
  elevatorPanel.highlight = (elevatorPanel.highlight + delta + n) % n;
  buildElevatorPanel();
}

function selectElevatorFloor(idx) {
  const stops = elevatorStops();
  if (idx < 0 || idx >= stops.length) return;
  closeElevatorPanel();
  if (idx === currentStopIndex()) {
    return;
  }
  startElevatorRide(idx);
}

window.openElevatorPanel = openElevatorPanel;
window.closeElevatorPanel = closeElevatorPanel;
window.selectElevatorFloor = selectElevatorFloor;

function startElevatorRide(targetIdx) {
  if (elevatorController.isMoving || !city || !city.cnElevator) return;
  const stops = elevatorStops();
  const from = currentStopIndex();
  const target = stops[targetIdx];
  if (!target) return;

  // The cab comes to the player's floor first (doors are shut, so this is instant)
  elevatorController.cabY = stops[from].y;
  elevatorController.fromStop = from;
  elevatorController.targetStop = targetIdx;
  elevatorController.startY = elevatorController.cabY;
  elevatorController.targetY = target.y;
  elevatorController.direction = target.y > elevatorController.cabY ? 1 : -1;
  elevatorController.isMoving = true;
  elevatorController.progress = 0;
  elevatorController.doorProgress = 0;
  const dist = Math.abs(target.y - elevatorController.startY);
  elevatorController.duration = Math.max(2.5, Math.min(8.5, dist / 42.0));
  state.inElevator = true;
  if (state.telescopeActive) exitTelescope();

  audio.playElevatorDing();

  city.cnElevator.cab.position.y = elevatorController.cabY;
  player.pos.set(city.cnElevator.pos.x, elevatorController.cabY + EYE_HEIGHT, city.cnElevator.pos.z);
  player.velocity.set(0, 0, 0);

  const verb = elevatorController.direction > 0 ? 'ASCENDING' : 'DESCENDING';
  const elevHud = document.getElementById('elevator-hud');
  if (elevHud) {
    elevHud.classList.remove('hidden');
    const levelName = document.getElementById('elev-level-name');
    if (levelName) levelName.innerText = `${verb} TO ${target.label} • ${target.name}`;
  }
}

function updateElevator(dt) {
  if (!city || !city.cnElevator) return;
  const elevCab = city.cnElevator.cab;
  const doors = city.cnElevator.doors;

  if (elevatorController.isMoving) {
    elevatorController.progress += dt / elevatorController.duration;
    const t = Math.max(0, Math.min(1, elevatorController.progress));
    const smoothT = t * t * (3 - 2 * t);
    const startY = elevatorController.startY;
    elevatorController.cabY = startY + (elevatorController.targetY - startY) * smoothT;

    elevatorController.humTimer += dt;
    if (elevatorController.humTimer > 0.45) {
      elevatorController.humTimer = 0;
      audio.playElevatorHum(0.8 + smoothT * 0.5);
    }

    elevCab.position.y = elevatorController.cabY;
    player.pos.set(city.cnElevator.pos.x, elevatorController.cabY + EYE_HEIGHT, city.cnElevator.pos.z);
    player.velocity.set(0, 0, 0);

    if (doors && doors.length === 2) {
      doors[0].position.z = -0.7;
      doors[1].position.z = 0.7;
    }

    const fogProg = Math.max(0, Math.min(1, (elevatorController.cabY - 2.0) / 340.0));
    const baseFog = getMainlandFogDensity();
    if (scene.fog) scene.fog.density = baseFog + (0.00055 - baseFog) * fogProg;

    const altVal = document.getElementById('elev-alt-val');
    if (altVal) altVal.innerText = `${Math.round(elevatorController.cabY)} m`;
    const gaugeFill = document.getElementById('elev-gauge-fill');
    if (gaugeFill) gaugeFill.style.width = `${Math.round((elevatorController.cabY / 354.0) * 100)}%`;

    if (elevatorController.progress >= 1.0) arriveElevator();
  } else if (doors && doors.length === 2) {
    doors[0].position.z = -1.5;
    doors[1].position.z = 1.5;
  }
}

function arriveElevator() {
  const elevCab = city.cnElevator.cab;
  const doors = city.cnElevator.doors;
  const idx = elevatorController.targetStop;
  const stop = elevatorStops()[idx];

  elevatorController.isMoving = false;
  elevatorController.cabY = elevatorController.targetY;
  elevCab.position.y = elevatorController.cabY;
  state.inElevator = false;
  audio.playElevatorArrival();
  if (doors && doors.length === 2) {
    doors[0].position.z = -1.5;
    doors[1].position.z = 1.5;
  }
  const elevHud = document.getElementById('elevator-hud');
  if (elevHud) elevHud.classList.add('hidden');

  // Step out through the doors onto solid floor, facing away from the cab
  const exit = city.cnElevator.exitFor(idx);
  player.pos.set(exit.x, exit.feet + EYE_HEIGHT, exit.z);
  player.velocity.set(0, 0, 0);
  player.isGrounded = true;
  player.yaw = exit.yaw;
  player.pitch = 0;

  elevatorController.state = stop.id;
  state.onObservationDeck = idx > 0;
  state.deckFloor = Math.max(1, idx);
  if (idx === 0) syncSceneFog();
}

// Kept for older callers: floor under (x, z) given EYE height
function getDeckFloorY(x, z, eyeY) {
  if (city && city.floorAt) return city.floorAt(x, z, eyeY - EYE_HEIGHT);
  return 342.0;
}

let activeDeckAction = null;
const _deckDomCache = {
  inited: false, promptEl: null, actionText: null, actionKey: null, glassFloorEl: null,
  lastKey: '', lastText: '', hidden: true, glassHidden: true
};

function initDeckDomCache() {
  if (_deckDomCache.inited) return;
  _deckDomCache.inited = true;
  _deckDomCache.promptEl = document.getElementById('deck-action-prompt');
  _deckDomCache.actionText = document.getElementById('deck-action-text');
  _deckDomCache.actionKey = document.getElementById('deck-action-key');
  _deckDomCache.glassFloorEl = document.getElementById('glass-floor-indicator');
}

function setDeckPrompt(key, text) {
  initDeckDomCache();
  const c = _deckDomCache;
  if (c.promptEl && c.actionText && c.actionKey) {
    if (c.lastKey !== key) { c.lastKey = key; c.actionKey.innerText = key; }
    if (c.lastText !== text) { c.lastText = text; c.actionText.innerText = text; }
    if (c.hidden || c.promptEl.classList.contains('hidden')) {
      c.hidden = false;
      c.promptEl.classList.remove('hidden');
    }
  }
}

function hideDeckPrompt() {
  initDeckDomCache();
  const c = _deckDomCache;
  if (c.promptEl && (!c.hidden || !c.promptEl.classList.contains('hidden'))) {
    c.hidden = true;
    c.promptEl.classList.add('hidden');
  }
}

function hideGlassFloorIndicator() {
  initDeckDomCache();
  const c = _deckDomCache;
  if (c.glassFloorEl && (!c.glassHidden || !c.glassFloorEl.classList.contains('hidden'))) {
    c.glassHidden = true;
    c.glassFloorEl.classList.add('hidden');
  }
}

function updateObservationDeck(dt) {
  if (!city) return;
  activeDeckAction = null;

  if (state.inElevator || state.onFerry || state.onTaxi) {
    hideDeckPrompt();
    closeElevatorPanel();
    closeFerryPanel();
    closeTaxiPanel();
    closeStreetcarPanel();
    return;
  }

  if (state.onPlane) {
    activeDeckAction = 'land_porter_flight';
    const modeLabel = porterFlightController.viewMode === 'cockpit' ? 'COCKPIT' : (porterFlightController.viewMode === 'chase' ? 'CHASE' : 'WINDOW');
    setDeckPrompt('[E] LAND • [V] VIEW • [C] PILOT', `PORTER Q400 (${modeLabel})`);
    return;
  }

  if (state.onStreetcar) {
    activeDeckAction = 'disembark_streetcar';
    const destHint = streetcarController.targetStop ? ` → ${streetcarController.targetStop.name.toUpperCase()}` : '';
    setDeckPrompt('[E] DISEMBARK • [G] PICK STOP • [R] REVERSE', `STREETCAR${destHint}`);
    return;
  }

  const feet = player.pos.y - EYE_HEIGHT;

  // Billy Bishop Airport Porter Dash 8-400 (Q400) Boarding (Terminal Gate / Apron / Runway 08)
  if (feet < 15 && player.pos.y > -6.0) {
    const dPorterGate = Math.hypot(player.pos.x - (-1060), player.pos.z - 948);
    const dPorterApron = Math.hypot(player.pos.x - (-1094), player.pos.z - 998);
    const dPorterRwy = Math.hypot(player.pos.x - (-1360), player.pos.z - 1030);
    if (dPorterGate < 26 || dPorterApron < 24 || dPorterRwy < 26) {
      activeDeckAction = 'board_porter_flight';
      setDeckPrompt('[E]', 'BOARD PORTER Q400 FLIGHT');
      return;
    }

    // Rideable TTC Flexity Outlook Streetcars (504 King, 509 Harbourfront-CNE, 510 Spadina)
    const nearSc = findNearbyStreetcar(8.5);
    if (nearSc) {
      activeDeckAction = { type: 'board_streetcar', sc: nearSc };
      setDeckPrompt('[E] BOARD STREETCAR • [G] PICK STOP', nearSc.sign || '504 KING');
      return;
    }

    // Queens Quay & Bay Off-Street Union Streetcar Tunnel Portal (walk straight in or press [E]!)
    const qqPortal = city && city.streetcarNetwork && city.streetcarNetwork.portal;
    const uBayLoop = (city && city.subway && city.subway.unionStreetcarLoop) || (city && city.streetcarNetwork && city.streetcarNetwork.unionLoop);
    if (qqPortal && uBayLoop && qqPortal.deepX !== undefined) {
      const dDeep = Math.hypot(player.pos.x - qqPortal.deepX, player.pos.z - qqPortal.deepZ);
      const dMouth = Math.hypot(player.pos.x - qqPortal.entranceX, player.pos.z - qqPortal.entranceZ);
      if (dDeep < 4.2 && dt > 0) {
        enterUnionPortalTunnel();
        return;
      }
      if (dDeep < 10.5 || dMouth < 5.5) {
        activeDeckAction = 'enter_union_portal';
        setDeckPrompt('[E]', 'ENTER UNION STATION STREETCAR TUNNEL (WALK IN)');
        return;
      }
    }

    // Named TTC Streetcar Stop Pylons & Terminal Loops (clickable stop selector)
    const nearScStop = findNearbyStreetcarStop(11.5);
    if (nearScStop && nearScStop.stop) {
      activeDeckAction = { type: 'open_streetcar_panel', routeId: nearScStop.route.id, stop: nearScStop.stop };
      setDeckPrompt('[E]', `PICK STREETCAR STOP (${nearScStop.route.id} LINE • ${nearScStop.stop.name.toUpperCase()})`);
      return;
    }
    if (streetcarPanel.open && !isAtUnionStreetcarLoop() && !findNearbyStreetcar(18.0) && !findNearbyStreetcarStop(15.0)) {
      closeStreetcarPanel();
    }

    // Beck Taxi Pickup Stands (Strictly 5 non-destination hubs -> 5 fixed landmark drop-offs)
    const nearTaxiStand = findNearbyTaxiStand(11.5);
    if (nearTaxiStand) {
      activeDeckAction = { type: 'hail_beck_taxi', stand: nearTaxiStand };
      setDeckPrompt('[E]', `HAIL BECK TAXI (${nearTaxiStand.name.toUpperCase()})`);
      return;
    }
    if (taxiPanel.open && !findNearbyTaxiStand(14.5)) {
      closeTaxiPanel();
    }

    // Easter Egg 1: Speakers Corner Booth at 299 Queen St W (MuchMusic HQ)
    const dSpeakers = Math.hypot(player.pos.x - (-558), player.pos.z - (-602));
    if (dSpeakers < 8.5) {
      activeDeckAction = 'speakers_corner';
      setDeckPrompt('[E]', 'SPEAKERS CORNER BOOTH ($1)');
      return;
    }

    // Easter Egg 2: John Street Roundhouse Steam Whistle & Locomotive Turntable
    if (city.landmarks && city.landmarks.roundhouse) {
      const dRoundhouse = Math.hypot(player.pos.x - city.landmarks.roundhouse[0], player.pos.z - city.landmarks.roundhouse[1]);
      if (dRoundhouse < 18.0) {
        activeDeckAction = 'roundhouse_whistle';
        setDeckPrompt('[E]', 'STEAM WHISTLE & TURNTABLE');
        return;
      }
    }

    // Easter Egg 3: Rogers Centre Retractable Dome & Blue Jays Home Run Horn
    const dRogers = Math.hypot(player.pos.x - (-485), player.pos.z - 235);
    if (dRogers < 18.0) {
      activeDeckAction = 'rogers_dome_toggle';
      setDeckPrompt('[E]', 'ROGERS CENTRE RETRACTABLE ROOF');
      return;
    }

    // Easter Egg 4: Berczy Park Claude Cormier Dog Fountain & Sculpted Cat
    const dBerczy = Math.hypot(player.pos.x - 642, player.pos.z - (-428));
    if (dBerczy < 8.5) {
      activeDeckAction = 'berczy_dog_fountain';
      setDeckPrompt('[E]', 'TOSS COIN IN DOG FOUNTAIN');
      return;
    }

    // Easter Egg 5: St. Lawrence Market Carousel Bakery Peameal Bacon
    const dStLawrence = Math.hypot(player.pos.x - 840, player.pos.z - (-455));
    if (dStLawrence < 9.5) {
      activeDeckAction = 'st_lawrence_peameal';
      setDeckPrompt('[E]', 'CAROUSEL BAKERY PEAMEAL BACON');
      return;
    }

    // Easter Egg 6: 1808 Gibraltar Point Lighthouse & Keeper Radelmüller's Ghost (Ground Door)
    const dLhDoor = Math.hypot(player.pos.x - (-480), player.pos.z - 1515.7);
    if (dLhDoor < 4.2) {
      activeDeckAction = 'climb_lighthouse';
      setDeckPrompt('[E]', 'CLIMB 1808 LIGHTHOUSE');
      return;
    }

    // TTC Line 1 Subway Street Entrances (Union Front St & Concourse, King, Queen, Osgoode, St. Andrew)
    if (city && city.subway && city.subway.stations) {
      for (const st of city.subway.stations) {
        const ents = (st.entrances && st.entrances.length) ? st.entrances : [{ id: 'main', label: st.name, streetX: st.streetX, streetZ: st.streetZ, portalX: st.portalX, portalZ: st.portalZ }];
        for (let ei = 0; ei < ents.length; ei++) {
          const ent = ents[ei];
          const dSub = Math.hypot(player.pos.x - ent.streetX, player.pos.z - ent.streetZ);
          if (dSub < 6.5) {
            activeDeckAction = ei === 0 ? ('enter_subway_' + st.id) : ('enter_subway_' + st.id + ':' + ei);
            const suffix = ent.id === 'front' ? ' (FRONT ST)' : '';
            setDeckPrompt('[E]', 'ENTER ' + st.name.toUpperCase() + ' SUBWAY' + suffix);
            return;
          }
        }
      }
    }
  }

  // Underground Subway Platform, Streetcar Loop Transfer & Train Interactions (y < -6.0m)
  if (player.pos.y < -6.0 && city && city.subway && city.subway.stations) {
    if (state.onSubway) {
      activeDeckAction = 'disembark_subway_train';
      const curStop = city.subway.stations[city.subway.state.currentStopIdx] || city.subway.stations[0];
      setDeckPrompt('[E]', 'EXIT TRAIN (' + curStop.name.toUpperCase() + ')');
      return;
    }
    const tState = city.subway.state;
    // Check Union Front St stair doorway explicitly before streetcar loop bay overlap
    for (const st of city.subway.stations) {
      const ents = (st.entrances && st.entrances.length) ? st.entrances : [{ id: 'main', label: st.name, streetX: st.streetX, streetZ: st.streetZ, portalX: st.portalX, portalZ: st.portalZ }];
      for (let ei = 0; ei < ents.length; ei++) {
        const ent = ents[ei];
        if (ent.id !== 'front') continue;
        const dFrontExit = Math.hypot(player.pos.x - 270.5, player.pos.z - ent.portalZ);
        if (dFrontExit < 3.6) {
          activeDeckAction = ei === 0 ? ('exit_subway_' + st.id) : ('exit_subway_' + st.id + ':' + ei);
          setDeckPrompt('[E]', 'EXIT TO FRONT ST (' + st.name.toUpperCase() + ')');
          return;
        }
      }
    }
    const ubSouth = (city && city.subway && city.subway.unionStreetcarLoop) || (city && city.streetcarNetwork && city.streetcarNetwork.unionLoop);
    if (ubSouth && Math.hypot(player.pos.x - ubSouth.x, player.pos.z - ubSouth.minZ) < 4.2) {
      activeDeckAction = 'exit_union_portal';
      setDeckPrompt('[E]', 'EXIT TUNNEL TO QUEENS QUAY & BAY');
      return;
    }
    if (isAtUnionStreetcarLoop()) {
      activeDeckAction = { type: 'open_streetcar_panel', atUnionLoop: true, routeId: '509' };
      setDeckPrompt('[E]', 'UNION STREETCAR LOOP • PICK STREETCAR STOP (509 CNE / 510 SPADINA)');
      return;
    }
    if (streetcarPanel.open && !findNearbyStreetcarStop(20.0)) {
      closeStreetcarPanel();
    }
    for (const st of city.subway.stations) {
      const ents = (st.entrances && st.entrances.length) ? st.entrances : [{ id: 'main', label: st.name, streetX: st.streetX, streetZ: st.streetZ, portalX: st.portalX, portalZ: st.portalZ }];
      for (let ei = 0; ei < ents.length; ei++) {
        const ent = ents[ei];
        const exitX = ent.portalX !== undefined ? ent.portalX : st.x;
        const exitZ = ent.portalZ !== undefined ? ent.portalZ : (st.z + 32);
        const dExit = ei === 0
          ? Math.min(Math.hypot(player.pos.x - exitX, player.pos.z - exitZ), Math.hypot(player.pos.x - st.x, player.pos.z - (st.z + 32)))
          : Math.hypot(player.pos.x - exitX, player.pos.z - exitZ);
        if (dExit < 7.5 && Math.abs(player.pos.x - tState.x) > 3.5) {
          activeDeckAction = ei === 0 ? ('exit_subway_' + st.id) : ('exit_subway_' + st.id + ':' + ei);
          const exitLabel = ent.id === 'front' ? 'EXIT TO FRONT ST (' : 'EXIT TO STREET (';
          setDeckPrompt('[E]', exitLabel + st.name.toUpperCase() + ')');
          return;
        }
      }
    }
    if (tState.isStopped && tState.doorsOpen &&
      Math.abs(player.pos.x - tState.x) < 12.5 &&
      Math.abs(player.pos.z - tState.z) < 35.0) {
      activeDeckAction = 'board_subway_train';
      setDeckPrompt('[E]', 'BOARD LINE 1 SUBWAY');
      return;
    }
    for (const st of city.subway.stations) {
      const exitX = st.portalX !== undefined ? st.portalX : st.x;
      const exitZ = st.portalZ !== undefined ? st.portalZ : (st.z + 32);
      const dExit = Math.min(
        Math.hypot(player.pos.x - exitX, player.pos.z - exitZ),
        Math.hypot(player.pos.x - st.x, player.pos.z - (st.z + 32))
      );
      if (dExit < 8.5) {
        activeDeckAction = 'exit_subway_' + st.id;
        setDeckPrompt('[E]', 'EXIT TO STREET (' + st.name.toUpperCase() + ')');
        return;
      }
    }
  }

  // Toronto Island Ferry Docks (Jack Layton Terminal, Centre, Hanlan's, Ward's & Billy Bishop Airport Ferry)
  if (feet < 15) {
    const dMainDock = Math.hypot(player.pos.x - 712, player.pos.z - 318);
    const inMainDock = dMainDock < 22 || (player.pos.x >= 695 && player.pos.x <= 738 && player.pos.z >= 295 && player.pos.z <= 348);
    if (inMainDock) {
      activeDeckAction = 'ferry_to_island';
      setDeckPrompt('[E]', 'ISLAND FERRY TERMINAL');
      return;
    }
    const dArchDock = Math.hypot(player.pos.x - 0, player.pos.z - 1200);
    const inArchDock = dArchDock < 28 || (Math.abs(player.pos.x) <= 20 && player.pos.z >= 1160 && player.pos.z <= 1230);
    const dIslandDock = Math.hypot(player.pos.x - 180, player.pos.z - 1085);
    const inIslandDock = inArchDock || dIslandDock < 22 || (player.pos.x >= 165 && player.pos.x <= 195 && player.pos.z >= 1060 && player.pos.z <= 1095);
    if (inIslandDock) {
      activeDeckAction = 'ferry_to_mainland';
      setDeckPrompt('[E]', 'CENTRE ISLAND FERRY DOCK');
      return;
    }
    const dHanlansDock = Math.hypot(player.pos.x - (-720), player.pos.z - 1090);
    const inHanlansDock = dHanlansDock < 28 || (player.pos.x >= -745 && player.pos.x <= -695 && player.pos.z >= 1055 && player.pos.z <= 1125);
    if (inHanlansDock) {
      activeDeckAction = 'ferry_from_hanlans';
      setDeckPrompt('[E]', 'HANLAN\'S POINT FERRY DOCK');
      return;
    }
    const dWardsDock = Math.hypot(player.pos.x - 1140, player.pos.z - 1180);
    const inWardsDock = dWardsDock < 28 || (player.pos.x >= 1115 && player.pos.x <= 1165 && player.pos.z >= 1145 && player.pos.z <= 1215);
    if (inWardsDock) {
      activeDeckAction = 'ferry_from_wards';
      setDeckPrompt('[E]', 'WARD\'S ISLAND FERRY DOCK');
      return;
    }
    // Billy Bishop Airport Ferry (Western Gap Channel: Bathurst Quay <-> Island Airport)
    const dAirportMain = Math.hypot(player.pos.x - (-1060), player.pos.z - 702);
    const inAirportMain = dAirportMain < 24 || (player.pos.x >= -1076 && player.pos.x <= -1044 && player.pos.z >= 668 && player.pos.z <= 718);
    if (inAirportMain) {
      activeDeckAction = 'airport_ferry_to_island';
      setDeckPrompt('[E]', 'AIRPORT FERRY TO ISLAND');
      return;
    }
    const dAirportIsland = Math.hypot(player.pos.x - (-1060), player.pos.z - 870);
    const inAirportIsland = dAirportIsland < 24 || (player.pos.x >= -1076 && player.pos.x <= -1044 && player.pos.z >= 848 && player.pos.z <= 900);
    if (inAirportIsland) {
      activeDeckAction = 'airport_ferry_to_mainland';
      setDeckPrompt('[E]', 'AIRPORT FERRY TO MAINLAND');
      return;
    }
    if (ferryPanel.open && dMainDock > 32 && dArchDock > 34 && dHanlansDock > 34 && dWardsDock > 34) {
      closeFerryPanel();
    }
  }

  // Gibraltar Point Lighthouse Catwalk Gallery (Catwalk at y = 25.2m)
  if (feet > 20.0 && feet < 32.0) {
    const dLhCatwalk = Math.hypot(player.pos.x - (-480), player.pos.z - 1520);
    if (dLhCatwalk < 4.8) {
      activeDeckAction = 'descend_lighthouse';
      setDeckPrompt('[E]', 'DESCEND LIGHTHOUSE');
      return;
    }
  }

  if (!city.cnElevator) return;
  const elevPos = city.cnElevator.pos;
  const dElev = Math.hypot(player.pos.x - elevPos.x, player.pos.z - elevPos.z);
  const elevCallR = (elevPos.shaftR || 2.35) + 1.9;

  // Ground: the cab doors or the pavilion entrance
  if (feet < 20) {
    const dPav = Math.hypot(player.pos.x - city.cnElevator.entrancePavilion.doorX, player.pos.z - city.cnElevator.entrancePavilion.doorZ);
    if (dElev < elevCallR || dPav < 4.5) {
      activeDeckAction = 'elevator';
      setDeckPrompt('[E]', 'CN TOWER ELEVATOR');
      return;
    }
    // Only auto-close if player has walked well away from the elevator entrance (> 8m)
    if (dElev > 8.0 && dPav > 8.0) {
      closeElevatorPanel();
    }
  }

  if (feet > 200) {
    state.onObservationDeck = true;
    state.deckFloor = feet > 356.0 ? 4 : (feet > 351.0 ? 3 : (feet > 345.0 ? 2 : 1));

    hideGlassFloorIndicator();

    if (dElev < elevCallR && [342, 348, 354, 358.6].some(y => Math.abs(feet - y) < 0.8)) {
      activeDeckAction = 'elevator';
      setDeckPrompt('[E]', 'CN TOWER ELEVATOR');
      return;
    }
    // Only auto-close if player has walked away (> 8m)
    if (dElev > 8.0) {
      closeElevatorPanel();
    }

    if (state.deckFloor === 4) {
      hideDeckPrompt();
      return;
    }

    if (state.deckFloor === 2 && city.cnElevator.viewfinders && !state.telescopeActive) {
      for (let i = 0; i < city.cnElevator.viewfinders.length; i++) {
        const vf = city.cnElevator.viewfinders[i];
        const dVf = Math.hypot(player.pos.x - vf.worldX, player.pos.z - vf.worldZ);
        if (dVf < 2.5) {
          activeDeckAction = { type: 'telescope', vf };
          setDeckPrompt('[E]', `TELESCOPE: ${vf.name}`);
          return;
        }
      }
    }

    if (state.deckFloor === 2 && !state.skyShowdownActive && city.cnElevator.terminal) {
      const term = city.cnElevator.terminal;
      const dTerm = Math.hypot(player.pos.x - term.x, player.pos.z - term.z);
      if (dTerm < 2.6) {
        activeDeckAction = 'start_showdown';
        setDeckPrompt('[G]', 'SKY SHOWDOWN');
        return;
      }
    }
  } else {
    state.onObservationDeck = false;
    hideGlassFloorIndicator();
  }

  hideDeckPrompt();
}

function enterUnionPortalTunnel() {
  const ub = (city && city.subway && city.subway.unionStreetcarLoop) || (city && city.streetcarNetwork && city.streetcarNetwork.unionLoop);
  if (!ub) return false;
  if (streetcarPanel.open) closeStreetcarPanel();
  player.pos.set(ub.x + 1.5, ub.y + EYE_HEIGHT, ub.exitZ + 2.0);
  player.velocity.set(0, 0, 0);
  player.yaw = 0; // facing north toward the Line 1 Union Subway corridor!
  player.pitch = 0;
  camera.rotation.order = 'YXZ';
  camera.rotation.y = player.yaw;
  camera.rotation.x = 0;
  state.isUnderground = true;
  syncSceneFog();
  if (audio && audio.playPrestoChime) audio.playPrestoChime();
  else if (audio && audio.playPickup) audio.playPickup();
  if (typeof showAnnouncement === 'function') {
    showAnnouncement('🚊 UNION UNDERGROUND STREETCAR LOOP · WALK NORTH FOR LINE 1 SUBWAY', 2600);
  }
  return true;
}

function handleDeckAction() {
  if (!activeDeckAction) return false;
  if (
    activeDeckAction === 'ferry_to_island' ||
    activeDeckAction === 'ferry_to_mainland' ||
    activeDeckAction === 'ferry_from_hanlans' ||
    activeDeckAction === 'ferry_from_wards'
  ) {
    if (ferryPanel.open) closeFerryPanel();
    else openFerryPanel();
    return true;
  }
  if (activeDeckAction === 'airport_ferry_to_island') {
    startFerryRide('airport_to_island');
    return true;
  }
  if (activeDeckAction === 'airport_ferry_to_mainland') {
    startFerryRide('airport_to_mainland');
    return true;
  }
  if (activeDeckAction === 'board_porter_flight') {
    startPorterFlight('window');
    return true;
  }
  if (activeDeckAction === 'land_porter_flight') {
    landPorterFlight();
    return true;
  }
  if (activeDeckAction && activeDeckAction.type === 'board_streetcar') {
    boardStreetcar(activeDeckAction.sc);
    return true;
  }
  if (activeDeckAction === 'enter_union_portal') {
    return enterUnionPortalTunnel();
  }
  if (activeDeckAction === 'exit_union_portal') {
    const qqPortal = city && city.streetcarNetwork && city.streetcarNetwork.portal;
    if (qqPortal && qqPortal.entranceX !== undefined) {
      const fx = qqPortal.fx || 0, fz = qqPortal.fz || -1;
      player.pos.set(qqPortal.entranceX - fx * 3.0, 1.7, qqPortal.entranceZ - fz * 3.0);
      player.velocity.set(0, 0, 0);
      player.yaw = Math.atan2(-fx, -fz) + Math.PI;
      state.isUnderground = false;
      syncSceneFog();
      camera.rotation.order = 'YXZ';
      camera.rotation.y = player.yaw;
      camera.rotation.x = 0;
      return true;
    }
  }
  if (activeDeckAction && activeDeckAction.type === 'open_streetcar_panel') {
    if (streetcarPanel.open) closeStreetcarPanel();
    else openStreetcarPanel({ atUnionLoop: !!activeDeckAction.atUnionLoop, routeId: activeDeckAction.routeId });
    return true;
  }
  if (activeDeckAction && activeDeckAction.type === 'hail_beck_taxi') {
    if (taxiPanel.open) closeTaxiPanel();
    else openTaxiPanel(activeDeckAction.stand);
    return true;
  }
  if (activeDeckAction === 'disembark_streetcar') {
    disembarkStreetcar();
    return true;
  }
  if (activeDeckAction === 'speakers_corner') {
    state.health = Math.min(state.maxHealth, state.health + 35);
    state.armor = Math.min(state.maxArmor, state.armor + 35);
    updateHUDHealth();
    audio.playPickup();
    const quotes = [
      '📹 SPEAKERS CORNER: "299 Queen West forever!" (+35 HP)',
      '📹 SPEAKERS CORNER: "Why does the 504 King always bunch up in threes?!" (+35 HP)',
      '📹 SPEAKERS CORNER: "Shoutout to the raccoons of Kensington Market!" (+35 HP)'
    ];
    showAnnouncement(quotes[Math.floor(Math.random() * quotes.length)], 3200);
    return true;
  }
  if (activeDeckAction === 'roundhouse_whistle') {
    if (audio && audio.playFerryHorn) audio.playFerryHorn();
    createFireworkBurst(player.pos.x, player.pos.y + 12, player.pos.z);
    return true;
  }
  if (activeDeckAction === 'rogers_dome_toggle') {
    if (city && city.rogersCentreDome) {
      city.rogersCentreDome.toggleRoof();
      if (audio && audio.playHomeRunHorn) audio.playHomeRunHorn();
      createFireworkBurst(-485, 45, 235);
    }
    return true;
  }
  if (activeDeckAction === 'berczy_dog_fountain') {
    if (audio && audio.playCoinSplash) audio.playCoinSplash();
    state.health = Math.min(state.maxHealth, state.health + 25);
    updateHUDHealth();
    return true;
  }
  if (activeDeckAction === 'st_lawrence_peameal') {
    if (audio && audio.playSizzle) audio.playSizzle();
    state.health = state.maxHealth;
    state.armor = state.maxArmor;
    state.peamealBoostTimer = 30.0;
    updateHUDHealth();
    return true;
  }
  if (activeDeckAction === 'climb_lighthouse') {
    player.pos.set(-480, 25.2 + EYE_HEIGHT, 1517.5);
    player.velocity.set(0, 0, 0);
    player.yaw = Math.PI;
    if (audio && audio.playElevatorDing) audio.playElevatorDing();
    return true;
  }
  if (activeDeckAction === 'descend_lighthouse') {
    player.pos.set(-480, 0.55 + EYE_HEIGHT, 1514.0);
    player.velocity.set(0, 0, 0);
    player.yaw = 0;
    return true;
  }
  // TTC Line 1 Subway System Interactions
  if (typeof activeDeckAction === 'string' && activeDeckAction.startsWith('enter_subway_')) {
    const raw = activeDeckAction.replace('enter_subway_', '');
    const parts = raw.split(':');
    const stId = parts[0];
    const entIdx = parts.length > 1 ? parseInt(parts[1], 10) : 0;
    const stations = (city && city.subway && city.subway.stations) ? city.subway.stations : [];
    const stIdx = stations.findIndex(s => s.id === stId);
    const st = stIdx >= 0 ? stations[stIdx] : null;
    if (st) {
      if (audio && audio.playPrestoChime) audio.playPrestoChime();
      else if (audio && audio.playPickup) audio.playPickup();
      const ents = (st.entrances && st.entrances.length) ? st.entrances : [];
      const ent = ents[entIdx] || null;
      if (ent && ent.id === 'front') {
        player.pos.set(ent.portalX, city.subway.platformY + EYE_HEIGHT, ent.portalZ);
        player.yaw = Math.PI * 0.72;
      } else {
        player.pos.set(st.x, city.subway.platformY + EYE_HEIGHT, st.z);
        player.yaw = Math.PI / 2;
      }
      player.velocity.set(0, 0, 0);
      player.pitch = 0;
      camera.rotation.order = 'YXZ';
      camera.rotation.y = player.yaw;
      camera.rotation.x = 0;
      state.isUnderground = true;
      syncSceneFog();

      // Ensure the Line 1 subway train is at this station with doors open ready to board!
      if (city.subway.state) {
        const tState = city.subway.state;
        tState.currentStopIdx = stIdx;
        tState.nextStopIdx = (stIdx + 1) % stations.length;
        tState.isStopped = true;
        tState.doorsOpen = true;
        tState.stopTimer = 8.5;
        tState.progress = 0;
        tState.x = st.x - 7.4;
        tState.z = st.z;
        tState.heading = Math.PI;
        if (city.subway.train) {
          city.subway.train.position.set(tState.x, tState.y, tState.z);
          city.subway.train.rotation.y = 0;
        }
      }
      return true;
    }
  }
  if (typeof activeDeckAction === 'string' && activeDeckAction.startsWith('exit_subway_')) {
    const raw = activeDeckAction.replace('exit_subway_', '');
    const parts = raw.split(':');
    const stId = parts[0];
    const entIdx = parts.length > 1 ? parseInt(parts[1], 10) : 0;
    const st = (city && city.subway && city.subway.stations) ? city.subway.stations.find(s => s.id === stId) : null;
    if (st) {
      const ents = (st.entrances && st.entrances.length) ? st.entrances : [];
      const ent = ents[entIdx] || st;
      player.pos.set(ent.streetX, 1.7, ent.streetZ);
      player.velocity.set(0, 0, 0);
      state.isUnderground = false;
      syncSceneFog();
      return true;
    }
  }
  if (activeDeckAction === 'board_subway_train') {
    return boardSubwayTrain();
  }
  if (activeDeckAction === 'disembark_subway_train') {
    return disembarkSubwayTrain();
  }
  if (activeDeckAction === 'elevator') {
    if (elevatorPanel.open) closeElevatorPanel();
    else openElevatorPanel();
    return true;
  }
  if (activeDeckAction.type === 'telescope') {
    enterTelescope(activeDeckAction.vf);
    return true;
  }
  return false;
}

function handleTelescopeAction() {
  if (state.telescopeActive) {
    exitTelescope();
    return true;
  }
  if (activeDeckAction && activeDeckAction.type === 'telescope') {
    enterTelescope(activeDeckAction.vf);
    return true;
  }
  return false;
}

function enterTelescope(vf) {
  state.telescopeActive = true;
  state.telescopeTarget = vf;
  state.telescopeZoomIndex = 0;
  state.telescopeBaseYaw = vf.yaw;
  state.telescopeBasePitch = vf.pitch;
  state.telescopeOffsetYaw = 0;
  state.telescopeOffsetPitch = 0;

  player.yaw = vf.yaw;
  player.pitch = vf.pitch;

  audio.playTelescopeClick();
  document.body.classList.add('telescope-mode');

  const overlay = document.getElementById('telescope-overlay');
  if (overlay) {
    overlay.classList.remove('hidden');
    const nameEl = document.getElementById('telescope-name');
    const descEl = document.getElementById('telescope-desc');
    const dirEl = document.getElementById('telescope-dir');
    if (nameEl) nameEl.innerText = vf.name;
    if (descEl) descEl.innerText = vf.desc;
    if (dirEl) dirEl.innerText = `🔭 LOOKOUT VISTA • ${vf.id.toUpperCase()}`;
  }

  updateTelescopeButtons();
  updateTelescopeTelemetry();
}

function exitTelescope() {
  if (!state.telescopeActive) return;
  state.telescopeActive = false;
  state.telescopeTarget = null;
  audio.playTelescopeClick();
  document.body.classList.remove('telescope-mode');

  const overlay = document.getElementById('telescope-overlay');
  if (overlay) overlay.classList.add('hidden');
}

function setTelescopeZoom(index) {
  if (!state.telescopeActive) return;
  state.telescopeZoomIndex = Math.max(0, Math.min(state.telescopeZooms.length - 1, index));
  audio.playTelescopeClick();
  updateTelescopeButtons();
  updateTelescopeTelemetry();
}

function cycleTelescopeZoom(dir = 1) {
  if (!state.telescopeActive) return;
  const count = state.telescopeZooms.length;
  state.telescopeZoomIndex = (state.telescopeZoomIndex + dir + count) % count;
  audio.playTelescopeClick();
  updateTelescopeButtons();
  updateTelescopeTelemetry();
}

function updateTelescopeButtons() {
  for (let i = 0; i < 3; i++) {
    const btn = document.getElementById(`tele-zoom-btn-${i}`);
    if (btn) {
      if (i === state.telescopeZoomIndex) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    }
  }
  const zoomLabel = document.getElementById('tele-zoom-label');
  if (zoomLabel) {
    zoomLabel.innerText = `MAGNIFICATION: ${state.telescopeZooms[state.telescopeZoomIndex].label}`;
  }
}

function updateTelescopeTelemetry() {
  const compassEl = document.getElementById('tele-compass');
  if (compassEl) {
    let deg = Math.round(((-player.yaw * 180 / Math.PI) % 360 + 360) % 360);
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const dirIdx = Math.round(deg / 22.5) % 16;
    compassEl.innerText = `🧭 BEARING: ${deg}° ${dirs[dirIdx]}`;
  }
}

function updateTelescope(dt) {
  const targetFov = state.telescopeActive
    ? state.telescopeZooms[state.telescopeZoomIndex].fov
    : 78;
  if (Math.abs(camera.fov - targetFov) > 0.1) {
    camera.fov += (targetFov - camera.fov) * Math.min(1, 14 * dt);
    camera.updateProjectionMatrix();
  }
}

function updateRotatingRestaurant(dt) {
  if (!city || !city.cnElevator || !city.cnElevator.rotatingRestaurantRing || !city.landmarks || !city.landmarks.cnTower) return;
  const rotSpeed = 0.035; // gentle, elegant restaurant rotation (~1.5 deg/sec)
  const dRot = rotSpeed * dt;
  city.cnElevator.rotatingRestaurantRing.rotation.y += dRot;

  const cx = city.landmarks.cnTower[0];
  const cz = city.landmarks.cnTower[1];
  const cosA = Math.cos(dRot);
  const sinA = Math.sin(dRot);

  // Helper to rotate a position on the revolving outer dining ring (r in [11.0, 23.2])
  function rotateOnPlatform(pos) {
    const dx = pos.x - cx;
    const dz = pos.z - cz;
    const r = Math.hypot(dx, dz);
    if (r >= 11.0 && r <= 23.2) {
      pos.x = cx + (dx * cosA + dz * sinA);
      pos.z = cz + (-dx * sinA + dz * cosA);
      return true;
    }
    return false;
  }

  // 1. If player is on Level 3 (354m) on the revolving outer dining ring, carry them along!
  if (player.pos.y > 351.0 && !state.inElevator) {
    if (rotateOnPlatform(player.pos)) {
      player.yaw += dRot;
    }
  }

  // 2. Rotate enemies and bosses standing on the revolving outer ring
  if (Array.isArray(enemies)) {
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      if (!e || e.isDead || !e.rig || !e.rig.root) continue;
      const ePos = e.rig.root.position;
      if (ePos.y > 351.0) {
        if (rotateOnPlatform(ePos)) {
          if (e.rig.root.rotation) e.rig.root.rotation.y += dRot;
        }
      }
    }
  }

  // 3. Rotate loot pickups on the revolving outer ring
  if (Array.isArray(pickups)) {
    for (let i = 0; i < pickups.length; i++) {
      const p = pickups[i];
      const pNode = p && (p.group || p.mesh);
      if (!pNode || p.collected) continue;
      const pPos = pNode.position;
      if (pPos.y > 351.0) {
        if (rotateOnPlatform(pPos)) {
          pNode.rotation.y += dRot;
        }
      }
    }
  }
}

window.setTelescopeZoom = setTelescopeZoom;
window.exitTelescope = exitTelescope;

// ----------------------------------------------------------------------------
// CN TOWER SKY SHOWDOWN MINI-GAME
// ----------------------------------------------------------------------------
let deckEnemies = [];
let showdownBossRef = null;

function handleShowdownAction() {
  if (activeDeckAction === 'start_showdown') {
    startSkyShowdown();
    return true;
  }
  return false;
}

function startSkyShowdown() {
  state.skyShowdownActive = true;
  state.skyShowdownWave = 1;
  state.skyShowdownCleared = false;
  audio.playShowdownAlert();

  const hud = document.getElementById('sky-showdown-hud');
  if (hud) hud.classList.remove('hidden');

  showAnnouncement('🚨 SECURITY ALERT: SKY SHOWDOWN COMMENCED! DEFEND THE CN TOWER! 🚨', 4000);
  spawnShowdownWave(1);
}

function spawnShowdownWave(waveNum) {
  state.skyShowdownWave = waveNum;
  deckEnemies = [];

  const waveTag = document.getElementById('showdown-wave-tag');
  const subEl = document.getElementById('showdown-sub');
  const countEl = document.getElementById('showdown-count');
  const bossWrap = document.getElementById('sky-boss-bar-wrap');
  if (bossWrap) bossWrap.classList.add('hidden');

  if (waveTag) waveTag.innerText = `WAVE ${waveNum} / 3`;

  if (waveNum === 1) {
    if (subEl) subEl.innerText = 'LEVEL 2: LOOKOUT DECK DEFENSE';
    if (countEl) countEl.innerText = '3 INTRUDERS REMAINING';
    // Spawn 3 brawlers on Floor 2 around the lookout deck where showdown starts
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 + 0.8;
      const r = 16.5;
      spawnDeckFighter(348.0, a, r, (i % 3), 'LOOKOUT BRAWLER');
    }
  } else if (waveNum === 2) {
    if (subEl) subEl.innerText = 'LEVEL 1: GLASS FLOOR ASSAULT';
    if (countEl) countEl.innerText = '4 INTRUDERS ON GLASS FLOOR';
    // Spawn 4 brawlers on Floor 1 on the Glass Floor (player descends stairs to fight)
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI * 2) / 4 + 0.3;
      spawnDeckFighter(342.0, a, 13.5, (i % 4), 'GLASS FLOOR INFILTRATOR');
    }
  } else if (waveNum === 3) {
    if (subEl) subEl.innerText = 'APEX MINI-BOSS DUEL';
    if (countEl) countEl.innerText = 'THE SKY APEX BRUTE & 2 ENFORCERS';
    if (bossWrap) bossWrap.classList.remove('hidden');

    // Spawn 2 Elite Enforcers on Floor 2
    spawnDeckFighter(348.0, 0.8, 16.0, 1, 'ELITE SKY ENFORCER');
    spawnDeckFighter(348.0, 2.4, 16.0, 2, 'ELITE SKY ENFORCER');

    // Spawn The Sky Apex Brute (Mini-Boss)
    spawnDeckFighter(348.0, 3.8, 15.5, 3, 'THE SKY APEX BRUTE', true);
  }
}

function spawnDeckFighter(floorY, angle, radius, archIdx, name, isBoss = false) {
  if (!city || !city.landmarks || !city.landmarks.cnTower) return;
  const cx = city.landmarks.cnTower[0] + Math.cos(angle) * radius;
  const cz = city.landmarks.cnTower[1] + Math.sin(angle) * radius;

  const enemyObj = spawnEnemy(cx, cz, archIdx, isBoss, name);
  enemyObj.isDeckEnemy = true;
  enemyObj.deckFloorY = floorY;
  enemyObj.isSkyBoss = isBoss;

  if (enemyObj.rig && enemyObj.rig.root) {
    enemyObj.rig.root.position.y = floorY;
    if (isBoss) {
      enemyObj.rig.root.scale.multiplyScalar(1.25);
      enemyObj.maxHp = 420;
      enemyObj.hp = 420;
      enemyObj.damage = 25;
      enemyObj.rig.updateNameplate(420, 420, true);
      showdownBossRef = enemyObj;
      const bossBar = document.getElementById('sky-boss-bar-fill');
      if (bossBar) bossBar.style.width = '100%';
    }
  }

  deckEnemies.push(enemyObj);
}

function onDeckEnemyDefeated(enemy) {
  const idx = deckEnemies.indexOf(enemy);
  if (idx >= 0) deckEnemies.splice(idx, 1);

  const aliveDeck = deckEnemies.filter(e => !e.isDead && !e.isKnockedOut);
  const countEl = document.getElementById('showdown-count');
  if (countEl) {
    countEl.innerText = `${aliveDeck.length} INTRUDERS REMAINING`;
  }

  if (enemy.isSkyBoss) {
    const bossWrap = document.getElementById('sky-boss-bar-wrap');
    if (bossWrap) bossWrap.classList.add('hidden');
    showdownBossRef = null;
  }

  if (aliveDeck.length === 0 && state.skyShowdownActive) {
    if (state.skyShowdownWave === 1) {
      showAnnouncement('⚡ WAVE 1 CLEARED! DESCEND TO LEVEL 1 TO DEFEND THE GLASS FLOOR! ⚡', 3500);
      setTimeout(() => spawnShowdownWave(2), 2500);
    } else if (state.skyShowdownWave === 2) {
      showAnnouncement('⚠️ WAVE 2 CLEARED! ASCEND TO LEVEL 2 FOR THE APEX MINI-BOSS DUEL! ⚠️', 3500);
      setTimeout(() => spawnShowdownWave(3), 2800);
    } else if (state.skyShowdownWave === 3) {
      // VICTORY!
      state.skyShowdownActive = false;
      state.skyShowdownCleared = true;
      audio.playShowdownVictory();

      state.score += 5000;
      updateHUDScore();

      showAnnouncement('🏆 CN TOWER SKY SHOWDOWN CHAMPION! TOWER SECURED! 🏆', 6000);

      const hud = document.getElementById('sky-showdown-hud');
      if (hud) hud.classList.add('hidden');

      // Launch spectacular celebration fireworks outside CN Tower windows!
      triggerDeckFireworks();

      // Spawn Golden Victory Trophy Crate on Floor 2
      spawnGoldenSkyCrate();
    }
  }
}

function spawnGoldenSkyCrate() {
  if (!city || !city.landmarks || !city.landmarks.cnTower) return;
  const cx = city.landmarks.cnTower[0] - 8.5;
  const cz = city.landmarks.cnTower[1];
  const goldCrateMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 1.6, 1.6),
    new THREE.MeshStandardMaterial({
      color: 0xffb703,
      emissive: 0xffaa00,
      emissiveIntensity: 0.8,
      metalness: 0.95,
      roughness: 0.15
    })
  );
  goldCrateMesh.position.set(cx, 348.0 + 0.8, cz);
  scene.add(goldCrateMesh);

  crates.push({
    mesh: goldCrateMesh,
    loot: 'SLAM',
    desc: '🏆 GOLDEN SKY APEX TROPHY • CANADIAN BERSERK!',
    hp: 50,
    destroyed: false,
    isSkyGoldenCrate: true
  });
}

// ----------------------------------------------------------------------------
// CELEBRATION FIREWORKS OVER DOWNTOWN TORONTO
// ----------------------------------------------------------------------------
const deckFireworks = [];

function triggerDeckFireworks() {
  if (!city || !city.landmarks || !city.landmarks.cnTower) return;
  const cx = city.landmarks.cnTower[0];
  const cz = city.landmarks.cnTower[1];

  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const a = Math.random() * Math.PI * 2;
      const r = 35.0 + Math.random() * 25.0;
      const y = 338.0 + Math.random() * 30.0;
      const fx = cx + Math.cos(a) * r;
      const fz = cz + Math.sin(a) * r;
      createFireworkBurst(fx, y, fz);
    }, i * 350);
  }
}

let _fireworkGeo = null;
const _fireworkMatCache = {};
const _fireworkPool = [];
const MAX_FIREWORKS = 360;

function createFireworkBurst(x, y, z) {
  audio.playFireworks();
  const colors = [0x38bdf8, 0xef4444, 0xfacc15, 0x4ade80, 0xa855f7, 0xf43f5e];
  const color = colors[Math.floor(Math.random() * colors.length)];
  if (!_fireworkGeo) _fireworkGeo = new THREE.SphereGeometry(0.3, 6, 6);
  if (!_fireworkMatCache[color]) {
    _fireworkMatCache[color] = new THREE.MeshBasicMaterial({ color, fog: false });
  }
  const mat = _fireworkMatCache[color];
  const count = 45;
  const maxAdd = Math.max(0, MAX_FIREWORKS - deckFireworks.length);
  const spawnCount = Math.min(count, maxAdd);

  for (let i = 0; i < spawnCount; i++) {
    let p = _fireworkPool.pop();
    if (!p) {
      p = {
        mesh: new THREE.Mesh(_fireworkGeo, mat),
        vel: new THREE.Vector3(),
        life: 1.2,
        maxLife: 1.2
      };
    } else {
      p.mesh.material = mat;
    }
    p.mesh.visible = true;
    p.mesh.position.set(x, y, z);
    p.mesh.scale.set(1, 1, 1);
    if (!p.mesh.parent) scene.add(p.mesh);

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const speed = 12.0 + Math.random() * 16.0;
    p.vel.set(
      speed * Math.sin(phi) * Math.cos(theta),
      speed * Math.cos(phi),
      speed * Math.sin(phi) * Math.sin(theta)
    );
    p.life = 1.2;
    p.maxLife = 1.2;
    deckFireworks.push(p);
  }
}

function updateFireworks(dt) {
  const damp = Math.pow(0.97, Math.max(0.25, dt * 60));
  for (let i = deckFireworks.length - 1; i >= 0; i--) {
    const p = deckFireworks[i];
    p.life -= dt;
    if (p.life <= 0) {
      p.mesh.visible = false;
      deckFireworks.splice(i, 1);
      if (_fireworkPool.length < MAX_FIREWORKS) _fireworkPool.push(p);
      else scene.remove(p.mesh);
      continue;
    }
    p.mesh.position.addScaledVector(p.vel, dt);
    p.vel.y -= 9.8 * dt; // gravity
    p.vel.multiplyScalar(damp); // frame-rate independent air resistance
    const scale = p.life / p.maxLife;
    p.mesh.scale.set(scale, scale, scale);
  }
}

// ============================================================================
// CONTROLS & POINTER LOCK MANAGEMENT (NEVER TRAPS CURSOR!)
// ============================================================================
const keys = {};
let mouseSensitivity = IS_WINDOWS ? 0.0020 : 0.0024;
try {
  const savedSens = parseFloat(localStorage.getItem('fod_sens') || '');
  if (Number.isFinite(savedSens) && savedSens >= 0.0006 && savedSens <= 0.008) mouseSensitivity = savedSens;
} catch (_) { }

// Request Pointer Lock with unadjustedMovement on Windows Chrome/Edge (bypasses erratic Windows touchpad acceleration!)
function requestSafePointerLock(el) {
  if (!el || !el.requestPointerLock) return;
  try {
    const res = el.requestPointerLock({ unadjustedMovement: true });
    if (res && typeof res.catch === 'function') {
      res.catch(() => { try { el.requestPointerLock(); } catch (_) { } });
    }
  } catch (_) {
    try { el.requestPointerLock(); } catch (_) { }
  }
}

let _dragLooking = false;
let _dragMoved = 0;
let _lastDragMoved = 0;
let _dragLastX = 0;
let _dragLastY = 0;
let _touchLookId = null;
let _touchMoved = 0;
let _touchLastX = 0;
let _touchLastY = 0;

function applyLookDelta(dx, dy, scale = 1.0) {
  // Reject bogus Windows 11 Precision Touchpad pointer-lock jump spikes (>160px in a single event)
  if (Math.abs(dx) > 160 || Math.abs(dy) > 160) return;
  const cx = Math.max(-65, Math.min(65, dx));
  const cy = Math.max(-65, Math.min(65, dy));
  const s = mouseSensitivity * scale;
  if (state.telescopeActive) {
    const zoomRatio = (camera.fov / 78);
    const ts = s * zoomRatio * 0.9;
    state.telescopeOffsetYaw = Math.max(-0.65, Math.min(0.65, state.telescopeOffsetYaw - cx * ts));
    state.telescopeOffsetPitch = Math.max(-0.45, Math.min(0.35, state.telescopeOffsetPitch - cy * ts));
    player.yaw = state.telescopeBaseYaw + state.telescopeOffsetYaw;
    player.pitch = state.telescopeBasePitch + state.telescopeOffsetPitch;
    updateTelescopeTelemetry();
    return;
  }
  player.yaw -= cx * s;
  player.pitch -= cy * s;
  player.pitch = Math.max(-Math.PI / 2.3, Math.min(Math.PI / 2.3, player.pitch));
}

// Pointer Lock Change Listener
document.addEventListener('pointerlockchange', () => {
  state.isPointerLocked = (document.pointerLockElement === container);
  const tag = document.getElementById('mouse-status-tag');

  if (state.isPointerLocked) {
    tag.innerText = 'MOUSE: LOCKED (FPS)';
    tag.className = 'tag tag-green';
  } else {
    tag.innerText = 'MOUSE: UNLOCKED';
    tag.className = 'tag tag-dim';
  }

  // When pointer lock is lost in mouse-look mode (e.g. user pressed Esc), pause the game
  // (unless the elevator, ferry, taxi, or streetcar panel is intentionally open for destination selection)
  if (!state.isPointerLocked && state.inGame && !state.freeMouseMode && !state.isDead && !state.isPaused && !elevatorPanel.open && !ferryPanel.open && !taxiPanel.open && !streetcarPanel.open) {
    pauseGame();
  }
});

// Canvas Mousedown / Drag-Look / Punch: in Free Mouse Mode, left-or-right drag looks around cleanly on laptop trackpads; quick tap punches!
container.addEventListener('mousedown', (e) => {
  if (!state.inGame || state.isPaused || state.isDead || elevatorPanel.open || ferryPanel.open || taxiPanel.open || streetcarPanel.open) return;
  if (e.target && e.target.closest && e.target.closest('button, input, select, a, #top-bar, #bottom-hud, .overlay, #deck-action-prompt')) return;
  if (state.freeMouseMode && (e.button === 0 || e.button === 2)) {
    _dragLooking = true;
    _dragMoved = 0;
    _dragLastX = e.clientX;
    _dragLastY = e.clientY;
    return;
  }
  if (e.button === 0) {
    // If near the active mission box, instantly crack it open!
    if (missionState.active && missionState.state === 'active' && missionState.boxObj) {
      const dBox = Math.hypot(missionState.pos.x - player.pos.x, missionState.pos.z - player.pos.z);
      if (dBox <= 6.5) {
        completeMission();
        return;
      }
    }
    triggerAttack();
  }
});

window.addEventListener('mouseup', (e) => {
  if (!_dragLooking) return;
  _lastDragMoved = _dragMoved;
  const wasQuickTap = (_dragMoved < 6 && e.button === 0);
  _dragLooking = false;
  if (wasQuickTap && state.inGame && !state.isPaused && !state.isDead && !state.telescopeActive) {
    if (missionState.active && missionState.state === 'active' && missionState.boxObj) {
      const dBox = Math.hypot(missionState.pos.x - player.pos.x, missionState.pos.z - player.pos.z);
      if (dBox <= 6.5) { completeMission(); return; }
    }
    triggerAttack();
  }
});

container.addEventListener('click', (e) => {
  if (!state.inGame || state.isPaused || state.isDead || elevatorPanel.open || ferryPanel.open || taxiPanel.open || streetcarPanel.open) return;
  if (state.telescopeActive) {
    if (!e.target.closest('.telescope-card') && !e.target.closest('.telescope-telemetry-top')) {
      cycleTelescopeZoom(1);
    }
    return;
  }
  if (state.freeMouseMode) return;
  if (e.button === 0 && state.attackTimer <= 0) {
    triggerAttack();
  }
});

// Native Lenovo Yoga Touchscreen 1-finger drag-look & tap-to-punch
container.addEventListener('touchstart', (e) => {
  if (!state.inGame || state.isPaused || state.isDead || elevatorPanel.open || ferryPanel.open || taxiPanel.open || streetcarPanel.open) return;
  if (e.target && e.target.closest && e.target.closest('button, input, select, #top-bar, .overlay')) return;
  if (_touchLookId === null && e.changedTouches && e.changedTouches.length) {
    const t = e.changedTouches[0];
    _touchLookId = t.identifier;
    _touchMoved = 0;
    _touchLastX = t.clientX;
    _touchLastY = t.clientY;
  }
}, { passive: true });

container.addEventListener('touchmove', (e) => {
  if (_touchLookId === null || !state.inGame || state.isPaused || state.isDead) return;
  for (let i = 0; i < e.changedTouches.length; i++) {
    const t = e.changedTouches[i];
    if (t.identifier === _touchLookId) {
      const dx = t.clientX - _touchLastX;
      const dy = t.clientY - _touchLastY;
      _touchLastX = t.clientX;
      _touchLastY = t.clientY;
      _touchMoved += Math.hypot(dx, dy);
      applyLookDelta(dx, dy, 1.45);
      e.preventDefault();
      break;
    }
  }
}, { passive: false });

container.addEventListener('touchend', (e) => {
  if (_touchLookId === null) return;
  for (let i = 0; i < e.changedTouches.length; i++) {
    if (e.changedTouches[i].identifier === _touchLookId) {
      const wasTap = _touchMoved < 8;
      _touchLookId = null;
      if (wasTap && state.inGame && !state.isPaused && !state.isDead && !state.telescopeActive) {
        triggerAttack();
      }
      break;
    }
  }
}, { passive: true });

// Mouse wheel: zoom in telescope, or smooth 2-finger trackpad look without triggering browser back-swipe!
window.addEventListener('wheel', (e) => {
  if (state.telescopeActive) {
    e.preventDefault();
    cycleTelescopeZoom(e.deltaY < 0 ? 1 : -1);
    return;
  }
  if (state.inGame && !state.isPaused && !state.isDead && !elevatorPanel.open && !ferryPanel.open && !taxiPanel.open && !streetcarPanel.open) {
    if (Math.abs(e.deltaX) > 1.5) {
      e.preventDefault();
      applyLookDelta(e.deltaX * 0.45, 0, 1.0);
    }
  }
}, { passive: false });

// Mouse Movement: Rotates camera or swivels telescope (Windows spike-clamped + Free Mouse 1-finger drag!)
document.addEventListener('mousemove', (e) => {
  if (state.isDead || state.isPaused || elevatorPanel.open || ferryPanel.open || taxiPanel.open || streetcarPanel.open) return;
  if (state.telescopeActive) {
    applyLookDelta(e.movementX || 0, e.movementY || 0, 1.0);
    return;
  }
  if (state.isPointerLocked) {
    applyLookDelta(e.movementX || 0, e.movementY || 0, 1.0);
  } else if (state.freeMouseMode && (_dragLooking || e.buttons === 2 || e.buttons === 1)) {
    const dx = _dragLooking ? (e.clientX - _dragLastX) : (e.movementX || 0);
    const dy = _dragLooking ? (e.clientY - _dragLastY) : (e.movementY || 0);
    _dragLastX = e.clientX;
    _dragLastY = e.clientY;
    _dragMoved += Math.hypot(dx, dy);
    if (_dragMoved >= 3 || e.buttons === 2) {
      applyLookDelta(dx, dy, 1.35);
    }
  }
});

// Click listener on observation deck prompt pill
const deckPromptEl = document.getElementById('deck-action-prompt');
if (deckPromptEl) {
  deckPromptEl.style.cursor = 'pointer';
  deckPromptEl.addEventListener('click', (e) => {
    e.stopPropagation();
    if (activeDeckAction) {
      if (activeDeckAction.type === 'telescope') {
        enterTelescope(activeDeckAction.vf);
      } else if (activeDeckAction === 'start_showdown') {
        startSkyShowdown();
      } else {
        handleDeckAction();
        if (!state.freeMouseMode && !elevatorPanel.open && !ferryPanel.open && !taxiPanel.open && !streetcarPanel.open && container && container.requestPointerLock && !state.isPointerLocked) {
          requestSafePointerLock(container);
        }
      }
    }
  });
}

// Keyboard - use e.code exclusively to prevent Shift/caps desync
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;

  // Toronto Island Ferry Dock Selector Keyboard Controls
  if (ferryPanel.open) {
    if (e.code.startsWith('Digit') || e.code.startsWith('Numpad')) {
      const numStr = e.code.replace(/\D/g, '') || e.key;
      const keyNum = parseInt(numStr, 10);
      if (!isNaN(keyNum) && keyNum >= 1 && keyNum <= FERRY_DOCKS.length) {
        e.preventDefault();
        e.stopPropagation();
        selectFerryDock(keyNum - 1);
        return;
      }
    }
    if (e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      e.stopPropagation();
      moveFerryHighlight(-1);
      return;
    }
    if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault();
      e.stopPropagation();
      moveFerryHighlight(1);
      return;
    }
    if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      e.stopPropagation();
      selectFerryDock(ferryPanel.highlight);
      return;
    }
    if (e.code === 'Escape' || e.code === 'KeyE') {
      e.preventDefault();
      e.stopPropagation();
      closeFerryPanel();
      return;
    }
    return;
  }

  // Beck Taxi Destination Selector Keyboard Controls
  if (taxiPanel.open) {
    if (e.code.startsWith('Digit') || e.code.startsWith('Numpad')) {
      const numStr = e.code.replace(/\D/g, '') || e.key;
      const keyNum = parseInt(numStr, 10);
      if (!isNaN(keyNum) && keyNum >= 1 && keyNum <= TAXI_DESTINATIONS.length) {
        e.preventDefault();
        e.stopPropagation();
        selectTaxiDest(keyNum - 1);
        return;
      }
    }
    if (e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      e.stopPropagation();
      moveTaxiHighlight(-1);
      return;
    }
    if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault();
      e.stopPropagation();
      moveTaxiHighlight(1);
      return;
    }
    if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      e.stopPropagation();
      selectTaxiDest(taxiPanel.highlight);
      return;
    }
    if (e.code === 'Escape' || e.code === 'KeyE') {
      e.preventDefault();
      e.stopPropagation();
      closeTaxiPanel();
      return;
    }
    return;
  }

  // TTC Streetcar Stop & Route Selector Keyboard Controls
  if (streetcarPanel.open) {
    const rt = getActiveStreetcarRouteObj();
    const stopCount = (rt && rt.namedStops) ? rt.namedStops.length : 0;
    if (e.code.startsWith('Digit') || e.code.startsWith('Numpad')) {
      const numStr = e.code.replace(/\D/g, '') || e.key;
      const keyNum = parseInt(numStr, 10);
      if (!isNaN(keyNum) && keyNum >= 1 && keyNum <= stopCount) {
        e.preventDefault();
        e.stopPropagation();
        selectStreetcarStop(keyNum - 1);
        return;
      }
    }
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      e.preventDefault();
      e.stopPropagation();
      cycleStreetcarRouteTab(-1);
      return;
    }
    if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      e.preventDefault();
      e.stopPropagation();
      cycleStreetcarRouteTab(1);
      return;
    }
    if (e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      e.stopPropagation();
      moveStreetcarHighlight(-1);
      return;
    }
    if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault();
      e.stopPropagation();
      moveStreetcarHighlight(1);
      return;
    }
    if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      e.stopPropagation();
      selectStreetcarStop(streetcarPanel.highlight);
      return;
    }
    if (e.code === 'KeyR' && state.onStreetcar) {
      e.preventDefault();
      e.stopPropagation();
      closeStreetcarPanel();
      reverseActiveStreetcar();
      return;
    }
    if (e.code === 'Escape' || e.code === 'KeyE' || e.code === 'KeyG') {
      e.preventDefault();
      e.stopPropagation();
      closeStreetcarPanel();
      return;
    }
    return;
  }

  // CN Tower Elevator Floor Selector Keyboard Controls
  if (elevatorPanel.open) {
    // Number keys 1-4 directly choose floor
    if (e.code.startsWith('Digit') || e.code.startsWith('Numpad')) {
      const numStr = e.code.replace(/\D/g, '') || e.key;
      const keyNum = parseInt(numStr, 10);
      const stops = elevatorStops();
      if (!isNaN(keyNum) && keyNum >= 1 && keyNum <= stops.length) {
        e.preventDefault();
        e.stopPropagation();
        selectElevatorFloor(keyNum - 1);
        return;
      }
    }
    // Arrow keys or W/S to navigate floors
    if (e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      e.stopPropagation();
      moveElevatorHighlight(-1);
      return;
    }
    if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault();
      e.stopPropagation();
      moveElevatorHighlight(1);
      return;
    }
    // Enter or Space confirms highlighted floor
    if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      e.stopPropagation();
      selectElevatorFloor(elevatorPanel.highlight);
      return;
    }
    // Escape or E closes panel
    if (e.code === 'Escape' || e.code === 'KeyE') {
      e.preventDefault();
      e.stopPropagation();
      closeElevatorPanel();
      return;
    }
    return;
  }

  // Active Telescope hotkeys: Z, +, - for zoom; Esc, E, V to exit
  if (state.telescopeActive) {
    if (e.code === 'KeyZ' || e.code === 'Equal' || e.code === 'NumpadAdd') {
      e.preventDefault();
      cycleTelescopeZoom(1);
      return;
    }
    if (e.code === 'Minus' || e.code === 'NumpadSubtract') {
      e.preventDefault();
      cycleTelescopeZoom(-1);
      return;
    }
    if (e.code === 'Escape' || e.code === 'KeyE' || e.code === 'KeyV') {
      e.preventDefault();
      exitTelescope();
      return;
    }
  }

  // Cheat code: [Shift] + 1 (or '!') triggers Canadian Berserker Mode with full timeout
  if (e.key === '!' || (e.shiftKey && (e.code === 'Digit1' || e.key === '1'))) {
    e.preventDefault();
    state.rage = 100;
    updateRageBar();
    activateBerserkMode();
    showAnnouncement("🍁 CHEAT ACTIVATED: CANADIAN BERSERK MODE! 🍁");
    return;
  }

  // Secret Cheat Code: [Shift] + I teleports directly to the Mainland Ferry Dock (or toggles to Centre Island)
  if (e.shiftKey && (e.code === 'KeyI' || e.key === 'I' || e.key === 'i')) {
    e.preventDefault();
    if (state.telescopeActive) exitTelescope();
    if (elevatorPanel.open) closeElevatorPanel();
    if (state.onFerry) state.onFerry = false;

    const onIslandWorld = (islands && islands.isInsideIslands(player.pos.x, player.pos.z)) || player.pos.z > 840;
    const dMainDock = Math.hypot(player.pos.x - 712, player.pos.z - 318);

    if (onIslandWorld) {
      // Teleport back from Islands Archipelago to Mainland Jack Layton Terminal!
      const mainFloor = (city && city.floorAt) ? city.floorAt(712, 318) : 0.5;
      player.pos.set(712, mainFloor + EYE_HEIGHT, 318);
      player.yaw = -0.35; // facing the ferry slip & boarding gantry
      player.velocity.set(0, 0, 0);
      player.isGrounded = true;
      camera.rotation.order = 'YXZ';
      camera.rotation.y = -0.35;
      camera.rotation.x = 0;
      state.onIsland = false;
      syncSceneFog();
      audio.playFerryHorn();
      showAnnouncement("🏙️ CHEAT: TELEPORTED TO MAINLAND FERRY DOCK (JACK LAYTON TERMINAL)!", 3200);
    } else if (dMainDock < 22) {
      // Already at mainland dock: teleport across to Dedicated Toronto Islands Archipelago!
      ensureIslandsLoaded();
      const islFloor = islands ? islands.floorAt(0, 1200) : 0.55;
      player.pos.set(0, islFloor + EYE_HEIGHT, 1200);
      player.yaw = 0; // facing south down Avenue of the Island
      player.velocity.set(0, 0, 0);
      player.isGrounded = true;
      camera.rotation.order = 'YXZ';
      camera.rotation.y = 0;
      camera.rotation.x = 0;
      state.onIsland = true;
      syncSceneFog();
      audio.playFerryArrival();
      showAnnouncement("🌳 CHEAT: TELEPORTED TO DEDICATED TORONTO ISLANDS ARCHIPELAGO! 🌸\nCentre Island, Olympic, Gibraltar Lighthouse, Airport & Ward's Island!", 4500);
      ensureIslandCitizensPopulated();
    } else {
      // Teleport to Mainland Ferry Dock (Jack Layton Ferry Terminal)
      const mainFloor = (city && city.floorAt) ? city.floorAt(712, 318) : 0.5;
      player.pos.set(712, mainFloor + EYE_HEIGHT, 318);
      player.yaw = -0.35; // facing the ferry slip & boarding gantry
      player.velocity.set(0, 0, 0);
      player.isGrounded = true;
      camera.rotation.order = 'YXZ';
      camera.rotation.y = -0.35;
      camera.rotation.x = 0;
      state.onIsland = false;
      syncSceneFog();
      audio.playFerryHorn();
      showAnnouncement("🚢 CHEAT: TELEPORTED TO MAINLAND FERRY DOCK (JACK LAYTON TERMINAL)!", 3200);
    }
    return;
  }

  // Secret Cheat Code: [Shift] + T teleports directly to the street entrance of a randomly selected TTC Subway Station!
  if (e.shiftKey && (e.code === 'KeyT' || e.key === 'T' || e.key === 't')) {
    e.preventDefault();
    teleportToRandomSubwayEntrance();
    return;
  }

  // Difficulty Hotkeys: [ (BracketLeft) decrease, ] (BracketRight) increase
  if (e.code === 'BracketLeft') {
    e.preventDefault();
    cycleDifficulty(-1);
    return;
  }
  if (e.code === 'BracketRight') {
    e.preventDefault();
    cycleDifficulty(1);
    return;
  }

  // Quick box smash if standing right near the mission container
  if ((e.code === 'KeyF' || e.code === 'KeyE') && missionState.active && missionState.state === 'active' && missionState.boxObj) {
    const dBox = Math.hypot(missionState.pos.x - player.pos.x, missionState.pos.z - player.pos.z);
    if (dBox <= 6.5) {
      completeMission();
      return;
    }
  }

  if (e.code === 'KeyF') triggerAttack();
  if (e.code === 'KeyE') {
    if (handleDeckAction()) {
      e.preventDefault();
      return;
    }
    if (state.unlocked[ATTACKS.KICK.id]) triggerQuickKick();
  }
  if (e.code === 'KeyV') {
    if (state.onPlane && cyclePorterFlightView()) {
      e.preventDefault();
      return;
    }
    if (handleTelescopeAction()) {
      e.preventDefault();
      return;
    }
    if (window.aiCopilot) {
      e.preventDefault();
      window.aiCopilot.toggle();
      return;
    }
  }
  if (e.code === 'KeyC' && state.onPlane) {
    e.preventDefault();
    togglePorterFreePilot();
    return;
  }
  if (e.code === 'KeyN') {
    if (window.aiCopilot && window.aiCopilot.cyclePersona) {
      e.preventDefault();
      window.aiCopilot.cyclePersona();
      return;
    }
  }
  if (e.code === 'KeyB') {
    if (window.aiCopilot && window.aiCopilot.cycleMode) {
      e.preventDefault();
      window.aiCopilot.cycleMode();
      return;
    }
  }
  if (e.code === 'KeyM') {
    e.preventDefault();
    if (audio) audio.toggleMute();
    return;
  }
  if (e.code === 'KeyR') {
    if (state.onStreetcar) {
      e.preventDefault();
      reverseActiveStreetcar();
      return;
    }
  }
  if (e.code === 'KeyG') {
    if (state.onStreetcar || isAtUnionStreetcarLoop() || findNearbyStreetcar(16.0) || findNearbyStreetcarStop(20.0)) {
      e.preventDefault();
      if (streetcarPanel.open) closeStreetcarPanel();
      else openStreetcarPanel();
      return;
    }
    if (handleShowdownAction()) {
      e.preventDefault();
      return;
    }
  }

  if (e.code === 'KeyY') {
    e.preventDefault();
    rallyToSquadMate();
    return;
  }
  if (e.code === 'KeyT' && !e.shiftKey) {
    e.preventDefault();
    launchSquadFlare();
    return;
  }

  if (e.code.startsWith('Digit') && !e.shiftKey) {
    const n = parseInt(e.code.slice(5), 10);
    if (n >= 1 && n <= 4) selectAttackSlot(n);
  }

  if (e.code === 'Escape' || e.code === 'KeyP') {
    e.preventDefault();
    togglePause();
  }
  if (e.code === 'Space') e.preventDefault(); // stop page scroll
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

window.addEventListener('blur', () => {
  for (const k in keys) keys[k] = false;
});

window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  if (state.inGame && !state.isPaused && !(state.freeMouseMode && _lastDragMoved >= 6) && state.unlocked[ATTACKS.KICK.id]) {
    triggerQuickKick();
  }
});

function selectAttackSlot(num) {
  const list = [ATTACKS.JAB, ATTACKS.HOOK, ATTACKS.KICK, ATTACKS.SLAM];
  const target = list[num - 1];
  if (target && state.unlocked[target.id]) {
    state.activeAttack = target;
    updateHUDWeapon();
  }
}

// Pause Management
function pauseGame() {
  state.isPaused = true;
  if (document.pointerLockElement) document.exitPointerLock();

  const overlay = document.getElementById('menu-overlay');
  overlay.classList.remove('hidden');
  document.getElementById('menu-title').innerText = 'GAME PAUSED';
  document.getElementById('menu-subtitle').innerText = 'FIGHTER READY. SELECT MODE TO RESUME:';
  document.getElementById('start-mouse-btn').innerText = 'RESUME GAME (MOUSE LOOK)';
  document.getElementById('start-free-btn').innerText = 'RESUME GAME (FREE MOUSE MODE)';
}

function resumeGame(usePointerLock = true) {
  ensureTrafficLoaded();
  ensureInitialEnemiesLoaded();
  state.isPaused = false;
  state.inGame = true;
  state.freeMouseMode = !usePointerLock;
  const overlay = document.getElementById('menu-overlay');
  if (overlay) overlay.classList.add('hidden');
  state.hasShownSpawnIntro = true;

  try {
    if (usePointerLock && container && container.requestPointerLock) {
      requestSafePointerLock(container);
    } else if (!usePointerLock && document.pointerLockElement && document.exitPointerLock) {
      document.exitPointerLock();
    }
  } catch (err) {
    console.warn('Pointer lock request error:', err);
  }
}

function togglePause() {
  if (state.isPaused) {
    resumeGame(!state.freeMouseMode);
  } else {
    pauseGame();
  }
}

document.getElementById('esc-unlock-btn').addEventListener('click', () => {
  pauseGame();
});

// ============================================================================
// ATTACK & GLORY KILL EXECUTION MECHANICS
// ============================================================================
// Fraction of each attack animation at which the blow actually connects
const IMPACT_FRACTION = { punch: 0.3, heavy: 0.42, kick: 0.4, slam: 0.5 };

function triggerAttack() {
  if (state.attackTimer > 0 || state.isDead || state.isPaused) return;

  // Immediate Mission Crate Hit Check (works anywhere, even in peace sanctuary!)
  if (missionState.active && missionState.state === 'active' && missionState.boxObj) {
    const dBox = Math.hypot(missionState.pos.x - player.pos.x, missionState.pos.z - player.pos.z);
    if (dBox <= 6.5) {
      completeMission();
      state.attackTimer = 0.25;
      state.attackDuration = 0.25;
      state.isAttacking = true;
      state.currentAnimType = 'punch';
      audio.playPunch(1.2, state.isBerserk);
      return;
    }
  }

  // Peace Sanctuary: No fighting allowed against humans at ground level (allowed on observation deck!)
  if (city && city.isInsidePeaceZone(player.pos.x, player.pos.z, player.pos.y)) {
    audio.playPeaceChime?.();
    return;
  }

  // Check Glory Kill Execution on nearby staggered fighter
  if (state.gloryTarget) {
    executeGloryKill(state.gloryTarget);
    return;
  }

  // Airborne + Meteor Slam Unlocked -> METEOR JUMP SLAM!
  if (!player.isGrounded && state.unlocked[ATTACKS.SLAM.id]) {
    executeMeteorSlam();
    return;
  }

  const atk = state.activeAttack;
  state.attackTimer = atk.cooldown;
  state.attackDuration = atk.cooldown;
  state.isAttacking = true;
  state.attackProgress = 0;
  state.currentAnimType = atk.type;
  if (atk.type === 'punch') vm.jabHand = vm.jabHand === 'right' ? 'left' : 'right';

  audio.playPunch(atk.type === 'heavy' ? 1.6 : 1.0, state.isBerserk);
  if (window.multiplayer && window.multiplayer.broadcastAttack) {
    window.multiplayer.broadcastAttack(atk.type);
  }

  // Land the hit on the frame the fist reaches full extension (pause & hitStop aware)
  state.pendingMeleeAttack = atk;
  state.pendingMeleeTimer = atk.cooldown * (IMPACT_FRACTION[atk.type] || 0.35);
}

function triggerQuickKick() {
  if (state.attackTimer > 0 || state.isDead || state.isPaused) return;

  // Immediate Mission Crate Hit Check
  if (missionState.active && missionState.state === 'active' && missionState.boxObj) {
    const dBox = Math.hypot(missionState.pos.x - player.pos.x, missionState.pos.z - player.pos.z);
    if (dBox <= 6.5) {
      completeMission();
      state.attackTimer = 0.32;
      state.attackDuration = 0.32;
      state.isAttacking = true;
      state.currentAnimType = 'kick';
      audio.playPunch(1.4, state.isBerserk);
      return;
    }
  }

  // Peace Sanctuary: No fighting allowed against humans at ground level (allowed on observation deck!)
  if (city && city.isInsidePeaceZone(player.pos.x, player.pos.z, player.pos.y)) {
    audio.playPeaceChime?.();
    return;
  }

  const atk = ATTACKS.KICK;
  state.attackTimer = atk.cooldown;
  state.attackDuration = atk.cooldown;
  state.isAttacking = true;
  state.attackProgress = 0;
  state.currentAnimType = 'kick';

  audio.playPunch(1.4, state.isBerserk);
  if (window.multiplayer && window.multiplayer.broadcastAttack) {
    window.multiplayer.broadcastAttack('kick');
  }

  state.pendingMeleeAttack = atk;
  state.pendingMeleeTimer = atk.cooldown * IMPACT_FRACTION.kick;
}

function executeMeteorSlam() {
  // If near mission box, allow meteor slam even in peace sanctuary to smash the crate
  let allowSlamInPeace = false;
  if (missionState.active && missionState.state === 'active' && missionState.boxObj) {
    const dBox = Math.hypot(missionState.pos.x - player.pos.x, missionState.pos.z - player.pos.z);
    if (dBox <= 8.0) allowSlamInPeace = true;
  }

  if (!allowSlamInPeace && city && city.isInsidePeaceZone(player.pos.x, player.pos.z, player.pos.y)) {
    audio.playPeaceChime?.();
    return;
  }

  const atk = ATTACKS.SLAM;
  state.attackTimer = atk.cooldown;
  state.attackDuration = atk.cooldown;
  state.isAttacking = true;
  state.attackProgress = 0;
  state.currentAnimType = 'slam';

  // Rocket downward with immense slam velocity
  player.velocity.y = -22.0;
  audio.playPunch(2.4, true);
  if (window.multiplayer && window.multiplayer.broadcastAttack) {
    window.multiplayer.broadcastAttack('slam');
  }

  state.pendingSlamImpact = atk;
}

function executeGloryKill(enemy) {
  state.gloryTarget = null;
  state.attackTimer = 0.5;
  state.attackDuration = 0.5;
  state.attackProgress = 0;
  state.isAttacking = true;
  state.currentAnimType = 'heavy';

  audio.playImpact('glory');
  triggerScreenShake(20);

  const pos = enemy.rig ? enemy.rig.root.position : enemy.sprite.position;
  if (enemy.kind === 'snatcher') {
    spawnDebris(pos.x, 1.2, pos.z, 0xc026d3, 50, 11);
  } else {
    spawnDebris(pos.x, 1.2, pos.z, 0x00f0ff, 35, 10);
    spawnDebris(pos.x, 1.2, pos.z, 0xffd700, 25, 9);
  }

  // Guaranteed Health & Shield drops
  state.health = Math.min(state.maxHealth, state.health + 35);
  state.armor = Math.min(state.maxArmor, state.armor + 30);
  updateHUDHealth();

  killEnemy(enemy, true);
}

// Expose combat triggers globally for AI Copilot / Watch AI Mode
window.triggerAttack = triggerAttack;
window.triggerQuickKick = triggerQuickKick;
window.executeMeteorSlam = executeMeteorSlam;
window.executeGloryKill = executeGloryKill;

function checkMeleeHits(atk) {
  let hitSomething = false;
  camera.getWorldDirection(_meleeFwd);

  // Check Active Mission Crate
  if (missionState.active && missionState.state === 'active' && missionState.boxObj) {
    const distToMission = Math.hypot(missionState.pos.x - player.pos.x, missionState.pos.z - player.pos.z);
    if (distToMission <= 6.5) {
      completeMission();
      hitSomething = true;
    }
  }

  // Check Crates
  for (let i = 0; i < crates.length; i++) {
    const crate = crates[i];
    if (crate.destroyed) continue;
    const cPos = crate.mesh.position;
    const dist = cPos.distanceTo(camera.position);
    if (dist <= atk.range) {
      if (city && player.pos.y < 50 && !city.hasLineOfSight(camera.position.x, camera.position.z, cPos.x, cPos.z)) {
        continue; // Building wall blocks melee strike
      }
      _meleeDir.subVectors(cPos, camera.position);
      if (_meleeDir.lengthSq() > 1e-6) _meleeDir.normalize();
      const dot3D = _meleeDir.dot(_meleeFwd);
      const dx = cPos.x - camera.position.x, dz = cPos.z - camera.position.z;
      const dH = Math.hypot(dx, dz);
      const dotH = dH > 0.01 ? (dx * _meleeFwd.x + dz * _meleeFwd.z) / dH : 1.0;
      const isFacing = dot3D > 0.45 || (dotH > 0.58 && Math.abs(cPos.y - camera.position.y) < 2.5);
      if (isFacing) {
        damageCrate(crate, state.isBerserk ? atk.damage * 3 : atk.damage);
        hitSomething = true;
      }
    }
  }

  // Check Enemies
  for (let i = 0; i < enemies.length; i++) {
    const enemy = enemies[i];
    if (enemy.isDead || enemy.isKnockedOut) continue;
    const pos = enemy.rig ? enemy.rig.root.position : enemy.sprite.position;
    const dist = pos.distanceTo(camera.position);
    if (dist <= atk.range) {
      if (city && player.pos.y < 50 && !city.hasLineOfSight(camera.position.x, camera.position.z, pos.x, pos.z)) {
        continue; // Building wall blocks melee strike
      }
      _meleeDir.subVectors(pos, camera.position);
      if (_meleeDir.lengthSq() > 1e-6) _meleeDir.normalize();
      const dot3D = _meleeDir.dot(_meleeFwd);
      const dx = pos.x - camera.position.x, dz = pos.z - camera.position.z;
      const dH = Math.hypot(dx, dz);
      const dotH = dH > 0.01 ? (dx * _meleeFwd.x + dz * _meleeFwd.z) / dH : 1.0;
      const isFacing = dot3D > 0.45 || (dotH > 0.55 && Math.abs(pos.y - camera.position.y) < 2.5);
      if (isFacing) {
        const dmg = state.isBerserk ? atk.damage * 3 : atk.damage;
        const kb = state.isBerserk ? atk.knockback * 2.2 : atk.knockback;
        hitEnemy(enemy, dmg, kb, atk.type);
        hitSomething = true;
      }
    }
  }

  // Check Remote Players (Multiplayer Co-op / PvP)
  if (window.multiplayer && window.multiplayer.checkMeleeHits) {
    if (window.multiplayer.checkMeleeHits(atk)) {
      hitSomething = true;
    }
  }

  if (hitSomething) {
    // Freeze-frame + camera recoil sell the weight of the blow
    state.hitStop = atk.type === 'punch' ? 0.045 : atk.type === 'heavy' ? 0.075 : 0.09;
    state.camPunch = atk.type === 'punch' ? 0.5 : 1.0;
    showHitMarker();
    triggerScreenShake(state.isBerserk ? atk.knockback * 1.5 : atk.knockback * 0.7);
    if (state.isBerserk) {
      audio.playHockeySlapshot();
    } else {
      audio.playImpact(atk.type);
    }
    registerCombo();
  }
}

function damageCrate(crate, dmg) {
  crate.hp -= dmg;
  spawnDebris(crate.mesh.position.x, 0.9, crate.mesh.position.z, 0x8b5a2b, 15, 6);

  if (crate.hp <= 0 && !crate.destroyed) {
    crate.destroyed = true;
    scene.remove(crate.mesh);
    audio.playCrateSmash();
    spawnDebris(crate.mesh.position.x, 0.9, crate.mesh.position.z, 0x5c3818, 40, 9);
    spawnPickup(crate.mesh.position.x, 0.9, crate.mesh.position.z, crate.loot, crate.desc);

    state.boxesSmashed++;
    state.score += 200;
    document.getElementById('hud-boxes').innerText = `${state.boxesSmashed}/${state.totalBoxes}`;
    document.getElementById('hud-score').innerText = state.score;
  }
}

function setEnemyTint(enemy, hex) {
  if (enemy.rig && enemy.rig.materials) {
    if (enemy.rig.ensureUniqueMaterials) enemy.rig.ensureUniqueMaterials();
    for (let i = 0; i < enemy.rig.materials.length; i++) {
      enemy.rig.materials[i].color.setHex(hex);
    }
  }
}

function restoreEnemyTint(enemy) {
  if (enemy.rig && enemy.rig.materials && enemy.rig.originalColors) {
    for (let i = 0; i < enemy.rig.materials.length; i++) {
      enemy.rig.materials[i].color.setHex(enemy.rig.originalColors[i]);
    }
  }
}

function exposeBodySnatcher(enemy) {
  if (enemy.unmasked) return;
  enemy.unmasked = true;
  audio.playAlienScreech();
  triggerScreenShake(14);
  if (enemy.rig && enemy.rig.unmaskSnatcher) {
    enemy.rig.unmaskSnatcher();
  }
  if (enemy.rig && enemy.rig.updateNameplate) {
    enemy.rig.updateNameplate(enemy.hp, enemy.maxHp, enemy.isStaggered);
  }
}

// attacker: undefined for the local player, or { id, pos } when the host applies a guest's hit
function hitEnemy(enemy, dmg, knockback, type, attacker) {
  if (enemy.isDead || enemy.isKnockedOut) return;

  // 0. NETWORK MIRROR (we're a guest): show the hit now, let the host decide what it did
  if (enemy.isRemoteMirror) {
    if (type === 'car') return;   // the host's own traffic handles its NPCs
    mirrorHitCosmetics(enemy, type);
    if (window.multiplayer) window.multiplayer.sendEnemyHit(enemy.netId, dmg, knockback, type, false);
    return;
  }
  const srcPos = (attacker && attacker.pos) || player.pos;
  const remoteId = attacker ? attacker.id : null;
  enemy.lastHitType = type;

  // 1a. BERSERK NEVER HURTS CIVILIANS: the hockey-stick rampage just shoves them out of the way
  //     (no damage, no penalty). Requested by the game's #1 player.
  const attackerBerserk = attacker ? !!attacker.berserk : state.isBerserk;
  if (enemy.kind === 'civilian' && attackerBerserk && type !== 'car') {
    shoveCivilianAside(enemy, srcPos);
    return;
  }

  // 1. INNOCENT CIVILIAN HIT HANDLING
  if (enemy.kind === 'civilian') {
    enemy.hp -= dmg;
    enemy.flinchTimer = 0.25;
    enemy.isFleeing = true;
    enemy.fleeTimer = 6.0;

    // Score penalty goes to whoever threw the punch (a car isn't anybody's punch)
    if (type !== 'car') creditScore({ ev: 'civ_hit' }, remoteId);
    setEnemyTint(enemy, 0x22c55e); // gentle green warning flash
    enemy.hitFlashTimer = 0.12;

    // Update 3D overhead health bar
    if (enemy.rig && enemy.rig.updateNameplate) {
      enemy.rig.updateNameplate(enemy.hp, enemy.maxHp, false);
    }

    // Knockback physics
    const pos = enemy.rig ? enemy.rig.root.position : enemy.sprite.position;
    _knockDir.subVectors(pos, srcPos); _knockDir.y = 0;
    if (_knockDir.lengthSq() > 1e-6) _knockDir.normalize();
    enemy.vx = _knockDir.x * knockback * 0.9;
    enemy.vz = _knockDir.z * knockback * 0.9;
    spawnDebris(pos.x, 1.0, pos.z, 0x38bdf8, 12, 6);

    // CRITICAL USER CONSTRAINT: don't reset combos for attacking civilians, just lose points!

    if (enemy.hp <= 0 && !enemy.isDead) {
      killEnemy(enemy, false, attacker);
    }
    return;
  }

  // 2. BODY SNATCHER UNMASKING ON IMPACT
  if (enemy.kind === 'snatcher' && !enemy.unmasked) {
    exposeBodySnatcher(enemy);
  }

  // 3. HOSTILE ROBOT OR EXPOSED SNATCHER HIT
  enemy.hp -= dmg;
  enemy.flinchTimer = 0.22;

  if (enemy.kind === 'robot') {
    audio.playRobotClank();
  }

  // Update 3D overhead health bar
  if (enemy.rig && enemy.rig.updateNameplate) {
    enemy.rig.updateNameplate(enemy.hp, enemy.maxHp, enemy.isStaggered);
  }

  // Check for Staggered Glory Kill Threshold (low HP)
  if (enemy.hp > 0 && enemy.hp <= enemy.maxHp * 0.32) {
    enemy.isStaggered = true;
    enemy.staggerTimer = 4.5;
    setEnemyTint(enemy, 0xffea00); // Flashing gold
    if (enemy.rig && enemy.rig.updateNameplate) {
      enemy.rig.updateNameplate(enemy.hp, enemy.maxHp, true);
    }
  } else {
    // Normal flash on hit
    setEnemyTint(enemy, enemy.kind === 'snatcher' ? 0xc026d3 : 0xff2222);
    enemy.hitFlashTimer = 0.11;
  }

  // Update Boss Bar if Mini-Boss
  if (enemy.isSkyBoss) {
    const bossBar = document.getElementById('sky-boss-bar-fill');
    if (bossBar) {
      const pct = Math.max(0, Math.min(100, (enemy.hp / enemy.maxHp) * 100));
      bossBar.style.width = `${pct}%`;
    }
  }

  // Knockback physics (away from whoever hit it)
  const pos = enemy.rig ? enemy.rig.root.position : enemy.sprite.position;
  _knockDir.subVectors(pos, srcPos); _knockDir.y = 0;
  if (_knockDir.lengthSq() > 1e-6) _knockDir.normalize();
  enemy.vx = _knockDir.x * knockback;
  enemy.vz = _knockDir.z * knockback;

  // Particle debris: Sparks for robot, alien purple slime for snatcher
  if (enemy.kind === 'robot') {
    spawnDebris(pos.x, 1.0, pos.z, 0x00f0ff, 22, 9);
    spawnDebris(pos.x, 1.0, pos.z, 0xf59e0b, 12, 7);
  } else if (enemy.kind === 'snatcher') {
    spawnDebris(pos.x, 1.0, pos.z, 0xc026d3, 24, 8);
  } else {
    spawnDebris(pos.x, 1.0, pos.z, 0xb91c1c, 18, 8);
  }

  if (enemy.hp <= 0 && !enemy.isDead) {
    killEnemy(enemy, false, attacker);
  }
}

function killEnemy(enemy, isGlory = false, attacker) {
  if (enemy.isDead) return;
  if (enemy.isRemoteMirror) {
    // Guest glory kill: the host performs the KO and credits us
    if (isGlory && window.multiplayer) window.multiplayer.sendEnemyHit(enemy.netId, 0, 0, 'glory', true);
    enemy.isStaggered = false;
    return;
  }
  const remoteId = attacker ? attacker.id : null;
  enemy.isDead = true;
  enemy.isKnockedOut = true;
  enemy.koProgress = 0;

  const pos = enemy.rig ? enemy.rig.root.position : enemy.sprite.position;

  // 1. CIVILIAN KO PENALTY
  if (enemy.kind === 'civilian') {
    if (enemy.lastHitType !== 'car') creditScore({ ev: 'civ_ko' }, remoteId);
    spawnDebris(pos.x, 1.0, pos.z, 0x38bdf8, 20, 7);
    // Combos are NOT reset
  } else if (enemy.kind === 'snatcher') {
    // 2. BODY SNATCHER DEFEAT (+400 PTS / +600 Glory)
    creditScore({ ev: 'ko', kind: 'snatcher', glory: !!isGlory }, remoteId);
    spawnDebris(pos.x, 1.0, pos.z, 0xc026d3, 44, 11);
  } else {
    // 3. ROBOT DEFEAT (+250 PTS / +500 Glory)
    creditScore({ ev: 'ko', kind: 'robot', glory: !!isGlory }, remoteId);
    spawnDebris(pos.x, 1.0, pos.z, 0x00f0ff, 32, 10);
    spawnDebris(pos.x, 1.0, pos.z, 0xf59e0b, 20, 8);
  }

  if (enemy.isDeckEnemy) {
    onDeckEnemyDefeated(enemy);
  }

  // Hide overhead nameplate upon KO
  if (enemy.rig && enemy.rig.nameplateSprite) {
    enemy.rig.nameplateSprite.visible = false;
  }

  // Clean up mesh and pooled nameplate/materials after dramatic knockout fall
  setTimeout(() => {
    disposeFighterRig(enemy.rig);

    // If an ambient enemy/civilian was defeated, schedule a reinforcement near the player
    if (!enemy.isMissionGuard && !enemy.isDeckEnemy) {
      const cfg = DIFFICULTY_CONFIGS[state.difficulty || 'medium'] || DIFFICULTY_CONFIGS.medium;
      let aliveAmbient = 0;
      for (let k = 0; k < enemies.length; k++) {
        const e = enemies[k];
        if (!e.isDead && !e.isMissionGuard && !e.isDeckEnemy) aliveAmbient++;
      }
      if (aliveAmbient < cfg.targetEnemies) {
        setTimeout(() => spawnSingleReinforcement(), 2400);
      }
    }

    // Respawn next wave of fighters when all ambient foes are KO'd
    let hasThreat = false, allDead = true;
    for (let k = 0; k < enemies.length; k++) {
      const e = enemies[k];
      if (!e.isMissionGuard && !e.isDeckEnemy && e.kind !== 'civilian') {
        hasThreat = true;
        if (!e.isDead) { allDead = false; break; }
      }
    }
    if (!isNetGuest() && hasThreat && allDead) {
      showAnnouncement("🔥 STREET SECTOR SECURED! NEXT PATROL INCOMING! 🔥");
      setTimeout(() => populateEnemies(), 2200);
    }

    const eIdx = enemies.indexOf(enemy);
    if (eIdx !== -1) enemies.splice(eIdx, 1);
  }, 2400);
}

// ---------------------------------------------------------------------------
// SCORE CREDIT — points go to whoever landed the blow (local, or a guest via the host)
// ---------------------------------------------------------------------------
function creditScore(ev, remoteId) {
  if (remoteId) {
    if (window.multiplayer) window.multiplayer.sendScoreEvent(remoteId, ev);
  } else {
    applyScoreEvent(ev);
  }
}

function applyScoreEvent(ev) {
  const scoreEl = document.getElementById('hud-score');
  if (ev.ev === 'civ_hit' || ev.ev === 'civ_ko') {
    state.score = Math.max(0, state.score - (ev.ev === 'civ_hit' ? 100 : 250));
    if (scoreEl) scoreEl.innerText = state.score;
    audio.playPenaltySound();
    audio.playCivilianGasp();
  } else if (ev.ev === 'ko') {
    const snatcher = ev.kind === 'snatcher';
    state.kills++;
    state.score += snatcher ? (ev.glory ? 600 : 400) : (ev.glory ? 500 : 250);
    document.getElementById('hud-kills').innerText = state.kills;
    if (scoreEl) scoreEl.innerText = state.score;
    state.rage = Math.min(100, state.rage + (snatcher ? 30 : 25));
    updateRageBar();
    if (state.rage >= 100 && !state.isBerserk) activateBerserkMode();
    setFaceExpression('grin', snatcher ? 1.5 : 1.4);
    audio.playImpact('heavy');
  }
}

// ---------------------------------------------------------------------------
// HOST-AUTHORITATIVE NPC SYNC
// Snapshot row: [netId, kind, archIdx, x, y, z, rotY, hp, maxHp, flags, guardName]
// flags: 1 punching, 2 staggered, 4 unmasked, 8 dead, 16 fleeing, 32 guard, 64 flinch
// ---------------------------------------------------------------------------
const r2 = v => Math.round(v * 100) / 100;

function buildEnemySnapshot() {
  const rows = [];
  for (const e of enemies) {
    if (!e.rig || e.isDeckEnemy || e.isRemoteMirror) continue;
    if (e.isDead && e.koProgress >= 1) continue;   // KO animation finished on our side
    const p = e.rig.root.position;
    let f = 0;
    if (e.isPunching) f |= 1;
    if (e.isStaggered) f |= 2;
    if (e.unmasked) f |= 4;
    if (e.isDead) f |= 8;
    if (e.isFleeing) f |= 16;
    if (e.isMissionGuard) f |= 32;
    if (e.flinchTimer > 0) f |= 64;
    rows.push([e.netId, e.kind[0], e.archIdx || 0, r2(p.x), r2(p.y), r2(p.z), r2(e.rig.root.rotation.y),
    Math.round(e.hp), e.maxHp, f, e.isMissionGuard ? e.name : 0]);
  }
  return rows;
}

const mirrorsById = new Map();

function removeMirror(e, delayMs) {
  mirrorsById.delete(e.netId);
  const kill = () => {
    disposeFighterRig(e.rig);
    const i = enemies.indexOf(e);
    if (i !== -1) enemies.splice(i, 1);
  };
  if (delayMs) setTimeout(kill, delayMs); else kill();
}

function nearLocal(e, r) {
  const p = e.rig.root.position;
  return Math.hypot(p.x - player.pos.x, p.z - player.pos.z) < r;
}

function applyEnemySnapshot(rows) {
  const seen = new Set();
  let created = 0;
  for (const row of rows) {
    const [id, k, arch, x, y, z, ry, hp, maxHp, f, guardName] = row;
    seen.add(id);
    let e = mirrorsById.get(id);
    if (!e) {
      if (f & 8) continue;   // never create an already-dead mirror
      // Building a fighter rig is expensive; spread a big initial batch over several
      // snapshots (8 per 100 ms) instead of hitching one frame on join.
      if (created >= 8) continue;
      created++;
      const kind = k === 'c' ? 'civilian' : (k === 's' ? 'snatcher' : 'robot');
      e = spawnEnemy(x, z, kind, arch, !!(f & 32), guardName || null);
      e.isMissionGuard = false; e.guardAnchor = null;   // guarding is the host's business
      e.netId = id;
      e.isRemoteMirror = true;
      e.netTarget = new THREE.Vector3(x, y, z);
      e.netMoving = false;
      e.rig.root.position.set(x, y, z);
      e.rig.root.rotation.y = ry;
      mirrorsById.set(id, e);
    }
    if (e.isDead) continue;
    e.netMoving = Math.hypot(x - e.netTarget.x, z - e.netTarget.z) > 0.03;
    e.netTarget.set(x, y, z);
    e.netRotY = ry;
    e.netPunching = !!(f & 1);
    e.isFleeing = !!(f & 16);
    if (f & 64) e.flinchTimer = Math.max(e.flinchTimer, 0.12);
    if (e.hp !== hp || e.maxHp !== maxHp) {
      e.hp = hp; e.maxHp = maxHp;
      if (e.rig.updateNameplate) e.rig.updateNameplate(hp, maxHp, !!(f & 2));
    }
    if ((f & 2) && !e.isStaggered) { e.isStaggered = true; }
    else if (!(f & 2) && e.isStaggered) { e.isStaggered = false; restoreEnemyTint(e); }
    if ((f & 4) && !e.unmasked) {
      e.unmasked = true;
      if (e.rig.unmaskSnatcher) e.rig.unmaskSnatcher();
      if (nearLocal(e, 20)) { audio.playAlienScreech(); triggerScreenShake(10); }
    }
    if (f & 8) mirrorKO(e);
  }
  // Anything the host no longer reports was despawned (or finished its KO)
  mirrorsById.forEach((e, id) => {
    if (!seen.has(id)) removeMirror(e, e.isDead ? 2400 : 0);
  });
}

function mirrorKO(e) {
  if (e.isDead) return;
  e.isDead = true;
  e.isKnockedOut = true;
  e.koProgress = 0;
  e.isStaggered = false;
  restoreEnemyTint(e);
  if (e.rig && e.rig.nameplateSprite) e.rig.nameplateSprite.visible = false;
  const pos = e.rig.root.position;
  const col = e.kind === 'snatcher' ? 0xc026d3 : (e.kind === 'civilian' ? 0x38bdf8 : 0x00f0ff);
  spawnDebris(pos.x, 1.0, pos.z, col, 30, 10);
  if (nearLocal(e, 40)) audio.playImpact('heavy');
  removeMirror(e, 2400);
}

function shoveCivilianAside(enemy, srcPos) {
  const pos = enemy.rig.root.position;
  let ax = pos.x - srcPos.x, az = pos.z - srcPos.z;
  const L = Math.hypot(ax, az) || 1; ax /= L; az /= L;
  // Mostly sideways, a bit away: they step out of your path rather than flying down the street
  const side = (Math.random() < 0.5 ? 1 : -1);
  const sx = -az * side, sz = ax * side;
  enemy.vx = (sx * 0.8 + ax * 0.45) * 7.5;
  enemy.vz = (sz * 0.8 + az * 0.45) * 7.5;
  enemy.isFleeing = true;
  enemy.fleeTimer = Math.max(enemy.fleeTimer || 0, 2.5);
  enemy.flinchTimer = 0.12;
  spawnDebris(pos.x, 1.1, pos.z, 0xffffff, 8, 4);   // little white "whoosh", not a hit spark
}

function mirrorHitCosmetics(e, type) {
  const pos = e.rig.root.position;
  e.flinchTimer = 0.22;
  if (e.kind === 'civilian' && state.isBerserk) {
    spawnDebris(pos.x, 1.1, pos.z, 0xffffff, 8, 4);   // host will shove them aside
    return;
  }
  if (e.kind === 'civilian') {
    setEnemyTint(e, 0x22c55e);
    audio.playCivilianGasp();
    spawnDebris(pos.x, 1.0, pos.z, 0x38bdf8, 12, 6);
  } else {
    if (e.kind === 'robot') audio.playRobotClank();
    if (!e.isStaggered) setEnemyTint(e, e.kind === 'snatcher' ? 0xc026d3 : 0xff2222);
    spawnDebris(pos.x, 1.0, pos.z, e.kind === 'snatcher' ? 0xc026d3 : 0x00f0ff, 18, 8);
  }
  e.hitFlashTimer = 0.11;
}

function updateMirrorEnemy(e, dt) {
  const rig = e.rig, p = rig.root.position;
  if (e.hitFlashTimer > 0) {
    e.hitFlashTimer -= dt;
    if (e.hitFlashTimer <= 0 && !e.isDead && !e.isStaggered) restoreEnemyTint(e);
  }
  const gap = p.distanceTo(e.netTarget);
  if (gap > 12) p.copy(e.netTarget); else p.lerp(e.netTarget, Math.min(1, dt * 10));
  let dy = (e.netRotY || 0) - rig.root.rotation.y;
  dy = Math.atan2(Math.sin(dy), Math.cos(dy));
  rig.root.rotation.y += dy * Math.min(1, dt * 12);

  if (e.flinchTimer > 0) {
    e.flinchTimer -= dt;
    rig.torsoPivot.rotation.x = 0.35; rig.headPivot.rotation.x = -0.3;
  } else {
    rig.torsoPivot.rotation.x = 0; rig.headPivot.rotation.x = 0;
  }
  if (e.isStaggered) {
    const nowMs = Date.now();
    const flash = Math.sin(nowMs * 0.02) > 0 ? 1 : 0;
    if (e._lastStaggerFlash !== flash) {
      e._lastStaggerFlash = flash;
      setEnemyTint(e, flash ? 0xffea00 : 0xef4444);
    }
    rig.torsoPivot.rotation.x = 0.3;
    rig.headPivot.rotation.z = Math.sin(nowMs * 0.007) * 0.25;
    rig.leftArmPivot.rotation.x = -0.3; rig.rightArmPivot.rotation.x = -0.3;
    return;
  }
  e._lastStaggerFlash = -1;

  const calm = e.kind === 'civilian' || (e.kind === 'snatcher' && !e.unmasked);
  if (e.netMoving || gap > 0.08) {
    const rate = e.isFleeing ? 5.5 : (calm ? 2.8 : 3.8);
    const amp = e.isFleeing ? 0.7 : (calm ? 0.45 : 0.6);
    e.walkPhase += dt * (e.speed || 2.6) * rate;
    const s = Math.sin(e.walkPhase) * amp;
    rig.leftLegPivot.rotation.x = s; rig.leftCalfPivot.rotation.x = Math.max(0, -s * 0.6);
    rig.rightLegPivot.rotation.x = -s; rig.rightCalfPivot.rotation.x = Math.max(0, s * 0.6);
    if (calm || e.isFleeing) {
      rig.leftArmPivot.rotation.set(-s * 0.6, 0, 0.08);
      rig.rightArmPivot.rotation.set(s * 0.6, 0, -0.08);
    }
  } else {
    rig.leftLegPivot.rotation.x = 0.1; rig.leftCalfPivot.rotation.x = 0;
    rig.rightLegPivot.rotation.x = -0.15; rig.rightCalfPivot.rotation.x = 0.1;
  }
  if (calm) return;

  if (e.netPunching && !e.isPunching) {
    e.isPunching = true; e.attackProg = 0;
    e.punchArm = Math.random() > 0.4 ? 'right' : 'left';
    if (nearLocal(e, 15)) audio.playPunch(0.9, false);
  }
  if (e.isPunching) {
    e.attackProg += dt * 3.2;
    const reach = Math.sin(Math.min(1, e.attackProg) * Math.PI);
    const [A, AF, B, BF, sgn] = e.punchArm === 'right'
      ? [rig.rightArmPivot, rig.rightForearmPivot, rig.leftArmPivot, rig.leftForearmPivot, -1]
      : [rig.leftArmPivot, rig.leftForearmPivot, rig.rightArmPivot, rig.rightForearmPivot, 1];
    A.rotation.x = -1.3 - reach * 0.65; AF.rotation.x = -0.2 - reach * 0.75;
    B.rotation.x = -1.2; BF.rotation.x = -0.8;
    rig.torsoPivot.rotation.y = sgn * reach * 0.35;
    if (e.attackProg >= 1) { e.isPunching = false; e.attackProg = 0; }
  } else {
    const sway = Math.sin(Date.now() * 0.004) * 0.08;
    rig.leftArmPivot.rotation.set(-1.15 + sway, 0.3, 0.15);
    rig.leftForearmPivot.rotation.set(-0.85, 0, 0);
    rig.rightArmPivot.rotation.set(-1.25 - sway, -0.3, -0.15);
    rig.rightForearmPivot.rotation.set(-0.85, 0, 0);
  }
}

// Host side: a guest landed a blow on one of our NPCs
function applyNetEnemyHit(msg) {
  const e = enemies.find(x => x.netId === msg.nid && !x.isRemoteMirror);
  if (!e || e.isDead || e.isKnockedOut) return;
  const rp = window.multiplayer && window.multiplayer.remotePlayers.get(msg.from);
  const pos = rp ? rp.eyePos.clone() : player.pos.clone();
  const attacker = { id: msg.from, pos, berserk: !!(rp && rp.isBerserk) };
  if (msg.glory) {
    if (e.isStaggered) killEnemy(e, true, attacker);
    return;
  }
  const dmg = Math.max(0, Math.min(500, Number(msg.dmg) || 0));
  const kb = Math.max(0, Math.min(40, Number(msg.kb) || 0));
  hitEnemy(e, dmg, kb, msg.atype || 'punch', attacker);
}

// Guest side: one of the host's robots punched us
function applyNetEnemyDamage(dmg) {
  if (state.isDead) return;
  if (city && player.pos.y <= 50 && city.isInsidePeaceZone(player.pos.x, player.pos.z, player.pos.y)) return;
  damagePlayer(Math.max(0, Math.min(200, Number(dmg) || 0)));
  audio.playImpact('punch');
}

// Role transitions
function netBecomeGuest() {
  // Drop our own ambient NPCs; the host's city replaces them. Keep our mission guards & deck fights.
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    if (e.isRemoteMirror || e.isMissionGuard || e.isDeckEnemy) continue;
    if (e.rig && e.rig.root) scene.remove(e.rig.root);
    enemies.splice(i, 1);
  }
  state.gloryTarget = null;
}

function netBecomeHost() {
  // Host left or we went offline: adopt the mirrors as our own NPCs and keep playing
  mirrorsById.forEach(e => {
    e.isRemoteMirror = false;
    e.netTarget = null;
    if (!e.isDead) {
      restoreEnemyTint(e);
      if (e.rig.updateNameplate) e.rig.updateNameplate(e.hp, e.maxHp, e.isStaggered);
    }
  });
  mirrorsById.clear();
}

window.buildEnemySnapshot = buildEnemySnapshot;
window.applyEnemySnapshot = applyEnemySnapshot;
window.applyNetEnemyHit = applyNetEnemyHit;
window.applyNetEnemyDamage = applyNetEnemyDamage;
window.applyScoreEvent = applyScoreEvent;
window.netBecomeGuest = netBecomeGuest;
window.netBecomeHost = netBecomeHost;

function activateBerserkMode() {
  state.isBerserk = true;
  state.berserkTimer = 16.0;
  showAnnouncement("🍁 CANADIAN BERSERK RAGE! HOCKEY STICK READY! 🍁");
  audio.playBerserkRage();
  audio.stopMusic();
  audio.startOCanada();
  const bOverlay = document.getElementById('berserk-overlay');
  if (bOverlay) bOverlay.style.opacity = '1';
}

function updateRageBar() {
  document.getElementById('rage-bar-fill').style.width = `${state.rage}%`;
}

// ============================================================================
// HUD FACE & 3D ARMS ANIMATIONS
// ============================================================================
const faceCanvas = document.getElementById('hud-face-canvas');
const faceCtx = faceCanvas.getContext('2d');
faceCtx.imageSmoothingEnabled = false;
let lastFaceStateKey = '';

function drawFace() {
  const lookOffset = Math.sin(Date.now() * 0.003) > 0.4 ? 2 : 0;
  const faceKey = `${state.faceExpression}|${state.isBerserk ? 1 : 0}|${state.health < 50 ? 1 : 0}|${lookOffset}`;
  if (faceKey === lastFaceStateKey) return;
  lastFaceStateKey = faceKey;

  faceCtx.fillStyle = '#101217';
  faceCtx.fillRect(0, 0, 72, 72);

  // Fighter head
  faceCtx.fillStyle = '#d99e6b';
  faceCtx.fillRect(18, 18, 36, 42);

  // Hair
  faceCtx.fillStyle = '#78350f';
  faceCtx.fillRect(16, 12, 40, 12);
  faceCtx.fillRect(16, 12, 6, 26);
  faceCtx.fillRect(50, 12, 6, 26);

  // Eyes
  faceCtx.fillStyle = '#fff';
  faceCtx.fillRect(22, 28, 9, 6);
  faceCtx.fillRect(41, 28, 9, 6);
  faceCtx.fillStyle = state.isBerserk ? '#ff0000' : '#0284c7';
  faceCtx.fillRect(24 + lookOffset, 29, 5, 5);
  faceCtx.fillRect(43 + lookOffset, 29, 5, 5);

  // Mouth
  if (state.faceExpression === 'grin' || state.isBerserk) {
    faceCtx.fillStyle = '#fff';
    faceCtx.fillRect(26, 46, 20, 6);
    faceCtx.fillStyle = '#220000';
    faceCtx.fillRect(26, 46, 20, 1);
  } else if (state.faceExpression === 'hurt') {
    faceCtx.fillStyle = '#450a0a';
    faceCtx.fillRect(28, 45, 16, 8);
  } else {
    faceCtx.fillStyle = '#92400e';
    faceCtx.fillRect(28, 47, 16, 3);
  }

  // Blood cuts on face
  if (state.health < 50) {
    faceCtx.fillStyle = '#dc2626';
    faceCtx.fillRect(20, 22, 4, 10);
    faceCtx.fillRect(44, 40, 6, 4);
  }
}

function setFaceExpression(expr, duration = 0.8) {
  state.faceExpression = expr;
  state.faceTimer = duration;
}

// 3D Arms Bobbing & Procedural Swing Animation
// ---------------------------------------------------------------------------
// Viewmodel animation: anticipation -> snap -> hold -> recover, look-sway,
// walk/sprint bob, landing dip, alternating 1-2 jabs, torso twist on hooks.
// ---------------------------------------------------------------------------
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const easeOutBack = t => { const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const easeInOutSine = t => -(Math.cos(Math.PI * t) - 1) / 2;
const clamp01 = t => Math.min(1, Math.max(0, t));

// Returns -windupDepth..1: small pull-back, explosive extension, brief hold, smooth recovery
function strikeCurve(p, windup, strike, hold, depth = 0.22) {
  if (p < windup) return -depth * easeInOutSine(p / windup);
  if (p < strike) return -depth + (1 + depth) * easeOutCubic((p - windup) / (strike - windup));
  if (p < hold) return 1;
  return 1 - easeInOutSine((p - hold) / (1 - hold));
}

// Guard pose (right hand; left hand is mirrored). Values in camera space.
const GUARD = { x: 0.22, y: -0.31, z: 0.0, rx: 0.42, ry: 0.12, rz: -0.6 };

const vm = {
  lastYaw: 0, lastPitch: 0, swayX: 0, swayY: 0,
  landDip: 0, wasGrounded: true, time: 0,
  jabHand: 'right', lastAttackId: 0
};

function lerpPose(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t,
    rx: a.rx + (b.rx - a.rx) * t, ry: a.ry + (b.ry - a.ry) * t, rz: a.rz + (b.rz - a.rz) * t
  };
}
function mirror(p) { return { x: -p.x, y: p.y, z: p.z, rx: p.rx, ry: -p.ry, rz: -p.rz }; }
function applyPose(obj, p, ox, oy) {
  obj.position.set(p.x + ox, p.y + oy, p.z);
  obj.rotation.set(p.rx, p.ry, p.rz);
}

// ---------------------------------------------------------------------------
// KICK: a whole-body move, not just a leg. Phases (fraction of the animation):
//   0.00-0.28 chamber : hips turn, knee lifts out to the side, torso starts leaning back/away
//   0.28-0.42 snap    : leg whips around and extends, body counter-leans hardest
//   0.42-0.56 hold    : contact
//   0.56-1.00 recover : leg retracts, body rights itself
// ---------------------------------------------------------------------------
function kickEnvelope(prog) {
  // 0..1 "how committed the body is" to the kick
  if (prog < 0.42) return easeInOutSine(prog / 0.42);
  if (prog < 0.56) return 1;
  return 1 - easeInOutSine((prog - 0.56) / 0.44);
}

// Body motion, applied to the CAMERA (in first person your eyes ride the torso).
// Right-leg kick: lean back + away to the left, standing leg bends, hips rotate.
function kickBodyPose(prog) {
  const b = kickEnvelope(prog);
  const snap = prog > 0.28 && prog < 0.5 ? Math.sin(((prog - 0.28) / 0.22) * Math.PI) : 0; // extra whip at extension
  return {
    fwd: -0.16 * b,               // torso leans back
    side: -0.14 * b,              // ...and away from the kicking leg
    drop: -0.1 * b - 0.03 * snap, // standing knee bends
    pitch: 0.075 * b,             // leaning back tips the view up
    yaw: 0.06 * b + 0.03 * snap,  // hips/shoulders rotate into the kick
    roll: 0.13 * b + 0.04 * snap  // head tilts away from the leg
  };
}

function updateKickLeg(prog) {
  const knee = kickLeg.userData.knee;
  let hipA, kneeA, arc;
  if (prog < 0.28) {
    const t = easeOutCubic(prog / 0.28);
    hipA = 1.15 * t; kneeA = -1.9 * t; arc = t;          // knee comes up and OUT to the side
  } else if (prog < 0.42) {
    const t = easeOutBack((prog - 0.28) / 0.14);
    hipA = 1.15 + 0.47 * t; kneeA = -1.9 * (1 - t); arc = 1 - t; // whips around to the front
  } else if (prog < 0.56) {
    hipA = 1.62; kneeA = 0; arc = 0;
  } else {
    const t = easeInOutSine((prog - 0.56) / 0.44);
    hipA = 1.62 * (1 - t); kneeA = -1.4 * Math.sin(t * Math.PI); arc = 0.5 * Math.sin(t * Math.PI);
  }
  kickLeg.visible = true;
  // yaw: leg swings in from the outside; roll: hip turned over like a roundhouse chamber
  kickLeg.rotation.set(hipA, 0.12 + 0.6 * arc, -0.15 - 0.5 * arc);
  knee.rotation.x = kneeA;
  kickLeg.userData.boot.rotation.x = -1.1 * clamp01((hipA - 1.0) / 0.62);
  return kickEnvelope(prog);
}

// Pre-allocated scratch poses for zero-allocation updateArmsRig()
const _armR = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
const _armL = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
const _armTmpA = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
const _armTmpB = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
const _poseSwingBack = { x: 0.34, y: -0.52, z: 0.12, rx: -0.35, ry: -0.35, rz: -1.1 };
const _poseHighGuard = { x: -0.21, y: -0.27, z: 0.04, rx: 0.68, ry: -0.08, rz: 0.75 };
const _poseRaised = { x: 0.25, y: -0.05, z: -0.05, rx: 1.0, ry: 0.1, rz: -0.6 };
const _poseSmashed = { x: 0.15, y: -0.1, z: -0.3, rx: -0.35, ry: 0.15, rz: -0.25 };
const _poseWound = { x: 0.3, y: -0.3, z: 0.04, rx: 0.5, ry: -0.15, rz: -0.9 };
const _poseLanded = { x: 0.22, y: -0.2, z: -0.42, rx: 0.12, ry: 1.2, rz: -1.55 };
const _poseJabExt = { x: 0.11, y: -0.19, z: -0.3, rx: 0.3, ry: 0.12, rz: -0.12 };

function copyPose(dst, src) {
  dst.x = src.x; dst.y = src.y; dst.z = src.z;
  dst.rx = src.rx; dst.ry = src.ry; dst.rz = src.rz;
  return dst;
}
function lerpPoseInto(dst, a, b, t) {
  dst.x = a.x + (b.x - a.x) * t; dst.y = a.y + (b.y - a.y) * t; dst.z = a.z + (b.z - a.z) * t;
  dst.rx = a.rx + (b.rx - a.rx) * t; dst.ry = a.ry + (b.ry - a.ry) * t; dst.rz = a.rz + (b.rz - a.rz) * t;
  return dst;
}
function mirrorInto(dst, p) {
  dst.x = -p.x; dst.y = p.y; dst.z = p.z;
  dst.rx = p.rx; dst.ry = -p.ry; dst.rz = -p.rz;
  return dst;
}

function updateArmsRig(dt) {
  armsRig.visible = !(state.onPlane || state.telescopeActive || state.onStreetcar || state.onSubway || state.onTaxi);
  if (!armsRig.visible) return;
  vm.time += dt;

  // --- Look sway: hands lag behind camera rotation ---
  let dYaw = player.yaw - vm.lastYaw;
  let dPitch = player.pitch - vm.lastPitch;
  vm.lastYaw = player.yaw; vm.lastPitch = player.pitch;
  if (Math.abs(dYaw) > 1) dYaw = 0; // ignore teleports / respawn snaps
  const k = 1 - Math.exp(-dt * 10);
  vm.swayX += (THREE.MathUtils.clamp(dYaw * 1.8, -0.06, 0.06) - vm.swayX) * k;
  vm.swayY += (THREE.MathUtils.clamp(-dPitch * 1.8, -0.05, 0.05) - vm.swayY) * k;

  // --- Landing dip ---
  if (player.isGrounded && !vm.wasGrounded) vm.landDip = 0.07;
  vm.wasGrounded = player.isGrounded;
  vm.landDip *= Math.exp(-dt * 9);

  // --- Walk / sprint bob (figure-eight) + breathing ---
  const sprinting = keys['ShiftLeft'] || keys['ShiftRight'];
  const bobAmt = Math.min(1, Math.abs(Math.sin(player.bobTimer)) + Math.abs(Math.cos(player.bobTimer))) * (player.bobTimer > 0.05 ? 1 : 0);
  const bobX = Math.sin(player.bobTimer * 0.5) * 0.012 * bobAmt;
  const bobY = -Math.abs(Math.sin(player.bobTimer * 0.5)) * 0.016 * bobAmt;
  const breathe = Math.sin(vm.time * 1.9) * 0.004;
  const ox = vm.swayX + bobX;
  const oy = vm.swayY + bobY + breathe - vm.landDip;

  armsRig.rotation.set(0, 0, 0);
  armsRig.position.set(0, 0, 0);

  // Brass knuckles visibility follows the equipped attack
  const brassOn = state.activeAttack === ATTACKS.HOOK;
  rightArm.userData.brass.visible = brassOn;
  leftArm.userData.brass.visible = brassOn;

  const prog = state.isAttacking ? clamp01(state.attackProgress) : 0;
  const anim = state.currentAnimType;

  // ---------------- Berserk: hockey stick ----------------
  if (state.isBerserk) {
    rightArm.visible = false;
    leftArm.visible = false;
    if (state.isAttacking && anim === 'kick') {
      if (typeof hockeyStick !== 'undefined') hockeyStick.visible = false;
      updateKickLeg(prog);
      return;
    }
    kickLeg.visible = false;
    if (typeof hockeyStick !== 'undefined') {
      hockeyStick.visible = true;
      if (state.isAttacking) {
        if (prog < 0.28) {
          const w = easeInOutSine(prog / 0.28);
          hockeyStick.position.set(0.22 + w * 0.16, -0.26 + w * 0.20, -0.44 + w * 0.10);
          hockeyStick.rotation.set(-0.22 - w * 0.45, -0.42 - w * 0.30, 0.38 + w * 0.55);
        } else {
          const s = (prog - 0.28) / 0.72;
          const curve = easeOutCubic(Math.min(1, s * 1.6));
          hockeyStick.position.set(0.38 - curve * 0.82, -0.06 - curve * 0.30, -0.34 - Math.sin(s * Math.PI) * 0.36);
          hockeyStick.rotation.set(-0.67 + curve * 1.25, -0.72 + curve * 1.35, 0.93 - curve * 2.0);
        }
      } else {
        hockeyStick.position.set(0.22 + ox, -0.26 + oy, -0.44);
        hockeyStick.rotation.set(-0.22 + vm.swayY, -0.42 + vm.swayX, 0.38);
      }
    }
    return;
  }
  if (typeof hockeyStick !== 'undefined') hockeyStick.visible = false;

  rightArm.visible = true;
  leftArm.visible = true;
  kickLeg.visible = false;

  // Idle guard: hands up, slight sprint pump (zero alloc)
  const R = copyPose(_armR, GUARD);
  const L = mirrorInto(_armL, GUARD);
  if (sprinting && player.bobTimer > 0.05) {
    const pump = Math.sin(player.bobTimer * 0.5) * 0.07;
    R.y -= 0.05; R.z += pump; R.rx -= 0.2;
    L.y -= 0.05; L.z -= pump; L.rx -= 0.2;
  }

  if (state.isAttacking) {
    if (anim === 'kick') {
      const b = updateKickLeg(prog);
      lerpPoseInto(R, R, _poseSwingBack, b);
      lerpPoseInto(L, L, _poseHighGuard, b);
    } else if (anim === 'slam') {
      let up, down;
      if (prog < 0.35) { up = easeOutCubic(prog / 0.35); down = 0; }
      else if (prog < 0.55) { up = 1; down = easeOutCubic((prog - 0.35) / 0.2); }
      else { up = 1 - easeInOutSine((prog - 0.55) / 0.45); down = up; }
      lerpPoseInto(_armTmpA, GUARD, _poseRaised, up);
      lerpPoseInto(R, _armTmpA, _poseSmashed, down);
      mirrorInto(L, R);
    } else if (anim === 'heavy') {
      const a = strikeCurve(prog, 0.2, 0.45, 0.55, 0.3);
      const arc = Math.max(0, a);
      if (a < 0) lerpPoseInto(R, GUARD, _poseWound, -a / 0.3);
      else lerpPoseInto(R, _poseWound, _poseLanded, arc);
      L.z += 0.04 * arc;
      L.x += 0.02 * arc;
      armsRig.rotation.y = 0.1 * a;
      armsRig.rotation.z = -0.04 * arc;
    } else {
      const e = strikeCurve(prog, 0.12, 0.34, 0.44, 0.18);
      const ext = Math.max(0, e);
      copyPose(_armTmpA, GUARD);
      _armTmpA.z += 0.04;
      lerpPoseInto(_armTmpB, GUARD, _armTmpA, Math.max(0, -e) / 0.18);
      const punch = lerpPoseInto(_armTmpA, _armTmpB, _poseJabExt, ext);
      const guardTight = copyPose(_armTmpB, GUARD);
      guardTight.x -= 0.015;
      guardTight.z += 0.035 * ext;
      if (vm.jabHand === 'right') { copyPose(R, punch); mirrorInto(L, guardTight); }
      else { mirrorInto(L, punch); copyPose(R, guardTight); }
      armsRig.rotation.y = (vm.jabHand === 'right' ? 0.05 : -0.05) * ext;
    }
  }

  applyPose(rightArm, R, ox, oy);
  applyPose(leftArm, L, ox, oy);
}

// ============================================================================
// HUD UPDATES & SCREEN FX
// ============================================================================
function updateHUDWeapon() {
  const atk = state.activeAttack;
  document.getElementById('hud-attack-name').innerText = atk.name;
  document.getElementById('hud-attack-name').style.color = atk.color;
  document.getElementById('hud-attack-desc').innerText = atk.sub;

  for (let i = 1; i <= 4; i++) {
    const slot = document.querySelector(`.slot[data-slot="${i}"]`);
    if (slot) {
      if (state.unlocked[i]) {
        slot.className = 'slot unlocked';
        if (state.activeAttack.id === i) slot.classList.add('active');
      } else {
        slot.className = 'slot locked';
      }
    }
  }
}

function updateHUDHealth() {
  const hpEl = document.getElementById('hud-health');
  if (hpEl) hpEl.innerText = Math.max(0, Math.round(state.health));
  const hpBar = document.getElementById('hud-health-bar');
  if (hpBar) hpBar.style.width = `${Math.max(0, state.health)}%`;
  const arEl = document.getElementById('hud-armor');
  if (arEl) arEl.innerText = Math.max(0, Math.round(state.armor));
  const arBar = document.getElementById('hud-armor-bar');
  if (arBar) arBar.style.width = `${Math.max(0, state.armor)}%`;
}

function updateHUDScore() {
  const scoreEl = document.getElementById('hud-score');
  if (scoreEl) scoreEl.innerText = state.score;
  const killsEl = document.getElementById('hud-kills');
  if (killsEl) killsEl.innerText = state.kills;
  const boxesEl = document.getElementById('hud-boxes');
  if (boxesEl) boxesEl.innerText = `${state.boxesSmashed}/${state.totalBoxes}`;
}

function showHitMarker() {
  const hm = document.getElementById('hit-marker');
  hm.classList.add('active');
  setTimeout(() => hm.classList.remove('active'), 90);
}

function triggerScreenShake(amount = 14) {
  state.screenShake = amount;
}

function triggerDamageFlash() {
  const f = document.getElementById('damage-flash');
  f.style.opacity = '1';
  setTimeout(() => f.style.opacity = '0', 140);
}

function triggerSlamFlash() {
  const f = document.getElementById('slam-flash');
  f.style.opacity = '1';
  setTimeout(() => f.style.opacity = '0', 180);
}

// Peace Sanctuary Banner Controller (handled quietly via top-right pill indicator)
var peaceBannerTimer = null;
function triggerPeaceZoneBanner(insidePeace) {
  const banner = document.getElementById('peace-zone-banner');
  if (banner) banner.classList.add('hidden');
}

function registerCombo() {
  state.comboCount++;
  state.comboTimer = 2.2;
  const countEl = document.getElementById('combo-count');
  const titleEl = document.getElementById('combo-title');
  titleEl.innerText = state.comboCount > 4 ? '⚡ DEFENDER COMBO' : 'COMBO';
  countEl.innerText = `x${state.comboCount}`;
  countEl.style.transform = 'scale(1.25)';
  setTimeout(() => countEl.style.transform = 'scale(1.0)', 100);
}

// ============================================================================
// MAIN LOOP & GAME PHYSICS
// ============================================================================
let lastTime = performance.now();
const shakeOffset = new THREE.Vector3();
const bodyRot = new THREE.Vector3(); // temporary camera rotation from body motion (kick)
const BASE_FOV = 78;
setupPostFX();
let fpsCount = 0;
let fpsTimer = 0;

const _hudAnimCache = {
  inited: false,
  fpsEl: null,
  minimapCanvas: null,
  minimapCtx: null,
  locEl: null,
  compassEl: null,
  towerDistEl: null,
  goalLabelEl: null,
  goalDistEl: null,
  goalRowEl: null,
  lastLoc: '',
  lastCompass: '',
  lastTowerText: '',
  lastTowerCol: '',
  lastGoalLabel: '',
  lastGoalDist: '',
  lastGoalCol: '',
  lastGoalBorder: '',
  lastGoalDisplay: ''
};

function initHudAnimCache() {
  if (_hudAnimCache.inited) return;
  _hudAnimCache.inited = true;
  _hudAnimCache.fpsEl = document.getElementById('fps-counter');
  _hudAnimCache.minimapCanvas = document.getElementById('minimap-canvas');
  if (_hudAnimCache.minimapCanvas && _hudAnimCache.minimapCanvas.getContext) {
    _hudAnimCache.minimapCtx = _hudAnimCache.minimapCanvas.getContext('2d');
  }
  _hudAnimCache.locEl = document.getElementById('minimap-location');
  _hudAnimCache.compassEl = document.getElementById('street-compass-hud');
  _hudAnimCache.towerDistEl = document.getElementById('tower-distance');
  _hudAnimCache.goalLabelEl = document.getElementById('minimap-goal-label');
  _hudAnimCache.goalDistEl = document.getElementById('minimap-goal-distance');
  _hudAnimCache.goalRowEl = document.getElementById('minimap-goal-row');
}

function updateNeighborhood() {
  if (!city || !city.landmarks) return;
  initHudAnimCache();
  const c = _hudAnimCache;
  const p = player.pos;
  const lms = city.landmarks;
  let name = "DOWNTOWN TORONTO";

  if (islands && islands.isInsideIslands(p.x, p.z)) {
    name = islands.getNeighborhood(p.x, p.z);
  } else if (state.onFerry) {
    name = "TORONTO HARBOUR FERRY";
  } else if (state.onTaxi && taxiController.toDest) {
    name = "BECK TAXI → " + taxiController.toDest.name.toUpperCase();
  } else if (p.y > 50) {
    name = p.y > 345.5 ? "CN TOWER • 348m 360° LOOKOUT" : "CN TOWER • 342m GLASS FLOOR";
  } else if (p.z > 950 || (city.isInsideCentreIsland && city.isInsideCentreIsland(p.x, p.z))) {
    if (p.z > 1370) name = "CENTRE ISLAND BEACH & LAKE ONTARIO";
    else if (p.x > 215 && p.z > 1130 && p.z < 1330) {
      if (Math.hypot(p.x - 240, p.z - 1220) < 22) name = "PIZZA PIZZA • CENTREVILLE";
      else name = "CENTREVILLE AMUSEMENT PARK";
    }
    else if (p.x < 135 && p.z > 1140 && p.z < 1230) name = "WILLIAM MEANY HEDGE MAZE";
    else if (p.x < 40) name = "OLYMPIC ISLAND PARK";
    else if (p.z <= 1110) name = "CENTRE ISLAND FERRY TERMINAL";
    else name = "CENTRE ISLAND PARK & GARDENS";
  } else if (city.isInsidePeaceZone(p.x, p.z)) {
    name = "CN TOWER PLAZA";
  } else if (Math.hypot(p.x - 708, p.z - 295) < 55) {
    name = "JACK LAYTON FERRY TERMINAL";
  } else if (lms.roundhouse && Math.hypot(p.x - lms.roundhouse[0], p.z - lms.roundhouse[1]) < 65) {
    name = "ROUNDHOUSE PARK";
  } else if (lms.unionStation && Math.hypot(p.x - lms.unionStation[0], p.z - lms.unionStation[1]) < 85) {
    name = "UNION STATION / CORE";
  } else if (lms.royThomson && Math.hypot(p.x - lms.royThomson[0], p.z - lms.royThomson[1]) < 70) {
    name = "ENTERTAINMENT DISTRICT";
  } else if (lms.stLawrence && Math.hypot(p.x - lms.stLawrence[0], p.z - lms.stLawrence[1]) < 80) {
    name = "ST. LAWRENCE MARKET";
  } else if (lms.gooderham && Math.hypot(p.x - lms.gooderham[0], p.z - lms.gooderham[1]) < 65) {
    name = "BERCZY PARK / FLATIRON";
  } else if (p.z > 360) {
    name = "HARBOURFRONT / QUAY";
  } else if (p.x > 50 && p.x < 420 && p.z > -350 && p.z < 50) {
    name = "FINANCIAL DISTRICT";
  } else if (p.x < -200 && p.z < -100) {
    name = "ENTERTAINMENT DISTRICT";
  }

  if (c.locEl && c.lastLoc !== name) {
    c.lastLoc = name;
    c.locEl.innerText = name;
  }

  if (c.compassEl) {
    const stmt = getLocationCompassStatement();
    if (c.lastCompass !== stmt) {
      c.lastCompass = stmt;
      c.compassEl.innerText = stmt;
    }
  }
}

function toTitleCaseLabel(str) {
  return String(str || '').toLowerCase().replace(/\b([a-z])/g, (_, ch) => ch.toUpperCase());
}

function getLocationCompassStatement() {
  const p = player.pos;
  const heading = (city && city.getCompassHeading) ? city.getCompassHeading(player.yaw) : 'North';
  if (state.onPlane) return `Harbour Skyway Flight - ${heading}`;
  if (state.onFerry) return `Toronto Harbour Ferry - ${heading}`;
  if (state.onStreetcar && streetcarController.activeCar && streetcarController.activeCar.route) {
    return `${streetcarController.activeCar.route.name || 'TTC Streetcar'} - ${heading}`;
  }
  if (state.onTaxi && taxiController.toDest) {
    return `Beck Taxi - ${heading}`;
  }
  if (islands && islands.isInsideIslands(p.x, p.z)) {
    const rawIsl = islands.getNeighborhood(p.x, p.z) || 'Toronto Islands';
    return `${toTitleCaseLabel(rawIsl)} - ${heading}`;
  }
  if (city && city.getLocationStatement) {
    return city.getLocationStatement(p.x, p.z, p.y, player.yaw).text;
  }
  return `Downtown Toronto - ${heading}`;
}

const MINIMAP_LOGICAL_SIZE = 140;
let _mmLastDpr = 0;
function ensureMinimapCanvasSize(minimapCanvas) {
  if (!minimapCanvas) return 1;
  const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1, 2.0);
  const targetPx = Math.round(MINIMAP_LOGICAL_SIZE * dpr);
  if (minimapCanvas.width !== targetPx || minimapCanvas.height !== targetPx || _mmLastDpr !== dpr) {
    minimapCanvas.width = targetPx;
    minimapCanvas.height = targetPx;
    _mmLastDpr = dpr;
  }
  return dpr;
}

const _minimapDotPool = [];
const _minimapDots = [];
function pushMinimapDot(x, z, c, r, isPlayer, initial, yaw, isMission) {
  const idx = _minimapDots.length;
  let d = _minimapDotPool[idx];
  if (!d) {
    d = { x: 0, z: 0, c: '#ef4444', r: 3, isPlayer: false, initial: '', yaw: 0, isMission: false };
    _minimapDotPool[idx] = d;
  }
  d.x = x; d.z = z; d.c = c; d.r = r;
  d.isPlayer = !!isPlayer; d.initial = initial || ''; d.yaw = yaw || 0; d.isMission = !!isMission;
  _minimapDots.push(d);
}

let _minimapTimer = 1.0;
let _hudNbrTimer = 1.0;
let _hudSquadTimer = 1.0;
let _menuRenderAccum = 1.0;
const _kickOff = new THREE.Vector3();

function animate(now) {
  requestAnimationFrame(animate);
  if (window._fodBenchActive) {
    lastTime = now;
    return;
  }
  initHudAnimCache();
  const hc = _hudAnimCache;

  const dt = Math.min((now - lastTime) / 1000, 0.1);
  lastTime = now;

  // On Chromebook / Lite hardware, throttle background 3D rendering to ~10 FPS while the menu overlay is open
  if (IS_LITE_HW && (!state.inGame || state.isPaused)) {
    _menuRenderAccum += dt;
    if (_menuRenderAccum < 0.10) return;
    _menuRenderAccum = 0;
  }

  // FPS Counter
  fpsCount++;
  fpsTimer += dt;
  if (fpsTimer >= 1.0) {
    if (hc.fpsEl) hc.fpsEl.innerText = `${fpsCount} FPS`;
    fpsCount = 0;
    fpsTimer = 0;
  }

  // Undo last frame's shake / body-motion offsets so they never leak into the real state
  camera.position.sub(shakeOffset);
  shakeOffset.set(0, 0, 0);
  camera.rotation.x -= bodyRot.x; camera.rotation.y -= bodyRot.y; camera.rotation.z -= bodyRot.z;
  bodyRot.set(0, 0, 0);

  // Hit-stop: slow the simulation to a crawl for a few frames on impact
  let simDt = dt;
  if (state.hitStop > 0) {
    state.hitStop -= dt;
    simDt = dt * 0.06;
  }

  if (state.inGame && !state.isDead && !state.isPaused) {
    updatePlayer(simDt);
    applyCarKnockback(simDt);
    updateEnemies(simDt);
    if (traffic) traffic.update(simDt, trafficHooks);
    keepPeopleOutOfRailCut();
    updatePickups(simDt);
    updateParticles(simDt);
    updateCombatTimers(simDt);
    updateMission(simDt);
    updateElevator(simDt);
    updateFerry(simDt);
    updateTaxi(simDt);
    updatePorterFlight(simDt);
    updateStreetcarRide(simDt);
    updateObservationDeck(simDt);
    updateTelescope(simDt);
    updateRotatingRestaurant(simDt);
    updateFireworks(simDt);
    if (window.multiplayer && window.multiplayer.update) {
      window.multiplayer.update(simDt);
    }
  } else if (window.multiplayer && window.multiplayer.connected && window.multiplayer.remotePlayers.size > 0) {
    updateEnemies(dt);
    keepPeopleOutOfRailCut();
    updateParticles(dt);
    window.multiplayer.update(dt);
  }

  if (traffic && (!state.inGame || state.isPaused || state.isDead)) traffic.silence();

  // City animation & dynamic lighting
  if (city) {
    try { city.update(dt, player.pos); } catch (e) { console.warn('city.update error:', e); }
  }
  if (state.inGame && !state.isDead && !state.isPaused && state.onSubway) {
    updateSubwayRide(simDt);
  }
  if (!islands && IS_LITE_HW && (player.pos.z > 180 || player.pos.y > 30 || state.onFerry || state.onIsland || state.onPlane)) {
    ensureIslandsLoaded();
  }
  if (islands) {
    if (IS_LITE_HW && islands.group) {
      islands.group.visible = !!(player.pos.z > 220 || player.pos.y > 30 || state.onFerry || state.onIsland || state.onPlane);
    }
    if (!islands.group || islands.group.visible) {
      try { islands.update(dt, player.pos); } catch (e) { console.warn('islands.update error:', e); }
    }
  }

  // Draw Toronto GPS Minimap & Sanctuary Radar (Retina DPR scaled, throttled to ~15 Hz)
  _minimapTimer += dt;
  if (city && hc.minimapCanvas && hc.minimapCtx && _minimapTimer >= 0.066) {
    _minimapTimer = 0;
    const mmDpr = ensureMinimapCanvasSize(hc.minimapCanvas);
    if (typeof hc.minimapCtx.setTransform === 'function') {
      hc.minimapCtx.setTransform(mmDpr, 0, 0, mmDpr, 0, 0);
    }
    _minimapDots.length = 0;
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      if (e.isDead || e.isKnockedOut || !e.rig || !e.rig.root) continue;
      let dotColor = '#ef4444';
      let dotRadius = 3.0;
      if (e.isStaggered) {
        dotColor = '#ffea00';
        dotRadius = 4.5;
      } else if (e.kind === 'civilian') {
        dotColor = '#22c55e';
        dotRadius = 2.8;
      } else if (e.kind === 'snatcher') {
        dotColor = '#c026d3';
        dotRadius = 3.5;
      }
      pushMinimapDot(e.rig.root.position.x, e.rig.root.position.z, dotColor, dotRadius);
    }
    for (let i = 0; i < crates.length; i++) {
      const c = crates[i];
      if (!c.destroyed) {
        pushMinimapDot(c.mesh.position.x, c.mesh.position.z, '#f59e0b', 2.5);
      }
    }
    if (window.multiplayer && window.multiplayer.remotePlayers) {
      window.multiplayer.remotePlayers.forEach(rp => {
        pushMinimapDot(
          rp.currentPos.x,
          rp.currentPos.z,
          rp.colorHexStr || '#38bdf8',
          5.5,
          true,
          rp.initial || (rp.name ? rp.name.charAt(0).toUpperCase() : 'P'),
          rp.currentYaw || 0,
          false
        );
      });
    }
    if (missionState.active && missionState.color && missionState.state === 'active') {
      pushMinimapDot(missionState.pos.x, missionState.pos.z, missionState.color.hex, 6, false, '', 0, true);
    }
    if (traffic && traffic.cars) {
      for (let i = 0; i < traffic.cars.length; i++) {
        const car = traffic.cars[i];
        pushMinimapDot(car.vx, car.vz, '#e5e7eb', 2);
      }
    }
    try {
      if (islands && islands.isInsideIslands(player.pos.x, player.pos.z)) {
        islands.drawMinimap(hc.minimapCtx, MINIMAP_LOGICAL_SIZE, player.pos, player.yaw, _minimapDots);
      } else {
        city.drawMinimap(hc.minimapCtx, MINIMAP_LOGICAL_SIZE, player.pos, player.yaw, _minimapDots);
      }
    } catch (e) {
      console.warn('drawMinimap error:', e);
    }

    // 1. Distance & status to CN Tower (Peace Sanctuary)
    if (hc.towerDistEl) {
      const towerDist = Math.round(Math.hypot(player.pos.x - city.landmarks.cnTower[0], player.pos.z - city.landmarks.cnTower[1]));
      let nextTowerText, nextTowerCol;
      if (player.pos.y > 50) {
        nextTowerText = player.pos.y > 345.5 ? '348m LOOKOUT' : '342m GLASS FLR';
        nextTowerCol = '#38bdf8';
      } else if (city.isInsidePeaceZone(player.pos.x, player.pos.z)) {
        nextTowerText = 'INSIDE';
        nextTowerCol = '#34d399';
      } else {
        nextTowerText = `${towerDist}m`;
        nextTowerCol = '#34d399';
      }
      if (hc.lastTowerText !== nextTowerText) { hc.lastTowerText = nextTowerText; hc.towerDistEl.innerText = nextTowerText; }
      if (hc.lastTowerCol !== nextTowerCol) { hc.lastTowerCol = nextTowerCol; hc.towerDistEl.style.color = nextTowerCol; }
    }

    // 2. Pointer & distance to Mission Goal
    if (hc.goalLabelEl && hc.goalDistEl && hc.goalRowEl) {
      if (missionState.active && missionState.landmark && missionState.color && missionState.state === 'active') {
        const mDist = Math.round(Math.hypot(player.pos.x - missionState.pos.x, player.pos.z - missionState.pos.z));
        const dx = missionState.pos.x - player.pos.x;
        const dz = missionState.pos.z - player.pos.z;
        const relAngle = Math.atan2(dx, dz) - player.yaw;
        const norm = (relAngle + Math.PI) % (Math.PI * 2) - Math.PI;
        let arrow = '↑';
        if (norm > Math.PI * 0.75 || norm < -Math.PI * 0.75) arrow = '↓';
        else if (norm > Math.PI * 0.25) arrow = '→';
        else if (norm < -Math.PI * 0.25) arrow = '←';
        else if (norm > 0.1) arrow = '↗';
        else if (norm < -0.1) arrow = '↖';

        const shortName = missionState.landmark.name.length > 10 ? missionState.landmark.name.slice(0, 9) + '.' : missionState.landmark.name;
        const nextLabel = `${shortName.toUpperCase()}:`;
        const nextDist = `${mDist}m ${arrow}`;
        const colHex = missionState.color.hex;
        if (hc.lastGoalLabel !== nextLabel) { hc.lastGoalLabel = nextLabel; hc.goalLabelEl.innerText = nextLabel; }
        if (hc.lastGoalDist !== nextDist) { hc.lastGoalDist = nextDist; hc.goalDistEl.innerText = nextDist; }
        if (hc.lastGoalCol !== colHex) { hc.lastGoalCol = colHex; hc.goalDistEl.style.color = colHex; }
        if (hc.lastGoalBorder !== colHex) { hc.lastGoalBorder = colHex; hc.goalRowEl.style.borderColor = colHex; }
        if (hc.lastGoalDisplay !== 'flex') { hc.lastGoalDisplay = 'flex'; hc.goalRowEl.style.display = 'flex'; }
      } else {
        if (hc.lastGoalLabel !== 'GOAL:') { hc.lastGoalLabel = 'GOAL:'; hc.goalLabelEl.innerText = 'GOAL:'; }
        if (hc.lastGoalDist !== 'NEXT SOON...') { hc.lastGoalDist = 'NEXT SOON...'; hc.goalDistEl.innerText = 'NEXT SOON...'; }
        if (hc.lastGoalCol !== '#f59e0b') { hc.lastGoalCol = '#f59e0b'; hc.goalDistEl.style.color = '#f59e0b'; }
        const borderDim = 'rgba(245, 158, 11, 0.3)';
        if (hc.lastGoalBorder !== borderDim) { hc.lastGoalBorder = borderDim; hc.goalRowEl.style.borderColor = borderDim; }
      }
    }
  }

  _hudNbrTimer += dt;
  if (_hudNbrTimer >= 0.125) {
    _hudNbrTimer = 0;
    updateNeighborhood();
  }

  _hudSquadTimer += dt;
  if (_hudSquadTimer >= 0.033) {
    _hudSquadTimer = 0;
    updateSquadTrackingHUD();
  }

  // Camera Shake (applied as a temporary offset, removed at the top of next frame)
  if (state.screenShake > 0) {
    shakeOffset.set(
      (Math.random() - 0.5) * state.screenShake * 0.012,
      (Math.random() - 0.5) * state.screenShake * 0.012,
      0
    );
    if (!canMoveTo(camera.position.x + shakeOffset.x, camera.position.z + shakeOffset.z)) {
      shakeOffset.x = 0;
      shakeOffset.z = 0;
    }
    camera.position.add(shakeOffset);
    state.screenShake *= Math.pow(0.82, dt * 60);
    if (state.screenShake < 0.05) state.screenShake = 0;
  }

  // Full-body kick motion seen through the eyes (zero alloc)
  if (state.isAttacking && state.currentAnimType === 'kick' && state.inGame && !state.isPaused) {
    const k = kickBodyPose(clamp01(state.attackProgress));
    const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
    _kickOff.set(-sy * k.fwd + cy * k.side, k.drop, -cy * k.fwd - sy * k.side);
    if (!canMoveTo(camera.position.x + _kickOff.x, camera.position.z + _kickOff.z)) {
      _kickOff.x = 0;
      _kickOff.z = 0;
    }
    shakeOffset.add(_kickOff);
    camera.position.add(_kickOff);
    bodyRot.set(k.pitch, k.yaw, k.roll);
    camera.rotation.x += k.pitch; camera.rotation.y += k.yaw; camera.rotation.z += k.roll;
  }

  // Camera punch + dynamic near plane & Berserk/Peameal speed FOV boost (respecting telescope zoom!)
  if (state.camPunch > 0.001 && state.inGame && !state.isPaused) {
    camera.rotation.x += state.camPunch * 0.018;
    state.camPunch *= Math.exp(-dt * 14);
  }
  let projChanged = false;
  const targetNear = (player.pos.y > 40 || state.onPlane || state.telescopeActive) ? 0.5 : 0.14;
  if (Math.abs(camera.near - targetNear) > 0.01) {
    camera.near = targetNear;
    projChanged = true;
  }
  if (!state.telescopeActive) {
    const boostFov = (keys['ShiftLeft'] || keys['ShiftRight'] ? 4 : 0)
      + (state.isBerserk ? 6 : 0)
      + (state.peamealBoostTimer > 0 ? 4 : 0);
    const targetFov = Math.min(92, BASE_FOV + boostFov) - state.camPunch * 2.5;
    if (Math.abs(camera.fov - targetFov) > 0.01) {
      camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-dt * 10));
      projChanged = true;
    }
  }
  if (projChanged) camera.updateProjectionMatrix();

  updateArmsRig(simDt);
  if (!window._fodPerfTick) window._fodPerfTick = { f: 0 };
  if ((window._fodPerfTick.f++ & 3) === 0) drawFace();

  // Live Adaptive FPS Resolution Governor: if any laptop dips <34 FPS for 2.2s, smoothly step down pixel ratio
  if (state.inGame && !state.isPaused && dt > 0.001 && dt < 0.25) {
    if (!window._fodAdapt) window._fodAdapt = { t: 0, n: 0, lowStreak: 0 };
    const ad = window._fodAdapt;
    ad.t += dt; ad.n++;
    if (ad.t >= 2.2) {
      const avgFps = ad.n / ad.t;
      ad.t = 0; ad.n = 0;
      if (avgFps < 34) {
        ad.lowStreak++;
        if (_adaptivePr > 0.72) {
          _adaptivePr = Math.max(0.72, Math.round((_adaptivePr - 0.14) * 100) / 100);
          renderer.setPixelRatio(_adaptivePr);
          if (composer) composer.setPixelRatio(_adaptivePr);
        }
      } else {
        ad.lowStreak = 0;
      }
    }
  }

  if (composer && getCityTimeOfDay() !== 'day') composer.render(dt);
  else renderer.render(scene, camera);
}

const _pForward = new THREE.Vector3();
const _pRight = new THREE.Vector3();
const _pMoveDir = new THREE.Vector3();

function updatePlayer(dt) {
  // Turning & Pitch: ArrowLeft/Right, Q, or J/L (100% immune to Windows WASD touchpad palm-rejection!)
  if (keys['ArrowLeft'] || keys['KeyQ'] || keys['KeyJ']) player.yaw += 2.5 * dt;
  if (keys['ArrowRight'] || keys['KeyL']) player.yaw -= 2.5 * dt;
  if (keys['PageUp'] || keys['KeyI']) player.pitch = Math.min(Math.PI / 2.3, player.pitch + 1.8 * dt);
  if (keys['PageDown'] || keys['KeyK']) player.pitch = Math.max(-Math.PI / 2.3, player.pitch - 1.8 * dt);

  camera.rotation.order = 'YXZ';
  camera.rotation.y = player.yaw;
  camera.rotation.x = player.pitch;

  // Inertial camera roll when strafing
  let rollTarget = 0;
  if (keys['KeyA']) rollTarget = 0.025;
  if (keys['KeyD']) rollTarget = -0.025;
  camera.rotation.z += (rollTarget - camera.rotation.z) * 0.1;

  // Movement input: Support W/S/A/D and Arrow keys by e.code (zero alloc)
  const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
  _pForward.set(-sy, 0, -cy);
  _pRight.set(cy, 0, -sy);
  _pMoveDir.set(0, 0, 0);

  if (keys['KeyW'] || keys['ArrowUp']) _pMoveDir.add(_pForward);
  if (keys['KeyS'] || keys['ArrowDown']) _pMoveDir.sub(_pForward);
  if (keys['KeyD']) _pMoveDir.add(_pRight);
  if (keys['KeyA']) _pMoveDir.sub(_pRight);
  const moveDir = _pMoveDir;

  // Autonomous AI Copilot / Watch AI Mode integration
  if (window.aiCopilot && window.aiCopilot.isActive) {
    window.aiCopilot.update(dt, player, state, city, enemies, traffic, missionState);
    if (moveDir.lengthSq() === 0 && window.aiCopilot.moveDir.lengthSq() > 0.01) {
      moveDir.copy(window.aiCopilot.moveDir);
    }
  }

  const isMoving = moveDir.lengthSq() > 0;
  if (isMoving) {
    moveDir.normalize();
    if (state.telescopeActive) {
      exitTelescope();
    }
  }

  if (!state.onSubway) {
    checkAutoBoardSubway();
  }

  if (state.inElevator || state.onFerry || state.onPlane || state.onStreetcar || state.onSubway || state.onTaxi) {
    if (state.onPlane) {
      camera.rotation.z += (porterFlightController.roll * 0.45 - camera.rotation.z) * 0.15;
    }
    if (state.onSubway) {
      updateSubwayRide(dt);
    }
    return;
  }

  if (state.peamealBoostTimer > 0) {
    state.peamealBoostTimer = Math.max(0, state.peamealBoostTimer - dt);
  }

  const aiActive = window.aiCopilot && window.aiCopilot.isActive;
  const isSprinting = aiActive ? window.aiCopilot.sprint : (keys['ShiftLeft'] || keys['ShiftRight'] || state.isBerserk || state.peamealBoostTimer > 0);
  const peamealMult = (state.peamealBoostTimer > 0) ? 1.45 : 1.0;
  const curSpeed = (isSprinting ? player.sprintSpeed : player.speed) * peamealMult;

  // Jump
  if (keys['Space'] && player.isGrounded) {
    player.velocity.y = player.jumpStrength;
    player.isGrounded = false;
  }

  // Gravity
  player.velocity.y -= 24.0 * dt;

  player.velocity.x = moveDir.x * curSpeed;
  player.velocity.z = moveDir.z * curSpeed;

  const nextX = player.pos.x + player.velocity.x * dt;
  const nextZ = player.pos.z + player.velocity.z * dt;

  if (canMoveTo(nextX, nextZ)) {
    player.pos.x = nextX;
    player.pos.z = nextZ;
  } else {
    if (canMoveTo(nextX, player.pos.z)) player.pos.x = nextX;
    if (canMoveTo(player.pos.x, nextZ)) player.pos.z = nextZ;
  }

  // Seamless walk-in boarding when stepping across the platform edge into the open TTC subway train!
  if (checkAutoBoardSubway()) {
    return;
  }

  // Vertical position clamping for Ground or Observation Deck (2 floors + stairs)
  let floorY = 0;
  if (islands && islands.isInsideIslands(player.pos.x, player.pos.z)) {
    floorY = islands.floorAt(player.pos.x, player.pos.z, player.pos.y);
  } else if (city && city.floorAt) {
    floorY = city.floorAt(player.pos.x, player.pos.z, player.pos.y);
  } else if (player.pos.y > 50) {
    floorY = getDeckFloorY(player.pos.x, player.pos.z, player.pos.y);
  }
  const minPlayerY = floorY + 1.7;

  player.pos.y += player.velocity.y * dt;
  const onSubwayStair = !!(city && city.subway && city.subway.getStairInfo && city.subway.getStairInfo(player.pos.x, player.pos.z));
  if (player.pos.y <= minPlayerY) {
    player.pos.y = minPlayerY;
    player.velocity.y = 0;
    player.isGrounded = true;
  } else if (player.isGrounded && (player.pos.y - minPlayerY < 0.65 || onSubwayStair) && !keys['Space']) {
    player.pos.y = minPlayerY;
    player.velocity.y = 0;
  }

  // Automatically sync underground state when walking down or up the physical subway stairs!
  const nowUnderground = (player.pos.y < -4.0);
  if (nowUnderground && !state.isUnderground) {
    state.isUnderground = true;
    syncSceneFog();
    // Have the 6-car TTC Line 1 train waiting at the nearest station platform when walking down the stairs!
    if (city && city.subway && city.subway.stations && city.subway.state) {
      const stations = city.subway.stations;
      let bestIdx = 0, bestD = Infinity;
      for (let i = 0; i < stations.length; i++) {
        const d = Math.hypot(player.pos.x - stations[i].x, player.pos.z - stations[i].z);
        if (d < bestD) { bestD = d; bestIdx = i; }
      }
      const st = stations[bestIdx];
      const tState = city.subway.state;
      tState.currentStopIdx = bestIdx;
      tState.nextStopIdx = (bestIdx + 1) % stations.length;
      tState.isStopped = true;
      tState.doorsOpen = true;
      tState.stopTimer = 9.0;
      tState.progress = 0;
      tState.x = st.x - 7.4;
      tState.z = st.z;
      tState.heading = Math.PI;
      if (city.subway.train) {
        city.subway.train.position.set(tState.x, tState.y, tState.z);
        city.subway.train.rotation.y = 0;
      }
    }
  } else if (!nowUnderground && state.isUnderground && !state.onSubway) {
    state.isUnderground = false;
    syncSceneFog();
  }

  if (isMoving && player.isGrounded) {
    player.bobTimer += dt * (isSprinting ? 16 : 10);
  } else {
    player.bobTimer *= 0.8;
  }

  // --- Peace Sanctuary Aura & Transition Check ---
  const insidePeace = (city && player.pos.y <= 50) ? city.isInsidePeaceZone(player.pos.x, player.pos.z, player.pos.y) : false;

  if (insidePeace !== state.wasInsidePeace) {
    state.wasInsidePeace = insidePeace;
    triggerPeaceZoneBanner(insidePeace);
  }

  if (insidePeace) {
    // Regenerate Vitality & Shield continuously
    if (state.health < 100) {
      state.health = Math.min(100, state.health + 8.0 * dt);
      updateHUDHealth();
    }
    if (state.armor < 50) {
      state.armor = Math.min(50, state.armor + 5.0 * dt);
      updateHUDHealth();
    }
    const statusPill = document.getElementById('peace-zone-status');
    if (statusPill && statusPill.innerText !== '🕊️ PEACE SANCTUARY') {
      statusPill.className = 'peace-status-pill safe';
      statusPill.innerText = '🕊️ PEACE SANCTUARY';
    }
  } else {
    const statusPill = document.getElementById('peace-zone-status');
    if (statusPill && statusPill.innerText !== '⚔️ COMBAT ZONE') {
      statusPill.className = 'peace-status-pill danger';
      statusPill.innerText = '⚔️ COMBAT ZONE';
    }
  }
}

function canMoveTo(x, z) {
  const pY = player.pos.y;
  if (pY > 50) {
    if (!city || !city.landmarks || !city.landmarks.cnTower) return true;
    const cx = city.landmarks.cnTower[0];
    const cz = city.landmarks.cnTower[1];
    const r = Math.hypot(x - cx, z - cz);
    // Real CN Tower: solid concrete core housing elevators & emergency stairs (r < 6.8m)
    // and outer glass curtain boundary (r > 23.2m)
    if (r < 6.8 || r > 23.2) return false;

    // Body blocking on deck against living deck enemies ON THE SAME FLOOR
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      if (e.isDead || e.isKnockedOut || !e.isDeckEnemy) continue;
      const ePos = e.rig ? e.rig.root.position : null;
      if (!ePos) continue;

      // Ignore enemies on a different deck floor (Floor 1 vs Floor 2 have 6m vertical separation)
      if (Math.abs(pY - ePos.y) > 2.2) continue;

      const dNew = Math.hypot(x - ePos.x, z - ePos.z);
      const minBodyDist = 0.75; // physical contact distance
      if (dNew < minBodyDist) {
        if (state.isBerserk) return true;
        const dCurr = Math.hypot(player.pos.x - ePos.x, player.pos.z - ePos.z);
        if (dNew < dCurr) return false;
      }
    }
    return true;
  }

  if (islands && islands.isInsideIslands(x, z)) {
    return islands.canMoveTo(x, z, 0.78, pY);
  }

  if (city) {
    if (!city.canMoveTo(x, z, 0.78, pY)) return false;
  } else {
    if (Math.abs(x) > 38 || Math.abs(z) > 38) return false;

    const pRadius = 0.6;
    for (let i = 0; i < colliders.length; i++) {
      const box = colliders[i].box;
      if (x + pRadius > box.min.x && x - pRadius < box.max.x &&
        z + pRadius > box.min.z && z - pRadius < box.max.z) {
        return false;
      }
    }
  }

  for (let i = 0; i < crates.length; i++) {
    const c = crates[i];
    if (!c.destroyed) {
      const cp = c.mesh.position;
      if (Math.abs(x - cp.x) < 1.3 && Math.abs(z - cp.z) < 1.3 && Math.hypot(x - cp.x, z - cp.z) < 1.3) {
        return false;
      }
    }
  }

  // --- Solid Fighter & Guard Physical Body Blocking (AABB early-reject before hypot) ---
  const minFighterDist = 0.75;
  for (let i = 0; i < enemies.length; i++) {
    const e = enemies[i];
    if (e.isDead || e.isKnockedOut || e.isDeckEnemy) continue;
    const ePos = e.rig ? e.rig.root.position : (e.sprite ? e.sprite.position : null);
    if (!ePos) continue;

    if (pY > 50) continue;
    if (Math.abs(pY - ePos.y) > 2.2) continue;
    const dx = x - ePos.x;
    if (dx >= minFighterDist || dx <= -minFighterDist) continue;
    const dz = z - ePos.z;
    if (dz >= minFighterDist || dz <= -minFighterDist) continue;

    const dNew = Math.hypot(dx, dz);
    if (dNew < minFighterDist) {
      if (state.isBerserk) {
        const pushX = ePos.x - player.pos.x;
        const pushZ = ePos.z - player.pos.z;
        const pLen = Math.hypot(pushX, pushZ) || 1;
        e.vx += (pushX / pLen) * 16;
        e.vz += (pushZ / pLen) * 16;
        e.flinchTimer = 0.25;
        triggerScreenShake(4);
        return true;
      }

      const dCurr = Math.hypot(player.pos.x - ePos.x, player.pos.z - ePos.z);
      if (dNew < dCurr) {
        return false;
      }
    }
  }

  return true;
}

// Knockback, crowd separation and car hits move people without collision checks. Anyone who
// ends up standing over the open rail cut is put back on the nearest curb instead of floating.
function keepPeopleOutOfRailCut() {
  if (!city || !city.pushOutOfTrench) return;
  for (let i = 0; i < enemies.length; i++) {
    const e = enemies[i];
    if (e.isDead || e.isKnockedOut || !e.rig || !e.rig.root.visible || e.isDeckEnemy || e.isSubwayCitizen) continue;
    const p = e.rig.root.position;
    if (p.z > 250 || p.z < -250 || p.y > 20 || p.x < -905 || p.x > 865) continue;
    const fix = city.pushOutOfTrench(p.x, p.z, 1.2);
    if (fix) { p.x = fix[0]; p.z = fix[1]; }
  }
  if (player.pos.y < 20 && player.pos.z <= 250 && player.pos.z >= -250 && player.pos.x >= -905 && player.pos.x <= 865 && !state.inElevator) {
    const fix = city.pushOutOfTrench(player.pos.x, player.pos.z, 1.2);
    if (fix && player.pos.y > -1) { player.pos.x = fix[0]; player.pos.z = fix[1]; }
  }
}

const _netTargetPool = [{ pos: null, remoteId: null, inPeace: false, dead: false }];
const _netTargets = [];
const _sepNearEnemies = [];
let _gloryPromptEl = null;
let _lastGloryActive = null;

function pickNearestNetTarget(epos, anyAlive) {
  let best = _netTargets[0], bd = Infinity;
  for (let i = 0; i < _netTargets.length; i++) {
    const t = _netTargets[i];
    if (anyAlive && t.dead) continue;
    const d = Math.hypot(t.pos.x - epos.x, t.pos.z - epos.z);
    if (d < bd) { bd = d; best = t; }
  }
  return anyAlive ? best : null;
}

function updateEnemies(dt) {
  let nearestStaggered = null;
  let minDist = 4.0;
  const nowMs = Date.now();
  const playerY = player.pos.y;
  const playerInPeace = (city && playerY <= 50) ? city.isInsidePeaceZone(player.pos.x, player.pos.z, playerY) : false;

  // Ambient subway train passenger animations (only animate when player is underground)
  if (subwayTrainPassengers.length > 0 && playerY < -2.0) {
    const pTime = nowMs * 0.0018;
    for (let i = 0; i < subwayTrainPassengers.length; i++) {
      const sp = subwayTrainPassengers[i];
      if (sp && sp.headPivot) {
        sp.headPivot.rotation.y = Math.sin(pTime + i * 1.5) * 0.18;
      }
    }
  }

  // Pooled target list: local player + any active peers when hosting (zero alloc)
  const localAway = state.isDead || state.isPaused || !state.inGame;
  _netTargetPool[0].pos = player.pos;
  _netTargetPool[0].remoteId = null;
  _netTargetPool[0].inPeace = playerInPeace;
  _netTargetPool[0].dead = localAway;
  _netTargets.length = 1;
  _netTargets[0] = _netTargetPool[0];
  let maxPlayerZ = player.pos.z;
  let minPlayerY = playerY;
  let anyAlive = !localAway;

  if (isNetHostWithPeers()) {
    let tIdx = 1;
    window.multiplayer.remotePlayers.forEach((rp, id) => {
      const ep = rp.eyePos;
      if (!_netTargetPool[tIdx]) {
        _netTargetPool[tIdx] = { pos: null, remoteId: null, inPeace: false, dead: false };
      }
      const slot = _netTargetPool[tIdx++];
      slot.pos = ep;
      slot.remoteId = id;
      slot.inPeace = (city && ep.y <= 50) ? city.isInsidePeaceZone(ep.x, ep.z, ep.y) : false;
      slot.dead = !(rp.health > 0);
      if (!slot.dead) anyAlive = true;
      if (ep.z > maxPlayerZ) maxPlayerZ = ep.z;
      if (ep.y < minPlayerY) minPlayerY = ep.y;
      _netTargets.push(slot);
    });
  }

  // Lazy-stream island citizens when approaching harbour/islands; unload cleanly after 12s back downtown
  if (maxPlayerZ > 550 || state.onFerry || state.onIsland) {
    ensureIslandCitizensPopulated();
  } else if (maxPlayerZ < 200 && !state.onFerry && !state.onIsland && !state.onPlane && minPlayerY < 20) {
    islandLeaveUnloadTimer += dt;
    if (islandLeaveUnloadTimer > 12.0) {
      islandLeaveUnloadTimer = 0;
      unloadDistantIslandCitizens();
    }
  } else {
    islandLeaveUnloadTimer = 0;
  }

  // Dynamic Roaming Distance Culling & Local Neighborhood Respawn
  state.enemyRoamingTimer = (state.enemyRoamingTimer || 0) + dt;
  if (state.enemyRoamingTimer >= 1.2 && !isNetGuest()) {
    state.enemyRoamingTimer = 0;
    const cfg = DIFFICULTY_CONFIGS[state.difficulty || 'medium'] || DIFFICULTY_CONFIGS.medium;

    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i];
      if (e.isDead || e.isKnockedOut || e.isMissionGuard || e.isDeckEnemy || e.isRemoteMirror || e.isSubwayCitizen) continue;
      if ((e.kind === 'civilian' || e.isIslandCitizen) && !e.isDynamicIslandSpawn) continue;

      const d = nearestPlayerDist(e.rig.root.position.x, e.rig.root.position.z);
      if (d > (e.isDynamicIslandSpawn ? 140 : 115)) {
        disposeFighterRig(e.rig);
        enemies.splice(i, 1);
        if (!e.isDynamicIslandSpawn) spawnSingleReinforcement();
      }
    }

    let aliveAmbient = 0;
    let nearbyCitizens = 0;
    const onIslandsNow = (player.pos.z > 840 || (typeof islands !== 'undefined' && islands && islands.isInsideIslands && islands.isInsideIslands(player.pos.x, player.pos.z)));
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      if (e.isDead) continue;
      if (!e.isMissionGuard && !e.isDeckEnemy && e.kind !== 'civilian' && !e.isIslandCitizen && !e.isSubwayCitizen) {
        aliveAmbient++;
      }
      if (onIslandsNow && (e.kind === 'civilian' || e.isIslandCitizen) && e.rig && e.rig.root) {
        if (nearestPlayerDist(e.rig.root.position.x, e.rig.root.position.z) < 65) nearbyCitizens++;
      }
    }
    if (aliveAmbient < cfg.targetEnemies) {
      spawnSingleReinforcement();
    }

    if (onIslandsNow && nearbyCitizens < 24 && enemies.length < 235) {
      const toSpawn = Math.min(4, 24 - nearbyCitizens);
      for (let s = 0; s < toSpawn; s++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 14 + Math.random() * 42;
        const sx = player.pos.x + Math.cos(angle) * dist;
        const sz = player.pos.z + Math.sin(angle) * dist;
        const onRwy = (sx < -850 && sz > 840) && (
          (typeof islands !== 'undefined' && islands && islands.isAirportRunway && islands.isAirportRunway(sx, sz)) ||
          (typeof city !== 'undefined' && city && city.isAirportRunway && city.isAirportRunway(sx, sz))
        );
        if (onRwy) continue;
        if (city && city.canMoveTo && city.canMoveTo(sx, sz, 0.5, 0.55)) {
          const archIdx = Math.floor(Math.random() * CIVILIAN_ARCHETYPES.length);
          const cit = spawnEnemy(sx, sz, 'civilian', archIdx);
          if (cit) {
            cit.isIslandCitizen = true;
            cit.isDynamicIslandSpawn = true;
          }
        }
      }
    }
  }

  _sepNearEnemies.length = 0;
  const fallbackTarget = _netTargets[0];

  for (let idx = 0; idx < enemies.length; idx++) {
    const enemy = enemies[idx];

    if (enemy.hitFlashTimer > 0) {
      enemy.hitFlashTimer -= dt;
      if (enemy.hitFlashTimer <= 0 && !enemy.isDead && !enemy.isStaggered) {
        restoreEnemyTint(enemy);
      }
    }

    // 1. Knockout knockdown animation
    if (enemy.isKnockedOut) {
      if (enemy.koProgress < 1.0) {
        enemy.koProgress = Math.min(1.0, enemy.koProgress + dt * 3.2);
        enemy.rig.root.rotation.x = -Math.PI / 2 * enemy.koProgress;
        enemy.rig.root.position.y = (enemy.deckFloorY || 0) + 0.22 * (1 - enemy.koProgress) + 0.12 * enemy.koProgress;
        enemy.rig.leftLegPivot.rotation.x = 0.35 * enemy.koProgress;
        enemy.rig.rightLegPivot.rotation.x = 0.45 * enemy.koProgress;
        enemy.rig.leftArmPivot.rotation.x = 0.5 * enemy.koProgress;
        enemy.rig.rightArmPivot.rotation.x = 0.5 * enemy.koProgress;
      }
      continue;
    }

    if (enemy.isDead) continue;

    const ePos = enemy.rig.root.position;
    const distToPlayer = Math.hypot(ePos.x - player.pos.x, ePos.y - playerY, ePos.z - player.pos.z);

    // Hide underground subway platform commuters when player is on surface street/sky
    const subwayHidden = !!(enemy.isSubwayCitizen && playerY > -2.0);
    const rootVisible = !subwayHidden && (distToPlayer < 210);
    enemy.rig.root.visible = rootVisible;
    if (enemy.rig.shadowCaster) {
      enemy.rig.shadowCaster.castShadow = rootVisible && (distToPlayer < 55);
    }
    if (enemy.rig.nameplateSprite) {
      enemy.rig.nameplateSprite.visible = rootVisible && (distToPlayer < 58) && (Math.abs(ePos.y - playerY) < 12);
    }

    // Safety escort: keep citizens strictly off active airport runways and taxiways
    if (enemy.kind === 'civilian' && ePos.x < -850 && ePos.z > 840) {
      const onRunway = (typeof islands !== 'undefined' && islands && islands.isAirportRunway && islands.isAirportRunway(ePos.x, ePos.z)) ||
        (typeof city !== 'undefined' && city && city.isAirportRunway && city.isAirportRunway(ePos.x, ePos.z));
      if (onRunway) {
        ePos.set(-1060 + (Math.random() - 0.5) * 16, 0.55, 938 + (Math.random() - 0.5) * 6);
        enemy._lastFloorX = undefined;
        enemy.wanderAngle = Math.PI;
        enemy.wanderTimer = 3.0;
      }
    }

    // Network mirror of a host-owned NPC: render only, no AI
    if (enemy.isRemoteMirror) {
      updateMirrorEnemy(enemy, dt);
      if (enemy.isStaggered && distToPlayer < minDist) {
        nearestStaggered = enemy; minDist = distToPlayer;
      }
      continue;
    }

    // Pick nearest living player (zero alloc)
    const picked = pickNearestNetTarget(ePos, anyAlive);
    const tpos = picked ? picked.pos : fallbackTarget.pos;
    const tgtRemoteId = picked ? picked.remoteId : fallbackTarget.remoteId;
    const targetInPeace = picked ? picked.inPeace : true;
    const distToTarget = Math.hypot(ePos.x - tpos.x, ePos.y - tpos.y, ePos.z - tpos.z);

    // Distance LOD: skip physics, collision & limb animations for NPCs > 135m from any player
    if (distToPlayer > 135 && distToTarget > 135 && Math.abs(enemy.vx) < 0.05 && Math.abs(enemy.vz) < 0.05 && !enemy.isStaggered) {
      continue;
    }

    if (Math.abs(ePos.x - player.pos.x) <= 95 && Math.abs(ePos.z - player.pos.z) <= 95) {
      _sepNearEnemies.push(enemy);
    }

    // Apply knockback velocity
    if (Math.abs(enemy.vx) > 0.001 || Math.abs(enemy.vz) > 0.001) {
      const nextKx = ePos.x + enemy.vx * dt;
      const nextKz = ePos.z + enemy.vz * dt;
      if (!city || city.canMoveTo(nextKx, nextKz, 0.45, ePos.y)) {
        ePos.x = nextKx;
        ePos.z = nextKz;
      } else {
        enemy.vx = 0;
        enemy.vz = 0;
      }
      enemy.vx *= 0.86;
      enemy.vz *= 0.86;
    }

    // Keep within world bounds
    if (enemy.isDeckEnemy && city && city.landmarks && city.landmarks.cnTower) {
      ePos.y = enemy.deckFloorY || 342.0;
      const cx = city.landmarks.cnTower[0];
      const cz = city.landmarks.cnTower[1];
      const edx = ePos.x - cx;
      const edz = ePos.z - cz;
      const er = Math.hypot(edx, edz);
      if (er < 5.2 && er > 0.01) {
        ePos.x = cx + (edx / er) * 5.2;
        ePos.z = cz + (edz / er) * 5.2;
      } else if (er > 21.2) {
        ePos.x = cx + (edx / er) * 21.2;
        ePos.z = cz + (edz / er) * 21.2;
      }
    } else if (enemy.isSubwayCitizen) {
      const pY = (city && city.subway) ? city.subway.platformY : -14.0;
      ePos.y = pY;
      if (city && city.subway && Array.isArray(city.subway.stations)) {
        const st = city.subway.stations.find(s => s.id === enemy.subwayStationId);
        if (st) {
          ePos.x = Math.max(st.x - 4.5, Math.min(st.x + 4.5, ePos.x));
          ePos.z = Math.max(st.z - 30.0, Math.min(st.z + 30.0, ePos.z));
        }
      }
    } else if (enemy.isIslandCitizen || ePos.z > 840 || (typeof islands !== 'undefined' && islands && islands.isInsideIslands && islands.isInsideIslands(ePos.x, ePos.z))) {
      const izBase = (typeof islands !== 'undefined' && islands && islands.Z_BASE) ? islands.Z_BASE : 1200;
      ePos.x = Math.max(-1450, Math.min(1350, ePos.x));
      ePos.z = Math.max(izBase - 360, Math.min(izBase + 620, ePos.z));
    } else if (city && city.bounds) {
      ePos.x = Math.max(city.bounds.minX + 5, Math.min(city.bounds.maxX - 5, ePos.x));
      ePos.z = Math.max(city.bounds.minZ + 5, Math.min(city.bounds.maxZ - 5, ePos.z));
    } else {
      ePos.x = Math.max(-36, Math.min(36, ePos.x));
      ePos.z = Math.max(-36, Math.min(36, ePos.z));
    }

    // Update ground NPCs vertical elevation only when moved significantly
    if (!enemy.isDeckEnemy && !enemy.isSubwayCitizen && city && city.floorAt) {
      if (enemy._lastFloorX === undefined || Math.abs(ePos.x - enemy._lastFloorX) > 0.12 || Math.abs(ePos.z - enemy._lastFloorZ) > 0.12) {
        enemy._lastFloorX = ePos.x;
        enemy._lastFloorZ = ePos.z;
        ePos.y = city.floorAt(ePos.x, ePos.z, ePos.y);
      }
    }

    // Peace Sanctuary Repulsion: push street enemies away from ground sanctuary
    if (city && city.peaceZone && !enemy.isDeckEnemy) {
      const edx = ePos.x - city.peaceZone.x;
      const edz = ePos.z - city.peaceZone.z;
      const minSafeDist = city.peaceZone.radius + 3.0;
      if (Math.abs(edx) < minSafeDist && Math.abs(edz) < minSafeDist) {
        const edist = Math.hypot(edx, edz);
        if (edist < minSafeDist && edist > 0.05) {
          const push = (minSafeDist - edist);
          const px = ePos.x + (edx / edist) * push;
          const pz = ePos.z + (edz / edist) * push;
          if (!city || city.canMoveTo(px, pz, 0.45, ePos.y)) {
            ePos.x = px;
            ePos.z = pz;
          }
          enemy.vx += (edx / edist) * 6.0;
          enemy.vz += (edz / edist) * 6.0;
        }
      }
    }

    // Rotate whole body to face target
    enemy.rig.root.rotation.y = Math.atan2(tpos.x - ePos.x, tpos.z - ePos.z);

    // Handle Flinch on Hit
    if (enemy.flinchTimer > 0) {
      enemy.flinchTimer -= dt;
      enemy.rig.torsoPivot.rotation.x = 0.35;
      enemy.rig.headPivot.rotation.x = -0.3;
    } else {
      enemy.rig.torsoPivot.rotation.x = 0;
      enemy.rig.headPivot.rotation.x = 0;
    }

    // Check Stagger state (debounced material color flip)
    if (enemy.isStaggered) {
      enemy.staggerTimer -= dt;
      if (enemy.staggerTimer <= 0) {
        enemy.isStaggered = false;
        enemy._lastStaggerFlash = -1;
        restoreEnemyTint(enemy);
        enemy.rig.updateNameplate(enemy.hp, enemy.maxHp, false);
      } else {
        const flashState = Math.sin(nowMs * 0.02) > 0 ? 1 : 0;
        if (enemy._lastStaggerFlash !== flashState) {
          enemy._lastStaggerFlash = flashState;
          setEnemyTint(enemy, flashState ? 0xffea00 : 0xef4444);
        }
        enemy.rig.updateNameplate(enemy.hp, enemy.maxHp, true);
      }
      enemy.rig.torsoPivot.rotation.x = 0.3;
      enemy.rig.headPivot.rotation.z = Math.sin(nowMs * 0.007) * 0.25;
      enemy.rig.leftArmPivot.rotation.x = -0.3;
      enemy.rig.rightArmPivot.rotation.x = -0.3;
    }

    // Track Glory Target
    if (enemy.isStaggered && distToPlayer < minDist) {
      nearestStaggered = enemy;
      minDist = distToPlayer;
    }

    const isDifferentFloor = (enemy.isDeckEnemy && Math.abs(tpos.y - ePos.y) > 2.5) ||
      (!enemy.isDeckEnemy && tpos.y > 50);

    // =========================================================================
    // CIVILIAN AI BEHAVIOR (NON-VIOLENT CITIZEN)
    // =========================================================================
    if (enemy.kind === 'civilian') {
      if (enemy.isFleeing || enemy.fleeTimer > 0) {
        enemy.fleeTimer -= dt;
        if (enemy.fleeTimer <= 0) enemy.isFleeing = false;

        let fdx = ePos.x - tpos.x;
        let fdz = ePos.z - tpos.z;
        const fLen = Math.hypot(fdx, fdz);
        if (fLen < 0.1) { fdx = 1; fdz = 0; }
        else { fdx /= fLen; fdz /= fLen; }

        const nextCx = ePos.x + fdx * (enemy.speed * 1.5) * dt;
        const nextCz = ePos.z + fdz * (enemy.speed * 1.5) * dt;
        const fleeRunway = (nextCx < -850 && nextCz > 840) && (
          (typeof islands !== 'undefined' && islands && islands.isAirportRunway && islands.isAirportRunway(nextCx, nextCz)) ||
          (typeof city !== 'undefined' && city && city.isAirportRunway && city.isAirportRunway(nextCx, nextCz))
        );
        if (!fleeRunway && (!city || city.canMoveTo(nextCx, nextCz, 0.4, ePos.y))) {
          ePos.x = nextCx;
          ePos.z = nextCz;
        }
        enemy.rig.root.rotation.y = Math.atan2(fdx, fdz);

        enemy.walkPhase += dt * enemy.speed * 5.5;
        const legSwing = Math.sin(enemy.walkPhase) * 0.7;
        enemy.rig.leftLegPivot.rotation.x = legSwing;
        enemy.rig.leftCalfPivot.rotation.x = Math.max(0, -legSwing * 0.7);
        enemy.rig.rightLegPivot.rotation.x = -legSwing;
        enemy.rig.rightCalfPivot.rotation.x = Math.max(0, legSwing * 0.7);

        enemy.rig.leftArmPivot.rotation.x = -legSwing * 0.9;
        enemy.rig.rightArmPivot.rotation.x = legSwing * 0.9;
        enemy.rig.torsoPivot.position.y = 0.98 + Math.abs(Math.sin(enemy.walkPhase * 2)) * 0.05;
      } else {
        enemy.wanderTimer = (enemy.wanderTimer || 3.0) - dt;
        if (enemy.wanderTimer <= 0) {
          enemy.wanderAngle = (enemy.wanderAngle || 0) + (Math.random() - 0.5) * Math.PI * 0.8;
          enemy.wanderTimer = 3.0 + Math.random() * 4.0;
        }

        const wx = Math.sin(enemy.wanderAngle);
        const wz = Math.cos(enemy.wanderAngle);
        const nextCx = ePos.x + wx * (enemy.speed * 0.6) * dt;
        const nextCz = ePos.z + wz * (enemy.speed * 0.6) * dt;
        const entersRunway = (nextCx < -850 && nextCz > 840) && (
          (typeof islands !== 'undefined' && islands && islands.isAirportRunway && islands.isAirportRunway(nextCx, nextCz)) ||
          (typeof city !== 'undefined' && city && city.isAirportRunway && city.isAirportRunway(nextCx, nextCz))
        );
        if (!entersRunway && (!city || city.canMoveTo(nextCx, nextCz, 0.4, ePos.y))) {
          ePos.x = nextCx;
          ePos.z = nextCz;
        } else {
          enemy.wanderAngle = (enemy.wanderAngle || 0) + Math.PI * 0.75;
          enemy.wanderTimer = 1.0;
        }
        enemy.rig.root.rotation.y = enemy.wanderAngle;

        enemy.walkPhase += dt * enemy.speed * 2.8;
        const legSwing = Math.sin(enemy.walkPhase) * 0.45;
        enemy.rig.leftLegPivot.rotation.x = legSwing;
        enemy.rig.leftCalfPivot.rotation.x = Math.max(0, -legSwing * 0.4);
        enemy.rig.rightLegPivot.rotation.x = -legSwing;
        enemy.rig.rightCalfPivot.rotation.x = Math.max(0, legSwing * 0.4);

        enemy.rig.leftArmPivot.rotation.set(-legSwing * 0.4, 0, 0.08);
        enemy.rig.rightArmPivot.rotation.set(legSwing * 0.4, 0, -0.08);
        enemy.rig.leftForearmPivot.rotation.set(-0.2, 0, 0);
        enemy.rig.rightForearmPivot.rotation.set(-0.2, 0, 0);
        enemy.rig.torsoPivot.position.y = 0.98 + Math.abs(Math.sin(enemy.walkPhase * 2)) * 0.02;
      }
      continue;
    }

    // Body Snatcher proximity trigger: unmask if player gets within 10m
    if (enemy.kind === 'snatcher' && !enemy.unmasked && distToTarget <= 10.0 && !targetInPeace && !isDifferentFloor) {
      exposeBodySnatcher(enemy);
    }

    // Disguised Snatchers wander peacefully until exposed
    if (enemy.kind === 'snatcher' && !enemy.unmasked) {
      enemy.wanderTimer = (enemy.wanderTimer || 3.0) - dt;
      if (enemy.wanderTimer <= 0) {
        enemy.wanderAngle = (enemy.wanderAngle || 0) + (Math.random() - 0.5) * Math.PI * 0.8;
        enemy.wanderTimer = 3.0 + Math.random() * 4.0;
      }
      const wx = Math.sin(enemy.wanderAngle);
      const wz = Math.cos(enemy.wanderAngle);
      const nextEx = ePos.x + wx * (enemy.speed * 0.6) * dt;
      const nextEz = ePos.z + wz * (enemy.speed * 0.6) * dt;
      const entersRunway = (nextEx < -850 && nextEz > 840) && (
        (typeof islands !== 'undefined' && islands && islands.isAirportRunway && islands.isAirportRunway(nextEx, nextEz)) ||
        (typeof city !== 'undefined' && city && city.isAirportRunway && city.isAirportRunway(nextEx, nextEz))
      );
      if (!entersRunway && (!city || city.canMoveTo(nextEx, nextEz, 0.4, 0))) {
        ePos.x = nextEx;
        ePos.z = nextEz;
      } else {
        enemy.wanderAngle = (enemy.wanderAngle || 0) + Math.PI * 0.75;
        enemy.wanderTimer = 1.0;
      }
      enemy.rig.root.rotation.y = enemy.wanderAngle;

      enemy.walkPhase += dt * enemy.speed * 2.8;
      const legSwing = Math.sin(enemy.walkPhase) * 0.45;
      enemy.rig.leftLegPivot.rotation.x = legSwing;
      enemy.rig.leftCalfPivot.rotation.x = Math.max(0, -legSwing * 0.4);
      enemy.rig.rightLegPivot.rotation.x = -legSwing;
      enemy.rig.rightCalfPivot.rotation.x = Math.max(0, legSwing * 0.4);
      enemy.rig.leftArmPivot.rotation.set(-legSwing * 0.4, 0, 0.08);
      enemy.rig.rightArmPivot.rotation.set(legSwing * 0.4, 0, -0.08);
      continue;
    }

    // AI Chasing, Footwork & Punch Attacks
    if (!enemy.isStaggered) {
      const aggroLimit = enemy.aggroDist || 45;
      const isMoving = !targetInPeace && !isDifferentFloor && distToTarget > 1.35 && distToTarget < aggroLimit;

      if (isMoving) {
        const cdx = tpos.x - ePos.x;
        const cdz = tpos.z - ePos.z;
        const cLen = Math.hypot(cdx, cdz) || 1;
        const nextEx = ePos.x + (cdx / cLen) * enemy.speed * dt;
        const nextEz = ePos.z + (cdz / cLen) * enemy.speed * dt;
        const nextDist = Math.hypot(nextEx - tpos.x, nextEz - tpos.z);
        if (nextDist >= 1.35) {
          if (!city || city.canMoveTo(nextEx, nextEz, 0.45, ePos.y)) {
            ePos.x = nextEx;
            ePos.z = nextEz;
          }
        }

        enemy.walkPhase += dt * enemy.speed * 3.8;
        const legSwing = Math.sin(enemy.walkPhase) * 0.6;
        enemy.rig.leftLegPivot.rotation.x = legSwing;
        enemy.rig.leftCalfPivot.rotation.x = Math.max(0, -legSwing * 0.6);
        enemy.rig.rightLegPivot.rotation.x = -legSwing;
        enemy.rig.rightCalfPivot.rotation.x = Math.max(0, legSwing * 0.6);

        enemy.rig.torsoPivot.position.y = 0.98 + Math.abs(Math.sin(enemy.walkPhase * 2)) * 0.04;
        enemy.rig.torsoPivot.rotation.y = Math.sin(enemy.walkPhase) * 0.12;
      } else {
        enemy.rig.leftLegPivot.rotation.x = 0.1;
        enemy.rig.leftCalfPivot.rotation.x = 0;
        enemy.rig.rightLegPivot.rotation.x = -0.15;
        enemy.rig.rightCalfPivot.rotation.x = 0.1;
        enemy.rig.torsoPivot.position.y = 0.98 + Math.sin(nowMs * 0.005) * 0.02;

        if (enemy.isMissionGuard && enemy.guardAnchor && distToTarget >= aggroLimit) {
          const dAnchor = Math.hypot(enemy.guardAnchor.x - ePos.x, enemy.guardAnchor.z - ePos.z);
          if (dAnchor > 6.0) {
            const gdx = (enemy.guardAnchor.x - ePos.x) / dAnchor;
            const gdz = (enemy.guardAnchor.z - ePos.z) / dAnchor;
            const gx = ePos.x + gdx * (enemy.speed * 0.6) * dt;
            const gz = ePos.z + gdz * (enemy.speed * 0.6) * dt;
            if (!city || city.canMoveTo(gx, gz, 0.45, ePos.y)) {
              ePos.x = gx;
              ePos.z = gz;
            }
            enemy.rig.root.rotation.y = Math.atan2(gdx, gdz);
          }
        }
      }

      const flatToTarget = Math.hypot(ePos.x - tpos.x, ePos.z - tpos.z);
      if (!isDifferentFloor && flatToTarget < 1.10 && flatToTarget > 0.05) {
        const overlap = 1.10 - flatToTarget;
        const pushX = (ePos.x - tpos.x) / flatToTarget;
        const pushZ = (ePos.z - tpos.z) / flatToTarget;
        const sepX = ePos.x + pushX * overlap;
        const sepZ = ePos.z + pushZ * overlap;
        if (!city || city.canMoveTo(sepX, sepZ, 0.45, ePos.y)) {
          ePos.x = sepX;
          ePos.z = sepZ;
        }
      }

      if (enemy.isPunching) {
        enemy.attackProg += dt * 3.2;
        const punchReach = Math.sin(enemy.attackProg * Math.PI);

        if (enemy.punchArm === 'right') {
          enemy.rig.rightArmPivot.rotation.x = -1.3 - punchReach * 0.65;
          enemy.rig.rightForearmPivot.rotation.x = -0.2 - punchReach * 0.75;
          enemy.rig.torsoPivot.rotation.y = -punchReach * 0.35;
          enemy.rig.leftArmPivot.rotation.x = -1.2;
          enemy.rig.leftForearmPivot.rotation.x = -0.8;
        } else {
          enemy.rig.leftArmPivot.rotation.x = -1.3 - punchReach * 0.65;
          enemy.rig.leftForearmPivot.rotation.x = -0.2 - punchReach * 0.75;
          enemy.rig.torsoPivot.rotation.y = punchReach * 0.35;
          enemy.rig.rightArmPivot.rotation.x = -1.2;
          enemy.rig.rightForearmPivot.rotation.x = -0.8;
        }

        if (enemy.attackProg >= 0.5 && !enemy.punchHasDealtDamage) {
          enemy.punchHasDealtDamage = true;
          if (distToTarget <= 2.4 && !targetInPeace && !isDifferentFloor) {
            if (tgtRemoteId) {
              if (window.multiplayer) window.multiplayer.sendEnemyDamage(tgtRemoteId, enemy.damage);
            } else {
              damagePlayer(enemy.damage);
              audio.playImpact('punch');
            }
          }
        }

        if (enemy.attackProg >= 1.0) {
          enemy.isPunching = false;
          enemy.attackProg = 0;
        }
      } else {
        const sway = Math.sin(nowMs * 0.004) * 0.08;
        enemy.rig.leftArmPivot.rotation.set(-1.15 + sway, 0.3, 0.15);
        enemy.rig.leftForearmPivot.rotation.set(-0.85, 0, 0);
        enemy.rig.rightArmPivot.rotation.set(-1.25 - sway, -0.3, -0.15);
        enemy.rig.rightForearmPivot.rotation.set(-0.85, 0, 0);

        if (distToTarget <= 2.2 && !targetInPeace && !isDifferentFloor) {
          enemy.attackTimer -= dt;
          if (enemy.attackTimer <= 0) {
            enemy.attackTimer = enemy.attackCooldown + Math.random() * 0.4;
            enemy.isPunching = true;
            enemy.attackProg = 0;
            enemy.punchArm = Math.random() > 0.4 ? 'right' : 'left';
            enemy.punchHasDealtDamage = false;
            audio.playPunch(0.9, false);
          }
        }
      }
    }
  }

  // Mutual enemy-enemy physical body blocking across pre-filtered near-player list only
  const minSep = 1.25;
  for (let i = 0; i < _sepNearEnemies.length; i++) {
    const p1 = _sepNearEnemies[i].rig.root.position;
    for (let j = i + 1; j < _sepNearEnemies.length; j++) {
      const p2 = _sepNearEnemies[j].rig.root.position;
      const sepDx = p2.x - p1.x;
      if (sepDx >= minSep || sepDx <= -minSep) continue;
      const sepDz = p2.z - p1.z;
      if (sepDz >= minSep || sepDz <= -minSep) continue;
      const sepDist = Math.hypot(sepDx, sepDz);

      if (sepDist < minSep && sepDist > 0.01) {
        const push = (minSep - sepDist) * 0.5;
        const nx = sepDx / sepDist;
        const nz = sepDz / sepDist;
        if (!city || city.canMoveTo(p2.x + nx * push, p2.z + nz * push, 0.45, p2.y)) {
          p2.x += nx * push;
          p2.z += nz * push;
        }
        if (!city || city.canMoveTo(p1.x - nx * push, p1.z - nz * push, 0.45, p1.y)) {
          p1.x -= nx * push;
          p1.z -= nz * push;
        }
      }
    }
  }

  // Glory Kill Prompt Visibility (cached + dirty-checked)
  state.gloryTarget = nearestStaggered;
  if (!_gloryPromptEl) _gloryPromptEl = document.getElementById('glory-kill-prompt');
  const gloryActive = !!state.gloryTarget;
  if (_gloryPromptEl && _lastGloryActive !== gloryActive) {
    _lastGloryActive = gloryActive;
    if (gloryActive) _gloryPromptEl.classList.add('active');
    else _gloryPromptEl.classList.remove('active');
  }
}


// ---------------------------------------------------------------------------
// TRAFFIC HOOKS: what happens when a car hits you / a fighter
// ---------------------------------------------------------------------------
const carKnock = new THREE.Vector3();
let carInvuln = 0;
const trafficHooks = {
  player,
  state,
  get enemies() { return enemies; },
  onHitPlayer(dmg, kx, kz) {
    if (carInvuln > 0 || state.isDead) return;
    // Street-level vehicles can NEVER hit a player who is riding the subway, Beck Taxi, or underground!
    if (state.onSubway || state.onTaxi || state.isUnderground || player.pos.y < -2.0) return;
    carInvuln = 1.2;
    carKnock.set(kx, 0, kz);
    player.velocity.y = 6.5;          // launched off your feet
    player.isGrounded = false;
    damagePlayer(dmg);
    triggerScreenShake(26);
    state.camPunch = 1.5;
  },
  onHitEnemy(enemy, dmg, kx, kz) {
    // Street-level vehicles can NEVER hit underground subway platform commuters
    if (enemy.isSubwayCitizen || (enemy.rig && enemy.rig.root.position.y < -2.0)) return;
    hitEnemy(enemy, dmg, 0, 'car');
    enemy.vx = kx; enemy.vz = kz;      // thrown along the car's path, not away from you
  },
  pushOut(p, dx, dz) {
    if (p.isPlayer) {
      if (state.onSubway || state.onTaxi || state.isUnderground || player.pos.y < -2.0) return;
      if (canMoveTo(player.pos.x + dx, player.pos.z)) player.pos.x += dx;
      if (canMoveTo(player.pos.x, player.pos.z + dz)) player.pos.z += dz;
    } else if (p.enemy && p.enemy.rig) {
      if (p.enemy.isSubwayCitizen || p.enemy.rig.root.position.y < -2.0) return;
      const ep = p.enemy.rig.root.position;
      if (!city || city.canMoveTo(ep.x + dx, ep.z + dz, 0.45, ep.y)) {
        ep.x += dx;
        ep.z += dz;
      }
    }
  }
};

function applyCarKnockback(dt) {
  carInvuln -= dt;
  if (carKnock.lengthSq() < 0.01) return;
  const nx = player.pos.x + carKnock.x * dt, nz = player.pos.z + carKnock.z * dt;
  if (canMoveTo(nx, player.pos.z)) player.pos.x = nx; else carKnock.x *= -0.3;
  if (canMoveTo(player.pos.x, nz)) player.pos.z = nz; else carKnock.z *= -0.3;
  carKnock.multiplyScalar(Math.exp(-dt * (player.isGrounded ? 6 : 1.5))); // slide less once you land
}

function damagePlayer(dmg) {
  if (state.isDead) return;

  let remaining = dmg;
  if (state.armor > 0) {
    const absorb = Math.min(state.armor, dmg * 0.65);
    state.armor -= absorb;
    remaining -= absorb;
  }
  state.health -= remaining;

  triggerDamageFlash();
  triggerScreenShake(14);
  setFaceExpression('hurt', 0.6);
  updateHUDHealth();

  if (state.health <= 0) {
    state.health = 0;
    playerDeath();
  }
}

function playerDeath() {
  state.isDead = true;
  state.pendingMeleeAttack = null;
  state.pendingMeleeTimer = 0;
  state.pendingSlamImpact = null;
  showAnnouncement("💀 FALLEN IN DEFENSE OF TORONTO! 💀");
  if (document.pointerLockElement) document.exitPointerLock();
  const overlay = document.getElementById('menu-overlay');
  overlay.classList.remove('hidden');
  document.getElementById('menu-title').innerText = 'YOU DIED';
  document.getElementById('menu-subtitle').innerText = 'FALLEN DEFENDER! TORONTO CITIZENS NEED YOU. RESPAWN TO PROTECT THE 6IX!';
  document.getElementById('start-mouse-btn').innerText = 'RESPAWN & DEFEND TORONTO';
}

function updatePickups(dt) {
  pickups.forEach(p => {
    if (p.collected) return;
    p.group.rotation.y += 2.5 * dt;
    p.group.position.y = p.initialY + Math.sin(Date.now() * 0.005) * 0.14;

    const dist = p.group.position.distanceTo(player.pos);
    if (dist < 1.8) {
      p.collected = true;
      scene.remove(p.group);
      audio.playPickup();
      showAnnouncement(`✨ LOOTED: ${p.desc}`);

      if (p.loot === 'HOOK') {
        state.unlocked[ATTACKS.HOOK.id] = true;
        state.activeAttack = ATTACKS.HOOK;
      } else if (p.loot === 'KICK') {
        state.unlocked[ATTACKS.KICK.id] = true;
        state.activeAttack = ATTACKS.KICK;
      } else if (p.loot === 'SLAM') {
        state.unlocked[ATTACKS.SLAM.id] = true;
        state.activeAttack = ATTACKS.SLAM;
      } else if (p.loot === 'HEALTH') {
        state.health = Math.min(state.maxHealth, state.health + 50);
      } else if (p.loot === 'ARMOR') {
        state.armor = Math.min(state.maxArmor, state.armor + 50);
      }

      updateHUDWeapon();
      updateHUDHealth();
    }
  });
}

function updateParticles(dt) {
  updateShockwaves(dt);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    p.vy -= 18 * dt;
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.y += p.vy * dt;
    p.mesh.position.z += p.vz * dt;
    if (p.mesh.rotation) {
      p.mesh.rotation.x += p.rx * dt;
      p.mesh.rotation.y += p.ry * dt;
    }

    const fy = (p.floorY !== undefined) ? p.floorY : 0.1;
    if (p.mesh.position.y < fy) {
      p.mesh.position.y = fy;
      p.vx *= 0.5;
      p.vz *= 0.5;
    }

    if (p.life <= 0) {
      p.mesh.visible = false;
      particles.splice(i, 1);
      if (_debrisPool.length < MAX_ACTIVE_PARTICLES) _debrisPool.push(p);
      else scene.remove(p.mesh);
    } else if (p.life < 0.22) {
      const s = Math.max(0.05, p.life / 0.22);
      p.mesh.scale.set(s, s, s);
    }
  }
}

function updateCombatTimers(dt) {
  if (state.pendingMeleeAttack && state.pendingMeleeTimer > 0) {
    state.pendingMeleeTimer -= dt;
    if (state.pendingMeleeTimer <= 0) {
      const pendingAtk = state.pendingMeleeAttack;
      state.pendingMeleeAttack = null;
      state.pendingMeleeTimer = 0;
      checkMeleeHits(pendingAtk);
    }
  }

  if (state.pendingSlamImpact && player.isGrounded) {
    const atk = state.pendingSlamImpact;
    state.pendingSlamImpact = null;
    audio.playImpact('slam');
    triggerScreenShake(28);
    triggerSlamFlash();
    createMeteorShockwave(player.pos.x, player.pos.z, player.pos.y - EYE_HEIGHT);
    spawnDebris(player.pos.x, player.pos.y - EYE_HEIGHT + 0.5, player.pos.z, 0xffaa00, 40, 11);

    for (let i = 0; i < enemies.length; i++) {
      const enemy = enemies[i];
      if (enemy.isDead) continue;
      const dist = enemy.sprite.position.distanceTo(player.pos);
      if (dist <= atk.range) {
        const dmg = state.isBerserk ? atk.damage * 2.5 : atk.damage;
        hitEnemy(enemy, dmg, atk.knockback * 1.6, 'slam');
      }
    }

    for (let i = 0; i < crates.length; i++) {
      const crate = crates[i];
      if (crate.destroyed) continue;
      const dist = crate.mesh.position.distanceTo(player.pos);
      if (dist <= atk.range) damageCrate(crate, 300);
    }

    if (missionState.active && missionState.state === 'active' && missionState.boxObj) {
      const dist = Math.hypot(missionState.pos.x - player.pos.x, missionState.pos.z - player.pos.z);
      if (dist <= atk.range + 3.0) completeMission();
    }
  }

  if (state.attackTimer > 0) {
    state.attackTimer -= dt;
    state.attackProgress = 1 - (state.attackTimer / state.attackDuration);
    if (state.attackTimer <= 0) {
      state.isAttacking = false;
      state.attackProgress = 0;
    }
  }

  if (state.comboTimer > 0) {
    state.comboTimer -= dt;
    if (state.comboTimer <= 0) {
      state.comboCount = 0;
      const comboTitle = document.getElementById('combo-title');
      if (comboTitle) comboTitle.innerText = 'COMBO';
      const comboCount = document.getElementById('combo-count');
      if (comboCount) comboCount.innerText = 'x0';
    }
  }

  if (state.isBerserk) {
    state.berserkTimer -= dt;
    if (state.berserkTimer <= 0) {
      state.isBerserk = false;
      state.berserkTimer = 0;
      state.rage = 0;
      updateRageBar();
      const bOverlay = document.getElementById('berserk-overlay');
      if (bOverlay) bOverlay.style.opacity = '0';
      showAnnouncement("BERSERK RAGE ENDED");
      audio.stopOCanada();
      audio.startMusic();
    }
  }

  // Dynamic reinforcement spawn rate based on difficulty
  if (state.inGame && !state.isPaused && !state.isDead && city) {
    state.spawnTimer = (state.spawnTimer || 0) + dt;
    const cfg = DIFFICULTY_CONFIGS[state.difficulty || 'medium'] || DIFFICULTY_CONFIGS.medium;
    if (state.spawnTimer >= cfg.spawnInterval) {
      state.spawnTimer = 0;
      let aliveCount = 0;
      for (let i = 0; i < enemies.length; i++) {
        const e = enemies[i];
        if (!e.isDead && e.kind !== 'civilian' && !e.isIslandCitizen) aliveCount++;
      }
      if (aliveCount < cfg.targetEnemies) {
        spawnSingleReinforcement();
      }
    }
  }

  if (state.faceTimer > 0) {
    state.faceTimer -= dt;
    if (state.faceTimer <= 0) state.faceExpression = 'neutral';
  }
}

// ============================================================================
// START & MODE SELECTORS
// ============================================================================
const startMouseBtn = document.getElementById('start-mouse-btn');
if (startMouseBtn) {
  startMouseBtn.addEventListener('click', () => {
    try { if (audio && audio.init) audio.init(); } catch (e) { console.warn('Audio init error:', e); }
    if (state.isDead) resetGame();
    resumeGame(true);
  });
}

const startFreeBtn = document.getElementById('start-free-btn');
if (startFreeBtn) {
  startFreeBtn.addEventListener('click', () => {
    try { if (audio && audio.init) audio.init(); } catch (e) { console.warn('Audio init error:', e); }
    if (state.isDead) resetGame();
    resumeGame(false);
  });
}

// ============================================================================
// LOCAL INSTALL UPDATE CHECKER & SINGLE-BUTTON UPDATER + ARCADE LOCK CHECK
// ============================================================================
(function initLocalInstallFeatures() {
  const updBar = document.getElementById('local-update-bar');
  const verBadge = document.getElementById('local-ver-badge');
  const updMsg = document.getElementById('local-update-msg');
  const checkBtn = document.getElementById('local-check-upd-btn');
  const applyBtn = document.getElementById('local-apply-upd-btn');
  const notesEl = document.getElementById('local-update-notes');
  const lockCard = document.getElementById('arcade-lock-card');
  const openTutorLink = document.getElementById('arcade-open-tutor-link');
  const menuActions = document.querySelector('.menu-actions');
  const isEmbeddedInTutor = new URLSearchParams(window.location.search).get('embedded') === 'tutor';

  if (!updBar || window.location.protocol === 'file:') return;

  async function checkForUpdates(manual) {
    if (manual && updMsg) updMsg.textContent = 'Checking GitHub for updates…';
    if (checkBtn) checkBtn.disabled = true;
    try {
      const r = await fetch('/api/update/check', { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const d = await r.json();
      if (d.current && verBadge) verBadge.textContent = 'v' + d.current;
      if (d.available && d.latest) {
        updBar.classList.add('has-update');
        if (updMsg) updMsg.textContent = `✨ New update v${d.latest} is ready!`;
        if (applyBtn) {
          applyBtn.textContent = `⬆ UPDATE TO v${d.latest} NOW`;
          applyBtn.classList.remove('hidden');
          applyBtn.disabled = false;
        }
        if (notesEl && d.notes) {
          notesEl.textContent = d.notes.trim();
          notesEl.classList.remove('hidden');
        }
      } else if (d.error) {
        updBar.classList.remove('has-update');
        if (applyBtn) applyBtn.classList.add('hidden');
        if (updMsg) updMsg.textContent = manual ? d.error : 'Local install ready (offline)';
      } else {
        updBar.classList.remove('has-update');
        if (applyBtn) applyBtn.classList.add('hidden');
        if (notesEl) notesEl.classList.add('hidden');
        if (updMsg) updMsg.textContent = '✓ Game is up to date';
      }
    } catch (_) {
      if (manual && updMsg) updMsg.textContent = 'Could not reach GitHub right now.';
    } finally {
      if (checkBtn) checkBtn.disabled = false;
    }
  }

  async function applySingleButtonUpdate() {
    if (!applyBtn) return;
    applyBtn.disabled = true;
    if (checkBtn) checkBtn.disabled = true;
    applyBtn.textContent = '⏳ UPDATING…';
    if (updMsg) updMsg.textContent = 'Downloading update & restarting… Page reloads automatically!';
    try {
      const r = await fetch('/api/update/apply', { method: 'POST' });
      if (!r.ok) {
        const errText = await r.text();
        if (updMsg) updMsg.textContent = 'Update failed: ' + errText.slice(0, 120);
        applyBtn.disabled = false;
        applyBtn.textContent = '⬆ RETRY UPDATE';
        if (checkBtn) checkBtn.disabled = false;
        return;
      }
      for (let i = 0; i < 90; i++) {
        await new Promise((res) => setTimeout(res, 1200));
        try {
          const vr = await fetch('/api/version?t=' + Date.now(), { cache: 'no-store' });
          if (vr.ok) {
            window.location.reload();
            return;
          }
        } catch (_) { /* server restarting */ }
      }
      if (updMsg) updMsg.textContent = 'Updated! Click the Fists of Doom icon if this window does not reload.';
    } catch (err) {
      if (updMsg) updMsg.textContent = 'Update connection interrupted — reloading…';
      setTimeout(() => window.location.reload(), 2000);
    }
  }

  if (checkBtn) checkBtn.addEventListener('click', (e) => { e.stopPropagation(); checkForUpdates(true); });
  if (applyBtn) applyBtn.addEventListener('click', (e) => { e.stopPropagation(); applySingleButtonUpdate(); });

  (async () => {
    try {
      const vr = await fetch('/api/version', { cache: 'no-store' });
      if (!vr.ok) return;
      const vd = await vr.json();
      if (!vd || vd.app !== 'fists-of-doom') return;
      if (verBadge && vd.version) verBadge.textContent = 'v' + vd.version;
      updBar.classList.remove('hidden');
      checkForUpdates(false);

      if (!isEmbeddedInTutor && lockCard && menuActions) {
        const ar = await fetch('/api/arcade-status', { cache: 'no-store' });
        if (ar.ok) {
          const ad = await ar.json();
          if (ad && ad.locked) {
            lockCard.classList.remove('hidden');
            menuActions.classList.add('hidden');
            if (openTutorLink && ad.tutor_url) openTutorLink.href = ad.tutor_url;
          }
        }
      }
    } catch (_) {
      // Static hosting (e.g. GitHub Pages) — keep local update bar hidden.
    }
  })();
})();

function resetGame() {
  if (taxiPanel && taxiPanel.open) closeTaxiPanel();
  if (streetcarPanel && streetcarPanel.open) closeStreetcarPanel();
  if (state.onStreetcar) disembarkStreetcar();
  if (state.onTaxi) {
    taxiController.isMoving = false;
    state.onTaxi = false;
    if (taxiController.hiddenStandCab) {
      taxiController.hiddenStandCab.visible = true;
      taxiController.hiddenStandCab = null;
    }
    if (taxiController.cabMesh) taxiController.cabMesh.visible = false;
  }
  state.health = 100;
  state.armor = 50;
  state.isDead = false;
  state.isUnderground = false;
  state.pendingMeleeAttack = null;
  state.pendingMeleeTimer = 0;
  state.pendingSlamImpact = null;
  if (state.isBerserk) {
    state.isBerserk = false;
    state.berserkTimer = 0;
    audio.stopOCanada();
    const bOverlay = document.getElementById('berserk-overlay');
    if (bOverlay) bOverlay.style.opacity = '0';
  }
  if (city && city.getRandomSpawn) {
    const nextSpawn = city.getRandomSpawn();
    player.pos.set(nextSpawn.x, 1.7, nextSpawn.z);
    player.yaw = nextSpawn.yaw;
    camera.rotation.order = 'YXZ';
    camera.rotation.y = nextSpawn.yaw;
    currentTourIndex = nextSpawn.index !== undefined ? nextSpawn.index : currentTourIndex;
  } else if (city && city.start) {
    player.pos.set(city.start.x, 1.7, city.start.z);
    player.yaw = city.startYaw;
    camera.rotation.order = 'YXZ';
    camera.rotation.y = city.startYaw;
  } else {
    player.pos.set(0, 1.7, 0);
  }
  state.onIsland = false;
  syncSceneFog();
  if (window.multiplayer && window.multiplayer.role === 'guest' && !window.multiplayer.friendlyFire) {
    const host = window.multiplayer.remotePlayers.get(window.multiplayer.hostId) || window.multiplayer.remotePlayers.values().next().value;
    if (host) syncSpawnNearHost(host);
  }
  _initialEnemiesSpawned = true;
  populateEnemies();
  spawnCrates();
  startNextMission();
  updateHUDHealth();
  document.getElementById('menu-title').innerText = 'FISTS OF DOOM: TORONTO';
  document.getElementById('menu-subtitle').innerText = 'PROTECT TORONTO CITIZENS FROM ROGUE ROBOTS & DISGUISED BODY SNATCHERS • DO NOT ATTACK INNOCENTS!';
  document.getElementById('start-mouse-btn').innerText = 'ENTER TORONTO ARENA — MOUSE LOOK MODE';
  document.getElementById('start-free-btn').innerText = 'PLAY IN FREE MOUSE MODE (NEVER LOCKS CURSOR, USE ARROWS TO AIM)';
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  const pr = _adaptivePr;
  renderer.setPixelRatio(pr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (composer) {
    composer.setPixelRatio(pr);
    composer.setSize(window.innerWidth, window.innerHeight);
  }
  if (bloomPass) {
    bloomPass.setSize(
      Math.max(1, Math.floor(window.innerWidth * 0.5)),
      Math.max(1, Math.floor(window.innerHeight * 0.5))
    );
  }
});

// Graphics Tier Badge, Start-Screen Auto-Tune GPU Benchmark & Trackpad Sensitivity Hotkeys (- / +)
(function initGfxAndSensControls() {
  const badge = document.getElementById('gfx-tier-badge');
  const statusEl = document.getElementById('gfx-bench-status');
  const autoBtn = document.getElementById('gfx-autotune-btn');
  const resetBtn = document.getElementById('gfx-reset-btn');
  const progWrap = document.getElementById('gfx-bench-progress');
  const progBar = document.getElementById('gfx-bench-bar');
  const tierBtns = Array.from(document.querySelectorAll('.perf-tier-btn[data-gfx-tier]'));

  const tier = (window.FOD_HW && window.FOD_HW.tier) || 'ultra';
  const tierNames = { ultra: 'ULTRA', balanced: 'LAPTOP', lite: 'LITE' };
  const tierLabels = { ultra: '⚡ GFX: ULTRA', balanced: '⚡ GFX: LAPTOP', lite: '⚡ GFX: LITE' };

  function cleanGpuName(raw) {
    if (!raw) return '';
    let s = String(raw).replace(/^ANGLE\s*\(/i, '').replace(/\)\s*$/, '');
    const m = s.match(/(Apple\s+M\d[^,)]*|NVIDIA[^,)]*|GeForce[^,)]*|RTX\s*\d+[^,)]*|GTX\s*\d+[^,)]*|Intel[^,)]*|AMD[^,)]*|Radeon[^,)]*|Qualcomm[^,)]*|Adreno[^,)]*|SwiftShader[^,)]*)/i);
    if (m) s = m[1];
    return s.replace(/Direct3D\d+[^,]*/i, '').replace(/vs_\d+_\d+.*/i, '').trim().slice(0, 28);
  }

  function refreshGfxUI(overrideText, modeClass) {
    if (badge) {
      badge.innerText = tierLabels[tier] || '⚡ GFX: AUTO';
      badge.className = 'tag ' + (tier === 'ultra' ? 'tag-cyan' : (tier === 'balanced' ? 'tag-green' : 'tag-dim'));
    }
    tierBtns.forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-gfx-tier') === tier);
    });
    if (!statusEl) return;
    if (overrideText) {
      statusEl.innerText = overrideText;
      statusEl.className = 'perf-status' + (modeClass ? (' ' + modeClass) : '');
      return;
    }
    let meta = null;
    try { meta = JSON.parse(localStorage.getItem('fod_bench_meta') || 'null'); } catch (_) {}
    const gpuShort = cleanGpuName(window.FOD_HW && window.FOD_HW.gpu);
    if (meta && meta.tier === tier && meta.mode === 'bench') {
      statusEl.innerText = `✓ OPTIMAL: ${tierNames[tier]} (${meta.rawMs} ms/f • ${meta.fps} FPS • ${Math.round((meta.dpr || _adaptivePr) * 100)}% RES)`;
      statusEl.className = 'perf-status ok';
    } else if (meta && meta.tier === tier && meta.mode === 'manual') {
      statusEl.innerText = `MANUAL: ${tierNames[tier]}${gpuShort ? ' • ' + gpuShort : ''}`;
      statusEl.className = 'perf-status';
    } else {
      statusEl.innerText = `AUTO: ${tierNames[tier]}${gpuShort ? ' • ' + gpuShort : ''}`;
      statusEl.className = 'perf-status ok';
    }
  }

  function applyManualTier(next) {
    try {
      localStorage.setItem('fod_quality', next);
      localStorage.removeItem('fod_dpr');
      localStorage.setItem('fod_bench_meta', JSON.stringify({ mode: 'manual', tier: next, at: Date.now() }));
    } catch (_) {}
    if (next === tier) {
      _adaptivePr = IS_LITE_HW ? 0.85 : (IS_BALANCED_HW ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setPixelRatio(_adaptivePr);
      if (composer) composer.setPixelRatio(_adaptivePr);
      refreshGfxUI();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.set('quality', next);
    window.location.href = url.toString();
  }

  function resetGfxSettings() {
    try {
      localStorage.removeItem('fod_quality');
      localStorage.removeItem('fod_dpr');
      localStorage.removeItem('fod_bench_meta');
    } catch (_) {}
    const url = new URL(window.location.href);
    url.searchParams.delete('quality');
    window.location.href = url.toString();
  }

  let _benchRunning = false;
  async function runGraphicsAutoTune(opts) {
    if (_benchRunning) return null;
    if (state.inGame && !state.isPaused) return null;
    _benchRunning = true;
    const noReload = !!(opts && opts.noReload);

    if (autoBtn) { autoBtn.disabled = true; autoBtn.innerText = '⏳ TESTING GPU...'; }
    if (progWrap) progWrap.classList.remove('hidden');
    if (progBar) progBar.style.width = '12%';
    refreshGfxUI('BENCHMARKING LIVE TORONTO 3D SCENE...', 'busy');

    const savedPos = camera.position.clone();
    const savedRot = camera.rotation.clone();
    const savedPr = renderer.getPixelRatio();
    const nextRaf = () => new Promise((r) => requestAnimationFrame(r));

    window._fodBenchActive = true;
    try {
      await nextRaf();
      const renderOnce = () => {
        if (composer && getCityTimeOfDay() !== 'day') composer.render(0.016);
        else renderer.render(scene, camera);
      };

      camera.position.set(0, 14, 95);
      camera.rotation.order = 'YXZ';
      camera.rotation.set(-0.04, 0, 0);

      for (let w = 0; w < 3; w++) {
        renderOnce();
        await nextRaf();
      }
      if (progBar) progBar.style.width = '25%';

      const dts1 = [];
      let prevT = performance.now();
      for (let i = 0; i < 24; i++) {
        await nextRaf();
        const nowT = performance.now();
        camera.rotation.y = (i - 12) * 0.032;
        renderOnce();
        dts1.push(nowT - prevT);
        prevT = nowT;
        if (progBar && (i % 6 === 5)) progBar.style.width = `${25 + Math.round(((i + 1) / 24) * 38)}%`;
      }
      dts1.sort((a, b) => a - b);
      const med1 = dts1[Math.floor(dts1.length * 0.5)] || 16.7;
      const p90Ms = dts1[Math.floor(dts1.length * 0.9)] || med1;
      const singleFps = Math.min(120, 1000 / Math.max(1, med1));

      const dts2 = [];
      prevT = performance.now();
      for (let i = 0; i < 14; i++) {
        await nextRaf();
        const nowT = performance.now();
        camera.rotation.y = (i - 7) * 0.04;
        renderOnce();
        camera.rotation.y += 0.01;
        renderOnce();
        dts2.push(nowT - prevT);
        prevT = nowT;
        if (progBar && (i % 4 === 3)) progBar.style.width = `${63 + Math.round(((i + 1) / 14) * 32)}%`;
      }
      dts2.sort((a, b) => a - b);
      const med2 = dts2[Math.floor(dts2.length * 0.5)] || 33.4;
      const doubleFps = Math.min(120, 1000 / Math.max(1, med2));

      const isSw = !!(window.FOD_HW && window.FOD_HW.isSoftwareGpu);
      const isWinInt = !!(window.FOD_HW && window.FOD_HW.isWindows && !/RTX|GTX|Radeon RX|Radeon Pro|Quadro|GeForce/i.test(window.FOD_HW.gpu || ''));
      let bestTier = tier;
      let bestDpr = savedPr;

      if (isSw) {
        bestTier = 'lite';
        bestDpr = 0.72;
      } else if (tier === 'ultra') {
        if (singleFps >= 50 && p90Ms <= 28) {
          bestTier = 'ultra';
          bestDpr = Math.min(window.devicePixelRatio || 1, 1.5);
        } else if (singleFps >= 36) {
          bestTier = 'balanced';
          bestDpr = 1.0;
        } else {
          bestTier = 'lite';
          bestDpr = singleFps < 26 ? 0.72 : 0.85;
        }
      } else if (tier === 'balanced') {
        if (singleFps < 42 || p90Ms > 30) {
          bestTier = 'lite';
          bestDpr = singleFps < 28 ? 0.72 : 0.85;
        } else if (!isWinInt && singleFps >= 54 && doubleFps >= 38) {
          bestTier = 'ultra';
          bestDpr = Math.min(window.devicePixelRatio || 1, 1.5);
        } else {
          bestTier = 'balanced';
          bestDpr = (singleFps >= 52 && p90Ms <= 25) ? 1.0 : 0.88;
        }
      } else {
        if (singleFps < 45 || p90Ms > 26) {
          bestTier = 'lite';
          bestDpr = singleFps < 30 ? 0.72 : 0.85;
        } else if (!isWinInt && singleFps >= 55 && doubleFps >= 52) {
          bestTier = 'ultra';
          bestDpr = Math.min(window.devicePixelRatio || 1, 1.5);
        } else if (singleFps >= 52 && doubleFps >= 38) {
          bestTier = 'balanced';
          bestDpr = 1.0;
        } else {
          bestTier = 'lite';
          bestDpr = 0.85;
        }
      }
      bestDpr = Math.round(bestDpr * 100) / 100;

      const meta = {
        mode: 'bench',
        tier: bestTier,
        dpr: bestDpr,
        rawMs: +med1.toFixed(1),
        p90Ms: +p90Ms.toFixed(1),
        fps: Math.round(singleFps),
        doubleFps: Math.round(doubleFps),
        at: Date.now(),
      };
      try {
        localStorage.setItem('fod_quality', bestTier);
        localStorage.setItem('fod_dpr', String(bestDpr));
        localStorage.setItem('fod_bench_meta', JSON.stringify(meta));
      } catch (_) {}

      if (progBar) progBar.style.width = '100%';

      if (bestTier === tier) {
        _adaptivePr = bestDpr;
        renderer.setPixelRatio(_adaptivePr);
        if (composer) composer.setPixelRatio(_adaptivePr);
        refreshGfxUI(`✓ OPTIMAL: ${tierNames[bestTier]} (${meta.rawMs} ms/f • ${meta.fps} FPS • ${Math.round(bestDpr * 100)}% RES)`, 'ok');
        setTimeout(() => { if (progWrap) progWrap.classList.add('hidden'); }, 900);
      } else {
        refreshGfxUI(`✓ OPTIMAL: ${tierNames[bestTier]} (${meta.rawMs} ms/f • ${meta.fps} FPS) — APPLYING...`, 'ok');
        if (!noReload) {
          setTimeout(() => {
            const url = new URL(window.location.href);
            url.searchParams.set('quality', bestTier);
            window.location.href = url.toString();
          }, 650);
        }
      }
      return meta;
    } finally {
      camera.position.copy(savedPos);
      camera.rotation.copy(savedRot);
      renderer.setPixelRatio(_adaptivePr);
      if (composer) composer.setPixelRatio(_adaptivePr);
      window._fodBenchActive = false;
      _benchRunning = false;
      if (autoBtn) { autoBtn.disabled = false; autoBtn.innerText = '⚡ AUTO-TUNE OPTIMAL'; }
    }
  }
  window.runGraphicsAutoTune = runGraphicsAutoTune;

  refreshGfxUI();

  if (badge) {
    badge.addEventListener('click', (e) => {
      e.stopPropagation();
      const order = ['balanced', 'lite', 'ultra'];
      applyManualTier(order[(order.indexOf(tier) + 1) % order.length]);
    });
  }
  if (autoBtn) {
    autoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      runGraphicsAutoTune();
    });
  }
  tierBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyManualTier(btn.getAttribute('data-gfx-tier'));
    });
  });
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetGfxSettings();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (!state.inGame || state.isPaused || state.telescopeActive || (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA'))) return;
    if (e.code === 'Minus' || e.code === 'Equal') {
      const mult = e.code === 'Equal' ? 1.18 : 0.85;
      mouseSensitivity = Math.max(0.0007, Math.min(0.0065, mouseSensitivity * mult));
      try { localStorage.setItem('fod_sens', String(mouseSensitivity)); } catch (_) {}
      const pct = Math.round((mouseSensitivity / 0.0022) * 100);
      if (typeof showAnnouncement === 'function') showAnnouncement(`TRACKPAD / MOUSE SENSITIVITY: ${pct}%`, 1200);
    }
  });
})();

// Difficulty Selection Event Listeners
const prevDiffBtn = document.getElementById('diff-prev-btn');
if (prevDiffBtn) {
  prevDiffBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    cycleDifficulty(-1);
  });
}
const nextDiffBtn = document.getElementById('diff-next-btn');
if (nextDiffBtn) {
  nextDiffBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    cycleDifficulty(1);
  });
}
const diffBadgeEl = document.getElementById('diff-badge');
if (diffBadgeEl) {
  diffBadgeEl.addEventListener('click', (e) => {
    e.stopPropagation();
    cycleDifficulty(1);
  });
}
document.querySelectorAll('.diff-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const diff = btn.getAttribute('data-diff');
    if (diff) setDifficulty(diff, false);
  });
});

// ==================== MULTIPLAYER SQUAD COORDINATION & TRACKING ====================
function findSafeSpotNear(tx, tz, baseY) {
  const onIsl = !!(islands && islands.isInsideIslands && islands.isInsideIslands(tx, tz));
  const checkFn = onIsl ? (x, z) => islands.canMoveTo(x, z, 0.5) : canMoveTo;
  const radii = [4.0, 6.0, 2.5, 8.5, 11.0];
  for (let ri = 0; ri < radii.length; ri++) {
    const r = radii[ri];
    for (let ai = 0; ai < 8; ai++) {
      const a = ai * (Math.PI / 4) + ri * 0.35;
      const cx = tx + Math.cos(a) * r;
      const cz = tz + Math.sin(a) * r;
      if (checkFn(cx, cz)) {
        const floor = onIsl
          ? (islands.floorAt ? islands.floorAt(cx, cz) : 0.55)
          : ((city && city.floorAt) ? city.floorAt(cx, cz, baseY || 0) : 0);
        return { x: cx, y: Math.max(floor, baseY || 0) + EYE_HEIGHT, z: cz, onIsland: onIsl };
      }
    }
  }
  return { x: tx + 3.0, y: (baseY || 0) + EYE_HEIGHT, z: tz + 3.0, onIsland: onIsl };
}

function syncSpawnNearHost(hostPlayer) {
  if (!hostPlayer || !hostPlayer.currentPos) return false;
  if (state.onFerry || state.onPlane || state.inElevator || state.onStreetcar) return false;
  const spot = findSafeSpotNear(hostPlayer.currentPos.x, hostPlayer.currentPos.z, hostPlayer.currentPos.y || 0);
  player.pos.set(spot.x, spot.y, spot.z);
  player.velocity.set(0, 0, 0);
  player.isGrounded = true;
  state.onIsland = spot.onIsland;
  state.isUnderground = spot.y < -4;
  syncSceneFog();
  const faceYaw = Math.atan2(player.pos.x - hostPlayer.currentPos.x, player.pos.z - hostPlayer.currentPos.z);
  player.yaw = faceYaw;
  camera.rotation.order = 'YXZ';
  camera.rotation.y = faceYaw;
  if (spot.onIsland) ensureIslandCitizensPopulated();
  if (typeof showAnnouncement === 'function') {
    showAnnouncement(`🤝 SPAWNED BESIDE ${String(hostPlayer.name || 'SQUADMATE').toUpperCase()}!`, 2400);
  }
  return true;
}

function rallyToSquadMate() {
  const mp = window.multiplayer;
  if (!mp || !mp.remotePlayers || mp.remotePlayers.size === 0) {
    showAnnouncement('🌐 NO ONLINE SQUADMATES IN ROOM TO RALLY TO', 1800);
    return false;
  }
  if (mp.friendlyFire) {
    showAnnouncement('⚔️ RALLY DISABLED DURING ARENA BRAWL (PVP) DUELS!', 2000);
    return false;
  }
  if (state.onFerry || state.onPlane || state.inElevator || state.onStreetcar) {
    showAnnouncement('🚫 EXIT VEHICLE / ELEVATOR BEFORE USING SQUAD RALLY!', 1800);
    return false;
  }
  let target = null, bestDist = Infinity;
  mp.remotePlayers.forEach(rp => {
    if (rp.health <= 0) return;
    const d = Math.hypot(rp.currentPos.x - player.pos.x, rp.currentPos.z - player.pos.z);
    if (d < bestDist) { bestDist = d; target = rp; }
  });
  if (!target) {
    showAnnouncement('⌛ SQUADMATE CURRENTLY KO’D — WAIT FOR RESPAWN', 1800);
    return false;
  }
  const spot = findSafeSpotNear(target.currentPos.x, target.currentPos.z, target.currentPos.y || 0);
  player.pos.set(spot.x, spot.y, spot.z);
  player.velocity.set(0, 0, 0);
  player.isGrounded = true;
  state.onIsland = spot.onIsland;
  state.isUnderground = spot.y < -4;
  syncSceneFog();
  if (spot.onIsland) ensureIslandCitizensPopulated();
  const faceYaw = Math.atan2(player.pos.x - target.currentPos.x, player.pos.z - target.currentPos.z);
  player.yaw = faceYaw;
  camera.rotation.order = 'YXZ';
  camera.rotation.y = faceYaw;
  if (audio && audio.playPickup) audio.playPickup();
  spawnDebris(player.pos.x, player.pos.y - 0.5, player.pos.z, 0x38bdf8, 16, 6);
  showAnnouncement(`⚡ RALLIED TO ${String(target.name || 'SQUADMATE').toUpperCase()}!`, 2200);
  return true;
}

function launchSquadFlare() {
  const mp = window.multiplayer;
  if (mp && mp.sendFlare) {
    mp.sendFlare();
    if (audio && audio.playPickup) audio.playPickup();
    showAnnouncement('🔥 SQUAD SIGNAL FLARE LAUNCHED SKYWARD!', 1800);
    return true;
  }
  return false;
}

const _squadHudCache = {
  inited: false,
  hud: null,
  rosterEl: null,
  pinsLayer: null,
  lastRosterHtml: '',
  pinPool: new Map()
};

function updateSquadTrackingHUD() {
  if (typeof document === 'undefined' || !document.getElementById) return;
  if (!_squadHudCache.inited) {
    _squadHudCache.inited = true;
    _squadHudCache.hud = document.getElementById('squad-hud');
    _squadHudCache.rosterEl = document.getElementById('squad-roster-list');
    _squadHudCache.pinsLayer = document.getElementById('squad-pins-layer');
  }
  const c = _squadHudCache;
  const mp = window.multiplayer;
  const squad = (mp && mp.squadSummary) ? mp.squadSummary() : [];

  if (!squad.length || !state.inGame) {
    if (c.hud && !c.hud.classList.contains('hidden')) c.hud.classList.add('hidden');
    c.pinPool.forEach(entry => {
      if (entry.visible) {
        entry.visible = false;
        entry.el.style.display = 'none';
      }
    });
    return;
  }
  if (c.hud && c.hud.classList.contains('hidden')) c.hud.classList.remove('hidden');

  const W = window.innerWidth || 1280;
  const H = window.innerHeight || 720;
  const cy = Math.cos(player.yaw), sy = Math.sin(player.yaw);
  const cp = Math.cos(player.pitch), sp = Math.sin(player.pitch);
  const rx = cy, ry = 0, rz = -sy;
  const fx = -sy * cp, fy = sp, fz = -cy * cp;
  const ux = sy * sp, uy = cp, uz = cy * sp;
  const tanHalfY = Math.tan(((camera.fov || 70) * Math.PI / 180) * 0.5);
  const tanHalfX = tanHalfY * (camera.aspect || (W / Math.max(1, H)));

  let rosterHTML = '';
  const activePinKeys = new Set();

  for (let i = 0; i < squad.length; i++) {
    const m = squad[i];
    const dist = Math.round(Math.hypot(m.x - player.pos.x, m.z - player.pos.z));
    const safeName = String(m.name || 'DEFENDER').replace(/[<>&"]/g, '');
    const col = m.colorHex || '#38bdf8';
    rosterHTML += `<div class="squad-member-row"><span class="squad-member-dot" style="background:${col}"></span><span class="squad-member-name">${safeName}${m.isHost ? ' 👑' : ''}</span><span class="squad-member-dist">${dist}m</span></div>`;

    if (m.health <= 0 || !c.pinsLayer) continue;
    const dx = m.x - camera.position.x;
    const dy = (m.y + 2.75) - camera.position.y;
    const dz = m.z - camera.position.z;
    const camX = dx * rx + dy * ry + dz * rz;
    const camY = dx * ux + dy * uy + dz * uz;
    const camZ = dx * fx + dy * fy + dz * fz;

    let sx, sy2, offScreen = false;
    if (camZ > 0.35) {
      const ndcX = (camX / camZ) / tanHalfX;
      const ndcY = (camY / camZ) / tanHalfY;
      sx = (0.5 + 0.5 * ndcX) * W;
      sy2 = (0.5 - 0.5 * ndcY) * H;
      if (sx < 56 || sx > W - 56 || sy2 < 68 || sy2 > H - 72) offScreen = true;
    } else {
      offScreen = true;
      sx = W * 0.5 + camX * 1000;
      sy2 = H * 0.5 - camY * 1000;
    }

    let px, py, deg = 0;
    if (offScreen) {
      const vx = (camZ > 0.35 ? (sx - W * 0.5) : camX);
      const vy = (camZ > 0.35 ? (sy2 - H * 0.5) : -camY);
      const vLen = Math.hypot(vx, vy) || 1;
      const nx = vx / vLen, ny = vy / vLen;
      const halfW = W * 0.5 - 64, halfH = H * 0.5 - 78;
      const tScale = Math.min(halfW / Math.max(0.01, Math.abs(nx)), halfH / Math.max(0.01, Math.abs(ny)));
      px = Math.round(W * 0.5 + nx * tScale);
      py = Math.round(H * 0.5 + ny * tScale);
      deg = Math.round(Math.atan2(ny, nx) * 180 / Math.PI) + 90;
    } else if (dist >= 12) {
      px = Math.round(sx);
      py = Math.round(sy2);
    } else {
      continue;
    }

    const pinKey = m.id || safeName || String(i);
    activePinKeys.add(pinKey);
    let entry = c.pinPool.get(pinKey);
    if (!entry && typeof document.createElement === 'function') {
      const el = document.createElement('div');
      el.className = 'squad-hud-pin';
      const iconEl = document.createElement('span');
      const nameEl = document.createElement('span');
      const distEl = document.createElement('span');
      el.appendChild(iconEl);
      el.appendChild(nameEl);
      el.appendChild(distEl);
      c.pinsLayer.appendChild(el);
      entry = { el, iconEl, nameEl, distEl, visible: true, offScreen: null, deg: null, col: '', name: '', distText: '', distCol: '', tx: NaN, ty: NaN };
      c.pinPool.set(pinKey, entry);
    }
    if (!entry) continue;

    if (!entry.visible) {
      entry.visible = true;
      entry.el.style.display = 'flex';
    }
    if (entry.offScreen !== offScreen) {
      entry.offScreen = offScreen;
      if (offScreen) {
        entry.el.classList.add('offscreen');
        entry.iconEl.className = 'squad-pin-arrow';
        entry.iconEl.innerText = '▲';
      } else {
        entry.el.classList.remove('offscreen');
        entry.iconEl.className = '';
        entry.iconEl.style.transform = '';
        entry.iconEl.innerText = '◆';
      }
    }
    if (entry.col !== col) {
      entry.col = col;
      entry.el.style.borderColor = col;
      entry.iconEl.style.color = col;
    }
    if (offScreen && entry.deg !== deg) {
      entry.deg = deg;
      entry.iconEl.style.transform = `rotate(${deg}deg)`;
    }
    if (entry.name !== safeName) {
      entry.name = safeName;
      entry.nameEl.innerText = safeName;
    }
    const nextDistText = `${dist}m`;
    const nextDistCol = offScreen ? col : '#93c5fd';
    if (entry.distText !== nextDistText) {
      entry.distText = nextDistText;
      entry.distEl.innerText = nextDistText;
    }
    if (entry.distCol !== nextDistCol) {
      entry.distCol = nextDistCol;
      entry.distEl.style.color = nextDistCol;
    }
    if (entry.tx !== px || entry.ty !== py) {
      entry.tx = px; entry.ty = py;
      entry.el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
    }
  }

  c.pinPool.forEach((entry, key) => {
    if (!activePinKeys.has(key) && entry.visible) {
      entry.visible = false;
      entry.el.style.display = 'none';
    }
  });

  if (c.rosterEl && c.lastRosterHtml !== rosterHTML) {
    c.lastRosterHtml = rosterHTML;
    c.rosterEl.innerHTML = rosterHTML;
  }
}

// Global exports for multiplayer & UI
window.showAnnouncement = showAnnouncement;
window.triggerDamageFlash = triggerDamageFlash;
window.triggerScreenShake = triggerScreenShake;
window.setFaceExpression = setFaceExpression;
window.updateHUDHealth = updateHUDHealth;
window.playerDeath = playerDeath;
window.spawnDebris = spawnDebris;
window.pauseGame = pauseGame;
window.resumeGame = resumeGame;
window.resetGame = resetGame;
window.setCityTimeOfDay = setCityTimeOfDay;
window.getCityTimeOfDay = getCityTimeOfDay;
window.syncSpawnNearHost = syncSpawnNearHost;
window.rallyToSquadMate = rallyToSquadMate;
window.launchSquadFlare = launchSquadFlare;
window.getLocationCompassStatement = getLocationCompassStatement;
window.gameState = state;
window.gamePlayer = player;
window.audio = audio;
window.completeMission = completeMission;
window.gameCity = city;                         // used by tools/export_ai_grid.js
window.MISSION_LANDMARKS_EXPORT = MISSION_LANDMARKS;

if (window.multiplayer && window.multiplayer.init) {
  window.multiplayer.init(scene, player, state);
}

// Init HUD & Progressive Non-Blocking World Boot
updateHUDWeapon();
updateHUDHealth();

setTimeout(() => {
  lastTime = performance.now();
  requestAnimationFrame(animate);
  setTimeout(() => {
    ensureTrafficLoaded();
    setTimeout(() => {
      ensureInitialEnemiesLoaded();
      if (!IS_LITE_HW) {
        setTimeout(() => {
          ensureIslandsLoaded();
        }, 180);
      }
    }, IS_LITE_HW ? 180 : 60);
  }, IS_LITE_HW ? 120 : 40);
}, IS_LITE_HW ? 80 : 16);
