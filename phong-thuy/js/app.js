// Giao diện. Trạng thái nằm trong S, lưu ở localStorage.
{
const { CAN, CHI, GIAP, HANH, TU, TRUC, VIEC, mod } = L;
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const NOW = new Date(), TODAY = [NOW.getDate(), NOW.getMonth() + 1, NOW.getFullYear()];
const NAMAM = L.toLunar(...TODAY).y;
const MAU = { ten: 'Lá số mẫu', nam: true, d: 15, m: 8, y: 1990, am: false, nhuan: false, gio: 4 };
const KEY = 'labanphongthuy1';
let S = { hs: [], cur: 0, ban: { ten: '', nam: false, d: 20, m: 10, y: 1992, am: false, nhuan: false, gio: -1 }, deg: 180, van: 9, nam: NAMAM, cung: null, ngu: 2, lam: 4, bep: 2, tho: 4, ty: [4, 3, 2], tick: {}, thang: [TODAY[1], TODAY[2]], ngay: TODAY, viec: 'chung', viecTim: 'cuoi', tu: TODAY, dai: 90, cm: 81, q: '', mucdich: 'vc' };
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const save = () => { try { const { thang, ngay, tu, nam, q, ...k } = S; localStorage.setItem(KEY, JSON.stringify(k)); } catch {} };
Object.assign(S, read());

const NHOM = [
  ['Bản mệnh', [['tong-quan','Tổng quan'],['tu-vi','Lá số tử vi'],['bat-tu','Bát tự'],['van-han','Vận hạn năm'],['mau-sac','Màu sắc, vật phẩm']]],
  ['Hợp tuổi', [['hop-tuoi','Hai người'],['tuoi-hop','Tìm tuổi hợp'],['sinh-con','Năm sinh con']]],
  ['Nhà cửa', [['huong-nha','Hướng nhà'],['phong-ngu','Phòng ngủ'],['phong-lam-viec','Bàn làm việc'],['bep','Bếp'],['ban-tho','Bàn thờ'],['tam-yeu','Cửa, phòng chủ, bếp'],['lo-ban','Thước Lỗ Ban']]],
  ['Xem ngày', [['xem-ngay','Lịch ngày giờ'],['tim-ngay','Tìm ngày tốt'],['doi-lich','Đổi lịch']]],
  ['Kiêng kỵ', [['kieng-ky','Kiêng kỵ']]],
  ['Trường phái', [['truong-phai','Trường phái']]]
];
const view = () => { const h = location.hash.slice(1); return V[h] ? h : 'tong-quan'; };
const me = () => M.person(S.hs[S.cur] || MAU) || M.person(MAU);
const tag = (lop, chu) => `<span class="t ${lop}">${chu}</span>`;
const tx = (ok, a = 'Tốt', b = 'Xấu') => tag(ok ? 'tot' : 'xau', ok ? a : b);
const dm = a => `${a[0]}/${a[1]}/${a[2]}`;
const opts = (list, v) => list.map(([k, t]) => `<option value="${k}"${String(k) === String(v) ? ' selected' : ''}>${t}</option>`).join('');
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const iso = a => `${a[2]}-${String(a[1]).padStart(2, 0)}-${String(a[0]).padStart(2, 0)}`;
const unIso = s => { const a = s.split('-').map(Number); return a.length === 3 && a[0] >= 1900 && a[0] <= 2100 ? a.reverse() : null; };
const GIO = [[-1, 'Không rõ'], [0, 'Tý (0h–1h)'], ...range(1, 11).map(i => [i, `${CHI[i]} (${i * 2 - 1}h–${i * 2 + 1}h)`]), [12, 'Tý (23h–24h)']];
const phuongHanh = i => D.hanh[i];
const sinhBoi = i => mod(i + 4, 5), khacBoi = i => mod(i + 3, 5), khacDuoc = i => mod(i + 2, 5);
const mausac = i => `<div class="mau">${D.hanh[i].mau.map(c => `<i style="background:${c}"></i>`).join('')}</div>`;

// ---- la bàn ----
const VAT = {
  nguoi: '<circle r="46" fill="#1d0f0c" stroke="#f0b93a"/>',
  nha: '<path d="M-26 22V-8L0-30 26-8v30z" fill="#fff"/><path d="M-26-8L0-30 26-8v6L0-22-26-2z" fill="#e2382a"/><path d="M-7-13h14v-13L0-31-7-26z" fill="#1d0f0c"/>',
  giuong: '<rect x="-22" y="-32" width="44" height="66" rx="4" fill="#fff"/><rect x="-25" y="-37" width="50" height="8" rx="2" fill="#f0b93a"/><rect x="-18" y="-26" width="16" height="12" rx="3" fill="#d9c6bf"/><rect x="2" y="-26" width="16" height="12" rx="3" fill="#d9c6bf"/><path d="M-22-8h44v38a4 4 0 0 1-4 4h-36a4 4 0 0 1-4-4z" fill="#e2382a"/>',
  ban: '<rect x="-34" y="-26" width="68" height="28" rx="3" fill="#b8793f"/><rect x="-14" y="-22" width="28" height="5" fill="#1d0f0c" stroke="#fff"/><rect x="-11" y="-12" width="22" height="7" rx="1" fill="#eee"/><circle cy="18" r="13" fill="#fff"/><path d="M-15 22a15 15 0 0 0 30 0" fill="none" stroke="#f0b93a" stroke-width="5"/>',
  bep: '<rect x="-34" y="-22" width="68" height="42" rx="4" fill="#eee"/><circle cx="-15" r="12" fill="#1d0f0c"/><circle cx="15" r="12" fill="#1d0f0c"/><circle cx="-15" r="6" fill="#e2382a"/><circle cx="15" r="6" fill="#e2382a"/><path d="M-34-22h68v-7h-68z" fill="#f0b93a"/>',
  tho: '<rect x="-34" y="-8" width="68" height="26" rx="2" fill="#9a4a25"/><path d="M-34-8h68v-7h-68z" fill="#f0b93a"/><circle cy="4" r="9" fill="#fff"/><circle cx="-22" cy="4" r="4" fill="#e2382a"/><circle cx="22" cy="4" r="4" fill="#e2382a"/>'
};
function laBan(q, { deg = null, vat = 'nguoi', act = null, sel = null, giua = '' } = {}) {
  const P = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)].map(n => n.toFixed(1)).join(' ');
  const arc = (r1, r2, a, b) => `M${P(r1, a)}A${r1} ${r1} 0 0 1 ${P(r1, b)}L${P(r2, b)}A${r2} ${r2} 0 0 0 ${P(r2, a)}z`;
  const bt = M.batTrach(q);
  return `<svg class="lb" viewBox="-240 -240 480 480" ${act ? 'role="group"' : 'role="img"'} aria-label="La bàn tám hướng theo cung ${M.QUAI[q]}">
  <circle cx="5" cy="9" r="230" fill="#0004"/><circle r="232" fill="#1d0f0c"/><circle r="230" fill="none" stroke="#f0b93a" stroke-width="2"/>
  ${M.SON.map((s, i) => `<path d="M${P(194, i * 15 + 7.5)}L${P(230, i * 15 + 7.5)}" stroke="#f0b93a" opacity=".5"/><text transform="translate(${P(212, i * 15)}) rotate(${i * 15})" fill="#ffdf9a" font-size="14">${s}</text>`).join('')}
  ${bt.map((b, i) => { const a = i * 45, fl = i > 2 && i < 6, on = sel === i;
    return `<g ${act ? `data-act="${act}" data-v="${i}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${b.huong}: ${b.ten}"` : ''}><path d="${arc(194, 84, a - 22.5, a + 22.5)}" fill="${b.tot ? (b.bac >= 3 ? '#d42d1f' : '#a8271b') : '#33201b'}" stroke="#f0b93a" stroke-width="${on ? 0 : 1}"/>
    <g transform="translate(${P(140, a)}) rotate(${fl ? a + 180 : a})"><text y="${fl ? 24 : -24}" fill="#fff" font-size="18" font-weight="700">${b.huong}</text><text y="0" fill="${b.tot ? '#fff' : '#d5bdb4'}" font-size="15.5" font-weight="600">${b.ten}</text><text y="${fl ? -22 : 22}" fill="${b.tot ? '#ffe2a6' : '#b59a90'}" font-size="14">${b.tot ? 'tốt' : 'xấu'} · ${M.QUAI[i]}</text></g></g>`; }).join('')}
  ${sel !== null ? `<path d="${arc(194, 84, sel * 45 - 22.5, sel * 45 + 22.5)}" fill="none" stroke="#f0b93a" stroke-width="6" pointer-events="none"/>` : ''}
  <circle r="82" fill="#4a130d" stroke="#f0b93a" stroke-width="2"/>
  ${deg === null ? giua : `<g class="kim" style="transform:rotate(${deg}deg)"><path d="M0-80l9 18h-18z" fill="#f0b93a"/><g transform="scale(1.25)">${VAT[vat]}</g></g>`}
  </svg>`;
}

