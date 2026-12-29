/* 入口の画面（ホーム・さがす・手帳・なかま・自分）の言葉。日本語と英語。画面の文は、この1か所にまとめる。 */
(function () {
  'use strict';
  var DICT = {
 "ja": {
  "home.title": "ホーム",
  "home.ask": "ソムリンに聞く",
  "home.send": "送る",
  "home.placeholder": "ワインの質問をどうぞ",
  "home.dish": "お寿司に合う白は？",
  "home.chill": "赤も冷やしていい？",
  "home.fruit": "暦では、いまは実の日",
  "home.flower": "暦では、いまは花の日",
  "home.leaf": "暦では、いまは葉の日",
  "home.root": "暦では、いまは根の日",
  "home.cellar": "セラーから",
  "home.all": "すべて見る",
  "home.allBottles": "セラーのワインをすべて見る",
  "home.allRecords": "記録をすべて見る",
  "home.noBottles": "セラーはまだ空です",
  "home.addBottles": "手元のワインを登録すると、ここに並びます。",
  "home.recent": "最近の記録",
  "home.noRecords": "飲んだ記録はまだありません",
  "home.addRecords": "手帳に残したワインを、ここでふりかえれます。",
  "home.play": "遊ぶ",
  "home.duel": "持ち寄りブラインド対決",
  "home.guest": "ログインすると、記録とセラーが残ります",
  "home.bottles": "{n}本",
  "home.vintage": "{y}年産",
  "home.noName": "名前なし",
  "home.fail": "読み込めませんでした",
  "home.failSub": "電波のよい所で、もう一度開いてください。",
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
  "people.r5.t": "みんなのワイン",
  "people.r5.s": "気になる人・好みの近い人が飲んだワイン。",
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
  "home.title": "Home",
  "home.ask": "Ask Sommelin",
  "home.send": "Send",
  "home.placeholder": "Ask about wine",
  "home.dish": "White for sushi?",
  "home.chill": "Can I chill red wine?",
  "home.fruit": "Fruit day now",
  "home.flower": "Flower day now",
  "home.leaf": "Leaf day now",
  "home.root": "Root day now",
  "home.cellar": "From my cellar",
  "home.all": "See all",
  "home.allBottles": "See all wines in my cellar",
  "home.allRecords": "See all tastings",
  "home.noBottles": "Your cellar is empty",
  "home.addBottles": "Wines you add to your cellar will appear here.",
  "home.recent": "Recent tastings",
  "home.noRecords": "No tastings yet",
  "home.addRecords": "Wines you record in your journal will appear here.",
  "home.play": "Play",
  "home.duel": "Blind tasting challenge",
  "home.guest": "Log in to save your journal and cellar.",
  "home.bottles": "{n} btl",
  "home.vintage": "{y} vintage",
  "home.noName": "No name",
  "home.fail": "Could not load",
  "home.failSub": "Please try again with a better connection.",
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
  "people.r5.t": "What others drink",
  "people.r5.s": "Wines from people you follow and people like you.",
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
  if (hub === 'home') {
    var query = new URLSearchParams(location.search);
    var preview = query.get('lang');
    if (preview === 'ja' || preview === 'en') {
      lang = preview;
      // 確認用の言語は端末に保存しない。
      window.addEventListener('DOMContentLoaded', function () {
        var tabs = document.querySelector('.sf-tabs');
        if (!tabs) return;
        tabs.setAttribute('aria-label', lang === 'en' ? 'Menu' : 'メニュー');
        var labels = { home: 'home.title', search: 'find.title', journal: 'book.title', people: 'people.title' };
        tabs.querySelectorAll('[data-sf-ico]').forEach(function (tab) {
          var icon = tab.getAttribute('data-sf-ico');
          if (icon === 'camera') tab.textContent = lang === 'en' ? 'Scan' : '撮る';
          else if (labels[icon]) tab.textContent = DICT[lang][labels[icon]];
        });
      });
    }
    var day = query.get('day');
    if (['fruit', 'flower', 'leaf', 'root'].indexOf(day) !== -1) {
      document.getElementById('homeBio').setAttribute('data-day', day);
      document.getElementById('homeBioText').setAttribute('data-i18n', 'home.' + day);
    }
    document.getElementById('homeAskInput').placeholder = DICT[lang]['home.placeholder'];
  }
  function apply() {
    var d = DICT[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n')];
      if (v == null) return;
      if (el.hasAttribute('data-ask')) el.setAttribute('data-ask', v);
      el.textContent = v; el.hidden = (v === '' && el.tagName === 'SMALL');
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { var v = d[el.getAttribute('data-i18n-aria')]; if (v) el.setAttribute('aria-label', v); });
    document.title = (lang === 'en' ? 'Sommelin — ' : 'ソムリン — ') + d[hub + '.title'];
  }
  apply();
  // ほかの部品（ホームのデータ）が、同じ言葉・同じ辞書を使うための口
  window.SommHub = { lang: lang, t: function (k) { var v = DICT[lang][k]; return v == null ? k : v; } };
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
