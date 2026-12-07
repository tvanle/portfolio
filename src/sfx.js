// Tiny synthesized UI sounds (WebAudio, no files). Off by default.
export function createSfx() {
  let ctx = null;
  let enabled = localStorage.getItem('tl-sfx') === '1';
  let lastHover = 0;

  const ac = () => (ctx ??= new (window.AudioContext || window.webkitAudioContext)());

  function tone(freq, { dur = 0.08, type = 'square', gain = 0.04, delay = 0, slide = 0 } = {}) {
    if (!enabled) return;
    const c = ac();
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  return {
    get enabled() { return enabled; },
    toggle() {
      enabled = !enabled;
      localStorage.setItem('tl-sfx', enabled ? '1' : '0');
      if (enabled) ac().resume();
    },
    hover() {
      const now = performance.now();
      if (now - lastHover < 60) return;
      lastHover = now;
      tone(1400, { dur: 0.03, type: 'sine', gain: 0.02 });
    },
    click() { tone(520, { dur: 0.06, slide: 1.8 }); },
    open() { tone(300, { dur: 0.18, type: 'triangle', slide: 3, gain: 0.05 }); },
    achievement() { [523, 659, 784, 1046].forEach((f, i) => tone(f, { dur: 0.12, delay: i * 0.08, type: 'square', gain: 0.035 })); },
  };
}
