// Cốt truyện, vật phẩm, sự kiện, kết cục.
const ACTS = ['Hồi I · Khách lạ', 'Hồi II · Người thứ nhất', 'Hồi III · Tiếng gọi ngoài nghĩa địa', 'Hồi IV · Đình làng', 'Hồi V · Giếng gọi', 'Hồi VI · Giờ Dần'];

function objectives() {
  const o = [];
  if (S.act === 0) o.push('Bà Tư dặn: đừng ra giếng, ai gọi tên đừng thưa, chưa gà gáy đừng ra khỏi cổng. Ngôi nhà và cả làng có gì đó không đúng. Nên đi xem một vòng.');
  if (S.fr.tung === 'missing') o.push('Tùng mất tích ở nhà xí ngoài sân. (Hạn: 00:30)');
  if (S.fr.my === 'missing') o.push('My bị gọi ra nghĩa địa. Máy ảnh của cô ấy rơi đâu đó. (Hạn: 02:00)');
  if (S.fr.khang === 'missing') o.push('Khang bị nhốt trong đình làng. Đình khóa, bà Tư giữ nhiều chìa. (Hạn: 03:30)');
  if (S.fr.vy === 'possessed') o.push('Vy đứng trên thành giếng như bị ai nhập. Cần thứ gì đánh thức cô ấy. (Hạn: 03:30)');
  if (F('gateOpen')) o.push('Cổng làng đã mở. 04:30 bà Tư làm lễ ở giếng.');
  else if (S.act >= 1) o.push('04:30 bà Tư sẽ làm lễ ở giếng. Cô bé dưới giếng là ai?');
  if (S.patrol) o.unshift('BÀ TƯ ĐANG ĐI KIỂM TRA. VỀ BUỒNG KHÁCH NGAY.');
  o.push(`Mảnh ký ức: ${S.shards.length}/7`);
  return o.join('\n\n');
}

const ITEMS = {
  phone: { n: 'Điện thoại', d: 'Không có sóng. Pin còn 31%. Đèn pin vẫn sáng.', read: () => read('Ghi chú trên điện thoại · ' + clockStr(), objectives()) },
  matches: { n: 'Bao diêm', d: 'Diêm hơi ẩm, còn mấy que.' },
  lamp: { n: () => F('lampLit') ? 'Đèn dầu (đang cháy)' : 'Đèn dầu', d: () => F('lampLit') ? 'Ngọn lửa vàng vọt. Soi được xa hơn đèn điện thoại nhiều.' : 'Còn đầy dầu. Cần lửa để thắp.' },
  knife: { n: 'Dao bầu', d: 'Cùn, nhưng vẫn cắt được dây.' },
  key_cellar: { n: 'Chìa khóa gỉ', d: 'Lạnh như vừa vớt dưới nước lên.' },
  incense: { n: 'Bó nhang', d: 'Nhang trầm lấy từ bàn thờ nhà bà Tư. Cần lửa để thắp.' },
  salt: { n: 'Hũ muối hột', d: 'Bà ngoại bảo: muối đuổi được thứ không phải người.' },
  ladder: { n: 'Thang tre', d: 'Đủ dài để trèo lên trần nhà.' },
  diary: { n: 'Nhật ký bìa vải', d: 'Nét chữ đàn bà, mực tím đã phai.', read: () => read('Nhật ký bìa vải', DIARY) },
  register: { n: 'Sổ đinh làng Vọng', d: 'Sổ ghi tên người trong làng.', read: () => read('Sổ đinh làng Vọng · năm Giáp Thìn', REGISTER) },
  pin: { n: 'Trâm bạc', d: 'Trâm cài tóc bằng bạc, đen xỉn. Đầu trâm chạm vầng trăng khuyết. Nó lạnh dần trong tay mình.' },
  photo: { n: 'Tấm ảnh cũ', d: '', read: () => read('Tấm ảnh cũ', 'Ảnh đen trắng. Một bé gái chừng mười một, mười hai tuổi đứng cạnh giếng làng, tóc cài một cây trâm nhỏ, cười rất tươi.\n\nMặt sau, nét chữ đàn ông:\n"Con gái Nguyệt. Rằm tháng Sáu năm Giáp Thìn. — Cha."') },
  key_dinh: { n: 'Chìa khóa đồng', d: 'To bằng bàn tay, khắc chữ "Đình".' },
  bell: { n: 'Chuông đồng', d: 'Chuông nhỏ ở miếu. Ngân rất lâu, lâu hơn một cái chuông nên ngân.' },
  camera: { n: 'Máy ảnh của My', d: '', read: () => read('Máy ảnh của My · 4 ảnh cuối', 'Ảnh 1: Cổng làng. Ở góc ảnh có một đứa trẻ đứng sau gốc đa. Lúc chụp không có ai ở đó.\n\nẢnh 2: Nghĩa địa. Một ngôi mộ nhỏ không tên, cắm một bông hoa trắng ngược đầu. Không có bát hương.\n\nẢnh 3: My tự chụp, đang cười. Trên vai cô ấy có một bàn tay nhỏ, trắng bệch.\n\nẢnh 4: Tối đen. Ở giữa ảnh có hai đốm sáng, như mắt. Chế độ đèn flash: BẬT.') },
  shoes: { n: 'Lô giày cũ (47 đôi)', d: 'Hàng tuyển, nhiều đôi còn mác. Chủ cũ chắc chắn không đòi lại.' },
  oil: { n: 'Can dầu hỏa', d: 'Còn già nửa can. Mùi hăng.' },
  shoe: { n: 'Giày vải nhỏ', d: 'Giày vải trẻ con, ướt sũng. Trên quai thêu chữ "Ng". Nó vừa với bàn chân của một đứa trẻ mười hai tuổi.' },
};

const DIARY = `Mồng 2 tháng Bảy, năm Giáp Thìn.
Mưa chưa ngớt. Con bé lại thắp nhang cho mẹ nó lúc nửa đêm. Tôi đã cấm rồi.

Mồng 9.
Nước lên tới chân đình. Ông Cả bảo giếng làng giận, phải có lễ.

Ngày 12.
Ông Cả nói giếng đòi một đứa con gái chưa tới tuổi cài trâm. Cả làng nhìn nhau. Rồi cả làng nhìn nhà tôi.

Ngày 14.
Anh Hòa không nói một lời. Tôi biết anh không dám. Thì tôi làm.

Rằm tháng Bảy.
Tôi tự tay chải tóc cho con bé. Tôi tháo cây trâm bạc của mẹ nó ra, cất đi. Nó không khóc. Nó chỉ hỏi: "Dì ơi, dưới giếng có lạnh không?"

(Nét chữ khác, run rẩy)
Ngày 16. Nước không rút. Lũ về lúc gà gáy. Ông Cả nói dối. Giếng không đòi người. Giếng chỉ đòi được gọi tên. Một cái tên bị gạch đi thì không bao giờ ngủ yên.

(Trang cuối, mực còn mới)
Năm nào cũng có khách. Năm nào tôi cũng đưa khách ra giếng, để làng có thêm một năm. Tôi chưa bao giờ gọi tên nó. Tôi sợ nó thưa.`;

const REGISTER = `Hộ Đinh Văn Hòa:
  Đinh Văn Hòa (chủ hộ)
  Phạm Thị Tư (vợ kế)
  ~~Đinh Thị Nguyệt~~ (con gái, vợ trước) — gạch tên. Ghi bên lề: "đã dâng cho giếng, rằm tháng Bảy".

Hộ Nguyễn Văn Cả: Nguyễn Văn Cả (thầy cúng), vợ, hai con.
Hộ Hà Văn Sinh: 5 khẩu.
Hộ Lò Văn Pắn: 6 khẩu.
Hộ Nguyễn Văn Bông: 4 khẩu.
Hộ Hà Thị Lộc: 4 khẩu.
…

Tổng cộng: 27 nhân khẩu.

(Dòng mực đỏ, viết sau)
Đêm 16 tháng Bảy, lũ quét. Tất cả những người còn lại đều mất. Không ai rời khỏi làng.`;

