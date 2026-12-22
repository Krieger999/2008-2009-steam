/* Client language for the theme's own labels: Steam's language setting, read once. */
window.O9L ||= (() => {
  const T = {
    news: { german: 'News', french: 'Actualités', spanish: 'Noticias', latam: 'Noticias', italian: 'Notizie', portuguese: 'Notícias', brazilian: 'Notícias', russian: 'Новости', ukrainian: 'Новини', polish: 'Aktualności', dutch: 'Nieuws', swedish: 'Nyheter', danish: 'Nyheder', norwegian: 'Nyheter', finnish: 'Uutiset', czech: 'Novinky', hungarian: 'Hírek', turkish: 'Haberler', romanian: 'Știri', japanese: 'ニュース', koreana: '뉴스', schinese: '新闻', tchinese: '新聞' },
    friends: { german: 'Freunde', french: 'Amis', spanish: 'Amigos', latam: 'Amigos', italian: 'Amici', portuguese: 'Amigos', brazilian: 'Amigos', russian: 'Друзья', ukrainian: 'Друзі', polish: 'Znajomi', dutch: 'Vrienden', swedish: 'Vänner', danish: 'Venner', norwegian: 'Venner', finnish: 'Kaverit', czech: 'Přátelé', hungarian: 'Barátok', turkish: 'Arkadaşlar', romanian: 'Prieteni', japanese: 'フレンド', koreana: '친구', schinese: '好友', tchinese: '好友' },
    servers: { german: 'Server', french: 'Serveurs', spanish: 'Servidores', latam: 'Servidores', italian: 'Server', portuguese: 'Servidores', brazilian: 'Servidores', russian: 'Серверы', ukrainian: 'Сервери', polish: 'Serwery', dutch: 'Servers', swedish: 'Servrar', danish: 'Servere', norwegian: 'Servere', finnish: 'Palvelimet', czech: 'Servery', hungarian: 'Szerverek', turkish: 'Sunucular', romanian: 'Servere', japanese: 'サーバー', koreana: '서버', schinese: '服务器', tchinese: '伺服器' },
    settings: { german: 'Einstellungen', french: 'Paramètres', spanish: 'Parámetros', latam: 'Configuración', italian: 'Impostazioni', portuguese: 'Definições', brazilian: 'Configurações', russian: 'Настройки', ukrainian: 'Налаштування', polish: 'Ustawienia', dutch: 'Instellingen', swedish: 'Inställningar', danish: 'Indstillinger', norwegian: 'Innstillinger', finnish: 'Asetukset', czech: 'Nastavení', hungarian: 'Beállítások', turkish: 'Ayarlar', romanian: 'Setări', japanese: '設定', koreana: '설정', schinese: '设置', tchinese: '設定' },
    support: { german: 'Support', french: 'Support', spanish: 'Soporte', latam: 'Soporte', italian: 'Supporto', portuguese: 'Suporte', brazilian: 'Suporte', russian: 'Поддержка', ukrainian: 'Підтримка', polish: 'Pomoc', dutch: 'Ondersteuning', swedish: 'Support', danish: 'Support', norwegian: 'Kundestøtte', finnish: 'Tuki', czech: 'Podpora', hungarian: 'Támogatás', turkish: 'Destek', romanian: 'Asistență', japanese: 'サポート', koreana: '지원', schinese: '客服', tchinese: '客服' },
    update: { german: 'Update', french: 'Mise à jour', spanish: 'Actualización', latam: 'Actualización', italian: 'Aggiornamento', brazilian: 'Atualização', portuguese: 'Atualização', russian: 'Обновление', polish: 'Aktualizacja', dutch: 'Update' },
    metascore: {},
    ready: { german: '100 % - Fertig', french: '100 % - Prêt', spanish: '100 % - Listo', latam: '100 % - Listo', italian: '100% - Pronto', portuguese: '100% - Pronto', brazilian: '100% - Pronto', russian: '100% - Готово', ukrainian: '100% - Готово', polish: '100% - Gotowe', dutch: '100% - Gereed', swedish: '100 % - Klart', danish: '100 % - Klar', norwegian: '100 % - Klar', finnish: '100 % - Valmis', czech: '100 % - Připraveno', hungarian: '100% - Kész', turkish: '%100 - Hazır', romanian: '100% - Gata', japanese: '100% - 準備完了', koreana: '100% - 준비 완료', schinese: '100% - 就绪', tchinese: '100% - 就緒' },
    stream: { german: 'Bereit zum Streamen', french: 'Prêt pour le streaming', spanish: 'Listo para retransmitir', latam: 'Listo para transmitir', italian: 'Pronto per lo streaming', portuguese: 'Pronto para transmitir', brazilian: 'Pronto para transmitir', russian: 'Готово к трансляции', polish: 'Gotowe do strumieniowania', dutch: 'Klaar om te streamen', japanese: 'ストリーミング可能', koreana: '스트리밍 준비 완료', schinese: '可以串流', tchinese: '可以串流' },
    notinst: { german: 'Nicht installiert', french: 'Non installé', spanish: 'No instalado', latam: 'No instalado', italian: 'Non installato', portuguese: 'Não instalado', brazilian: 'Não instalado', russian: 'Не установлено', ukrainian: 'Не встановлено', polish: 'Nie zainstalowano', dutch: 'Niet geïnstalleerd', swedish: 'Inte installerat', danish: 'Ikke installeret', norwegian: 'Ikke installert', finnish: 'Ei asennettu', czech: 'Nenainstalováno', hungarian: 'Nincs telepítve', turkish: 'Yüklü değil', romanian: 'Neinstalat', japanese: '未インストール', koreana: '설치되지 않음', schinese: '未安装', tchinese: '未安裝' },
    colstatus: { russian: 'Статус', ukrainian: 'Статус', japanese: 'ステータス', koreana: '상태', schinese: '状态', tchinese: '狀態', polish: 'Stan', czech: 'Stav', hungarian: 'Állapot', turkish: 'Durum', finnish: 'Tila', swedish: 'Status', italian: 'Stato', spanish: 'Estado', latam: 'Estado', portuguese: 'Estado', brazilian: 'Status', french: 'Statut', romanian: 'Stare' },
    developer: { german: 'Entwickler', french: 'Développeur', spanish: 'Desarrollador', latam: 'Desarrollador', italian: 'Sviluppatore', portuguese: 'Produtora', brazilian: 'Desenvolvedor', russian: 'Разработчик', ukrainian: 'Розробник', polish: 'Producent', dutch: 'Ontwikkelaar', swedish: 'Utvecklare', danish: 'Udvikler', norwegian: 'Utvikler', finnish: 'Kehittäjä', czech: 'Vývojář', hungarian: 'Fejlesztő', turkish: 'Geliştirici', japanese: '開発元', koreana: '개발사', schinese: '开发商', tchinese: '開發商' },
    newsLink: { german: 'News', french: 'Actus', spanish: 'Noticias', latam: 'Noticias', italian: 'Notizie', brazilian: 'Notícias', portuguese: 'Notícias', russian: 'Новости', polish: 'Aktualności', dutch: 'Nieuws' },
  };
  const EN = { ready: 'Ready to play', stream: 'Ready to stream', notinst: 'Not installed', colstatus: 'Status', news: 'News', friends: 'Friends', servers: 'Servers', settings: 'Settings', support: 'Support', update: 'Update', metascore: 'Metascore', developer: 'Developer', newsLink: 'News' };
  const BY_CODE = { de: 'german', fr: 'french', es: 'spanish', it: 'italian', pt: 'portuguese', 'pt-br': 'brazilian', ru: 'russian', uk: 'ukrainian', pl: 'polish', nl: 'dutch', sv: 'swedish', da: 'danish', nb: 'norwegian', no: 'norwegian', fi: 'finnish', cs: 'czech', hu: 'hungarian', tr: 'turkish', ro: 'romanian', ja: 'japanese', ko: 'koreana', 'zh-cn': 'schinese', 'zh-tw': 'tchinese', zh: 'schinese' };
  const guess = () => { const c = (document.documentElement.lang || navigator.language || 'en').toLowerCase(); return BY_CODE[c] || BY_CODE[c.split('-')[0]] || 'english'; };
  const api = { lang: guess(), t: k => T[k]?.[api.lang] || EN[k] || k, listeners: [] };
  const sc = (() => { for (const w of [window, window.opener, window.top]) { try { if (w?.SteamClient?.Settings) return w.SteamClient; } catch {} } return null; })();
  Promise.resolve(sc?.Settings?.GetCurrentLanguage?.()).then(l => {
    if (typeof l === 'string' && l && l !== api.lang) { api.lang = l.toLowerCase(); api.listeners.forEach(f => f()); }
  }).catch(() => {});
  api.on = f => api.listeners.push(f);
  const VARS = { ready: '--o9-ready', stream: '--o9-stream', notinst: '--o9-not-installed', colstatus: '--o9-col-status' }, mine = new Set();
  const paint = () => {
    const root = document.documentElement, cs = getComputedStyle(root);
    for (const [k, v] of Object.entries(VARS)) {
      if (!mine.has(v) && cs.getPropertyValue(v).trim()) continue;      // the user set it in colors.css
      root.style.setProperty(v, JSON.stringify(api.t(k))); mine.add(v);
    }
  };
  api.listeners.push(paint); paint();
  return api;
})();

