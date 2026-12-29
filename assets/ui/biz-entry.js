/**
 * assets/ui/biz-entry.js — 「自分」のページに、仕事の顔への入口を出す
 * ログインしていて、事業者がある人（か、作れる人）にだけ出す。出すかどうかは、サーバーの返事で決める。
 */
(function () {
  var API = 'https://sommelin-trade-platform-1076605563046.asia-northeast1.run.app';
  var row = document.getElementById('meBiz');
  if (!row || typeof window.getAccountAccessToken !== 'function') return;
  window.getAccountAccessToken().then(function (token) {
    if (!token) return null;
    return fetch(API + '/api/v1/orgs', { cache: 'no-store', headers: { Authorization: 'Bearer ' + token } })
      .then(function (r) { return r.ok ? r.json() : null; });
  }).then(function (d) {
    if (!d || !Array.isArray(d.orgs)) return;
    if (!d.orgs.length && !d.canCreate) return;
    row.href = d.orgs.length ? 'biz_today.html' : 'org.html';
    row.hidden = false;
  }).catch(function () {});
})();