// ---- các trang ----
const V = {};
const sec = (h, body, cls = '') => `<section class="${cls}"><div class="wrap">${h ? `<h2>${h}</h2>` : ''}${body}</div></section>`;
const ten = P => esc(P.ten || 'Bạn');
V['tong-quan'] = () => {
  const P = me(), h = P.hanh, c = P.cung, bt = M.batTrach(c.q), T = L.day(...TODAY), R = L.rate(T, 'chung', P), vh = M.vanHan(P, NAMAM), tot = bt.filter(b => b.tot).sort((a, b) => b.bac - a.bac);
  const e = D.hanh[h], gio = T.gio.filter(g => g.tot);
  return sec('', `<div class="hai"><div><h1>${ten(P)}, ${CAN[P.can]} ${CHI[P.chi]}, mệnh ${HANH[h]}</h1>
    <div class="so"><div><span class="lab">Nạp âm</span><b>${P.nap.ten}</b><span class="lab">${P.nap.y}</span></div><div><span class="lab">Cung phi</span><b>${c.ten} (${HANH[c.hanh]})</b><span class="lab">${c.dong ? 'Đông' : 'Tây'} tứ mệnh</span></div>
    <div><span class="lab">Dương lịch</span><b>${dm(P.s)}</b></div><div><span class="lab">Âm lịch</span><b>${P.lu.d}/${P.lu.m}${P.lu.leap ? ' nhuận' : ''}/${P.lu.y}</b></div></div>
    <p>Hướng hợp nhất: ${tot.map(b => `${b.huong} (${b.ten})`).join(', ')}.</p>
    <div class="nutg"><button class="chinh" data-act="form">${S.hs.length ? 'Sửa hoặc thêm người' : 'Nhập ngày sinh của bạn'}</button></div></div>
    <div class="lbo">${laBan(c.q, { giua: `<text y="-24" fill="#ffdf9a" font-size="15">cung</text><text y="4" fill="#fff" font-size="34" font-weight="700">${c.ten}</text><text y="34" fill="#ffdf9a" font-size="15">${c.dong ? 'Đông' : 'Tây'} tứ mệnh</text>` })}</div></div>`, 'hero')
  + sec(`Hôm nay, ${T.thu.toLowerCase()} ${dm(TODAY)}`, `<div class="hai"><div><p>${tag(R.lop, R.muc + ' với bạn')} Ngày ${L.name(T.dc)}, ${T.lu.d}/${T.lu.m} âm lịch, ${T.than} ${T.hoangDao ? 'hoàng đạo' : 'hắc đạo'}.</p>
    <p>Giờ hoàng đạo: ${gio.map(g => `${CHI[g.chi]} (${g.tu}h–${g.den}h)`).join(', ')}.</p></div><div><p>${R.g.length ? 'Thuận: ' + R.g.join('; ') + '.' : ''}</p><p>${R.b.length ? 'Cần tránh: ' + R.b.join('; ') + '.' : ''}</p><a href="#xem-ngay">Xem cả tháng</a></div></div>`)
  + sec('Con người và màu hợp', `<div class="ba"><div><h3>Tính mệnh ${HANH[h]}</h3><p>${e.tinh}</p><p>Nghề thuận: ${e.nghe}.</p></div><div><h3>Màu nên dùng</h3>${mausac(sinhBoi(h))}<p>${D.hanh[sinhBoi(h)].tenMau} (${HANH[sinhBoi(h)]} sinh ${HANH[h]}) và ${e.tenMau} (bản mệnh).</p><a href="#mau-sac">Xem đủ màu, đá, cây</a></div>
    <div><h3>Năm ${CAN[L.yearCC(NAMAM).can]} ${CHI[L.yearCC(NAMAM).chi]} ${NAMAM}</h3><p>${vh.tuoi} tuổi mụ, sao ${vh.sao || 'chưa có'}. ${hanList(vh).length ? 'Phạm ' + hanList(vh).join(', ') + '.' : 'Không phạm Tam Tai, Kim Lâu, Hoang Ốc hay Thái Tuế.'}</p><a href="#van-han">Xem vận hạn</a></div></div>`)
  + (P.lechXuan ? sec('', `<p class="bao">Bạn sinh khoảng giữa Tết và Lập xuân nên các trường phái tính khác nhau. App dùng năm âm lịch ${P.lu.y} cho mệnh và cung phi, riêng bát tự dùng năm ${L.name(P.tru[0])} theo Lập xuân.</p>`) : '');
};
const hanList = v => [v.tamTai && `Tam Tai năm thứ ${v.tamTai}`, v.kimLau, v.hoangXau && v.hoang, v.thaiTue].filter(Boolean);

V['tu-vi'] = () => {
  const P = me(); if (P.h < 0) return canGio('Lá số tử vi');
  const Z = M.tuVi(P, S.nam), cell = [[5,0],[6,1],[7,2],[8,3],[4,4],[-1],[9,7],[3,8],[10,11],[2,12],[1,13],[0,14],[11,15]], sel = S.cung === null ? Z.menh : S.cung;
  const o = b => { const c = Z.P12[b], g = [[2,1],[1,1],[1,1]], pos = { 5: '1/1', 6: '1/2', 7: '1/3', 8: '1/4', 4: '2/1', 9: '2/4', 3: '3/1', 10: '3/4', 2: '4/1', 1: '4/2', 0: '4/3', 11: '4/4' }[b];
    const sao = x => x.ten + (x.hoa !== undefined ? ` (${D.hoaC[x.hoa]})` : '');
    return `<button data-act="cung" data-v="${b}" aria-pressed="${sel === b}" style="grid-area:${pos}"><span class="cu"><span>${c.cung}${c.than ? ' · Thân' : ''}</span><span>${CAN[c.can]} ${CHI[b]}</span></span><span class="ct">${c.chinh.map(x => `${sao(x)} <span class="an">(${x.sang})</span>`).join('<br>') || '<span class="nho">Vô chính diệu</span>'}</span><span class="ps"><span>${c.tot.map(sao).join('<br>')}</span><span class="nho" style="font-size:13px">${c.xau.map(sao).join('<br>')}</span></span><span class="cuoi"><span>${c.dv}–${c.dv + 9}</span><span class="an">${[c.tuan && 'Tuần', c.triet && 'Triệt', c.ts].filter(Boolean).join(' · ')}</span></span></button>`; };
  const chart = `<div class="ls">${range(0, 11).map(o).join('')}<div class="giua"><h3>${ten(P)}</h3><span>${Z.amDuong}</span><span>${P.nap.ten}</span><span>${Z.cucTen}</span><span class="an">${dm(P.s)} · giờ ${CHI[P.h]}</span></div></div>`;
  const rc = M.relHanh(Z.cucHanh, P.hanh), dvn = Z.P12.find(c => c.dvNay), th = Z.P12[Z.th], lt = Z.P12.find(c => c.luuTT);
  return sec('Lá số tử vi', `<p>Bấm vào một cung để đọc luận giải. Chữ trong ngoặc: M miếu, V vượng, Đ đắc, B bình, H hãm. Số dưới mỗi cung là tuổi đại vận.</p>${chart}`)
  + sec('', `<div class="hai"><div id="luan">${luanCung(Z, sel)}</div><div><h2>Thế lá số</h2><p>${Z.amDuong}, ${Z.thuanLy ? 'âm dương thuận lý: đường đời ít ngược ý.' : 'âm dương nghịch lý: phải tự lực nhiều hơn.'}</p><p>${Z.cucTen} và mệnh ${HANH[P.hanh]}: cục ${rc[0]} mệnh. ${rc[1] === 2 ? 'Hoàn cảnh và bản thân nâng đỡ nhau.' : rc[1] === 1 ? 'Hoàn cảnh hợp với bản thân.' : 'Môi trường hay thử thách, nên chọn nơi làm việc kỹ.'}</p><p>Thân cư ${Z.P12[Z.than].cung}: từ khoảng 30 tuổi, ${D.cung[Z.P12[Z.than].ci][0].toLowerCase()} là điều chi phối cuộc sống.</p>
  <h2>Năm ${S.nam}</h2><label>Năm xem<select id="nam">${opts(range(NAMAM - 5, NAMAM + 15).map(y => [y, `${y} ${L.name(L.yearCC(y))}`]), S.nam)}</select></label>
  <p style="margin-top:12px">${Z.tuoi} tuổi mụ. ${dvn ? `Đại vận ${dvn.dv}–${dvn.dv + 9} ở cung ${dvn.cung}: mười năm này nghiêng về ${D.cung[dvn.ci][0].toLowerCase()}.` : ''} Tiểu hạn ở cung ${th.cung}: trong năm để ý ${D.cung[th.ci][0].toLowerCase()}. Lưu Thái Tuế ở cung ${lt.cung}.</p>
  ${th.hoa ? `<p>Cung tiểu hạn có ${th.hoa.map(x => x[0]).join(', ')}: ${th.hoa.map(x => D.hoa[['Hóa Lộc','Hóa Quyền','Hóa Khoa','Hóa Kỵ'].indexOf(x[0])]).join('; ')}.</p>` : ''}</div></div>`)
  + sec('Mười hai cung', `<div class="cot">${range(0, 11).map(i => luanCung(Z, mod(Z.menh + i, 12), true)).join('')}</div>`);
};
function luanCung(Z, b, ngan) {
  const c = Z.P12[b], k = D.cung[c.ci], src = c.chinh.length ? c : Z.P12[mod(b + 6, 12)], kn = { M: 1, V: 1, 'Đ': 1, B: 0, H: -1 };
  const ds = src.chinh.map(x => `<p><b>${x.ten}</b> (${D.sangTen[x.sang]}). ${D.sao[x.ten][k[1]]}${kn[x.sang] < 0 ? ' Sao hãm nên phần tốt đến chậm, mặt yếu dễ lộ hơn.' : ''}</p>`).join('');
  const t = [...c.tot, ...c.xau].filter(x => D.phu[x.ten]);
  const tb = c.tot.length - c.xau.length + c.chinh.reduce((a, x) => a + kn[x.sang], 0);
  return `<div>${ngan ? `<h3>${c.cung}</h3>` : `<h2>Cung ${c.cung}</h2>`}<p class="nho">${k[0]}, cung ${CHI[b]}</p>${c.chinh.length ? '' : `<p>Cung không có chính tinh, xét theo cung ${src.cung} đối diện.</p>`}${ds}
  ${c.hoa ? `<p>${c.hoa.map(x => `${x[0]} theo ${x[1]}: ${D.hoa[['Hóa Lộc','Hóa Quyền','Hóa Khoa','Hóa Kỵ'].indexOf(x[0])]}`).join('. ')}.</p>` : ''}
  ${ngan ? '' : `${t.length ? `<ul>${t.map(x => `<li><b>${x.ten}</b>: ${D.phu[x.ten]}</li>`).join('')}</ul>` : ''}<p style="margin-top:10px">${c.triet ? 'Có Triệt: tiền vận hay bị ngắt quãng, về sau đỡ dần. ' : ''}${c.tuan ? 'Có Tuần: tốt xấu đều giảm bớt. ' : ''}</p><p class="nho">Sao khác: ${c.phu.join(', ')}, ${c.ts}.</p>`}
  <p>${tb >= 2 ? tag('tot', 'Cung sáng') : tb <= -2 ? tag('xau', 'Cung cần thận trọng') : tag('vua', 'Cung trung bình')}</p></div>`;
}
const canGio = t => sec(t, `<p>Mục này cần giờ sinh. Nếu không nhớ, hãy hỏi người thân hoặc xem giấy khai sinh.</p><button class="chinh" data-act="form">Nhập giờ sinh</button>`);

