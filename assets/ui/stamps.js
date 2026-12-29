/* スタンプ帳（stamps.html）。飲んだ記録から、生産者ごとの帳面と印を出す。
   数える・段を決める・並べるのは受け口。ここでは、返ってきたものを出すだけ。
   言葉は、日本語と英語を、この辞書の1か所にまとめる。 */
(function () {
  'use strict';
  var API = 'https://sommelin-trade-platform-1076605563046.asia-northeast1.run.app';
  var FIRST = 6;          // 初めに出す帳面の数
  var WAIT = 25000;       // 返事を待つ長さ（ミリ秒）
  var DICT = {
    ja: {
      title: 'スタンプ帳', me: '自分', back: '手帳へ戻る',
      lead: '飲んだ記録から、生産者ごとに印がたまります。',
      leadLevels: '同じワインを{double}回で二重の印、{seal}回で太鼓判。',
      loading: '読んでいます…',
      fail: 'いまは読めません', failSub: '電波のよい所で、もう一度ためしてください。',
      soon: 'スタンプ帳は、まだ用意中です', soonSub: '少し待ってから、もう一度開いてください。',
      retry: 'もう一度読む',
      producers: '生産者', wines: '銘柄', drinks: '記録',
      sum: '{w}銘柄・{d}回', count: '{n}回',
      stamp: '印', double: '二重の印', seal: '太鼓判',
      years: '{n}年ぶんを飲み比べ', photo: '写真あり', noName: '名前なし',
      more: 'もっと見る（あと{n}）',
      unknown: '生産者が分からない記録',
      truncated: '古い記録の一部は、まだ数えていません。',
      empty: 'まだ記録がありません', emptySub: 'ワインを記録すると、ここに印がつきます。',
      scan: 'ラベルを撮る', scanSub: '写真から、ワインを調べる。',
      add: '飲んだワインを残す', addSub: '手帳の「記録」を開く。',
      expired: 'ログインの期限が切れています。ログインし直すと、そのアカウントの記録が出ます。', login: 'ログイン',
      'foot.private': '印は、あなただけに見えます。',
      'foot.same': '同じ銘柄かどうかは、記録の名前で見分けています。分かれて出ることがあります。'
    },
    en: {
      title: 'Stamp book', me: 'Me', back: 'Back to My wine',
      lead: 'Your tastings fill a page of stamps for each producer.',
      leadLevels: 'Drink the same wine {double} times for a double ring, {seal} times for a full seal.',
      loading: 'Loading…',
      fail: 'Could not load right now', failSub: 'Please try again with a better connection.',
      soon: 'The stamp book is not ready yet', soonSub: 'Please come back a little later.',
      retry: 'Try again',
      producers: 'Producers', wines: 'Wines', drinks: 'Tastings',
      sum: 'Wines: {w} · Tastings: {d}', count: '×{n}',
      stamp: 'Stamp', double: 'Double ring', seal: 'Full seal',
      years: '{n} vintages compared', photo: 'With photo', noName: 'No name',
      more: 'Show more ({n} left)',
      unknown: 'Producer unknown',
      truncated: 'Some older tastings are not counted yet.',
      empty: 'No tastings yet', emptySub: 'Record a wine and its stamp will appear here.',
      scan: 'Scan a label', scanSub: 'Look up a wine from a photo.',
      add: 'Record a wine you drank', addSub: 'Open your journal.',
      expired: 'Your login has expired. Log in again to see the tastings on that account.', login: 'Log in',
      'foot.private': 'Only you can see your stamps.',
      'foot.same': 'Wines are matched by the name in your records, so the same wine may appear more than once.'
    }
  };
  // 受け口が日本語で返す言葉の、英語の出し方。表に無いものは、そのまま出す
  var WORD_EN = {
    '赤': 'Red', '白': 'White', '泡': 'Sparkling', 'ロゼ': 'Rosé', 'オレンジ': 'Orange',
    'フランス': 'France', 'イタリア': 'Italy', 'スペイン': 'Spain', 'ドイツ': 'Germany', 'ポルトガル': 'Portugal',
    'オーストリア': 'Austria', 'スイス': 'Switzerland', 'ハンガリー': 'Hungary', 'ギリシャ': 'Greece', 'ジョージア': 'Georgia',
    'スロベニア': 'Slovenia', 'イギリス': 'United Kingdom', 'アメリカ': 'United States', 'カナダ': 'Canada', 'チリ': 'Chile',
    'アルゼンチン': 'Argentina', 'オーストラリア': 'Australia', 'ニュージーランド': 'New Zealand', '南アフリカ': 'South Africa',
    '日本': 'Japan', '中国': 'China'
  };
  var TONE = { '赤': 'red', '白': 'white', '泡': 'sparkling', 'ロゼ': 'rose', 'オレンジ': 'orange' };

  var lang = 'ja';
  try { lang = (localStorage.getItem('somm_lang') || ((navigator.language || '').indexOf('ja') === 0 ? 'ja' : 'en')) === 'en' ? 'en' : 'ja'; } catch (e) {}
  function t(k, v) {
    var s = DICT[lang][k];
    if (s == null) return k;
    return s.replace(/\{(\w+)\}/g, function (m, n) { return v && v[n] != null ? v[n] : m; });
  }
  function word(s) { s = text(s); return lang === 'en' && Object.prototype.hasOwnProperty.call(WORD_EN, s) ? WORD_EN[s] : s; }
  function text(v) { return v == null ? '' : String(v).trim(); }
  function num(v) { v = Number(v); return isFinite(v) && v > 0 ? Math.floor(v) : 0; }
  function list(v) { return Array.isArray(v) ? v : []; }
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, s) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (s != null) e.textContent = s;
    return e;
  }
  var JA = /[\u3040-\u30ff\u3400-\u9fff]/;
  function nameEl(tag, cls, s) {
    s = text(s) || t('noName');
    return el(tag, cls + (JA.test(s) ? ' st-ja' : ''), s);
  }

  /* ── 銘柄ごとの印 ── */
  function wineRow(w) {
    var level = w.level === 'seal' || w.level === 'double' ? w.level : 'stamp';
    var li = el('li', 'st-wine');
    var mark = el('span', 'st-mark');
    mark.setAttribute('data-level', level);
    mark.setAttribute('data-ico', level === 'seal' ? 'yes' : 'grapes');
    mark.setAttribute('aria-hidden', 'true');
    li.appendChild(mark);

    var main = el('div', 'st-wine-main');
    main.appendChild(nameEl('b', 'st-name', w.name));
    var meta = el('p', 'st-meta');
    var color = text(w.color);
    if (color) {
      var c = el('span', 'st-color', word(color));
      if (TONE[color]) c.setAttribute('data-tone', TONE[color]);
      meta.appendChild(c);
    }
    meta.appendChild(el('span', 'st-count', t('count', { n: num(w.count) })));
    meta.appendChild(el('span', 'st-level', t(level)));
    main.appendChild(meta);

    var years = list(w.vintages).map(text).filter(Boolean);
    if (years.length || w.photo === true) {
      var tags = el('p', 'st-tags');
      years.forEach(function (y) { tags.appendChild(el('span', 'st-year', y)); });
      var n = years.filter(function (y) { return /^\d{4}$/.test(y); }).length;
      if (n > 2) tags.appendChild(el('span', 'st-years', t('years', { n: n })));
      if (w.photo === true) {
        var p = el('span', 'st-photo', t('photo'));
        p.setAttribute('data-ico', 'camera');
        tags.appendChild(p);
      }
      main.appendChild(tags);
    }
    li.appendChild(main);
    return li;
  }

  /* ── 生産者ごとの帳面 ── */
  function card(b, unknown) {
    var s = el('section', 'bd-card st-book' + (unknown ? ' st-unknown' : ''));
    var head = el('div', 'st-book-head');
    var h = unknown ? el('h2', 'st-producer st-ja', t('unknown')) : nameEl('h2', 'st-producer', b.producer);
    h.tabIndex = -1;
    head.appendChild(h);
    var country = unknown ? '' : word(b.country);
    head.appendChild(el('p', 'st-sum', [country, t('sum', { w: num(b.wineCount), d: num(b.drinkCount) })].filter(Boolean).join(lang === 'en' ? ' · ' : '・')));
    s.appendChild(head);
    var ul = el('ul', 'st-wines');
    list(b.wines).forEach(function (w) { if (w) ul.appendChild(wineRow(w)); });
    s.appendChild(ul);
    return s;
  }

  function totals(o) {
    var dl = el('dl', 'st-total');
    ['producers', 'wines', 'drinks'].forEach(function (k) {
      var d = el('div');
      d.appendChild(el('dt', '', t(k)));
      d.appendChild(el('dd', '', num(o && o[k]).toLocaleString(lang)));
      dl.appendChild(d);
    });
    return dl;
  }

  function linkRow(href, ico, k) {
    var a = el('a', 'hub-row');
    a.href = href; a.setAttribute('data-ico', ico);
    var sp = el('span');
    sp.appendChild(el('b', '', t(k)));
    sp.appendChild(el('small', '', t(k + 'Sub')));
    a.appendChild(sp);
    return a;
  }

  function lead(levels) {
    var d = num(levels && levels.double), s = num(levels && levels.seal);
    $('stLead').textContent = t('lead') + (d && s ? (lang === 'en' ? ' ' : '') + t('leadLevels', { double: d, seal: s }) : '');
  }
  function state(s) { var p = $('stState'); p.textContent = s || ''; p.hidden = !s; }
  function clear() { var m = $('stMain'); m.textContent = ''; return m; }

  // ログインの期限が切れている端末：出ている記録が、そのアカウントの物ではないことを伝える
  function loginExpired() {
    try {
      var s = JSON.parse(localStorage.getItem('sommelin_session') || 'null');
      return !!(s && s.access_token && s.expires_at && s.expires_at * 1000 <= Date.now() + 60000);
    } catch (e) { return false; }
  }

  function show(d) {
    var m = clear(), books = list(d.books).filter(Boolean), un = d.unknownProducer;
    var hasUnknown = !!(un && list(un.wines).length);
    lead(d.levels);
    state('');
    if (loginExpired()) {
      var box = el('div', 'bd-card st-login');
      box.appendChild(el('p', '', t('expired')));
      var a = el('a', 'bd-btn bd-small', t('login'));
      a.href = 'login.html'; a.setAttribute('data-ico', 'key');
      box.appendChild(a);
      m.appendChild(box);
    }
    if (!books.length && !hasUnknown) {
      var e = el('div', 'bd-card st-message');
      e.appendChild(el('h2', '', t('empty')));
      e.appendChild(el('p', '', t('emptySub')));
      m.appendChild(e);
      var rows = el('div', 'hub-list');
      rows.appendChild(linkRow('scouter.html', 'camera', 'scan'));
      rows.appendChild(linkRow('cellar.html?tab=journal', 'journal', 'add'));
      m.appendChild(rows);
    } else {
      m.appendChild(totals(d.total));
      books.slice(0, FIRST).forEach(function (b) { m.appendChild(card(b)); });
      var rest = books.slice(FIRST);
      if (rest.length) {
        var btn = el('button', 'bd-btn bd-wide', t('more', { n: rest.length }));
        btn.type = 'button';
        btn.addEventListener('click', function () {
          var f = document.createDocumentFragment();
          rest.forEach(function (b) { f.appendChild(card(b)); });
          var first = f.querySelector('.st-producer');
          m.replaceChild(f, btn);
          if (first) first.focus({ preventScroll: true });
        });
        m.appendChild(btn);
      }
      if (hasUnknown) m.appendChild(card(un, true));
    }
    if (d.truncated === true) m.appendChild(el('p', 'st-truncated', t('truncated')));
  }

  function showFail(k) {
    var m = clear();
    state('');
    var box = el('div', 'bd-card st-message');
    box.setAttribute('role', 'alert');
    box.appendChild(el('h2', '', t(k)));
    box.appendChild(el('p', '', t(k + 'Sub')));
    var b = el('button', 'bd-btn', t('retry'));
    b.type = 'button';
    b.addEventListener('click', load);
    box.appendChild(b);
    m.appendChild(box);
  }

  function read() {
    var timer;
    var late = new Promise(function (ok, ng) { timer = setTimeout(function () { ng(new Error('timeout')); }, WAIT); });
    // 先に、この端末の番号を、いまのログインに結ぶ（結んだ端末の記録が、数えられる。失敗しても、読むのは続ける）
    var bound = Promise.resolve()
      .then(function () { return window.getAnonAccessToken ? window.getAnonAccessToken() : null; })
      .then(function () { return window.sommBindDevice ? window.sommBindDevice(false) : null; })
      .catch(function () { return null; });
    var get = bound.then(function () { return window.authFetch(API + '/api/v1/stamps', { cache: 'no-store' }); }).then(function (r) {
      if (!r.ok) { var e = new Error('http'); e.status = r.status; throw e; }
      return r.json();
    }).then(function (d) {
      if (!d || !Array.isArray(d.books)) throw new Error('shape');
      return d;
    });
    function stop() { clearTimeout(timer); }
    var race = Promise.race([get, late]);
    race.then(stop, stop);
    return race;
  }
  function load() {
    clear();
    state(t('loading'));
    read().then(show).catch(function (e) {
      showFail(e && (e.status === 404 || e.status === 503) ? 'soon' : 'fail');
    });
  }

  document.documentElement.lang = lang;
  document.title = (lang === 'en' ? 'Sommelin — ' : 'ソムリン — ') + t('title');
  document.querySelectorAll('[data-i18n]').forEach(function (e) { e.textContent = t(e.getAttribute('data-i18n')); });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (e) { e.setAttribute('aria-label', t(e.getAttribute('data-i18n-aria'))); });
  load();
})();
