const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();

export enum ClockworkSound {
  TICK = 'tick',
  CHIME = 'chime',
  WHIRR = 'whirr',
  WIN = 'win',
  WIND = 'wind',
  ESCAPE = 'escape',
  JACKPOT = 'jackpot',
}

export class ClockworkAudio {
  private gainNode: AudioNode;
  private windGain: AudioNode;

  constructor() {
    this.gainNode = audioContext.createGain();
    this.gainNode.gain.value = 0.3;

    this.windGain = audioContext.createGain();
    this.windGain.gain.value = 0;

    this.gainNode.connect(audioContext.destination);
    this.windGain.connect(audioContext.destination);
  }

  playTick() {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.type = 'square';
    oscillator.frequency.value = 800;

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);

    oscillator.connect(gainNode);
    gainNode.connect(this.gainNode);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.05);
  }

  playChime(high: boolean = false) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = high ? 1200 : 800;

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

    oscillator.connect(gainNode);
    gainNode.connect(this.gainNode);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.3);
  }

  playWhirr(intensity: number = 0.5) {
    if (this.windGain.gain.value > 0) return;

    const bufferSize = audioContext.sampleRate * 2;
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.3 * Math.sin(i / bufferSize * 2 * Math.PI * 60);
    }

    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    this.windGain.gain.setValueAtTime(0, audioContext.currentTime);
    this.windGain.gain.linearRampToValueAtTime(intensity * 0.4, audioContext.currentTime + 0.1);
    this.windGain.gain.linearRampToValueAtTime(0, audioContext.currentTime + 2);

    source.connect(this.windGain);
    source.start();
  }

  playWin() {
    const notes = [523, 659, 783, 1046];

    notes.forEach((freq, i) => {
      setTimeout(() => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.type = 'triangle';
        oscillator.frequency.value = freq;

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator.connect(gainNode);
        gainNode.connect(this.gainNode);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.5);
      }, i * 150);
    });
  }

  playEscape() {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.type = 'sawtooth';
    oscillator.frequency.value = 200;

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

    oscillator.connect(gainNode);
    gainNode.connect(this.gainNode);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.2);
  }

  playJackpot() {
    const notes = [523, 659, 783, 1046, 1318];

    notes.forEach((freq, i) => {
      setTimeout(() => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.type = 'square';
        oscillator.frequency.value = freq;

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);

        oscillator.connect(gainNode);
        gainNode.connect(this.gainNode);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.4);
      }, i * 100);
    });
  }

  playWhirrTick(factor: number) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.type = 'square';
    oscillator.frequency.value = 400 + factor * 200;

    gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.03);

    oscillator.connect(gainNode);
    gainNode.connect(this.gainNode);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.03);
  }
}
