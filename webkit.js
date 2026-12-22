(() => {
/* Shared by both parts: page labels in English and German. */
const O9 = (() => {
  const german = /^de/i.test(document.documentElement.lang) || /(?:^|; )Steam_Language=german/.test(document.cookie);
  const DE = {
    'enter search term': 'Suchbegriff eingeben', 'Search': 'Suchen', 'Search the store': 'Shop durchsuchen', 'Browse games': 'Spiele durchsuchen', 'All': 'Alle',
    'Adventure': 'Abenteuer', 'Strategy': 'Strategie', 'Casual': 'Gelegenheitsspiele', 'Racing': 'Rennspiele', 'Sports': 'Sport',
    'Your store': 'Ihr Shop', 'Store home': 'Startseite', 'Wishlist': 'Wunschliste', 'Cart': 'Warenkorb', 'Your account': 'Ihr Account', 'View all screenshots': 'Alle Screenshots', 'Game details': 'Spieldetails',
    'Top sellers': 'Topseller', 'New releases': 'Neuerscheinungen', 'Specials': 'Angebote', 'Find more': 'Mehr finden', 'Games': 'Spiele', 'Demos': 'Demos', 'Add-ons': 'Extras', 'Games by genre:': 'Spiele nach Genre:',
    'Spotlight': 'Im Rampenlicht', 'Read more': 'Mehr erfahren', 'Latest news': 'Neuigkeiten', 'More news': 'Weitere Neuigkeiten', 'Publishers': 'Publisher', 'Free': 'Kostenlos',
    'Modern store page': 'Moderne Shopseite', 'Free stuff': 'Kostenloses', 'Game demos': 'Spieldemos', 'Free to play': 'Free-to-Play', 'Steam news': 'Steam-Neuigkeiten', 'All Steam news': 'Alle Steam-Neuigkeiten', 'Game releases': 'Spielveröffentlichungen', 'Publisher catalogs': 'Publisher-Kataloge', 'Coming soon': 'Demnächst', 'Videos/Trailers': 'Videos/Trailer', 'View all news': 'Alle News anzeigen', 'Browse all demos': 'Alle Demos anzeigen', 'your account': 'Ihr Account', 'Released: {d}': 'Erschienen: {d}', 'Previous': 'Zurück', 'Next': 'Weiter', 'Trailer': 'Trailer', 'Back to the classic page': 'Zur klassischen Seite', '{n}% off': '{n} % Rabatt', 'until {d}': 'bis {d}', 'Featured on the store today.': 'Heute im Shop empfohlen.',
  };
  const t = s => (german && DE[s]) || s;
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const link = (text, href) => el('a', { textContent: t(text), href });
  const GENRES = ['Action', 'Adventure', 'Strategy', 'RPG', 'Casual', 'Indie', 'Racing', 'Sports', 'Simulation'];
  // Finds the modern menu by its search box, then marks the largest block around it that holds none of the page itself.
  const hideMenu = page => {
    const boxes = document.querySelectorAll('[role="search"], search, form[action*="/search"], input[name="term"], input[role="combobox"], [data-featuretarget^="store-menu"], #store_header');
    for (let n of boxes) {
      if (page.contains(n) || n.contains(page) || n.closest('.o9-side, #o9-home, .o9-gone, [data-o9-gone]')) continue;
      while (n.parentElement && n.parentElement !== document.body && !n.parentElement.contains(page)) n = n.parentElement;
      n.setAttribute('data-o9-gone', '');   // an attribute, because the menu rewrites its own class names
    }
  };
  const store = () => location.hostname === 'store.steampowered.com';
  return { german, t, el, link, GENRES, store, hideMenu };
})();

/* Product pages only: adds the left column and swaps out the modern store menu. */
(() => {
  if (window.__o9web || !O9.store() || !/^\/app\/\d+/.test(location.pathname)) return;
  window.__o9web = true;
  const { t, el, link, GENRES } = O9;

  function side() {
    const input = el('input', { name: 'term', type: 'search', placeholder: t('enter search term'), autocomplete: 'off' });
    input.setAttribute('aria-label', t('Search the store'));
    const go = el('button', { type: 'submit' }); go.setAttribute('aria-label', t('Search'));
    return el('div', { className: 'o9-side' },
      el('form', { action: '/search/', method: 'get' }, input, go),
      el('h3', { textContent: t('Browse games') }), link('All', '/search/'), ...GENRES.map(g => link(g, `/genre/${g}/`)),
      el('h3', { textContent: t('Your store') }), link('Store home', '/'), link('Wishlist', '/wishlist/'), link('Cart', '/cart/'), link('Your account', '/account/'));
  }
  function apply() {
    const page = document.querySelector('.game_page_background');
    if (!page || !document.body.classList.contains('application')) return;
    if (!page.querySelector('.o9-side')) page.prepend(side());
    document.documentElement.classList.add('o9-product');
    if (O9.german) document.body.style.setProperty('--o9-game-details', '"' + t('Game details') + '"');
    // hide the modern menu only now that its search and links have a replacement
    O9.hideMenu(page);
    const media = document.querySelector('.highlight_ctn');
    if (media && !media.querySelector('.o9-shots')) {
      const id = location.pathname.split('/')[2];
      media.append(el('a', { className: 'o9-shots', textContent: t('View all screenshots'), href: `https://steamcommunity.com/app/${id}/screenshots/` }));
    }
  }
  const start = () => {
    apply();
    let t = 0; const mo = new MutationObserver(() => { t ||= setTimeout(() => { t = 0; apply(); }, 200); });
    mo.observe(document.body, { childList: true, subtree: true });
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();

/* Front page: the 2009 three-column store, filled from the store's own public feeds. */
(() => {
  if (window.__o9home || !O9.store() || location.pathname !== '/') return;
  window.__o9home = true;
  const { t, el, link, GENRES, german } = O9, root = document.documentElement, locale = german ? 'de-DE' : 'en-US';
  const lang = german ? 'german' : (document.cookie.match(/(?:^|; )Steam_Language=(\w+)/) || [, 'english'])[1];
  const get = async (url, kind) => { const r = await fetch(url, { credentials: 'same-origin' }); if (!r.ok) throw Error(url); return r[kind](); };
  const saved = { get() { try { return sessionStorage.o9modern === '1'; } catch { return false; } }, set(v) { try { sessionStorage.o9modern = v ? '1' : '0'; } catch {} } };

  const url = g => `/${['app', 'sub', 'bundle'][g.type] || 'app'}/${Number(g.id)}/`;
  const money = (cents, cur) => { try { return new Intl.NumberFormat(locale, { style: 'currency', currency: cur }).format(cents / 100); } catch { return `${(cents / 100).toFixed(2)} ${cur}`; } };
  const price = g => { const out = []; if (g.discount_percent > 0 && g.original_price) out.push(el('s', { textContent: money(g.original_price, g.currency) })); out.push(g.final_price ? money(g.final_price, g.currency) : t('Free')); return out; };
  const deal = g => g.discount_percent > 0 ? t('{n}% off').replace('{n}', g.discount_percent) + (g.discount_expiration ? ' ' + t('until {d}').replace('{d}', new Date(g.discount_expiration * 1000).toLocaleDateString(locale, { day: 'numeric', month: 'long' })) : '') : '';
  const unique = list => { const seen = new Set(); return list.filter(g => g && g.id && g.name && !seen.has(g.type + ':' + g.id) && seen.add(g.type + ':' + g.id)); };
  const img = (src, alt) => el('img', { src: /^https:\/\//.test(src) ? src : '', alt });
  const pic = (g, src) => el('a', { className: 'o9-pic', href: url(g), title: g.name }, img(src, g.name));

  const PUBLISHERS = ['2K', 'Activision', 'Bethesda Softworks', 'Capcom', 'Codemasters', 'Electronic Arts', 'Paradox Interactive', 'SEGA', 'Square Enix', 'Ubisoft', 'Valve'];
  const h3 = s => el('h3', { textContent: t(s) });
  const released = g => { const d = g.release_date || g.released; if (!d) return g.discount_percent > 0 ? '-' + g.discount_percent + '%' : ''; const n = typeof d === 'number' ? new Date(d * 1000) : new Date(d); return isNaN(n) ? '' : t('Released: {d}').replace('{d}', n.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })); };

  function left(showModern) {
    const input = el('input', { name: 'term', type: 'search', placeholder: t('enter search term'), autocomplete: 'off' });
    input.setAttribute('aria-label', t('Search the store'));
    const go = el('button', { type: 'submit' }); go.setAttribute('aria-label', t('Search'));
    const modern = link('Modern store page', '#'); modern.onclick = e => { e.preventDefault(); showModern(true); };
    return el('div', { className: 'o9-left' },
      el('form', { action: '/search/', method: 'get' }, input, go),
      el('section', {}, h3('Browse games'), link('All', '/search/'), ...GENRES.map(g => link(g, `/genre/${g}/`))),
      el('section', {}, h3('Free stuff'), link('Game demos', '/demos/'), link('Free to play', '/genre/Free%20to%20Play/')),
      el('section', {}, h3('Steam news'), link('All Steam news', '/news/'), link('Game releases', '/explore/new/')),
      el('section', {}, h3('Publisher catalogs'), ...PUBLISHERS.map(p => el('a', { textContent: p, href: '/search/?publisher=' + encodeURIComponent(p) }))),
      el('section', {}, h3('Your store'), link('Wishlist', '/wishlist/'), link('Cart', '/cart/'), modern));
  }

  // big rotating capsule with the 2009 segment bar, then four smaller capsules
  function feature(list) {
    const shown = el('a', { className: 'o9-pic o9-hero' }), name = el('div', { className: 'o9-hero-name' }), cost = el('span', { className: 'o9-cost' });
    const segs = list.map((g, i) => { const b = el('button', { type: 'button', title: g.name }); b.setAttribute('aria-label', g.name); b.onclick = () => { show(i); restart(); }; return b; });
    let at = 0, timer = 0;
    function show(i) {
      at = (i + list.length) % list.length; const g = list[at];
      shown.href = url(g); shown.title = g.name; shown.replaceChildren(img(g.large_capsule_image || g.header_image, g.name));
      name.textContent = g.name; cost.replaceChildren(...price(g));
      segs.forEach((b, k) => b.setAttribute('aria-current', k === at));
    }
    const restart = () => { clearInterval(timer); timer = setInterval(() => document.hidden || show(at + 1), 7000); };
    show(0); restart();
    return [shown, el('div', { className: 'o9-segs' }, el('div', {}, ...segs), cost), name];
  }
  const small = g => el('div', {}, pic(g, g.header_image), el('span', { className: 'o9-cost' }, ...price(g)));
  const row = g => el('a', { className: 'o9-row', href: url(g) }, el('span', {}, img(g.small_capsule_image || g.header_image, '')),
    el('span', {}, el('b', { textContent: g.name }), el('small', { textContent: released(g) })), el('span', { className: 'o9-cost' }, ...price(g)));

  function tabs(sets) {
    const list = el('div', { className: 'o9-list' }), bar = el('div', { className: 'o9-tabs' });
    list.setAttribute('role', 'tabpanel'); bar.setAttribute('role', 'tablist');
    const buttons = sets.map(([name, games]) => {
      const b = el('button', { type: 'button', textContent: t(name) }); b.setAttribute('role', 'tab');
      b.onclick = () => { buttons.forEach(x => x.setAttribute('aria-selected', x === b)); list.replaceChildren(...games.slice(0, 10).map(row)); };
      return b;
    });
    bar.append(...buttons); buttons[0]?.click();
    return [bar, list];
  }
  const head = (s, tag) => { const h = el('h3', { className: 'o9-box' }, el('span', { textContent: t(s) })); if (tag) h.dataset.tag = t(tag); return h; };
  const more = (s, href) => el('a', { className: 'o9-more', href, textContent: '» ' + t(s) });

  function right(spot, news, videos, demos) {
    return el('div', { className: 'o9-right' },
      el('a', { className: 'o9-acct', href: '/account/', textContent: t('your account') }),
      ...(spot ? [head('Spotlight'), el('div', { className: 'o9-spot' }, el('a', { className: 'o9-pic', href: url(spot), title: spot.name }, img(spot.header_image, spot.name)),
        el('h4', { textContent: spot.discount_percent > 0 ? `${spot.name} – ${t('{n}% off').replace('{n}', spot.discount_percent)}!` : spot.name }), el('p', { className: 'o9-cost' }, ...price(spot)))] : []),
      ...(news.length ? [head('Steam news'), el('div', { className: 'o9-links' }, ...news.map(n => el('a', { href: n.href, textContent: n.title }))), more('View all news', '/news/')] : []),
      ...(videos.length ? [head('Videos/Trailers', 'Video'), el('div', { className: 'o9-links' }, ...videos.map(g => el('a', { href: url(g) + '#game_highlights', textContent: `${g.name} ${t('Trailer')}` })))] : []),
      ...(demos.length ? [head('Demos', 'Demo'), el('div', { className: 'o9-links' }, ...demos.map(d => el('a', { href: d.href, textContent: d.name }))), more('Browse all demos', '/demos/')] : []));
  }
  async function readDemos() {
    try {
      const j = await get(`/search/results/?query&start=0&count=6&category1=10&json=1&l=${lang}`, 'json');
      return (j.items || []).map(d => { const m = (d.logo || '').match(/\/apps\/(\d+)\//); return m && d.name ? { name: d.name, href: `/app/${m[1]}/` } : null; }).filter(Boolean).slice(0, 5);
    } catch { return []; }
  }
  async function readNews() {
    try {
      const xml = new DOMParser().parseFromString(await get('/feeds/news.xml', 'text'), 'text/xml'), seen = new Set(), out = [];
      for (const item of xml.getElementsByTagName('item')) {
        const v = tag => item.getElementsByTagName(tag)[0]?.textContent.trim() || '', title = v('title'), href = v('link'), when = new Date(v('pubDate'));
        if (!title || seen.has(title) || !/^https?:\/\/store\.steampowered\.com\//.test(href)) continue;
        seen.add(title); out.push({ title, href, date: isNaN(when) ? '' : when.toLocaleDateString(locale, { day: 'numeric', month: 'short' }) });
        if (out.length === 8) break;
      }
      return out;
    } catch { return []; }
  }
  async function build() {
    const [f, c, news, demos] = await Promise.all([get(`/api/featured/?l=${lang}`, 'json'), get(`/api/featuredcategories/?l=${lang}`, 'json'), readNews(), readDemos()]);
    const items = k => unique(c[k]?.items || []), priced = g => g.final_price > 0;
    const pool = unique([...(f.large_capsules || []), ...items('specials'), ...items('top_sellers'), ...(f.featured_win || [])]).filter(g => priced(g) && g.header_image && g.large_capsule_image);
    if (pool.length < 6) throw Error('not enough games');
    const sets = [['New releases', items('new_releases')], ['Top sellers', items('top_sellers')], ['Coming soon', items('coming_soon')], ['Specials', items('specials')]].filter(s => s[1].length);

    const back = el('button', { id: 'o9-back', type: 'button', textContent: t('Back to the classic page') });
    let modern = saved.get();
    const place = () => {
      const host = document.querySelector('.responsive_page_template_content') || document.querySelector('main, [role="main"]');
      if (!host) return;
      if (!home.isConnected) host.before(home);
      if (!back.isConnected) document.body.append(back);
      host.classList.add('o9-gone');
      O9.hideMenu(host);
      root.classList.toggle('o9-home-on', !modern); root.classList.toggle('o9-modern', modern);
    };
    const show = v => { modern = v; saved.set(v); place(); scrollTo(0, 0); };
    back.onclick = () => show(false);
    const heroes = pool.slice(0, Math.min(10, pool.length - 4)), rest = pool.slice(heroes.length);
    const spot = items('specials').filter(g => g.header_image).sort((a, b) => b.discount_percent - a.discount_percent)[0] || rest[4] || null;
    const videos = unique([...items('coming_soon'), ...items('new_releases')]).slice(0, 5);
    const home = el('div', { id: 'o9-home' }, left(show),
      el('div', { className: 'o9-main' }, el('div', { className: 'o9-panel' }, ...feature(heroes), el('div', { className: 'o9-four' }, ...rest.slice(0, 4).map(small))), ...tabs(sets)),
      right(spot, news, videos, demos));
    place();
    let q = 0; const mo = new MutationObserver(() => { q ||= setTimeout(() => { q = 0; place(); }, 200); });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  const start = () => build().catch(e => console.warn('[Steam Classic 09] front page left as is:', e));
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();

/* Community games list and achievement pages: re-tones Steam's blue palette and tags rows by their content.
   Styles are worked out once per kind of element (tag + class names) and written as CSS rules, and only new
   elements are looked at, in short slices, so long lists stay fast. */
(() => {
  if (window.__o9comm) return;
  const host = location.hostname, path = location.pathname;
  const route = host === 'steamcommunity.com' && path.match(/^\/(?:id|profiles)\/[^/]+\/(games|achievements|stats)\b/);
  // pages without a 2009 original: only re-toned to the theme's greys, nothing tagged
  const plain = (host === 'steamcommunity.com' && /^\/(?:home\/?)?$/.test(path)) || (host === 'store.steampowered.com' && /^\/news(?:\/|$)/.test(path));
  const friends = host === 'steamcommunity.com' && /^\/(?:id|profiles)\/[^/]+\/friends\b/.test(path);
  const wish = host === 'store.steampowered.com' && /^\/wishlist(?:\/|$)/.test(path);
  if (!route && !plain && !friends && !wish) return;
  window.__o9comm = true;
  const root = document.documentElement, games = (route && route[1] === 'games') || wish;
  root.classList.add('o9-comm', plain ? 'o9-cplain' : friends ? 'o9-cfriends' : wish ? 'o9-cwish' : games ? 'o9-cgames' : 'o9-cach');

  const rgb = s => { const m = s && s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/); return m && [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]]; };
  const hsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)); let h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; return [h, s, l]; };
  const grey = (v, a) => { v = Math.max(0, Math.min(255, Math.round(v))); return a < 1 ? `rgba(${v},${v},${v},${a})` : `rgb(${v},${v},${v})`; };
  function tone(c, kind) {
    const p = rgb(c); if (!p || p[3] === 0) return null;
    const [h, s, l] = hsl(p); if (h < 185 || h > 245 || s < 0.06) return null;
    if (s > 0.55 && l > 0.35 && l < 0.78) return friends ? null : kind === 'bg' ? 'rgb(143,179,58)' : kind === 'fg' ? 'rgb(118,174,222)' : 'rgb(196,181,80)';
    return grey(kind === 'fg' ? l * 255 + 8 : l * 242, p[3]);
  }
  const swap = (str, kind) => { let hit = false; const out = str.replace(/rgba?\([^)]*\)/g, c => { const t = tone(c, kind); if (t) hit = true; return t || c; }); return hit ? out : null; };

  const sheet = document.createElement('style'); sheet.id = 'o9-comm-rules';
  (document.head || root).append(sheet);
  const rules = [];
  let flushQ = 0;
  const addRule = r => { rules.push(r); flushQ ||= requestAnimationFrame(() => { flushQ = 0; sheet.textContent = rules.join('\n'); }); };

  // one decision per kind of element
  const done = new Set();
  const esc = c => CSS.escape(c);
  const clsOf = n => (typeof n.className === 'string' ? n.className : n.getAttribute('class') || '').trim();
  const own = n => { const c = clsOf(n); return c && n.tagName.toLowerCase() + c.split(/\s+/).map(x => '.' + esc(x)).join(''); };
  // classed elements by their classes; unclassed ones (bar fills, plain divs) by their classed parent
  function selOf(n) {
    const o = own(n); if (o) return 'html.o9-comm ' + o;
    const p = n.parentElement && own(n.parentElement);
    return p ? `html.o9-comm ${p}>${n.tagName.toLowerCase()}` : null;
  }
  function study(n) {
    const sel = selOf(n);
    if (!sel) return;
    const key = sel;
    if (done.has(key)) return;
    done.add(key);
    const cs = getComputedStyle(n), decl = [];
    // a blurred picture behind the achievement header; never on other pages, where blurred pictures frame real ones
    if (!plain && !friends && !wish && /blur/.test(cs.filter) && /url\(/.test(cs.backgroundImage) && !n.childElementCount) decl.push('display:none');
    let v;
    if ((v = tone(cs.backgroundColor, 'bg'))) decl.push(`background-color:${v}`);
    if (/gradient/.test(cs.backgroundImage) && !/url\(/.test(cs.backgroundImage) && (v = swap(cs.backgroundImage, 'bg'))) decl.push(`background-image:${v}`);   // pictures are per element, rules per class
    if ((v = tone(cs.color, 'fg'))) decl.push(`color:${v}`);
    for (const side of ['top', 'right', 'bottom', 'left']) if (parseFloat(cs.getPropertyValue(`border-${side}-width`)) && (v = tone(cs.getPropertyValue(`border-${side}-color`), 'line'))) decl.push(`border-${side}-color:${v}`);
    if (cs.boxShadow !== 'none' && (v = swap(cs.boxShadow, 'line'))) decl.push(`box-shadow:${v}`);
    if (n instanceof SVGElement && (v = tone(cs.fill, 'fg'))) decl.push(`fill:${v}`);
    if (decl.length) addRule(`${sel}{${decl.join(';')}}`);
    if (cs.textTransform === 'uppercase') addRule(n.closest('[data-o9-row]')
      ? `html.o9-comm [data-o9-row] ${sel.slice(13)}{text-transform:none!important;color:#86b94e!important;font-size:11px!important;letter-spacing:0!important}`
      : `${sel}{font-family:"Trebuchet MS","Fira Sans","DejaVu Sans Condensed",sans-serif!important;font-weight:700!important;color:#d1cac2!important;letter-spacing:0!important}`);
  }

  // rows: the child of the list that holds a logo (games) or an icon (achievements)
  const pic = /\/apps\/\d+\/[^?]*\.(jpe?g|png)/i;
  let list = null, firstPic = null;
  function lca(a, b) { const up = new Set(); for (let n = a; n; n = n.parentElement) up.add(n); for (let n = b; n; n = n.parentElement) if (up.has(n)) return n; return null; }
  function rowFor(img) {
    if (!list) {
      if (!firstPic) { firstPic = img; return null; }
      if (firstPic === img || !firstPic.isConnected) { firstPic = img; return null; }
      list = lca(firstPic, img);
      if (!list || list === root) { list = null; return null; }
      const r = rowFor(firstPic); if (r) mark(r, firstPic);
    }
    let n = img; while (n && n.parentElement !== list) n = n.parentElement;
    return n;
  }
  function mark(row, img) {
    if (row.hasAttribute('data-o9-row') || row.hasAttribute('data-o9-ach')) return;
    if (games) {
      row.setAttribute('data-o9-row', '');
      for (let n = img.parentElement; n && n !== row && n.childElementCount === 1; n = n.parentElement) n.setAttribute('data-o9-logobox', '');
    } else row.setAttribute('data-o9-ach', /\d{1,2}[:.]\d{2}|\d{1,2}\s?(am|pm)\b/i.test(row.textContent) ? 'on' : 'off');
  }
  function look(img) {
    if (plain || friends) return;
    if (img.dataset.o9pic || !pic.test(img.getAttribute('src') || '')) return;
    if (!img.complete || !img.naturalWidth) return;            // the load listener brings it back
    const ratio = img.naturalWidth / img.naturalHeight;
    const ok = games ? ratio > 1.6 : Math.abs(ratio - 1) < 0.1 && img.naturalWidth <= 256;
    img.dataset.o9pic = ok ? '1' : '0';
    if (!ok) return;
    img.setAttribute(games ? 'data-o9-logo' : 'data-o9-icon', '');
    const row = rowFor(img); if (row) mark(row, img);
  }

  // work queue, drained in slices of a few milliseconds
  const queue = [];
  let busy = false;
  const idle = window.requestIdleCallback || (f => setTimeout(() => f({ timeRemaining: () => 8 }), 16));
  function drain(dl) {
    const end = performance.now() + Math.max(4, Math.min(10, dl.timeRemaining()));
    while (queue.length && performance.now() < end) {
      const top = queue.pop();
      if (!top.isConnected) continue;
      const w = document.createTreeWalker(top, NodeFilter.SHOW_ELEMENT);
      for (let n = w.currentNode; n; n = w.nextNode()) {
        if (n.tagName === 'IMG') look(n);
        else if (!/^(SCRIPT|STYLE|LINK|META|VIDEO|CANVAS|IFRAME)$/.test(n.tagName)) study(n);
      }
    }
    if (queue.length) idle(drain); else busy = false;
  }
  const push = n => { queue.push(n); if (!busy) { busy = true; idle(drain); } };
  const start = () => {
    push(document.body);
    new MutationObserver(recs => { for (const r of recs) for (const n of r.addedNodes) if (n.nodeType === 1) push(n); })
      .observe(document.body, { childList: true, subtree: true });
    document.addEventListener('load', e => { const t = e.target; if (t.tagName === 'IMG' && !t.dataset.o9pic) look(t); }, true);
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();
})();
