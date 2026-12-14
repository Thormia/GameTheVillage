// Các khu vực trong làng Vọng.
const FRIEND_LOOK = {
  khang: { col: '#241a14', skin: '#5e4b3c', hair: '#0a0706' },
  vy: { col: '#2b1d2a', skin: '#6a5649', hair: '#070505', long: true },
  tung: { col: '#1c2618', skin: '#5f4c3d', hair: '#0b0907' },
  my: { col: '#2e2919', skin: '#655243', hair: '#080606', long: true },
};
const FN = { khang: 'Khang', vy: 'Vy', tung: 'Tùng', my: 'My' };
function baTu(c, x, y, s, t) {
  A.person(c, x, y, s, { col: '#100c0a', skin: '#4d3f33', hair: '#171513' });
  c.fillStyle = '#171513'; c.beginPath(); c.arc(x, y - 172 * s, 9 * s, 0, 7); c.fill();
  A.lantern(c, x + 34 * s, y - 70 * s, t);
}
function arrow(c, x, y, dir, t) {
  const a = .25 + .15 * Math.sin(t / 500);
  c.save(); c.translate(x, y); c.rotate({ left: Math.PI, right: 0, up: -Math.PI / 2, down: Math.PI / 2 }[dir]);
  c.fillStyle = `rgba(190,170,140,${a})`; c.beginPath(); c.moveTo(14, 0); c.lineTo(-8, -12); c.lineTo(-8, 12); c.fill(); c.restore();
}

const GRAVES_X = [140, 300, 460, 620, 770];
const GRAVES = [
  { text: 'Đinh Văn Hòa\n1921-1964', label: 'Mộ Đinh Văn Hòa' },
  { text: 'Nguyễn Văn Cả\n1910-1964', label: 'Mộ Nguyễn Văn Cả' },
  { text: 'Lò Thị Mây\n1930-1961', label: 'Mộ Lò Thị Mây' },
  { text: '', label: 'Ngôi mộ nhỏ không tên', small: true, flower: true },
  { text: 'Hà Văn Sinh\n1940-1964', label: 'Mộ Hà Văn Sinh' },
].map((g, i) => Object.assign(g, { x: GRAVES_X[i] }));

