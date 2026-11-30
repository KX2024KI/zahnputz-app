export class Klang {
  constructor(aktiv) { this.aktiv = aktiv; this.context = null; this.timer = []; this.stimmen = []; }
  async starten() {
    if (!this.aktiv) return;
    try {
      this.context ??= new (window.AudioContext || window.webkitAudioContext)();
      await this.context.resume();
    } catch { /* Stiller Fallback bei fehlendem WebAudio. */ }
  }
  stoppen() {
    this.timer.forEach(clearTimeout); this.timer = [];
    this.stimmen.forEach(o => { try { o.stop(); } catch {} }); this.stimmen = [];
    window.speechSynthesis?.cancel();
  }
  ton(frequenz, zeit = 0, laenge = 0.22) {
    if (!this.aktiv || !this.context || this.context.state !== 'running') return;
    const c = this.context, o = c.createOscillator(), g = c.createGain(), t = c.currentTime + zeit;
    o.type = 'sine'; o.frequency.value = frequenz;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.015); g.gain.exponentialRampToValueAtTime(0.001, t + laenge);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + laenge);
    this.stimmen.push(o);
    o.onended = () => { this.stimmen = this.stimmen.filter(s => s !== o); o.disconnect(); g.disconnect(); };
  }
  melodie(noten) { noten.forEach((n, i) => this.ton(n, i * 0.24, 0.35)); }
  glocke() { this.ton(1319, 0, 0.26); this.ton(1760, 0.12, 0.32); }
  sprechen(text) {
    if (!this.aktiv || !window.speechSynthesis) return;
    // Nur eine lokal installierte deutsche Stimme: kein Sprach-Netzwerkdienst.
    const stimme = speechSynthesis.getVoices().find(v => /^de(?:[-_]|$)/i.test(v.lang) && v.localService);
    if (!stimme) return;
    speechSynthesis.cancel();
    const s = new SpeechSynthesisUtterance(text); s.lang = 'de-DE'; s.voice = stimme; s.rate = 0.9; s.pitch = 1.1;
    speechSynthesis.speak(s);
  }
  abschnitt(a, hallo = false) {
    this.stoppen(); this.glocke();
    this.timer.push(setTimeout(() => { this.melodie(a.melodie); this.sprechen(`${hallo ? 'Hallo! ' : ''}Jetzt die ${a.wort} Zähne!`); }, 350));
  }
  fanfare() { this.stoppen(); this.melodie([523, 659, 784, 1047, 880, 1047]); this.sprechen('Super gemacht!'); }
}