const SHARDS = [
  { room: 'guest', x: 300, y: 440, text: 'Một căn buồng ấm. Người đàn bà chải tóc cho đứa con gái, hát khe khẽ. Bà cài lên tóc con cây trâm bạc có vầng trăng nhỏ.\n"Mẹ có đi đâu thì trâm này giữ con."' },
  { room: 'kitchen', x: 155, y: 410, text: 'Bếp lửa. Đứa bé ngồi một mình ăn cơm nguội. Một người đàn bà trẻ, môi đỏ trầu, hất đổ bát cơm.\n"Con của vợ trước thì ăn dưới bếp."' },
  { room: 'main', x: 480, y: 235, text: 'Bàn thờ mới lập, ảnh người mẹ. Nửa đêm, đứa bé lén thắp một nén nhang và kể cho mẹ nghe hôm nay ở lớp được khen.' },
  { room: 'school', x: 150, y: 425, text: 'Lớp học. Cả lớp đọc bài đồng dao con cá, con cò, con rùa, vầng trăng. Đứa bé đọc to nhất. Thầy khen. Nó cười, tay sờ lên cây trâm trên tóc.' },
  { room: 'attic', x: 740, y: 330, text: 'Mưa mười ngày. Nước lên tới bậc thềm. Trong đình, ông Cả nói giếng đòi một đứa trẻ. Mọi người im lặng. Rồi tất cả quay đầu nhìn về phía một nhà.' },
  { room: 'well', x: 640, y: 380, text: 'Đêm rằm. Hai bàn tay đẩy. Nước lạnh tràn vào tai, vào mắt. Lần cuối nhìn lên, đứa bé thấy dì nó đứng trên miệng giếng, tay cầm cây trâm bạc.' },
  { room: 'grave', x: 300, y: 470, text: 'Sáng hôm sau, nước không rút. Lũ quét qua làng lúc gà gáy. Không ai chạy kịp. Họ không biết mình đã chết. Họ chỉ biết mình lạnh, và giếng vẫn đòi.' },
];

function drawIcon(c, id) {
  c.fillStyle = '#0d0a09'; c.fillRect(0, 0, 64, 64);
  const k = '#b8a888', d = '#5a4a36';
  c.fillStyle = k; c.strokeStyle = k; c.lineWidth = 3; c.lineCap = 'round';
  const L = (a, b, x, y) => { c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); };
  switch (id) {
    case 'phone': c.fillStyle = '#222'; c.fillRect(20, 8, 24, 48); c.fillStyle = '#4a6a7a'; c.fillRect(23, 12, 18, 34); break;
    case 'matches': c.fillStyle = '#6a4a22'; c.fillRect(14, 26, 36, 22); c.fillStyle = '#c9b48a'; c.fillRect(16, 30, 32, 6); L(30, 20, 48, 12); c.fillStyle = '#8a1a10'; c.beginPath(); c.arc(48, 12, 3, 0, 7); c.fill(); break;
    case 'lamp': c.fillStyle = d; c.fillRect(20, 44, 24, 12); c.fillStyle = 'rgba(200,210,200,.35)'; c.beginPath(); c.ellipse(32, 30, 11, 16, 0, 0, 7); c.fill(); if (F('lampLit')) { c.fillStyle = '#ffb347'; c.beginPath(); c.ellipse(32, 32, 3, 7, 0, 0, 7); c.fill(); } break;
    case 'knife': c.fillStyle = '#9a9a96'; c.beginPath(); c.moveTo(10, 40); c.lineTo(42, 22); c.lineTo(44, 28); c.lineTo(14, 44); c.fill(); c.fillStyle = '#3a2412'; c.fillRect(42, 20, 14, 8); break;
    case 'key_cellar': case 'key_dinh': c.strokeStyle = id === 'key_dinh' ? '#b08a3a' : '#7a5a3a'; c.lineWidth = 4; c.beginPath(); c.arc(20, 32, 9, 0, 7); c.stroke(); L(29, 32, 54, 32); L(46, 32, 46, 40); L(52, 32, 52, 40); break;
    case 'incense': c.strokeStyle = '#7a3a14'; c.lineWidth = 2; for (let i = 0; i < 7; i++) L(26 + i * 2, 56, 22 + i * 3.5, 10); c.fillStyle = '#c42'; c.fillRect(24, 40, 18, 5); break;
    case 'salt': c.fillStyle = '#4a4a44'; c.beginPath(); c.ellipse(32, 38, 16, 16, 0, 0, 7); c.fill(); c.fillStyle = '#ddd'; for (let i = 0; i < 9; i++) c.fillRect(22 + (i * 7) % 20, 24 + (i * 5) % 8, 3, 3); break;
    case 'ladder': c.strokeStyle = '#8a6a3a'; L(20, 58, 24, 6); L(44, 58, 40, 6); for (let i = 1; i < 6; i++) L(21 + i * .6, 58 - i * 9, 43 - i * .6, 58 - i * 9); break;
    case 'diary': c.fillStyle = '#4a3a5a'; c.fillRect(14, 12, 36, 42); c.fillStyle = '#c9c0a8'; c.fillRect(46, 14, 4, 38); break;
    case 'register': c.fillStyle = '#6a1a12'; c.fillRect(12, 14, 40, 38); c.fillStyle = '#c9b070'; c.fillRect(20, 24, 24, 4); break;
    case 'pin': c.strokeStyle = '#a8a8a0'; c.lineWidth = 2; L(14, 54, 44, 18); c.beginPath(); c.arc(48, 14, 7, .6, 4.2); c.stroke(); break;
    case 'photo': c.fillStyle = '#9a9080'; c.fillRect(14, 12, 36, 42); c.fillStyle = '#2a2622'; c.fillRect(18, 16, 28, 30); c.fillStyle = '#9a9080'; c.beginPath(); c.arc(32, 26, 5, 0, 7); c.fill(); c.fillRect(28, 31, 8, 12); break;
    case 'bell': c.fillStyle = '#8a6a22'; c.beginPath(); c.moveTo(16, 48); c.quadraticCurveTo(18, 14, 32, 14); c.quadraticCurveTo(46, 14, 48, 48); c.fill(); c.beginPath(); c.arc(32, 52, 4, 0, 7); c.fill(); break;
    case 'camera': c.fillStyle = '#2a2a2a'; c.fillRect(10, 22, 44, 28); c.fillStyle = '#555'; c.beginPath(); c.arc(32, 36, 10, 0, 7); c.fill(); c.fillStyle = '#123'; c.beginPath(); c.arc(32, 36, 6, 0, 7); c.fill(); break;
    case 'oil': c.fillStyle = '#5a3216'; c.fillRect(16, 20, 32, 36); c.fillStyle = '#2a1a0a'; c.fillRect(22, 12, 10, 10); break;
    case 'shoes': c.fillStyle = '#0f8a5f'; c.fillRect(8, 8, 48, 48); c.fillStyle = '#f59e0b'; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(32, 20 + i * 13, 18, 6, 0, 0, 7); c.fill(); } c.fillStyle = '#fff'; c.font = 'bold 11px sans-serif'; c.fillText('SALE', 17, 58); break;
    case 'shoe': c.fillStyle = '#6a5a4a'; c.beginPath(); c.ellipse(32, 40, 20, 9, 0, 0, 7); c.fill(); c.fillRect(14, 28, 14, 12); break;
  }
}

