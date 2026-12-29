/**
 * assets/somm-bind.js — この端末の番号（somm_uid）を、いまのログインに結ぶ（2026-12-30）
 *
 * ・ログインしている人は、そのアカウントに結ぶ。ログインしていない人は、匿名のログインに結ぶ。
 * ・結ぶと、サーバーが「端末の控え」を返す。端末の中にしまい、住所（URL）には乗せない。
 *   匿名のログインが切れて作り直しになったとき・あとからログインしたときに、控えで結び直す。
 * ・匿名のログインが、まだ無い端末では、何もしない（ここでは作らない）。
 * ・失敗しても、画面は止めない。
 *
 * グローバル: sommBindDevice(force) → Promise<{ ok, ... }>
 */
(function () {
  var SB_URL = 'https://gkhdpzfmqraliwaiubwl.supabase.co';
  var SB_KEY = 'sb_publishable_p-8MZjT4azg59TAtQgChhA___PLMlDV';
  var API_BASE = 'https://sommelin-trade-platform-1076605563046.asia-northeast1.run.app';
  var STORE = 'somm_dev_bind';
  var FRESH_MS = 7 * 24 * 60 * 60 * 1000;

  function readJson(key) { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } }
  function alive(sess) { return !!(sess && sess.access_token && (!sess.expires_at || sess.expires_at * 1000 > Date.now() + 60000)); }
  function whoOf(token) {
    try {
      var p = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      return JSON.parse(atob(p)).sub || null;
    } catch (e) { return null; }
  }

  function accountToken() { var s = readJson('sommelin_session'); return alive(s) ? s.access_token : null; }

  // 匿名のログインの証明。切れていたら、延ばす。無ければ null（ここでは、新しく作らない）
  async function anonToken() {
    var s = readJson('somm_anon_session');
    if (alive(s)) return s.access_token;
    if (!s || !s.refresh_token) return null;
    try {
      var r = await fetch(SB_URL + '/auth/v1/token?grant_type=refresh_token', {
        method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY },
        body: JSON.stringify({ refresh_token: s.refresh_token }),
      });
      if (!r.ok) return null;
      s = await r.json();
      localStorage.setItem('somm_anon_session', JSON.stringify(s));
      return s.access_token || null;
    } catch (e) { return null; }
  }

  async function link(token, uid, ticket) {
    var body = { token: token, sommUid: uid };
    if (ticket) body.ticket = ticket;
    var r = await fetch(API_BASE + '/api/link-device', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    var j = null; try { j = await r.json(); } catch (e) {}
    return { status: r.status, ok: r.ok && !!(j && j.ok), ticket: (j && j.ticket) || null };
  }

  async function bind(force) {
    var uid = localStorage.getItem('somm_uid');
    if (!uid || uid === 'na') return { ok: false, skipped: 'no_uid' };
    var st = readJson(STORE);
    if (st && st.uid !== uid) st = null;
    var ticket = (st && st.ticket) || null;

    var acc = accountToken();
    var token = acc || await anonToken();
    if (!token) return { ok: false, skipped: 'no_session' };
    var who = whoOf(token);
    if (!force && st && st.who === who && st.ticket && Date.now() - st.ts < FRESH_MS) return { ok: true, cached: true };

    var res = await link(token, uid, ticket);
    // アカウントで断られた。この端末の匿名のログインが持ち主なら、控えをもらってから、もう一度
    if (!res.ok && res.status === 403 && acc && !ticket) {
      var an = await anonToken();
      if (an) {
        var first = await link(an, uid, null);
        if (first.ok && first.ticket) { ticket = first.ticket; res = await link(acc, uid, ticket); }
      }
    }
    if (res.ok) {
      localStorage.setItem(STORE, JSON.stringify({ uid: uid, who: who, ticket: res.ticket || ticket || null, ts: Date.now() }));
      return { ok: true };
    }
    return { ok: false, status: res.status };
  }

  var busy = null;
  window.sommBindDevice = function (force) {
    if (!busy) {
      busy = bind(!!force).catch(function () { return { ok: false, error: true }; });
      busy.then(function () { busy = null; });
    }
    return busy;
  };

  // 画面の読み込みが落ち着いてから1回。そのあと、匿名のログインができた頃にもう1回（済んでいれば、通信しない）
  function later(ms) { setTimeout(function () { window.sommBindDevice(false); }, ms); }
  later(2500); later(20000);
})();
