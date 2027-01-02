/* Lịch & Phong thuỷ: mở app trong thư mục phong-thuy/ ngay trong Tân Chi Số */
(function(){
'use strict';
const L=[
 ['ptngay','Lịch âm & ngày giờ tốt','Lịch âm dương, ngày hoàng đạo, giờ tốt xấu theo tuổi','cal','xem-ngay','am lich hoang dao hac dao'],
 ['pttim','Tìm ngày tốt','Chọn ngày động thổ, khai trương, cưới hỏi, nhập trạch','check','tim-ngay','xem ngay cuoi dong tho'],
 ['ptdoi','Đổi lịch dương, âm','Chuyển ngày dương sang âm và ngược lại, can chi, tiết khí','conv','doi-lich','am duong tet'],
 ['ptban','Hướng bàn làm việc','Hướng ngồi, bố trí bàn, lỗi cần tránh trong phòng làm việc','grid','phong-lam-viec','ban lam viec van phong'],
 ['ptnha','Hướng nhà','Hướng nhà theo Bát Trạch và Phi Tinh, tám phương nên đặt gì','home','huong-nha','phong thuy nha cua'],
 ['ptngu','Phòng ngủ, bếp, bàn thờ','Hướng giường, bếp, bàn thờ và cách sửa lỗi bố trí','layers','phong-ngu','giuong bep ban tho'],
 ['ptloban','Thước Lỗ Ban','Tra kích thước cửa, bàn, đồ thờ rơi vào cung tốt hay xấu','num','lo-ban','kich thuoc cua'],
 ['ptmenh','Mệnh, màu sắc hợp','Mệnh, cung phi, màu, số, vật phẩm hợp tuổi','drop','tong-quan','mau sac menh tuoi'],
 ['pttuvi','Lá số tử vi','Lập lá số, bát tự và vận hạn từng năm','read','tu-vi','tu vi bat tu van han'],
 ['pthop','Hợp tuổi','Xem hai người hợp khắc, tuổi xông đất, năm sinh con','link','hop-tuoi','vo chong lam an'],
 ['ptky','Kiêng kỵ & trường phái','Sổ kiêng kỵ dân gian, nguồn gốc các trường phái','book','kieng-ky','kieng ky phong thuy']
];
L.forEach(([id,name,desc,icon,view,kw])=>TC.add({cat:'phongthuy',id,name,desc,icon,kw:'phong thuy '+kw,open(r){
  r.innerHTML=`<p class="note">Nội dung văn hoá dân gian, để tham khảo; không phải ý kiến của cơ quan. Ngày sinh bạn nhập chỉ lưu trên máy này. <a href="phong-thuy/index.html#${view}">Mở toàn màn hình</a></p>`;
  const f=document.createElement('iframe');f.src='phong-thuy/index.html?nhung=1#'+view;f.title=name;f.style.cssText='display:block;width:100%;height:70vh;border:1px solid var(--line);border-radius:14px';r.append(f)}}));
})();