// ---------------- Tương tác ----------------
async function combine(a, b) {
  const pair = [a, b].sort().join('+');
  if (pair === 'lamp+matches') {
    if (F('lampLit')) return say('Duy', 'Đèn đang cháy rồi.');
    AU.sfx.match(); setF('lampLit'); renderInv(); await say('Duy', 'Que thứ ba mới cháy. Đèn dầu sáng lên. Đỡ hơn nhiều rồi.'); return;
  }
  if (pair === 'incense+matches') return say('Duy', 'Thắp nhang thì phải có chỗ mà cắm. Không thắp suông được.');
  if (pair === 'photo+pin') return say('Duy', 'Cây trâm trong ảnh, trên tóc cô bé… chính là cây trâm này.');
  if (pair === 'matches+oil') return say('Duy', 'Không. Chưa đến mức đó. Chưa.');
  if (pair === 'photo+shoe') return say('Duy', 'Chiếc giày trong ảnh. Cô bé đi đúng đôi giày này.');
  return say('Duy', 'Không ghép được.');
}
async function takeShard(i) {
  S.shards.push(i); AU.sfx.bell();
  await new Promise(res => {
    const box = modal(`<h3>Mảnh ký ức ${S.shards.length}/7</h3><div class="paper memory">${SHARDS[i].text.split('\n').map(l => `<p>${l}</p>`).join('')}</div><button class="btn">…</button>`, 'note mem');
    box.querySelector('.btn').onclick = () => { closeModal(); res(); };
  });
  if (S.shards.length === 7) await say('Duy', 'Mình đã thấy hết rồi. Tất cả những gì cô bé muốn ai đó nhìn thấy.');
  save();
}
async function talk(k) {
  const L = {
    khang: () => S.fr.khang === 'saved' ? 'Bọn nó không có bóng, Duy. Tao soi đèn vào rồi. Không một cái bóng nào.'
      : S.fr.tung === 'missing' ? 'Tùng chỉ ra nhà xí thôi mà… Mày ra sân tìm đi, tao ở đây canh hai đứa con gái.'
        : S.act >= 2 ? 'Làng này không có một con chó. Mày để ý không? Không chó, không gà, không trẻ con. Sáng ra là tao đi, dù có phải cõng xe.'
          : 'Sáng mai tao đi bộ ra đầu đèo tìm sóng. Đêm nay cứ ngủ đã. Mà mày đừng có lang thang.',
    vy: () => S.fr.vy === 'saved' ? 'Tớ mơ thấy một con bé. Nó bảo tớ đứng giữ chỗ cho nó một lát. Nó lạnh lắm, Duy. Nó bảo không ai gọi nó về ăn cơm cả.'
      : S.act === 0 ? 'Duy, cậu có để ý không? Bà cụ không chớp mắt lần nào. Mà lúc nãy bà hát ru trong buồng, bài gì có con cá với con cò ấy.'
        : S.act === 1 ? 'Tớ nghe tiếng gì đó dưới gầm sàn bếp… Như ai đó gõ từ dưới đất lên.'
          : 'Đừng bỏ tớ lại một mình nhé. Hứa đi.',
    tung: () => S.fr.tung === 'saved' ? 'Tao không đùa nữa đâu. Thề. Lúc ở dưới hầm, có người cứ đếm: hai mươi sáu, hai mươi sáu… rồi chỉ vào tao: hai mươi bảy.'
      : 'Cơm ngon mà sao bà cụ không ăn miếng nào nhỉ? Thôi kệ, tao ăn luôn phần bà rồi.',
    my: () => S.fr.my === 'saved' ? 'Trong máy có ảnh tớ không chụp. Một ngôi mộ nhỏ… Tớ đã đứng ở đó bao lâu vậy?'
      : S.act >= 1 ? 'Có ai đó cứ gọi tên tớ ngoài cửa sổ. Rất nhỏ. Cậu có nghe không?'
        : 'Tớ chụp mấy tấm ở cổng làng. Máy cứ tự lấy nét vào một chỗ không có ai.',
  };
  await say(FN[k], L[k]());
}
async function shoePile() {
  if (has('shoes')) return say('Duy', 'Chỗ này giờ chỉ còn mấy chiếc lẻ đôi. Hàng đẹp mình gom hết rồi.');
  const n = (S.f.shoeN || 0) + 1; setF('shoeN', n);
  const L = [
    'Giày thể thao, dép tổ ong, ủng cao su, cả giày cao gót. Có đôi còn dán mác. Bao nhiêu người đã ngủ nhờ ở nhà này?',
    'Đôi này size 42. Còn mới tới tám chín phần.',
    'Đôi này còn nguyên mác giá. Tiếc thật.',
    'Bốn mươi bảy đôi. Mình vừa đếm. Sao mình lại đếm nhỉ.',
  ];
  if (n <= L.length) return say('Duy', L[n - 1]);
  AU.sfx.cash(); give('shoes', true);
  await say('Duy', '…Khoan đã.');
  await say('Duy', 'Trong đầu mình vừa lóe lên một ý tưởng không hợp hoàn cảnh chút nào.');
  await say('Duy', 'Người ta hay nói chợ ma họp lúc nửa đêm. Làng này thì đầy người đứng không… Nửa đêm mình ra đường làng thử xem.');
  toast('Nhận được: Lô giày cũ còn mác (47 đôi)');
}
async function remarketStall() {
  if (S.t < 240) return say('Duy', 'Giờ này mà bày hàng thì ai mua. Mấy bác vẫn đứng quay mặt vào tường. Phải đợi nửa đêm, giờ chợ ma họp.');
  AU.sfx.cash();
  const r = await choose('Đã quá nửa đêm. Người làng vẫn đứng im… nhưng hình như họ đang liếc nhìn lô giày. Trải chiếu bán hàng luôn?', ['Mở sạp!', 'Thôi, để sau']);
  if (r === 0) return showEnding('e14');
}
async function btDoor() {
  if (F('btOpen')) return goto('btroom');
  if (!F('btOut')) { AU.sfx.whisper(); return say('Duy', 'Bên trong có tiếng nhai trầu bỏm bẻm, và tiếng ai đó hát ru rất khẽ. Bà Tư đang ở trong.'); }
  const r = await lockUI({ title: 'Ổ khóa số trên cửa buồng', hint: S.glasses ? 'Trên khung cửa có khắc mấy chữ: "Ngày con đi".' : '(Có chữ khắc trên khung cửa, nhưng nhòe quá.)', opts: '0123456789'.split(''), n: 4 });
  if (!r) return;
  if (r.join('') === '1507') { setF('btOpen'); AU.sfx.unlock(); await say('Duy', 'Cạch. Ổ khóa bật ra.'); return goto('btroom'); }
  AU.sfx.lockFail(); await say('Duy', 'Không đúng.');
}
async function riceJar() {
  if (has('key_cellar') || F('trapOpen')) return say('Duy', 'Chỉ còn gạo. Gạo mốc meo, có mùi bùn.');
  if (!F('rice1')) { setF('rice1'); AU.sfx.rat(); shake = 8; return say('Duy', 'Thò tay vào chum gạo… có thứ gì vừa chạy qua kẽ tay! Chuột. Chắc là chuột. Ở dưới đáy hình như có gì cứng.'); }
  give('key_cellar'); await say('Duy', 'Đáy chum có một chiếc chìa khóa gỉ, lạnh ngắt.');
}
async function trapdoor() {
  if (!F('matMoved')) { setF('matMoved'); AU.sfx.creak(); return say('Duy', 'Lật chiếc chiếu lên. Bên dưới có một cửa sập gỗ, khóa bằng ổ khóa gỉ.' + (S.fr.tung === 'missing' ? ' Có tiếng ai đó rên khe khẽ dưới đó.' : '')); }
  if (!F('trapOpen')) return say('Duy', 'Cửa sập bị khóa. Ổ khóa gỉ sét, nhưng vẫn chắc.');
  return goto('cellar');
}
async function rescueTung() {
  if (S.fr.tung !== 'missing') return;
  S.fr.tung = 'saved'; AU.sfx.pick();
  await say('Duy', 'Cắt được rồi! Đi, Tùng!');
  await say('Tùng', 'Có… có người kéo chân tao xuống. Tay nó lạnh như nước giếng. Nó bảo "chưa tới giờ".');
  await say('Tùng', 'Tao về buồng với mọi người. Mày… mày cẩn thận.');
  toast('Đã cứu Tùng.'); checkpoint();
}
async function chestLock() {
  if (F('chestOpen')) return say('Duy', 'Rương đã trống. Chỉ còn mùi long não và mấy sợi tóc dài.');
  const r = await lockUI({ title: 'Rương gỗ', hint: S.glasses ? 'Bốn vòng xoay khắc hình. Trên nắp rương khắc: "Hát cho con nghe."' : '(Nắp rương có chữ, nhưng nhòe.)', opts: ['CÁ', 'CÒ', 'RÙA', 'TRĂNG', 'RẮN', 'HOA'], n: 4 });
  if (!r) return;
  if (r.join(' ') === 'CÁ CÒ RÙA TRĂNG') {
    setF('chestOpen'); AU.sfx.unlock(); give('pin', true); give('photo', true);
    await say('Duy', 'Nắp rương bật mở. Trong lớp khăn tang có một cây trâm bạc và một tấm ảnh cũ.');
    await say('Duy', 'Cây trâm lạnh dần trong tay mình. Như thể nó muốn về một nơi nào đó.');
    return;
  }
  AU.sfx.lockFail(); await say('Duy', 'Không mở. Từ trong rương có tiếng gõ nhẹ đáp lại.');
}
async function outhouse() {
  if (S.fr.tung === 'ok') return say('Duy', 'Nhà xí bằng tre, mùi ẩm mốc. Trên vách có ai đó vạch đúng hai mươi sáu vạch.');
  if (!F('outhouse')) {
    setF('outhouse'); AU.sfx.door(); await wait(500);
    await scare('drown');
    await say('Duy', 'Không có ai. Chỉ có điện thoại của Tùng nằm úp dưới đất, đèn pin vẫn sáng.');
    if (S.fr.tung === 'missing') await say('Duy', 'Trên nền đất bùn có một vệt kéo lê dài… dẫn về phía cửa sau của bếp.');
    return;
  }
  await say('Duy', S.fr.tung === 'missing' ? 'Vệt kéo lê dẫn về cửa bếp. Tùng ở đâu đó dưới bếp.' : 'Mình không muốn mở cửa này thêm lần nào nữa.');
}
async function villager() {
  if (S.act >= 2 && !F('vilMicro')) { setF('vilMicro'); micro('villager'); }
  await say('Duy', S.glasses ? 'Một người đứng trước hiên, quay mặt vào tường. Gọi thế nào cũng không thưa.' : 'Không kính, mình thấy họ… ướt. Nước nhỏ tong tong thành vũng dưới chân.');
}
async function gateClick() {
  if (!F('gateOpen')) return say('Duy', S.started && S.t > 60 ? 'Cổng tre không có then cài, nhưng không chịu nhúc nhích. Như có ai đó tì vào từ phía bên kia.' : 'Cổng tre khép hờ. Bà Tư dặn chưa gà gáy thì đừng ra khỏi cổng.');
  const r = await choose('Cổng làng đã mở. Ngoài kia sương trắng xóa. Bỏ chạy ngay bây giờ, một mình?', ['Chạy', 'Ở lại']);
  if (r === 0) return showEnding('e11');
}
async function wellLook() {
  if (F('pinBack')) return say('Duy', 'Mặt nước giếng lặng như gương. Lần đầu tiên, nó không đáng sợ.');
  if (!S.glasses) {
    if (S.act >= 1 && !F('wellScare')) { setF('wellScare'); await say('Duy', 'Dưới mặt nước có gì đó sáng mờ…'); await scare('girl'); await say('Duy', 'Một gương mặt dưới mặt nước. Nó đang nhìn lên. Nó biết mình nhìn thấy nó.'); return; }
    return say('Duy', 'Không kính, mình thấy dưới đáy giếng có một hình người nhỏ, ngửa mặt lên, như đang chờ ai gọi.');
  }
  await say('Duy', 'Tối đen. Mùi bùn và mùi nhang. Thả một hòn sỏi xuống, rất lâu sau mới nghe tiếng.');
}
async function returnPin() {
  drop('pin'); setF('pinBack'); AU.sfx.drip();
  await say('Duy', 'Thả cây trâm bạc xuống giếng. Rất lâu sau mới có tiếng "tõm".');
  AU.sfx.sob();
  await say('???', '…của con. Cảm ơn.');
  toast('Cô bé đã nhận lại cây trâm.');
}
async function bucket() {
  if (!F('bucket')) { setF('bucket'); AU.sfx.creak(); give('shoe'); return say('Duy', 'Quay ròng rọc kéo gàu lên. Trong gàu có một chiếc giày vải trẻ con, ướt sũng.'); }
  await say('Duy', 'Gàu chỉ toàn nước đục, và mấy sợi tóc dài quấn quanh quai.');
}
async function vyClick() {
  if (F('vyBell')) return say('Vy', '…Duy? Tớ… đang ở đâu thế này… lạnh quá…');
  AU.sfx.whisper();
  await say('Vy', '(Giọng một đứa con nít) Chị ơi, giếng lạnh lắm. Chị đứng giữ chỗ cho em một lát nhé.');
  await say('Duy', 'Vy đứng trên thành giếng, quay lưng lại. Không dám kéo mạnh, cô ấy sẽ ngã xuống mất.');
}
async function vyBell() {
  setF('vyBell'); AU.sfx.bell();
  await say('Duy', 'Tiếng chuông ngân dài. Vy khựng lại, đầu nghiêng sang một bên như đang lắng nghe.');
  await say('Vy', '…Duy…? (Giọng cô ấy run, nửa của mình, nửa của ai khác)');
}
async function vySalt() {
  if (!F('vyBell')) { await scare('vy'); await say('Duy', 'Vy quay phắt lại. Mắt đen kịt từ tròng này sang tròng kia. Nắm muối rơi xuống đất, cháy xèo như rơi vào chảo dầu. Cô ấy chưa đủ tỉnh để thứ này có tác dụng.'); return; }
  S.fr.vy = 'saved'; AU.sfx.sob();
  await say('Duy', 'Rắc muối lên vai Vy. Cô ấy ngã ngửa ra sau, vào tay mình. Ấm. Là Vy thật.');
  await say('Vy', 'Tớ mơ thấy một con bé… nó lạnh lắm, Duy ạ.');
  toast('Đã cứu Vy.'); checkpoint();
}
async function shrineIncense() {
  if (F('bellFree')) return say('Duy', 'Nhang đã cháy rồi.');
  if (!has('matches')) return say('Duy', 'Cần lửa để thắp nhang.');
  AU.sfx.match(); setF('bellFree');
  await say('Duy', 'Cắm ba nén nhang vào bát. Khói bay thẳng lên. Sợi dây thừng buộc chuông đồng tự đứt từ lúc nào không biết.');
}
async function graveClick(i) {
  if (!S.glasses && i !== 3) return say('Duy', 'Chữ trên bia nhòe hết.');
  const t = [
    'Đinh Văn Hòa, 1921 - 1964. Bia nứt đôi. Ai đó đặt ở chân mộ một chiếc lược gỗ trẻ con.',
    'Nguyễn Văn Cả, 1910 - 1964. Mộ thầy cúng. Bát hương đầy nhang mới cắm.',
    'Lò Thị Mây, 1930 - 1961. Mất trước trận lũ ba năm. Có ai đó vạch lên bia: "mẹ".',
    'Ngôi mộ nhỏ, không tên, không bát hương. Một bông hoa trắng cắm ngược đầu. Có lẽ chưa ai từng thắp cho nó một nén nhang.',
    'Hà Văn Sinh, 1940 - 1964. Cỏ mọc kín.',
  ];
  await say('Duy', t[i]);
}
async function graveIncense(i) {
  if (!has('matches')) return say('Duy', 'Cần lửa để thắp nhang.');
  if (i !== 3) {
    if (!F('wrongG' + i)) { setF('wrongG' + i); AU.sfx.match(); await wait(400); await scare('villager'); }
    return say('Duy', 'Nhang vừa cắm xuống đã tắt phụt. Ngôi mộ này không nhận nhang của mình.');
  }
  if (F('graveLit')) return say('Duy', 'Nhang trên ngôi mộ nhỏ vẫn cháy đều.');
  AU.sfx.match(); setF('graveLit');
  await say('Duy', 'Cắm ba nén nhang lên ngôi mộ nhỏ. Khói cuộn lại thành hình một đứa trẻ… nó giơ tay chỉ về phía cây gạo.');
  if (S.fr.my === 'missing') { AU.sfx.whisper(); await say('Duy', 'Dưới gốc gạo… là My! Cô ấy đứng im, mặt áp vào thân cây.'); }
}
async function rescueMy() {
  if (S.fr.my !== 'missing') return;
  AU.sfx.camera(); flash = 1.2; setF('cameraUsed'); drop('camera');
  await wait(600);
  S.fr.my = 'saved';
  await say('My', 'A! …Duy? Sao tớ lại ở đây? Ai vừa chụp ảnh tớ vậy?');
  await say('Duy', 'Về buồng đã. Đừng nghe ai gọi tên cậu nữa.');
  toast('Đã cứu My.'); checkpoint();
}
async function cageClick() {
  if (S.fr.khang === 'lost') return say('Duy', 'Lồng mở toang. Trên sàn là chiếc đồng hồ của Khang, kim dừng ở 3 giờ 30.');
  if (S.fr.khang !== 'missing') return say('Duy', F('cageOpen') ? 'Lồng đã mở.' : 'Lồng gỗ to, khóa bằng ổ khóa ba số. Đủ chỗ nhốt một người lớn. Sàn lồng có vết móng tay cào.');
  await say('Khang', 'Duy! Ổ khóa số, ba số. Tao thử mãi không được. Nhanh lên, bọn nó đứng ngoài kia nhìn tao suốt.');
  const r = await lockUI({ title: 'Ổ khóa ba số', hint: S.glasses ? 'Tấm bảng gỗ phía trên: "Chỉ đếm những người ở lại."' : '(Có tấm bảng gỗ phía trên, nhưng nhòe quá.)', opts: '0123456789'.split(''), n: 3 });
  if (!r) return;
  if (r.join('') === '026') {
    setF('cageOpen'); AU.sfx.unlock(); S.fr.khang = 'saved';
    await say('Khang', 'Ra rồi! Mẹ kiếp… Duy, bọn họ không có bóng. Tao soi đèn vào rồi. Không một cái bóng nào.');
    await say('Khang', 'Tao về buồng với mọi người. Mày đi đâu thì nhớ quay về.');
    toast('Đã cứu Khang.'); checkpoint(); return;
  }
  AU.sfx.lockFail(); await say('Duy', 'Không đúng. Bên ngoài, ai đó khúc khích cười.');
}

