// Lịch âm Việt Nam (UTC+7, theo thuật toán Hồ Ngọc Đức), can chi, tiết khí, ngày giờ tốt xấu.
const L = (() => {
  const CAN = ['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
  const CHI = ['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
  const GIAP = ['Chuột','Trâu','Hổ','Mèo','Rồng','Rắn','Ngựa','Dê','Khỉ','Gà','Chó','Lợn'];
  const HANH = ['Kim','Thủy','Mộc','Hỏa','Thổ']; // i sinh i+1, i khắc i+2
  const CAN_HANH = [2,2,3,3,4,4,0,0,1,1];
  const CHI_HANH = [1,4,2,2,4,3,3,4,0,0,4,1];
  const NAP_AM = ['Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim','Sơn Đầu Hỏa','Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc','Tuyền Trung Thủy','Ốc Thượng Thổ','Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy','Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc','Bích Thượng Thổ','Kim Bạch Kim','Phú Đăng Hỏa','Thiên Hà Thủy','Đại Trạch Thổ','Thoa Xuyến Kim','Tang Đố Mộc','Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'];
  const NAP_Y = ['vàng dưới biển','lửa trong lò','gỗ rừng già','đất ven đường','vàng mũi kiếm','lửa đầu núi','nước khe suối','đất trên thành','vàng chân đèn','gỗ cây dương liễu','nước trong suối','đất trên mái nhà','lửa sấm sét','gỗ tùng bách','nước sông dài','vàng trong cát','lửa chân núi','gỗ đồng bằng','đất trên vách','vàng pha bạc','lửa ngọn đèn','nước sông Ngân','đất bãi rộng','vàng trang sức','gỗ cây dâu','nước khe lớn','đất trong cát','lửa trên trời','gỗ cây thạch lựu','nước biển lớn'];
  const TIET = ['Xuân phân','Thanh minh','Cốc vũ','Lập hạ','Tiểu mãn','Mang chủng','Hạ chí','Tiểu thử','Đại thử','Lập thu','Xử thử','Bạch lộ','Thu phân','Hàn lộ','Sương giáng','Lập đông','Tiểu tuyết','Đại tuyết','Đông chí','Tiểu hàn','Đại hàn','Lập xuân','Vũ thủy','Kinh trập'];
  const THU = ['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'];
  const mod = (a, n) => ((a % n) + n) % n;
  const INT = Math.floor, rad = Math.PI / 180;

  function jdn(d, m, y) {
    const a = INT((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return d + INT((153 * mm + 2) / 5) + 365 * yy + INT(yy / 4) - INT(yy / 100) + INT(yy / 400) - 32045;
  }
  function fromJdn(jd) {
    const a = jd + 32044, b = INT((4 * a + 3) / 146097), c = a - INT(b * 146097 / 4);
    const d = INT((4 * c + 3) / 1461), e = c - INT(1461 * d / 4), m = INT((5 * e + 2) / 153);
    return [e - INT((153 * m + 2) / 5) + 1, m + 3 - 12 * INT(m / 10), b * 100 + d - 4800 + INT(m / 10)];
  }
  function newMoon(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T;
    let j = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    j += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * rad);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const N = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    const s = x => Math.sin(x * rad);
    const C = (0.1734 - 0.000393 * T) * s(M) + 0.0021 * s(2 * M) - 0.4068 * s(N) + 0.0161 * s(2 * N) - 0.0004 * s(3 * N)
      + 0.0104 * s(2 * F) - 0.0051 * s(M + N) - 0.0074 * s(M - N) + 0.0004 * s(2 * F + M) - 0.0004 * s(2 * F - M)
      - 0.0006 * s(2 * F + N) + 0.0010 * s(2 * F - N) + 0.0005 * s(2 * N + M);
    const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return j + C - dt;
  }
  const nmDay = k => INT(newMoon(k) + 0.5 + 7 / 24);
  // Hoàng kinh mặt trời (độ) tại thời điểm jd (UT)
  function sun(jd) {
    const T = (jd - 2451545) / 36525, T2 = T * T;
    const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    const C = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(M * rad) + (0.019993 - 0.000101 * T) * Math.sin(2 * M * rad) + 0.00029 * Math.sin(3 * M * rad);
    const om = (125.04 - 1934.136 * T) * rad;
    return mod(L0 + C - 0.00569 - 0.00478 * Math.sin(om), 360);
  }
  const midnight = jd => jd - 0.5 - 7 / 24; // jd UT lúc 0h giờ Việt Nam
  const sunSec = jd => INT(sun(midnight(jd)) / 30);
  function month11(y) {
    const off = jdn(31, 12, y) - 2415021, k = INT(off / 29.530588853);
    const nm = nmDay(k);
    return sunSec(nm) >= 9 ? nmDay(k - 1) : nm;
  }
  function leapOff(a11) {
    const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last, i = 1, arc = sunSec(nmDay(k + 1));
    do { last = arc; i++; arc = sunSec(nmDay(k + i)); } while (arc !== last && i < 14);
    return i - 1;
  }
  const memo = new Map();
  function toLunar(d, m, y) {
    const day = jdn(d, m, y);
    if (memo.has(day)) return memo.get(day);
    const k = INT((day - 2415021.076998695) / 29.530588853);
    let ms = nmDay(k + 1);
    if (ms > day) ms = nmDay(k);
    let a11 = month11(y), b11 = a11, ly;
    if (a11 >= ms) { ly = y; a11 = month11(y - 1); } else { ly = y + 1; b11 = month11(y + 1); }
    const diff = INT((ms - a11) / 29);
    let leap = false, lm = diff + 11;
    if (b11 - a11 > 365) {
      const lo = leapOff(a11);
      if (diff >= lo) { lm = diff + 10; if (diff === lo) leap = true; }
    }
    if (lm > 12) lm -= 12;
    if (lm >= 11 && diff < 4) ly--;
    const r = { d: day - ms + 1, m: lm, y: ly, leap, jd: day, start: ms };
    memo.set(day, r);
    return r;
  }
  function toSolar(d, m, y, leap) {
    // dò từ mùng 1 các tháng quanh năm âm y
    let j = jdn(15, 1, y);
    for (let i = 0; i < 16; i++) {
      const s = fromJdn(j), l = toLunar(...s);
      if (l.y === y && l.m === m && l.leap === !!leap) {
        const r = fromJdn(l.start + d - 1), c = toLunar(...r);
        return c.d === d && c.m === m ? r : null;
      }
      j = l.start + 35; j = toLunar(...fromJdn(j)).start + 3;
    }
    return null;
  }
  const canchi = i => ({ can: mod(i, 10), chi: mod(i, 12) });
  const so60 = p => mod(6 * p.can - 5 * p.chi, 60);
  const name = p => CAN[p.can] + ' ' + CHI[p.chi];
  const yearCC = y => ({ can: mod(y + 6, 10), chi: mod(y + 8, 12) });
  const dayCC = jd => ({ can: mod(jd + 9, 10), chi: mod(jd + 1, 12) });
  const monthCC = (m, y) => ({ can: mod(y * 12 + m + 3, 10), chi: mod(m + 1, 12) });
  const hourCC = (dayCan, h) => ({ can: mod((dayCan % 5) * 2 + h, 10), chi: h });
  const nap = p => { const i = INT(so60(p) / 2); return { ten: NAP_AM[i], y: NAP_Y[i], hanh: HANH.indexOf(NAP_AM[i].split(' ').pop()) }; };
  const tietAt = jd => TIET[INT(sun(jd) / 15)];

  // ---- Ngày ----
  const TRUC = ['Kiến','Trừ','Mãn','Bình','Định','Chấp','Phá','Nguy','Thành','Thu','Khai','Bế'];
  const TU = ['Giác','Cang','Đê','Phòng','Tâm','Vĩ','Cơ','Đẩu','Ngưu','Nữ','Hư','Nguy','Thất','Bích','Khuê','Lâu','Vị','Mão','Tất','Chủy','Sâm','Tỉnh','Quỷ','Liễu','Tinh','Trương','Dực','Chẩn'];
  const TU_TOT = new Set([0,3,5,6,7,12,13,15,16,18,20,21,25,27]);
  const THAN = ['Thanh Long','Minh Đường','Thiên Hình','Chu Tước','Kim Quỹ','Kim Đường','Bạch Hổ','Ngọc Đường','Thiên Lao','Nguyên Vũ','Tư Mệnh','Câu Trận'];
  const THAN_TOT = [1,1,0,0,1,1,0,1,0,0,1,0];
  const SAT_CHU = [5,0,7,3,8,10,11,1,6,9,2,4];
  const THO_TU = [10,4,11,5,0,6,1,7,2,8,3,9];
  const VANG_VONG = [2,5,8,11,3,6,9,0,4,7,10,1];
  const DUONG_CONG = ['13-1','11-2','9-3','7-4','5-5','3-6','8-7','29-7','27-8','25-9','23-10','21-11','19-12'];
  const LUC_NHAM = [['Đại An',1,'mọi việc yên ổn, xuất hành bình an'],['Lưu Niên',0,'việc chậm trễ, dễ dây dưa giấy tờ'],['Tốc Hỷ',1,'tin vui đến nhanh, hợp gặp gỡ cầu tài'],['Xích Khẩu',0,'dễ cãi vã, nên giữ lời'],['Tiểu Cát',1,'thuận lợi, có người giúp'],['Không Vong',0,'cầu tài khó, dễ hao hụt']];
  const HY = ['Đông Bắc','Tây Bắc','Tây Nam','Nam','Đông Nam'];
  const TAI = ['Đông Nam','Đông Nam','Đông','Đông','Bắc','Nam','Tây Nam','Tây Nam','Tây','Tây Bắc'];
  const NGUYET_DUC = { 2: 2, 6: 2, 10: 2, 8: 8, 0: 8, 4: 8, 11: 0, 3: 0, 7: 0, 5: 6, 9: 6, 1: 6 };
  const THIEN_DUC = { 2: ['can',3], 3: ['chi',8], 4: ['can',8], 5: ['can',7], 6: ['chi',11], 7: ['can',0], 8: ['can',9], 9: ['chi',2], 10: ['can',2], 11: ['can',1], 0: ['chi',5], 1: ['can',6] };

  const chiRel = (a, b) => {
    const r = [], s = a + b, d = Math.abs(a - b), has = (...p) => p.some(q => (q[0] === a && q[1] === b) || (q[0] === b && q[1] === a));
    if (s === 1 || s === 13) r.push('hop6');
    if (d === 4 || d === 8) r.push('hop3');
    if (d === 6) r.push('xung');
    if (s === 7 || s === 19) r.push('hai');
    if (has([0,3],[2,5],[5,8],[2,8],[1,10],[10,7],[1,7]) || (a === b && [4,6,9,11].includes(a))) r.push('hinh');
    if (has([0,9],[6,3],[8,5],[2,11],[4,1],[10,7])) r.push('pha');
    return r;
  };
  function gioOf(dc, lunar) {
    const st = mod(dc.chi - 2, 6) * 2;
    return CHI.map((c, h) => {
      const t = mod(h - st, 12), ln = LUC_NHAM[mod(lunar.m - 1 + lunar.d - 1 + h, 6)];
      return { chi: h, cc: hourCC(dc.can, h), tot: !!THAN_TOT[t], than: THAN[t], ln, tu: mod(h * 2 - 1, 24), den: mod(h * 2 + 1, 24) };
    });
  }
  function day(d, m, y) {
    const lu = toLunar(d, m, y), jd = lu.jd, dc = dayCC(jd);
    const lon = sun(midnight(jd + 1)); // tiết tính theo cuối ngày: ngày giao tiết thuộc tháng mới
    const mchi = mod(INT(mod(lon - 315, 360) / 30) + 2, 12);
    const tietDay = INT(sun(midnight(jd)) / 15) !== INT(lon / 15);
    const truc = mod(dc.chi - mchi, 12), tu = mod(jd + 11, 28);
    const than = mod(dc.chi - mod((lu.m - 1) * 2, 12), 12);
    const len = (() => { const n = toLunar(...fromJdn(jd + 1)); return n.d === 1; })();
    const ky = [];
    if ([3,7,13,18,22,27].includes(lu.d)) ky.push(['Tam Nương', 'kỵ khởi sự, cưới hỏi, khai trương, xuất hành']);
    if ([5,14,23].includes(lu.d)) ky.push(['Nguyệt Kỵ', 'mùng năm, mười bốn, hai ba: kỵ xuất hành và khởi công']);
    if (DUONG_CONG.includes(lu.d + '-' + lu.m)) ky.push(['Dương Công Kỵ Nhật', 'một trong 13 ngày kỵ nhất năm, tránh việc trọng đại']);
    if (SAT_CHU[lu.m - 1] === dc.chi) ky.push(['Sát Chủ', 'kỵ động thổ, cất nhà, cưới hỏi, nhận việc']);
    if (THO_TU[lu.m - 1] === dc.chi) ky.push(['Thọ Tử', 'kỵ mọi việc lớn, nhất là cưới hỏi, xuất hành']);
    if (VANG_VONG[lu.m - 1] === dc.chi) ky.push(['Vãng Vong', 'kỵ xuất hành, nhập trạch, cưới hỏi']);
    if (truc === 6) ky.push(['Nguyệt Phá', 'chi ngày xung chi tháng, chỉ hợp phá dỡ']);
    if (len) ky.push(['Nguyệt Tận', 'ngày cuối tháng âm, khí suy, không nên mở đầu việc mới']);
    const cat = [];
    if (NGUYET_DUC[mchi] === dc.can) cat.push(['Nguyệt Đức', 'hoá giải bớt sao xấu, tốt cho hầu hết việc']);
    const td = THIEN_DUC[mchi]; if (dc[td[0]] === td[1]) cat.push(['Thiên Đức', 'phúc thần, lợi làm nhà, cưới hỏi, cầu an']);
    if (truc === 8) cat.push(['Thiên Hỷ', 'vui vẻ, lợi cưới hỏi và khai trương']);
    if (chiRel(mchi, dc.chi).includes('hop6')) cat.push(['Nguyệt Hợp', 'chi ngày hợp chi tháng, lợi giao kết']);
    if (chiRel(mchi, dc.chi).includes('hop3')) cat.push(['Tam Hợp', 'chi ngày tam hợp chi tháng, lợi hợp tác']);
    return { d, m, y, jd, lu, dc, thu: THU[mod(jd + 1, 7)], dow: mod(jd + 1, 7), mcc: monthCC(lu.m, lu.y), ycc: yearCC(lu.y), nap: nap(dc),
      tiet: TIET[INT(lon / 15)], tietDay, mchi, truc, tu, tuTot: TU_TOT.has(tu), than: THAN[than], hoangDao: !!THAN_TOT[than], ky, cat,
      hy: HY[dc.can % 5], tai: TAI[dc.can], gio: gioOf(dc, lu) };
  }
  // Việc: trực hợp, trực kỵ, tên kỵ nhật nặng với việc đó
  const VIEC = {
    chung: { ten: 'Việc chung', hop: [1,4,8,10], ky: [6,11], nang: [] },
    cuoi: { ten: 'Cưới hỏi, ăn hỏi', hop: [4,8,10,2], ky: [0,6,11,1], nang: ['Tam Nương','Sát Chủ','Thọ Tử','Vãng Vong'] },
    dongtho: { ten: 'Động thổ, làm nhà', hop: [4,8,10,5], ky: [0,6,9,11], nang: ['Sát Chủ','Thọ Tử','Nguyệt Kỵ','Tam Nương'] },
    nhaptrach: { ten: 'Nhập trạch, chuyển nhà', hop: [4,8,10,2], ky: [6,7,11], nang: ['Vãng Vong','Sát Chủ','Thọ Tử','Tam Nương'] },
    khaitruong: { ten: 'Khai trương, mở hàng', hop: [8,10,2,4], ky: [6,11,7], nang: ['Tam Nương','Nguyệt Kỵ','Thọ Tử'] },
    kyket: { ten: 'Ký hợp đồng, giao dịch', hop: [4,8,2,5], ky: [6,11], nang: ['Nguyệt Kỵ'] },
    xuathanh: { ten: 'Xuất hành, đi xa', hop: [8,10,0,1], ky: [6,11,3,5], nang: ['Vãng Vong','Nguyệt Kỵ','Tam Nương','Thọ Tử'] },
    muaxe: { ten: 'Mua xe, mua tài sản', hop: [4,8,10,9,2], ky: [6,11], nang: ['Nguyệt Kỵ','Tam Nương'] },
    nhanviec: { ten: 'Nhận việc, nhậm chức', hop: [8,10,0,4], ky: [6,11], nang: ['Sát Chủ','Thọ Tử'] },
    cungle: { ten: 'Cúng tế, lễ chùa, cầu an', hop: [0,1,2,4,8,10], ky: [6], nang: ['Thọ Tử'] },
    antang: { ten: 'An táng, cải táng', hop: [1,4,8,9,11], ky: [0,6,10,2], nang: ['Thọ Tử','Sát Chủ'] }
  };
  // Chấm ngày; person = {can, chi, hanh} (năm sinh) hoặc null
  function rate(D, viec = 'chung', person) {
    const V = VIEC[viec], g = [], b = []; let s = 50;
    if (D.hoangDao) { s += 14; g.push(`Ngày hoàng đạo (${D.than})`); } else { s -= 10; b.push(`Ngày hắc đạo (${D.than})`); }
    if (V.hop.includes(D.truc)) { s += 14; g.push(`Trực ${TRUC[D.truc]} hợp việc này`); }
    if (V.ky.includes(D.truc)) { s -= 16; b.push(`Trực ${TRUC[D.truc]} kỵ việc này`); }
    if (D.tuTot) { s += 7; g.push(`Sao ${TU[D.tu]} tốt`); } else { s -= 6; b.push(`Sao ${TU[D.tu]} xấu`); }
    for (const c of D.cat) { s += 7; g.push(c[0]); }
    let heavy = false;
    for (const k of D.ky) {
      const n = V.nang.includes(k[0]) || k[0] === 'Dương Công Kỵ Nhật';
      s -= n ? 24 : 11; heavy = heavy || n; b.push(k[0]);
    }
    if (person) {
      const r = chiRel(person.chi, D.dc.chi);
      if (r.includes('hop6') || r.includes('hop3')) { s += 9; g.push(`Chi ${CHI[D.dc.chi]} hợp tuổi ${CHI[person.chi]}`); }
      if (r.includes('xung')) { s -= 26; heavy = true; b.push(`Chi ${CHI[D.dc.chi]} xung tuổi ${CHI[person.chi]}`); }
      else if (r.includes('hinh') || r.includes('hai')) { s -= 7; b.push(`Chi ${CHI[D.dc.chi]} ${r.includes('hai') ? 'hại' : 'hình'} tuổi ${CHI[person.chi]}`); }
      if (mod(D.nap.hanh + 1, 5) === person.hanh) { s += 4; g.push(`Ngày hành ${HANH[D.nap.hanh]} sinh mệnh ${HANH[person.hanh]}`); }
      if (mod(D.nap.hanh + 2, 5) === person.hanh) { s -= 5; b.push(`Ngày hành ${HANH[D.nap.hanh]} khắc mệnh ${HANH[person.hanh]}`); }
    }
    s = Math.max(2, Math.min(98, s));
    if (heavy) s = Math.min(s, 44);
    const muc = s >= 72 ? 'Rất tốt' : s >= 58 ? 'Tốt' : s >= 45 ? 'Bình thường' : s >= 28 ? 'Xấu' : 'Rất xấu';
    return { s, muc, lop: s >= 58 ? 'tot' : s >= 45 ? 'vua' : 'xau', g, b };
  }
  return { CAN, CHI, GIAP, HANH, CAN_HANH, CHI_HANH, TIET, THU, TRUC, TU, TU_TOT, VIEC, mod, jdn, fromJdn, sun, midnight, toLunar, toSolar, yearCC, dayCC, monthCC, hourCC, nap, so60, name, tietAt, chiRel, day, rate, canchi };
})();
if (typeof module !== 'undefined') { module.exports = L; }