V['bat-tu'] = () => {
  const P = me(), B = M.tuTru(P), nh = ['Năm','Tháng','Ngày','Giờ'], tuoi = TODAY[2] - P.s[2];
  return sec('Bát tự tứ trụ', `<p>Nhật chủ ${CAN[B.me]} ${HANH[B.H]}, thân ${B.the} (cùng hành và hành sinh chiếm ${B.dong}%). Trụ năm và tháng tính theo tiết khí, sinh trong tiết ${L.tietAt(P.t)}.</p>
  <div class="tru">${P.tru.map((c, i) => `<div><span class="lab">${nh[i]}</span>${c ? `<b>${CAN[c.can]}</b><b>${CHI[c.chi]}</b><span class="lab">${B.thap[i]}</span><span class="lab">${B.tang[i].map(x => x[0]).join(', ')}</span>` : '<b>?</b><span class="lab">chưa có giờ</span>'}</div>`).join('')}</div>`)
  + sec('', `<div class="hai"><div><h2>Cân bằng ngũ hành</h2>${HANH.map((x, i) => `<div class="th"><b>${x}</b><i style="width:${Math.max(2, B.pct[i] * 1.6)}%;max-width:100%;background:${D.hanh[i].mau[i === 0 ? 2 : i === 1 ? 2 : 0]}"></i><span>${B.pct[i]}%</span></div>`).join('')}</div>
  <div><h2>Nên bổ sung ${B.dung.map(x => HANH[x]).join(' và ')}</h2>${B.dung.map(x => `<p><b>${HANH[x]}</b>: màu ${D.hanh[x].tenMau}; hướng ${D.hanh[x].huong}; nghề ${D.hanh[x].nghe}.</p>`).join('')}<p>Giảm bớt: ${B.ky.map(x => HANH[x]).join(', ')}.</p><p class="nho">Đây là ước lượng theo tỷ trọng can chi. Người xem bát tự chuyên sâu còn xét điều hậu, hợp hoá và cách cục.</p></div></div>`)
  + sec('Đại vận', `<table class="stack"><thead><tr><th>Từ tuổi</th><th>Từ năm</th><th>Can chi</th><th>Thập thần</th><th>Chủ đề</th></tr></thead><tbody>${B.vans.map(v => `<tr class="${tuoi >= v.tuoi && tuoi < v.tuoi + 10 ? 'nay' : ''}"><td data-l="Từ tuổi">${v.tuoi}</td><td data-l="Từ năm">${v.nam}</td><td data-l="Can chi"><b>${L.name(v.cc)}</b></td><td data-l="Thập thần">${v.tt}</td><td data-l="Chủ đề">${D.than[v.tt]}</td></tr>`).join('')}</tbody></table>`);
};

V['van-han'] = () => {
  const P = me(), v = M.vanHan(P, S.nam), cd = v.sao && D.cuuDieu[v.sao], rn = M.relHanh(v.napNam.hanh, P.hanh), yc = L.yearCC(S.nam).chi;
  const lam = x => !x.tamTai && !x.kimLau && !x.hoangXau, rows = range(NAMAM, NAMAM + 12).map(y => M.vanHan(P, y));
  const nt = M.namTinh(S.nam), i5 = nt.indexOf(5), tt = M.dirOf(yc * 30), tp = mod(tt + 4, 8);
  const c = (ok, t) => ok ? '<span class="nho">không</span>' : tag('xau', t);
  return sec('Vận hạn theo năm', `<div class="hang" style="max-width:320px"><label>Năm xem<select id="nam">${opts(range(NAMAM - 5, NAMAM + 20).map(y => [y, `${y} ${L.name(L.yearCC(y))}`]), S.nam)}</select></label></div>
  ${v.tuoi < 1 ? '<p>Năm này trước năm sinh.</p>' : `<div class="hai"><div><h3>Sao chiếu mệnh: ${v.sao} ${tag(cd[0] === 'tốt' ? 'tot' : cd[0] === 'xấu' ? 'xau' : 'vua', cd[0])}</h3><p>${cd[1]}</p><p class="nho">Lệ dâng sao dân gian: ${cd[2].replace('Cúng', 'cúng')}.</p>
  <h3>Năm hành ${HANH[v.napNam.hanh]}, mệnh ${HANH[P.hanh]}</h3><p>${v.napNam.ten} ${rn[0]} ${P.nap.ten}. ${rn[0] === 'sinh cho' ? 'Năm nâng đỡ bạn.' : rn[0] === 'được sinh bởi' ? 'Bạn phải bỏ sức nhiều, giữ gìn sức khoẻ.' : rn[0] === 'cùng hành' ? 'Năm đồng khí, việc quen tay dễ thành.' : rn[0] === 'khắc' ? 'Năm áp lực, nên đi chậm và chắc.' : 'Bạn chủ động được tình hình nhưng tốn sức.'}</p></div>
  <div><h3>${hanList(v).length ? 'Các hạn cần để ý' : 'Không phạm hạn lớn'}</h3><ul>
  <li>Tam Tai: ${v.tamTai ? `năm thứ ${v.tamTai} trong ba năm, tránh mở việc quá sức` : 'không phạm'}</li><li>Kim Lâu: ${v.kimLau ? v.kimLau + ', tránh làm nhà, nữ tránh cưới' : 'không phạm'}</li><li>Hoang Ốc: ${v.hoang || 'chưa tính'}${v.hoangXau ? ', tránh làm nhà' : ', tốt cho làm nhà'}</li><li>Thái Tuế: ${v.thaiTue || (v.hop ? 'không phạm, tuổi còn hợp với năm' : 'không phạm')}</li></ul>
  <p style="margin-top:10px">${lam(v) ? tag('tot', 'Được tuổi làm nhà') : tag('xau', 'Chưa được tuổi làm nhà')} ${!P.nam ? (v.kimLau ? tag('xau', 'Kim Lâu, tránh cưới') : tag('tot', 'Được tuổi cưới')) : ''}</p></div></div>`}`)
  + sec(`Phương vị năm ${S.nam}`, `<div class="ba"><div><h3>${M.DIR[i5] || 'Trung cung'}: Ngũ Hoàng</h3><p>${i5 === 8 ? 'Sao xấu ở giữa nhà.' : 'Không đào bới, khoan đục.'} Đặt đồ đồng hoặc chuông kim loại.</p></div><div><h3>${M.DIR[nt.indexOf(2)] || 'Trung cung'}: Nhị Hắc</h3><p>Sao bệnh. Giữ yên tĩnh, đặt vật kim loại.</p></div><div><h3>${M.DIR[tt]}: Thái Tuế</h3><p>Phương ${CHI[yc]}. Không động thổ. Nên tựa lưng, không nên đối mặt (ngồi nhìn về ${M.DIR[tt]}).</p></div><div><h3>${M.DIR[tp]}: Tuế Phá</h3><p>Phương ${CHI[mod(yc + 6, 12)]}. Tránh sửa chữa lớn.</p></div><div><h3>${M.DIR[nt.indexOf(9)] || 'Trung cung'}: Cửu Tử</h3><p>Sao vượng vận 9. Đặt đèn, hoa để kích hỷ sự.</p></div><div><h3>${M.DIR[nt.indexOf(8)] || 'Trung cung'}: Bát Bạch</h3><p>Sao tài. Nơi hợp đặt két, bàn làm việc.</p></div></div>`)
  + sec('Mười ba năm tới', `<table class="stack"><thead><tr><th>Năm</th><th>Tuổi mụ</th><th>Sao</th><th>Tam Tai</th><th>Kim Lâu</th><th>Hoang Ốc</th><th>Làm nhà</th></tr></thead><tbody>${rows.map(x => `<tr class="${x.y === S.nam ? 'nay' : ''}"><td data-l="Năm"><b>${x.y} ${L.name(L.yearCC(x.y))}</b></td><td data-l="Tuổi mụ">${x.tuoi}</td><td data-l="Sao">${x.sao || ''}</td><td data-l="Tam Tai">${c(!x.tamTai, 'Năm thứ ' + x.tamTai)}</td><td data-l="Kim Lâu">${c(!x.kimLau, 'Phạm')}</td><td data-l="Hoang Ốc">${c(!x.hoangXau, x.hoang)}</td><td data-l="Làm nhà">${tx(lam(x), 'Được', 'Tránh')}</td></tr>`).join('')}</tbody></table>`);
};

