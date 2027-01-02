// Bản mệnh: bát trạch, phi tinh, tứ trụ, tử vi, hợp tuổi, vận hạn, thước Lỗ Ban.
const M = (() => {
  const { CAN, CHI, HANH, CAN_HANH, CHI_HANH, mod } = L;
  const INT = Math.floor;
  // ---- Bát trạch ----
  const DIR = ['Bắc','Đông Bắc','Đông','Đông Nam','Nam','Tây Nam','Tây','Tây Bắc'];
  const QUAI = ['Khảm','Cấn','Chấn','Tốn','Ly','Khôn','Đoài','Càn']; // theo DIR
  const BIT = [2,4,1,6,5,0,3,7];
  const QUAI_HANH = [1,4,2,2,3,4,0,0];
  const LAC = [1,8,3,4,9,2,7,6]; // số Lạc thư theo DIR
  const DU = { 4: 'Sinh Khí', 3: 'Thiên Y', 7: 'Diên Niên', 0: 'Phục Vị', 1: 'Họa Hại', 5: 'Lục Sát', 6: 'Ngũ Quỷ', 2: 'Tuyệt Mệnh' };
  const DU_INFO = {
    'Sinh Khí': [1, 4, 'Tài lộc, thăng tiến, sức sống mạnh nhất', 'cửa chính, bàn làm việc, phòng khách'],
    'Thiên Y': [1, 3, 'Sức khoẻ, quý nhân, được che chở', 'đầu giường, phòng ngủ, hướng bếp'],
    'Diên Niên': [1, 2, 'Tình cảm bền, hoà thuận, quan hệ tốt', 'phòng ngủ vợ chồng, phòng khách'],
    'Phục Vị': [1, 1, 'Bình ổn, vững tinh thần, thi cử', 'bàn thờ, bàn học, phòng đọc'],
    'Họa Hại': [0, 1, 'Thị phi, việc vặt trắc trở', 'kho, phòng tắm'],
    'Lục Sát': [0, 2, 'Xáo trộn tình cảm, hao tài', 'phòng tắm, kho'],
    'Ngũ Quỷ': [0, 3, 'Nóng nảy, tranh cãi, mất mát', 'nhà vệ sinh, vị trí đặt bếp (bếp quay về hướng tốt)'],
    'Tuyệt Mệnh': [0, 4, 'Xấu nhất: hao tổn lớn, suy sức', 'nhà vệ sinh, kho, tránh giường và cửa chính']
  };
  const digit = y => { while (y > 9) y = String(y).split('').reduce((a, b) => a + +b, 0); return y; };
  function cungPhi(y, nam) {
    let k = nam ? 11 - digit(y) : 4 + digit(y);
    k = mod(k - 1, 9) + 1;
    if (k === 5) k = nam ? 2 : 8;
    const q = LAC.indexOf(k);
    return { so: k, q, ten: QUAI[q], hanh: QUAI_HANH[q], dong: [0,2,3,4].includes(q) };
  }
  const du = (q, dir) => { const ten = DU[BIT[q] ^ BIT[dir]], i = DU_INFO[ten]; return { dir, huong: DIR[dir], ten, tot: !!i[0], bac: i[1], y: i[2], hop: i[3] }; };
  const batTrach = q => DIR.map((_, i) => du(q, i));
  const dirOf = deg => INT(mod(deg + 22.5, 360) / 45);

  // ---- 24 sơn, Huyền không phi tinh ----
  const SON = ['Tý','Quý','Sửu','Cấn','Dần','Giáp','Mão','Ất','Thìn','Tốn','Tỵ','Bính','Ngọ','Đinh','Mùi','Khôn','Thân','Canh','Dậu','Tân','Tuất','Càn','Hợi','Nhâm'];
  const DUONG = new Set(['Nhâm','Cấn','Dần','Giáp','Tốn','Tỵ','Bính','Khôn','Thân','Canh','Càn','Hợi']);
  const sonOf = deg => INT(mod(deg + 7.5, 360) / 15);
  const PATH = [7,6,1,4,0,5,2,3]; // thứ tự bay sau trung cung, theo DIR
  const fly = (c, fwd) => { const r = Array(9); r[8] = c; PATH.forEach((d, i) => r[d] = mod(c - 1 + (fwd ? i + 1 : -i - 1), 9) + 1); return r; };
  const van = y => mod(INT((y - 1864) / 20), 9) + 1;
  function phiTinh(deg, v) {
    const huong = sonOf(deg), toa = mod(huong + 12, 24), base = fly(v, true);
    const star = s => {
      const pal = INT(mod(s + 1, 24) / 3), pos = mod(s + 1, 24) % 3, st = base[pal];
      const src = st === 5 ? s : mod(LAC.indexOf(st) * 3 + pos - 1, 24);
      return fly(st, DUONG.has(SON[src]));
    };
    const sonT = star(toa), huongT = star(huong), ph = dirOf(huong * 15), pt = dirOf(toa * 15);
    const cuc = sonT[pt] === v && huongT[ph] === v ? ['Vượng sơn vượng hướng', 'tốt cả người lẫn tiền', 1]
      : sonT[ph] === v && huongT[pt] === v ? ['Thượng sơn hạ thuỷ', 'đảo ngược khí, kém cả người lẫn tiền nếu không hoá giải', 0]
      : sonT[ph] === v ? ['Song tinh đáo hướng', 'lợi tiền bạc, cần điểm tựa cao phía trước để giữ sức khoẻ', 1]
      : ['Song tinh đáo toạ', 'lợi sức khoẻ con người, cần khoảng thoáng hoặc nước phía sau để tụ tài', 1];
    return { huong: SON[huong], toa: SON[toa], base, son: sonT, huongT, cuc, ph, pt };
  }
  const namTinh = y => fly(mod(11 - digit(y) - 1, 9) + 1, true);

  // ---- Con người ----
  function person(p) {
    // p: {ten, nam, d, m, y, am, nhuan, gio} ; gio -1 = không rõ, 0..11, 12 = Tý muộn (23h-24h)
    let s = [p.d, p.m, p.y];
    if (p.am) s = L.toSolar(p.d, p.m, p.y, p.nhuan);
    if (!s) return null;
    const chk = L.fromJdn(L.jdn(...s));
    if (chk[0] !== s[0] || chk[1] !== s[1]) return null;
    const lu0 = L.toLunar(...s), late = p.gio === 12, h = p.gio < 0 ? -1 : p.gio % 12;
    const jd = lu0.jd + (late ? 1 : 0), lu = late ? L.toLunar(...L.fromJdn(jd)) : lu0;
    const ycc = L.yearCC(lu.y), nap = L.nap(ycc), cung = cungPhi(lu.y, p.nam);
    const t = L.midnight(lu0.jd) + (p.gio < 0 ? 12 : late ? 23.5 : h === 0 ? 0.5 : h * 2) / 24;
    const lon = L.sun(t), xuan = mod(INT(mod(lon - 315, 360) / 30), 12);
    // năm theo Lập xuân
    const sy = s[2] - (s[1] <= 2 && mod(lon - 315, 360) > 180 ? 1 : 0);
    const mcc = { chi: mod(xuan + 2, 12), can: mod((L.yearCC(sy).can % 5) * 2 + 2 + xuan, 10) };
    const dcc = L.dayCC(jd), hcc = h < 0 ? null : L.hourCC(dcc.can, h);
    return { ...p, s, lu, h, ycc, nap, cung, can: ycc.can, chi: ycc.chi, hanh: nap.hanh, tru: [L.yearCC(sy), mcc, dcc, hcc], t, lon, sy, lechXuan: sy !== lu.y };
  }

  // ---- Tứ trụ ----
  const TANG = [[9],[5,9,7],[0,2,4],[1],[4,1,9],[2,4,6],[3,5],[5,3,1],[6,8,4],[7],[4,7,3],[8,0]];
  const W = { 1: [1], 2: [.7,.3], 3: [.6,.3,.1] };
  const THAP = [['Tỷ Kiên','Kiếp Tài'],['Thực Thần','Thương Quan'],['Thiên Tài','Chính Tài'],['Thất Sát','Chính Quan'],['Thiên Ấn','Chính Ấn']];
  const thapThan = (me, o) => THAP[mod(CAN_HANH[o] - CAN_HANH[me], 5)][(me + o) % 2];
  function tuTru(P) {
    const w = [0,0,0,0,0], me = P.tru[2].can, H = CAN_HANH[me];
    P.tru.forEach((c, i) => { if (!c) return; w[CAN_HANH[c.can]] += 1; const k = i === 1 ? 2 : 1; TANG[c.chi].forEach((x, j) => w[CAN_HANH[x]] += W[TANG[c.chi].length][j] * k); });
    const sum = w.reduce((a, b) => a + b), pct = w.map(x => Math.round(x / sum * 100));
    const an = mod(H + 4, 5), dong = (w[H] + w[an]) / sum;
    const the = dong > .52 ? 'vượng' : dong < .42 ? 'nhược' : 'trung hoà';
    const ca = the === 'nhược' ? [an, H] : the === 'vượng' ? [mod(H + 1, 5), mod(H + 2, 5), mod(H + 3, 5)] : [0,1,2,3,4];
    const dung = [...ca].sort((a, b) => w[a] - w[b]).slice(0, 2);
    const ky = the === 'nhược' ? [mod(H + 3, 5), mod(H + 1, 5)] : the === 'vượng' ? [H, an] : [w.indexOf(Math.max(...w))];
    // đại vận
    const xuoi = (P.tru[0].can % 2 === 0) === P.nam, seg = mod(P.lon - 315, 30);
    const days = (xuoi ? 30 - seg : seg) / 360 * 365.2422, start = Math.max(1, Math.round(days / 3));
    const vans = Array.from({ length: 8 }, (_, i) => { const k = xuoi ? i + 1 : -i - 1, c = { can: mod(P.tru[1].can + k, 10), chi: mod(P.tru[1].chi + k, 12) }; return { cc: c, tuoi: start + i * 10, nam: P.s[2] + start + i * 10, tt: thapThan(me, c.can) }; });
    return { w, pct, me, H, the, dong: Math.round(dong * 100), dung, ky, thap: P.tru.map((c, i) => c && (i === 2 ? 'Nhật chủ' : thapThan(me, c.can))), tang: P.tru.map(c => c && TANG[c.chi].map(x => [CAN[x], CAN_HANH[x], thapThan(me, x)])), vans };
  }

  // ---- Tử vi ----
  const CUNG = ['Mệnh','Phụ Mẫu','Phúc Đức','Điền Trạch','Quan Lộc','Nô Bộc','Thiên Di','Tật Ách','Tài Bạch','Tử Tức','Phu Thê','Huynh Đệ'];
  const CHINH = ['Tử Vi','Thiên Cơ','Thái Dương','Vũ Khúc','Thiên Đồng','Liêm Trinh','Thiên Phủ','Thái Âm','Tham Lang','Cự Môn','Thiên Tướng','Thiên Lương','Thất Sát','Phá Quân'];
  const CHINH_HANH = [4,2,3,0,1,3,4,1,1,1,1,2,0,1];
  // Miếu Vượng Đắc Bình Hãm theo chi Tý..Hợi
  const SANG = ['BĐMBVMMĐMBVB','ĐĐHMMVĐĐVMMH','HĐVVVMMĐHHHH','VMVĐMHVMVĐMH','VHMĐHĐHHMHHĐ','VĐVHMHVĐVHMH','MBMBVĐMĐMBVĐ','VĐHHHHHĐVMMM','HMĐHVHHMĐHVH','VHVMHHVHĐMHĐ','VĐMHVĐVĐMHVĐ','VĐVVMHMĐVHMH','MĐMHHVMĐMHHV','MVHHĐHMVHHĐH'];
  const HOA = [[['Liêm Trinh'],['Phá Quân'],['Vũ Khúc'],['Thái Dương']],'Thiên Cơ,Thiên Lương,Tử Vi,Thái Âm','Thiên Đồng,Thiên Cơ,Văn Xương,Liêm Trinh','Thái Âm,Thiên Đồng,Thiên Cơ,Cự Môn','Tham Lang,Thái Âm,Hữu Bật,Thiên Cơ','Vũ Khúc,Tham Lang,Thiên Lương,Văn Khúc','Thái Dương,Vũ Khúc,Thái Âm,Thiên Đồng','Cự Môn,Thái Dương,Văn Khúc,Văn Xương','Thiên Lương,Tử Vi,Tả Phụ,Vũ Khúc','Phá Quân,Cự Môn,Thái Âm,Tham Lang'].map(x => typeof x === 'string' ? x.split(',') : x.map(y => y[0]));
  const HOA_TEN = ['Hóa Lộc','Hóa Quyền','Hóa Khoa','Hóa Kỵ'];
  const nhom = chi => chi % 4; // 0 Thân Tý Thìn, 1 Tỵ Dậu Sửu, 2 Dần Ngọ Tuất, 3 Hợi Mão Mùi
  function tuVi(P, xem) {
    if (P.h < 0) return null;
    const h = P.h, d = P.lu.d, yc = P.can, yb = P.chi;
    const m = P.lu.m + (P.lu.leap && d > 15 ? 1 : 0);
    const menh = mod(2 + m - 1 - h, 12), than = mod(2 + m - 1 + h, 12);
    const canOf = b => mod((yc % 5) * 2 + 2 + mod(b - 2, 12), 10);
    const nm = L.nap({ can: canOf(menh), chi: menh }), cuc = [4,2,3,6,5][nm.hanh];
    const q = Math.ceil(d / cuc), r = q * cuc - d, tv = mod(2 + q - 1 + (r % 2 ? -r : r), 12), tp = mod(4 - tv, 12);
    const P12 = CHI.map((c, b) => ({ chi: b, can: canOf(b), cung: CUNG[mod(b - menh, 12)], ci: mod(b - menh, 12), chinh: [], tot: [], xau: [], phu: [], than: b === than }));
    const at = {};
    [[0,tv],[1,tv-1],[2,tv-3],[3,tv-4],[4,tv-5],[5,tv-8],[6,tp],[7,tp+1],[8,tp+2],[9,tp+3],[10,tp+4],[11,tp+5],[12,tp+6],[13,tp+10]].forEach(([i, b]) => { b = mod(b, 12); at[CHINH[i]] = b; P12[b].chinh.push({ ten: CHINH[i], i, sang: SANG[i][b], hanh: CHINH_HANH[i] }); });
    const put = (ten, b, loai) => { b = mod(b, 12); at[ten] = b; P12[b][loai].push({ ten }); };
    const duong = yc % 2 === 0, xuoi = duong === P.nam, k = xuoi ? 1 : -1, n = nhom(yb);
    const loc = [2,3,5,6,5,6,8,9,11,0][yc];
    put('Lộc Tồn', loc, 'tot'); put('Kình Dương', loc + 1, 'xau'); put('Đà La', loc - 1, 'xau');
    const kv = [[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[6,2],[6,2],[3,5],[3,5]][yc];
    put('Thiên Khôi', kv[0], 'tot'); put('Thiên Việt', kv[1], 'tot');
    put('Tả Phụ', 4 + m - 1, 'tot'); put('Hữu Bật', 10 - m + 1, 'tot');
    put('Văn Xương', 10 - h, 'tot'); put('Văn Khúc', 4 + h, 'tot');
    put('Địa Không', 11 - h, 'xau'); put('Địa Kiếp', 11 + h, 'xau');
    put('Hỏa Tinh', [2,3,1,9][n] + k * h, 'xau'); put('Linh Tinh', [10,10,3,10][n] - k * h, 'xau');
    put('Thiên Mã', [2,11,8,5][n], 'tot'); put('Đào Hoa', [9,6,3,0][n], 'tot');
    put('Hồng Loan', 3 - yb, 'tot'); put('Thiên Hỷ', 9 - yb, 'tot');
    put('Long Trì', 4 + yb, 'tot'); put('Phượng Các', 10 - yb, 'tot');
    put('Thiên Khốc', 6 - yb, 'xau'); put('Thiên Hư', 6 + yb, 'xau');
    put('Thiên Hình', 9 + m - 1, 'xau'); put('Thiên Riêu', 1 + m - 1, 'xau');
    const g = INT(mod(yb + 1, 12) / 3); put('Cô Thần', [2,5,8,11][g], 'xau'); put('Quả Tú', [10,1,4,7][g], 'xau');
    ['Thái Tuế','Thiếu Dương','Tang Môn','Thiếu Âm','Quan Phù','Tử Phù','Tuế Phá','Long Đức','Bạch Hổ','Phúc Đức','Điếu Khách','Trực Phù'].forEach((t, i) => P12[mod(yb + i, 12)].phu.push(t));
    ['Bác Sĩ','Lực Sĩ','Thanh Long','Tiểu Hao','Tướng Quân','Tấu Thư','Phi Liêm','Hỷ Thần','Bệnh Phù','Đại Hao','Phục Binh','Quan Phủ'].forEach((t, i) => P12[mod(loc + k * i, 12)].phu.push(t));
    const ts = [5,8,11,2,8][nm.hanh];
    ['Tràng Sinh','Mộc Dục','Quan Đới','Lâm Quan','Đế Vượng','Suy','Bệnh','Tử','Mộ','Tuyệt','Thai','Dưỡng'].forEach((t, i) => P12[mod(ts + k * i, 12)].ts = t);
    HOA[yc].forEach((s, i) => { const c = P12[at[s]]; (c.hoa = c.hoa || []).push([HOA_TEN[i], s]); [...c.chinh, ...c.tot].forEach(x => { if (x.ten === s) x.hoa = i; }); });
    const t1 = mod(8 - (yc % 5) * 2, 12); P12[t1].triet = P12[t1 + 1].triet = 1;
    const k1 = mod(yb - yc + 10, 12); P12[k1].tuan = P12[k1 + 1].tuan = 1;
    const tuoi = xem - P.lu.y + 1;
    P12.forEach(c => { const i = mod((c.chi - menh) * k, 12); c.dv = cuc + i * 10; c.dvNay = tuoi >= c.dv && tuoi < c.dv + 10; });
    const th = mod([10,7,4,1][n] + (P.nam ? 1 : -1) * (tuoi - 1), 12); P12[th].tieuHan = 1;
    P12[mod(xem + 8, 12)].luuTT = 1;
    return { P12, menh, than, cuc, cucTen: HANH[nm.hanh] + ' ' + { 2: 'nhị', 3: 'tam', 4: 'tứ', 5: 'ngũ', 6: 'lục' }[cuc] + ' cục', cucHanh: nm.hanh, amDuong: (duong ? 'Dương' : 'Âm') + ' ' + (P.nam ? 'nam' : 'nữ'), thuanLy: duong === (menh % 2 === 0), th, tuoi, at };
  }

  // ---- Vận hạn năm ----
  const CUU = { nam: ['La Hầu','Thổ Tú','Thuỷ Diệu','Thái Bạch','Thái Dương','Vân Hán','Kế Đô','Thái Âm','Mộc Đức'], nu: ['Kế Đô','Vân Hán','Mộc Đức','Thái Âm','Thổ Tú','La Hầu','Thái Dương','Thái Bạch','Thuỷ Diệu'] };
  const HOANG = ['Nhất Cát','Nhì Nghi','Tam Địa Sát','Tứ Tấn Tài','Ngũ Thọ Tử','Lục Hoang Ốc'];
  function vanHan(P, y) {
    const tuoi = y - P.lu.y + 1, yb = L.yearCC(y).chi;
    const sao = tuoi >= 1 ? CUU[P.nam ? 'nam' : 'nu'][mod(tuoi - 1, 9)] : null; // tuổi 1, 10, 19... là sao đầu vòng
    const tt = [[2,3,4],[11,0,1],[8,9,10],[5,6,7]][nhom(P.chi)], iTT = tt.indexOf(yb);
    const kl = { 1: 'Kim Lâu Thân (hại bản thân)', 3: 'Kim Lâu Thê (hại vợ hoặc chồng)', 6: 'Kim Lâu Tử (hại con)', 8: 'Kim Lâu Lục Súc (hại vật nuôi, của cải)' }[tuoi % 9];
    const ho = tuoi >= 10 ? mod(INT(tuoi / 10) - 1 + tuoi % 10, 6) : -1;
    const r = L.chiRel(P.chi, yb), ttue = P.chi === yb ? 'Trực Thái Tuế (năm tuổi)' : r.includes('xung') ? 'Xung Thái Tuế' : r.includes('hai') ? 'Hại Thái Tuế' : r.includes('hinh') ? 'Hình Thái Tuế' : r.includes('pha') ? 'Phá Thái Tuế' : null;
    const hop = r.includes('hop6') || r.includes('hop3');
    return { y, tuoi, sao, tamTai: iTT >= 0 ? iTT + 1 : 0, kimLau: tuoi > 0 ? kl || null : null, hoang: ho >= 0 ? HOANG[ho] : null, hoangXau: [2,4,5].includes(ho), thaiTue: ttue, hop, napNam: L.nap(L.yearCC(y)) };
  }

  // ---- Hợp tuổi ----
  const relHanh = (a, b) => a === b ? ['cùng hành', 1] : mod(a + 1, 5) === b ? ['sinh cho', 2] : mod(b + 1, 5) === a ? ['được sinh bởi', 2] : mod(a + 2, 5) === b ? ['khắc', 0] : ['bị khắc bởi', 0];
  function hop(A, B) {
    const out = [], H = HANH;
    const rn = relHanh(A.hanh, B.hanh);
    out.push(['Ngũ hành bản mệnh', `${A.nap.ten} và ${B.nap.ten}: ${H[A.hanh]} ${rn[0]} ${H[B.hanh]}`, rn[1]]);
    const dc = Math.abs(A.can - B.can), rc = dc === 5 ? ['thiên can hợp', 2] : dc === 6 ? ['thiên can xung', 0] : dc === 4 ? ['thiên can khắc', 0] : ['thiên can bình hoà', 1];
    out.push(['Thiên can', `${CAN[A.can]} và ${CAN[B.can]}: ${rc[0]}`, rc[1]]);
    const r = L.chiRel(A.chi, B.chi), tn = { hop6: 'lục hợp', hop3: 'tam hợp', xung: 'lục xung', hai: 'lục hại', hinh: 'tương hình', pha: 'tương phá' };
    const good = r.includes('hop6') || r.includes('hop3'), bad = r.some(x => ['xung','hai','hinh'].includes(x));
    out.push(['Địa chi', `${CHI[A.chi]} và ${CHI[B.chi]}: ${r.length ? r.map(x => tn[x]).join(', ') : 'bình hoà'}`, good ? 2 : bad ? 0 : 1]);
    const d = du(A.cung.q, B.cung.q);
    out.push(['Cung phi bát trạch', `${A.cung.ten} phối ${B.cung.ten}: ${d.ten}, ${d.y.toLowerCase()}`, d.tot ? (d.bac >= 2 ? 2 : 1.5) : d.bac >= 3 ? 0 : .5]);
    const rq = relHanh(A.cung.hanh, B.cung.hanh);
    out.push(['Hành của cung', `${H[A.cung.hanh]} ${rq[0]} ${H[B.cung.hanh]}`, rq[1]]);
    const diem = out.reduce((a, x) => a + x[2], 0);
    return { diem, out, muc: diem >= 8 ? 'Rất hợp' : diem >= 6 ? 'Hợp' : diem >= 4 ? 'Trung bình' : 'Nên cân nhắc', lop: diem >= 6 ? 'tot' : diem >= 4 ? 'vua' : 'xau' };
  }
  const namPerson = (y, nam) => { const c = L.yearCC(y), n = L.nap(c); return { y, nam, can: c.can, chi: c.chi, nap: n, hanh: n.hanh, cung: cungPhi(y, nam) }; };

  // ---- Thước Lỗ Ban ----
  const THUOC = [
    { ten: '52,2 cm', dung: 'Khoảng thông thuỷ: cửa đi, cửa sổ, ô thoáng, giếng trời', dai: 522, c: [['Quý Nhân',1,'có người giúp đỡ, làm ăn thuận'],['Hiểm Họa',0,'hao tài, trôi dạt'],['Thiên Tai',0,'ốm đau, mất mát'],['Thiên Tài',1,'tài lộc, bạn tốt'],['Nhân Lộc',1,'nghề nghiệp phát triển, con ngoan'],['Cô Độc',0,'chia lìa, hao người hao của'],['Thiên Tặc',0,'bệnh bất ngờ, mất trộm'],['Tể Tướng',1,'hanh thông mọi mặt']] },
    { ten: '42,9 cm', dung: 'Khối đặc dương trạch: bàn, giường, tủ, bếp, bậc thềm', dai: 429, c: [['Tài',1,'tiền của'],['Bệnh',0,'ốm đau'],['Ly',0,'xa cách'],['Nghĩa',1,'điều hay lẽ phải, thêm người'],['Quan',1,'công danh'],['Nạn',0,'tai ách'],['Hại',0,'bị hại'],['Mạng',1,'phúc lộc, bền gốc']] },
    { ten: '38,8 cm', dung: 'Đồ thờ và âm phần: bàn thờ, tủ thờ, tiểu, mộ', dai: 388, c: [['Đinh',1,'con cháu'],['Hại',0,'bị hại'],['Vượng',1,'thịnh vượng'],['Khổ',0,'khổ cực'],['Nghĩa',1,'phúc đức'],['Quan',1,'công danh'],['Tử',0,'chia lìa'],['Hưng',1,'hưng thịnh'],['Thất',0,'mất mát'],['Tài',1,'tiền của']] }
  ];
  function loBan(mm) { return THUOC.map(t => { const o = mod(mm, t.dai), w = t.dai / t.c.length, i = Math.min(t.c.length - 1, INT(o / w + 1e-9)); return { ...t, i, pos: o / t.dai, cung: t.c[i] }; }); }
  function loBanGan(mm, ti) { // số đo tốt gần nhất hai phía, bước 5 mm
    const ok = x => loBan(x)[ti].cung[1]; let a = null, b = null;
    for (let x = Math.ceil(mm / 5) * 5 - 5; x > 0 && a === null; x -= 5) if (ok(x)) a = x;
    for (let x = INT(mm / 5) * 5 + 5; b === null; x += 5) if (ok(x)) b = x;
    return [a, b];
  }
  return { DIR, QUAI, QUAI_HANH, LAC, SON, DU_INFO, cungPhi, batTrach, du, dirOf, sonOf, phiTinh, namTinh, van, fly, person, tuTru, tuVi, CUNG, CHINH, vanHan, hop, namPerson, relHanh, THUOC, loBan, loBanGan };
})();
if (typeof module !== 'undefined') { module.exports = M; }