// ---------------- Sự kiện theo giờ ----------------
async function setAct(n) { S.act = n; checkpoint(); await banner(ACTS[n].split(' · ')[1], ACTS[n].split(' · ')[0] + ' · ' + clockStr()); }
async function patrolStart() {
  S.patrol = { left: 45000, total: 45000 };
  checkpoint();
  AU.sfx.clog(8); AU.setHeart(true, 96);
  await say('', 'Lộc cộc. Lộc cộc. Tiếng guốc gỗ ngoài sân. Bà Tư đang đi kiểm tra buồng khách.');
  await say('Duy', 'Phải về Buồng khách. Ngay.');
}
async function patrolCheck() {
  AU.setHeart(false); AU.sfx.clog(5);
  if (S.room === 'guest') {
    AU.sfx.creak();
    await say('', 'Cánh cửa buồng khách hé ra. Ánh đèn lồng đỏ hắt lên những gương mặt đang giả vờ ngủ. Bà Tư đứng đó rất lâu.');
    const miss = Object.keys(S.fr).filter(k => !alive(k));
    if (miss.length) await say('Bà Tư', 'Thiếu một đứa à… Không sao. Giếng biết đường tìm.');
    else await say('Bà Tư', 'Ngủ ngon nhé, các cháu.');
    await say('', 'Tiếng guốc xa dần.');
    save(); return;
  }
  await scare('old');
  await gameOver('Bà Tư tìm thấy bạn ngoài buồng khách. "Khách thì phải nằm yên trong buồng chứ cháu."');
}
async function callName(voice) {
  checkpoint();
  AU.sfx.whisper(); await wait(800);
  const r = await choose(`Từ ngoài bóng tối, ${voice} gọi rất khẽ: "Duy ơi… Duy ơi…"`, ['Thưa', 'Im lặng']);
  if (r === 0) { await say('Duy', 'Ơi—'); await scare('girl'); return gameOver('Bạn đã thưa. Bà Tư dặn rồi: ai gọi tên thì đừng có thưa.'); }
  await say('', 'Tiếng gọi lặp lại thêm ba lần. Rồi im. Ở đâu đó có tiếng thở dài rất gần.');
}