V['mau-sac'] = () => {
  const P = me(), h = P.hanh, B = M.tuTru(P);
  const k = (t, i, y, ok) => `<div>${mausac(i)}<h3>${t} ${tx(ok, 'Nên dùng', 'Hạn chế')}</h3><p><b>${D.hanh[i].tenMau}</b>. ${y}</p></div>`;
  const e = D.hanh[h], s = D.hanh[sinhBoi(h)];
  return sec(`Màu sắc cho mệnh ${HANH[h]}`, `<div class="ba">${k('Tương sinh', sinhBoi(h), `${HANH[sinhBoi(h)]} sinh ${HANH[h]}: tốt nhất cho xe, ví, sơn tường, quần áo ngày quan trọng.`, 1)}${k('Bản mệnh', h, 'Cùng hành: ổn định, tự tin, dùng hằng ngày.', 1)}${k('Chế ngự', khacDuoc(h), `${HANH[h]} khắc ${HANH[khacDuoc(h)]}: dùng được khi cần quyết liệt, làm điểm nhấn.`, 1)}${k('Hao tiết', mod(h + 1, 5), `${HANH[h]} phải sinh cho ${HANH[mod(h + 1, 5)]}: dùng nhiều dễ mệt, chỉ nên phối nhỏ.`, 0)}${k('Tương khắc', khacBoi(h), `${HANH[khacBoi(h)]} khắc ${HANH[h]}: tránh làm màu chủ đạo.`, 0)}</div>`)
  + sec('Dùng màu ở đâu', `<table class="stack"><thead><tr><th>Nơi dùng</th><th>Màu chính</th><th>Điểm nhấn</th></tr></thead><tbody>${[['Xe, ví, điện thoại', s.tenMau, e.tenMau],['Tường phòng ngủ', `tông nhạt của ${s.tenMau}`, e.tenMau],['Phòng và bàn làm việc', e.tenMau, s.tenMau],['Phòng khách', `trung tính, phối ${s.tenMau}`, D.hanh[khacDuoc(h)].tenMau],['Trang phục phỏng vấn, ký kết', s.tenMau, 'phụ kiện ' + e.tenMau]].map(r => `<tr><td data-l="Nơi dùng"><b>${r[0]}</b></td><td data-l="Màu chính">${r[1]}</td><td data-l="Điểm nhấn">${r[2]}</td></tr>`).join('')}</tbody></table>`)
  + sec('Vật phẩm, số, cây', `<div class="ba"><div><h3>Số hợp</h3><p class="so" style="display:block;margin:0"><b>${s.so} và ${e.so}</b></p><p>Theo Hà đồ: số của hành sinh và bản mệnh. Hạn chế ${D.hanh[khacBoi(h)].so}.</p></div><div><h3>Đá và trang sức</h3><p>${s.da}; ${e.da}.</p></div><div><h3>Cây cảnh</h3><p>${s.cay}; ${e.cay}.</p></div><div><h3>Chất liệu, hình khối</h3><p>${e.vat}. Hình ${e.hinh} hoặc ${s.hinh}.</p></div><div><h3>Theo bát tự</h3><p>Ngũ hành nên bổ sung là ${B.dung.map(x => HANH[x]).join(' và ')}. Khi hai cách khác nhau, lấy màu mệnh cho đồ dùng lớn, màu bát tự cho phụ kiện.</p></div></div>`);
};

const namSel = (id, v, a = 1930, b = TODAY[2] + 10) => `<select id="${id}">${opts(range(a, b).reverse().map(y => [y, `${y} ${L.name(L.yearCC(y))}`]), v)}</select>`;
const fields = (p, x) => `<div class="hang"><label>Ngày<select id="${x}d">${opts(range(1, p.am ? 30 : 31).map(i => [i, i]), p.d)}</select></label><label>Tháng<select id="${x}m">${opts(range(1, 12).map(i => [i, i]), p.m)}</select></label><label>Năm sinh<input id="${x}y" type="number" inputmode="numeric" min="1900" max="2100" value="${p.y}"></label></div>
  <div class="hang"><label>Giới tính<select id="${x}nam">${opts([[1, 'Nam'], [0, 'Nữ']], p.nam ? 1 : 0)}</select></label><label>Loại lịch<select id="${x}am">${opts([[0, 'Dương lịch'], [1, 'Âm lịch'], [2, 'Âm lịch, tháng nhuận']], p.am ? (p.nhuan ? 2 : 1) : 0)}</select></label><label>Giờ sinh<select id="${x}gio">${opts(GIO, p.gio)}</select></label></div>`;
const readF = x => { const g = i => $('#' + x + i).value, am = +g('am'); return { nam: g('nam') === '1', d: +g('d'), m: +g('m'), y: +g('y'), am: am > 0, nhuan: am === 2, gio: +g('gio') }; };

V['hop-tuoi'] = () => {
  const A = me(), B = M.person(S.ban), H = B && M.hop(A, B), vc = S.mucdich === 'vc';
  const nu = B && (A.nam ? B : A), nu2 = B && A.nam !== B.nam;
  return sec('Hai người có hợp không', `<div class="hai"><div><h3>${ten(A)}</h3><p>${A.nam ? 'Nam' : 'Nữ'}, ${CAN[A.can]} ${CHI[A.chi]} ${A.lu.y}, ${A.nap.ten}, cung ${A.cung.ten}.</p><h3>Người kia</h3>
  ${S.hs.length > 1 ? `<div class="nutg" style="margin-bottom:12px">${S.hs.map((h, i) => i === S.cur ? '' : `<button data-act="laban" data-v="${i}">${esc(h.ten || 'Người ' + (i + 1))}</button>`).join('')}</div>` : ''}${fields(S.ban, 'b')}
  <label>Xem để<select id="mucdich">${opts([['vc', 'Kết hôn, vợ chồng'], ['lam', 'Làm ăn, hợp tác']], S.mucdich)}</select></label></div>
  <div>${!B ? '<p class="loi">Ngày sinh không có trong lịch, hãy kiểm tra lại.</p>' : `<div class="so"><div><span class="lab">Điểm hợp</span><b style="font-size:54px;line-height:1">${String(H.diem).replace('.', ',')}/10</b></div><div style="align-self:end">${tag(H.lop, H.muc)}</div></div><p>Người kia: ${CAN[B.can]} ${CHI[B.chi]} ${B.lu.y}, ${B.nap.ten}, cung ${B.cung.ten}.</p>
  ${H.out.map(o => `<div style="margin:14px 0"><b>${o[0]}</b> <span class="nho">${String(o[2]).replace('.', ',')}/2</span><div>${o[1]}</div><i style="display:block;height:8px;border-radius:4px;margin-top:5px;background:linear-gradient(90deg,var(--do) ${o[2] * 50}%,var(--ke) 0)"></i></div>`).join('')}`}</div></div>`)
  + (B ? sec(vc ? 'Lời khuyên cho hai vợ chồng' : 'Lời khuyên khi hợp tác', hopKhuyen(A, B, H, vc, nu, nu2)) : '');
};
function hopKhuyen(A, B, H, vc, nu, nu2) {
  const li = []; const s = H.out.map(o => o[2]);
  if (!s[0]) { const cau = range(0, 4).find(i => (A.hanh + 1) % 5 === i && (i + 1) % 5 === B.hanh || (B.hanh + 1) % 5 === i && (i + 1) % 5 === A.hanh); li.push(`Hai mệnh khắc nhau, dùng hành ${HANH[cau]} làm cầu nối: màu ${D.hanh[cau].tenMau} cho phòng chung.`); }
  if (!s[2]) li.push('Địa chi xung, hình hoặc hại: nên bàn việc lớn lúc bình tĩnh, có người hợp cả hai đứng giữa.');
  if (s[3] < 1) li.push(vc ? 'Cung phi phối nhau chưa đẹp: chọn đầu giường theo hướng tốt của người yếu sức hơn.' : 'Cung phi phối chưa đẹp: phân vai rõ, mỗi người ngồi theo hướng tốt riêng.');
  const g1 = M.batTrach(A.cung.q).filter(x => x.tot).map(x => x.huong), g2 = M.batTrach(B.cung.q).filter(x => x.tot).map(x => x.huong), ch = g1.filter(x => g2.includes(x));
  li.push(ch.length ? `Hướng tốt chung: ${ch.join(', ')}.` : 'Hai người khác nhóm Đông Tây tứ mệnh: nhà theo người đứng tên, giường và bàn theo từng người.');
  if (vc && nu2) { const ys = range(NAMAM, NAMAM + 5).filter(y => !M.vanHan(nu, y).kimLau); li.push(`Năm cô dâu không phạm Kim Lâu: ${ys.join(', ')}.`); }
  if (vc) li.push('<a href="#sinh-con">Xem năm sinh con hợp cha mẹ</a>, <a href="#tim-ngay">tìm ngày cưới</a>.');
  else li.push('<a href="#tim-ngay">Tìm ngày ký kết, khai trương</a>.');
  return `<ul>${li.map(x => `<li>${x}</li>`).join('')}</ul><p class="nho" style="margin-top:12px">Điểm thấp không có nghĩa là phải chia tay hay bỏ việc chung. Tình cảm và cách đối xử vẫn quyết định nhiều nhất.</p>`;
}
V['tuoi-hop'] = () => {
  const A = me(), ys = range(NAMAM - 75, NAMAM - 16), nx = S.nam, yc = L.yearCC(nx);
  const all = ys.flatMap(y => [true, false].map(n => ({ y, n, p: M.namPerson(y, n) }))).map(o => ({ ...o, h: M.hop(A, o.p) }));
  const lamAn = all.filter(o => Math.abs(o.y - A.lu.y) <= 20).sort((a, b) => b.h.diem - a.h.diem).slice(0, 12);
  const xd = ys.map(y => { const p = M.namPerson(y, true), r1 = L.chiRel(p.chi, A.chi), r2 = L.chiRel(p.chi, yc.chi), f = r => r.includes('hop6') || r.includes('hop3') ? 2 : r.some(x => ['xung', 'hai', 'hinh'].includes(x)) ? -2 : 0, h1 = M.relHanh(p.hanh, A.hanh), h2 = Math.abs(p.can - A.can); const v = M.vanHan({ lu: { y }, nam: true, chi: p.chi }, nx); return { y, p, d: f(r1) * 1.5 + f(r2) + (h1[0] === 'sinh cho' ? 2 : h1[1] - 1) + (h2 === 5 ? 1 : h2 === 6 || h2 === 4 ? -1 : 0) - (v.tamTai ? 1 : 0), t: [f(r1) > 0 && 'hợp tuổi chủ nhà', f(r2) > 0 && 'hợp năm', h1[0] === 'sinh cho' && 'mệnh sinh cho chủ nhà', h2 === 5 && 'thiên can hợp'].filter(Boolean) }; }).filter(o => o.t.length).sort((a, b) => b.d - a.d).slice(0, 8);
  const ky = CHI.filter((_, c) => L.chiRel(A.chi, c).some(x => ['xung', 'hai', 'hinh'].includes(x)));
  return sec('Tuổi hợp để kết hôn, làm ăn', `<p>Xếp theo điểm hợp với ${ten(A)}, trong khoảng hai mươi tuổi. Cần dè dặt với tuổi ${ky.join(', ')}.</p><table class="stack"><thead><tr><th>Năm sinh</th><th>Giới</th><th>Mệnh</th><th>Cung</th><th>Điểm</th></tr></thead><tbody>${lamAn.map(o => `<tr><td data-l="Năm sinh"><b>${o.y} ${L.name(o.p)}</b></td><td data-l="Giới">${o.n ? 'Nam' : 'Nữ'}</td><td data-l="Mệnh">${o.p.nap.ten}</td><td data-l="Cung">${o.p.cung.ten}</td><td data-l="Điểm">${String(o.h.diem).replace('.', ',')}/10</td></tr>`).join('')}</tbody></table>`)
  + sec(`Tuổi xông đất, mở hàng năm ${nx}`, `<div class="hang" style="max-width:320px"><label>Năm<select id="nam">${opts(range(NAMAM, NAMAM + 5).map(y => [y, `${y} ${L.name(L.yearCC(y))}`]), nx)}</select></label></div><div class="ba">${xd.map(o => `<div><h3>${L.name(o.p)} ${o.y}</h3><p>${o.p.nap.ten}: ${o.t.join(', ')}.</p></div>`).join('')}</div>`);
};
V['sinh-con'] = () => {
  const A = me(), B = M.person(S.ban) || M.person({ ...MAU, nam: !A.nam }), f = (c, p) => { const r = L.chiRel(c.chi, p.chi), h = M.relHanh(p.hanh, c.hanh), h2 = Math.abs(c.can - p.can); return (r.includes('hop6') || r.includes('hop3') ? 2 : r.some(x => ['xung', 'hai', 'hinh'].includes(x)) ? 0 : 1) + (h[0] === 'sinh cho' ? 2 : h[0] === 'được sinh bởi' ? 1.5 : h[1]) + (h2 === 5 ? 1 : h2 === 6 || h2 === 4 ? 0 : .5); };
  const rows = range(NAMAM, NAMAM + 9).map(y => { const c = M.namPerson(y, true), a = f(c, A), b = f(c, B); return { y, c, a, b, t: a + b }; });
  const g = (c, p) => { const r = L.chiRel(c.chi, p.chi), h = M.relHanh(c.hanh, p.hanh); return `con ${h[0]} ${p.nam ? 'cha' : 'mẹ'}${r.includes('hop6') || r.includes('hop3') ? ', địa chi hợp' : r.includes('xung') ? ', địa chi xung' : ''}`; };
  return sec('Năm sinh con hợp cha mẹ', `<p>${ten(A)} (${CAN[A.can]} ${CHI[A.chi]}) và người kia (${CAN[B.can]} ${CHI[B.chi]} ${B.lu.y}). Đổi người kia ở mục <a href="#hop-tuoi">Hai người</a>.</p><table class="stack"><thead><tr><th>Năm</th><th>Mệnh con</th><th>Với ${A.nam ? 'cha' : 'mẹ'}</th><th>Với ${B.nam ? 'cha' : 'mẹ'}</th><th>Điểm</th></tr></thead><tbody>${rows.map(r => `<tr><td data-l="Năm"><b>${r.y} ${L.name(r.c)}</b></td><td data-l="Mệnh con">${r.c.nap.ten}</td><td data-l="Với ${A.nam ? 'cha' : 'mẹ'}">${g(r.c, A)}</td><td data-l="Với ${B.nam ? 'cha' : 'mẹ'}">${g(r.c, B)}</td><td data-l="Điểm"><span>${tag(r.t >= 7 ? 'tot' : r.t >= 4.5 ? 'vua' : 'xau', String(r.t).replace('.', ',') + '/10')}</span></td></tr>`).join('')}</tbody></table><p class="nho" style="margin-top:12px">Con không hợp tuổi vẫn có thể hoà hợp. Sức khoẻ và sự sẵn sàng của cha mẹ quan trọng hơn năm sinh.</p>`);
};

