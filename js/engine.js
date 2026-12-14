// Engine: vòng lặp, đèn pin, kính, hội thoại, túi đồ, lưu game.
const $ = s => document.querySelector(s);
const DEV = /[?&]dev=1/.test(location.search);
const MS_PER_MIN = DEV ? 120 : 15000;           // 1 giờ trong game = 15 phút thật
const SECRET_IDLE_MS = DEV ? 20000 : 3600000;   // treo 1 tiếng
const RITUAL_T = 510;                           // 04:30
const cv = $('#cv'), cx = cv.getContext('2d');
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
const buf = mk(W, H), bx = buf.getContext('2d');
const small = mk(W / 5, H / 5), sx = small.getContext('2d');
const dark = mk(W, H), dx = dark.getContext('2d');

let S = null, mode = 'title', busy = 0, paused = false, sel = null, hover = null;
let mouse = { x: W / 2, y: H / 2 }, scareFx = null, shake = 0, flash = 0, fadeA = 0, lastNow = 0;
let fx = { shadow: 0, glimpse: 0, candleOut: 0, micro: 0 }, nextAmb = 60000;
let saveTick = 0, glimpseKind = 'girl';

function newState() {
  return { v: 1, room: 'guest', t: 0, started: false, inv: ['phone'], f: {}, fr: { tung: 'ok', my: 'ok', khang: 'ok', vy: 'ok' }, shards: [], glasses: true, fired: {}, act: 0, patrol: null, ended: false, noCount: 0 };
}
const F = k => S && S.f[k];
const setF = (k, v = true) => { S.f[k] = v; };
const has = id => S.inv.includes(id);
function give(id, quiet) { if (!has(id)) { S.inv.push(id); invPage = Math.floor((S.inv.length - 1) / INV_PER_PAGE); AU.sfx.pick(); renderInv(); if (!quiet) toast('Nhận được: ' + ITEMS[id].n); } }
function drop(id) { S.inv = S.inv.filter(x => x !== id); if (sel === id) sel = null; renderInv(); }
const alive = k => S.fr[k] === 'ok' || S.fr[k] === 'saved';
const savedCount = () => Object.keys(S.fr).filter(alive).length;
const wait = ms => new Promise(r => setTimeout(r, ms));
async function run(fn) { busy++; try { await fn(); } catch (e) { console.error(e); } finally { busy--; } }

// ---------- giờ ----------
function hm(t) { const m = Math.floor(20 * 60 + t) % (24 * 60); return [Math.floor(m / 60), m % 60]; }
function clockStr(t = S.t) { const [h, m] = hm(t); return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); }

// ---------- lưu ----------
function save() { if (S && S.started && !S.ended && !busy) try { localStorage.setItem('tv_save', JSON.stringify(S)); } catch (e) { } }
function checkpoint() { try { localStorage.setItem('tv_ck', JSON.stringify(S)); } catch (e) { } }
function loadSave() { try { const s = JSON.parse(localStorage.getItem('tv_save') || 'null'); if (s && s.v === 1) return s; } catch (e) { } return null; }
function endings() { try { return JSON.parse(localStorage.getItem('tv_end') || '[]'); } catch (e) { return []; } }
function endLabel() { const g = endings(); return `${g.filter(x => x !== 'e14').length}/13${g.includes('e14') ? ' +1' : ''}`; }
function recordEnding(id) { const e = endings(); if (!e.includes(id)) { e.push(id); localStorage.setItem('tv_end', JSON.stringify(e)); } }

