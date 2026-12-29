/* 新しいホーム（home.html）を、いまあるデータにつなぐ。見た目には触らない。
   読む物：ビオカレンダー（端末の中で計算）／セラー／飲んだ記録。セラーと記録は、セラーの画面と同じ受け口。
   相談は、問いを相談の画面へ渡すだけ（ここからは送らない）。言葉は hub.js の辞書（window.SommHub）。 */
(function () {
  'use strict';
  var API = 'https://sommelin-trade-platform-1076605563046.asia-northeast1.run.app';
  var q = new URLSearchParams(location.search);
  var HUB = window.SommHub || { lang: 'ja', t: function (k) { return k; } };
  var EN = HUB.lang === 'en';
  var FORCE_EMPTY = q.get('empty') === '1';   // 見た目の確かめ用：空のときの姿

  function $(id) { return document.getElementById(id); }
  function show(el, on) { if (el) el.hidden = !on; }
  function uid() { try { return localStorage.getItem('somm_uid'); } catch (e) { return null; } }
  function loggedIn() {
    try { var s = JSON.parse(localStorage.getItem('sommelin_session') || 'null'); return !!(s && s.access_token); }
    catch (e) { return false; }
  }
  function dateText(d) {
    return EN ? d.toLocaleDateString('en', { month: 'short', day: 'numeric' }) : (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }

  /* ── ソムリンに聞く：問いを相談の画面へ渡す ── */
  function wireAsk() {
    var form = $('homeAsk'), input = $('homeAskInput');
    if (!form || !input) return;
    Array.prototype.forEach.call(form.querySelectorAll('button[data-ask]'), function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-ask') || b.textContent.trim();
        input.focus();
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (input.value || '').trim().slice(0, 500);
      if (!text) { input.value = ''; if (input.reportValidity) input.reportValidity(); return; }
      try { sessionStorage.setItem('somm_chat_q', text); } catch (e2) {}
      location.href = 'sommelier-chat.html';
    });
  }

  /* ── 今日の1行：ビオカレンダー（端末の中で計算。通信なし） ── */
  function wireBio() {
    var a = $('homeBio'), text = $('homeBioText'), B = window.SommBioCal;
    if (!a || !text) return;
    try {
      var kind = q.get('day');
      if (!/^(fruit|flower|leaf|root)$/.test(kind || '')) {
        if (!B) throw new Error('no calendar');
        var now = Date.now();
        kind = B.byKind(B.segments(now, now + 86400000))[0].kind;
      }
      if (!/^(fruit|flower|leaf|root)$/.test(kind)) throw new Error('unknown kind');
      a.setAttribute('data-day', kind);
      text.setAttribute('data-i18n', 'home.' + kind);
      text.textContent = HUB.t('home.' + kind);
      show(a, true);
    } catch (e) { show(a, false); }   // 計算できないときは、行ごと出さない
  }

  /* ── 1本の行を、型（template）から作る ── */
  var JA = /[\u3040-\u30ff\u3400-\u9fff]/;
  function artOf(cat) {   // 絵は3つ（赤・白・ロゼ）。泡とオレンジは、白の瓶で出す
    var s = String(cat || '');
    if (/rose|ロゼ/i.test(s)) return 'rose';
    if (/white|sparkling|orange|白|泡|スパークリング|オレンジ|橙/i.test(s)) return 'white';
    return 'red';
  }
  function row(tpl, o) {
    var li = tpl.content.firstElementChild.cloneNode(true);
    var name = String(o.name || '').trim() || HUB.t('home.noName');
    var sub = String(o.sub || '').trim();
    var latin = li.querySelector('.w-latin'), kana = li.querySelector('.w-kana'), meta = li.querySelector('.w-meta');
    li.setAttribute('data-wine', artOf(o.cat));
    li.setAttribute('data-name-ja', JA.test(name) ? '1' : '0');
    // 名前が1つだけのときは、大きい方に入れる（横文字でも、日本語でも）。添える言葉があれば、小さい方に。
    if (latin) latin.textContent = name;
    if (kana) { kana.textContent = sub; kana.hidden = !sub; }
    if (meta) {
      meta.textContent = o.meta || '';
      if (o.small) { var sm = document.createElement('small'); sm.textContent = o.small; meta.appendChild(sm); }
      meta.hidden = !o.meta && !o.small;
    }
    return li;
  }
  var emptyKeep = {};
  function fill(listId, emptyId, items, failed) {
    var ul = $(listId), empty = $(emptyId), tpl = $('homeWineTpl');
    if (!ul || !tpl) return;
    ul.textContent = '';
    if (empty) {
      var b = empty.querySelector('b'), sp = empty.querySelector('span');
      if (!emptyKeep[emptyId]) emptyKeep[emptyId] = [b && b.textContent, sp && sp.textContent];
      if (failed) {
        empty.setAttribute('data-state', 'fail');
        if (b) b.textContent = HUB.t('home.fail');
        if (sp) sp.textContent = HUB.t('home.failSub');
      } else {
        empty.removeAttribute('data-state');
        if (b) b.textContent = emptyKeep[emptyId][0];
        if (sp) sp.textContent = emptyKeep[emptyId][1];
      }
    }
    if (!failed) items.forEach(function (o) { ul.appendChild(row(tpl, o)); });
    var has = !failed && items.length > 0;
    show(ul, has); show(empty, !has);
  }

  function getJson(path) {
    var f = window.authFetch || function (u, o) { return fetch(u, o); };
    return f(API + path).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); });
  }
  function clean(v) { v = v == null ? '' : String(v).trim(); return v === '—' || v === '不明' ? '' : v; }

  /* ── セラーから：セラーの画面と同じ2つの受け口を読んで、新しい順に3本 ── */
  function loadCellar(u) {
    var p = encodeURIComponent(u);
    return Promise.all([
      getJson('/api/cellar/bottles?userId=' + p).catch(function () { return null; }),
      getJson('/api/cellar?userId=' + p).catch(function () { return null; })
    ]).then(function (res) {
      if (!res[0] && !res[1]) throw new Error('both failed');
      var out = [];
      ((res[0] && res[0].items) || []).forEach(function (b) {
        if ((b.bottles || 0) > 0 && (!b.status || b.status === 'in_stock'))
          out.push({ name: b.name, sub: b.producer, cat: b.cat, vintage: b.vintage, bottles: b.bottles, at: b.updated_at || b.created_at || '' });
      });
      ((res[1] && res[1].items) || []).forEach(function (it) {
        if (it.bottles == null || it.bottles > 0)
          out.push({ name: it.name, sub: it.producer, cat: it.cat, vintage: it.vintage, bottles: it.bottles != null ? it.bottles : 1, at: it.updated_at || '' });
      });
      out.sort(function (a, b) { return String(b.at).localeCompare(String(a.at)); });
      return out.slice(0, 3).map(function (w) {
        return { name: w.name, sub: clean(w.sub), cat: w.cat,
          meta: [clean(w.vintage), HUB.t('home.bottles').replace('{n}', w.bottles)].filter(Boolean).join(' · ') };
      });
    });
  }

  /* ── 最近の記録：記録のタブと同じ受け口。新しい順に3件 ── */
  function loadRecent(u) {
    return getJson('/api/taste/list?userId=' + encodeURIComponent(u)).then(function (d) {
      var items = Array.isArray(d.items) ? d.items.slice() : [];
      items.sort(function (a, b) { return String(b.ts || '').localeCompare(String(a.ts || '')); });
      return items.slice(0, 3).map(function (j) {
        var d2 = j.ts ? new Date(j.ts) : null, v = clean(j.vintage);
        return { name: j.name, sub: [clean(j.kuni), clean(j.chiiki)].filter(Boolean).join(' '), cat: j.iro,
          meta: d2 && !isNaN(d2) ? dateText(d2) : '', small: /^\d{4}$/.test(v) ? HUB.t('home.vintage').replace('{y}', v) : v };   // 「NV」などは、そのまま
      });
    });
  }

  function wireLists() {
    if (FORCE_EMPTY) { fill('homeCellar', 'homeCellarEmpty', []); fill('homeRecent', 'homeRecentEmpty', []); return; }
    var u = uid();
    if (!u) { fill('homeCellar', 'homeCellarEmpty', []); fill('homeRecent', 'homeRecentEmpty', []); return; }
    ['homeCellar', 'homeRecent'].forEach(function (id) { var ul = $(id); if (ul) ul.setAttribute('aria-busy', 'true'); });
    function done(id) { var ul = $(id); if (ul) ul.removeAttribute('aria-busy'); }
    loadCellar(u).then(function (a) { fill('homeCellar', 'homeCellarEmpty', a); }, function () { fill('homeCellar', 'homeCellarEmpty', [], true); })
      .then(function () { done('homeCellar'); });
    loadRecent(u).then(function (a) { fill('homeRecent', 'homeRecentEmpty', a); }, function () { fill('homeRecent', 'homeRecentEmpty', [], true); })
      .then(function () { done('homeRecent'); });
  }

  function start() {
    wireAsk();
    wireBio();
    show($('homeGuest'), !loggedIn());
    wireLists();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