const CHE = { 'Tuyệt Mệnh': 'Thiên Y', 'Ngũ Quỷ': 'Sinh Khí', 'Lục Sát': 'Diên Niên', 'Họa Hại': 'Phục Vị' };
V['huong-nha'] = () => {
  const P = me(), q = P.cung.q, d = M.dirOf(S.deg), b = M.du(q, d), bt = M.batTrach(q), F = M.phiTinh(S.deg, S.van), nt = M.namTinh(NAMAM), trach = [0, 2, 3, 4].includes(F.pt);
  const che = CHE[b.ten] && bt.find(x => x.ten === CHE[b.ten]), g = [7, 0, 1, 6, 8, 2, 5, 4, 3], lech = Math.abs(mod(S.deg + 7.5, 15) - 7.5);
  const phong = x => x.tot ? x.hop : x.hop;
  return sec('Hướng nhà', `<div class="hai"><div><div class="hang"><label>Độ la bàn<input id="deg" type="number" inputmode="numeric" min="0" max="359" value="${S.deg}"></label><label>Hoặc chọn sơn hướng<select id="son">${opts(M.SON.map((s, i) => [i * 15, `${s} (${i * 15}°, ${M.DIR[M.dirOf(i * 15)]})`]), M.sonOf(S.deg) * 15)}</select></label><label>Nhà xây thời kỳ<select id="van">${opts([[9, 'Từ 2024 (vận 9)'], [8, '2004–2023 (vận 8)'], [7, '1984–2003 (vận 7)'], [6, '1964–1983 (vận 6)']], S.van)}</select></label></div>
  <label>Xoay hướng<input id="degr" type="range" min="0" max="359" value="${S.deg}"></label>
  <h3 style="margin-top:18px">Nhà hướng ${b.huong}: ${b.ten} ${tx(b.tot)}</h3><p>${b.y}. Nhà toạ ${F.toa} hướng ${F.huong}, thuộc ${trach ? 'Đông' : 'Tây'} tứ trạch, ${trach === P.cung.dong ? 'cùng nhóm với bạn' : 'khác nhóm với bạn'} (${P.cung.dong ? 'Đông' : 'Tây'} tứ mệnh).</p>
  ${che ? `<p><b>Cách hoá giải:</b> lấy ${che.ten} chế ${b.ten}: quay mặt bếp, đầu giường hoặc bàn làm việc về ${che.huong}. Có thể mở cửa phụ, xoay cổng về ${bt.filter(x => x.tot).sort((a, b) => b.bac - a.bac).slice(0, 2).map(x => x.huong).join(' hoặc ')}.</p>` : ''}
  ${lech > 6 ? '<p class="bao">Góc này sát ranh giới hai sơn. Hãy đo lại ba lần ở các vị trí khác nhau trước khi kết luận.</p>' : ''}<p class="nho">Cách đo: đứng ở cửa chính nhìn ra, giữ điện thoại hoặc la bàn cách xa kim loại, đọc độ của hướng trước mặt.</p></div>${laBan(q, { deg: S.deg, vat: 'nha', act: 'huong', sel: d })}</div>`)
  + sec('Tám phương trong nhà nên đặt gì', `<table class="stack"><thead><tr><th>Phương</th><th>Du niên</th><th>Ý nghĩa</th><th>Hợp đặt</th></tr></thead><tbody>${[...bt].sort((a, b) => (b.tot - a.tot) || b.bac * (b.tot ? 1 : -1) - a.bac * (a.tot ? 1 : -1)).map(x => `<tr><td data-l="Phương"><b>${x.huong}</b></td><td data-l="Du niên"><span>${tag(x.tot ? 'tot' : 'xau', x.ten)}</span></td><td data-l="Ý nghĩa">${x.y}</td><td data-l="Hợp đặt">${phong(x)}</td></tr>`).join('')}</tbody></table>`)
  + sec('Huyền không phi tinh', `<div class="hai"><div><p>${tx(F.cuc[2], F.cuc[0], F.cuc[0])}</p><p>Nhà vận ${S.van}: ${F.cuc[1]}.</p><div class="pt">${g.map(i => `<div>${i < 8 ? M.DIR[i] : 'Trung cung'}<b><span>${F.son[i]}</span><span>${F.huongT[i]}</span></b><span>vận ${F.base[i]}</span> · <span class="n">năm ${nt[i]}</span></div>`).join('')}</div><p class="nho" style="margin-top:8px">Bắc ở trên. Số lớn bên trái là sơn tinh (người), bên phải là hướng tinh (tiền).</p></div>
  <div><h3>Sao bay năm ${NAMAM}</h3><table><tbody>${range(0, 8).map(i => { const s = D.phiTinh[nt[i]]; return `<tr><td><b>${i < 8 ? M.DIR[i] : 'Trung cung'}</b><br>${tag(s[2] ? 'tot' : 'xau', s[0])}</td><td>${s[1]}. Đặt ${s[3]}.</td></tr>`; }).join('')}</tbody></table></div></div>`)
  + sec('Lỗi hình thế thường gặp', `<p>Đánh dấu điều đang có ở nhà bạn để xem cách sửa.</p>${ckl('nha')}`);
};
const ckl = k => { const n = D.loi[k].filter((_, i) => S.tick[k + i]).length; return `<div>${D.loi[k].map((x, i) => `<label class="ck"><input type="checkbox" id="t${k}${i}" data-k="${k + i}"${S.tick[k + i] ? ' checked' : ''}><span>${x[0]}${S.tick[k + i] ? `<p>${x[1]}</p>` : ''}</span></label>`).join('')}</div><p style="margin-top:14px">${n ? tag('xau', `${n} điểm cần sửa`) : tag('tot', 'Chưa đánh dấu lỗi nào')}</p>`; };
function phong(k) {
  const C = D.phong[k], P = me(), q = P.cung.q, b = M.du(q, S[k]), bt = M.batTrach(q), h = P.hanh, uu = C.uu.map(t => bt.find(x => x.ten === t)), ho = D.hanh[h], si = D.hanh[sinhBoi(h)], kh = D.hanh[khacBoi(h)];
  const nt = M.namTinh(NAMAM), s5 = nt.indexOf(5);
  const meo = {
    ngu: [`Sơn tường tông nhạt của ${si.tenMau}, chăn ga phối ${ho.tenMau}. Tránh mảng lớn ${kh.tenMau}.`, 'Phòng vuông vức, có cửa sổ lấy gió, ban đêm kín sáng.', 'Mỗi bên giường một lối đi và một đèn cùng cỡ để cân bằng.', `Kích thước giường nên rơi vào cung tốt của <a href="#lo-ban">thước 42,9 cm</a>.`, 'Ưu tiên tường đặc sau đầu giường trước, hướng tốt sau.'],
    lam: [`Mặt bàn ${ho.tenMau} hoặc ${si.tenMau}; hình ${ho.hinh}.`, 'Bên trái (Thanh Long) đặt cao hơn: đèn, sách, máy tính. Bên phải (Bạch Hổ) để thấp và gọn.', `Trước mặt (Minh Đường) để trống. Góc trái phía trên đặt cây: ${ho.cay}.`, `Két hoặc ngăn tiền đặt ở phương ${bt.find(x => x.ten === 'Sinh Khí').huong}.`, 'Cốc nước để bên trái, giấy tờ quan trọng để ngăn riêng.', `Kích thước bàn theo cung Tài, Quan, Nghĩa, Mạng của <a href="#lo-ban">thước 42,9 cm</a>.`],
    bep: ['Nguyên tắc toạ hung hướng cát: đặt bếp ở phương xấu của bạn, quay mặt bếp về phương tốt.', `Phương có thể đặt bếp: ${bt.filter(x => !x.tot).map(x => x.huong).join(', ')}.`, 'Hướng bếp là hướng lưng người nấu quay về, với bếp có mặt điều khiển ở trước.', 'Giữa lửa và nước nên có khoảng gỗ hoặc mặt đá ít nhất 60 cm.', `Màu tủ bếp: ${si.tenMau}, hoặc vàng, be, nâu gỗ.`],
    tho: ['Đặt ở nơi yên tĩnh, cao, lưng tựa tường đặc, tầng cao nhất nếu có thể.', 'Bàn thờ toạ cát hướng cát: cả nơi đặt và hướng nhìn đều nên tốt.', `Phương nên đặt: ${uu.slice(0, 3).map(x => x.huong).join(', ')}.`, `Kích thước theo <a href="#lo-ban">thước 38,8 cm</a>: cung Đinh, Vượng, Nghĩa, Quan, Hưng, Tài.`, 'Ánh sáng ấm, không dùng đèn nhấp nháy, hương ít khói để giữ sức khoẻ.']
  }[k];
  return sec(C.ten, `<div class="hai"><div><p>Bấm vào một hướng trên la bàn để thử.</p><h3>${C.nhan} ${b.huong} ${tx(b.tot)}</h3><p><b>${b.ten}</b>: ${b.y.toLowerCase()}. ${b.tot ? 'Giữ hướng này được.' : `Nên đổi sang ${uu[0].huong}${k === 'ngu' ? ', hoặc nếu không xoay được thì kê giường nằm trong cung tốt của phòng.' : '.'}`}</p>
  <h3>Thứ tự ưu tiên cho ${ten(P)}</h3><table><tbody>${uu.map(x => `<tr><td><b>${x.huong}</b></td><td>${x.ten}</td><td>${x.y}</td></tr>`).join('')}</tbody></table>
  ${s5 === S[k] ? `<p class="bao" style="margin-top:14px">Năm ${NAMAM}, phương ${b.huong} có sao Ngũ Hoàng. Nếu phòng nằm ở phương này, tránh sửa chữa và đặt đồ đồng.</p>` : ''}</div>${laBan(q, { deg: S[k] * 45, vat: C.vat, act: 'phong-' + k, sel: S[k] })}</div>`)
  + sec('Bố trí', `<ul>${meo.map(x => `<li>${x}</li>`).join('')}</ul>`)
  + sec('Kiểm tra lỗi', `<p>Đánh dấu điều đang có để xem cách sửa.</p>${ckl(C.loi)}`);
}
V['phong-ngu'] = () => phong('ngu'); V['phong-lam-viec'] = () => phong('lam'); V['bep'] = () => phong('bep'); V['ban-tho'] = () => phong('tho');

