/* 共通の下のタブ（ホーム・さがす・撮る・手帳・なかま）。2026-12-30。
   - どの画面も、この1つの部品を読み込む。画面の中身には触らない。
   - いまは、切りかえの印が入っている端末でだけ出す（?frame=new で入り、?frame=old で外れる）。
     入口の画面（さがす・手帳・なかま・自分）は、いつも出す（script の data-sf-force）。
   - どのタブを光らせるかは、下の LIT の表。 */
(function () {
  'use strict';
  var me = document.currentScript;
  if (!me || window.top !== window.self) return;
  var KEY = 'somm_frame', qs = null;
  try { qs = new URLSearchParams(location.search); } catch (e) {}
  try {
    var f = qs && qs.get('frame');
    if (f === 'new') localStorage.setItem(KEY, 'new');
    else if (f === 'old') localStorage.removeItem(KEY);
  } catch (e) {}
  var on = me.hasAttribute('data-sf-force');
  try { if (localStorage.getItem(KEY) === 'new') on = true; } catch (e) {}
  if (!on) return;

  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var LIT = {
    'home.html': 'home',
    'sommelier-chat.html': 'home',
    'find.html': 'find', 'wine_search.html': 'find', 'wine.html': 'find', 'biocal.html': 'find', 'producer.html': 'find',
    'filter_market.html': 'find', 'filter_view.html': 'find', 'filter_creator.html': 'find',
    'scouter.html': 'snap',
    'book.html': 'book', 'cellar.html': 'book', 'taste.html': 'book', 'gift.html': 'book',
    'stamps.html': 'book',
    'people.html': 'people', 'prototype.html': 'people', 'wine_social.html': 'people', 'reviewer_hub.html': 'people', 'blind.html': 'people',
    'me.html': '', 'byo.html': '', 'filter_mine.html': ''
  };
  if (!(here in LIT)) return;                       // 表に無い画面（ログイン・規約・お店の管理など）には、付けない
  var lit = LIT[here];
  if (here === 'prototype.html' && qs) {
    // 何も付かないとき＝みんなのワイン（なかま）。さがす・マイページ・お店や人のリストは、それぞれ
    if (qs.get('tab') === 'ranking') lit = 'find';
    else if (qs.get('tab') === 'mypage' || qs.get('r') || qs.get('cl')) lit = '';
  }
  var ja = true;
  try { ja = (localStorage.getItem('somm_lang') || ((navigator.language || '').indexOf('ja') === 0 ? 'ja' : 'en')) !== 'en'; } catch (e) {}
  var root = new URL('../../../', me.src).href;      // assets/ui/frame/ の3つ上＝アプリの根
  var ver = (me.src.split('?')[1] || '');
  var TABS = [
    ['home', 'ホーム', 'Home', 'home', 'home.html'],
    ['find', 'さがす', 'Explore', 'search', 'find.html'],
    ['snap', '撮る', 'Scan', 'camera', 'scouter.html'],
    ['book', '手帳', 'My wine', 'journal', 'book.html'],
    ['people', 'なかま', 'Friends', 'people', 'people.html']
  ];
  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = new URL('frame.css', me.src).href.split('?')[0] + (ver ? '?' + ver : '');
  document.head.appendChild(css);

  function build() {
    if (document.querySelector('.sf-tabs') || !document.body) return;
    var rootEl = document.documentElement;
    var old = document.querySelector('.scouter-nav,.search-nav,.chat-nav,nav.bottom-nav,div.bottom-nav');
    var nav = document.createElement('nav');
    nav.className = 'sf-tabs'; nav.setAttribute('aria-label', ja ? 'メニュー' : 'Menu');
    if (old) {
      var z = parseInt(getComputedStyle(old).zIndex, 10);
      if (z > 0) nav.style.zIndex = String(z);     // いままでのタブと同じ重なりの高さ（小窓が、タブの上に出るように）
      rootEl.classList.add('sf-on');
    } else {
      rootEl.classList.add('sf-pad');
    }
    TABS.forEach(function (t) {
      var a = document.createElement('a');
      a.className = 'sf-tab' + (t[0] === 'snap' ? ' sf-big' : '') + (t[0] === lit ? ' on' : '');
      if (t[0] === lit) a.setAttribute('aria-current', 'page');
      a.href = root + t[4];
      a.setAttribute('data-sf-ico', t[3]);
      a.textContent = ja ? t[1] : t[2];
      nav.appendChild(a);
    });
    document.body.appendChild(nav);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