const ROOMS = {
  // ---------------- Prologue ----------------
  car: {
    name: 'Trong xe', amb: .32, radius: () => 240, spots: [],
    draw(c, t) {
      A.rect(c, 0, 0, W, H, '#050506');
      c.save(); c.beginPath(); c.moveTo(110, 50); c.lineTo(850, 50); c.lineTo(910, 330); c.lineTo(50, 330); c.closePath(); c.clip();
      A.nightSky(c, 330, t, true, 690, 100);
      A.treeLine(c, 250, '#030405', 31, 110);
      for (let i = 0; i < 7; i++) { const f = .5 + .4 * Math.sin(t / 300 + i * 2); c.fillStyle = `rgba(255,150,60,${f * .7})`; c.fillRect(380 + i * 26 + (i % 3) * 8, 262 + (i % 2) * 6, 3, 3); }
      if (!F('engineDead')) { c.fillStyle = A.grad(c, 0, 330, 0, 200, [[0, 'rgba(210,200,160,.35)'], [1, 'rgba(0,0,0,0)']]); c.beginPath(); c.moveTo(300, 330); c.lineTo(440, 220); c.lineTo(520, 220); c.lineTo(660, 330); c.fill(); }
      A.fog(c, t, 240, .25, 8);
      c.restore();
      // giọt nước
      const r = A.rng(5); c.fillStyle = 'rgba(160,170,180,.18)'; for (let i = 0; i < 70; i++) { c.beginPath(); c.arc(80 + r() * 800, 60 + ((r() * 270 + t / (30 + r() * 40)) % 270), 1 + r() * 2, 0, 7); c.fill(); }
      if (F('carHand')) { c.fillStyle = 'rgba(200,210,215,.25)'; c.beginPath(); c.ellipse(600, 200, 18, 22, 0, 0, 7); c.fill(); for (let i = 0; i < 5; i++) { c.fillRect(586 + i * 7, 170 - (i === 2 ? 8 : 0), 5, 22); } }
      // khung xe, taplô
      c.fillStyle = '#0a0909'; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, 60); c.lineTo(850, 50); c.lineTo(110, 50); c.lineTo(0, 60); c.fill();
      c.beginPath(); c.moveTo(0, 60); c.lineTo(110, 50); c.lineTo(50, 330); c.lineTo(0, 340); c.fill();
      c.beginPath(); c.moveTo(W, 60); c.lineTo(850, 50); c.lineTo(910, 330); c.lineTo(W, 340); c.fill();
      c.fillStyle = A.grad(c, 0, 320, 0, H, [[0, '#121010'], [1, '#050404']]); c.beginPath(); c.moveTo(0, 340); c.quadraticCurveTo(480, 300, W, 340); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      c.fillStyle = F('engineDead') ? 'rgba(160,20,20,.6)' : 'rgba(90,160,170,.5)'; c.fillRect(250, 360, 60, 6); c.fillRect(250, 372, 40, 4);
      // vô lăng + Khang
      A.person(c, 260, 560, 1.6, { col: '#070606', skin: '#1a1512', hair: '#050404', sit: true });
      c.strokeStyle = '#0d0c0b'; c.lineWidth = 18; c.beginPath(); c.ellipse(270, 430, 110, 50, 0, 0, 7); c.stroke();
      // gương chiếu hậu
      A.rect(c, 430, 52, 110, 34, '#0b0b0b'); A.rect(c, 436, 56, 98, 26, '#141618');
      if (F('carMirror')) { c.fillStyle = 'rgba(200,200,190,.5)'; c.beginPath(); c.arc(485, 70, 6, 0, 7); c.fill(); }
    },
  },

  // ---------------- Nhà bà Tư ----------------
  guest: {
    name: 'Buồng khách', amb: .07, floorY: 445, glimpseX: 120,
    lights: () => [{ x: 710, y: 185, r: 150, a: .35 }],
    draw(c, t) {
      A.planks(c, 0, 0, W, 445, '#251810', 12);
      A.rect(c, 0, 0, W, 40, '#120b07'); A.rect(c, 0, 36, W, 8, '#0b0604');
      A.floor(c, 445, '#18100b', 4);
      A.windowNight(c, 620, 110, 180, 150, t, { face: F('winFace') ? 1 : 0 });
      // gương
      A.rect(c, 72, 122, 96, 146, '#2d1b0e'); c.fillStyle = A.grad(c, 80, 130, 160, 260, [[0, '#3c4142'], [1, '#141718']]); c.fillRect(80, 130, 80, 130);
      c.fillStyle = 'rgba(255,255,255,.05)'; c.beginPath(); c.moveTo(86, 136); c.lineTo(120, 136); c.lineTo(86, 200); c.fill();
      // nắp gác
      A.rect(c, 300, 0, 140, 36, '#0a0604'); c.strokeStyle = '#2a1a0e'; c.lineWidth = 3; c.strokeRect(304, 2, 132, 32);
      if (F('ladderPlaced')) { c.strokeStyle = '#3a2c1a'; c.lineWidth = 8; c.beginPath(); c.moveTo(320, 36); c.lineTo(300, 450); c.moveTo(420, 36); c.lineTo(440, 450); c.stroke(); c.lineWidth = 6; for (let i = 1; i < 9; i++) { const k = i / 9; c.beginPath(); c.moveTo(320 - 20 * k, 36 + 414 * k); c.lineTo(420 + 20 * k, 36 + 414 * k); c.stroke(); } }
      A.bed(c, 150, 380, 300); A.bed(c, 520, 395, 320);
      A.door(c, 850, 170, 90, 275, { seed: 3 });
      // bạn bè
      const pos = { khang: [210, 380, 'sit'], tung: [370, 372, 'lie'], vy: [600, 395, 'sit'], my: [740, 395, 'sit'] };
      for (const k in pos) {
        const [x, y, how] = pos[k], st = S.fr[k];
        if (st === 'ok' || st === 'saved') A.person(c, x, y, 1, Object.assign({}, FRIEND_LOOK[k], how === 'lie' ? { lie: true, blanket: '#1f2a1c' } : { sit: true }));
        else { c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, y - 4, 40, 8, 0, 0, 7); c.fill(); }
      }
      arrow(c, 895, 470, 'right', t);
    },
    ghost(c, t) { if (S.act >= 1 && Math.sin(t / 5000) > .6) A.ghostGirl(c, 120, 445, 1, t, .25); },
    spots: [
      { x: 850, y: 170, w: 90, h: 275, exit: 'main', label: 'Nhà trên' },
      { x: 620, y: 110, w: 180, h: 150, label: 'Cửa sổ', click: () => say('Duy', S.t < 240 ? 'Ngoài kia là bụi tre đen kịt. Trăng rằm mà đỏ quạch như ai bôi son.' : 'Trên mặt kính còn in dấu một bàn tay nhỏ. Ở phía ngoài.') },
      { x: 72, y: 122, w: 96, h: 146, label: 'Gương đồng', click: async () => {
        if (!S.glasses && !F('mirrorScare')) { setF('mirrorScare'); await wait(400); await scare('girl'); await say('Duy', 'Có ai đứng sau lưng mình… Không. Không có ai cả.'); return; }
        await say('Duy', S.glasses ? 'Gương đồng mờ. Mặt mình trong đó xanh xao như người chết đuối.' : 'Một khối nhòe nhòe. Là mình… chắc vậy.');
      } },
      { x: 300, y: 0, w: 140, h: 40, label: 'Nắp gác xép', click: async () => { if (F('ladderPlaced')) return goto('attic'); await say('Duy', 'Trên trần có nắp gác xép. Cao quá, phải có gì để trèo lên.'); },
        use: { ladder: async () => { drop('ladder'); setF('ladderPlaced'); AU.sfx.thud(); await say('Duy', 'Dựng thang lên. Chắc chịu được sức mình.'); } } },
      { x: 160, y: 270, w: 90, h: 115, label: 'Khang', show: () => alive('khang'), click: () => talk('khang') },
      { x: 280, y: 330, w: 150, h: 50, label: 'Tùng', show: () => alive('tung'), click: () => talk('tung') },
      { x: 560, y: 285, w: 80, h: 115, label: 'Vy', show: () => alive('vy'), click: () => talk('vy') },
      { x: 700, y: 285, w: 80, h: 115, label: 'My', show: () => alive('my'), click: () => talk('my') },
      { x: 150, y: 380, w: 300, h: 70, label: 'Phản gỗ', desc: () => S.act === 0 ? 'Chiếu cói còn mới. Như thể vừa trải chờ sẵn năm người.' : 'Dưới gầm phản lạnh toát, như có hơi nước bốc lên.' },
    ],
  },
  main: {
    name: 'Nhà trên', amb: .06, floorY: 450, glimpseX: 640,
    lights: () => [{ x: 345, y: 220, r: 130, a: .65 }, { x: 615, y: 220, r: 130, a: .65 }],
    draw(c, t) {
      A.planks(c, 0, 0, W, 450, '#28190f', 22);
      A.rect(c, 0, 0, W, 34, '#110a06');
      A.floor(c, 450, '#1a110b', 8);
      A.altar(c, 330, 250, t, { scratched: true });
      // câu đối đỏ
      A.rect(c, 290, 60, 26, 180, '#4d0f0b'); A.rect(c, 644, 60, 26, 180, '#4d0f0b');
      c.fillStyle = 'rgba(190,150,70,.45)'; for (let i = 0; i < 6; i++) { c.fillRect(297, 74 + i * 27, 12, 14); c.fillRect(651, 74 + i * 27, 12, 14); }
      A.door(c, 20, 170, 80, 280, { seed: 5 });
      A.door(c, 700, 170, 90, 280, { seed: 9, lock: !F('btOpen'), talisman: true });
      A.door(c, 840, 180, 90, 270, { seed: 11, open: true });
      // bàn + đèn
      A.rect(c, 90, 380, 170, 14, '#2c1b10'); A.rect(c, 100, 394, 12, 56, '#1a100a'); A.rect(c, 238, 394, 12, 56, '#1a100a');
      if (!has('lamp') && !F('lampTaken')) { A.rect(c, 140, 350, 26, 30, '#3b3424'); c.fillStyle = 'rgba(200,210,200,.25)'; c.beginPath(); c.ellipse(153, 340, 12, 18, 0, 0, 7); c.fill(); }
      if (F('dinner')) {
        c.fillStyle = '#1d1712'; c.beginPath(); c.ellipse(480, 470, 200, 30, 0, 0, 7); c.fill();
        c.fillStyle = '#c9c2b0'; c.beginPath(); c.ellipse(480, 462, 26, 10, 0, 0, 7); c.fill();
        for (let i = 0; i < 3; i++) { c.strokeStyle = '#4a2a14'; c.beginPath(); c.moveTo(472 + i * 8, 458); c.lineTo(472 + i * 8, 432); c.stroke(); c.fillStyle = 'rgba(255,120,40,.8)'; c.fillRect(471 + i * 8, 431, 2, 2); }
        A.person(c, 300, 500, 1.05, Object.assign({ sit: true }, FRIEND_LOOK.khang)); A.person(c, 380, 520, 1.05, Object.assign({ sit: true }, FRIEND_LOOK.tung));
        A.person(c, 590, 520, 1.05, Object.assign({ sit: true }, FRIEND_LOOK.vy)); A.person(c, 670, 500, 1.05, Object.assign({ sit: true }, FRIEND_LOOK.my));
        A.person(c, 480, 430, 1, { sit: true, col: '#0e0a08', skin: '#4d3f33', hair: '#171513' });
      }
      arrow(c, 60, 470, 'left', t); arrow(c, 480, 518, 'down', t); arrow(c, 885, 470, 'right', t);
    },
    spots: [
      { x: 20, y: 170, w: 80, h: 280, exit: 'guest', label: 'Buồng khách' },
      { x: 840, y: 180, w: 90, h: 270, exit: 'kitchen', label: 'Bếp' },
      { x: 380, y: 500, w: 200, h: 40, exit: 'yard', label: 'Ra sân' },
      { x: 700, y: 170, w: 90, h: 280, label: () => F('btOpen') ? 'Buồng bà Tư' : 'Cửa buồng bà Tư', click: btDoor },
      { x: 420, y: 176, w: 130, h: 74, label: 'Bài vị', click: () => read('Bài vị trên bàn thờ', 'Ba tấm bài vị viết chữ Nôm. Bạn không đọc được.\nKẹp dưới chân bài vị giữa có mảnh giấy dó:\n\n"Giỗ chung cả làng — đêm Rằm tháng Bảy.\nNgày con đi."') },
      { x: 350, y: 160, w: 50, h: 66, label: 'Ảnh thờ', click: () => say('Duy', S.glasses ? 'Ảnh một người đàn ông. Mặt bị cào nát bằng móng tay. Vết cào còn mới.' : 'Một tấm ảnh tối. Hình như… người trong ảnh vừa nghiêng đầu?') },
      { x: 550, y: 196, w: 60, h: 54, label: 'Bát hương', click: async () => { if (has('incense')) return say('Duy', 'Tro nhang nguội ngắt. Nhưng ai đó vừa cắm ba nén nhang ngược đầu.'); give('incense'); await say('Duy', 'Lấy tạm bó nhang trên bàn thờ. Xin lỗi các cụ.'); } },
      { x: 130, y: 330, w: 50, h: 52, label: 'Đèn dầu', show: () => !has('lamp') && !F('lampTaken'), click: async () => { setF('lampTaken'); give('lamp'); await say('Duy', 'Đèn dầu còn đầy. Cần lửa để thắp.'); } },
      { x: 90, y: 380, w: 170, h: 70, label: 'Bàn gỗ', desc: 'Mặt bàn ướt. Nước nhỏ giọt từ đâu đó trên trần, dù trời không mưa.' },
    ],
  },
  kitchen: {
    name: 'Bếp', amb: .05, floorY: 455, glimpseX: 680,
    lights: (t) => [{ x: 150, y: 400, r: 120, a: .55 }],
    draw(c, t) {
      A.planks(c, 0, 0, W, 455, '#20150d', 33);
      c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(80, 0, 160, 340);
      A.ground(c, 455, '#140f0a', 6);
      // bếp củi
      A.rect(c, 70, 380, 170, 70, '#1c1714'); c.fillStyle = '#0a0606'; c.fillRect(95, 395, 120, 40);
      const e = .6 + .3 * Math.sin(t / 150);
      c.fillStyle = A.rad(c, 155, 420, 2, 70, [[0, `rgba(255,80,20,${e})`], [1, 'rgba(0,0,0,0)']]); c.fillRect(85, 350, 140, 100);
      c.fillStyle = '#2b2b29'; c.beginPath(); c.ellipse(155, 380, 60, 14, 0, 0, 7); c.fill();
      // kệ
      A.rect(c, 370, 160, 260, 10, '#2c1c10');
      if (!has('matches')) A.rect(c, 400, 145, 24, 15, '#5a4b2a');
      if (!has('salt')) { c.fillStyle = '#3a3a34'; c.beginPath(); c.ellipse(600, 145, 16, 16, 0, 0, 7); c.fill(); }
      for (let i = 0; i < 4; i++) { c.fillStyle = '#2b241b'; c.beginPath(); c.ellipse(460 + i * 34, 148, 12, 13, 0, 0, 7); c.fill(); }
      // lịch
      A.rect(c, 680, 90, 60, 80, '#8c826a'); A.rect(c, 680, 90, 60, 16, '#6e1a14'); c.fillStyle = '#5a1a12'; c.font = 'bold 26px serif'; c.textAlign = 'center'; c.fillText('15', 710, 145); c.strokeStyle = '#8a1010'; c.lineWidth = 2; c.beginPath(); c.arc(710, 137, 20, 0, 7); c.stroke();
      // bàn + thớt
      A.rect(c, 390, 340, 200, 12, '#2a1b10'); A.rect(c, 400, 352, 10, 70, '#1a100a'); A.rect(c, 570, 352, 10, 70, '#1a100a');
      c.fillStyle = '#3a2a1c'; c.beginPath(); c.ellipse(470, 336, 46, 9, 0, 0, 7); c.fill();
      if (!has('knife')) { A.rect(c, 500, 328, 50, 4, '#8b8b86'); A.rect(c, 548, 326, 22, 7, '#2a1a0c'); }
      // chum gạo
      A.jar(c, 780, 455, 1.15);
      // chiếu
      if (!F('matMoved')) { c.fillStyle = '#2f2c20'; c.beginPath(); c.moveTo(420, 470); c.lineTo(660, 470); c.lineTo(700, 525); c.lineTo(390, 525); c.fill(); }
      else {
        c.fillStyle = '#2f2c20'; c.beginPath(); c.moveTo(640, 470); c.lineTo(720, 470); c.lineTo(760, 525); c.lineTo(660, 525); c.fill();
        c.fillStyle = F('trapOpen') ? '#000' : '#24170e'; c.beginPath(); c.moveTo(440, 475); c.lineTo(620, 475); c.lineTo(645, 520); c.lineTo(420, 520); c.fill();
        if (!F('trapOpen')) { A.rect(c, 520, 488, 16, 18, '#4a4232'); }
      }
      A.door(c, 20, 170, 80, 285, { open: true });
      A.door(c, 860, 175, 80, 280, { seed: 13 });
      arrow(c, 60, 480, 'left', t); arrow(c, 900, 480, 'right', t);
    },
    spots: [
      { x: 20, y: 170, w: 80, h: 285, exit: 'main', label: 'Nhà trên' },
      { x: 860, y: 175, w: 80, h: 280, exit: 'yard', label: 'Cửa sau ra sân' },
      { x: 70, y: 360, w: 170, h: 90, label: 'Bếp củi', desc: 'Than vẫn còn đỏ. Trong tro có mấy mảnh xương nhỏ… chắc là xương cá.' },
      { x: 392, y: 138, w: 36, h: 26, label: 'Bao diêm', show: () => !has('matches'), click: async () => { give('matches'); await say('Duy', 'Bao diêm hơi ẩm. Chắc vẫn quẹt được.'); } },
      { x: 580, y: 126, w: 40, h: 38, label: 'Hũ muối', show: () => !has('salt'), click: async () => { give('salt'); await say('Duy', 'Muối hột. Bà ngoại mình hay rắc muối ra cửa vào rằm tháng Bảy.'); } },
      { x: 676, y: 86, w: 68, h: 88, label: 'Tờ lịch', click: () => read('Tờ lịch xé', 'Tờ lịch dừng ở một ngày đã ố vàng.\n\nRằm tháng Bảy âm lịch.\n\nNgày 15 được khoanh bằng mực đỏ. Bên cạnh có chữ viết tay: "Giỗ làng. Đừng ai gọi tên nó."') },
      { x: 490, y: 318, w: 90, h: 22, label: 'Con dao', show: () => !has('knife'), click: async () => { give('knife'); await say('Duy', 'Dao bầu cùn nhưng vẫn cắt được dây.'); } },
      { x: 720, y: 340, w: 120, h: 115, label: 'Chum gạo', click: riceJar },
      { x: 400, y: 465, w: 300, h: 65, label: () => !F('matMoved') ? 'Chiếc chiếu rách' : F('trapOpen') ? 'Xuống hầm' : 'Cửa sập', click: trapdoor,
        use: { key_cellar: async () => { if (!F('matMoved')) return say('Duy', 'Có gì cần mở ở đây đâu.'); if (F('trapOpen')) return; drop('key_cellar'); setF('trapOpen'); AU.sfx.unlock(); await wait(300); AU.sfx.creak(); await say('Duy', 'Ổ khóa rơi ra. Từ dưới hầm bốc lên mùi bùn và mùi nhang ẩm.'); } } },
    ],
  },
  cellar: {
    name: 'Hầm', amb: .0, floorY: 470, glimpseX: 780,
    radius: () => has('lamp') && F('lampLit') ? 180 : 48,
    draw(c, t) {
      A.rect(c, 0, 0, W, H, '#0d0a08');
      const r = A.rng(55); for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(${30 + r() * 20},${25 + r() * 15},${18},${.4 + r() * .4})`; c.fillRect(r() * W, r() * 420, 30 + r() * 50, 18 + r() * 12); }
      A.ground(c, 420, '#0e0b08', 17);
      c.fillStyle = 'rgba(30,45,50,.5)'; c.beginPath(); c.ellipse(320, 480, 140, 20, 0, 0, 7); c.fill();
      // thang lên
      c.strokeStyle = '#2c2015'; c.lineWidth = 7; c.beginPath(); c.moveTo(440, 0); c.lineTo(450, 300); c.moveTo(520, 0); c.lineTo(510, 300); c.stroke(); for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(442, i * 38); c.lineTo(518, i * 38); c.stroke(); }
      // đống giày
      for (let i = 0; i < 26; i++) { c.fillStyle = ['#2a2522', '#3a2c20', '#1c2430', '#30302a', '#3a1a1a'][i % 5]; c.beginPath(); c.ellipse(120 + (i % 9) * 18 + r() * 8, 470 - Math.floor(i / 9) * 12, 16, 7, r() - .5, 0, 7); c.fill(); }
      // cột + Tùng
      A.rect(c, 690, 160, 26, 320, '#1f160e');
      if (S.fr.tung === 'missing') { A.person(c, 703, 478, 1, Object.assign({ sit: true }, FRIEND_LOOK.tung)); c.strokeStyle = '#6a5a3a'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(680, 410 + i * 12); c.lineTo(726, 414 + i * 12); c.stroke(); } }
      else { c.strokeStyle = '#6a5a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(690, 470); c.quadraticCurveTo(720, 480, 760, 472); c.stroke(); }
      // xương
      c.fillStyle = '#7a7466'; for (let i = 0; i < 5; i++) { c.save(); c.translate(860 + i * 14, 470 - (i % 2) * 6); c.rotate(i); c.fillRect(-14, -2, 28, 4); c.restore(); }
      c.beginPath(); c.arc(880, 445, 12, 0, 7); c.fill(); c.fillStyle = '#000'; c.beginPath(); c.arc(876, 443, 3, 0, 7); c.arc(885, 443, 3, 0, 7); c.fill();
      arrow(c, 480, 30, 'up', t);
    },
    async enter() {
      if (!(has('lamp') && F('lampLit'))) { if (!F('cellarDark')) { setF('cellarDark'); await say('Duy', 'Tối như mực. Đèn điện thoại chỉ soi được một vệt nhỏ xíu. Cần thứ gì sáng hơn.'); } return; }
      if (S.fr.tung === 'missing' && !F('cellarScare')) { setF('cellarScare'); await wait(700); await scare('villager'); await say('Duy', 'Một gương mặt xám ngoét vừa ở ngay trước mũi mình. Giờ thì không còn.'); }
    },
    spots: [
      { x: 430, y: 0, w: 100, h: 300, exit: 'kitchen', label: 'Leo lên bếp' },
      { x: 660, y: 370, w: 90, h: 110, label: 'Tùng', show: () => S.fr.tung === 'missing' && has('lamp') && F('lampLit'), click: async () => { await say('Tùng', 'Duy… Duy! Cởi dây cho tao. Nó… nó sắp quay lại.'); await say('Duy', 'Dây thừng to, buộc chặt. Phải có dao.'); },
        use: { knife: rescueTung } },
      { x: 100, y: 430, w: 180, h: 60, label: 'Đống giày dép', show: () => has('lamp') && F('lampLit'), click: shoePile },
      { x: 840, y: 420, w: 100, h: 60, label: 'Xương', show: () => has('lamp') && F('lampLit'), desc: 'Xương người. Rất cũ. Có một cái sọ nhỏ, chỉ bằng nắm tay.' },
    ],
  },
  btroom: {
    name: 'Buồng bà Tư', amb: .05, floorY: 450, glimpseX: 820,
    lights: (t) => [{ x: 470, y: 230, r: 90, a: .5 }],
    draw(c, t) {
      A.planks(c, 0, 0, W, 450, '#2a1610', 44);
      A.floor(c, 450, '#170e0a', 9);
      A.rect(c, 92, 112, 106, 166, '#3a2010'); c.fillStyle = A.grad(c, 100, 120, 190, 270, [[0, '#3e3a3a'], [1, '#121112']]); c.fillRect(100, 120, 90, 150);
      if (S.glasses) { c.fillStyle = 'rgba(140,20,15,.8)'; c.font = 'bold 15px serif'; c.textAlign = 'center'; c.fillText('TRẢ LẠI', 145, 185); c.fillText('ĐÂY', 145, 205); }
      A.bed(c, 260, 380, 200); c.fillStyle = '#2a1414'; c.fillRect(265, 362, 70, 18);
      // bàn trang điểm + nến
      A.rect(c, 420, 230, 100, 10, '#2a1a0e'); A.candle(c, 470, 230, t, 18);
      // hộp trầu
      A.rect(c, 290, 352, 56, 24, '#5a2a14'); A.rect(c, 294, 348, 48, 6, '#7a4a1a');
      // rương
      A.rect(c, 600, 360, 170, 92, '#3a2412'); A.rect(c, 600, 352, 170, 16, '#4a2e16'); A.rect(c, 676, 380, 20, 26, F('chestOpen') ? '#111' : '#6a5a2a');
      // tủ
      A.rect(c, 800, 120, 130, 330, '#24160d'); c.strokeStyle = '#0e0805'; c.lineWidth = 3; c.strokeRect(806, 126, 58, 318); c.strokeRect(866, 126, 58, 318);
      A.door(c, 20, 170, 60, 280, { open: true });
      arrow(c, 50, 470, 'left', t);
    },
    spots: [
      { x: 10, y: 170, w: 70, h: 280, exit: 'main', label: 'Nhà trên' },
      { x: 92, y: 112, w: 106, h: 166, label: 'Gương', click: async () => {
        if (S.glasses && S.act >= 2 && !F('btMirror')) { setF('btMirror'); await say('Duy', '"Trả lại đây." Viết bằng… nước trầu?'); await wait(500); await scare('old'); await say('Duy', 'Trong gương, bà Tư đứng ngay sau lưng mình. Mình quay lại. Không có ai.'); return; }
        await say('Duy', S.glasses ? 'Trên mặt gương có ai viết bằng nước trầu đỏ: "TRẢ LẠI ĐÂY".' : 'Một vệt đỏ trên mặt gương. Không đọc nổi.');
      } },
      { x: 284, y: 344, w: 68, h: 34, label: 'Hộp trầu', click: async () => { if (has('key_dinh') || F('dinhOpen')) return say('Duy', 'Chỉ còn mấy miếng cau khô và vôi. Móng tay ai đó in trên lớp vôi.'); give('key_dinh'); await say('Duy', 'Dưới lớp lá trầu có một chiếc chìa khóa đồng to, khắc chữ "Đình".'); } },
      { x: 600, y: 350, w: 170, h: 102, label: 'Rương gỗ', click: chestLock },
      { x: 800, y: 120, w: 130, h: 330, label: 'Tủ áo', click: async () => { AU.sfx.creak(); await read('Lá thư trong tủ áo', 'Giấy mới tinh, nét chữ lại cổ, mực tàu:\n\n"Gửi bà Tư.\nNăm nay khách có một đứa đeo kính.\nĐứa mắt kém nhìn thấy được con bé. Bà nhớ: đừng để nó tháo kính ra gần giếng.\nCòn cây trâm, bà giữ cho kỹ. Con bé mà lấy lại được trâm thì nó sẽ nhớ ra mình là ai.\n— Cả"'); } },
      { x: 260, y: 362, w: 200, h: 60, label: 'Giường', desc: 'Gối lõm một vết đầu người. Lạnh ngắt. Chăn ướt như vừa vớt dưới nước lên.' },
    ],
  },
  attic: {
    name: 'Gác xép', amb: .03, floorY: 460, glimpseX: 160,
    lights: () => [{ x: 840, y: 120, r: 70, a: .4 }],
    draw(c, t) {
      A.rect(c, 0, 0, W, H, '#0e0a07');
      c.fillStyle = '#1c130c'; c.beginPath(); c.moveTo(0, 300); c.lineTo(480, 30); c.lineTo(W, 300); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      c.strokeStyle = '#0a0604'; c.lineWidth = 12; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(480, 30); c.lineTo(i * 192, 300 + (i % 2) * 20); c.stroke(); }
      A.floor(c, 420, '#150e09', 14);
      c.fillStyle = 'rgba(150,160,180,.15)'; c.fillRect(820, 100, 40, 40); // lỗ ngói
      // hòm
      A.rect(c, 500, 340, 150, 90, '#2e1f12'); if (!F('boxOpen')) { c.strokeStyle = '#6a5a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(500, 370); c.lineTo(650, 380); c.moveTo(560, 340); c.lineTo(570, 430); c.stroke(); } else A.rect(c, 505, 334, 140, 12, '#000');
      // búp bê
      c.save(); c.translate(275, 380); if (F('dollTurn')) c.rotate(.5);
      c.fillStyle = '#6a6458'; c.fillRect(-14, -10, 28, 50); c.beginPath(); c.arc(0, -24, 16, 0, 7); c.fill();
      c.fillStyle = '#7a1010'; c.fillRect(-8, -28, 5, 2); c.fillRect(3, -28, 5, 2); c.restore();
      // quần áo cũ
      c.strokeStyle = '#2a2016'; c.lineWidth = 2; c.beginPath(); c.moveTo(100, 200); c.lineTo(400, 180); c.stroke();
      for (let i = 0; i < 4; i++) { c.fillStyle = ['#2a2420', '#3a2a2a', '#22262a', '#2a2a1a'][i]; c.fillRect(130 + i * 70, 190 - i * 4, 40, 70 + i * 5); }
      c.fillStyle = '#000'; c.fillRect(380, 470, 200, 60);
      arrow(c, 480, 505, 'down', t);
    },
    async enter() { if (!F('atticIn')) { setF('atticIn'); AU.sfx.creak(); await say('Duy', 'Bụi dày cả đốt ngón tay. Nhưng trên bụi có dấu chân trần nhỏ xíu, mới tinh.'); } },
    spots: [
      { x: 380, y: 465, w: 200, h: 70, exit: 'guest', label: 'Xuống buồng khách' },
      { x: 500, y: 335, w: 150, h: 95, label: 'Cái hòm buộc dây', click: async () => { if (F('boxOpen')) return say('Duy', 'Hòm trống. Chỉ còn mùi long não.'); await say('Duy', 'Hòm gỗ buộc dây thừng nhiều vòng, thắt nút chết. Cần thứ gì để cắt.'); },
        use: { knife: async () => { if (F('boxOpen')) return; setF('boxOpen'); AU.sfx.creak(); give('diary'); await say('Duy', 'Dây đứt. Bên trong chỉ có một cuốn sổ bìa vải, gói trong khăn tang.'); } } },
      { x: 250, y: 340, w: 55, h: 90, label: 'Búp bê vải', click: async () => {
        if (!S.glasses && !F('dollTurn')) { setF('dollTurn'); AU.sfx.child(); await wait(500); await scare('girl'); await say('Duy', 'Nó vừa quay đầu. Mình chắc chắn nó vừa quay đầu.'); return; }
        await say('Duy', 'Búp bê vải, mắt khâu bằng chỉ đỏ. Trên lưng thêu một chữ "Ng".');
      } },
      { x: 120, y: 180, w: 290, h: 90, label: 'Quần áo cũ', desc: 'Áo bà ba cũ, một chiếc áo trẻ con màu cháo lòng. Tất cả đều có vệt bùn ngang ngực, như từng ngập nước.' },
    ],
  },

  // ---------------- Ngoài trời ----------------
  yard: {
    name: 'Sân nhà bà Tư', amb: .13, out: true, floorY: 470, glimpseX: 600,
    lights: (t) => [{ x: 248, y: 170, r: 110, a: .55 }],
    draw(c, t) {
      A.nightSky(c, 320, t, true, 820, 70);
      A.treeLine(c, 300, '#040607', 7, 120);
      for (let i = 0; i < 8; i++) A.bamboo(c, 560 + i * 50, 330, 260 + (i % 3) * 30, '#070b08', (i % 2 ? 1 : -1) * 20);
      A.ground(c, 330, '#13110c', 21);
      // nhà
      c.fillStyle = '#1a120c'; c.fillRect(0, 140, 420, 290); c.fillStyle = '#0c0807'; c.beginPath(); c.moveTo(-20, 150); c.lineTo(210, 40); c.lineTo(450, 150); c.fill();
      A.planks(c, 10, 160, 400, 260, '#221710', 66);
      A.door(c, 200, 200, 90, 220, { seed: 2 }); A.door(c, 330, 230, 70, 190, { seed: 4 });
      A.lantern(c, 248, 170, t);
      // đống rơm + thang
      c.fillStyle = '#2b2414'; c.beginPath(); c.moveTo(620, 420); c.quadraticCurveTo(700, 200, 780, 420); c.fill();
      if (!has('ladder') && !F('ladderPlaced')) { c.strokeStyle = '#3a2c1a'; c.lineWidth = 6; c.beginPath(); c.moveTo(650, 420); c.lineTo(690, 250); c.moveTo(690, 420); c.lineTo(725, 252); c.stroke(); for (let i = 1; i < 6; i++) { const k = i / 6; c.beginPath(); c.moveTo(650 + 40 * k, 420 - 170 * k); c.lineTo(690 + 35 * k, 420 - 168 * k); c.stroke(); } }
      // nhà xí
      c.fillStyle = '#18140c'; c.fillRect(840, 270, 100, 170); c.fillStyle = '#0a0806'; c.beginPath(); c.moveTo(830, 275); c.lineTo(890, 230); c.lineTo(950, 275); c.fill();
      c.fillStyle = F('outhouse') ? '#000' : '#241a10'; c.fillRect(860, 300, 60, 140);
      if (S.fr.tung !== 'ok' && !F('outhouse')) { c.fillStyle = 'rgba(255,255,230,.5)'; c.fillRect(866, 432, 12, 6); }
      // dây phơi
      c.strokeStyle = '#1a1712'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(430, 230); c.quadraticCurveTo(520, 250, 610, 225); c.stroke();
      c.fillStyle = '#4a463e'; c.save(); c.translate(510, 246); c.rotate(Math.sin(t / 900) * .1); c.fillRect(-15, 0, 30, 54); c.restore();
      if (S.fr.tung !== 'ok') { c.strokeStyle = 'rgba(30,20,12,.9)'; c.lineWidth = 14; c.beginPath(); c.moveTo(880, 450); c.quadraticCurveTo(600, 480, 370, 430); c.stroke(); }
      A.fog(c, t, 400, .12, 5);
      arrow(c, 480, 512, 'down', t);
    },
    spots: [
      { x: 200, y: 200, w: 90, h: 220, exit: 'main', label: 'Vào nhà trên' },
      { x: 330, y: 230, w: 70, h: 190, exit: 'kitchen', label: 'Cửa bếp' },
      { x: 380, y: 480, w: 200, h: 60, exit: 'path', label: 'Đường làng' },
      { x: 640, y: 240, w: 100, h: 180, label: 'Cái thang tre', show: () => !has('ladder') && !F('ladderPlaced'), click: async () => { give('ladder'); await say('Duy', 'Thang tre nhẹ hơn mình tưởng. Như thể nó muốn được mang đi.'); } },
      { x: 840, y: 270, w: 100, h: 170, label: 'Nhà xí', click: outhouse },
      { x: 480, y: 240, w: 60, h: 70, label: 'Áo phơi', desc: 'Một chiếc áo trẻ con phơi giữa đêm. Nó ướt sũng, và không bao giờ khô.' },
    ],
  },
  path: {
    name: 'Đường làng', amb: .13, out: true, floorY: 480, glimpseX: 480,
    lights: (t) => [{ x: 270, y: 230, r: 60, a: .4 }, { x: 720, y: 220, r: 70, a: .4 }],
    draw(c, t) {
      A.nightSky(c, 300, t, true, 480, 70);
      A.treeLine(c, 260, '#030506', 9, 90);
      A.houseFar(c, 120, 290, .9, true, t); A.houseFar(c, 860, 300, 1, true, t);
      A.ground(c, 280, '#100f0b', 31);
      c.fillStyle = '#1a1813'; c.beginPath(); c.moveTo(430, 280); c.lineTo(530, 280); c.lineTo(760, H); c.lineTo(200, H); c.fill();
      // trường
      c.fillStyle = '#121311'; c.fillRect(160, 200, 200, 120); c.fillStyle = '#080908'; c.beginPath(); c.moveTo(145, 205); c.lineTo(260, 150); c.lineTo(375, 205); c.fill();
      c.fillStyle = '#060606'; c.fillRect(240, 250, 40, 70); c.fillStyle = 'rgba(160,150,120,.4)'; c.font = '11px serif'; c.textAlign = 'center'; c.fillText('TRƯỜNG LÀNG', 260, 228);
      // đình
      c.fillStyle = '#16100c'; c.fillRect(620, 190, 220, 130); c.fillStyle = '#0a0706'; c.beginPath(); c.moveTo(590, 200); c.quadraticCurveTo(610, 170, 640, 175); c.lineTo(730, 120); c.lineTo(820, 175); c.quadraticCurveTo(850, 170, 870, 200); c.fill();
      A.rect(c, 640, 210, 14, 110, '#4a0f0b'); A.rect(c, 806, 210, 14, 110, '#4a0f0b');
      c.fillStyle = F('dinhOpen') ? '#000' : '#2c1a0e'; c.fillRect(700, 240, 60, 80);
      A.lantern(c, 680, 230, t); A.lantern(c, 780, 230, t);
      // người làng đứng quay mặt
      const n = S.t >= 240 ? 4 : 2;
      for (let i = 0; i < n; i++) A.person(c, [90, 900, 380, 560][i], [330, 340, 300, 300][i], [.55, .6, .35, .35][i], { col: '#050505' });
      A.fog(c, t, 330, .16, 7);
      arrow(c, 30, 400, 'left', t); arrow(c, 930, 400, 'right', t); arrow(c, 480, 512, 'down', t);
    },
    async enter() { if (!F('pathIn')) { setF('pathIn'); await say('Duy', 'Nhà nào cũng thắp đèn dầu. Nhưng không có tiếng người, tiếng chó, tiếng gà. Không có gì cả.'); } },
    spots: [
      { x: 0, y: 330, w: 70, h: 140, exit: 'gate', label: 'Cổng làng' },
      { x: 890, y: 340, w: 70, h: 140, exit: 'well', label: 'Giếng làng' },
      { x: 360, y: 490, w: 240, h: 50, exit: 'yard', label: 'Sân nhà bà Tư' },
      { x: 160, y: 180, w: 200, h: 140, exit: 'school', label: 'Trường làng' },
      { x: 620, y: 170, w: 220, h: 150, label: () => F('dinhOpen') ? 'Đình làng' : 'Cửa đình', click: async () => { if (F('dinhOpen')) return goto('dinh'); await say('Duy', 'Cửa đình khóa bằng một ổ khóa đồng to bằng bàn tay.'); },
        use: { key_dinh: async () => { drop('key_dinh'); setF('dinhOpen'); AU.sfx.unlock(); await wait(200); AU.sfx.door(); await say('Duy', 'Chìa khớp. Cánh cửa đình nặng nề mở ra, thở ra một luồng khí lạnh như hầm mộ.'); } } },
      { x: 60, y: 230, w: 70, h: 110, label: 'Người làng', click: villager, use: { shoes: () => remarketStall() } },
      { x: 860, y: 230, w: 80, h: 120, label: 'Người làng', click: villager, use: { shoes: () => remarketStall() } },
      { x: 420, y: 330, w: 120, h: 140, label: 'Giữa đường làng', show: () => has('shoes'), click: () => say('Duy', S.t < 240 ? 'Chỗ này rộng, trải chiếu vừa đẹp. Nhưng phải đợi nửa đêm.' : 'Chỗ này rộng, trải chiếu vừa đẹp.'), use: { shoes: () => remarketStall() } },
    ],
  },
  gate: {
    name: 'Cổng làng', amb: .14, out: true, floorY: 470, glimpseX: 300,
    draw(c, t) {
      A.nightSky(c, 320, t, true, 160, 80);
      A.treeLine(c, 300, '#040506', 41, 140);
      A.ground(c, 300, '#11100c', 41);
      A.banyan(c, 170, 470, 1.15, '#050807');
      // cổng tre
      const open = F('gateOpen');
      A.rect(c, 470, 140, 26, 330, '#20160e'); A.rect(c, 810, 140, 26, 330, '#20160e'); c.fillStyle = '#0c0806'; c.beginPath(); c.moveTo(440, 150); c.lineTo(653, 90); c.lineTo(866, 150); c.fill();
      if (!open) { for (let i = 0; i < 12; i++) A.rect(c, 500 + i * 26, 180, 18, 290, i % 2 ? '#2a1e10' : '#241a0e'); }
      else { c.fillStyle = 'rgba(200,205,210,.18)'; c.fillRect(496, 180, 314, 290); A.fog(c, t, 330, .3, 5); }
      // bia đá
      c.fillStyle = '#262624'; c.beginPath(); c.moveTo(330, 470); c.lineTo(330, 370); c.quadraticCurveTo(370, 340, 410, 370); c.lineTo(410, 470); c.fill();
      c.fillStyle = 'rgba(30,50,30,.6)'; c.fillRect(330, 420, 80, 50);
      if (!S.started) baTu(c, 600, 470, 1.05, t);
      A.fog(c, t, 420, .16, 6);
      arrow(c, 930, 420, 'right', t);
    },
    spots: [
      { x: 880, y: 330, w: 80, h: 150, exit: 'path', label: 'Đường làng' },
      { x: 496, y: 170, w: 314, h: 300, label: () => F('gateOpen') ? 'Cổng đã mở' : 'Cổng tre', click: gateClick },
      { x: 330, y: 340, w: 80, h: 130, label: 'Bia đá', click: () => read('Bia đá phủ rêu', 'LÀNG VỌNG\n\nTưởng niệm hai mươi sáu (26) người làng\nmất trong trận lũ quét\nđêm 16 tháng 7 năm Giáp Thìn.\n\nBên dưới có ai đó khắc thêm bằng mũi dao, nét chữ trẻ con:\n"còn con thì sao"') },
      { x: 60, y: 180, w: 220, h: 290, label: 'Cây đa', desc: 'Rễ đa buông xuống như tóc. Trên thân có hàng chục cái đinh đóng xuyên qua những túm tóc người.' },
    ],
  },
  well: {
    name: 'Giếng làng', amb: () => F('ritual') ? .2 : .13, out: true, floorY: 470, glimpseX: 760,
    lights: (t) => F('ritual') ? [120, 260, 700, 840].map((x, i) => ({ x, y: 300 + (i % 2) * 20, r: 120, a: .6 })) : [],
    draw(c, t) {
      A.nightSky(c, 320, t, true, 700, 60);
      A.treeLine(c, 290, '#030405', 51, 120);
      A.ground(c, 290, '#0f0f0b', 51);
      A.banyan(c, 830, 450, .9, '#040605');
      A.well(c, 470, 470, 1, t);
      if (S.fr.tung === 'lost') { c.fillStyle = '#d0d0c8'; c.beginPath(); c.ellipse(610, 470, 16, 6, .2, 0, 7); c.fill(); }
      if (S.fr.vy === 'possessed') A.person(c, 470 + Math.sin(t / 700) * 3, 392, .95, Object.assign({}, FRIEND_LOOK.vy, { col: '#3a2c38' }));
      if (F('ritual')) {
        for (let i = 0; i < 9; i++) { const x = 60 + i * 105; if (x > 340 && x < 600) continue; A.person(c, x, 470 + (i % 2) * 20, .95, { col: '#050404', eyes: 'rgba(200,40,30,.8)' }); }
        [120, 700, 840, 260].forEach(x => A.lantern(c, x, 300, t));
        baTu(c, 650, 480, 1.05, t);
      }
      A.fog(c, t, 430, .15, 6);
      arrow(c, 30, 420, 'left', t); arrow(c, 930, 420, 'right', t); arrow(c, 480, 518, 'down', t);
    },
    async enter() {
      if (!F('wellIn')) { setF('wellIn'); AU.sfx.whisper(); await say('Người làng', '(Đâu đó trong bóng tối) …khách không ra giếng…'); }
    },
    ghost(c, t) { if (!F('pinBack')) A.ghostGirl(c, 470, 410, .7, t, .3); },
    spots: [
      { x: 0, y: 330, w: 70, h: 160, exit: 'path', label: 'Đường làng' },
      { x: 890, y: 330, w: 70, h: 160, exit: 'shrine', label: 'Miếu' },
      { x: 380, y: 490, w: 200, h: 50, label: () => F('graveOpen') ? 'Nghĩa địa' : 'Lối ra nghĩa địa', click: async () => { if (F('graveOpen')) return goto('grave'); AU.sfx.sob(); await say('Duy', 'Cổng nghĩa địa khóa xích. Từ bên trong có tiếng ai đó khóc thút thít.'); } },
      { x: 410, y: 300, w: 130, h: 70, label: 'Vy', show: () => S.fr.vy === 'possessed', click: vyClick, use: { bell: vyBell, salt: vySalt } },
      { x: 370, y: 370, w: 210, h: 110, label: 'Miệng giếng', click: wellLook, use: { pin: returnPin, shoes: () => remarketStall() } },
      { x: 450, y: 340, w: 50, h: 30, label: 'Gàu múc nước', show: () => S.fr.vy !== 'possessed', click: bucket },
      { x: 590, y: 455, w: 40, h: 25, label: 'Chiếc giày', show: () => S.fr.tung === 'lost', desc: 'Giày của Tùng. Còn ướt. Dây giày bị thắt thành một nút chết rất gọn, như ai đó cẩn thận.' },
    ],
  },
  shrine: {
    name: 'Miếu', amb: .1, out: true, floorY: 470, glimpseX: 200,
    lights: (t) => [{ x: 480, y: 300, r: 90, a: F('bellFree') ? .7 : .4 }],
    draw(c, t) {
      A.nightSky(c, 300, t, false);
      for (let i = 0; i < 10; i++) A.bamboo(c, 30 + i * 95, 340, 280, '#060a07', (i % 2 ? 1 : -1) * 25);
      A.ground(c, 320, '#100e0a', 61);
      // miếu
      A.rect(c, 330, 200, 300, 230, '#211510'); c.fillStyle = '#0d0806'; c.beginPath(); c.moveTo(300, 210); c.quadraticCurveTo(320, 170, 350, 180); c.lineTo(480, 110); c.lineTo(610, 180); c.quadraticCurveTo(640, 170, 660, 210); c.fill();
      A.rect(c, 360, 240, 240, 190, '#0a0605');
      // tượng phủ vải
      if (!F('clothOff')) { c.fillStyle = '#6a1410'; c.beginPath(); c.moveTo(440, 380); c.quadraticCurveTo(450, 270, 480, 260); c.quadraticCurveTo(510, 270, 520, 380); c.fill(); }
      else { A.person(c, 480, 380, .7, { col: '#3a3a36', skin: '#4a4a44', hair: '#2a2a26', long: true }); c.fillStyle = '#111'; c.fillRect(468, 262, 24, 14); c.fillStyle = '#6a1410'; c.fillRect(430, 375, 100, 10); }
      // chuông
      if (!has('bell')) { c.strokeStyle = '#6a5a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(560, 240); c.lineTo(560, 270); c.stroke(); c.fillStyle = '#6a5422'; c.beginPath(); c.moveTo(546, 300); c.quadraticCurveTo(548, 268, 560, 268); c.quadraticCurveTo(572, 268, 574, 300); c.fill(); }
      // bát nhang
      c.fillStyle = '#4b3a1d'; c.beginPath(); c.ellipse(480, 400, 26, 9, 0, 0, 7); c.fill(); A.rect(c, 456, 384, 48, 16, '#4b3a1d');
      if (F('bellFree')) { for (let i = 0; i < 3; i++) { c.strokeStyle = '#5a2a10'; c.beginPath(); c.moveTo(472 + i * 8, 386); c.lineTo(472 + i * 8, 356); c.stroke(); c.fillStyle = '#ff7a30'; c.fillRect(471 + i * 8, 354, 2, 3); } c.strokeStyle = 'rgba(180,180,180,.18)'; c.beginPath(); c.moveTo(480, 354); c.bezierCurveTo(470 + Math.sin(t / 500) * 10, 300, 500, 280, 480 + Math.sin(t / 300) * 14, 240); c.stroke(); }
      A.fog(c, t, 440, .12, 4);
      arrow(c, 30, 420, 'left', t);
    },
    spots: [
      { x: 0, y: 330, w: 80, h: 160, exit: 'well', label: 'Giếng làng' },
      { x: 430, y: 250, w: 100, h: 135, label: () => F('clothOff') ? 'Pho tượng' : 'Tượng phủ vải đỏ', click: async () => {
        if (!F('clothOff')) { setF('clothOff'); await say('Duy', 'Vén tấm vải đỏ lên…'); await wait(300); await scare('drown'); await say('Duy', 'Chỉ là tượng đá. Một bé gái. Khuôn mặt bị đục nát. Trên đầu tượng có một lỗ nhỏ, như chỗ để cài trâm.'); return; }
        await say('Duy', 'Tượng một bé gái, mặt bị đục mất. Ai đó đã cố tình không để nó có mặt.');
      } },
      { x: 540, y: 236, w: 44, h: 70, label: 'Chuông đồng', show: () => !has('bell'), click: async () => { if (!F('bellFree')) return say('Duy', 'Chuông treo bằng dây thừng tẩm sáp. Giật thế nào cũng không rời. Có lẽ phải xin phép.'); give('bell'); AU.sfx.bell(); await say('Duy', 'Chuông đồng rơi vào tay mình, ngân lên một tiếng rất dài.'); } },
      { x: 450, y: 380, w: 60, h: 30, label: 'Bát nhang', click: () => say('Duy', F('bellFree') ? 'Ba nén nhang đang cháy. Khói bay thẳng lên, không chút gió.' : 'Bát nhang trống trơn. Lâu lắm rồi không ai thắp nhang ở miếu này.'), use: { incense: shrineIncense } },
    ],
  },
  grave: {
    name: 'Nghĩa địa', amb: .11, out: true, floorY: 470, glimpseX: 860,
    draw(c, t) {
      A.nightSky(c, 280, t, true, 200, 70);
      A.treeLine(c, 260, '#030404', 61, 100);
      A.ground(c, 260, '#0d0e0a', 71);
      // cây gạo
      c.fillStyle = '#060707'; c.fillRect(850, 120, 30, 360); c.strokeStyle = '#060707'; c.lineWidth = 9; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(865, 160 + i * 30); c.lineTo(865 + (i % 2 ? 80 : -80), 110 + i * 30); c.stroke(); }
      const G = GRAVES;
      G.forEach((g, i) => A.grave(c, g.x, 430 + (i % 2) * 18, g.small ? .7 : 1, { text: g.text, flower: g.flower }));
      if (F('graveLit')) { for (let i = 0; i < 3; i++) { c.fillStyle = '#ff7a30'; c.fillRect(G[3].x - 8 + i * 8, 400, 2, 3); } }
      if (S.fr.my === 'missing' && F('graveLit')) A.person(c, 830, 478, 1, Object.assign({}, FRIEND_LOOK.my, { col: '#3a3424' }));
      A.fog(c, t, 420, .2, 7);
      arrow(c, 480, 518, 'down', t);
    },
    async enter() { if (!F('graveIn')) { setF('graveIn'); await say('Duy', 'Mộ đá xếp lộn xộn. Sương ở đây dày hơn, như sữa.'); if (S.fr.my === 'missing') await say('Duy', 'My? MY ƠI!… Chỉ có tiếng mình vọng lại. Rồi một giọng khác vọng lại theo.'); } },
    spots: [
      { x: 380, y: 490, w: 200, h: 50, exit: 'well', label: 'Giếng làng' },
      { x: 30, y: 430, w: 60, h: 50, label: 'Máy ảnh', noGlasses: true, show: () => !has('camera') && !F('cameraUsed'), click: async () => { give('camera'); await say('Duy', 'Một đốm sáng nhòe… là máy ảnh của My! Đeo kính vào thì lại chẳng thấy đâu. Lạ thật.'); } },
      ...[0, 1, 2, 3, 4].map(i => ({ x: GRAVES_X[i] - 40, y: 350, w: 80, h: 110, label: () => GRAVES[i].label, click: () => graveClick(i), use: { incense: () => graveIncense(i) } })),
      { x: 790, y: 300, w: 90, h: 180, label: 'My', show: () => S.fr.my === 'missing' && F('graveLit'), click: async () => { await say('Duy', 'My đứng im, mắt mở trừng trừng nhìn vào thân cây gạo. Lay mấy cũng không tỉnh. Mắt cô ấy phản chiếu thứ gì đó không có ở đây.'); }, use: { camera: rescueMy } },
    ],
  },
  school: {
    name: 'Trường làng', amb: .07, floorY: 460, glimpseX: 150,
    lights: () => [{ x: 840, y: 160, r: 120, a: .45 }],
    draw(c, t) {
      A.planks(c, 0, 0, W, 450, '#1d1a14', 77);
      A.floor(c, 450, '#141210', 12);
      A.windowNight(c, 790, 100, 110, 120, t);
      // bảng đen
      A.rect(c, 290, 90, 380, 190, '#2a1a0c'); A.rect(c, 300, 100, 360, 170, '#121a15');
      c.fillStyle = 'rgba(200,200,190,.45)'; c.font = '13px serif'; c.textAlign = 'left';
      ['Con cá lội giếng sâu,', 'Con cò bay qua đầu,', 'Con rùa nằm đáy nước,', 'Vầng trăng rơi xuống sau.'].forEach((l, i) => c.fillText(l, 330, 140 + i * 24));
      c.fillStyle = 'rgba(220,200,200,.35)'; c.font = 'bold 18px serif'; c.save(); c.translate(560, 240); c.rotate(-.12); c.fillText('TRĂNG RƠI RỒI', 0, 0); c.restore();
      // bàn học
      for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const x = 100 + i * 200 + r * 30, y = 380 + r * 60; A.rect(c, x, y, 120, 10, '#2a2014'); A.rect(c, x + 8, y + 10, 8, 50, '#17110b'); A.rect(c, x + 104, y + 10, 8, 50, '#17110b'); }
      // tranh vẽ
      A.rect(c, 70, 120, 140, 100, '#b8ad92'); c.strokeStyle = '#2a2a2a'; c.lineWidth = 2; c.beginPath(); c.ellipse(140, 190, 30, 8, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(140, 182); c.lineTo(140, 150); c.stroke(); c.beginPath(); c.arc(140, 144, 6, 0, 7); c.stroke();
      c.strokeStyle = '#7a1a10'; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(90 + i * 14, 215); c.lineTo(110 + i * 8, 188); c.stroke(); }
      // bàn giáo viên
      A.rect(c, 690, 320, 150, 14, '#2c1e12'); A.rect(c, 700, 334, 130, 80, '#1d140c'); A.rect(c, 720, 306, 70, 14, '#6a6048');
      // tủ
      A.rect(c, 860, 230, 90, 220, '#1f170f'); c.strokeStyle = '#0a0604'; c.strokeRect(866, 236, 78, 208);
      A.door(c, 10, 170, 60, 280, { open: true });
      arrow(c, 40, 470, 'left', t);
    },
    async enter() { if (!F('schoolIn')) { setF('schoolIn'); AU.sfx.child(); await say('Duy', 'Ai… vừa cười khúc khích? Lớp học bỏ hoang mà bàn ghế vẫn xếp ngay ngắn như sáng mai sẽ có tiết.'); } },
    spots: [
      { x: 0, y: 170, w: 70, h: 280, exit: 'path', label: 'Đường làng' },
      { x: 290, y: 90, w: 380, h: 190, label: 'Bảng đen', click: () => read('Bảng đen', 'Thứ Bảy, ngày 22 tháng 8 năm 1964\n\nHọc thuộc lòng:\n\nCon cá lội giếng sâu,\nCon cò bay qua đầu,\nCon rùa nằm đáy nước,\nVầng trăng rơi xuống sau.\n\n(Phía dưới, nét phấn nguệch ngoạc của trẻ con: "TRĂNG RƠI RỒI")') },
      { x: 700, y: 296, w: 120, h: 40, label: 'Sổ điểm danh', click: () => read('Sổ điểm danh lớp Hai', 'Năm học 1963 — 1964.\n\n1. Hà Văn Lộc\n2. Nguyễn Thị Bông\n3. Nguyệt (con ông Hòa) — ghi chú của thầy: "Học giỏi nhất lớp, hay hát. Đọc bài đồng dao không sai một chữ."\n4. Lò Văn Pắn\n…\n\nỞ dòng thứ ba, sau ngày 22 tháng 8, ô điểm danh nào cũng bị tô đen kín.') },
      { x: 70, y: 120, w: 140, h: 100, label: 'Tranh vẽ trên tường', desc: 'Tranh trẻ con vẽ: một bé gái đứng bên giếng, và rất nhiều bàn tay đỏ vươn tới từ phía sau. Góc tranh viết: "Nguyệt vẽ".' },
      { x: 860, y: 230, w: 90, h: 220, label: 'Tủ đồ', click: async () => { if (!F('schoolCloset')) { setF('schoolCloset'); await say('Duy', 'Bên trong có tiếng thở. Rất khẽ.'); AU.sfx.creak(); await wait(600); await scare('drown'); await say('Duy', 'Chỉ có mấy cái áo mưa cũ. Ướt sũng.'); return; } await say('Duy', 'Áo mưa trẻ con, ướt sũng. Mình không mở nó ra lần nữa đâu.'); } },
    ],
  },
  dinh: {
    name: 'Đình làng', amb: .06, floorY: 470, glimpseX: 120,
    lights: (t) => [{ x: 480, y: 150, r: 120, a: .5 }],
    draw(c, t) {
      A.rect(c, 0, 0, W, H, '#140c08');
      for (let i = 0; i < 4; i++) A.rect(c, 60 + i * 280, 0, 34, 470, '#3a0c08');
      A.planks(c, 0, 0, W, 60, '#1a0e08', 9, false);
      A.floor(c, 460, '#120b07', 19);
      A.lantern(c, 480, 150, t);
      // trống
      c.fillStyle = '#3a1a0c'; c.beginPath(); c.ellipse(130, 380, 55, 70, 0, 0, 7); c.fill(); c.fillStyle = '#6a5a3a'; c.beginPath(); c.ellipse(130, 380, 40, 56, 0, 0, 7); c.fill();
      // bàn + sổ
      A.rect(c, 230, 360, 160, 12, '#2b1a0e'); A.rect(c, 240, 372, 10, 90, '#1a0f08'); A.rect(c, 370, 372, 10, 90, '#1a0f08');
      if (!has('register')) A.rect(c, 280, 346, 60, 14, '#5a4a32');
      // lồng
      c.strokeStyle = '#2a1c10'; c.lineWidth = 8; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(560 + i * 28, 220); c.lineTo(560 + i * 28, 460); c.stroke(); }
      c.lineWidth = 10; c.beginPath(); c.moveTo(552, 220); c.lineTo(792, 220); c.moveTo(552, 460); c.lineTo(792, 460); c.stroke();
      A.rect(c, 660, 300, 22, 26, F('cageOpen') ? '#222' : '#7a6a32');
      A.rect(c, 600, 180, 140, 30, '#4a3a22'); c.fillStyle = 'rgba(30,20,10,.9)'; c.font = '11px serif'; c.textAlign = 'center'; c.fillText('Chỉ đếm những người ở lại.', 670, 200);
      if (S.fr.khang === 'missing') A.person(c, 700, 455, 1, Object.assign({ sit: true }, FRIEND_LOOK.khang));
      // can dầu
      if (!has('oil')) { A.rect(c, 850, 410, 46, 56, '#4a2a12'); A.rect(c, 860, 400, 16, 12, '#2a1a0a'); }
      A.door(c, 10, 170, 40, 290, { open: true });
      arrow(c, 30, 480, 'left', t);
    },
    async enter() { if (!F('dinhIn')) { setF('dinhIn'); await say('Duy', 'Đình làng lạnh như nhà xác. Trên xà ngang treo hàng chục chiếc áo của những người không còn ở đây.'); } },
    spots: [
      { x: 0, y: 170, w: 60, h: 290, exit: 'path', label: 'Đường làng' },
      { x: 75, y: 310, w: 110, h: 140, label: 'Trống đình', click: async () => { AU.sfx.thud(); await wait(300); AU.sfx.thud(); await say('Duy', 'Tiếng trống lan khắp làng. Ở đâu đó, rất nhiều cánh cửa cùng lúc mở ra. Mình không đánh nữa.'); } },
      { x: 270, y: 336, w: 80, h: 30, label: 'Sổ đinh', show: () => !has('register'), click: async () => { give('register'); await say('Duy', 'Một cuốn sổ cũ, bìa ghi "Sổ đinh làng Vọng". Đeo kính mà đọc cho kỹ.'); } },
      { x: 600, y: 175, w: 140, h: 40, label: 'Tấm bảng gỗ', click: () => say('Duy', S.glasses ? '"Chỉ đếm những người ở lại." Khắc ngay trên ổ khóa ba số của cái lồng.' : 'Chữ trên bảng nhòe hết.') },
      { x: 560, y: 220, w: 230, h: 240, label: () => S.fr.khang === 'missing' ? 'Khang (trong lồng)' : 'Cái lồng gỗ', click: cageClick },
      { x: 845, y: 395, w: 60, h: 75, label: 'Can dầu hỏa', show: () => !has('oil'), click: async () => { give('oil'); await say('Duy', 'Can dầu hỏa còn già nửa. Nặng tay. Chưa biết dùng làm gì, nhưng cứ mang theo.'); } },
    ],
  },
};