V['lo-ban'] = () => {
  const mm = Math.round(S.cm * 10), r = M.loBan(mm), f = x => x === null ? 'không có' : String(x / 10).replace('.', ',') + ' cm';
  return sec('Thước Lỗ Ban', `<div class="hang" style="max-width:420px"><label>Kích thước (cm)<input id="cm" type="number" inputmode="decimal" step="0.1" min="0.1" max="3000" value="${S.cm}"></label></div><div class="nutg">${[81, 109, 120, 140, 160, 180, 200, 212].map(x => `<button data-act="cm" data-v="${x}">${x}</button>`).join('')}</div>`)
  + r.map((t, i) => { const [a, b] = M.loBanGan(mm, i); return sec(`Thước ${t.ten}`, `<p>${t.dung}.</p><div class="tl">${t.c.map(c => `<span class="${c[1] ? 'tot' : ''}">${c[0]}</span>`).join('')}<i style="left:${(t.pos * 100).toFixed(2)}%"></i></div><p>${tx(t.cung[1])} ${String(S.cm).replace('.', ',')} cm rơi vào cung <b>${t.cung[0]}</b>: ${t.cung[2]}. ${t.cung[1] ? '' : `Số tốt gần nhất: ${f(a)} hoặc ${f(b)}.`}</p>`); }).join('');
};