// ---------- giao diện ----------
function fit() {
  const w = Math.min(innerWidth, innerHeight * 16 / 9), h = w * 9 / 16;
  const wr = $('#wrap'); wr.style.width = w + 'px'; wr.style.height = h + 'px'; wr.style.fontSize = (w / 960 * 16) + 'px';
}
addEventListener('resize', fit);
let toastT = null;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600); }
async function banner(title, sub) {
  const b = $('#banner'); b.innerHTML = `<b>${title}</b><span>${sub || ''}</span>`; b.classList.add('on'); AU.sfx.sting();
  await wait(3200); b.classList.remove('on'); await wait(600);
}
async function fadeTo(a, ms = 400) { const el = $('#fade'); el.style.transition = `opacity ${ms}ms`; el.style.opacity = a; await wait(ms); }
// Phân trang thay cho thanh cuộn: chia các khối con của el thành nhiều trang vừa khung,
// hiện tab số + nút mũi tên bên dưới.
let curPager = null;
function pager(el, o = {}) {
  const kids = [...el.children];
  const ctr = document.createElement('div'); ctr.className = 'pg'; el.after(ctr);
  let pages = [];
  const build = () => {
    kids.forEach(k => k.style.display = '');
    const cs = getComputedStyle(el);
    const cap = (el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) * 0.96;
    pages = [];
    if (el.scrollHeight <= el.clientHeight + 2 || !kids.length) { pages.push(kids); return; }
    let cur = [], start = null;
    kids.forEach(k => {
      const r = k.getBoundingClientRect();
      if (start === null) start = r.top;
      if (r.bottom - start > cap && cur.length) { pages.push(cur); cur = []; start = r.top; }
      cur.push(k);
    });
    if (cur.length) pages.push(cur);
  };
  build();
  // phông chữ tải xong muộn thì chữ to ra: chia trang lại
  if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => { if (!el.isConnected) return; const keep = i; build(); i = -1; show(keep); });
  let i = 0;
  const show = n => {
    const ni = Math.max(0, Math.min(pages.length - 1, n));
    if (ni !== i && i >= 0) AU.sfx.click();
    i = ni;
    kids.forEach(k => k.style.display = 'none'); pages[i].forEach(k => k.style.display = '');
    ctr.style.display = pages.length > 1 ? '' : 'none';
    ctr.innerHTML = `<button class="pa" ${i === 0 ? 'disabled' : ''}>◀</button>` + pages.map((_, j) => `<button class="pt${j === i ? ' on' : ''}">${j + 1}</button>`).join('') + `<button class="pa" ${i === pages.length - 1 ? 'disabled' : ''}>▶</button>`;
    const bs = ctr.querySelectorAll('button');
    bs.forEach((b, j) => b.onclick = e => { e.stopPropagation(); show(j === 0 ? i - 1 : j === bs.length - 1 ? i + 1 : j - 1); });
    if (o.onShow) o.onShow(pages[i], i, i === pages.length - 1);
  };
  const api = { el, next: () => show(i + 1), prev: () => show(i - 1), get pages() { return pages.length; } };
  curPager = api; i = -1; show(0);
  return api;
}

const INV_PER_PAGE = 11;
let invPage = 0;
function renderInv() {
  const el = $('#inv'); el.innerHTML = '';
  if (!S) return;
  const pages = Math.max(1, Math.ceil(S.inv.length / INV_PER_PAGE));
  invPage = Math.min(invPage, pages - 1);
  const arrow = (txt, d, dis) => { const b = document.createElement('button'); b.className = 'slot arr'; b.textContent = txt; b.disabled = dis; b.onclick = e => { e.stopPropagation(); invPage += d; AU.sfx.click(); renderInv(); }; el.appendChild(b); };
  if (pages > 1) arrow('◀', -1, invPage === 0);
  S.inv.slice(invPage * INV_PER_PAGE, (invPage + 1) * INV_PER_PAGE).forEach(id => {
    const it = ITEMS[id]; const b = document.createElement('button'); b.className = 'slot' + (sel === id ? ' on' : '');
    b.innerHTML = `<canvas width="64" height="64"></canvas><span>${typeof it.n === 'function' ? it.n() : it.n}</span>`;
    const c = b.firstChild.getContext('2d'); try { drawIcon(c, id); } catch (e) { }
    b.onclick = e => { e.stopPropagation(); if (busy || paused) return; AU.sfx.click(); invClick(id); };
    b.onmouseenter = () => showTip(`${typeof it.n === 'function' ? it.n() : it.n}: ${typeof it.d === 'function' ? it.d() : it.d}`);
    b.onmouseleave = () => showTip('');
    el.appendChild(b);
  });
  if (pages > 1) { arrow('▶', 1, invPage === pages - 1); const t = document.createElement('span'); t.className = 'invpg'; t.textContent = `${invPage + 1}/${pages}`; el.appendChild(t); }
}
function invClick(id) {
  if (sel && sel !== id) { const a = sel; sel = null; renderInv(); run(() => combine(a, id)); return; }
  if (sel === id) { sel = null; renderInv(); run(() => examine(id)); return; }
  sel = id; renderInv();
  showTip(`Chọn vật để dùng ${ITEMS[id].n}. Bấm lại vào nó để xem. Chuột phải để bỏ chọn.`);
}
async function examine(id) {
  const it = ITEMS[id];
  if (it.read) return it.read();
  await say('Duy', typeof it.d === 'function' ? it.d() : it.d);
}
function showTip(s) { const el = $('#tip'); el.textContent = s; el.style.opacity = s ? 1 : 0; }
function updHud() {
  if (!S) return;
  $('#clock').textContent = S.started ? clockStr() : '';
  $('#act').textContent = S.started ? (ACTS[S.act] || '') : '';
  $('#bGlass').classList.toggle('off', !S.glasses);
  $('#bGlass').textContent = S.glasses ? 'ĐANG ĐEO KÍNH' : 'ĐÃ THÁO KÍNH';
  $('#roomName').textContent = S.started || S.room !== 'car' ? (ROOMS[S.room]?.name || '') : '';
}
function toggleGlasses() {
  if (!S || mode !== 'play' || paused) return;
  if (F('noGlassToggle')) { toast('Không phải lúc này.'); return; }
  S.glasses = !S.glasses; AU.sfx.click(); updHud();
  if (!S.glasses && !F('tipNoGlass')) { setF('tipNoGlass'); toast('Không có kính: mọi thứ nhòe đi… nhưng có những thứ chỉ hiện ra khi đó.'); }
}