const EVENTS = [
  { id: 'bowl', t: 30, fn: async () => { AU.sfx.knock(3); if (S.room === 'guest') await say('', 'Có tiếng gõ cửa buồng. Không ai ra mở. Lát sau, Khang hé cửa: trên ngưỡng có một bát cơm cắm đôi đũa thẳng đứng.'); } },
  { id: 'lullaby', t: 80, fn: async () => { if (['main', 'guest', 'kitchen'].includes(S.room)) { AU.sfx.whisper(); await say('Bà Tư', '(Từ trong buồng, hát rất khẽ) …Con cá lội giếng sâu… con cò bay qua đầu… con rùa nằm đáy nước… vầng trăng rơi xuống sau…'); } } },
  { id: 'tung', t: 120, fn: evTung },
  { id: 'p1', t: 180, fn: patrolStart },
  { id: 'call1', t: 210, fn: () => callName('một giọng đàn bà') },
  { id: 'my', t: 240, fn: evMy },
  { id: 'tungDL', t: 270, fn: async () => { if (S.fr.tung !== 'missing') return; S.fr.tung = 'lost'; AU.sfx.splash(); await say('', 'Từ phía giếng làng vọng lại một tiếng "ùm". Rồi im lặng rất lâu.'); toast('Tùng đã không trở về.'); } },
  { id: 'p2', t: 300, fn: patrolStart },
  { id: 'khang', t: 330, fn: evKhang },
  { id: 'vy', t: 360, fn: evVy },
  { id: 'myDL', t: 362, fn: async () => { if (S.fr.my !== 'missing') return; S.fr.my = 'lost'; AU.sfx.camera(); await say('', 'Ngoài nghĩa địa, ánh đèn flash lóe lên một lần. Rồi tắt.'); toast('My đã không trở về.'); } },
  { id: 'call2', t: 395, fn: () => callName(alive('vy') ? 'giọng mẹ bạn' : 'giọng Vy') },
  { id: 'p3', t: 420, fn: patrolStart },
  { id: 'khangDL', t: 450, fn: async () => { if (S.fr.khang !== 'missing') return; S.fr.khang = 'lost'; AU.sfx.thud(); await wait(400); AU.sfx.thud(); await say('', 'Từ phía đình làng, tiếng trống dồn ba hồi. Rồi im bặt.'); toast('Khang đã không trở về.'); } },
  { id: 'vyDL', t: 452, fn: async () => { if (S.fr.vy !== 'possessed') return; S.fr.vy = 'lost'; AU.sfx.splash(); if (S.room === 'well') { await scare('vy'); await say('', 'Vy ngả người ra sau. Bạn lao tới, chỉ kịp chạm vào gấu áo.'); } else await say('', 'Tiếng "ùm" từ phía giếng. Chuông đồng ở miếu tự ngân lên một hồi dài.'); toast('Vy đã không trở về.'); } },
  { id: 'dawn', t: 480, fn: evDawn },
  { id: 'ritual', t: RITUAL_T, fn: ritual },
];
async function evTung() {
  setF('btOut');
  await setAct(1);
  S.fr.tung = 'missing';
  if (S.room === 'guest') await say('', 'Tùng cầm điện thoại ra nhà xí ngoài sân đã được một lúc lâu.');
  AU.sfx.sting();
  await say('', 'Từ ngoài sân vọng vào một tiếng hét. Ngắn. Rồi im bặt.');
  if (S.room === 'guest') { await say('Khang', 'Tùng? …TÙNG!'); await say('Vy', 'Duy… cậu ra sân xem đi. Tớ không dám.'); }
  AU.sfx.clog(6);
  await say('', 'Cùng lúc đó, có tiếng guốc gỗ đi ra cổng. Bà Tư xách đèn lồng đỏ ra ngoài. Cửa buồng bà chỉ còn một ổ khóa số.');
}
async function evMy() {
  setF('graveOpen');
  await setAct(2);
  if (S.room === 'guest' && alive('my')) {
    AU.sfx.knock(3);
    await say('', 'Cộc. Cộc. Cộc. Có ai đó gõ vào cửa sổ buồng khách.');
    setF('winFace'); await wait(900); await scare('girl'); setF('winFace', false); setF('crack');
    await say('', 'Bạn ngã ngửa, kính đập vào thành phản. Một bên mắt kính nứt.');
    S.fr.my = 'missing';
    await say('', 'Khi bạn ngồi dậy, chỗ của My trống trơn. Máy ảnh của cô ấy cũng không còn.');
    if (alive('vy')) await say('Vy', 'My bảo có người ngoài cửa sổ gọi tên cậu ấy… Tớ tưởng cậu ấy nói mơ. Cậu ấy đi về phía nghĩa địa rồi, Duy!');
  } else {
    S.fr.my = 'missing';
    await say('', 'Từ xa vọng lại tiếng My: "Ai… ai đang gọi tên tớ vậy?"');
    await say('', 'Rồi tiếng cổng sắt kẽo kẹt. Ở phía nghĩa địa, sau giếng làng.');
  }
}
async function evKhang() {
  await setAct(3);
  if (S.room === 'guest') {
    await say('Khang', 'Đủ rồi. Tao đi tìm lão trưởng thôn. Làng này phải có người chịu trách nhiệm.');
    const r = await choose('Khang đứng bật dậy, xỏ giày.', ['Giữ Khang lại', 'Để cậu ấy đi']);
    if (r === 0) await say('', 'Khang gạt tay bạn ra. "Mày cứ ở đây với bọn con gái."');
  } else if (S.room === 'dinh') {
    await say('', 'Khang xông vào đình, gào tên trưởng thôn. Từ trên xà, hàng chục chiếc áo cũ rơi xuống trùm lấy cậu ấy. Khi bạn gỡ được ra, Khang đã ở trong lồng.');
  } else {
    await say('', 'Có tiếng chân chạy ngoài đường làng. Giọng Khang: "Lão trưởng thôn đâu! Ra đây!"');
  }
  S.fr.khang = 'missing';
  AU.sfx.thud(); await wait(500); AU.sfx.thud();
  if (S.room !== 'dinh') await say('', 'Rồi tiếng trống đình. Rồi im bặt.');
}
async function evVy() {
  await setAct(4);
  if (!alive('vy')) return;
  if (S.room === 'guest') {
    await say('', 'Vy ngồi bật dậy. Cô ấy quay sang nhìn bạn…');
    await scare('vy');
    await say('', 'Vy đứng dậy, đi thẳng ra cửa. Chân không chạm đất. Không ai giữ nổi.');
  } else {
    AU.sfx.child();
    await say('', 'Có tiếng trẻ con cười khúc khích lướt qua. Và bạn biết, không hiểu sao bạn biết: Vy vừa đi ra giếng.');
  }
  S.fr.vy = 'possessed';
}
async function evDawn() {
  await setAct(5);
  setF('gateOpen'); AU.sfx.creak();
  await say('', 'Phía cổng làng có tiếng cót két dài. Cổng đã mở.');
  await say('Bà Tư', '(Giọng vọng khắp làng) Giờ Dần rồi. Nửa canh giờ nữa, mời các cháu ra giếng.');
}

