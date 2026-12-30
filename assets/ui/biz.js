/**
 * assets/ui/biz.js — 仕事の顔（お店の「今日」／事業者と担当者／招きを受ける）
 *
 * 見た目の骨組みは HTML と biz.css。ここは、言葉（辞書：日本語と英語）と、サーバーの受け口とのやり取り。
 *   ・サーバーの住所は、ここ1か所（API）。人に配るリンクの頭も、ここ1か所（SHARE）
 *   ・だれの呼び出しか・どの役かは、サーバーがログインの証明から決める。画面は、人の番号や役を送らない
 *   ・役で出し分けるのは、見た目だけ。見えてはいけない物は、サーバーが初めから返さない
 *   ・行は、HTML の template から作る（見本の行は、置かない）
 */
(function () {
  'use strict';
  const API = 'https://sommelin-trade-platform-1076605563046.asia-northeast1.run.app';
  const SHARE = 'https://app.sommelin.com/';
  const DICT = {
      "ja": {
          "biz.nav": "仕事の顔",
          "biz.close": "閉じる",
          "today.more": "その他",
          "today.in": "入荷",
          "today.inQty": "入った本数",
          "today.save": "記録する",
          "today.waste": "捨てた・自家用",
          "today.wasteQty": "減らす本数",
          "today.count": "数え直し",
          "today.countQty": "いま数えた本数",
          "today.settings": "設定",
          "today.reorder": "発注点（本）",
          "today.pours": "1本あたりの杯数",
          "today.cost": "原価（円）",
          "today.staple": "定番",
          "today.saveSettings": "設定を保存",
          "today.undo": "取り消す",
          "today.nolist": "この形の事業者では、まだ使えません",
          "today.list": "ワインリストへ",
          "today.empty": "まだワインがありません。",
          "today.emptyNext": "先に、ワインリストに足してください",
          "today.start": "いまの在庫の数から始める",
          "today.startStaff": "店長が、初めの数を入れると使えます",
          "today.startHint": "ワインリストの在庫を写します。\nリストは変わりません",
          "today.total": "今日の合計",
          "today.bottles": "ボトル",
          "today.bt": "本",
          "today.glasses": "グラス",
          "today.gl": "杯",
          "today.low": "要発注",
          "today.sales": "売れたワインを記録",
          "today.bottle": "ボトル",
          "today.glass": "グラス",
          "today.moves": "今日の記録",
          "today.none": "今日の記録はまだありません",
          "today.report": "週のまとめ",
          "today.note": "本数と杯数のまとめです。金額は、まだ出ません",
          "today.wine": "ワイン",
          "biz.manager": "店長",
          "biz.personal": "個人へ",
          "today.title": "今日",
          "org.title": "担当者",
          "biz.suspended": "この事業者は、いま止められています。運営にお問い合わせください",
          "biz.page.today": "ソムリン — 今日",
          "biz.loading": "読んでいます…",
          "biz.retry": "もう一度読む",
          "biz.error": "読み込めませんでした",
          "biz.soon": "まだ用意中です",
          "org.remove": "外す",
          "biz.cancel": "やめる",
          "org.back": "自分のページへ",
          "org.none": "お店・酒屋・輸入元の方は、先に業務の登録をしてください",
          "org.create": "まだ、事業者がありません",
          "org.name": "事業者の名前",
          "org.kind": "種類",
          "org.restaurant": "お店",
          "org.shop": "酒屋",
          "org.importer": "輸入元",
          "org.register": "登録する",
          "org.switch": "切りかえ",
          "org.verified": "確認済み",
          "org.my": "自分の役",
          "biz.owner": "持ち主",
          "org.me": "自分",
          "org.role": "役を変える",
          "biz.staff": "スタッフ",
          "org.solo": "スタッフを招くと、同じリストを一緒に使えます",
          "org.inviteStaff": "スタッフを招く",
          "org.staffLink": "スタッフの招待リンク",
          "org.copy": "リンクを写す",
          "org.share": "送る",
          "org.valid": "このリンクは7日で切れます。1人が使うと、使えなくなります",
          "org.more": "くわしい設定",
          "org.inviteManager": "店長を招く",
          "org.invites": "招きの一覧",
          "org.cancel": "取り消す",
          "org.rename": "事業者の名前を変える",
          "org.renameSave": "名前を変える",
          "org.leave": "自分が抜ける",
          "biz.page.org": "ソムリン — 事業者と担当者",
          "org.signIn": "ログイン",
          "org.login": "先に、ログインしてください",
          "org.gone": "このリンクは、もう使えません。",
          "org.goneNext": "招いた人に、新しいリンクを頼んでください",
          "org.go": "今日へ",
          "org.done": "入りました",
          "org.invitation": "お店からの招き",
          "org.before": "",
          "org.after": "に、",
          "org.question": "として入りますか",
          "org.join": "入る",
          "biz.brand": "ソムリン",
          "biz.page.join": "ソムリン — 招きを受ける",
          "org.draft": "まだ確認されていません",
          "org.stopped": "止まっています",
          "org.producer": "生産者",
          "org.removeAsk": "{name}さんを、外しますか",
          "org.changeAsk": "{name}さんの役を「{role}」に変えますか",
          "org.change": "変える",
          "org.cancelAsk": "この招きを取り消しますか",
          "org.leaveAsk": "{name}から抜けますか",
          "org.leaveYes": "抜ける",
          "org.managerLink": "店長の招待リンク",
          "org.copied": "リンクを写しました",
          "org.manual": "リンクを長押しして写してください",
          "org.required": "名前を入力してください",
          "today.remaining": "残り",
          "today.and": "と",
          "today.uncounted": "まだ数えていません",
          "today.off": "数が合っていません。数え直してください",
          "today.recorded": "{wine} {kind}{n}{unit} を記録しました",
          "today.undone": "記録を取り消しました",
          "today.saved": "保存しました",
          "today.actions": "{wine}のその他の操作",
          "today.btl": "本",
          "today.gls": "杯",
          "biz.entry": "仕事の顔（お店・酒屋・輸入元）",
          "biz.busy": "少し待ってから、もう一度お試しください",
          "biz.failed": "うまくいきませんでした。もう一度お試しください",
          "biz.forbidden": "この操作は、できません",
          "today.kind.sold_bottle": "ボトル",
          "today.kind.sold_glass": "グラス",
          "today.kind.in": "入荷",
          "today.kind.waste": "捨てた・自家用",
          "today.kind.adjust": "数え直し",
          "today.same": "記録の本数と同じです。直す所はありません",
          "today.noGlass": "このワインは、グラスで出していません",
          "today.locked": "この記録は、取り消せません",
          "today.old": "取り消せるのは、押してから24時間までです。「数え直し」で合わせてください",
          "today.gone": "このワインは、リストにありません。読み直します",
          "today.started": "{n}銘柄を、いまの在庫の数から始めました",
          "today.startNone": "ワインリストに、在庫の数が入っていません。ワインごとの「…」から「数え直し」で入れてください",
          "today.reportNone": "この7日間の記録は、まだありません",
          "today.startMore": "リストの在庫の数から始める",
          "today.startMoreHint": "まだ数えていないワインにだけ、リストの在庫の数を入れます。記録のあるワインは、変わりません",
          "today.startLeft": "リストに在庫の数が入っていて、まだ数え始めていないワインが、{n}銘柄あります",
          "today.countBtn": "数を入れる",
          "today.soldToday": "今日 {parts}",
          "today.soldSep": "・",
          "today.photo": "写真",
          "today.photoNone": "まだ写真がありません",
          "today.photoStaff": "写真の差しかえは、店長からです",
          "today.photoAdd": "写真を付ける",
          "today.photoChange": "写真を差しかえる",
          "today.photoRemove": "写真を外す",
          "today.photoRemoveSure": "もう一度押すと、外します",
          "today.photoSaved": "写真を付けました",
          "today.photoRemoved": "写真を外しました",
          "today.photoBad": "この写真は、読めませんでした。別の写真でお試しください",
          "today.photoAria": "{wine}の写真",
          "today.photoAddAria": "{wine}に写真を付ける",
          "today.glassSold": "グラスで売った",
          "today.glassQty": "売れた杯数",
          "today.byGlass": "グラスでも売る",
          "today.notReady": "この機能は、まだ用意中です",
          "today.pm.open": "写真で記録",
          "today.pm.title": "写真で記録",
          "today.pm.how": "売れたボトルを撮ると、リストの中から当てます。記録する前に、確かめて直せます",
          "today.pm.shoot": "撮る",
          "today.pm.pick": "写真を選ぶ",
          "today.pm.kind": "売り方",
          "today.pm.qty": "数",
          "today.pm.drop": "外す",
          "today.pm.keep": "この写真を、リストの写真にも使う",
          "today.pm.ai": "写真は、ワインを当てるために AI に送ります。保存はしません（「リストの写真にも使う」を選んだ物だけ、お店の写真として残ります）",
          "today.pm.none": "— 当てはまらない —",
          "today.pm.check": "確かめて",
          "today.pm.reading": "写真を読んでいます…（{i} / {n}）",
          "today.pm.noLabel": "ラベルを読めませんでした。ワインを手で選んでください",
          "today.pm.aiDown": "写真から読み取れませんでした。ワインを手で選んでください",
          "today.pm.tooMany": "今日は、写真で記録できる枚数をこえました。ワインを手で選んでください",
          "today.pm.save": "{n}件を記録する",
          "today.pm.saveNone": "ワインを選ぶと、記録できます",
          "today.pm.saving": "記録しています…（{i} / {n}）",
          "today.pm.saved": "{n}件を記録しました",
          "today.pm.partly": "{n}件を記録しました。{m}件は、記録できませんでした",
          "today.pm.failedOne": "記録できませんでした",
          "org.until": "{date}まで",
          "org.renameAsk": "確認済みの事業者の名前を変えると、確認がやり直しになります。変えますか",
          "org.renamed": "名前を変えました",
          "org.lastOwner": "持ち主が1人だけのときは、抜けられません",
        "org.listOwner": "お店のワインリストの持ち主は、外せません・抜けられません",
          "org.roleRequired": "お店・酒屋・輸入元として登録が済んだ方だけ、作れます。種類を確かめてください",
          "org.badName": "名前は、1〜80字で入れてください",
          "org.nameReserved": "この名前は、使えません。別の名前を入れてください",
          "org.tooMany": "作れる事業者の数の上限です",
          "org.tooManyInvites": "招きは10本までです。使っていない招きを取り消してください",
          "org.loginNext": "ログインのあと、もう一度、招きのリンクを開いてください",
          "org.invite.restaurant": "お店からの招き",
          "org.invite.retailer": "酒屋からの招き",
          "org.invite.importer": "輸入元からの招き",
          "org.shareTitle": "{name}への招き",
          "org.noName": "名前なし"
      },
      "en": {
          "biz.nav": "Work",
          "biz.close": "Close",
          "today.more": "More",
          "today.in": "Delivery",
          "today.inQty": "Bottles received",
          "today.save": "Record",
          "today.waste": "Waste or personal use",
          "today.wasteQty": "Bottles used",
          "today.count": "Recount",
          "today.countQty": "Bottles counted",
          "today.settings": "Settings",
          "today.reorder": "Reorder at (bottles)",
          "today.pours": "Glasses per bottle",
          "today.cost": "Cost (yen)",
          "today.staple": "Regular wine",
          "today.saveSettings": "Save settings",
          "today.undo": "Undo",
          "today.nolist": "This feature isn’t available for this type of business yet.",
          "today.list": "Go to wine list",
          "today.empty": "No wines yet.",
          "today.emptyNext": "Add wines to your wine list first.",
          "today.start": "Start with current stock",
          "today.startStaff": "You can start once your manager enters the initial counts.",
          "today.startHint": "Copies the stock counts from your wine list.\nYour list won’t change.",
          "today.total": "Today’s total",
          "today.bottles": "Bottles",
          "today.bt": "",
          "today.glasses": "Glasses",
          "today.gl": "",
          "today.low": "Reorder",
          "today.sales": "Record a sale",
          "today.bottle": "Bottle",
          "today.glass": "Glass",
          "today.moves": "Today’s log",
          "today.none": "No sales yet today.",
          "today.report": "This week",
          "today.note": "Bottle and glass counts only. Sales amounts aren’t available yet.",
          "today.wine": "Wine",
          "biz.manager": "Manager",
          "biz.personal": "Personal",
          "today.title": "Today",
          "org.title": "Team",
          "biz.suspended": "This business is suspended. Please contact support.",
          "biz.page.today": "Sommelin — Today",
          "biz.loading": "Loading…",
          "biz.retry": "Try again",
          "biz.error": "Couldn’t load this page",
          "biz.soon": "Coming soon",
          "org.remove": "Remove",
          "biz.cancel": "Cancel",
          "org.back": "Go to Me",
          "org.none": "Restaurants, wine shops and importers need to register for business use first.",
          "org.create": "No business yet",
          "org.name": "Business name",
          "org.kind": "Business type",
          "org.restaurant": "Restaurant",
          "org.shop": "Wine shop",
          "org.importer": "Importer",
          "org.register": "Register",
          "org.switch": "Switch",
          "org.verified": "Verified",
          "org.my": "Your role",
          "biz.owner": "Owner",
          "org.me": "You",
          "org.role": "Change role",
          "biz.staff": "Staff",
          "org.solo": "Invite staff to share your wine list.",
          "org.inviteStaff": "Invite staff",
          "org.staffLink": "Staff invitation link",
          "org.copy": "Copy link",
          "org.share": "Share",
          "org.valid": "This link expires in 7 days. Only one person can use it, once.",
          "org.more": "More settings",
          "org.inviteManager": "Invite a manager",
          "org.invites": "Pending invitations",
          "org.cancel": "Cancel",
          "org.rename": "Rename business",
          "org.renameSave": "Save name",
          "org.leave": "Leave this business",
          "biz.page.org": "Sommelin — Business and team",
          "org.signIn": "Log in",
          "org.login": "Please log in first.",
          "org.gone": "This link no longer works.",
          "org.goneNext": "Ask the person who invited you for a new one.",
          "org.go": "Go to Today",
          "org.done": "You’ve joined the team.",
          "org.invitation": "Team invitation",
          "org.before": "Join ",
          "org.after": " as ",
          "org.question": "?",
          "org.join": "Join",
          "biz.brand": "Sommelin",
          "biz.page.join": "Sommelin — Invitation",
          "org.draft": "Not verified yet",
          "org.stopped": "Suspended",
          "org.producer": "Producer",
          "org.removeAsk": "Remove {name} from the team?",
          "org.changeAsk": "Change {name}’s role to {role}?",
          "org.change": "Change",
          "org.cancelAsk": "Cancel this invitation?",
          "org.leaveAsk": "Leave {name}?",
          "org.leaveYes": "Leave",
          "org.managerLink": "Manager invitation link",
          "org.copied": "Link copied.",
          "org.manual": "Touch and hold the link to copy it.",
          "org.required": "Enter a name.",
          "today.remaining": "Left",
          "today.and": "+",
          "today.uncounted": "Not counted yet",
          "today.off": "Stock doesn’t match. Please recount.",
          "today.recorded": "Recorded: {wine} — {kind} × {n}",
          "today.undone": "Record undone.",
          "today.saved": "Saved.",
          "today.actions": "More actions for {wine}",
          "today.btl": " btl",
          "today.gls": " gl",
          "biz.entry": "Work (restaurants, wine shops & importers)",
          "biz.busy": "Please wait a moment and try again.",
          "biz.failed": "Something went wrong. Please try again.",
          "biz.forbidden": "You can’t do this.",
          "today.kind.sold_bottle": "Bottle",
          "today.kind.sold_glass": "Glass",
          "today.kind.in": "Delivery",
          "today.kind.waste": "Waste or personal use",
          "today.kind.adjust": "Recount",
          "today.same": "That matches the recorded count. Nothing to change.",
          "today.noGlass": "This wine isn’t sold by the glass.",
          "today.locked": "This record can’t be undone.",
          "today.old": "Records can be undone for 24 hours. Use Recount to correct the stock.",
          "today.gone": "This wine is no longer on the list. Reloading.",
          "today.started": "Started {n} wines from your current stock counts.",
          "today.startNone": "Your wine list has no stock counts. Use “…” then Recount on each wine to enter them.",
          "today.reportNone": "No sales in the last 7 days.",
          "today.startMore": "Start from wine list stock",
          "today.startMoreHint": "Copies the stock count from your wine list for wines not counted yet. Wines with records stay as they are.",
          "today.startLeft": "{n} wines have a stock count on your list but haven’t been started yet",
          "today.countBtn": "Enter count",
          "today.soldToday": "Today: {parts}",
          "today.soldSep": ", ",
          "today.photo": "Photo",
          "today.photoNone": "No photo yet.",
          "today.photoStaff": "Only a manager can replace the photo.",
          "today.photoAdd": "Add a photo",
          "today.photoChange": "Replace photo",
          "today.photoRemove": "Remove photo",
          "today.photoRemoveSure": "Tap again to remove",
          "today.photoSaved": "Photo added.",
          "today.photoRemoved": "Photo removed.",
          "today.photoBad": "Couldn’t read this photo. Please try another one.",
          "today.photoAria": "Photo of {wine}",
          "today.photoAddAria": "Add a photo of {wine}",
          "today.glassSold": "Sold by the glass",
          "today.glassQty": "Glasses sold",
          "today.byGlass": "Also sold by the glass",
          "today.notReady": "This feature isn’t ready yet.",
          "today.pm.open": "Record from photos",
          "today.pm.title": "Record from photos",
          "today.pm.how": "Take photos of the bottles you sold and we’ll match them to your list. You can check and correct before recording.",
          "today.pm.shoot": "Take photo",
          "today.pm.pick": "Choose photos",
          "today.pm.kind": "Sold as",
          "today.pm.qty": "Quantity",
          "today.pm.drop": "Remove",
          "today.pm.keep": "Also use this as the wine’s photo",
          "today.pm.ai": "Photos are sent to an AI service to match the wine. They aren’t stored, except the ones you choose to use as the wine’s photo.",
          "today.pm.none": "— No match —",
          "today.pm.check": "Check",
          "today.pm.reading": "Reading photos… ({i} / {n})",
          "today.pm.noLabel": "Couldn’t read a label. Please choose the wine yourself.",
          "today.pm.aiDown": "Couldn’t read this photo. Please choose the wine yourself.",
          "today.pm.tooMany": "You’ve reached today’s photo limit. Please choose the wine yourself.",
          "today.pm.save": "Record {n}",
          "today.pm.saveNone": "Choose a wine to record",
          "today.pm.saving": "Recording… ({i} / {n})",
          "today.pm.saved": "Recorded {n}.",
          "today.pm.partly": "Recorded {n}. {m} couldn’t be recorded.",
          "today.pm.failedOne": "Couldn’t record this one.",
          "org.until": "Until {date}",
          "org.renameAsk": "Renaming a verified business resets its verification. Rename it?",
          "org.renamed": "Name changed.",
          "org.lastOwner": "You’re the only owner, so you can’t leave.",
        "org.listOwner": "The owner of the shop’s wine list can’t be removed or leave.",
          "org.roleRequired": "Only registered restaurants, wine shops and importers can create a business. Check the business type.",
          "org.badName": "Enter a name of 1–80 characters.",
          "org.nameReserved": "This name can’t be used. Please enter a different one.",
          "org.tooMany": "You’ve reached the limit for businesses.",
          "org.tooManyInvites": "You can have up to 10 open invitations. Cancel one you no longer need.",
          "org.loginNext": "After logging in, open the invitation link again.",
          "org.invite.restaurant": "Team invitation",
          "org.invite.retailer": "Team invitation",
          "org.invite.importer": "Team invitation",
          "org.shareTitle": "Invitation to {name}",
          "org.noName": "No name"
      }
  };

  const $ = (s, root) => (root || document).querySelector(s);
  const all = (s, root) => Array.from((root || document).querySelectorAll(s));
  const page = document.body.dataset.page;
  const ROLES = ['staff', 'manager', 'owner'];
  const KIND_KEY = { restaurant: 'org.restaurant', retailer: 'org.shop', importer: 'org.importer', producer: 'org.producer' };
  const ORG_STORE = 'somm_biz_org';   // 前に開いていた事業者の番号（どれを開くかを覚えるだけ。見られるかどうかは、サーバーが決める）

  let lang = 'ja';
  try { lang = (localStorage.getItem('somm_lang') || ((navigator.language || '').indexOf('ja') === 0 ? 'ja' : 'en')) === 'en' ? 'en' : 'ja'; } catch (e) {}
  document.documentElement.lang = lang;
  function t(key, vars) {
    const s = DICT[lang][key];
    if (s == null) return key;
    return s.replace(/\{(\w+)\}/g, (m, n) => (vars && vars[n] != null ? vars[n] : m));
  }
  function set(sel, value, root) { const el = $(sel, root); if (el) el.textContent = value == null ? '' : String(value); }
  function words(root) {
    all('[data-i18n]', root).forEach((el) => { el.textContent = t(el.dataset.i18n); });
    all('[data-i18n-aria]', root).forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    all('template', root).forEach((el) => words(el.content));
  }
  words(document);
  const main = $('.bd-main');

  // ── 役で出し分ける（見た目だけ。見えてはいけない物は、サーバーが初めから返さない）──
  let role = 'staff', roleDone = false;
  function drop(root) {
    all('[data-min]', root).forEach((el) => { if (ROLES.indexOf(el.dataset.min) > ROLES.indexOf(role)) el.remove(); });
    all('template', root).forEach((el) => drop(el.content));
  }
  function applyRole(r) {
    if (roleDone) return;
    roleDone = true;
    role = ROLES.indexOf(r) >= 0 ? r : 'staff';
    document.body.dataset.role = role;
    drop(document);
  }
  const boss = () => ROLES.indexOf(role) >= ROLES.indexOf('manager');

  // ── 姿（読んでいます・読めません・まだ用意中・ログイン … の、どれか1つ）──
  function show(which, suspended) {
    all('.bd-body > [data-state]').forEach((el) => {
      el.hidden = el.dataset.state === 'suspended' ? !suspended : el.dataset.state !== which;
    });
  }
  function head(name, r) {
    if (!$('#bizName')) return;
    set('#bizName', name || t('biz.nav'));
    const chip = $('#bizRole');
    if (chip) { chip.hidden = !r; chip.textContent = r ? t('biz.' + r) : ''; }
  }

  // ── 受け口を呼ぶ。だれの呼び出しかは、ログインの証明だけで伝える（番号・役は、送らない）──
  async function call(method, path, body, anonOk, waitMs) {
    let token = null;
    try {
      token = window.getAccountAccessToken ? await window.getAccountAccessToken() : null;
      if (!token && anonOk && window.getAnonAccessToken) token = await window.getAnonAccessToken();
    } catch (e) { token = null; }
    if (!token) return { status: 401, body: { error: 'login_required' } };
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctl) ctl.abort(); }, waitMs || 15000);
    try {
      const opts = { method: method, cache: 'no-store', headers: { Authorization: 'Bearer ' + token } };
      if (ctl) opts.signal = ctl.signal;
      if (body !== undefined) { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body); }
      const r = await fetch(API + path, opts);
      let j = null;
      try { j = await r.json(); } catch (e) { j = null; }
      return { status: r.status, body: j && typeof j === 'object' ? j : {} };
    } catch (e) {
      return { status: 0, body: {} };
    } finally { clearTimeout(timer); }
  }
  const needLogin = (r) => r.status === 401 || (r.status === 403 && (r.body.error === 'account_required' || r.body.error === 'login_required'));
  const stoppedOrg = (r) => r.status === 403 && r.body.error === 'org_suspended';
  // 断られたときの、ふつうの言葉
  function sorry(r) {
    if (r.status === 429) return t('biz.busy');
    if (stoppedOrg(r)) return t('biz.suspended');
    if (r.status === 403) return t('biz.forbidden');
    return t('biz.failed');
  }

  // ── どの事業者を開くか ──
  function remembered() { try { return localStorage.getItem(ORG_STORE); } catch (e) { return null; } }
  function remember(id) { try { if (id) localStorage.setItem(ORG_STORE, id); else localStorage.removeItem(ORG_STORE); } catch (e) {} }
  function pickOrg(orgs) {
    const want = remembered();
    return orgs.find((o) => o.id === want) || orgs[0];
  }

  // ── 小窓（下から出る紙）──
  function openSheet(sheet, trigger, focus) {
    sheet.hidden = false;
    document.body.classList.add('bd-lock');
    focus.focus({ preventScroll: true });
    main.setAttribute('aria-hidden', 'true');
    main.setAttribute('inert', '');
    $('.bd-sheet-body', sheet).scrollTop = 0;
    function close() {
      sheet.hidden = true;
      main.removeAttribute('aria-hidden');
      main.removeAttribute('inert');
      document.body.classList.remove('bd-lock');
      document.removeEventListener('keydown', keys);
      if (trigger && trigger.isConnected) trigger.focus({ preventScroll: true });
    }
    function keys(e) {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const items = all('button, input, [tabindex="0"]', sheet).filter((el) => el.getClientRects().length);
      const first = items[0], last = items[items.length - 1];
      if (document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    }
    document.addEventListener('keydown', keys);
    sheet.onclick = (e) => { if (e.target === sheet) close(); };
    return close;
  }
  const clone = (sel) => $(sel).content.firstElementChild.cloneNode(true);
  function newKey() {
    try {
      const a = new Uint8Array(16);
      crypto.getRandomValues(a);
      return Array.from(a, (b) => ('0' + b.toString(16)).slice(-2)).join('');
    } catch (e) { return 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12); }
  }

  // 写真を、送れる大きさの JPEG にする（長い辺 1280px まで。向きは、写真のとおり）。読めない写真は null
  async function shrink(file) {
    let src = null, url = null;
    try {
      if (window.createImageBitmap) {
        try { src = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { src = null; }
      }
      if (!src) {
        url = URL.createObjectURL(file);
        src = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = url; });
      }
      const w = src.width || src.naturalWidth, h = src.height || src.naturalHeight;
      if (!w || !h) return null;
      const k = Math.min(1, 1280 / Math.max(w, h));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * k));
      c.height = Math.max(1, Math.round(h * k));
      const g = c.getContext('2d');
      g.fillStyle = '#fff';
      g.fillRect(0, 0, c.width, c.height);
      g.drawImage(src, 0, 0, c.width, c.height);
      for (const q of [0.82, 0.7, 0.55]) {
        const out = c.toDataURL('image/jpeg', q);
        if (out.indexOf('data:image/jpeg;base64,') === 0 && out.length < 1150000) return out;
      }
      return null;
    } catch (e) { return null; } finally {
      if (url) URL.revokeObjectURL(url);
      if (src && src.close) src.close();
    }
  }

  // ════ お店の「今日」 ════
  function today() {
    const tz = -new Date().getTimezoneOffset();   // 端末の「今日」の区切り（日本は 540）
    const toast = $('#todayToast');
    const sheet = $('#wineSheet');
    const TONE = { white: 'white', sparkling: 'white', rose: 'rose', orange: 'rose' };
    const SOLD = { sold_bottle: 'bottle', sold_glass: 'glass' };
    let org = null, base = '', wines = [], moves = [], totals = { bottle: 0, glass: 0 }, stopped = false;
    let loadedAt = 0, busy = false, refreshTimer = null, toastTimer = null;
    let can = { glassSetting: false, photo: false, photoMatch: false };   // いま使える物（サーバーが返す）
    const skipKey = () => 'somm_biz_start_skip:' + (org ? org.id : '');
    // 写真の住所は、読み直すたびに変わる（期限つき）。同じ写真は、前の住所のまま使う（絵が、ちらつかないように）
    const photoSeen = new Map();
    function photoOf(w) {
      if (!w || !w.photo) { if (w) photoSeen.delete(w.id); return null; }
      const key = String(w.photo).split('?')[0];
      const had = photoSeen.get(w.id);
      if (had && had.key === key && Date.now() - had.at < 45 * 60000) return had.url;
      photoSeen.set(w.id, { key: key, url: w.photo, at: Date.now() });
      return w.photo;
    }
    const showsGlass = (w) => (w.glass === undefined ? w.priceGlass != null : !!w.glass);

    const unit = (kind) => t(kind === 'sold_glass' ? 'today.gls' : 'today.btl');
    function remaining(w) {
      const f = document.createDocumentFragment();
      function count(n, u) {
        const wrap = document.createElement('span');
        const number = document.createElement('b');
        number.textContent = n;
        wrap.append(number, u);
        f.append(wrap);
      }
      const label = document.createElement('small');
      label.textContent = t('today.remaining');
      f.append(label);
      count(w.bottles, t('today.btl'));
      if (showsGlass(w) || w.openGlasses > 0) { f.append(t('today.and')); count(w.openGlasses, t('today.gls')); }
      return f;
    }
    function fill(li, w) {
      li.dataset.id = w.id;
      li.dataset.wine = TONE[w.color] || 'red';
      set('.w-latin', w.name, li);
      set('.w-kana', w.producer || '', li);
      $('.w-kana', li).hidden = !w.producer;
      set('.w-meta', w.vintage || '', li);
      $('.w-meta', li).hidden = !w.vintage;
      const left = $('.w-left', li);
      const status = !w.counted ? 'uncounted' : w.recount ? 'off' : 'ok';
      left.dataset.left = status;
      left.textContent = '';
      if (status === 'ok') left.append(remaining(w));
      else if (status === 'uncounted' && lang === 'ja') {
        const s = t('today.uncounted'), rest = document.createElement('span');
        rest.textContent = s.slice(2);
        left.append(s.slice(0, 2), rest);
      } else left.textContent = t('today.' + status);
      // 数が無い・合っていないワインは、店長なら、ここから数を入れられる
      if (status !== 'ok' && boss() && !stopped) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'bd-btn bd-small w-count';
        b.dataset.act = 'count';
        b.textContent = t('today.countBtn');
        left.append(b);
      }
      li.classList.toggle('wide-label', Array.from(String(w.name || '')).length > 32 || status === 'off');
      li.classList.toggle('low', !!w.low);
      // 写真（お店が撮った物）。無いときは、前からの絵
      const art = $('.wine-art', li);
      if (art) {
        const url = photoOf(w);
        let img = $('img', art);
        if (url) {
          if (!img) {
            img = document.createElement('img');
            img.alt = '';
            img.decoding = 'async';
            img.onerror = () => { art.classList.remove('has-photo'); img.remove(); };
            art.append(img);
          }
          if (img.getAttribute('src') !== url) img.src = url;
        } else if (img) img.remove();
        art.classList.toggle('has-photo', !!url);
        const canAdd = can.photo && !stopped && !url;
        if (url) art.dataset.can = 'view'; else if (canAdd) art.dataset.can = 'add'; else delete art.dataset.can;
        art.disabled = !url && !canAdd;
        if (art.disabled) { art.setAttribute('aria-hidden', 'true'); art.removeAttribute('aria-label'); }
        else { art.removeAttribute('aria-hidden'); art.setAttribute('aria-label', t(url ? 'today.photoAria' : 'today.photoAddAria', { wine: w.name })); }
      }
      // 今日、このワインが、いくつ売れたか
      const soldEl = $('.w-sold', li);
      if (soldEl) {
        const sb = w.soldToday ? Number(w.soldToday.bottle) || 0 : 0, sg = w.soldToday ? Number(w.soldToday.glass) || 0 : 0;
        const parts = [];
        if (sb) parts.push(sb + t('today.btl'));
        if (sg) parts.push(sg + t('today.gls'));
        soldEl.hidden = !parts.length;
        soldEl.textContent = parts.length ? t('today.soldToday', { parts: parts.join(t('today.soldSep')) }) : '';
      }
      const glass = $('[data-act=glass]', li);
      if (glass) glass.hidden = !showsGlass(w);
      const more = $('[data-act=more]', li);
      if (more) more.setAttribute('aria-label', t('today.actions', { wine: w.name }));
      if (stopped) all('.sales', li).forEach((el) => el.remove());
    }
    function drawWines() {
      const list = $('#todayWines');
      list.textContent = '';
      wines.forEach((w) => { const li = clone('#wineTpl'); fill(li, w); list.append(li); });
      drawLow();
    }
    function drawLow() {
      const low = $('#todayLowList');
      low.textContent = '';
      wines.filter((w) => w.low).forEach((w) => {
        const row = clone('#lowTpl');
        set('.w-latin', w.name, row);
        const left = $('.w-left', row);
        if (w.counted && !w.recount) left.append(remaining(w));
        low.append(row);
      });
      $('#todayLow').hidden = !low.children.length;
    }
    function drawTotals() { set('#todayBottles', totals.bottle); set('#todayGlasses', totals.glass); }
    const hhmm = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };
    function qtyText(m) {
      const q = Math.round(Number(m.qty) * 10) / 10;
      if (m.kind === 'adjust') return (q > 0 ? '+' : q < 0 ? '−' : '') + Math.abs(q) + unit(m.kind);
      return q + unit(m.kind);
    }
    function drawMoves() {
      const list = $('#todayMoves');
      list.textContent = '';
      moves.forEach((m) => {
        const row = clone('#moveTpl');
        row.dataset.id = m.id;
        row.dataset.kind = m.kind;
        set('.m-time', hhmm(m.at), row);
        set('.m-name', m.name || '—', row);
        set('.m-kind', t('today.kind.' + m.kind), row);
        set('.m-qty', qtyText(m), row);
        const by = $('.m-by', row);
        if (by) by.textContent = m.by ? (m.by.name || (m.by.handle ? '@' + m.by.handle : '')) : '';
        const undo = $('[data-act=undo]', row);
        if (undo && (!m.canUndo || stopped)) undo.remove();
        list.append(row);
      });
      list.hidden = !moves.length;
      $('#noMoves').hidden = !!moves.length;
    }
    function drawReport(d) {
      const box = $('#todayReport');
      if (!box) return;
      const rows = $('#reportRows');
      rows.textContent = '';
      const top = Array.isArray(d && d.top) ? d.top : [];
      top.forEach((g) => {
        const tr = clone('#reportTpl');
        set('.r-name', g.name || '—', tr);
        set('.r-bottles', Number(g.bottles) || 0, tr);
        set('.r-glasses', Number(g.glasses) || 0, tr);
        rows.append(tr);
      });
      ['.r-bottles', '.r-glasses'].forEach((sel) => {
        const cells = all(sel, rows);
        const max = Math.max(1, ...cells.map((c) => +c.textContent));
        cells.forEach((c) => c.style.setProperty('--fill', (100 * +c.textContent / max) + '%'));
      });
      $('table', box).hidden = !top.length;
      set('.bd-note', t(top.length ? 'today.note' : 'today.reportNone'), box);
      box.hidden = false;
    }
    async function loadReport() {
      if (!$('#todayReport')) return;
      const r = await call('GET', base + '/report?days=7&tz=' + tz);
      if (r.status === 200) drawReport(r.body);
    }

    // 画面の下の帯（押した結果）。売れたボタンを隠さないように、場所を空ける
    function dismiss() {
      clearTimeout(toastTimer);
      if (toast.hidden) return;
      const y = main.scrollTop;
      toast.hidden = true;
      document.body.classList.remove('with-toast');
      window.scrollTo(0, y);
    }
    function notify(text, onUndo) {
      clearTimeout(toastTimer);
      const undo = $('#todayUndo');
      undo.hidden = !onUndo;
      undo.onclick = onUndo || null;
      set('#todayToastText', text);
      if (toast.hidden) {
        const y = window.scrollY;
        toast.hidden = false;
        document.body.classList.add('with-toast');
        main.scrollTop = y;
      }
      toastTimer = setTimeout(() => { if (!toast.contains(document.activeElement)) dismiss(); }, onUndo ? 7500 : 4000);
    }

    function putWine(view) {
      if (!view || !view.id) return;
      const i = wines.findIndex((w) => w.id === view.id);
      if (i < 0) return;
      wines[i] = view;
      const li = all('#todayWines > li').find((el) => el.dataset.id === view.id);
      if (li) fill(li, view);
      drawLow();
    }
    // 押したあとは、返ってきた物ですぐ描き直し、少しあとで、まるごと読み直す（ほかの人が押した分も入る）
    function refreshSoon() {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => { load(true); }, 5000);
    }
    function failed(r) {
      if (needLogin(r)) { show('login'); return; }
      if (stoppedOrg(r)) { notify(t('biz.suspended')); load(true); return; }
      const e = r.body.error;
      if (r.status === 409 && e === 'no_glass') notify(t('today.noGlass'));
      else if (r.status === 409 && e === 'same') notify(t('today.same'));
      else if (r.status === 409 && e === 'locked') { notify(t('today.locked')); refreshSoon(); }
      else if (r.status === 409 && e === 'old') notify(t('today.old'));
      else if (r.status === 404) { notify(t('today.gone')); load(true); }
      else notify(sorry(r));
    }
    async function record(w, kind, extra) {
      if (busy || stopped) return false;
      busy = true;
      try {
        const body = Object.assign({ wineId: w.id, kind: kind, clientKey: newKey() }, extra || { qty: 1 });
        const r = await call('POST', base + '/moves?tz=' + tz, body);
        if (r.status !== 200 || !r.body.move) { failed(r); return false; }
        const mv = r.body.move;
        putWine(r.body.wine);
        const sold = SOLD[kind];
        if (sold) { totals[sold] += Number(mv.qty) || 0; drawTotals(); }
        const row = { id: mv.id, at: mv.at, kind: kind, wineId: w.id, name: w.name, qty: mv.qty, mine: true, canUndo: kind !== 'adjust', by: null };
        moves.unshift(row);
        drawMoves();
        if (sold) notify(t('today.recorded', { wine: w.name, kind: t('today.kind.' + kind).toLowerCase(), n: Number(mv.qty) || 1, unit: lang === 'en' ? '' : unit(kind) }), () => undo(row));
        else notify(t('today.saved'));
        refreshSoon();
        return true;
      } finally { busy = false; }
    }
    async function undo(row) {
      if (busy || stopped || !row) return;
      busy = true;
      try {
        const r = await call('POST', base + '/moves/' + encodeURIComponent(row.id) + '/undo?tz=' + tz);
        if (r.status !== 200) { failed(r); return; }
        putWine(r.body.wine);
        moves = moves.filter((m) => m.id !== row.id);
        const sold = SOLD[row.kind];
        if (sold) { totals[sold] = Math.max(0, totals[sold] - (Number(row.qty) || 0)); drawTotals(); }
        drawMoves();
        notify(t('today.undone'));
        refreshSoon();
      } finally { busy = false; }
    }
    const intOf = (el) => { const n = Number(el.value); return el.value !== '' && Number.isInteger(n) ? n : null; };
    // ── ワインの写真（お店が撮った物）──
    function photoFailed(r) {
      const e = r.body.error;
      if (r.status === 413 || (r.status === 400 && e === 'bad_photo')) notify(t('today.photoBad'));
      else if (r.status === 403 && e === 'photo_locked') { notify(t('today.photoStaff')); load(true); }
      else if (r.status === 503) notify(t('today.notReady'));
      else failed(r);
    }
    async function savePhoto(w, file) {
      if (busy || stopped) return false;
      busy = true;
      try {
        const image = await shrink(file);
        if (!image) { notify(t('today.photoBad')); return false; }
        const r = await call('PUT', base + '/wines/' + encodeURIComponent(w.id) + '/photo?tz=' + tz, { image: image }, false, 30000);
        if (r.status !== 200 || !r.body.wine) { photoFailed(r); return false; }
        putWine(r.body.wine);
        notify(t('today.photoSaved'));
        return true;
      } finally { busy = false; }
    }
    async function removePhoto(w) {
      if (busy || stopped) return;
      busy = true;
      try {
        const r = await call('DELETE', base + '/wines/' + encodeURIComponent(w.id) + '/photo?tz=' + tz);
        if (r.status !== 200 || !r.body.wine) { photoFailed(r); return; }
        putWine(r.body.wine);
        notify(t('today.photoRemoved'));
      } finally { busy = false; }
    }
    let photoFor = null;
    function pickPhoto(w) {
      const f = $('#photoFile');
      if (!f || stopped) return;
      photoFor = w;
      f.value = '';
      f.click();
    }
    if ($('#photoFile')) $('#photoFile').onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      const w = photoFor;
      photoFor = null;
      if (file && w) savePhoto(w, file);
    };
    function edit(w, trigger, focusOn) {
      dismiss();
      set('#sheetWineName', w.name);
      const url = photoOf(w);
      const pBox = $('#sheetPhoto'), pImg = $('#sheetPhotoImg'), pick = $('#photoPick'), pRemove = $('#photoRemove');
      pBox.hidden = !(can.photo || url);
      pImg.hidden = !url;
      if (url) pImg.src = url; else pImg.removeAttribute('src');
      set('#sheetPhotoNote', !url ? t('today.photoNone') : (!boss() && can.photo ? t('today.photoStaff') : ''));
      $('#sheetPhotoNote').hidden = !$('#sheetPhotoNote').textContent;
      pick.textContent = t(url ? 'today.photoChange' : 'today.photoAdd');
      pick.hidden = !can.photo || stopped || (!!url && !boss());
      if (pRemove) { pRemove.hidden = !url || !can.photo || stopped; pRemove.textContent = t('today.photoRemove'); delete pRemove.dataset.sure; }
      $('#glassQty').value = 1;
      $('#inQty').value = 1;
      $('#wasteQty').value = 1;
      if ($('#sheetCount')) $('#countQty').value = '';
      if ($('#sheetSettings')) {
        $('#setGlasses').value = w.glassesPerBottle || 6;
        $('#setReorder').value = w.reorderPoint == null ? '' : w.reorderPoint;
        $('#setStaple').checked = !!w.staple;
        $('#setCost').value = w.cost == null ? '' : w.cost;
        $('#setByGlassBox').hidden = !can.glassSetting;
        $('#setByGlass').checked = !!w.byGlass;
      }
      const close = openSheet(sheet, trigger, $('#sheetWineName'));
      $('#sheetClose').onclick = close;
      const jump = focusOn === 'count' ? $('#countQty') : null;
      if (jump) { jump.scrollIntoView({ block: 'center' }); jump.focus({ preventScroll: true }); }
      pick.onclick = () => { pickPhoto(w); close(); };
      if (pRemove) pRemove.onclick = () => {
        // 1回目は、聞くだけ。もう一度押すと、外す
        if (!pRemove.dataset.sure) { pRemove.dataset.sure = '1'; pRemove.textContent = t('today.photoRemoveSure'); return; }
        close();
        removePhoto(w);
      };
      sheet.onsubmit = async (e) => {
        e.preventDefault();
        const id = e.target.id;
        if (id === 'sheetGlass') { const q = intOf($('#glassQty')); close(); if (q !== null) await record(w, 'sold_glass', { qty: q }); }
        else if (id === 'sheetIn') { const q = intOf($('#inQty')); close(); if (q !== null) await record(w, 'in', { qty: q }); }
        else if (id === 'sheetWaste') { const q = intOf($('#wasteQty')); close(); if (q !== null) await record(w, 'waste', { qty: q }); }
        else if (id === 'sheetCount') { const q = intOf($('#countQty')); close(); if (q !== null) await record(w, 'adjust', { count: q }); }
        else if (id === 'sheetSettings') {
          const body = { reorderPoint: intOf($('#setReorder')), glassesPerBottle: intOf($('#setGlasses')), costJpy: intOf($('#setCost')), staple: $('#setStaple').checked };
          if (can.glassSetting) body.byGlass = $('#setByGlass').checked;
          close();
          if (busy || body.glassesPerBottle === null) return;
          busy = true;
          try {
            const r = await call('PUT', base + '/wines/' + encodeURIComponent(w.id) + '/settings?tz=' + tz, body);
            if (r.status !== 200 || !r.body.wine) { failed(r); return; }
            putWine(r.body.wine);
            notify(t('today.saved'));
          } finally { busy = false; }
        }
      };
    }

    // ── 写真で記録：売れたボトルの写真から、リストの中のワインを当てる。記録するのは、人が見て直したあと ──
    const pm = { items: [], queue: [], reading: false, saving: false, total: 0, at: 0, note: '' };
    const pmSheet = $('#photoSheet');
    let pmClose = () => {};
    function pmSay(text) { const el = $('#pmStatus'); el.textContent = text || ''; el.hidden = !text; }
    function pmCount() {
      const n = pm.items.filter((it) => !it.done && it.sel.value).length;
      const button = $('#pmSave');
      button.disabled = pm.reading || pm.saving || !n;
      button.textContent = n ? t('today.pm.save', { n: n }) : t('today.pm.saveNone');
    }
    function pmKeep(it) {
      const w = wines.find((x) => x.id === it.sel.value);
      const ok = !!w && can.photo && it.single && (!w.photo || boss());
      it.keepBox.hidden = !ok;
      if (!ok) it.keep.checked = false;
      else if (!it.touched) it.keep.checked = !w.photo;
    }
    function pmAdd(image, b, single) {
      const li = clone('#pmTpl');
      const it = { li: li, image: image, sel: $('.pm-wine', li), kind: $('.pm-kind', li), qty: $('.pm-qty', li), keepBox: $('.pm-keep', li), keep: $('.pm-keep input', li), err: $('.pm-err', li), key: newKey(), single: !!single, done: false, touched: false };
      $('.pm-thumb', li).src = image;
      const read = $('.pm-read', li);
      read.textContent = b && b.read ? b.read : '';
      read.dataset.check = t('today.pm.check');
      const hit = b && wines.some((w) => w.id === b.wineId) ? b.wineId : '';
      li.classList.toggle('unsure', !!hit && !b.sure);
      const none = document.createElement('option');
      none.value = '';
      none.textContent = t('today.pm.none');
      it.sel.append(none);
      wines.forEach((w) => {
        const o = document.createElement('option');
        o.value = w.id;
        o.textContent = [w.name, w.producer, w.vintage].filter(Boolean).join(' / ');
        it.sel.append(o);
      });
      it.sel.value = hit;
      it.sel.onchange = () => { li.classList.remove('unsure'); pmKeep(it); pmCount(); };
      it.keep.onchange = () => { it.touched = true; };
      $('.pm-drop', li).onclick = () => { pm.items = pm.items.filter((x) => x !== it); li.remove(); pmCount(); };
      pmKeep(it);
      pm.items.push(it);
      $('#pmList').append(li);
    }
    async function pmPump() {
      if (pm.reading) return;
      pm.reading = true;
      pmCount();
      while (pm.queue.length && !pmSheet.hidden) {
        const file = pm.queue.shift();
        pm.at += 1;
        pmSay(t('today.pm.reading', { i: pm.at, n: pm.total }));
        const image = await shrink(file);
        if (!image) { pm.note = t('today.photoBad'); continue; }
        const r = await call('POST', base + '/photo-match', { image: image }, false, 50000);
        if (pmSheet.hidden) break;
        if (needLogin(r)) { pmClose(); show('login'); break; }
        if (r.status === 200 && Array.isArray(r.body.bottles)) {
          const bs = r.body.bottles;
          if (!bs.length) { pmAdd(image, null, true); pm.note = t('today.pm.noLabel'); }
          else { bs.forEach((b) => pmAdd(image, b, bs.length === 1)); pm.note = ''; }
        } else if (r.status === 413 || (r.status === 400 && r.body.error === 'bad_photo')) pm.note = t('today.photoBad');
        else {
          pmAdd(image, null, true);
          pm.note = r.status === 429 ? t(r.body.error === 'too_many_photos' ? 'today.pm.tooMany' : 'biz.busy') : stoppedOrg(r) ? t('biz.suspended') : t('today.pm.aiDown');
        }
        pmCount();
      }
      pm.queue.length = 0;
      pm.reading = false;
      pm.total = 0;
      pm.at = 0;
      pmSay(pm.note);
      pmCount();
    }
    function pmTake(files) {
      const list = Array.from(files || []).slice(0, 20);   // 1回に、20枚まで
      if (!list.length || pm.saving) return;
      pm.queue.push(...list);
      pm.total += list.length;
      pm.note = '';
      pmPump();
    }
    async function pmSaveAll() {
      if (pm.saving || pm.reading || stopped) return;
      const todo = pm.items.filter((it) => !it.done && it.sel.value);
      if (!todo.length) return;
      pm.saving = true;
      pmCount();
      let ok = 0, ng = 0, i = 0;
      for (const it of todo) {
        i += 1;
        pmSay(t('today.pm.saving', { i: i, n: todo.length }));
        const w = wines.find((x) => x.id === it.sel.value);
        const q = intOf(it.qty);
        let why = null;
        if (!w || q === null || q < 1 || q > 24) why = t('today.pm.failedOne');
        else {
          // 鍵は、行ごとに1つ。もう一度押しても、同じ記録が2つにならない
          const r = await call('POST', base + '/moves?tz=' + tz, { wineId: w.id, kind: it.kind.value, qty: q, clientKey: it.key });
          if (needLogin(r)) { pm.saving = false; pmClose(); show('login'); return; }
          if (r.status !== 200 || !r.body.move) why = r.status === 404 ? t('today.gone') : sorry(r);
          else if (it.keep.checked && !it.keepBox.hidden) {
            // 写真は、付かなくても、記録は成功のまま
            await call('PUT', base + '/wines/' + encodeURIComponent(w.id) + '/photo?tz=' + tz, { image: it.image }, false, 30000);
          }
        }
        if (why) { ng += 1; it.err.textContent = why; it.err.hidden = false; continue; }
        ok += 1;
        it.done = true;
        it.err.hidden = true;
        it.li.classList.add('done');
        all('select, input, button', it.li).forEach((el) => { el.disabled = true; });
      }
      pm.saving = false;
      await load(true);
      if (!ng) { pmClose(); notify(t('today.pm.saved', { n: ok })); }
      else { pmSay(t('today.pm.partly', { n: ok, m: ng })); pmCount(); }
    }
    function pmOpen(trigger) {
      if (stopped || !can.photoMatch) return;
      dismiss();
      pm.items = [];
      pm.queue.length = 0;
      pm.total = 0;
      pm.at = 0;
      pm.note = '';
      $('#pmList').textContent = '';
      pmSay('');
      pmCount();
      pmClose = openSheet(pmSheet, trigger, $('#photoSheetTitle'));
      $('#photoSheetClose').onclick = pmClose;
    }
    if (pmSheet) {
      $('#photoRecord').onclick = (e) => pmOpen(e.currentTarget);
      $('#pmShoot').onclick = () => { const f = $('#pmCamera'); f.value = ''; f.click(); };
      $('#pmPick').onclick = () => { const f = $('#pmFiles'); f.value = ''; f.click(); };
      $('#pmCamera').onchange = (e) => pmTake(e.target.files);
      $('#pmFiles').onchange = (e) => pmTake(e.target.files);
      $('#pmSave').onclick = pmSaveAll;
    }

    function draw(d) {
      org = d.org;
      base = '/api/v1/orgs/' + encodeURIComponent(org.id);
      remember(org.id);
      stopped = org.status === 'suspended';
      applyRole(d.role);
      head(org.name, d.role);
      wines = d.wines;
      moves = (Array.isArray(d.moves) ? d.moves : []).filter((m) => !m.isUndo && !m.undone);   // 取り消した行と、その取り消しは、出さない
      totals = { bottle: Number(d.totals && d.totals.bottle) || 0, glass: Number(d.totals && d.totals.glass) || 0 };
      can = Object.assign({ glassSetting: false, photo: false, photoMatch: false }, d.can && typeof d.can === 'object' ? d.can : {});
      if (!d.hasList) return show('nolist', stopped);
      if (!wines.length) return show('empty', stopped);
      drawTotals();
      drawWines();
      drawMoves();
      let skip = false;
      try { skip = sessionStorage.getItem(skipKey()) === '1'; } catch (e) {}
      const fresh = !wines.some((w) => w.counted) && !moves.length;
      // リストの在庫の数から始められるワインの数（古いサーバーは返さない＝分からないときは、前と同じに出す）
      const startable = typeof d.startable === 'number' ? d.startable : null;
      if (fresh && !stopped && !(boss() && (skip || startable === 0))) {
        const staffNote = $('#todayStartStaff');
        if (staffNote) staffNote.hidden = boss();
        return show('start', stopped);
      }
      // 記録が1つでもあると、初めの札は出ない。数えていないワインが残っている間は、ここから始められる（店長から）
      const bar = $('#todayStartBar');
      if (bar) {
        const left = startable === null ? wines.filter((w) => !w.counted).length : startable;
        bar.hidden = !left || stopped || skip;
        set('#todayStartCount', t('today.startLeft', { n: left }));
      }
      const byPhoto = $('#photoRecord');
      if (byPhoto) byPhoto.hidden = !can.photoMatch || stopped;
      show('ready', stopped);
    }
    async function load(quiet) {
      clearTimeout(refreshTimer);
      if (!quiet) { head(null, null); show('loading'); }
      let picked = quiet ? org : null;   // 静かな読み直しは、いまの事業者をそのまま（一覧は、読み直さない）
      if (!picked) {
        const mine = await call('GET', '/api/v1/orgs');
        if (needLogin(mine)) return show('login');
        if (mine.status === 503 || mine.status === 404) return quiet ? null : show('soon');
        if (mine.status !== 200 || !Array.isArray(mine.body.orgs)) return quiet ? null : show('error');
        if (!mine.body.orgs.length) { location.replace('org.html'); return null; }
        picked = pickOrg(mine.body.orgs);
      }
      const r = await call('GET', '/api/v1/orgs/' + encodeURIComponent(picked.id) + '/today?tz=' + tz);
      if (needLogin(r)) return show('login');
      if (r.status === 503) return quiet ? null : show('soon');
      if (r.status !== 200 || !r.body.org || !Array.isArray(r.body.wines)) return quiet ? null : show('error');
      loadedAt = Date.now();
      draw(r.body);
      if (!quiet) loadReport();
      return null;
    }

    $('#retry').onclick = () => load(false);
    $('#todayWines').onclick = (e) => {
      const button = e.target.closest('button');
      if (!button) return;
      const w = wines.find((x) => x.id === button.closest('li').dataset.id);
      if (!w) return;
      if (button.dataset.act === 'more') edit(w, button);
      else if (button.dataset.act === 'count') edit(w, button, 'count');
      else if (button.dataset.act === 'photo') { if (w.photo || !can.photo) edit(w, button); else pickPhoto(w); }
      else if (button.dataset.act === 'bottle') record(w, 'sold_bottle');
      else if (button.dataset.act === 'glass') record(w, 'sold_glass');
    };
    $('#todayMoves').onclick = (e) => {
      const button = e.target.closest('[data-act=undo]');
      if (!button) return;
      const row = moves.find((m) => String(m.id) === button.closest('li').dataset.id);
      if (row) undo(row);
    };
    // 数え始める（店長から）。前からのワインリストの「在庫」の数を、初めの数にする
    document.addEventListener('click', async (e) => {
      const button = e.target.closest('#todayStart, #todayStartMore');
      if (!button || busy) return;
      busy = true;
      button.disabled = true;
      try {
        const r = await call('POST', base + '/moves/start');
        if (r.status === 409 && r.body.error === 'no_list') { show('nolist', stopped); return; }
        if (r.status !== 200) { if (needLogin(r)) show('login'); else { show('ready', stopped); notify(sorry(r)); } return; }
        const n = Number(r.body.started) || 0;
        if (!n) { try { sessionStorage.setItem(skipKey(), '1'); } catch (err) {} }
        await load(true);
        notify(n ? t('today.started', { n: n }) : t('today.startNone'));
      } finally { busy = false; button.disabled = false; }
    });
    // 画面に戻ってきたとき、1分より古ければ、読み直す
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && loadedAt && Date.now() - loadedAt > 60000 && sheet.hidden && (!pmSheet || pmSheet.hidden)) load(true);
    });
    load(false);
  }

  // ════ 事業者と担当者 ════
  function org() {
    let orgs = [], cur = null, base = '', busy = false, noteTimer = null, lastLink = '';
    const STATUS_ICO = { verified: 'verify', draft: 'wait', suspended: 'sold' };
    const stopped = () => !!cur && cur.status === 'suspended';

    function note(text) {
      const el = $('#orgNote');
      if (!el) return;
      clearTimeout(noteTimer);
      el.textContent = text;
      el.hidden = false;
      el.scrollIntoView({ block: 'nearest' });
      noteTimer = setTimeout(() => { el.hidden = true; }, 7000);
    }
    function failed(r) {
      if (needLogin(r)) { show('login'); return; }
      const e = r.body.error;
      if (r.status === 409 && e === 'last_owner') note(t('org.lastOwner'));
      else if (r.status === 409 && e === 'list_owner') note(t('org.listOwner'));
      else if (r.status === 409 && e === 'too_many_invites') note(t('org.tooManyInvites'));
      else if (r.status === 400 && e === 'bad_name') note(t('org.badName'));
      else if (r.status === 400 && e === 'name_reserved') note(t('org.nameReserved'));
      else note(sorry(r));
    }
    function confirmAction(trigger, message, label, danger, run) {
      const sheet = $('#confirmSheet');
      set('#confirmText', message);
      set('#confirmYes', t(label));
      $('#confirmYes').classList.toggle('bd-danger', !!danger);
      const close = openSheet(sheet, trigger, $('#confirmText'));
      $('#confirmNo').onclick = close;
      $('#confirmYes').onclick = () => { close(); run(); };
    }
    async function act(fn) {
      if (busy) return;
      busy = true;
      try { await fn(); } finally { busy = false; }
    }

    function drawOrg() {
      head(cur.name, cur.role);
      set('#orgName', cur.name);
      set('#orgKind', t(KIND_KEY[cur.kind] || 'org.restaurant'));
      const chip = $('#orgStatus');
      chip.dataset.status = cur.status;
      chip.dataset.ico = STATUS_ICO[cur.status] || 'wait';
      chip.textContent = t(cur.status === 'suspended' ? 'org.stopped' : cur.status === 'verified' ? 'org.verified' : 'org.draft');
      set('#orgMyRole', t('biz.' + cur.role));
      if ($('#orgRenameInput')) $('#orgRenameInput').value = cur.name;
      const sw = $('#orgSwitch');
      sw.textContent = '';
      orgs.forEach((o) => { const op = document.createElement('option'); op.value = o.id; op.textContent = o.name; op.selected = o.id === cur.id; sw.append(op); });
      $('[data-state=multi]').hidden = orgs.length < 2;
    }
    function editMembers() {
      const more = $('#orgMore');
      all('.member-edit', $('#orgMembers')).forEach((box) => {
        const li = box.closest('li');
        box.hidden = stopped() || !more || !more.open || li.dataset.memberRole === 'owner' || li.dataset.me === '1';
      });
    }
    async function loadMembers() {
      const list = $('#orgMembers');
      if (!list) return;
      const r = await call('GET', base + '/members');
      if (r.status !== 200 || !Array.isArray(r.body.members)) { failed(r); return; }
      list.textContent = '';
      r.body.members.forEach((m) => {
        const li = clone('#memberTpl');
        li.dataset.memberRole = m.role;
        li.dataset.key = m.key;
        li.dataset.me = m.me ? '1' : '';
        const name = m.name || (m.handle ? '@' + m.handle : t('org.noName'));
        set('.p-name', name, li);
        set('.p-handle', m.handle ? '@' + m.handle : '', li);
        set('.lab-avatar', Array.from(name.replace(/^@/, ''))[0] || '', li);
        $('.p-me', li).hidden = !m.me;
        set('.p-role', t('biz.' + m.role), li);
        list.append(li);
      });
      $('[data-state=solo]').hidden = r.body.members.length !== 1;
      editMembers();
    }
    const dateText = (iso) => {
      const d = new Date(iso);
      if (isNaN(d)) return '';
      try { return d.toLocaleDateString(lang === 'en' ? 'en-US' : 'ja-JP', { month: lang === 'en' ? 'short' : 'numeric', day: 'numeric' }); } catch (e) { return (d.getMonth() + 1) + '/' + d.getDate(); }
    };
    async function loadInvites() {
      const list = $('#orgInvites');
      if (!list) return;
      const r = await call('GET', base + '/invites');
      const open = r.status === 200 && Array.isArray(r.body.invites) ? r.body.invites.filter((v) => v.state === 'open') : [];
      list.textContent = '';
      open.forEach((v) => {
        const li = clone('#inviteTpl');
        li.dataset.id = v.id;
        set('.i-role', t('biz.' + v.role), li);
        set('.i-until', t('org.until', { date: dateText(v.expiresAt) }), li);
        list.append(li);
      });
      list.closest('section').hidden = !open.length;
    }
    function invite(r, trigger) {
      act(async () => {
        const res = await call('POST', base + '/invites', { role: r });
        if (res.status !== 200 || !res.body.invite || !res.body.invite.token) { failed(res); return; }
        const box = $('#inviteBox');
        lastLink = SHARE + 'org_join.html#t=' + encodeURIComponent(res.body.invite.token);
        set('label', t('org.' + r + 'Link'), box);
        $('#inviteLink').value = lastLink;
        set('#copyResult', '');
        box.hidden = false;
        if (trigger) box.scrollIntoView({ block: 'nearest' });
        loadInvites();
      });
    }

    async function load() {
      head(null, null);
      show('loading');
      const r = await call('GET', '/api/v1/orgs');
      if (needLogin(r)) return show('login');
      if (r.status === 503 || r.status === 404) return show('soon');
      if (r.status !== 200 || !Array.isArray(r.body.orgs)) return show('error');
      orgs = r.body.orgs;
      if (!orgs.length) return show(r.body.canCreate ? 'create' : 'none');
      cur = pickOrg(orgs);
      base = '/api/v1/orgs/' + encodeURIComponent(cur.id);
      remember(cur.id);
      // 持ち主でない人の「自分が抜ける」は、くわしい設定の外に出す（くわしい設定は、持ち主だけ）
      if (cur.role !== 'owner' && $('#orgLeave') && !roleDone) $('.stack').append($('#orgLeave'));
      applyRole(cur.role);
      if (stopped()) all('.member-edit, #inviteStaff, #inviteBox, #inviteManager, #orgRename').forEach((el) => el.remove());   // 止められている間は、変える操作を出さない（抜けるのは、できる）
      wire();
      drawOrg();
      show('ready', stopped());
      await Promise.all([loadMembers(), stopped() ? null : loadInvites()]);
      return null;
    }

    let wired = false;
    function wire() {
      if (wired) return;
      wired = true;
      const list = $('#orgMembers'), more = $('#orgMore');
      $('#orgSwitch').onchange = (e) => { remember(e.target.value); location.reload(); };
      if ($('#orgLeave')) $('#orgLeave').onclick = (e) => confirmAction(e.currentTarget, t('org.leaveAsk', { name: cur.name }), 'org.leaveYes', true, () => act(async () => {
        const r = await call('DELETE', base + '/members/me');
        if (r.status !== 200) { failed(r); return; }
        remember(null);
        location.reload();
      }));
      if ($('#inviteStaff')) $('#inviteStaff').onclick = (e) => invite('staff', e.currentTarget);
      if ($('#inviteManager')) $('#inviteManager').onclick = (e) => invite('manager', e.currentTarget);
      if ($('#inviteCopy')) $('#inviteCopy').onclick = async () => {
        const input = $('#inviteLink');
        try {
          await navigator.clipboard.writeText(input.value);
          set('#copyResult', t('org.copied'));
        } catch (e) {
          input.focus();
          input.select();
          set('#copyResult', t('org.manual'));
        }
      };
      const share = $('#inviteShare');
      if (share) {
        if (typeof navigator.share !== 'function') share.remove();   // 送る仕組みの無い端末では、置かない（写すだけ）
        else share.onclick = () => { navigator.share({ title: t('org.shareTitle', { name: cur.name }), url: lastLink }).catch(() => {}); };
      }
      if (more) more.ontoggle = editMembers;
      if (list) list.onclick = (e) => {
        const button = e.target.closest('button');
        if (!button) return;
        const row = button.closest('li');
        const name = $('.p-name', row).textContent;
        const key = row.dataset.key;
        if (button.dataset.act === 'remove') {
          confirmAction(button, t('org.removeAsk', { name: name }), 'org.remove', true, () => act(async () => {
            const r = await call('DELETE', base + '/members/' + encodeURIComponent(key));
            if (r.status !== 200) failed(r);
            await loadMembers();
          }));
        } else if (button.dataset.act === 'role') {
          const next = row.dataset.memberRole === 'manager' ? 'staff' : 'manager';
          confirmAction(button, t('org.changeAsk', { name: name, role: t('biz.' + next) }), 'org.change', false, () => act(async () => {
            const r = await call('PUT', base + '/members/' + encodeURIComponent(key), { role: next });
            if (r.status !== 200) failed(r);
            await loadMembers();
          }));
        }
      };
      if ($('#orgInvites')) $('#orgInvites').onclick = (e) => {
        const button = e.target.closest('[data-act=cancel]');
        if (!button) return;
        const id = button.closest('li').dataset.id;
        confirmAction(button, t('org.cancelAsk'), 'org.cancel', true, () => act(async () => {
          const r = await call('DELETE', base + '/invites/' + encodeURIComponent(id));
          if (r.status !== 200) failed(r);
          if ($('#inviteBox')) $('#inviteBox').hidden = true;   // 取り消した招きのリンクを、出したままにしない
          await loadInvites();
        }));
      };
      if ($('#orgRename')) $('#orgRename').onsubmit = (e) => {
        e.preventDefault();
        const name = $('#orgRenameInput').value.trim();
        if (!name || name === cur.name) return;
        const run = () => act(async () => {
          const r = await call('PUT', base, { name: name });
          if (r.status !== 200 || !r.body.org) { failed(r); return; }
          cur.name = r.body.org.name;
          cur.status = r.body.org.status || cur.status;
          drawOrg();
          note(t('org.renamed'));
        });
        // 確認済みの事業者は、名前を変えると、確認がやり直しになる。先に、ひとこと聞く
        if (cur.status === 'verified') confirmAction(e.submitter || $('#orgRenameInput'), t('org.renameAsk'), 'org.change', false, run);
        else run();
      };
    }

    $('#retry').onclick = load;
    $('#orgCreate').onsubmit = (e) => {
      e.preventDefault();
      const out = $('#orgCreateNote');
      const say = (text) => { out.textContent = text; out.hidden = false; };
      act(async () => {
        const r = await call('POST', '/api/v1/orgs', { kind: e.target.elements.orgKind.value, name: $('#orgCreateName').value.trim() });
        if (needLogin(r)) return show('login');
        if (r.status === 200 && r.body.org) { remember(r.body.org.id); location.reload(); return null; }
        const err = r.body.error;
        if (r.status === 403 && err === 'role_required') say(t('org.roleRequired'));
        else if (r.status === 400 && err === 'bad_name') say(t('org.badName'));
        else if (r.status === 400 && err === 'name_reserved') say(t('org.nameReserved'));
        else if (r.status === 409 && err === 'too_many') say(t('org.tooMany'));
        else say(sorry(r));
        return null;
      });
    };
    load();
  }

  // ════ 招きを受ける ════
  function join() {
    let token = '';
    try { const m = /(?:^|[#&])t=([^&]+)/.exec(location.hash || ''); token = m ? decodeURIComponent(m[1]) : ''; } catch (e) { token = ''; }
    let busy = false;
    const INVITE_KEY = { restaurant: 'org.invite.restaurant', retailer: 'org.invite.retailer', importer: 'org.invite.importer' };
    function say(text) { const el = $('#joinNote'); el.textContent = text; el.hidden = false; }
    async function peek() {
      if (!token || token.length > 200) return show('gone');
      show('loading');
      const r = await call('POST', '/api/v1/orgs/invites/peek', { token: token }, true);   // のぞくだけは、ログインしていなくてもよい
      if (r.status === 503) return show('soon');
      if (r.status === 404 || r.status === 400) return show('gone');
      if (r.status !== 200 || !r.body.org) return show('error');
      set('#joinOrgName', r.body.org.name);
      set('#joinRole', t('biz.' + (ROLES.indexOf(r.body.role) >= 0 ? r.body.role : 'staff')));
      set('.occasion', t(INVITE_KEY[r.body.org.kind] || 'org.invitation'));
      return show('ready');
    }
    $('#retry').onclick = peek;
    $('#joinYes').onclick = async () => {
      if (busy) return;
      busy = true;
      try {
        const r = await call('POST', '/api/v1/orgs/invites/accept', { token: token });
        if (needLogin(r)) return show('login');
        if (r.status === 404) return show('gone');
        if (r.status === 200 && r.body.org) { remember(r.body.org.id); return show('done'); }
        say(sorry(r));
        return null;
      } finally { busy = false; }
    };
    peek();
  }

  if (page === 'today') today();
  if (page === 'org') org();
  if (page === 'join') join();
})();