// ---------- hội thoại ----------
const NAMECOL = { Duy: '#8fa7bd', Khang: '#c98a5a', Vy: '#c79ac9', 'Tùng': '#93bb84', My: '#d7c071', 'Bà Tư': '#c0483a', '???': '#9fb7b5', 'Ông Cả': '#a0956a', 'Người làng': '#8d8a7d', 'Radio': '#7f9aa3' };
let dlgResolve = null, typing = null, forceChoice = null;
function say(name, text, o = {}) {
  return new Promise(res => {
    const d = $('#dlg'); d.classList.add('on'); $('#wrap').classList.add('talk'); d.classList.toggle('narr', !name);
    $('#dName').textContent = name || ''; $('#dName').style.color = NAMECOL[name] || '#aaa';
    $('#dChoices').innerHTML = ''; $('#dHint').style.display = '';
    const p = $('#dText'); p.textContent = '';
    let i = 0; const full = text;
    clearInterval(typing);
    typing = setInterval(() => { i += 2; p.textContent = full.slice(0, i); if (i >= full.length) { clearInterval(typing); typing = null; } }, 22);
    dlgResolve = () => {
      if (typing) { clearInterval(typing); typing = null; p.textContent = full; return; }
      dlgResolve = null; d.classList.remove('on'); $('#wrap').classList.remove('talk'); res();
    };
    if (o.auto) setTimeout(() => { if (dlgResolve) { if (typing) dlgResolve(); dlgResolve && dlgResolve(); } }, o.auto);
  });
}
function choose(text, opts, o = {}) {
  return new Promise(res => {
    const d = $('#dlg'); d.classList.add('on'); $('#wrap').classList.add('talk'); d.classList.toggle('narr', !o.name);
    $('#dName').textContent = o.name || ''; $('#dName').style.color = NAMECOL[o.name] || '#aaa';
    $('#dText').textContent = text; $('#dHint').style.display = 'none';
    const ch = $('#dChoices'); ch.innerHTML = '';
    let timer = null, done = false;
    const fin = v => { if (done) return; done = true; clearInterval(timer); forceChoice = null; d.classList.remove('on'); $('#wrap').classList.remove('talk'); ch.innerHTML = ''; res(v); };
    opts.forEach((op, i) => { const b = document.createElement('button'); b.textContent = op; b.onclick = e => { e.stopPropagation(); AU.sfx.click(); fin(i); }; ch.appendChild(b); });
    forceChoice = fin;
    if (o.timeout) {
      const bar = document.createElement('i'); bar.className = 'tbar'; ch.appendChild(bar);
      const t0 = performance.now();
      timer = setInterval(() => { if (paused) return; const k = 1 - (performance.now() - t0) / o.timeout; bar.style.width = Math.max(0, k * 100) + '%'; if (k <= 0) fin(-1); }, 100);
    }
  });
}
function setDlgText(s) { $('#dText').textContent = s; }

