// Optional first-party site measurements via GA4. No Google requests before opt-in.
(() => {
  if (location.hostname !== 'yi99880.github.io') return;
  const id = 'G-9Y024YT5YD', key = 'yiAnalyticsChoice';
  const copy = {
    en: ['Analytics settings','Allow Google Analytics cookies to count visits and clicks?', 'Allow','Decline'],
    'zh-CN': ['统计设置','允许使用 Google Analytics Cookie 统计访问和点击吗？','允许','拒绝'],
    ko: ['분석 설정','방문과 클릭 집계를 위해 Google Analytics 쿠키를 허용하시겠어요?', '허용','거부'],
    ja: ['アクセス解析設定','訪問数とクリック数の集計に Google Analytics の Cookie を許可しますか？','許可','拒否'],
    es: ['Configurar estadísticas','¿Permites las cookies de Google Analytics para medir visitas y clics?', 'Permitir','Rechazar'],
    id: ['Pengaturan analitik','Izinkan cookie Google Analytics untuk menghitung kunjungan dan klik?', 'Izinkan','Tolak']
  };
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  const panel = document.createElement('aside');
  panel.style.cssText = 'position:fixed;z-index:9999;bottom:max(12px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 24px);box-sizing:border-box;border:1px solid #666;background:#161616;color:#fafafa;border-radius:12px;padding:12px 16px;font:14px/1.5 system-ui;text-align:center';
  const question = document.createElement('div');
  function button(parent, action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'background:transparent;color:inherit;border:1px solid currentColor;border-radius:20px;font:13px system-ui;cursor:pointer;margin:8px 5px 0;padding:6px 16px';
    b.onclick = action;
    parent.append(b);
    return b;
  }
  panel.append(question);
  const yes = button(panel, () => choose('yes'));
  const no = button(panel, () => choose('no'));
  const settings = button(document.querySelector('footer'), () => {panel.hidden = false; yes.focus()});
  settings.style.cssText += ';border:0;text-decoration:underline;padding:6px;margin:0';
  function translate() {
    [settings.textContent,question.textContent,yes.textContent,no.textContent] = copy[document.documentElement.lang] || copy.en;
  }
  translate();
  document.querySelector('#lang').addEventListener('change',translate);
  panel.hidden = choice === 'yes' || choice === 'no';
  document.body.append(panel);
  function choose(value) {
    const wasOn = choice === 'yes';
    choice = value;
    try { localStorage.setItem(key,value); } catch {}
    panel.hidden = true;
    if (!wasOn && value === 'yes') start();
    if (wasOn && value === 'no') {
      window['ga-disable-' + id] = true;
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.trim().split('=')[0];
        if (name === '_ga' || name === '_ga_' + id.slice(2))
          document.cookie = name + '=;Max-Age=0;Path=/;Secure';
      }
      location.reload();
    }
  }
  window.addEventListener('storage', e => { if (e.key === key && e.newValue !== choice) location.reload() });
  if (choice === 'yes') start();
  function start() {
    window.dataLayer = window.dataLayer || [];
    function tag(){ window.dataLayer.push(arguments); }
    tag('js',new Date());
    tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',page_location:location.origin+location.pathname});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    function track(name,title,extra={}) {
      if (choice === 'yes') tag('event',name,{content_id:title,archive_language:document.documentElement.lang,...extra});
    }
    // Enhanced measurement supplies "click" for all outbound links.
    function click(e) {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented) return;
      const work = a.closest('article, .row, #reader');
      if (!work) return;
      const title = work.querySelector('h3, strong, #storyTitle')?.textContent;
      if (a.matches('.full')) track('photo_open',title);
      else if (a.origin !== location.origin) track('work_click',title,{link_domain:a.hostname});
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
  }
})();
