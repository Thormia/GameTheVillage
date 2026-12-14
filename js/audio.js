// Âm thanh tạo bằng Web Audio, không dùng file ngoài.
const AU = (() => {
  let C = null, master, musG, sfxG, noiseBuf, drone = null, heart = null;
  const vol = Object.assign({ m: 0.7, s: 0.9 }, JSON.parse(localStorage.getItem('tv_vol') || '{}'));

  function init() {
    if (C) { if (C.state === 'suspended') C.resume(); return; }
    try {
      C = new (window.AudioContext || window.webkitAudioContext)();
      const comp = C.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 6;
      comp.connect(C.destination);
      master = C.createGain(); master.connect(comp);
      musG = C.createGain(); musG.gain.value = vol.m; musG.connect(master);
      sfxG = C.createGain(); sfxG.gain.value = vol.s; sfxG.connect(master);
      noiseBuf = C.createBuffer(1, C.sampleRate * 3, C.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { C = null; }
  }
  function setVol(k, v) {
    vol[k] = v; localStorage.setItem('tv_vol', JSON.stringify(vol));
    if (!C) return;
    (k === 'm' ? musG : sfxG).gain.setTargetAtTime(v, C.currentTime, 0.05);
  }
  function env(g, t, a, peak, hold, r) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a);
    g.gain.setValueAtTime(Math.max(peak, 0.0002), t + a + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + r);
  }
  function noise(dur, o = {}) {
    if (!C) return;
    const t = C.currentTime + (o.delay || 0);
    const s = C.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const f = C.createBiquadFilter(); f.type = o.type || 'bandpass'; f.frequency.value = o.f || 1000; f.Q.value = o.q || 1;
    if (o.fEnd) f.frequency.exponentialRampToValueAtTime(o.fEnd, t + dur);
    const g = C.createGain(); env(g, t, o.a || 0.01, o.g || 0.4, Math.max(0, dur - (o.a || 0.01) - (o.r || 0.2)), o.r || 0.2);
    s.connect(f); f.connect(g); g.connect(o.dest || sfxG);
    s.start(t, Math.random() * 2); s.stop(t + dur + 0.1);
  }
  function tone(freq, dur, o = {}) {
    if (!C) return;
    const t = C.currentTime + (o.delay || 0);
    const os = C.createOscillator(); os.type = o.type || 'sine'; os.frequency.setValueAtTime(freq, t);
    if (o.fEnd) os.frequency.exponentialRampToValueAtTime(o.fEnd, t + dur);
    if (o.det) os.detune.value = o.det;
    const g = C.createGain(); env(g, t, o.a || 0.01, o.g || 0.3, Math.max(0, dur - (o.a || 0.01) - (o.r || 0.3)), o.r || 0.3);
    let last = g;
    if (o.lp) { const f = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; g.connect(f); last = f; }
    os.connect(g); last.connect(o.dest || sfxG);
    os.start(t); os.stop(t + dur + 0.1);
  }

  // Nền: ù ù trầm, gió, thỉnh thoảng tiếng nước nhỏ giọt
  function startDrone(kind = 'night') {
    if (!C) return;
    stopDrone();
    const out = C.createGain(); out.gain.value = 0; out.connect(musG);
    out.gain.setTargetAtTime(1, C.currentTime, 2);
    const lp = C.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = kind === 'car' ? 300 : 220; lp.connect(out);
    const nodes = [];
    const base = kind === 'ritual' ? 41.2 : kind === 'car' ? 55 : 46.25;
    [1, 1.498, 2.01, 0.5].forEach((m, i) => {
      const o = C.createOscillator(); o.type = i === 3 ? 'sine' : 'sawtooth';
      o.frequency.value = base * m; o.detune.value = (i - 1.5) * 9;
      const g = C.createGain(); g.gain.value = i === 3 ? 0.22 : 0.07;
      const lfo = C.createOscillator(); lfo.frequency.value = 0.05 + i * 0.031;
      const lg = C.createGain(); lg.gain.value = 0.05; lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(lp); o.start(); lfo.start(); nodes.push(o, lfo);
    });
    // gió
    const ws = C.createBufferSource(); ws.buffer = noiseBuf; ws.loop = true;
    const wf = C.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 420; wf.Q.value = 0.7;
    const wl = C.createOscillator(); wl.frequency.value = 0.07; const wlg = C.createGain(); wlg.gain.value = 260;
    wl.connect(wlg); wlg.connect(wf.frequency);
    const wg = C.createGain(); wg.gain.value = kind === 'car' ? 0.05 : 0.09;
    ws.connect(wf); wf.connect(wg); wg.connect(out); ws.start(); wl.start(); nodes.push(ws, wl);
    drone = { out, nodes };
  }
  function stopDrone(fade = 1) {
    if (!C || !drone) return;
    const d = drone; drone = null;
    d.out.gain.setTargetAtTime(0, C.currentTime, fade / 3);
    setTimeout(() => d.nodes.forEach(n => { try { n.stop(); } catch (e) { } }), fade * 1000 + 300);
  }
  function setHeart(on, bpm = 70) {
    if (!C) return;
    if (heart) { clearInterval(heart); heart = null; }
    if (!on) return;
    const beat = () => { tone(52, 0.18, { g: 0.5, type: 'sine', r: 0.15, lp: 120 }); tone(48, 0.16, { g: 0.35, delay: 0.2, r: 0.12, lp: 120 }); };
    beat(); heart = setInterval(beat, 60000 / bpm);
  }

  const sfx = {
    scare() {
      noise(1.3, { type: 'highpass', f: 800, g: 0.9, a: 0.005, r: 0.8 });
      [1, 1.06, 1.414, 1.89].forEach((m, i) => tone(520 * m, 1.2, { type: 'sawtooth', g: 0.18, fEnd: 1400 * m, a: 0.005, r: 0.7, det: i * 13 }));
      tone(46, 1.4, { type: 'square', g: 0.6, fEnd: 30, a: 0.005, r: 1, lp: 200 });
    },
    sting() { // giật mình nhẹ
      [1, 1.06].forEach(m => tone(880 * m, 0.6, { type: 'sawtooth', g: 0.08, fEnd: 600, r: 0.4, lp: 3000 }));
      noise(0.4, { f: 2500, q: 3, g: 0.2, r: 0.3 });
    },
    knock(n = 3) { for (let i = 0; i < n; i++) { tone(120, 0.12, { type: 'triangle', g: 0.7, delay: i * 0.32, r: 0.1, lp: 600 }); noise(0.08, { f: 300, g: 0.5, delay: i * 0.32 }); } },
    step(i = 0) { noise(0.12, { type: 'lowpass', f: 400, g: 0.35, delay: i, r: 0.1 }); tone(90, 0.08, { type: 'triangle', g: 0.25, delay: i, lp: 300 }); },
    clog(n = 6) { for (let i = 0; i < n; i++) { tone(320 + (i % 2) * 40, 0.08, { type: 'square', g: 0.12, delay: i * 0.55, r: 0.06, lp: 1200 }); noise(0.05, { f: 1800, q: 4, g: 0.2, delay: i * 0.55 }); } },
    creak() { tone(140, 1.1, { type: 'sawtooth', g: 0.12, fEnd: 210, a: 0.2, r: 0.4, lp: 900 }); tone(147, 1.1, { type: 'sawtooth', g: 0.08, fEnd: 190, a: 0.2, r: 0.4, lp: 900 }); },
    door() { this.creak(); noise(0.25, { type: 'lowpass', f: 300, g: 0.4, delay: 0.9 }); },
    whisper() { for (let i = 0; i < 5; i++) noise(0.35 + Math.random() * 0.3, { f: 2500 + Math.random() * 2500, q: 6, g: 0.06, delay: i * 0.33 + Math.random() * 0.2, a: 0.1, r: 0.2 }); },
    drip() { tone(1400 + Math.random() * 600, 0.15, { g: 0.12, fEnd: 500, r: 0.12 }); },
    splash() { noise(1.2, { type: 'lowpass', f: 1500, fEnd: 200, g: 0.7, r: 0.9 }); tone(80, 0.6, { g: 0.4, fEnd: 40, lp: 200 }); },
    bell() { [1, 2.76, 5.4, 8.9].forEach((m, i) => tone(330 * m, 3.5 - i * 0.6, { g: 0.22 / (i + 1), a: 0.002, r: 3 - i * 0.6 })); },
    pick() { tone(660, 0.12, { type: 'triangle', g: 0.12, r: 0.1 }); tone(990, 0.15, { type: 'triangle', g: 0.08, delay: 0.07, r: 0.12 }); },
    click() { tone(1200, 0.04, { type: 'square', g: 0.05, r: 0.03, lp: 3000 }); },
    lockFail() { tone(110, 0.25, { type: 'square', g: 0.15, lp: 500 }); tone(100, 0.25, { type: 'square', g: 0.15, delay: 0.15, lp: 500 }); },
    unlock() { tone(500, 0.08, { type: 'square', g: 0.12, lp: 1500 }); noise(0.15, { f: 3000, q: 2, g: 0.2, delay: 0.1 }); tone(300, 0.2, { type: 'triangle', g: 0.2, delay: 0.18 }); },
    match() { noise(0.5, { f: 3000, q: 0.8, g: 0.3, fEnd: 800, r: 0.3 }); tone(200, 0.6, { type: 'sine', g: 0.05, a: 0.2, delay: 0.2 }); },
    engineDie() { tone(70, 2.5, { type: 'sawtooth', g: 0.25, fEnd: 22, r: 1.2, lp: 400 }); noise(1.5, { type: 'lowpass', f: 500, fEnd: 80, g: 0.2 }); },
    child() { // tiếng cười trẻ con méo mó
      for (let i = 0; i < 4; i++) tone(700 + Math.random() * 100, 0.18, { type: 'triangle', g: 0.07, fEnd: 520, delay: i * 0.21, r: 0.12, lp: 2500 });
    },
    sob() { for (let i = 0; i < 3; i++) tone(420 - i * 30, 0.5, { type: 'sine', g: 0.05, fEnd: 300, delay: i * 0.7, a: 0.1, r: 0.3 }); },
    rooster() { tone(700, 0.25, { type: 'sawtooth', g: 0.07, fEnd: 1000, lp: 2500 }); tone(1000, 0.9, { type: 'sawtooth', g: 0.07, fEnd: 650, delay: 0.25, lp: 2500, r: 0.5 }); },
    fire() { for (let i = 0; i < 12; i++) noise(0.2, { f: 400 + Math.random() * 1500, q: 2, g: 0.15, delay: i * 0.15 }); noise(3, { type: 'lowpass', f: 600, g: 0.3, a: 0.5, r: 1 }); },
    camera() { noise(0.06, { f: 4000, q: 2, g: 0.4 }); tone(2400, 0.4, { type: 'sine', g: 0.05, fEnd: 5000, delay: 0.05 }); },
    thud() { tone(60, 0.5, { type: 'sine', g: 0.7, fEnd: 35, lp: 200 }); noise(0.3, { type: 'lowpass', f: 250, g: 0.5 }); },
    rat() { for (let i = 0; i < 6; i++) tone(3000 + Math.random() * 1500, 0.05, { type: 'square', g: 0.03, delay: i * 0.07, lp: 6000 }); noise(0.6, { f: 5000, q: 1, g: 0.08 }); },
    cash() { tone(1568, 0.12, { type: 'square', g: 0.12, lp: 5000 }); tone(2093, 0.5, { type: 'square', g: 0.12, delay: 0.1, lp: 5000, r: 0.4 }); noise(0.3, { f: 6000, q: 1, g: 0.15, delay: 0.05 }); },
    jingle() { // nhạc vui, lạc quẻ hoàn toàn
      const N = [523, 659, 784, 1047, 784, 880, 1047, 1319, 1175, 1047, 880, 1047];
      for (let rep = 0; rep < 3; rep++) N.forEach((f, i) => { const d = rep * 2.6 + i * 0.2; tone(f, 0.18, { type: 'triangle', g: 0.12, delay: d, r: 0.12 }); if (i % 4 === 0) tone(f / 4, 0.35, { type: 'square', g: 0.06, delay: d, lp: 900 }); if (i % 2 === 0) noise(0.05, { f: 8000, q: 1, g: 0.06, delay: d + 0.1 }); });
      [0, 2.6, 5.2].forEach(d => setTimeout(() => this.cash(), (d + 2.4) * 1000));
    },
    radio() { noise(2.5, { f: 1800, q: 0.5, g: 0.12, a: 0.3, r: 0.8 }); },
  };
  return { init, setVol, vol, startDrone, stopDrone, setHeart, sfx, get on() { return !!C; } };
})();