// ---------- bảng: ghi chú, ổ khóa, nhập tên ----------
function modal(html, cls = '') { const m = $('#modal'); m.className = 'on ' + cls; m.querySelector('.box').innerHTML = html; return m.querySelector('.box'); }
function closeModal() { $('#modal').className = ''; }
function read(title, text) {
  return new Promise(res => {
    const blur = !S.glasses;
    const box = modal(`<h3>${title}</h3><div class="paper ${blur ? 'blur' : ''}">${text.split('\n').map(l => `<p>${l || '&nbsp;'}</p>`).join('')}</div>${blur ? '<p class="warn">Chữ nhòe hết. Phải đeo kính mới đọc được (phím G).</p>' : ''}<button class="btn">Đóng</button>`, 'note');
    pager(box.querySelector('.paper'));
    box.querySelector('.btn').onclick = () => { closeModal(); res(); };
  });
}
function lockUI({ title, hint, opts, n, init }) {
  // opts: mảng giá trị cho mỗi núm xoay
  return new Promise(res => {
    const vals = Array.from({ length: n }, (_, i) => init ? init[i] : 0);
    const box = modal(`<h3>${title}</h3><p class="hint">${hint || ''}</p><div class="dials ${S.glasses ? '' : 'blur'}"></div><div class="row"><button class="btn try">Mở</button><button class="btn no">Thôi</button></div>`, 'lock');
    const dl = box.querySelector('.dials');
    const draw = () => {
      dl.innerHTML = '';
      vals.forEach((v, i) => {
        const d = document.createElement('div'); d.className = 'dial';
        d.innerHTML = `<button>▲</button><b>${opts[v]}</b><button>▼</button>`;
        d.children[0].onclick = () => { vals[i] = (v + 1) % opts.length; AU.sfx.click(); draw(); };
        d.children[2].onclick = () => { vals[i] = (v - 1 + opts.length) % opts.length; AU.sfx.click(); draw(); };
        dl.appendChild(d);
      });
    };
    draw();
    box.querySelector('.try').onclick = () => { closeModal(); res(vals.map(v => opts[v])); };
    box.querySelector('.no').onclick = () => { closeModal(); res(null); };
  });
}
function askText(title, hint) {
  return new Promise(res => {
    const box = modal(`<h3>${title}</h3><p class="hint">${hint || ''}</p><input class="inp" maxlength="40" autocomplete="off" spellcheck="false"><div class="row"><button class="btn try">Gọi</button></div>`, 'name');
    const inp = box.querySelector('input'); setTimeout(() => inp.focus(), 50);
    const go = () => { closeModal(); res(inp.value); };
    box.querySelector('.try').onclick = go;
    inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') go(); };
  });
}
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();

// ---------- hù ----------
function scare(kind = 'girl', dur = 1100) {
  return new Promise(res => {
    AU.sfx.scare(); scareFx = { kind, start: performance.now(), dur }; shake = 26; $('#wrap').classList.add('scare');
    if (navigator.vibrate) navigator.vibrate(300);
    setTimeout(() => { scareFx = null; flash = .6; $('#wrap').classList.remove('scare'); res(); }, dur);
  });
}
function micro(kind = 'girl') { AU.sfx.sting(); scareFx = { kind, start: performance.now(), dur: 140, micro: true }; $('#wrap').classList.add('scare'); setTimeout(() => { scareFx = null; $('#wrap').classList.remove('scare'); }, 140); }

// ---------- chuyển phòng ----------
async function goto(room, o = {}) {
  if (!ROOMS[room]) return;
  if (!o.instant) { AU.sfx.step(0); AU.sfx.step(.35); await fadeTo(1, 260); }
  S.room = room; hover = null; showTip('');
  updHud(); save();
  if (!o.instant) await fadeTo(0, 300);
  const R = ROOMS[room];
  if (R.enter) await R.enter();
}

// ---------- vùng bấm ----------
function spotsOf(R) {
  const list = (R.spots || []).filter(s => (!s.show || s.show()) && (!s.glassesOnly || S.glasses) && (!s.noGlasses || !S.glasses));
  if (!S.glasses) SHARDS.forEach((sh, i) => { if (sh.room === S.room && !S.shards.includes(i)) list.push({ x: sh.x - 22, y: sh.y - 22, w: 44, h: 44, label: 'Một vệt sáng mờ', click: () => takeShard(i) }); });
  return list;
}
function hit(x, y) {
  if (!S || !ROOMS[S.room]) return null;
  const sp = spotsOf(ROOMS[S.room]);
  for (let i = sp.length - 1; i >= 0; i--) { const s = sp[i]; if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return s; }
  return null;
}
function labelOf(s) { const l = typeof s.label === 'function' ? s.label() : s.label; return s.exit ? '→ ' + (l || ROOMS[s.exit].name) : l; }
async function clickSpot(s) {
  if (sel) {
    const item = sel; sel = null; renderInv();
    if (s.use && s.use[item]) return s.use[item]();
    if (s.useAny) { const r = await s.useAny(item); if (r !== false) return; }
    return say('Duy', pick(['Không dùng được ở đây.', 'Chắc không phải thứ này.', 'Không được.']));
  }
  if (s.click) return s.click();
  if (s.exit) return goto(s.exit);
  if (s.desc) return say('Duy', typeof s.desc === 'function' ? s.desc() : s.desc);
}
const pick = a => a[Math.floor(Math.random() * a.length)];