// ---------------- Lễ ở giếng ----------------
async function ritual() {
  setF('ritual'); S.patrol = null; $('#patrol').classList.remove('on');
  AU.startDrone('ritual'); AU.setHeart(true, 84);
  await say('', '04:30. Tiếng mõ gõ khắp làng. Đèn lồng đỏ thắp lên ở mọi ngả.');
  await goto('well');
  await say('', 'Cả làng đứng quanh giếng. Hai mươi sáu người. Không ai có bóng.');
  const al = Object.keys(S.fr).filter(alive).map(k => FN[k]);
  if (al.length) await say('', `Phía sau bạn, ${al.join(', ')} nép sát vào nhau.`);
  else await say('', 'Phía sau bạn không còn ai.');
  await say('Bà Tư', 'Sáu mươi hai năm rồi. Đêm rằm nào giếng cũng đòi. Năm nay giếng có khách.');
  await say('Bà Tư', 'Một người xuống giếng thì cả làng được thêm một năm. Cháu đeo kính… cháu chọn đi.');
  const end = performance.now() + 90000;
  while (true) {
    const o = [];
    o.push({ t: 'Gọi tên thật của cô bé dưới giếng', fn: callTrueName });
    if (has('pin') && !F('pinBack')) o.push({ t: 'Thả cây trâm bạc xuống giếng', fn: async () => { await returnPin(); } });
    if (has('diary') && has('register')) o.push({ t: 'Đọc to cuốn nhật ký trước cả làng', fn: () => showEnding('e9').then(() => 'end') });
    if (has('oil') && has('matches')) o.push({ t: 'Tưới dầu, châm lửa đốt miếu và đình', fn: () => showEnding('e4').then(() => 'end') });
    if (S.shards.length === 7) o.push({ t: 'Tháo kính, nhìn thẳng xuống giếng', fn: () => showEnding('e12').then(() => 'end') });
    if (has('shoes')) o.push({ t: 'Trải chiếu, mở sạp bán đồ cũ ngay bên miệng giếng', fn: () => showEnding('e14').then(() => 'end') });
    o.push({ t: 'Tự mình bước xuống giếng', fn: () => showEnding('e5').then(() => 'end') });
    if (savedCount() > 0) o.push({ t: 'Đẩy một người bạn xuống giếng', fn: pushFriend });
    o.push({ t: 'Nhận chén nước giếng bà Tư mời', fn: () => showEnding('e7').then(() => 'end') });
    o.push({ t: 'Nhắm mắt, bịt tai, chờ gà gáy', fn: () => showEnding('e8').then(() => 'end') });
    const left = end - performance.now();
    if (left <= 0) { setF('loopWhy', 'time'); return showEnding('e10'); }
    const r = await choose('Bà Tư chờ. Cả làng chờ. Dưới giếng, có ai đó cũng đang chờ.', o.map(x => x.t), { timeout: left });
    if (r < 0) { setF('loopWhy', 'time'); await scare('old'); return showEnding('e10'); }
    const res = await o[r].fn();
    if (res === 'end' || S.ended) return;
  }
}
async function callTrueName() {
  const v = await askText('Gọi tên cô bé', 'Gọi cho đủ, như cha mẹ đã đặt.');
  const n = norm(v || '');
  if (n === 'dinh thi nguyet') {
    AU.sfx.bell();
    const c = savedCount();
    if (c === 4 && F('pinBack')) await showEnding('e1');
    else if (c > 0) await showEnding('e2');
    else await showEnding('e3');
    return 'end';
  }
  if (n.includes('nguyet')) {
    AU.sfx.sob();
    await say('', 'Mặt nước giếng rung lên… rồi lặng đi. Có ai đó dưới kia nghe thấy, nhưng chưa chịu thưa. Một cái tên chưa đủ. Phải gọi cả họ, như cha đã đặt.');
    return;
  }
  setF('loopWhy', 'name');
  await say('', `"${v || '…'}"`);
  await scare('girl');
  await showEnding('e10');
  return 'end';
}
async function pushFriend() {
  const ks = Object.keys(S.fr).filter(alive);
  const r = await choose('Đẩy ai?', ks.map(k => FN[k]).concat(['Không. Không làm được.']));
  if (r < 0 || r >= ks.length) return;
  setF('pushed', FN[ks[r]]);
  await showEnding('e6');
  return 'end';
}

// ---------------- Mở đầu ----------------
async function prologue() {
  S.room = 'car'; updHud(); AU.startDrone('car');
  await fadeTo(0, 1500);
  await say('', 'Rằm tháng Bảy. Đèo Khau Vọng, 19 giờ 40.');
  if (endings().includes('e10')) await say('Duy', '(Cảm giác như mình đã từng ngồi đúng chỗ này. Đúng giờ này.)');
  await say('Vy', 'Duy, đeo kính vào đi. Bác sĩ dặn rồi còn gì, mới cận cũng phải đeo.');
  await say('Duy', 'Có một độ rưỡi thôi mà. Đeo vào chóng mặt lắm.');
  toast('Phím G hoặc nút góc phải: đeo / tháo kính.');
  await say('Tùng', 'Bốn đứa đi phượt mà cho thằng vừa bị cận ngồi ghế phụ dò đường là sai từ đầu rồi.');
  await say('My', 'Im nào. Sương dày quá, tớ chẳng thấy cột cây số nào cả.');
  AU.sfx.engineDie(); shake = 10; setF('engineDead'); await wait(2200);
  await say('Khang', 'Gì vậy… Chết máy rồi.');
  await say('Khang', 'Không có sóng. Đứa nào có sóng không?');
  await say('Vy', 'Không…');
  await say('My', 'Kìa! Dưới thung lũng có ánh đèn. Đèn dầu thì phải. Có làng!');
  await say('Khang', 'Xuống xin ngủ nhờ một đêm. Sáng mai tính tiếp.');
  const after = [
    async () => { await say('Khang', 'Ở lại xe? Đêm nay xuống năm độ, xăng thì không đủ bật sưởi tới sáng.'); await say('Tùng', 'Thằng này sợ ma à?'); },
    async () => { AU.sfx.knock(3); setF('carHand'); await say('Vy', 'Duy… có ai vừa gõ vào kính xe.'); await say('My', 'Cành cây thôi. …Chắc vậy.'); await say('Khang', 'Hỏi lần nữa. Đi hay không?'); },
    async () => { await say('', 'Không ai nói gì. Bốn người bạn nhìn bạn rất lâu.'); await say('Khang', 'Được. Vậy thì cứ ngồi đây.'); setF('carMirror'); },
  ];
  const creepy = [[1 / 6, '(Khang đã thôi càu nhàu từ lúc nào.)'], [2 / 6, '(Trong xe không còn tiếng ai thở, ngoài bạn.)'], [3 / 6, '(Hơi nước trên kính đọng thành hình một bàn tay nhỏ. Ở phía ngoài.)'], [4.5 / 6, '(Dưới thung lũng, từng ngọn đèn dầu lần lượt tắt.)'], [5.5 / 6, '(Rất xa, có tiếng gà gáy.)']];
  while (true) {
    const q = 'Xuống làng xin ngủ nhờ qua đêm?';
    let iv = null;
    if (S.noCount >= 3) {
      const t0 = Date.now(); let shown = -1; const me = S;
      iv = setInterval(() => {
        if (S !== me || mode !== 'play') { clearInterval(iv); return; }
        const k = (Date.now() - t0) / SECRET_IDLE_MS;
        let idx = -1; creepy.forEach(([th], i) => { if (k >= th) idx = i; });
        if (idx !== shown && idx >= 0) { shown = idx; setDlgText(q + '\n\n' + creepy[idx][1]); AU.sfx.whisper(); }
        if (k >= 1 && forceChoice) forceChoice(-2);
      }, 1000);
    }
    const r = await choose(q, ['Vào làng', 'Không']);
    clearInterval(iv);
    if (r === -2) return secretEnding();
    if (r === 0) break;
    S.noCount++;
    if (S.noCount <= 3) await after[S.noCount - 1]();
    else await say('', pick(['Khang thở dài.', 'Vy kéo áo khoác kín cổ.', 'Tùng không đùa nữa.', 'My nhìn ra cửa sổ, không nói gì.']));
  }
  // vào làng
  await say('', 'Năm người dắt nhau xuống dốc. Sương ướt đẫm vai áo. Không ai nói gì suốt đường đi.');
  AU.startDrone('night');
  await goto('gate');
  await say('', 'Dưới gốc đa đầu làng có một bà cụ đứng sẵn, tay xách đèn lồng đỏ. Như thể đã đứng chờ từ lâu.');
  await say('Bà Tư', 'Khách lạc đường hả? Vào đi. Làng Vọng không để ai ngủ ngoài sương.');
  await say('Vy', '(Thì thầm) Sao bà ấy biết mình tới…');
  setF('dinner');
  await goto('main');
  await say('', 'Bữa cơm có canh rau dớn, cá suối kho, và một đĩa xôi trắng cắm ba nén nhang.');
  await say('Tùng', 'Xôi cắm nhang… nhà mình đang có giỗ hả bà?');
  await say('Bà Tư', 'Rằm tháng Bảy mà cháu. Cả làng giỗ chung.');
  await say('Bà Tư', 'Ở nhà bà thì nhớ ba điều. Một: đêm nay đừng ra giếng. Hai: ai gọi tên thì đừng có thưa. Ba: chưa gà gáy thì đừng ra khỏi cổng làng.');
  await say('Khang', 'Dạ, tụi cháu nhớ rồi.');
  await say('Bà Tư', '(Nhìn bạn rất lâu) Cháu đeo kính à. Mắt kém thì tốt… đỡ phải thấy nhiều.');
  await say('', 'Bà Tư không động đũa. Ăn xong, bà đưa năm người vào buồng khách rồi khép cửa buồng mình lại.');
  setF('dinner', false);
  await goto('guest');
  S.started = true; S.t = 0; S.act = 0;
  checkpoint(); save();
  await banner('Khách lạ', 'Hồi I · 20:00');
  toast('Chuột: soi đèn, bấm để xem. Esc: tạm dừng. Mở Điện thoại trong túi đồ để xem việc cần làm.');
}
async function secretEnding() {
  AU.sfx.rooster(); await wait(1500);
  await showEnding('e13');
}

