// Cookieless archive metrics.
(() => {
  const websiteId = '682b1e92-1b31-4770-a2d7-2cc4281dc8fc';
  if (location.hostname !== 'yi99880.github.io') return;
  // Retire only the archive's own former analytics settings and cookies.
  try {
    const optedOut = localStorage.getItem('yiAnalyticsChoice') === 'no';
    if (!optedOut) localStorage.removeItem('yiAnalyticsChoice');
    for (const name of ['_ga', '_ga_9Y024YT5YD']) {
      if (document.cookie.split(';').some(part => part.trim().startsWith(name + '=')))
        document.cookie = name + '=;Max-Age=0;Path=/;Secure';
    }
    if (optedOut) return;
  } catch { return; }
  if (!websiteId || navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  const script = document.createElement('script');
  script.defer = true;
  script.src = 'https://cloud.umami.is/script.js';
  script.dataset.websiteId = websiteId;
  script.dataset.excludeSearch = 'true';
  script.dataset.excludeHash = 'true';
  script.referrerPolicy = 'origin';
  const pending = [];
  script.onload = () => {
    for (const args of pending.splice(0)) window.umami?.track(...args);
  };
  document.head.append(script);

  function track(name, title, extra = {}) {
    const data = { title, ...extra };
    if (window.umami) window.umami.track(name, data);
    else if (pending.length < 30) pending.push([name, data]);
  }
  function click(e) {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented) return;
    const work = a.closest('article, .row, #reader');
    if (!work) {
      if (a.origin !== location.origin) track('outbound_click',a.hostname);
      return;
    }
    const title = work.querySelector('h3, strong, #storyTitle')?.textContent;
    if (a.matches('.full')) track('photo_open',title);
    else if (a.origin !== location.origin) track('work_click',title,{platform:a.hostname === 'b23.tv' ? 'Bilibili' : 'X'});
  }
  document.addEventListener('click',click);
  document.addEventListener('auxclick',e => { if (e.button === 1) click(e) });
  document.querySelector('#lang').addEventListener('change',()=>track('language_change',document.documentElement.lang));
  const modal = document.getElementById('reader');
  if (!modal) return;
  let lastTitle, lastFrame;
  function read() {
    if (!modal.open) { lastTitle = lastFrame = null; return; }
    const title = modal.querySelector('#storyTitle').textContent;
    const frame = parseInt(modal.querySelector('#counter').textContent,10);
    if (title !== lastTitle) track('gallery_open',title);
    else if (frame !== lastFrame) track('gallery_turn',title,{frame_number:frame});
    lastTitle = title;
    lastFrame = frame;
  }
  new MutationObserver(read).observe(modal,{attributes:true,attributeFilter:['open'],childList:true,subtree:true});
  read();
})();
