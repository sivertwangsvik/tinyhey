/* Lyd laget i nettleseren: en egen lyd til hver figur og rolig bakgrunnslyd. Ingen lydfiler. */
const LYD = (() => {
  let ctx = null, kilder = [];
  const paa = () => { ctx ||= new (self.AudioContext || self.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx };
  const stopp = () => { for (const k of kilder) try { k.stop() } catch {} kilder = [] };
  const stoy = c => { const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); let s = 1; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823 - 1 } return b };
  // én tone: fra f1 til f2, med myk start og slutt
  function tone(c, ut, t, f1, f2, lengde, styrke = .2, type = 'sine') {
    const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + lengde);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(styrke, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + lengde); o.connect(g).connect(ut); o.start(t); o.stop(t + lengde + .02); kilder.push(o); return o;
  }
  function sus(c, ut, t, f1, f2, lengde, styrke, q = 2) {
    const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); n.buffer = stoy(c); n.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + lengde);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(styrke, t + .03); g.gain.linearRampToValueAtTime(0, t + lengde); n.connect(f).connect(g).connect(ut); n.start(t); n.stop(t + lengde + .02); kilder.push(n);
  }
  // hver returnerer varigheten i sekunder
  const EFFEKT = {
    bonk(c, u, t) { tone(c, u, t, 260, 90, .12, .3, 'triangle'); tone(c, u, t + .1, 520, 760, .1, .1, 'square'); return .22 },
    nokler(c, u, t) { [2600, 3400, 2950, 3900, 3100].forEach((f, i) => tone(c, u, t + i * .06, f, f * .98, .16, .06, 'triangle')); return .4 },
    brodrister(c, u, t) { tone(c, u, t, 420, 420, .07, .1, 'square'); tone(c, u, t + .1, 620, 620, .07, .1, 'square'); tone(c, u, t + .24, 1760, 1740, .5, .2); return .55 },
    glitter(c, u, t) { [784, 988, 1175, 1568, 1976, 2349].forEach((f, i) => tone(c, u, t + i * .055, f, f, .3, .09, 'triangle')); return .5 },
    kurr(c, u, t) { for (const [d, l] of [[0, .2], [.24, .34]]) { const o = tone(c, u, t + d, 330, 410, l, .28), v = c.createOscillator(), m = c.createGain(); v.frequency.value = 27; m.gain.value = 38; v.connect(m).connect(o.frequency); v.start(t + d); v.stop(t + d + l); kilder.push(v) } return .62 },
    bobler(c, u, t) { [0, .08, .19, .26, .39].forEach((d, i) => tone(c, u, t + d, 190 + i * 45, 520 + i * 110, .09, .24)); return .52 },
    boing(c, u, t) { sus(c, u, t, 5200, 4200, .22, .05, 1); const o = tone(c, u, t + .14, 170, 330, .5, .26, 'triangle'), v = c.createOscillator(), m = c.createGain(); v.frequency.value = 13; m.gain.value = 70; v.connect(m).connect(o.frequency); v.start(t + .14); v.stop(t + .66); kilder.push(v); return .66 },
    radio(c, u, t) { sus(c, u, t, 2400, 2600, .16, .16, .8); tone(c, u, t + .18, 1250, 1250, .1, .14, 'square'); tone(c, u, t + .32, 1250, 1250, .1, .14, 'square'); return .46 },
    klype(c, u, t) { [0, .13, .3, .43].forEach((d, i) => { sus(c, u, t + d, 3000 - i % 2 * 900, 1800, .05, .4, 3); tone(c, u, t + d, 260, 140, .06, .2, 'square') }); return .52 },
    harpe(c, u, t) { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(c, u, t + i * .13, f, f, .7, .12, 'triangle')); return .85 },
    orgel(c, u, t) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1500; f.connect(u); for (const [d, l, N] of [[0, .22, [220, 262, 330]], [.27, .55, [175, 208, 262, 87]]]) for (const n of N) { const o = tone(c, f, t + d, n, n, l, .12, 'sawtooth') } return .8 },
    slurp(c, u, t) { sus(c, u, t, 500, 3200, .42, .3, 5); tone(c, u, t + .44, 300, 620, .08, .2); return .55 },
    mjau(c, u, t) { const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(1700, t + .2); f.frequency.linearRampToValueAtTime(600, t + .55); f.connect(u); const o = tone(c, f, t, 420, 430, .58, .5, 'sawtooth'); o.frequency.cancelScheduledValues(t); o.frequency.setValueAtTime(420, t); o.frequency.linearRampToValueAtTime(690, t + .2); o.frequency.linearRampToValueAtTime(380, t + .55); return .6 }
  };
  const ut = c => { const g = c.createGain(), k = c.createDynamicsCompressor(); g.gain.value = .8; g.connect(k).connect(c.destination); return g };
  // rolig sus til fokusrommet: rosa støy, lavt, inn og ut uten smell
  let br = null;
  function brus(paaNaa) { try { if (br) { const [n, g] = br; br = null; g.gain.linearRampToValueAtTime(0, ctx.currentTime + .6); n.stop(ctx.currentTime + .7) } if (!paaNaa) return;
    const c = paa(), b = c.createBuffer(1, c.sampleRate * 8, c.sampleRate), d = b.getChannelData(0); let a = 0, e = 0, f = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; a = .99765 * a + w * .099046; e = .963 * e + w * .2965164; f = .57 * f + w * 1.0526913; d[i] = (a + e + f + w * .1848) * .11 }
    for (let i = 0, m = c.sampleRate / 2 | 0; i < m; i++) d[i] = d[i] * (i / m) + d[d.length - m + i] * (1 - i / m);
    const n = c.createBufferSource(), g = c.createGain(); n.buffer = b; n.loop = true; n.loopEnd = 7.5; g.gain.value = 0; g.gain.linearRampToValueAtTime(.1, c.currentTime + 2); n.connect(g).connect(c.destination); n.start(); br = [n, g] } catch {} }
  return { stopp, brus,
    effekt(navn) { try { const c = paa(); stopp(); return EFFEKT[navn](c, ut(c), c.currentTime + .02) } catch { return 0 } } };
})();