// ---------------- Kết cục ----------------
function lostNames() { return Object.keys(S.fr).filter(k => !alive(k)).map(k => FN[k]); }
const ENDINGS = [
  { id: 'e1', no: 1, title: 'Bình minh trên làng Vọng', hint: 'Gọi đúng tên, trả lại trâm, không bỏ lại ai.', text: [
    'Bạn gọi: "Đinh Thị Nguyệt."',
    'Mặt nước giếng lặng như gương. Rồi một bàn tay nhỏ vươn lên khỏi miệng giếng. Không phải để kéo ai xuống, mà để vịn vào thành giếng, như một đứa trẻ trèo lên sau một buổi tắm sông.',
    'Cô bé đứng trên thành giếng. Tóc khô, áo khô, trên tóc cài cây trâm bạc có vầng trăng khuyết. Cô quay về phía bà Tư. Bà Tư quỳ xuống. Không ai nghe được hai người nói gì với nhau.',
    'Gà gáy. Ánh sáng đầu tiên chạm vào mái đình, và ngôi làng tan ra như sương: từng mái nhà, từng gương mặt, từng ngọn đèn lồng đỏ.',
    'Năm người đứng giữa một bãi cỏ lau, bên một cái giếng cạn đã lấp. Khang là người bật cười trước. Rồi Tùng. Rồi Vy khóc.',
    'Trên đường về, My cho bạn xem tấm ảnh cuối cùng trong máy. Một bé gái đứng cạnh giếng, tay vẫy chào. Lần này, cô bé có bóng.',
  ] },
  { id: 'e2', no: 2, title: 'Những người trở về', hint: 'Gọi đúng tên, nhưng không cứu được tất cả.', text: () => [
    'Bạn gọi: "Đinh Thị Nguyệt."',
    'Mặt nước giếng thôi sôi. Cô bé đứng dậy từ đáy nước, nhìn bạn rất lâu, rồi nhìn sang bà Tư. Không ai trong làng dám ngẩng đầu.',
    'Gà gáy. Ngôi làng tan ra như sương sớm. Những người còn lại đứng giữa một bãi cỏ lau, bên một cái giếng cạn đã lấp.',
    `Nhưng ${lostNames().join(', ')} không đứng đó. Tuần sau, người ta đào cái giếng cạn lên. Dưới đáy có xương của rất nhiều người, và vài món đồ còn mới.`,
    F('pinBack') ? 'Cô bé đã được gọi tên. Còn những người bạn không trở về thì không ai gọi kịp.' : 'Có một điều bạn cứ nghĩ mãi. Trước khi tan đi, cô bé đã đưa tay lên tóc, tìm một thứ không còn ở đó.',
  ] },
  { id: 'e3', no: 3, title: 'Người sống sót duy nhất', hint: 'Gọi đúng tên khi chỉ còn lại một mình.', text: [
    'Bạn gọi đúng tên cô bé. Giếng im lặng. Làng tan đi khi gà gáy.',
    'Bạn đứng một mình giữa bãi cỏ lau. Bốn chiếc ba lô nằm dưới chân, ướt sũng.',
    'Ở bệnh viện huyện, người ta hỏi bạn bốn người kia đâu. Bạn kể. Không ai tin.',
    'Mỗi đêm rằm tháng Bảy sau đó, điện thoại của bạn nhận được bốn cuộc gọi nhỡ, từ bốn số máy đã khóa từ lâu.',
    'Bạn không bao giờ nghe máy. Bà Tư đã dặn: ai gọi tên thì đừng có thưa.',
  ] },
  { id: 'e4', no: 4, title: 'Làng cháy', hint: 'Lửa.', text: [
    'Dầu hỏa thấm vào mái tranh. Que diêm ẩm quẹt đến lần thứ ba thì cháy.',
    'Lửa bén từ miếu sang đình, từ đình sang từng mái nhà. Người làng không chạy. Họ đứng yên trong lửa, quay mặt nhìn bạn, và không ai cháy cả.',
    'Chỉ có giếng là không cháy. Nước giếng thì không bao giờ cháy.',
    'Bạn chạy ra cổng cùng những người còn lại. Cổng mở. Chiếc xe trên đèo nổ máy ngay lần đầu.',
    'Trong gương chiếu hậu, giữa cột khói đen, một bé gái đứng nhìn theo. Cô bé vẫn chưa có tên.',
    'Từ đêm đó, trong xe của bạn lúc nào cũng có tiếng nước nhỏ giọt.',
  ] },
  { id: 'e5', no: 5, title: 'Người thế thân', hint: 'Một người xuống giếng.', text: [
    'Bạn bước lên thành giếng. Bà Tư mỉm cười, lần đầu tiên để lộ hàm răng đen bóng.',
    'Nước lạnh hơn bạn tưởng. Lạnh đến mức không còn thấy lạnh.',
    'Dưới đáy giếng, một bàn tay nhỏ nắm lấy tay bạn. Cô bé không kéo bạn xuống sâu hơn. Cô bé chỉ ngồi cạnh bạn, như hai đứa trẻ trốn mưa.',
    'Trên kia, gà gáy. Cổng làng mở. Bạn nghe tiếng bạn bè gọi tên mình suốt con dốc.',
    'Bạn không thưa. Bà Tư dặn rồi.',
  ] },
  { id: 'e6', no: 6, title: 'Kẻ phản bội', hint: 'Một người khác xuống giếng.', text: () => [
    `Bạn đẩy ${F('pushed')}.`,
    `${F('pushed')} không kịp kêu. Chỉ có ánh mắt, ngoái lại một lần, không hiểu.`,
    'Cả làng cúi đầu. Bà Tư nói khẽ: "Thêm một năm." Cổng làng mở ra.',
    'Những người còn lại không nói với bạn một lời nào suốt đường về. Sau này cũng vậy.',
    `Mỗi lần bạn mở vòi nước, mỗi lần cúi xuống bồn rửa mặt, có tiếng ${F('pushed')} rất khẽ vọng lên từ đường ống: "Duy ơi. Ở dưới này lạnh lắm."`,
  ] },
  { id: 'e7', no: 7, title: 'Chén nước giếng', hint: 'Uống.', text: [
    'Nước giếng trong chén sứ trong vắt. Không mùi, không vị.',
    'Uống xong, bạn thấy ấm. Lần đầu tiên trong đêm, bạn thấy ấm.',
    'Bà Tư xoa đầu bạn: "Ngoan. Giờ thì con là người làng rồi."',
    'Bạn không nhớ bạn bè mình rời đi lúc nào. Bạn không nhớ tên họ. Rồi bạn không nhớ tên mình.',
    'Rằm tháng Bảy năm sau, có một chiếc xe chết máy trên đèo Khau Vọng. Người đứng chờ dưới gốc đa đầu làng, tay xách đèn lồng đỏ, là bạn.',
    '"Khách lạc đường hả? Vào đi. Làng Vọng không để ai ngủ ngoài sương."',
  ] },
  { id: 'e8', no: 8, title: 'Nhắm mắt', hint: 'Nhắm mắt lại.', text: [
    'Bạn tháo kính, nhắm chặt mắt, bịt tai. Bạn đếm.',
    'Có tiếng ai đó gọi tên bạn. Rồi tiếng Vy, tiếng Khang. Rồi tiếng một đứa trẻ. Bạn không thưa.',
    'Khi mở mắt, bạn đang nằm trong bệnh viện huyện. Người ta nói bạn được tìm thấy ngồi một mình trên bãi cỏ lau, sau ba ngày mất tích.',
    'Không ai tìm thấy những người còn lại. Không ai tìm thấy ngôi làng nào cả.',
    'Bác sĩ đưa bạn một cặp kính mới: "Độ cận tăng rồi đấy. Phải đeo thường xuyên."',
    'Bạn đeo vào, nhìn lên tấm gương trong phòng bệnh. Sau lưng bạn, một bé gái tóc ướt đang đứng chờ. Cô bé vẫn đang chờ ai đó gọi mình.',
  ] },
  { id: 'e9', no: 9, title: 'Tội của bà Tư', hint: 'Sự thật được đọc to.', text: [
    'Bạn mở cuốn nhật ký và đọc to từng trang trước cả làng.',
    '"…Tôi tự tay chải tóc cho con bé. Tôi tháo cây trâm bạc của mẹ nó ra, cất đi…"',
    'Người làng lần lượt ngẩng đầu. Sáu mươi hai năm, họ tưởng mình chết vì giếng giận. Giờ họ biết: họ chết trong lúc đang im lặng.',
    'Bà Tư lùi dần đến sát miệng giếng. Không ai đẩy bà. Chỉ là không ai chìa tay ra.',
    'Gà gáy. Làng tan thành sương. Bạn đưa những người còn lại ra khỏi cổng.',
    'Nhưng không ai gọi tên cô bé dưới giếng. Rằm tháng Bảy năm sau, trên đèo Khau Vọng, sương vẫn xuống dày như sữa.',
  ] },
  { id: 'e10', no: 10, title: 'Vòng lặp', hint: 'Gọi sai tên, hoặc chần chừ.', text: () => [
    F('loopWhy') === 'time' ? 'Bạn chần chừ quá lâu. Bà Tư thở dài: "Thì để giếng tự chọn vậy."' : 'Mặt nước giếng sôi lên. Một tiếng thét, không phải tiếng người. Đó không phải tên cô bé.',
    'Mọi thứ tối sầm.',
    '…',
    '"Duy, đeo kính vào đi. Bác sĩ dặn rồi còn gì."',
    'Bạn đang ngồi trong xe. Đèo Khau Vọng, 19 giờ 40. Sương dày đặc. Động cơ ho lên một tiếng rồi tắt. Dưới thung lũng có ánh đèn dầu.',
    'Lần này, bạn nhớ.',
  ] },
  { id: 'e11', no: 11, title: 'Lạc trong sương', hint: 'Chạy.', text: [
    'Bạn chạy. Không ngoái lại.',
    'Sương trắng đến mức không thấy bàn tay mình. Con dốc dài mãi, dài hơn lúc xuống rất nhiều.',
    'Rồi trước mặt bạn hiện ra một cây đa, một tấm bia phủ rêu, một cánh cổng tre.',
    'Bạn quay đầu chạy hướng khác. Cây đa. Bia đá. Cổng tre.',
    'Điện thoại dừng ở 04:01. Nó dừng ở đó mãi mãi.',
    'Có lẽ bạn vẫn đang chạy. Có lẽ bạn sẽ chạy cho đến khi có ai đó gọi đúng tên bạn.',
  ] },
  { id: 'e12', no: 12, title: 'Người giữ giếng', hint: 'Nhìn bằng đôi mắt cận.', text: [
    'Bạn tháo kính ra. Thế giới nhòe đi, và cô bé hiện ra rõ hơn bao giờ hết.',
    'Bạn đã thấy cả bảy mảnh ký ức. Bạn biết cô bé sợ gì nhất. Không phải nước lạnh. Mà là ở một mình.',
    'Bạn đưa tay ra. Một bàn tay nhỏ, lạnh, nắm lấy tay bạn.',
    'Gà gáy. Người làng tan đi từng người một, như đèn dầu cạn. Bà Tư là người cuối cùng.',
    'Sáng hôm đó, người ta tìm thấy những người bạn của bạn ngủ say trong chiếc xe chết máy trên đèo. Bình an.',
    'Trong sổ đinh làng Vọng, dưới cái tên Đinh Thị Nguyệt đã được viết lại, có thêm một dòng mực mới: "Duy, ở lại giữ giếng. Từ nay không ai phải ở một mình nữa."',
  ] },
  { id: 'e13', no: 13, title: 'Không bước vào', hint: 'Kết cục bí mật.', secret: true, text: [
    'Bạn ngồi yên. Một tiếng đồng hồ. Không ai nói gì nữa.',
    'Gà gáy. Sương tan. Dưới thung lũng không có ngôi làng nào. Chỉ có một lòng hồ thủy điện mênh mông, mặt nước phẳng lặng, và ngọn một cây đa chết khô nhô lên giữa hồ.',
    'Khang ngáp dài. Tùng tỉnh dậy, càu nhàu vì đói. Vy dụi mắt. My giơ máy ảnh chụp mặt hồ lúc bình minh. Bốn người bạn của bạn, nguyên vẹn.',
    'Chiếc radio bỗng rè lên: "…làng Vọng cũ, nơi 27 người thiệt mạng trong trận lũ năm 1964, nay đã nằm dưới lòng hồ. Hằng năm vào rằm tháng Bảy, vẫn có những đoàn khách lạc đường kể rằng họ thấy ánh đèn dầu dưới thung lũng…"',
    'Xe nổ máy ngay lần đầu.',
    'Trên kính chắn gió, phía bên ngoài, có dấu một bàn tay nhỏ in trong hơi sương. Bên cạnh là một chữ viết bằng ngón tay, nét trẻ con: "cảm ơn".',
  ] },
  { id: 'e14', no: 14, bonus: true, title: 'CHÚNG TÔI LÀ REMARKET', hint: 'Ai bảo đồ cũ không có giá?', text: [
    'Duy trải tấm chiếu cói ngay cạnh miệng giếng, bày hàng ra: bốn mươi bảy đôi giày còn mác, một can dầu hỏa còn già nửa, một con búp bê vải hơi ám, và một cây đèn dầu "mới dùng đúng một đêm".',
    '"Hàng tuyển đây cô bác ơi! Đồ cũ nhưng chủ cũ… không còn dùng nữa! Mua hai đôi tặng một gàu nước giếng!"',
    'Cả làng sững lại. Hai mươi sáu con ma nhìn nhau. Rồi một bác rụt rè giơ tay: "Đôi size 40 còn không cháu?"',
    'Mười phút sau, hàng người xếp dài từ giếng ra tới đình. Ông Cả trả giá ba lần, bị từ chối ba lần, cuối cùng vẫn mua. Bà con hỏi có giao tận mộ không. Có. Miễn phí giao hàng trong bán kính một nghĩa địa.',
    'Cô bé dưới giếng ngoi lên, ngại ngùng hỏi shop có trâm bạc không. Còn đúng một cây. Cô bé chấm 5 sao: "Shop uy tín, giao nhanh, anh bán hàng dễ thương dù hơi cận."',
    'Bà Tư lẳng lặng xin đăng ký mở gian hàng riêng, tên "Đồ Cổ Bà Tư · Chính chủ từ năm 1964".',
    'Gà gáy. Không ai bị đẩy xuống giếng cả, vì cả làng còn đang bận săn sale.',
    'Khang gãi đầu: "Ủa… nãy giờ mình đang chơi game gì vậy?"',
    'Đồ cũ của bạn có thể là báu vật của người khác. Kể cả người đã khuất.',
    '<b class="rm">CHÚNG TÔI LÀ REMARKET</b>',
  ] },
];
