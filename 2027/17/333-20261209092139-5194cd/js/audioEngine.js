class AudioEngine {
    constructor() {
        this.ctx = null;
        this.isMusicPlaying = false;
    }

    init() {
        if (this.ctx) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.m = this.ctx.createGain();
        this.m.gain.value = 0.1;
        this.m.connect(this.ctx.destination);
    }

    res() {
        this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        this.startMusic();
    }

    startMusic() {
        if (this.isMusicPlaying) return;
        this.isMusicPlaying = true;

        const sequencer = () => {
            const now = this.ctx.currentTime;
            this.osc(40, 0.2, 'sine', now, 0.5);
            this.osc(1000, 0.05, 'sawtooth', now + 0.25, 0.05);

            setTimeout(sequencer, 500);
        };
        sequencer();
    }

    osc(freq, dur, type, time, vol) {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, time);
        o.frequency.exponentialRampToValueAtTime(0.01, time + dur);
        g.gain.setValueAtTime(vol, time);
        g.gain.linearRampToValueAtTime(0, time + dur);
        o.connect(g); g.connect(this.m);
        o.start(time); o.stop(time + dur);
    }

    playCoin() { this.osc(880, 0.1, 'square', this.ctx.currentTime, 0.2); }
    playHit() { this.osc(100, 0.3, 'sawtooth', this.ctx.currentTime, 0.3); }
}