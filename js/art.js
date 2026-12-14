// Các hàm vẽ cảnh. Toàn bộ hình vẽ bằng canvas, tông màu tối.
const W = 960, H = 540;
const A = (() => {
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const P = {
    wood: '#2a1c14', wood2: '#20150f', woodD: '#140d09', floor: '#1a120d', earth: '#15120c',
    sky: '#06070d', fog: 'rgba(120,130,140,', moon: '#c9c6a8', blood: '#5a0b0b', red: '#7a1212',
    stone: '#2b2b2a', leaf: '#0c140e', paper: '#bdb39a', candle: '#ffb347',
  };
  function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function grad(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; }
  function rad(c, x, y, r0, r1, stops) { const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; }

  function planks(c, x, y, w, h, base, seed = 1, vert = true) {
    const r = rng(seed); rect(c, x, y, w, h, base);
    const n = vert ? Math.ceil(w / 38) : Math.ceil(h / 26);
    for (let i = 0; i < n; i++) {
      const v = 0.75 + r() * 0.4;
      c.fillStyle = `rgba(0,0,0,${(1 - v) * 0.6 + 0.05})`;
      if (vert) c.fillRect(x + i * 38, y, 38, h); else c.fillRect(x, y + i * 26, w, 26);
      c.fillStyle = 'rgba(0,0,0,.55)';
      if (vert) c.fillRect(x + i * 38, y, 2, h); else c.fillRect(x, y + i * 26, w, 2);
      c.strokeStyle = 'rgba(255,220,180,.025)'; c.lineWidth = 1;
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        if (vert) { const xx = x + i * 38 + 6 + r() * 26; c.moveTo(xx, y); c.bezierCurveTo(xx + 4, y + h * .3, xx - 4, y + h * .6, xx + 2, y + h); }
        else { const yy = y + i * 26 + 5 + r() * 16; c.moveTo(x, yy); c.lineTo(x + w, yy + r() * 4 - 2); }
        c.stroke();
      }
    }
  }
  function floor(c, y, col = P.floor, seed = 3) {
    rect(c, 0, y, W, H - y, col);
    const r = rng(seed);
    c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 2;
    for (let i = -10; i < 30; i++) { c.beginPath(); c.moveTo(W / 2 + (i - 10) * 30, y); c.lineTo(W / 2 + (i - 10) * 110, H); c.stroke(); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(0,0,0,${r() * .3})`; c.fillRect(r() * W, y + r() * (H - y), 30 + r() * 80, 2); }
    c.fillStyle = grad(c, 0, y, 0, y + 40, [[0, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, y, W, 40);
  }
  function ground(c, y, col = P.earth, seed = 5) {
    rect(c, 0, y, W, H - y, col);
    const r = rng(seed);
    for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(${r() * 30},${r() * 30},${r() * 20},${r() * .5})`; c.beginPath(); c.ellipse(r() * W, y + r() * (H - y), 2 + r() * 10, 1 + r() * 3, 0, 0, 7); c.fill(); }
    for (let i = 0; i < 90; i++) { c.strokeStyle = `rgba(20,40,25,${.3 + r() * .4})`; c.beginPath(); const xx = r() * W, yy = y + r() * (H - y); c.moveTo(xx, yy); c.lineTo(xx + r() * 6 - 3, yy - 6 - r() * 10); c.stroke(); }
  }
  function nightSky(c, h = 300, t = 0, moon = true, mx = 760, my = 80) {
    c.fillStyle = grad(c, 0, 0, 0, h, [[0, '#030409'], [1, '#0c1018']]); c.fillRect(0, 0, W, h);
    const r = rng(9);
    for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(200,200,220,${r() * .35 * (0.7 + 0.3 * Math.sin(t / 700 + i))})`; c.fillRect(r() * W, r() * h * .7, 1, 1); }
    if (moon) {
      c.fillStyle = rad(c, mx, my, 10, 120, [[0, 'rgba(200,190,150,.18)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(mx - 120, my - 120, 240, 240);
      c.fillStyle = '#a8a283'; c.beginPath(); c.arc(mx, my, 26, 0, 7); c.fill();
      c.fillStyle = 'rgba(70,60,40,.35)'; c.beginPath(); c.arc(mx - 7, my - 5, 7, 0, 7); c.arc(mx + 8, my + 7, 5, 0, 7); c.fill();
      c.fillStyle = 'rgba(80,10,10,.18)'; c.beginPath(); c.arc(mx, my, 26, 0, 7); c.fill();
    }
  }
  function fog(c, t, y = 300, a = 0.18, n = 6) {
    for (let i = 0; i < n; i++) {
      const x = ((t / (60 + i * 17) + i * 220) % (W + 600)) - 300;
      c.fillStyle = rad(c, x, y + Math.sin(t / 3000 + i) * 20 + i * 18, 10, 260, [[0, `rgba(110,118,125,${a})`], [1, 'rgba(110,118,125,0)']]);
      c.fillRect(x - 260, y - 260 + i * 18, 520, 520);
    }
  }
  function treeLine(c, y, col = '#05080a', seed = 11, hgt = 160) {
    const r = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, y);
    for (let x = 0; x <= W; x += 14) c.lineTo(x, y - hgt * .4 - r() * hgt * .6 * (Math.sin(x / 90) * .3 + .7));
    c.lineTo(W, y + 4); c.lineTo(0, y + 4); c.fill();
  }
  function bamboo(c, x, y, h, col = '#0b120d', lean = 0) {
    c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * .5, y - h * .5, x + lean, y - h); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 7;
    for (let k = 1; k < 8; k++) { const yy = y - h * k / 8; const xx = x + lean * (k / 8) * (k / 8); c.beginPath(); c.moveTo(xx - 4, yy); c.lineTo(xx + 4, yy); c.lineWidth = 2; c.stroke(); }
    c.fillStyle = col;
    for (let k = 3; k < 9; k++) { const yy = y - h * k / 9, xx = x + lean * (k / 9) * (k / 9); c.beginPath(); c.ellipse(xx + 16, yy, 22, 4, -.4, 0, 7); c.ellipse(xx - 16, yy - 6, 22, 4, .4, 0, 7); c.fill(); }
  }
  function banyan(c, x, y, s = 1, col = '#070b08') {
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x - 50 * s, y); c.quadraticCurveTo(x - 20 * s, y - 120 * s, x - 30 * s, y - 230 * s); c.lineTo(x + 30 * s, y - 230 * s); c.quadraticCurveTo(x + 25 * s, y - 120 * s, x + 60 * s, y); c.fill();
    for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(x + (i - 4) * 45 * s, y - 250 * s - Math.sin(i * 1.7) * 40 * s, 90 * s, 60 * s, 0, 0, 7); c.fill(); }
    c.strokeStyle = col; c.lineWidth = 2;
    for (let i = 0; i < 26; i++) { const xx = x + (i - 13) * 14 * s; c.beginPath(); c.moveTo(xx, y - 210 * s); c.quadraticCurveTo(xx + 5, y - 100 * s, xx + Math.sin(i) * 8, y - (20 + (i % 5) * 25) * s); c.stroke(); }
  }
  function windowNight(c, x, y, w, h, t, o = {}) {
    rect(c, x - 8, y - 8, w + 16, h + 16, P.woodD);
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = grad(c, 0, y, 0, y + h, [[0, '#050810'], [1, '#0e1520']]); c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(160,160,130,.6)'; c.beginPath(); c.arc(x + w * .7, y + h * .3, 10, 0, 7); c.fill();
    treeLine(c, y + h, '#020304', 21, h * .6);
    if (o.face) { c.globalAlpha = o.face; face(c, x + w / 2, y + h * .55, w * .22, 'girl', t, true); c.globalAlpha = 1; }
    c.restore();
    c.fillStyle = P.woodD;
    for (let i = 1; i < 5; i++) c.fillRect(x + i * w / 5 - 3, y, 6, h);
    c.fillStyle = rad(c, x + w / 2, y + h / 2, 10, w, [[0, 'rgba(110,120,140,.08)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(x - w, y - h, w * 3, h * 3);
  }
  function door(c, x, y, w, h, o = {}) {
    rect(c, x - 10, y - 10, w + 20, h + 10, P.woodD);
    if (o.open) { rect(c, x, y, w, h, '#020202'); c.fillStyle = grad(c, x, 0, x + w, 0, [[0, 'rgba(0,0,0,.0)'], [1, 'rgba(0,0,0,.8)']]); c.fillRect(x, y, w, h); }
    else {
      planks(c, x, y, w, h, o.col || '#24170f', o.seed || 7);
      c.fillStyle = '#0a0705'; c.fillRect(x + w - 20, y + h * .5, 8, 14);
      if (o.lock) { c.fillStyle = '#4a4232'; c.fillRect(x + w - 26, y + h * .5 + 18, 18, 22); c.strokeStyle = '#4a4232'; c.lineWidth = 3; c.beginPath(); c.arc(x + w - 17, y + h * .5 + 18, 6, Math.PI, 0); c.stroke(); }
    }
    if (o.talisman) { c.fillStyle = '#6b1a12'; c.fillRect(x + w / 2 - 12, y + 18, 24, 60); c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x + w / 2 - 7, y + 28 + i * 8); c.lineTo(x + w / 2 + 7, y + 30 + i * 8); c.stroke(); } }
  }
  function person(c, x, y, s = 1, o = {}) {
    // y = chân. Bóng người tối, đơn giản.
    c.save(); c.translate(x, y); c.scale(s, s);
    const col = o.col || '#0d0b0a';
    if (o.lie) {
      c.fillStyle = o.blanket || '#2a2420'; c.beginPath(); c.ellipse(0, -14, 70, 18, 0, 0, 7); c.fill();
      c.fillStyle = o.skin || '#6d5b4c'; c.beginPath(); c.arc(-70, -18, 13, 0, 7); c.fill();
      c.fillStyle = o.hair || '#0a0807'; c.beginPath(); c.arc(-74, -22, 13, Math.PI * .7, Math.PI * 2.1); c.fill();
      c.restore(); return;
    }
    if (o.sit) {
      c.fillStyle = col; c.beginPath(); c.ellipse(0, -10, 34, 14, 0, 0, 7); c.fill();
      c.beginPath(); c.moveTo(-22, -12); c.quadraticCurveTo(-26, -60, -14, -72); c.lineTo(14, -72); c.quadraticCurveTo(26, -60, 22, -12); c.fill();
      c.fillStyle = o.skin || col; c.beginPath(); c.arc(0, -86, 14, 0, 7); c.fill();
      if (o.hair) { c.fillStyle = o.hair; c.beginPath(); c.arc(0, -90, 15, Math.PI, 0); c.fill(); if (o.long) c.fillRect(-15, -90, 30, 26); }
      c.restore(); return;
    }
    c.fillStyle = col;
    c.beginPath(); c.moveTo(-10, 0); c.lineTo(-14, -70); c.quadraticCurveTo(-26, -78, -22, -130); c.quadraticCurveTo(0, -146, 22, -130); c.quadraticCurveTo(26, -78, 14, -70); c.lineTo(10, 0); c.fill();
    if (o.dress) { c.beginPath(); c.moveTo(-20, -90); c.lineTo(-34, 0); c.lineTo(34, 0); c.lineTo(20, -90); c.fill(); }
    // tay
    c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-20, -126); c.quadraticCurveTo(-30, -96, -26, o.armsUp ? -160 : -62); c.stroke();
    c.beginPath(); c.moveTo(20, -126); c.quadraticCurveTo(30, -96, 26, o.armsUp ? -160 : -62); c.stroke();
    // đầu
    c.fillStyle = o.skin || col; c.beginPath(); c.ellipse(0, -156, 15, 18, 0, 0, 7); c.fill();
    if (o.hair) { c.fillStyle = o.hair; c.beginPath(); c.ellipse(0, -162, 17, 15, 0, Math.PI, 0); c.fill(); if (o.long) { c.beginPath(); c.moveTo(-17, -162); c.lineTo(-19, -110 - (o.longer ? -40 : 0)); c.lineTo(19, -110 - (o.longer ? -40 : 0)); c.lineTo(17, -162); c.fill(); } }
    if (o.hat) { c.fillStyle = '#18130c'; c.beginPath(); c.moveTo(-34, -164); c.lineTo(0, -192); c.lineTo(34, -164); c.fill(); }
    if (o.eyes) { c.fillStyle = o.eyes; c.beginPath(); c.arc(-5, -157, 2, 0, 7); c.arc(5, -157, 2, 0, 7); c.fill(); }
    c.restore();
  }
  function ghostGirl(c, x, y, s, t, a = .6) {
    c.save(); c.globalAlpha = a * (0.75 + 0.25 * Math.sin(t / 300));
    c.shadowColor = 'rgba(200,220,230,.8)'; c.shadowBlur = 30;
    person(c, x + Math.sin(t / 900) * 2, y, s, { col: '#9aa6a8', skin: '#b8c2c0', hair: '#050606', long: true, longer: true, dress: true });
    c.restore();
  }
  function candle(c, x, y, t, h = 26) {
    rect(c, x - 4, y - h, 8, h, '#c9bfa0');
    const f = Math.sin(t / 80 + x) * 1.5 + Math.sin(t / 37 + y) * 1;
    c.fillStyle = rad(c, x, y - h - 6, 1, 60, [[0, 'rgba(255,170,80,.35)'], [1, 'rgba(255,120,40,0)']]); c.fillRect(x - 60, y - h - 66, 120, 120);
    c.fillStyle = '#ffcf7a'; c.beginPath(); c.ellipse(x + f * .4, y - h - 7, 3.5, 8 + f, 0, 0, 7); c.fill();
  }
  function altar(c, x, y, t, o = {}) {
    rect(c, x, y, 300, 22, '#3a120c'); rect(c, x + 10, y + 22, 280, 120, '#24100a'); rect(c, x + 20, y + 30, 260, 6, '#5a3a14');
    for (let i = 0; i < 4; i++) { rect(c, x + 40 + i * 30, y + 40, 4, 100, '#140806'); }
    // bài vị
    for (let i = 0; i < 3; i++) { const bx = x + 90 + i * 45; rect(c, bx, y - 70, 30, 70, '#3b1f0c'); rect(c, bx + 4, y - 64, 22, 58, '#5c3412'); c.fillStyle = 'rgba(210,170,90,.5)'; for (let k = 0; k < 5; k++) c.fillRect(bx + 13, y - 58 + k * 11, 4, 6); }
    // ảnh thờ
    rect(c, x + 20, y - 90, 50, 66, '#1b1410'); rect(c, x + 26, y - 84, 38, 54, o.photo || '#3e3a33');
    c.fillStyle = '#0a0908'; c.beginPath(); c.ellipse(x + 45, y - 64, 10, 13, 0, 0, 7); c.fill(); c.fillRect(x + 32, y - 50, 26, 20);
    if (o.scratched) { c.strokeStyle = 'rgba(180,170,160,.7)'; c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x + 36 + i * 2, y - 76); c.lineTo(x + 52 - i, y - 54); c.stroke(); } }
    // bát hương
    c.fillStyle = '#4b3a1d'; c.beginPath(); c.ellipse(x + 245, y - 6, 22, 9, 0, 0, 7); c.fill(); rect(c, x + 225, y - 20, 40, 14, '#4b3a1d');
    c.strokeStyle = '#5a2a10'; c.lineWidth = 1.5; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x + 235 + i * 5, y - 18); c.lineTo(x + 233 + i * 6, y - 48); c.stroke(); }
    if (o.candles !== false) { candle(c, x + 15, y, t); candle(c, x + 285, y, t); }
  }
  function bed(c, x, y, w = 260) { // phản gỗ
    rect(c, x, y, w, 18, '#2e1d12'); rect(c, x, y + 18, w, 6, '#140c07');
    rect(c, x + 8, y + 24, 12, 50, '#1a100a'); rect(c, x + w - 20, y + 24, 12, 50, '#1a100a');
    c.fillStyle = '#2b2a22'; c.fillRect(x + 4, y - 6, w - 8, 8); // chiếu
    c.strokeStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < w; i += 6) { c.beginPath(); c.moveTo(x + i, y - 6); c.lineTo(x + i, y + 2); c.stroke(); }
  }
  function jar(c, x, y, s = 1, col = '#2c2016') {
    c.fillStyle = col; c.beginPath(); c.moveTo(x - 22 * s, y - 92 * s); c.quadraticCurveTo(x - 62 * s, y - 50 * s, x - 30 * s, y); c.lineTo(x + 30 * s, y); c.quadraticCurveTo(x + 62 * s, y - 50 * s, x + 22 * s, y - 92 * s); c.fill();
    rect(c, x - 26 * s, y - 100 * s, 52 * s, 10 * s, '#1a130d');
    c.fillStyle = 'rgba(255,230,200,.05)'; c.beginPath(); c.ellipse(x - 18 * s, y - 55 * s, 8 * s, 25 * s, .2, 0, 7); c.fill();
  }
  function well(c, x, y, s = 1, t = 0) {
    c.fillStyle = '#1f1f1c'; c.beginPath(); c.ellipse(x, y, 110 * s, 30 * s, 0, 0, 7); c.fill();
    rect(c, x - 110 * s, y - 70 * s, 220 * s, 70 * s, '#232320');
    const r = rng(41); c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 2;
    for (let row = 0; row < 3; row++) for (let i = 0; i < 7; i++) { c.strokeRect(x - 110 * s + i * 32 * s + (row % 2) * 16 * s, y - 70 * s + row * 23 * s, 32 * s, 23 * s); }
    c.fillStyle = '#2e2e2a'; c.beginPath(); c.ellipse(x, y - 70 * s, 110 * s, 28 * s, 0, 0, 7); c.fill();
    c.fillStyle = '#000'; c.beginPath(); c.ellipse(x, y - 70 * s, 92 * s, 20 * s, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(40,60,70,.25)'; c.beginPath(); c.ellipse(x + Math.sin(t / 1300) * 4, y - 66 * s, 40 * s, 6 * s, 0, 0, 7); c.fill();
    // giá ròng rọc
    rect(c, x - 100 * s, y - 210 * s, 10 * s, 140 * s, '#1a120c'); rect(c, x + 90 * s, y - 210 * s, 10 * s, 140 * s, '#1a120c'); rect(c, x - 110 * s, y - 214 * s, 220 * s, 10 * s, '#1a120c');
    c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(x, y - 200 * s, 10 * s, 0, 7); c.fill();
    c.strokeStyle = '#3a3226'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - 200 * s); c.lineTo(x, y - 120 * s); c.stroke();
    rect(c, x - 14 * s, y - 122 * s, 28 * s, 24 * s, '#2b1f14');
    // bùa giấy
    for (let i = 0; i < 6; i++) { const bx = x - 90 * s + i * 34 * s; c.fillStyle = i % 2 ? '#6e1d13' : '#7c6a2a'; c.save(); c.translate(bx, y - 204 * s); c.rotate(Math.sin(t / 700 + i) * .12); c.fillRect(-5 * s, 0, 10 * s, 36 * s); c.restore(); }
  }
  function grave(c, x, y, s = 1, o = {}) {
    c.fillStyle = o.col || '#262624';
    c.beginPath(); c.moveTo(x - 30 * s, y); c.lineTo(x - 30 * s, y - 60 * s); c.quadraticCurveTo(x, y - 86 * s, x + 30 * s, y - 60 * s); c.lineTo(x + 30 * s, y); c.fill();
    c.fillStyle = '#121211'; c.beginPath(); c.ellipse(x, y + 4, 60 * s, 14 * s, 0, 0, 7); c.fill();
    c.fillStyle = '#1b1a17'; c.beginPath(); c.ellipse(x, y + 22 * s, 70 * s, 22 * s, 0, Math.PI, 0); c.fill();
    if (o.text) { c.fillStyle = 'rgba(190,180,150,.55)'; c.font = `${10 * s}px serif`; c.textAlign = 'center'; o.text.split('\n').forEach((l, i) => c.fillText(l, x, y - 50 * s + i * 12 * s)); }
    if (o.flower) { c.strokeStyle = '#3b4a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 18 * s, y - 4); c.lineTo(x + 22 * s, y - 34 * s); c.stroke(); c.fillStyle = '#d8d4c4'; c.beginPath(); c.arc(x + 18 * s, y - 2, 6 * s, 0, 7); c.fill(); }
  }
  function houseFar(c, x, y, s = 1, lit = false, t = 0) {
    c.fillStyle = '#07090b'; c.fillRect(x - 60 * s, y - 50 * s, 120 * s, 50 * s);
    c.beginPath(); c.moveTo(x - 80 * s, y - 48 * s); c.lineTo(x, y - 100 * s); c.lineTo(x + 80 * s, y - 48 * s); c.fill();
    if (lit) { const f = .5 + .2 * Math.sin(t / 200 + x); c.fillStyle = `rgba(255,150,60,${f})`; c.fillRect(x - 12 * s, y - 34 * s, 24 * s, 18 * s); c.fillStyle = rad(c, x, y - 25 * s, 2, 50 * s, [[0, `rgba(255,140,50,${f * .25})`], [1, 'rgba(0,0,0,0)']]); c.fillRect(x - 50 * s, y - 75 * s, 100 * s, 100 * s); }
  }
  function lantern(c, x, y, t, col = '#8a1a12') {
    c.strokeStyle = '#111'; c.beginPath(); c.moveTo(x, y - 40); c.lineTo(x, y - 14); c.stroke();
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y, 13, 16, 0, 0, 7); c.fill();
    const f = .7 + .3 * Math.sin(t / 110 + x);
    c.fillStyle = rad(c, x, y, 2, 80, [[0, `rgba(255,90,40,${.25 * f})`], [1, 'rgba(0,0,0,0)']]); c.fillRect(x - 80, y - 80, 160, 160);
  }

  // Khuôn mặt hù dọa. kind: girl | old | drown | vy | villager
  function face(c, x, y, r, kind, t, small = false) {
    c.save(); c.translate(x, y);
    const sk = { girl: ['#d9dcd6', '#7d8580'], old: ['#bfae94', '#4a3a2c'], drown: ['#8fa19c', '#2e3d3a'], vy: ['#cfc4b6', '#5a4e44'], villager: ['#9c9686', '#3c3a32'] }[kind] || ['#ccc', '#444'];
    // tóc sau
    if (kind !== 'villager') {
      c.fillStyle = '#030303';
      c.beginPath(); c.ellipse(0, -r * .2, r * 1.25, r * 1.4, 0, 0, 7); c.fill();
      if (kind === 'girl' || kind === 'drown') { c.fillRect(-r * 1.25, -r * .2, r * 2.5, r * 2.6); }
    }
    c.fillStyle = rad(c, 0, -r * .2, r * .2, r * 1.2, [[0, sk[0]], [1, sk[1]]]);
    c.beginPath(); c.ellipse(0, 0, r * .9, r * 1.15, 0, 0, 7); c.fill();
    // nếp nhăn / mạch máu
    c.strokeStyle = kind === 'old' ? 'rgba(40,20,10,.5)' : 'rgba(40,60,60,.45)'; c.lineWidth = Math.max(1, r * .015);
    const rr = rng(kind.length * 7);
    for (let i = 0; i < (small ? 6 : 26); i++) { c.beginPath(); const a = rr() * 6.28, d = r * (.3 + rr() * .5); c.moveTo(Math.cos(a) * d, Math.sin(a) * d * 1.2); c.quadraticCurveTo(Math.cos(a + .2) * d * 1.1, Math.sin(a + .3) * d * 1.3, Math.cos(a + .4) * d * 1.15, Math.sin(a + .1) * d * 1.35); c.stroke(); }
    // hốc mắt
    const ey = -r * .18, ex = r * .36;
    c.fillStyle = '#000';
    c.beginPath(); c.ellipse(-ex, ey, r * .24, r * .3, .15, 0, 7); c.ellipse(ex, ey, r * .24, r * .3, -.15, 0, 7); c.fill();
    c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.ellipse(-ex, ey + r * .32, r * .2, r * .12, 0, 0, 7); c.ellipse(ex, ey + r * .32, r * .2, r * .12, 0, 0, 7); c.fill();
    // con ngươi
    const jit = Math.sin(t / 37) * r * .02;
    if (kind === 'vy') { c.fillStyle = '#000'; }
    else { c.fillStyle = kind === 'old' ? '#c21a10' : '#f1f1e8'; c.beginPath(); c.arc(-ex + jit, ey + r * .03, r * .045, 0, 7); c.arc(ex + jit, ey + r * .03, r * .045, 0, 7); c.fill(); }
    // dòng chảy dưới mắt
    c.fillStyle = kind === 'drown' || kind === 'girl' ? 'rgba(10,10,10,.85)' : 'rgba(80,0,0,.8)';
    c.fillRect(-ex - r * .03, ey + r * .2, r * .05, r * .6); c.fillRect(ex, ey + r * .25, r * .04, r * .45);
    // mũi
    c.fillStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.ellipse(-r * .06, r * .22, r * .04, r * .06, 0, 0, 7); c.ellipse(r * .06, r * .22, r * .04, r * .06, 0, 0, 7); c.fill();
    // miệng há
    const mh = r * (small ? .2 : .55);
    c.fillStyle = '#050000'; c.beginPath(); c.ellipse(0, r * .62, r * .32, mh, 0, 0, 7); c.fill();
    c.fillStyle = kind === 'old' ? '#4a0c08' : '#cfc6aa';
    if (!small) {
      for (let i = -4; i <= 4; i++) {
        c.beginPath(); c.moveTo(i * r * .065 - r * .03, r * .62 - mh * .82); c.lineTo(i * r * .065, r * .62 - mh * .5); c.lineTo(i * r * .065 + r * .03, r * .62 - mh * .82); c.fill();
        c.beginPath(); c.moveTo(i * r * .065 - r * .03, r * .62 + mh * .85); c.lineTo(i * r * .065, r * .62 + mh * .55); c.lineTo(i * r * .065 + r * .03, r * .62 + mh * .85); c.fill();
      }
    }
    // tóc trước rủ xuống
    if (kind === 'girl' || kind === 'drown' || kind === 'old') {
      c.strokeStyle = '#030303'; c.lineWidth = r * .035;
      for (let i = 0; i < 22; i++) { const sx = -r * .95 + i * r * .09; c.beginPath(); c.moveTo(sx, -r * 1.15); c.bezierCurveTo(sx + Math.sin(i) * r * .2, -r * .4, sx + Math.cos(i * 2) * r * .3, r * .2, sx + Math.sin(i * 3) * r * .2, r * (kind === 'old' ? .1 : .9 + (i % 3) * .2)); c.stroke(); }
    }
    if (kind === 'vy') { c.fillStyle = '#060504'; c.beginPath(); c.ellipse(0, -r * .85, r * .95, r * .45, 0, Math.PI, 0); c.fill(); }
    c.restore();
  }
  function jumpscare(c, kind, t, k) {
    rect(c, 0, 0, W, H, '#000');
    const s = 1 + k * .5, sx = (Math.random() - .5) * 30 * (1 - k * .5), sy = (Math.random() - .5) * 30;
    c.save(); c.translate(W / 2 + sx, H / 2 + 20 + sy); c.scale(s, s);
    face(c, 0, 0, 230, kind, t);
    c.restore();
    c.fillStyle = `rgba(120,0,0,${.2 + Math.random() * .25})`; c.fillRect(0, 0, W, H);
    if (Math.random() < .3) { c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, 0, W, H); }
  }

  // Lớp hạt nhiễu, viền tối, vết nứt kính
  let grain = null, vign = null, crack = null;
  function post(c, t, o) {
    if (!grain) {
      grain = document.createElement('canvas'); grain.width = 256; grain.height = 256;
      const g = grain.getContext('2d'), id = g.createImageData(256, 256);
      for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 18; }
      g.putImageData(id, 0, 0);
      vign = document.createElement('canvas'); vign.width = W; vign.height = H;
      const v = vign.getContext('2d'); v.fillStyle = rad(v, W / 2, H / 2, H * .35, W * .62, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.85)']]); v.fillRect(0, 0, W, H);
      crack = document.createElement('canvas'); crack.width = W; crack.height = H;
      const k = crack.getContext('2d'); k.strokeStyle = 'rgba(220,230,235,.35)'; k.lineWidth = 1.2; const r = rng(77);
      const cx = 640, cy = 210;
      for (let i = 0; i < 11; i++) { let x = cx, y = cy, a = r() * 6.28; k.beginPath(); k.moveTo(x, y); for (let j = 0; j < 8; j++) { a += (r() - .5) * .8; x += Math.cos(a) * (20 + r() * 40); y += Math.sin(a) * (20 + r() * 40); k.lineTo(x, y); } k.stroke(); }
      k.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; k.lineTo(cx + Math.cos(a) * (40 + r() * 20), cy + Math.sin(a) * (40 + r() * 20)); } k.closePath(); k.stroke();
    }
    c.drawImage(vign, 0, 0);
    if (o.crack) c.drawImage(crack, 0, 0);
    const ox = Math.random() * 256 | 0, oy = Math.random() * 256 | 0;
    c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = .9;
    for (let x = -ox; x < W; x += 256) for (let y = -oy; y < H; y += 256) c.drawImage(grain, x, y);
    c.restore();
    c.fillStyle = 'rgba(0,0,0,.06)'; for (let y = (t / 40 | 0) % 3; y < H; y += 3) c.fillRect(0, y, W, 1);
    c.fillStyle = 'rgba(40,0,10,.10)'; c.fillRect(0, 0, W, H);
  }
  return { P, rng, rect, grad, rad, planks, floor, ground, nightSky, fog, treeLine, bamboo, banyan, windowNight, door, person, ghostGirl, candle, altar, bed, jar, well, grave, houseFar, lantern, face, jumpscare, post };
})();