/* Adds the icon dock and the account name in the title bar. The theme still works without it. */
(() => {
  if (window.__o9) return; window.__o9 = true;
  const svg = s => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">${s}</svg>`)}")`;
  const ITEMS = [
    ['news', 'steam://url/NewsHomePage', svg('<path fill-rule="evenodd" d="M5 3h14l6 6v18H5zM9 9h7v2H9zm0 5h12v2H9zm0 4h12v2H9zm0 4h8v2H9z"/>')],
    ['friends', 'steam://open/friends', svg('<circle cx="10" cy="10" r="5"/><path d="M1 27c0-8 3-11 9-11s9 3 9 11z"/><circle cx="21" cy="12" r="4"/><path d="M21 27h8c0-7-2-10-8-10l-2 .3c1.500 2.400 2 5 2 9.700z"/>')],
    ['servers', 'steam://open/servers', svg('<g fill="none" stroke="#000" stroke-width="2"><circle cx="15" cy="15" r="12"/><ellipse cx="15" cy="15" rx="5.500" ry="12"/><path d="M3 15h24M5 9h20M5 21h20"/></g>')],
    ['settings', 'steam://open/settings', svg('<g fill="none" stroke="#000" stroke-width="3"><path d="M4 4h22v22H4z"/><path stroke-width="4" d="M9 14l5 6 8-11"/></g>')],
    ['support', 'steam://url/HelpFrontPage', svg('<path fill-rule="evenodd" d="M15 2a13 13 0 1 0 0 26 13 13 0 0 0 0-26zM9.500 12c0-4 2.500-6 5.700-6 3.300 0 5.600 2 5.600 5 0 4-4 4-4 7h-3.500c0-5 3.700-5 3.700-7 0-1.200-.8-1.800-1.900-1.800-1.300 0-2 .9-2 2.800zM13.200 20h3.700v3.700h-3.700z"/>')],
  ];
  const go = url => { const u = window.SteamClient?.URL; u?.ExecuteSteamURL ? u.ExecuteSteamURL(url) : (location.href = url); };
  function apply() {
    const bar = document.querySelector('._--1xTZwIX4E-');
    if (bar && !bar.querySelector('.o9-dock')) {
      const dock = document.createElement('div'); dock.className = 'o9-dock';
      for (const [key, url, icon] of ITEMS) {
        const b = document.createElement('button'), i = document.createElement('i'), s = document.createElement('span');
        s.dataset.o9t = key; s.textContent = O9L.t(key);
        i.style.setProperty('--g', icon); b.append(i, s); b.onclick = () => go(url); dock.append(b);
      }
      bar.append(dock);
    }
    const row = document.querySelector('.oLRWSnXHl10-');
    const name = document.querySelector('.VqBHOVNze5M->div:not([class])')?.textContent?.trim();
    if (row && name) { const t = 'STEAM - ' + name; if (row.dataset.o9Title !== t) row.dataset.o9Title = t; }
  }
  O9L.on(() => document.querySelectorAll('[data-o9t]').forEach(n => { n.textContent = O9L.t(n.dataset.o9t); }));
  let queued = 0;
  const later = () => { if (!queued) queued = setTimeout(() => { queued = 0; apply(); }, 150); };
  const start = () => { apply(); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); };
  document.body ? start() : addEventListener('DOMContentLoaded', start);
})();

/* Classic list: Update, Metascore and Developer columns, as in the 2008-09 "My games" tab.
   Steam keeps the app id in React, not the DOM, so each visible row is read through its React fiber.
   Developers come from the library's own app-details store, fetched a few at a time and cached. */
(() => {
  if (window.__o9cols) return; window.__o9cols = true;
  const de = () => O9L.lang === 'german';
  const L = { get upd() { return O9L.t('update'); }, get meta() { return O9L.t('metascore'); }, get dev() { return O9L.t('developer'); }, get news() { return O9L.t('newsLink'); } };
  const SHORTCUT = 1073741824;
  const go = url => { const u = (window.SteamClient || store('SteamClient'))?.URL; u?.ExecuteSteamURL ? u.ExecuteSteamURL('steam://openurl/' + url) : window.open(url); };

  // Steam builds the library from its shared JS context, so the stores usually live in window.opener, not here
  function store(name) {
    for (const w of [window, window.opener, window.parent, window.top]) { try { if (w && w[name]) return w[name]; } catch {} }
    try { for (const w of window.SteamUIStore?.WindowStore?.SteamUIWindows || []) if (w?.BrowserWindow?.[name]) return w.BrowserWindow[name]; } catch {}
    return null;
  }
  const idFrom = v => { const n = +v; return n > 0 && n < 4294967296 ? n : 0; };
  function appOf(row) {
    for (const el of [row, row.firstElementChild, row.parentElement]) {
      if (!el) continue;
      const k = Object.keys(el).find(k => k.startsWith('__reactFiber$') || k.startsWith('__reactInternalInstance$'));
      for (let f = k && el[k], i = 0; f && i < 25; f = f.return, i++) {
        const p = f.memoizedProps; if (!p || typeof p !== 'object') continue;
        const a = idFrom(p.appid ?? p.appID ?? p.unAppID ?? p.overview?.appid ?? p.app?.appid);
        if (a) return a;
      }
    }
    // no React data: the game icon's address carries the app id
    for (const img of row.querySelectorAll('img')) { const m = (img.getAttribute('src') || '').match(/\/(?:apps|assets|icons?)\/(\d+)\//); if (m) return +m[1]; }
    return 0;
  }
  // developer cache: id -> [name, url, savedAt]; '' name = Steam has none
  const KEY = 'o9-dev2', MONTH = 2592e6;
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch {}
  let saveQ = 0;
  const save = () => { saveQ ||= setTimeout(() => { saveQ = 0; try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch {} }, 1500); };
  const put = (id, name, url) => { cache[id] = [name || '', url || '', Date.now()]; save(); };
  const boxes = new Map();                       // app id -> cells currently showing it
  const refresh = ids => { for (const id of ids) for (const box of boxes.get(id) || []) if (box.isConnected) fill(box.parentElement, id); };

  function developer(id) {
    const c = cache[id];
    if (c && Date.now() - c[2] < MONTH) return c[0] ? c : null;
    const d = store('appDetailsStore')?.GetAppData?.(id)?.associationData?.rgDevelopers?.[0];
    if (d) { put(id, d.strName, d.strURL); return cache[id]; }
    want(id, true);
    return c && c[0] ? c : null;                 // stale entries still show while they refresh
  }

  // Fetching: many apps per request from the Steam store API, falling back to Steam's own per-app lookup
  const queue = [], queued = new Set();
  let bulkOK = true, running = 0, timer = 0;
  function want(id, now) {
    if (queued.has(id)) { if (now) { const i = queue.indexOf(id); if (i > 0) { queue.splice(i, 1); queue.unshift(id); } } return; }
    queued.add(id); now ? queue.unshift(id) : queue.push(id);
    timer ||= setTimeout(pump, now ? 30 : 400);
  }
  async function bulk(ids) {
    const body = { ids: ids.map(appid => ({ appid })), context: { language: O9L.lang, country_code: 'US' }, data_request: { include_basic_info: true } };
    const r = await fetch('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=' + encodeURIComponent(JSON.stringify(body)));
    if (!r.ok) throw new Error(r.status);
    const items = (await r.json())?.response?.store_items || [];
    const got = new Set();
    for (const it of items) {
      const d = it.basic_info?.developers?.[0];
      if (!it.appid) continue;
      got.add(it.appid);
      put(it.appid, d?.name, d?.creator_clan_account_id ? `https://store.steampowered.com/curator/${d.creator_clan_account_id}/` : '');
    }
    for (const id of ids) if (!got.has(id)) put(id, '', '');   // delisted or not on the store
  }
  function single(id) {
    const s = store('appDetailsStore');
    return Promise.resolve(s?.RequestAssociationData?.(id)).catch(() => {}).then(() => {
      const d = s?.GetAppData?.(id)?.associationData?.rgDevelopers?.[0];
      put(id, d?.strName, d?.strURL);
    });
  }
  async function pump() {
    timer = 0;
    while (queue.length && running < (bulkOK ? 2 : 6)) {
      const ids = queue.splice(0, bulkOK ? 100 : 1);
      running++;
      (async () => {
        try { if (bulkOK) { try { await bulk(ids); } catch { bulkOK = false; await Promise.all(ids.map(single)); } } else await single(ids[0]); }
        finally { running--; for (const id of ids) queued.delete(id); refresh(ids); pump(); }
      })();
    }
  }
  // warm the cache for the whole library once things have settled, so scrolling finds names ready
  setTimeout(() => {
    const st = store('appStore'), all = st?.allApps || [];
    for (const o of all) if (o?.appid && o.app_type !== SHORTCUT && !(cache[o.appid] && Date.now() - cache[o.appid][2] < MONTH)) want(o.appid, false);
  }, 2500);

  const link = (text, url) => { const a = document.createElement('span'); a.className = 'o9-link'; a.textContent = text; a.title = url;
    a.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); go(url); });
    for (const t of ['mousedown', 'dblclick', 'contextmenu']) a.addEventListener(t, e => e.stopPropagation()); return a; };

  function fill(row, id) {
    let box = row.querySelector(':scope>.o9-cols');
    if (!box) { box = document.createElement('div'); box.className = 'o9-cols'; box.innerHTML = '<span class="o9-c-upd"></span><span class="o9-c-meta"></span><span class="o9-c-dev"></span>'; row.append(box); }
    if (box.dataset.app != id) { const old = boxes.get(+box.dataset.app); old?.delete(box); box.dataset.app = id; (boxes.get(id) || boxes.set(id, new Set()).get(id)).add(box); }
    const ov = store('appStore')?.GetAppOverviewByAppID?.(id);
    const dev = ov && ov.app_type !== SHORTCUT ? developer(id) : null;
    const sig = id + '|' + (ov?.metacritic_score || '') + '|' + (dev ? dev[0] : '');
    if (box.dataset.sig === sig) return;
    box.dataset.sig = sig;
    const [u, m, d] = box.children; u.replaceChildren(); m.replaceChildren(); d.replaceChildren();
    if (!ov || ov.app_type === SHORTCUT) return;
    u.append(link(L.news, `https://store.steampowered.com/news/app/${id}`));
    if (ov.metacritic_score) m.append(link(String(ov.metacritic_score), `https://www.metacritic.com/search/${encodeURIComponent(ov.display_name || '')}/`));
    if (dev) d.append(link(dev[0], dev[1] || `https://store.steampowered.com/search/?developer=${encodeURIComponent(dev[0])}`));
  }
  function apply() {
    const head = document.querySelector('.jsz9DAW75D8- ._74kpZ34FrZw-');
    if (head && !head.querySelector('.o9-hcols')) {
      const h = document.createElement('div'); h.className = 'o9-hcols';
      for (const [c, t] of [['upd', L.upd], ['meta', L.meta], ['dev', L.dev]]) { const s = document.createElement('span'); s.className = 'o9-c-' + c; s.dataset.o9t = { upd: 'update', meta: 'metascore', dev: 'developer' }[c]; s.textContent = t; h.append(s); }
      head.append(h);
    }
    for (const row of document.querySelectorAll('.jsz9DAW75D8- .-RwMs73Mz64-')) { const id = appOf(row); if (id) fill(row, id); }
  }
  O9L.on(() => { document.querySelectorAll('.o9-cols').forEach(b => delete b.dataset.sig); later(); });
  let told = false;
  function report() {
    if (told) return; told = true;
    const rows = [...document.querySelectorAll('.jsz9DAW75D8- .-RwMs73Mz64-')];
    console.info('[Steam Classic 09] columns:', { rows: rows.length, withId: rows.filter(appOf).length, appStore: !!store('appStore'), appDetailsStore: !!store('appDetailsStore') });
  }
  setTimeout(report, 8000);
  let q = 0;
  function later() { q ||= setTimeout(() => { q = 0; apply(); }, 250); }
  const ROW = '.jsz9DAW75D8- .-RwMs73Mz64-';
  // new rows are filled in the observer callback itself, which runs before the frame is painted: no pop-in
  function onMut(recs) {
    for (const r of recs) for (const n of r.addedNodes) {
      if (n.nodeType !== 1 || n.classList.contains('o9-cols')) continue;
      const rows = n.matches(ROW) ? [n] : n.querySelectorAll ? n.querySelectorAll('.-RwMs73Mz64-') : [];
      for (const row of rows) if (row.closest('.jsz9DAW75D8-')) { const id = appOf(row); if (id) fill(row, id); }
    }
    later();
  }
  const start = () => { apply(); new MutationObserver(onMut).observe(document.body, { childList: true, subtree: true }); };
  document.body ? start() : addEventListener('DOMContentLoaded', start);
})();