// ---------- vòng lặp ----------
function light(x, y, r, a = 1) {
  const g = dx.createRadialGradient(x, y, r * .15, x, y, r);
  g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.55, `rgba(0,0,0,${a * .75})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  dx.fillStyle = g; dx.fillRect(x - r, y - r, r * 2, r * 2);
}
function lightRadius() { return has('lamp') && F('lampLit') ? 205 : 118; }
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(100, now - (lastNow || now)); lastNow = now;
  if (mode === 'title') { drawTitle(now); return; }
  if (mode !== 'play' || !S) return;
  if (!paused) tick(dt, now);
  render(now);
}
function tick(dt, now) {
  if (S.started && !S.ended && !F('ritual')) {
    S.t = Math.min(RITUAL_T, S.t + dt / MS_PER_MIN);
    // sự kiện
    if (!busy && !$('#modal').classList.contains('on')) {
      for (const e of EVENTS) if (!S.fired[e.id] && S.t >= e.t && (!e.cond || e.cond())) { S.fired[e.id] = true; run(e.fn); break; }
    }
    // tuần tra
    if (S.patrol && !busy) {
      S.patrol.left -= dt;
      const p = $('#patrol'); p.classList.add('on'); p.querySelector('i').style.width = Math.max(0, S.patrol.left / S.patrol.total * 100) + '%';
      if (S.patrol.left <= 0) { const pt = S.patrol; S.patrol = null; p.classList.remove('on'); run(() => patrolCheck(pt)); }
    }
    // tiếng động ngẫu nhiên
    nextAmb -= dt;
    if (nextAmb <= 0 && !busy) { nextAmb = 35000 + Math.random() * 70000; ambient(); }
    saveTick += dt; if (saveTick > 15000) { saveTick = 0; save(); }
  }
  if (shake > 0) shake *= .9;
  if (flash > 0) flash -= dt / 600;
  updHud();
}
function ambient() {
  const R = ROOMS[S.room], out = R.out;
  const r = Math.random();
  if (!S.glasses && r < .3) { fx.glimpse = performance.now(); return; }
  if (r < .45) AU.sfx.whisper();
  else if (r < .55) AU.sfx.knock(2 + (Math.random() * 3 | 0));
  else if (r < .65) { fx.shadow = performance.now(); AU.sfx.step(0); AU.sfx.step(.4); }
  else if (r < .73) AU.sfx.child();
  else if (r < .8 && !out) { fx.candleOut = performance.now(); AU.sfx.whisper(); }
  else if (r < .86 && S.t > 120) { micro(pick(['girl', 'old', 'villager'])); }
  else if (r < .93) AU.sfx.clog(4);
  else AU.sfx.drip();
}
function render(now) {
  const R = ROOMS[S.room]; if (!R) return;
  bx.save(); bx.clearRect(0, 0, W, H); R.draw(bx, now);
  // bóng người lướt qua
  if (fx.shadow) { const k = (now - fx.shadow) / 2200; if (k > 1) fx.shadow = 0; else { bx.globalAlpha = .85; A.person(bx, -80 + k * (W + 160), R.floorY || 470, 1.25, { col: '#000' }); bx.globalAlpha = 1; } }
  bx.restore();
  cx.save();
  if (shake > .5) cx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
  if (S.glasses) cx.drawImage(buf, 0, 0);
  else { sx.clearRect(0, 0, small.width, small.height); sx.drawImage(buf, 0, 0, small.width, small.height); cx.imageSmoothingEnabled = true; cx.drawImage(small, 0, 0, W, H); }
  // lớp chỉ thấy khi không kính
  if (!S.glasses) {
    SHARDS.forEach((sh, i) => {
      if (sh.room !== S.room || S.shards.includes(i)) return;
      const p = .6 + .4 * Math.sin(now / 400 + i);
      cx.fillStyle = A.rad(cx, sh.x, sh.y, 1, 40, [[0, `rgba(200,230,240,${.8 * p})`], [.3, `rgba(120,170,200,${.35 * p})`], [1, 'rgba(0,0,0,0)']]);
      cx.fillRect(sh.x - 40, sh.y - 40, 80, 80);
    });
    if (R.ghost) R.ghost(cx, now);
    if (fx.glimpse) { const k = (now - fx.glimpse) / 3500; if (k > 1) fx.glimpse = 0; else A.ghostGirl(cx, R.glimpseX || 820, R.floorY || 470, 1.1, now, Math.sin(k * Math.PI) * .55); }
  }
  // bóng tối + đèn pin
  dx.globalCompositeOperation = 'source-over'; dx.clearRect(0, 0, W, H);
  let amb = typeof R.amb === 'function' ? R.amb() : (R.amb ?? .1);
  if (fx.candleOut) { if (now - fx.candleOut > 2500) fx.candleOut = 0; else amb *= .3; }
  dx.fillStyle = `rgba(1,0,3,${1 - amb})`; dx.fillRect(0, 0, W, H);
  dx.globalCompositeOperation = 'destination-out';
  const fl = .94 + Math.random() * .06 + (Math.random() < .01 ? -.4 : 0);
  let rad = (R.radius ? R.radius() : lightRadius()) * fl;
  if (fx.candleOut) rad *= .7;
  light(mouse.x, mouse.y, rad);
  (typeof R.lights === 'function' ? R.lights(now) : R.lights || []).forEach(l => light(l.x, l.y, l.r * (0.9 + Math.random() * .1), l.a ?? .8));
  cx.drawImage(dark, 0, 0);
  // ánh đèn hơi ấm
  cx.globalCompositeOperation = 'overlay';
  cx.fillStyle = A.rad(cx, mouse.x, mouse.y, 0, rad, [[0, 'rgba(255,200,140,.12)'], [1, 'rgba(0,0,0,0)']]); cx.fillRect(0, 0, W, H);
  cx.globalCompositeOperation = 'source-over';
  A.post(cx, now, { crack: F('crack') && S.glasses });
  if (scareFx) { const k = (now - scareFx.start) / scareFx.dur; if (scareFx.micro) { cx.globalAlpha = .75; A.jumpscare(cx, scareFx.kind, now, .2); cx.globalAlpha = 1; } else A.jumpscare(cx, scareFx.kind, now, Math.min(1, k)); }
  if (flash > 0) { cx.fillStyle = `rgba(255,255,255,${Math.min(1, flash)})`; cx.fillRect(0, 0, W, H); }
  cx.restore();
}

// ---------- màn hình tiêu đề ----------
function drawTitle(t) {
  A.nightSky(cx, H, t, true, 700, 120);
  A.treeLine(cx, 380, '#030405', 3, 200);
  for (let i = 0; i < 6; i++) A.houseFar(cx, 140 + i * 130, 400 + (i % 2) * 14, .8, i % 3 === 1, t);
  A.banyan(cx, 120, 470, 1.1, '#010202');
  A.rect(cx, 440, 0, 0, 0, '#000');
  cx.fillStyle = '#020203'; cx.fillRect(0, 440, W, 100);
  A.fog(cx, t, 420, .14, 7);
  A.well(cx, 760, 500, .55, t);
  if (Math.sin(t / 2300) > .97) A.ghostGirl(cx, 860, 470, .7, t, .35);
  A.post(cx, t, {});
}

// ---------- nhập liệu ----------
function toScene(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
cv.addEventListener('pointermove', e => {
  const p = toScene(e); mouse.x = p.x; mouse.y = p.y;
  if (mode !== 'play' || busy || paused) { cv.style.cursor = 'default'; return; }
  hover = hit(p.x, p.y);
  cv.style.cursor = hover ? 'pointer' : 'default';
  if (hover) showTip((sel ? `Dùng ${ITEMS[sel].n} → ` : '') + labelOf(hover)); else if (!sel) showTip('');
});
cv.addEventListener('pointerdown', e => {
  AU.init();
  const p = toScene(e); mouse.x = p.x; mouse.y = p.y;
  if (e.button === 2) return;
  if (dlgResolve) { dlgResolve(); return; }
  if (mode !== 'play' || busy || paused) return;
  const s = hit(p.x, p.y);
  if (s) run(() => clickSpot(s));
  else if (sel) { sel = null; renderInv(); showTip(''); }
});
cv.addEventListener('contextmenu', e => { e.preventDefault(); sel = null; renderInv(); showTip(''); });
$('#dlg').addEventListener('pointerdown', e => { if (dlgResolve && e.target.tagName !== 'BUTTON') dlgResolve(); });
addEventListener('keydown', e => {
  AU.init();
  if ((e.key === ' ' || e.key === 'Enter') && dlgResolve) { e.preventDefault(); dlgResolve(); return; }
  if (e.key === 'g' || e.key === 'G') toggleGlasses();
  if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && curPager && curPager.el.isConnected && curPager.el.offsetParent) { e.preventDefault(); e.key === 'ArrowLeft' ? curPager.prev() : curPager.next(); return; }
  if (e.key === 'Escape') { if ($('#modal').classList.contains('on') && paused) closeMenu(); else if (mode === 'play' && !$('#modal').classList.contains('on')) openMenu(); }
  if (DEV && e.key === ']' && S) { S.t += 30; toast('DEV +30 phút → ' + clockStr()); }
});
$('#bGlass').onclick = e => { e.stopPropagation(); AU.init(); toggleGlasses(); };
$('#bMenu').onclick = e => { e.stopPropagation(); AU.init(); openMenu(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
addEventListener('beforeunload', save);

// ---------- menu ----------
function openMenu() {
  if (mode !== 'play' || paused) return;
  paused = true;
  const box = modal(`<h3>Tạm dừng</h3><p class="hint">${S.started ? clockStr() + ' · ' + (ACTS[S.act] || '') : ''}</p>
    <div class="col"><button class="btn" data-a="go">Tiếp tục</button><button class="btn" data-a="help">Hướng dẫn</button><button class="btn" data-a="end">Kết cục (${endLabel()})</button>
    <label>Nhạc nền <input type="range" min="0" max="1" step=".05" value="${AU.vol.m}" data-v="m"></label>
    <label>Hiệu ứng <input type="range" min="0" max="1" step=".05" value="${AU.vol.s}" data-v="s"></label>
    <button class="btn" data-a="quit">Lưu và về màn hình chính</button></div>`, 'menu');
  box.querySelectorAll('input').forEach(i => i.oninput = () => AU.setVol(i.dataset.v, +i.value));
  box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    if (a === 'go') closeMenu();
    if (a === 'help') showHelp(true);
    if (a === 'end') showEndings(true);
    if (a === 'quit') { save(); closeMenu(); toTitle(); }
  });
}
function closeMenu() { closeModal(); paused = false; }
function showHelp(fromMenu) {
  const box = modal(`<h3>Hướng dẫn</h3><div class="paper help">
  <p><b>Chuột</b>: soi đèn pin, bấm vào đồ vật để xem, nhặt, đi qua cửa.</p>
  <p><b>Túi đồ</b>: bấm một món để chọn, rồi bấm vào chỗ muốn dùng. Chọn một món rồi bấm món khác để ghép. Bấm lại món đang chọn để xem kỹ. Chuột phải để bỏ chọn.</p>
  <p><b>G</b> hoặc nút góc phải: đeo / tháo kính. Duy vừa bị cận. Không kính thì mọi thứ nhòe và không đọc được chữ. Nhưng có những thứ chỉ hiện ra khi không đeo kính.</p>
  <p><b>Esc</b>: tạm dừng. Game tự lưu.</p>
  <p>Đêm kéo dài từ 20:00 đến 04:30. Mỗi giờ trong game là 15 phút ngoài đời. Đồng hồ không chờ ai: bạn bè gặp chuyện vào những giờ nhất định, và nếu bạn đến muộn thì không cứu được nữa.</p>
  <p>Khi nghe tiếng guốc gỗ và thanh đỏ hiện lên, hãy về <b>Buồng khách</b> trước khi nó cạn.</p>
  <p>Có 13 kết cục. Một trong số đó không nằm trong ngôi làng.</p></div><button class="btn">Đóng</button>`, 'note');
  pager(box.querySelector('.paper'));
  box.querySelector('.btn').onclick = () => fromMenu ? (closeModal(), paused = false, openMenu()) : closeModal();
}
function showEndings(fromMenu) {
  const got = endings();
  const list = ENDINGS.filter(e => !e.bonus || got.includes(e.id)).map(e => got.includes(e.id) ? `<li class="got${e.bonus ? ' fun' : ''}"><b>${e.bonus ? '★' : e.no + '.'} ${e.title}</b><span>${e.hint}</span></li>` : `<li><b>${e.no}. ???</b><span>${e.secret ? 'Bí mật.' : e.hint}</span></li>`).join('');
  const box = modal(`<h3>Kết cục ${endLabel()}</h3><ul class="ends">${list}</ul><button class="btn">Đóng</button>`, 'note');
  pager(box.querySelector('.ends'));
  box.querySelector('.btn').onclick = () => fromMenu ? (closeModal(), paused = false, openMenu()) : closeModal();
}

// ---------- tiêu đề / bắt đầu ----------
function toTitle() {
  mode = 'title'; S = null; paused = false; busy = 0; sel = null;
  clearInterval(typing); dlgResolve = null; if (forceChoice) { const f = forceChoice; forceChoice = null; } $('#dlg').classList.remove('on'); $('#wrap').classList.remove('talk'); closeModal();
  AU.stopDrone(); AU.setHeart(false);
  $('#title').classList.add('on'); $('#ending').classList.remove('on'); $('#game').classList.remove('on'); $('#patrol').classList.remove('on');
  const sv = loadSave();
  $('#tCont').style.display = sv ? '' : 'none';
  if (sv) $('#tCont').textContent = `Tiếp tục (${clockStr(sv.t)})`;
  $('#tEnd').textContent = `Kết cục ${endLabel()}`;
  fadeTo(0, 10);
}
function startGame(state) {
  AU.init();
  S = state; mode = 'play'; paused = false; busy = 0; sel = null;
  $('#title').classList.remove('on'); $('#game').classList.add('on');
  renderInv(); updHud();
  if (S.started) { AU.startDrone(S.f.ritual ? 'ritual' : 'night'); if (S.patrol) $('#patrol').classList.add('on'); fadeTo(0, 600); }
  else run(prologue);
}
$('#tNew').onclick = () => {
  AU.init();
  if (loadSave()) { if (!confirm('Bắt đầu lại sẽ xóa tiến trình đang lưu. Tiếp tục?')) return; }
  localStorage.removeItem('tv_save'); localStorage.removeItem('tv_ck');
  startGame(newState());
};
$('#tCont').onclick = () => { const s = loadSave(); if (s) startGame(s); };
$('#tEnd').onclick = () => showEndings(false);
$('#tHelp').onclick = () => showHelp(false);

async function gameOver(reason) {
  AU.setHeart(false);
  S.patrol = null; $('#patrol').classList.remove('on');
  await fadeTo(1, 800);
  const box = modal(`<h3 class="dead">BẠN ĐÃ CHẾT</h3><p class="hint">${reason}</p><div class="col"><button class="btn" data-a="ck">Thử lại từ lần lưu gần nhất</button><button class="btn" data-a="t">Về màn hình chính</button></div>`, 'menu dead');
  return new Promise(res => {
    box.querySelector('[data-a=ck]').onclick = () => { closeModal(); const ck = JSON.parse(localStorage.getItem('tv_ck') || 'null'); if (ck) { S = ck; renderInv(); updHud(); save(); fadeTo(0, 600); } else toTitle(); res(); };
    box.querySelector('[data-a=t]').onclick = () => { closeModal(); localStorage.setItem('tv_save', localStorage.getItem('tv_ck') || ''); toTitle(); res(); };
  });
}

async function showEnding(id) {
  const e = ENDINGS.find(x => x.id === id);
  S.ended = true; recordEnding(id);
  localStorage.removeItem('tv_save'); localStorage.removeItem('tv_ck');
  AU.setHeart(false);
  await fadeTo(1, 1500);
  AU.stopDrone(3);
  mode = 'ending';
  const el = $('#ending');
  const tx = typeof e.text === 'function' ? e.text() : e.text;
  el.classList.toggle('fun', !!e.bonus);
  if (e.bonus) { AU.sfx.cash(); setTimeout(() => AU.sfx.jingle(), 1200); }
  el.innerHTML = (e.bonus ? Array.from({ length: 70 }, (_, i) => `<i class="cf" style="left:${Math.random() * 100}%;animation-delay:${Math.random() * 6}s;animation-duration:${3 + Math.random() * 4}s;background:${['#0f8a5f', '#f59e0b', '#e5484d', '#3b82f6', '#a855f7'][i % 5]}"></i>`).join('') : '') + `<div class="eb"><small>${e.bonus ? 'Kết cục siêu ẩn · ★' : `Kết cục ${e.no} / 13`}</small><h2>${e.title}</h2><div class="ebody">${tx.map(p => `<p>${p}</p>`).join('')}</div><button class="btn">Về màn hình chính</button></div>`;
  el.classList.add('on'); $('#game').classList.remove('on');
  const b = el.querySelector('.btn'); b.style.visibility = 'hidden';
  pager(el.querySelector('.ebody'), { onShow: (ps, i, last) => {
    ps.forEach((p, j) => { p.style.animation = 'none'; void p.offsetHeight; p.style.animation = ''; p.style.animationDelay = (0.6 + j * 1.8) + 's'; });
    if (last && b.style.visibility === 'hidden') { b.style.visibility = ''; b.style.animationDelay = (1.2 + ps.length * 1.8) + 's'; }
  } });
  b.onclick = () => { el.classList.remove('on', 'fun'); toTitle(); };
  await fadeTo(0, 10);
}

fit();
requestAnimationFrame(frame);
