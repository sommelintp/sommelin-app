/* 入口の画面（さがす・手帳・なかま・自分）の言葉。日本語と英語。画面の文は、この1か所にまとめる。 */
(function () {
  'use strict';
  var DICT = {
 "ja": {
  "find.title": "さがす",
  "find.lead": "調べる・知る。",
  "find.r0.t": "ワインをさがす",
  "find.r0.s": "名前・生産者・品種から。",
  "find.r1.t": "条件でさがす",
  "find.r1.s": "値段・産地・評価でしぼる。",
  "find.r2.t": "みんなのフィルター",
  "find.r2.s": "ほかの人が作った選び方でさがす。",
  "find.r3.t": "ビオカレンダー",
  "find.r3.s": "実・花・葉・根の日。見たいときに。",
  "find.r4.t": "産地の地図",
  "find.r4.s": "畑・格付け・だれの畑か。",
  "find.r5.t": "読む",
  "find.r5.s": "書き手の記事と、みんなの声。",
  "book.title": "手帳",
  "book.lead": "自分のワインは、ぜんぶここ。",
  "book.r0.t": "記録",
  "book.r0.s": "飲んだワインと、ひとこと。",
  "book.r1.t": "セラー",
  "book.r1.s": "持っているワイン。",
  "book.r2.t": "ふりかえり",
  "book.r2.s": "これまでの本数と傾き。",
  "book.r3.t": "おくりもの",
  "book.r3.s": "届いたワイン・おくったワイン。",
  "book.r4.t": "好み",
  "book.r4.s": "好きなワインを登録する。",
  "book.r5.t": "スタンプ帳",
  "book.r5.s": "生産者ごとの帳面。",
  "people.title": "なかま",
  "people.lead": "人とつながる。",
  "people.r0.t": "好みの近い人",
  "people.r0.s": "好みが似ている人を見つける。",
  "people.r1.t": "レビュアーをさがす",
  "people.r1.s": "信頼できる書き手を見つける。",
  "people.r2.t": "ブラインド対決",
  "people.r2.s": "持ち寄りで遊ぶ。",
  "people.r3.t": "一緒に飲んだ人",
  "people.r3.s": "「あなたも飲みましたか？」",
  "people.r4.t": "購読している書き手",
  "people.r4.s": "",
  "me.title": "自分",
  "me.lead": "自分のページと設定。",
  "me.r0.t": "マイページ",
  "me.r0.s": "プロフィール・アカウント名（@名前）・履歴。",
  "me.r1.t": "マイフィルター",
  "me.r1.s": "自分の選び方。",
  "me.r2.t": "自分の AI をつなぐ",
  "me.r2.s": "",
  "me.r3.t": "ログイン",
  "me.r3.s": "",
  "me.r4.t": "English に切りかえる",
  "me.r4.s": "Language",
  "me.r5.t": "お知らせ",
  "me.r5.s": "",
  "me.r6.t": "利用規約",
  "me.r6.s": "",
  "me.r7.t": "プライバシーポリシー",
  "me.r7.s": "",
  "soon": "まだ使えません",
  "me": "自分"
 },
 "en": {
  "find.title": "Explore",
  "find.lead": "Look things up and learn.",
  "find.r0.t": "Search wines",
  "find.r0.s": "By name, producer or grape.",
  "find.r1.t": "Browse by filters",
  "find.r1.s": "Narrow down by price, region and rating.",
  "find.r2.t": "Community filters",
  "find.r2.s": "Search with filters made by others.",
  "find.r3.t": "Biodynamic calendar",
  "find.r3.s": "Fruit, flower, leaf and root days.",
  "find.r4.t": "Vineyard maps",
  "find.r4.s": "Vineyards, classifications and owners.",
  "find.r5.t": "Read",
  "find.r5.s": "Critics’ notes and community voices.",
  "book.title": "My wine",
  "book.lead": "Everything about your own wine.",
  "book.r0.t": "Journal",
  "book.r0.s": "Wines you drank, with your notes.",
  "book.r1.t": "Cellar",
  "book.r1.s": "The wines you own.",
  "book.r2.t": "Summary",
  "book.r2.s": "Your numbers and tendencies so far.",
  "book.r3.t": "Gifts",
  "book.r3.s": "Wines you received and sent.",
  "book.r4.t": "Taste",
  "book.r4.s": "Register the wines you like.",
  "book.r5.t": "Stamp book",
  "book.r5.s": "A page for each producer.",
  "people.title": "Friends",
  "people.lead": "Connect with people.",
  "people.r0.t": "People like you",
  "people.r0.s": "Find people with similar taste.",
  "people.r1.t": "Find reviewers",
  "people.r1.s": "Find writers you can trust.",
  "people.r2.t": "Blind duel",
  "people.r2.s": "Bring bottles and play.",
  "people.r3.t": "Drank together",
  "people.r3.s": "“Did you drink this too?”",
  "people.r4.t": "Writers you subscribe to",
  "people.r4.s": "",
  "me.title": "Me",
  "me.lead": "Your page and settings.",
  "me.r0.t": "My page",
  "me.r0.s": "Profile, username (@name) and history.",
  "me.r1.t": "My filters",
  "me.r1.s": "Your own ways to choose.",
  "me.r2.t": "Connect your own AI",
  "me.r2.s": "",
  "me.r3.t": "Log in",
  "me.r3.s": "",
  "me.r4.t": "日本語に切りかえる",
  "me.r4.s": "言語",
  "me.r5.t": "Notices",
  "me.r5.s": "",
  "me.r6.t": "Terms of use",
  "me.r6.s": "",
  "me.r7.t": "Privacy policy",
  "me.r7.s": "",
  "soon": "Not available yet",
  "me": "Me"
 }
};
  var lang = 'ja';
  try { lang = (localStorage.getItem('somm_lang') || ((navigator.language || '').indexOf('ja') === 0 ? 'ja' : 'en')) === 'en' ? 'en' : 'ja'; } catch (e) {}
  var hub = document.body.getAttribute('data-hub');
  function apply() {
    var d = DICT[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n')];
      if (v == null) return;
      el.textContent = v; el.hidden = (v === '' && el.tagName === 'SMALL');
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { var v = d[el.getAttribute('data-i18n-aria')]; if (v) el.setAttribute('aria-label', v); });
    document.title = (lang === 'en' ? 'Sommelin — ' : 'ソムリン — ') + d[hub + '.title'];
  }
  apply();
  // 自分：言葉の切りかえ（ほかの画面と同じ置き場 somm_lang に入れる。下のタブも切りかわるよう、読み直す）
  var lb = document.getElementById('hubLangBtn');
  if (lb) lb.addEventListener('click', function () {
    try { localStorage.setItem('somm_lang', lang === 'en' ? 'ja' : 'en'); } catch (e) {}
    location.reload();
  });
  // 自分：ログインしているときは、「ログイン」の行を出さない
  var lr = document.getElementById('hubLoginRow');
  if (lr) { try { if (localStorage.getItem('sommelin_session')) lr.hidden = true; } catch (e) {} }
})();
