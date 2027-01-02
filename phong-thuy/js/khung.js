// Chạy trước khi vẽ: nhận biết đang nằm trong Tân Chi Số, đã cài, hay mở trong trình duyệt.
const K = (() => {
  const nhung = /[?&]nhung=1/.test(location.search) && parent !== window;
  const caiRoi = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const web = /^https?:$/.test(location.protocol) && !window.claude && !nhung;
  const k = { nhung, caiRoi, web, moi: null, ios: /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) };
  if (nhung) {
    const R = document.documentElement; R.classList.add('nhung');
    try { const t = parent.document.documentElement.dataset.theme; if (t) R.dataset.theme = t; } catch {}
    // khung cao theo nội dung để trang chỉ có một thanh cuộn
    const bao = () => { try { frameElement.style.height = document.body.offsetHeight + 'px'; } catch {} };
    addEventListener('DOMContentLoaded', () => { const ro = new ResizeObserver(bao); ro.observe(document.body); bao(); });
  }
  k.lenDau = () => { if (!nhung) return scrollTo(0, 0); try { if (frameElement.getBoundingClientRect().top < 0) frameElement.scrollIntoView(); } catch {} };
  // hộp thoại hiện đúng chỗ đang nhìn khi nằm trong khung cao
  k.datHop = d => { if (!nhung) return; try { const r = frameElement.getBoundingClientRect(), h = parent.innerHeight; d.style.margin = '0 auto'; d.style.top = Math.max(8, 12 - r.top) + 'px'; d.style.maxHeight = Math.min(h - 90, h - Math.max(r.top, 0) - 90 < 360 ? h - 90 : h - Math.max(r.top, 0) - 90) + 'px'; } catch {} };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); k.moi = e; dispatchEvent(new Event('moi-cai')); });
  if (web && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  // mở lại app vào ngày khác thì nạp lại để "hôm nay" đúng
  const ngay = new Date().toDateString();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && new Date().toDateString() !== ngay) location.reload(); });
  return k;
})();