const dayBox = (T, viec) => {
  const P = me(), R = L.rate(T, viec, P), x = mod(T.dc.chi + 6, 12);
  return `<h2>${T.thu} ${dm([T.d, T.m, T.y])} ${tag(R.lop, R.muc)}</h2><p>Âm lịch ${T.lu.d}/${T.lu.m}${T.lu.leap ? ' nhuận' : ''}/${T.lu.y}. Ngày <b>${L.name(T.dc)}</b>, tháng ${L.name(T.mcc)}, năm ${L.name(T.ycc)}. Ngày hành ${HANH[T.nap.hanh]} (${T.nap.ten}). ${T.tietDay ? `Hôm nay vào tiết <b>${T.tiet}</b>.` : `Tiết ${T.tiet}.`}</p>
  <p>${T.than} ${T.hoangDao ? 'hoàng đạo' : 'hắc đạo'}, trực ${TRUC[T.truc]}, sao ${TU[T.tu]} (${T.tuTot ? 'tốt' : 'xấu'}).</p>
  ${R.g.length ? `<h3>Thuận</h3><ul>${R.g.map(a => `<li>${a}</li>`).join('')}</ul>` : ''}${R.b.length ? `<h3 style="margin-top:12px">Không thuận</h3><ul>${R.b.map(a => { const k = T.ky.find(z => z[0] === a); return `<li>${a}${k ? ': ' + k[1] : ''}</li>`; }).join('')}</ul>` : ''}
  <h3 style="margin-top:12px">Việc trong ngày</h3><p>Nên: ${Object.keys(VIEC).filter(k => k !== 'chung' && L.rate(T, k, P).lop === 'tot').map(k => VIEC[k].ten.toLowerCase()).join('; ') || 'việc thường ngày'}.</p><p>Tránh: ${Object.keys(VIEC).filter(k => k !== 'chung' && L.rate(T, k, P).lop === 'xau').map(k => VIEC[k].ten.toLowerCase()).join('; ') || 'không có việc kỵ lớn'}.</p>
  <p>Hỷ thần hướng ${T.hy}, Tài thần hướng ${T.tai}. Tuổi ${CHI[x]} xung ngày này.</p>`;
};
V['xem-ngay'] = () => {
  const [m, y] = S.thang, P = me(), n = L.fromJdn(L.jdn(1, m + 1 > 12 ? 1 : m + 1, m + 1 > 12 ? y + 1 : y) - 1)[0], off = mod(L.day(1, m, y).dow - 1, 7), T = L.day(...S.ngay);
  return sec('', `<div class="hai"><div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px"><button data-act="thang" data-v="-1" aria-label="Tháng trước">‹</button><h2 style="margin:0">Tháng ${m}/${y}</h2><button data-act="thang" data-v="1" aria-label="Tháng sau">›</button></div>
  <div class="lich">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<span>${x}</span>`).join('')}${'<span></span>'.repeat(off)}${range(1, n).map(d => { const t = L.day(d, m, y), r = L.rate(t, S.viec, P), nay = dm([d, m, y]) === dm(TODAY); return `<button class="${r.lop}${nay ? ' nay' : ''}" data-act="ngay" data-v="${d}" aria-pressed="${dm(S.ngay) === dm([d, m, y])}" aria-label="${d}/${m}, ${r.muc}">${d}<small>${t.lu.d === 1 || d === 1 ? t.lu.d + '/' + t.lu.m : t.lu.d}</small></button>`; }).join('')}</div>
  <p class="nho" style="margin-top:10px">Đỏ là tốt, sẫm là xấu, nhạt là bình thường. Chấm theo tuổi ${CHI[P.chi]} của ${ten(P)}.</p>
  <div class="hang"><label>Xem cho việc<select id="viec">${opts(Object.entries(VIEC).map(([k, v]) => [k, v.ten]), S.viec)}</select></label><label>Tới ngày<input id="toi" type="date" min="1900-01-31" max="2100-12-31" value="${iso(S.ngay)}"></label></div><button data-act="homnay">Hôm nay</button></div><div>${dayBox(T, S.viec)}</div></div>`)
  + sec('Giờ trong ngày', `<div class="gio">${T.gio.map(g => `<div class="${g.tot ? 'tot' : ''}"><b>${L.name(g.cc)} (${g.tu}h–${g.den}h)</b>${g.than}, ${g.tot ? 'hoàng đạo' : 'hắc đạo'}<br>Xuất hành: ${g.ln[0]}${L.chiRel(P.chi, g.chi).includes('xung') ? '<br>Xung tuổi bạn' : ''}</div>`).join('')}</div><p class="nho" style="margin-top:12px">Giờ xuất hành theo Lục Nhâm tiểu độn. Tốt: Đại An, Tốc Hỷ, Tiểu Cát. Xấu: Lưu Niên, Xích Khẩu, Không Vong.</p>`);
};
V['tim-ngay'] = () => {
  const P = me(), j = L.jdn(...S.tu), B = ['cuoi'].includes(S.viecTim) ? M.person(S.ban) : null;
  const ds = range(0, S.dai - 1).map(i => { const T = L.day(...L.fromJdn(j + i)), r = L.rate(T, S.viecTim, P), x = B && L.chiRel(B.chi, T.dc.chi).includes('xung'); return { T, r, x }; }).filter(o => o.r.lop === 'tot' && !o.x).sort((a, b) => b.r.s - a.r.s).slice(0, 12);
  const Y = L.toLunar(...S.tu).y, v = M.vanHan(P, Y), nha = S.viecTim === 'dongtho' && (v.tamTai || v.kimLau || v.hoangXau), cu = S.viecTim === 'cuoi' && M.vanHan(P.nam && B ? B : P, Y).kimLau && (!P.nam || (B && !B.nam));
  return sec('Tìm ngày tốt', `<div class="hang"><label>Việc<select id="viecTim">${opts(Object.entries(VIEC).filter(x => x[0] !== 'chung').map(([k, v]) => [k, v.ten]), S.viecTim)}</select></label><label>Từ ngày<input id="tu" type="date" min="1900-01-31" max="2100-12-31" value="${iso(S.tu)}"></label><label>Trong<select id="dai">${opts([[30, '30 ngày'], [90, '90 ngày'], [180, '6 tháng'], [365, '1 năm']], S.dai)}</select></label></div>
  ${nha ? `<p class="bao">Năm ${Y} bạn phạm ${[v.tamTai && 'Tam Tai', v.kimLau && 'Kim Lâu', v.hoangXau && 'Hoang Ốc'].filter(Boolean).join(', ')}. Nên mượn tuổi người khác làm nhà, hoặc dời năm.</p>` : ''}${cu ? `<p class="bao">Năm ${Y} cô dâu phạm Kim Lâu. Nhiều nhà dời năm hoặc cưới sau Đông chí.</p>` : ''}
  <p>${ds.length ? `${ds.length} ngày điểm cao nhất với tuổi ${CHI[P.chi]}${B ? `, đã bỏ ngày xung tuổi ${CHI[B.chi]} của người kia` : ''}.` : 'Không có ngày đủ tốt, hãy mở rộng khoảng thời gian.'}</p>
  <table class="stack"><thead><tr><th>Ngày</th><th>Âm lịch</th><th>Can chi</th><th>Lý do</th><th>Giờ tốt</th></tr></thead><tbody>${ds.map(({ T, r }) => `<tr><td data-l="Ngày"><span><b>${T.thu}, ${dm([T.d, T.m, T.y])}</b><br>${tag('tot', r.muc)}</span></td><td data-l="Âm lịch">${T.lu.d}/${T.lu.m}</td><td data-l="Can chi">${L.name(T.dc)}</td><td data-l="Lý do"><span>${r.g.join('; ')}${r.b.length ? `<br><span class="nho">Lưu ý: ${r.b.join('; ')}</span>` : ''}</span></td><td data-l="Giờ tốt">${T.gio.filter(g => g.tot && g.chi > 1 && g.chi < 11 && !L.chiRel(P.chi, g.chi).includes('xung')).map(g => `${CHI[g.chi]} ${g.tu}h–${g.den}h`).join(', ')}</td></tr>`).join('')}</tbody></table>`);
};
let doi = null;
V['doi-lich'] = () => {
  const a = doi || (doi = { d: TODAY, l: (() => { const x = L.toLunar(...TODAY); return [x.d, x.m, x.y, 0]; })() }), T = L.day(...a.d), s = L.toSolar(a.l[0], a.l[1], a.l[2], a.l[3]), tet = range(NAMAM, NAMAM + 5).map(y => [y, L.toSolar(1, 1, y)]);
  return sec('Đổi lịch dương và âm', `<div class="hai"><div><h3>Dương sang âm</h3><label>Ngày dương<input id="dd" type="date" min="1900-01-31" max="2100-12-31" value="${iso(a.d)}"></label><p class="so" style="display:block"><b>${T.lu.d}/${T.lu.m}${T.lu.leap ? ' nhuận' : ''}/${T.lu.y}</b></p><p>${T.thu}, ngày ${L.name(T.dc)}, tháng ${L.name(T.mcc)}, năm ${L.name(T.ycc)}, tiết ${T.tiet}.</p></div>
  <div><h3>Âm sang dương</h3><div class="hang"><label>Ngày<select id="ld">${opts(range(1, 30).map(i => [i, i]), a.l[0])}</select></label><label>Tháng<select id="lm">${opts(range(1, 12).map(i => [i, i]), a.l[1])}</select></label><label>Năm<input id="ly" type="number" min="1900" max="2100" value="${a.l[2]}"></label><label>Nhuận<select id="ln">${opts([[0, 'Không'], [1, 'Tháng nhuận']], a.l[3])}</select></label></div><p class="so" style="display:block"><b>${s ? dm(s) : 'Ngày này không có'}</b></p>${s ? `<p>${L.day(...s).thu}</p>` : ''}</div></div>`)
  + sec('Mùng một Tết', `<div class="ba">${tet.map(([y, t]) => `<div><h3>${L.name(L.yearCC(y))} ${y}</h3><p>${L.day(...t).thu}, ${dm(t)}, năm con ${GIAP[L.yearCC(y).chi]}.</p></div>`).join('')}</div>`);
};
const bo = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
V['kieng-ky'] = () => {
  const P = me(), v = M.vanHan(P, NAMAM), nt = M.namTinh(NAMAM), T = L.day(...TODAY), q = bo(S.q.trim());
  const ds = D.ky.map(([t, l]) => [t, q ? (bo(t).includes(q) ? l : l.filter(x => bo(x).includes(q))) : l]).filter(x => x[1].length);
  const xauH = M.batTrach(P.cung.q).filter(x => !x.tot).sort((a, b) => b.bac - a.bac);
  return sec('Riêng cho bạn', `<div class="ba"><div><h3>Hướng nên tránh</h3><p>${xauH.map(x => `${x.huong} (${x.ten})`).join(', ')}.</p></div><div><h3>Màu nên hạn chế</h3><p>${D.hanh[khacBoi(P.hanh)].tenMau}.</p></div><div><h3>Tuổi cần dè dặt</h3><p>Xung: ${CHI[mod(P.chi + 6, 12)]}. Hại: ${CHI.find((_, c) => L.chiRel(P.chi, c).includes('hai'))}.</p></div><div><h3>Năm ${NAMAM}</h3><p>${hanList(v).join(', ') || 'Không phạm hạn lớn'}. Không đào bới phía ${M.DIR[nt.indexOf(5)] || 'giữa nhà'}.</p></div><div><h3>Hôm nay</h3><p>${T.ky.length ? T.ky.map(k => `${k[0]}: ${k[1]}`).join('. ') : 'Không phải ngày kỵ lớn'}.</p></div></div>`)
  + sec('Sổ kiêng kỵ', `<label style="max-width:420px;margin-bottom:22px">Tìm kiêng kỵ<input id="q" type="search" value="${esc(S.q)}" placeholder="gương, cưới, mùng một"></label>${ds.length ? `<div class="cot">${ds.map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>` : '<p>Không thấy điều nào khớp. Thử từ khác ngắn hơn.</p>'}`);
};

const tamYeu = () => { const [c, p, b] = S.ty; return [['Cửa chính và phòng chủ', M.du(c, p)], ['Cửa chính và bếp', M.du(c, b)], ['Phòng chủ và bếp', M.du(p, b)]]; };
V['tam-yeu'] = () => {
  const T = tamYeu(), n = T.filter(x => x[1].tot).length, ten3 = ['Cửa chính', 'Phòng ngủ chủ nhà', 'Bếp'], g = [7, 0, 1, 6, 8, 2, 5, 4, 3];
  const tot = range(0, 7).filter(i => M.du(S.ty[0], i).tot).map(i => M.DIR[i]).join(', ');
  return sec('Cửa chính, phòng chủ và bếp', `<div class="hai"><div><p>Đứng giữa nhà, cầm la bàn xem mỗi nơi nằm ở phương nào.</p><div class="hang">${ten3.map((t, i) => `<label>${t}<select id="ty${i}">${opts(M.DIR.map((d, k) => [k, d]), S.ty[i])}</select></label>`).join('')}</div>
  ${T.map(([t, d]) => `<div style="margin:14px 0"><h3>${t} ${tx(d.tot, d.ten, d.ten)}</h3><p>${d.y}.</p></div>`).join('')}<p>${n === 3 ? 'Ba nơi cùng hoà hợp, giữ nguyên bố cục.' : `Với cửa ở ${M.DIR[S.ty[0]]}, phòng chủ và bếp nên nằm ở: ${tot}.`}</p></div>
  <div><div class="pt" style="margin-inline:auto">${g.map(i => `<div style="min-height:110px"><span class="n">${i < 8 ? M.DIR[i] : 'Giữa nhà'}</span>${ten3.filter((_, k) => S.ty[k] === i).map(t => `<div style="margin-top:6px">${tag('tot', t === 'Phòng ngủ chủ nhà' ? 'Phòng chủ' : t)}</div>`).join('')}</div>`).join('')}</div><p class="nho" style="text-align:center;margin:8px auto 0">Mặt bằng nhà, Bắc ở trên</p></div></div>`);
};
V['truong-phai'] = () => {
  const P = me(), b = M.du(P.cung.q, M.dirOf(S.deg)), F = M.phiTinh(S.deg, S.van), T = tamYeu(), n = T.filter(x => x[1].tot).length, l = D.loi.nha.filter((_, i) => S.tick['nha' + i]).length;
  const rows = [['Loan Đầu', l ? 'xau' : 'vua', l ? `${l} lỗi đã đánh dấu` : 'Chưa đánh dấu lỗi', 'huong-nha'], ['Bát Trạch', b.tot ? 'tot' : 'xau', `Hướng ${b.huong}: ${b.ten}`, 'huong-nha'], ['Huyền Không Phi Tinh', F.cuc[2] ? 'tot' : 'xau', `Vận ${S.van}, toạ ${F.toa} hướng ${F.huong}: ${F.cuc[0].toLowerCase()}`, 'huong-nha'], ['Dương Trạch Tam Yếu', n === 3 ? 'tot' : n ? 'vua' : 'xau', `${n}/3 cặp hoà hợp`, 'tam-yeu']];
  return sec('Các phái nói gì về nhà đang nhập', `<table class="stack"><thead><tr><th>Trường phái</th><th>Kết luận</th><th>Căn cứ</th><th>Nhập số liệu</th></tr></thead><tbody>${rows.map(r => `<tr><td data-l="Trường phái"><b>${r[0]}</b></td><td data-l="Kết luận"><span>${tag(r[1], { tot: 'Tốt', xau: 'Xấu', vua: 'Chưa rõ' }[r[1]])}</span></td><td data-l="Căn cứ">${r[2]}</td><td data-l="Nhập số liệu"><a href="#${r[3]}">Mở</a></td></tr>`).join('')}</tbody></table>
  <p style="margin-top:16px">Khi các phái khác nhau, làm theo thứ tự này: sửa lỗi hình thế trước, chọn hướng giường và bàn theo Bát Trạch, rồi dùng Phi Tinh để tránh phương xấu của năm.</p>`)
  + sec('Chín trường phái và cách app sử dụng', `<div class="ba">${D.phai.map(x => `<div><h3>${x.ten}</h3><p>${x.goc}</p><p><b>Xét:</b> ${x.xet}</p><p><b>Khi nào dùng:</b> ${x.dung}</p>${x.app.length ? `<p>${x.app.map(a => `<a href="#${a[0]}">${a[1]}</a>`).join(', ')}</p>` : ''}</div>`).join('')}</div>`)
  + sec('Đáng tin tới đâu', `<div class="hai"><div><p>Các phái trên đáng tham khảo vì có sách gốc, có phương pháp rõ và được dùng lâu đời. Điều đó khác với đã được khoa học chứng minh.</p><p>Một tổng quan năm 2023 xét 36 nghiên cứu định lượng: các phép đo phong thuỷ khá nhất quán, nhưng tác động lên con người vẫn chưa xác định được. Phần lớn nghiên cứu xét phái Loan Đầu.</p></div><div><h3>Nguồn tham khảo</h3><ul>${D.nguon.map(x => `<li><a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a></li>`).join('')}</ul></div></div>`);
};

V['cai-app'] = () => {
  const b = l => `<ol class="buoc">${l.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`;
  const ip = `<div><h3>iPhone, iPad</h3>${b(['Mở trang này bằng <b>Safari</b>. Nếu đang mở trong Zalo hay Facebook, chọn “Mở bằng Safari”.', 'Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên).', 'Chọn <b>Thêm vào Màn hình chính</b>, rồi bấm <b>Thêm</b>.'])}</div>`;
  const an = `<div><h3>Android</h3>${K.moi ? '<button class="chinh" data-act="cai">Cài ngay</button>' : b(['Mở trang này bằng <b>Chrome</b>.', 'Bấm dấu <b>ba chấm</b> ở góc trên.', 'Chọn <b>Thêm vào màn hình chính</b> hoặc <b>Cài đặt ứng dụng</b>.'])}</div>`;
  return sec('Cài lên điện thoại', K.caiRoi ? '<p>App đã được cài trên máy này.</p>' : `<div class="hai">${K.ios ? ip + an : an + ip}</div><p style="margin-top:20px">Cài xong, app mở toàn màn hình và dùng được khi mất mạng. Hãy nhập ngày sinh trong app đã cài, vì trên iPhone dữ liệu ở Safari không tự chuyển sang.</p>`);
};

// ---- khung ----
function nav() {
  const v = view(), g = NHOM.find(x => x[1].some(y => y[0] === v)) || ['', []];
  $('#nav').innerHTML = `<div class="g">${NHOM.map(x => `<a href="#${x[1][0][0]}"${x === g ? ' aria-current="true"' : ''}>${x[0]}</a>`).join('')}</div>${g[1].length > 1 ? `<div class="s" style="width:100%;padding:0"><div class="g wrap">${g[1].map(x => `<a href="#${x[0]}"${x[0] === v ? ' aria-current="page"' : ''}>${x[1]}</a>`).join('')}</div></div>` : ''}`;
  $('#nav').querySelectorAll('[aria-current]').forEach(a => { const p = a.parentElement; p.scrollLeft = a.offsetLeft - p.clientWidth / 2 + a.offsetWidth / 2; });
  const P = me(); $('#who').textContent = `${P.ten || 'Bạn'} · ${CAN[P.can]} ${CHI[P.chi]} ${P.lu.y}`;
}
function draw() {
  const a = document.activeElement, id = a && a.id, act = a && a.dataset && a.dataset.act, val = act && a.dataset.v, caret = id === 'q' ? a.selectionStart : null;
  $('#app').innerHTML = (S.hs.length ? '' : `<div class="mauxem"><div class="wrap"><span>Đang xem lá số mẫu. Nhập ngày sinh để xem kết quả của bạn.</span></div></div>`) + V[view()]();
  nav(); save();
  const f = id && $('#app').querySelector('#' + id) || act && $('#app').querySelector(`[data-act="${act}"][data-v="${val}"]`);
  if (f) { f.focus({ preventScroll: true }); if (caret !== null) f.setSelectionRange(caret, caret); }
}
let edit = 0;
function form(i, err, tmp) {
  edit = i; const p = tmp || S.hs[i] || { ...MAU, ten: '', gio: -1 }, moi = i >= S.hs.length, d = $('#dlg');
  d.innerHTML = `<form id="f" method="dialog"><h2 id="dlgT">${moi ? 'Thêm người' : 'Sửa thông tin'}</h2>
  ${S.hs.length ? `<div class="nutg" style="margin-bottom:16px">${S.hs.map((h, k) => `<button type="button" data-act="chon" data-v="${k}"${k === i ? ' class="chinh"' : ''}>${esc(h.ten || 'Người ' + (k + 1))}</button>`).join('')}<button type="button" data-act="them"${moi ? ' class="chinh"' : ''}>Thêm người</button></div>` : ''}
  <div class="hang"><label>Tên gọi<input id="pten" maxlength="40" autocomplete="off" value="${esc(p.ten || '')}"></label></div>${fields(p, 'p')}
  ${err ? `<p class="loi" role="alert">${err}</p>` : ''}<p class="nho">Giờ sinh cần cho lá số tử vi. Các mục khác không bắt buộc.</p>
  <div class="nutg"><button class="chinh" type="submit">Xem kết quả</button><button type="button" data-act="dong">Đóng</button>${moi ? '' : '<button type="button" data-act="xoa">Xoá người này</button>'}</div></form>`;
  if (!d.open) d.showModal();
  K.datHop(d);
}
const num = (v, a, b, d) => { v = parseFloat(v); return isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, v = +b.dataset.v;
  if (a === 'form') return form(S.hs.length ? S.cur : 0);
  if (a === 'cai') { const m = K.moi; K.moi = null; m.prompt(); return m.userChoice.then(draw); }
  if (a === 'dong') return $('#dlg').close();
  if (a === 'them') return form(S.hs.length);
  if (a === 'chon') { S.cur = v; S.cung = null; draw(); return form(v); }
  if (a === 'xoa') { S.hs.splice(edit, 1); S.cur = 0; S.cung = null; $('#dlg').close(); }
  if (a === 'laban') S.ban = { ...S.hs[v] };
  if (a === 'cung') S.cung = v;
  if (a === 'huong') S.deg = v * 45;
  if (a.startsWith('phong-')) S[a.slice(6)] = v;
  if (a === 'cm') S.cm = v;
  if (a === 'thang') { let [m, y] = S.thang; m += v; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } if (y < 1901 || y > 2099) return; S.thang = [m, y]; S.ngay = [1, m, y]; }
  if (a === 'ngay') S.ngay = [v, ...S.thang];
  if (a === 'homnay') { S.ngay = TODAY; S.thang = [TODAY[1], TODAY[2]]; }
  draw();
});
addEventListener('keydown', e => { const b = e.target.closest && e.target.closest('g[data-act]'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); b.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
addEventListener('submit', e => {
  e.preventDefault(); const p = { ten: $('#pten').value.trim(), ...readF('p') };
  const ok = p.y >= 1900 && p.y <= 2100 && Number.isInteger(p.y) && M.person(p);
  if (!ok) return form(edit, p.nhuan ? 'Năm này không nhuận tháng đó, hoặc ngày không có.' : 'Ngày sinh không có trong lịch, hãy kiểm tra lại.', p);
  S.hs[edit] = p; S.cur = edit; S.cung = null; $('#dlg').close(); draw();
});
addEventListener('change', e => {
  const t = e.target, i = t.id, v = t.value;
  if (t.closest('#dlg')) return;
  if (t.dataset.k) S.tick[t.dataset.k] = t.checked;
  else if (i === 'nam' || i === 'van' || i === 'dai') S[i] = +v;
  else if (i === 'deg' || i === 'son') S.deg = Math.round(num(v, 0, 360, S.deg)) % 360;
  else if (i === 'cm') S.cm = num(v, .1, 3000, S.cm);
  else if (['viec', 'viecTim', 'mucdich'].includes(i)) S[i] = v;
  else if (/^ty\d$/.test(i)) S.ty = S.ty.map((x, k) => k === +i[2] ? +v : x);
  else if (i === 'toi') { const a = unIso(v); if (!a) return; S.ngay = a; S.thang = [a[1], a[2]]; }
  else if (i === 'tu') { const a = unIso(v); if (!a) return; S.tu = a; }
  else if (i === 'dd') { const a = unIso(v); if (!a) return; doi.d = a; }
  else if (/^l[dmyn]$/.test(i)) doi.l = [+$('#ld').value, +$('#lm').value, num($('#ly').value, 1900, 2100, NAMAM) | 0, +$('#ln').value];
  else if (/^b(d|m|y|nam|am|gio)$/.test(i)) { const p = readF('b'); p.y = num(p.y, 1900, 2100, 1990) | 0; S.ban = p; }
  else return;
  draw();
});
addEventListener('input', e => { if (e.target.id === 'q') { S.q = e.target.value; draw(); } if (e.target.id === 'degr') { S.deg = +e.target.value; draw(); } });
addEventListener('hashchange', () => { draw(); K.lenDau(); });
addEventListener('moi-cai', () => { if (view() === 'cai-app') draw(); });
$('#caiapp').hidden = !K.web || K.caiRoi;
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => S);
const start = d => { if (d && d.hs) S = { ...S, ...d }; draw(); };
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
}
