/* ═════════════════════════════════════════════════════════════
   ワインのお知らせ（輸入元の自主回収など）を、点・★の場所に出す（2026-12-30）
   使い方：
     - 一覧の行：assets/wine-display.js の scoreBlock() が、小さな札の置き場を自動で足す。
     - くわしい画面：WineDisplay.noticeSlot(wine, { mode:'full', lang }) を、置きたい所に入れる。
     - このファイルを読みこんでおけば、置き場（.wn-slot）が画面に出たときに、まとめて受け口に聞いて埋める。
   決まり：
     - お知らせの文は、受け口が返した物を、文字として出す（HTML として解かない）。
     - お知らせの無いワインの置き場は、空のまま（何も出さない）。
     - 読めなかったときも、何も出さない（画面を止めない）。次に置き場が出たときに、聞き直す。
   このファイルを変えたら、読みこむ側の ?v= を上げること（wine-display.js と同じ）。
   ═════════════════════════════════════════════════════════════ */
(function () {
  if (window.WineNotice) return;
  var API_BASE = 'https://sommelin-trade-platform-1076605563046.asia-northeast1.run.app';
  var UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var CHUNK = 50;
  var cache = new Map();      // カタログの番号 → お知らせ / null（無い）
  var byName = new Map();     // 生産者＋銘柄の名前 → お知らせの並び（空のことも）
  var asking = new Set();     // いま聞いている物
  var fails = new Map();      // 読めなかった回数（2回で、この画面では聞くのをやめる）
  var timer = null;

  var BADGE = { recall: { ja: '自主回収の対象', en: 'Recalled' } };

  function lang(slot) {
    var l = slot.getAttribute('data-wn-lang');
    if (l !== 'ja' && l !== 'en') { try { l = localStorage.getItem('somm_lang'); } catch (e) { l = null; } }
    return l === 'en' ? 'en' : 'ja';
  }
  function pick(o, l) { return (o && (o[l] || o.ja)) || ''; }
  function safeUrl(u) { return typeof u === 'string' && /^https:\/\//.test(u) ? u : null; }
  function idOf(slot) { var id = (slot.getAttribute('data-wn') || '').toLowerCase(); return UUID_RE.test(id) ? id : ''; }
  function nameKeyOf(slot) {
    var p = slot.getAttribute('data-wn-p') || '', n = slot.getAttribute('data-wn-n') || '';
    return p && n ? p + '\u0001' + n : '';
  }

  function css() {
    if (document.getElementById('wn-style')) return;
    var st = document.createElement('style');
    st.id = 'wn-style';
    st.textContent =
      '.wn-badge{display:inline-block;padding:1px 7px;border-radius:9px;background:#FFF3D6;border:1px solid #D9A441;color:#6B4300;font-size:10.5px;font-weight:700;line-height:1.5;white-space:nowrap;vertical-align:middle}' +
      '.wn-box{display:block;text-align:left;margin:8px 0;padding:10px 12px;border-radius:10px;background:#FFF7E3;border:1px solid #D9A441;color:#4A3000;font-size:12.5px;font-weight:400;line-height:1.6;white-space:normal;letter-spacing:0}' +
      '.wn-box b{display:block;font-size:13px;margin-bottom:3px;color:#6B4300}' +
      '.wn-box a{display:inline-block;margin-top:5px;color:#6B4300;font-weight:700;text-decoration:underline}';
    document.head.appendChild(st);
  }

  function box(n, l) {
    var el = document.createElement('span');
    el.className = 'wn-box';
    el.setAttribute('role', 'note');
    var t = document.createElement('b');
    t.textContent = pick(n.title, l);
    var p = document.createElement('span');
    p.textContent = pick(n.body, l);
    el.appendChild(t); el.appendChild(p);
    var url = n.source && safeUrl(n.source.url);
    if (url) {
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = pick(n.source.label, l) || url;
      el.appendChild(document.createElement('br')); el.appendChild(a);
    }
    return el;
  }

  // 置き場を埋める。聞いている途中の物があれば、まだ埋めない
  function fill(slot) {
    var id = idOf(slot), key = nameKeyOf(slot);
    if ((id && !cache.has(id)) || (key && !byName.has(key))) return;
    var mine = id ? cache.get(id) : null;                       // このワインそのもののお知らせ
    var list = mine ? [mine] : (key ? byName.get(key) : []);    // 無ければ、同じ銘柄のほかの年のお知らせ
    var skip = (slot.getAttribute('data-wn-skip') || '').split(',').filter(Boolean);   // 画面に、その年の札が別に出ている年
    if (!mine && skip.length) {
      list = list.filter(function (n) { return !Array.isArray(n.vintages) || n.vintages.some(function (v) { return skip.indexOf(String(v)) < 0; }); });
    }
    slot.setAttribute('data-wn-state', list.length ? 'on' : 'none');
    slot.textContent = '';
    if (!list.length) return;
    css();
    var l = lang(slot);
    if (slot.getAttribute('data-wn-mode') === 'full') {
      list.forEach(function (n) { slot.appendChild(box(n, l)); });
    } else {
      var b = document.createElement('span');
      b.className = 'wn-badge';
      b.textContent = pick(BADGE[list[0].kind], l) || pick(list[0].title, l);
      b.title = pick(list[0].title, l);
      slot.appendChild(b);
    }
  }
  function fillAll() {
    var slots = document.querySelectorAll('.wn-slot:not([data-wn-state])');
    for (var i = 0; i < slots.length; i++) fill(slots[i]);
  }

  function scan() {
    timer = null;
    var slots = document.querySelectorAll('.wn-slot:not([data-wn-state])');
    if (!slots.length) return;
    var ids = [], keys = [];
    for (var i = 0; i < slots.length; i++) {
      var id = idOf(slots[i]), key = nameKeyOf(slots[i]);
      if (!id && !key) { slots[i].setAttribute('data-wn-state', 'none'); continue; }
      if (id && !cache.has(id) && !asking.has(id) && ids.indexOf(id) < 0) ids.push(id);
      if (key && !byName.has(key) && !asking.has(key) && keys.indexOf(key) < 0) keys.push(key);
      fill(slots[i]);
    }
    for (var j = 0; j < ids.length; j += CHUNK) askIds(ids.slice(j, j + CHUNK));
    keys.slice(0, 12).forEach(askName);
  }

  function getJson(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); });
  }
  // 読めないときは、何も出さない。2回読めなかったら、この画面では「無い」として、聞くのをやめる
  function failed(k, setEmpty) {
    var c = (fails.get(k) || 0) + 1;
    fails.set(k, c);
    if (c >= 2) setEmpty();
  }
  function askIds(ids) {
    ids.forEach(function (id) { asking.add(id); });
    getJson(API_BASE + '/api/v1/wine-notices?ids=' + encodeURIComponent(ids.join(',')))
      .then(function (d) {
        var got = (d && d.notices) || {};
        ids.forEach(function (id) { cache.set(id, got[id] || null); });
      })
      .catch(function () { ids.forEach(function (id) { failed(id, function () { cache.set(id, null); }); }); })
      .then(function () { ids.forEach(function (id) { asking.delete(id); }); fillAll(); });
  }
  function askName(key) {
    asking.add(key);
    var parts = key.split('\u0001');
    getJson(API_BASE + '/api/v1/wine-notices/by-name?producer=' + encodeURIComponent(parts[0]) + '&name=' + encodeURIComponent(parts[1]))
      .then(function (d) { byName.set(key, (d && Array.isArray(d.notices)) ? d.notices : []); })
      .catch(function () { failed(key, function () { byName.set(key, []); }); })
      .then(function () { asking.delete(key); fillAll(); });
  }

  function later() { if (timer === null) timer = setTimeout(scan, 120); }

  function start() {
    later();
    try {
      new MutationObserver(function (list) {
        for (var i = 0; i < list.length; i++) if (list[i].addedNodes && list[i].addedNodes.length) { later(); return; }
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) { /* 古いブラウザでは、初めの1回だけ */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  window.WineNotice = { scan: later };
})();
