/* assets/biocal.js — ビオディナミの暦（実の日・花の日・葉の日・根の日）を、月の位置から出す計算。
   端末の中だけで動く（通信なし）。ブラウザでも node でも同じ物を使う。

   考え方：月が、どの星座の前にいるかで、日を4つに分ける（ビオディナミの暦の、よく知られた分け方）。
     実（火）：おひつじ・しし・いて ／ 根（土）：おうし・おとめ・やぎ
     花（風）：ふたご・てんびん・みずがめ ／ 葉（水）：かに・さそり・うお
   月の位置：Meeus『Astronomical Algorithms』47章の式（黄経は大きい項だけ。誤差は 0.01度ほど）。
   星座の境：国際天文学連合（IAU）の境を、黄道の上の経度にした表（2015年の値として扱う）。
   月のできごと：同じ本の、距離と黄緯の項から、近地点・遠地点・交点の時刻を自分でさがす。
   市販のビオカレンダーの写しではない。日食・月食は、まだ入れていない。
*/
(function (root) {
'use strict';
var RAD = Math.PI / 180;

// 月の黄経の項（D, M, M', F の係数と、100万分の1度の大きさ）
var TERMS = [
  [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116],
  [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758],
  [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720], [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528],
  [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
  [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036], [2, 0, 2, 0, 3994],
  [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689], [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390],
  [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236]
];
function norm(x) { x = x % 360; return x < 0 ? x + 360 : x; }

// 月の黄経（度。その日の春分点から）。ms は 1970年からのミリ秒（世界時）
var DELTA_T = 69000;   // 世界時と、天文の式の時刻（TT）の差。いまは 69秒ほど
function moonLongitude(ms) {
  var T = ((ms + DELTA_T) / 86400000 + 2440587.5 - 2451545.0) / 36525, T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  var Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000;
  var D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000;
  var M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000;
  var Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000;
  var F = 93.2720950 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000;
  var E = 1 - 0.002516 * T - 0.0000074 * T2, sum = 0, i, t, e;
  for (i = 0; i < TERMS.length; i++) {
    t = TERMS[i]; e = Math.abs(t[1]) === 1 ? E : Math.abs(t[1]) === 2 ? E * E : 1;
    sum += t[4] * e * Math.sin((t[0] * D + t[1] * M + t[2] * Mp + t[3] * F) * RAD);
  }
  sum += 3958 * Math.sin((119.75 + 131.849 * T) * RAD) + 1962 * Math.sin((Lp - F) * RAD) + 318 * Math.sin((53.09 + 479264.290 * T) * RAD);
  return norm(Lp + sum / 1000000);
}

// ── 月の距離（km）と黄緯（度） ──
// 距離の項（D, M, M', F の係数と、1000分の1 km）
var R_TERMS = [
  [0, 0, 1, 0, -20905355], [2, 0, -1, 0, -3699111], [2, 0, 0, 0, -2955968], [0, 0, 2, 0, -569925], [0, 1, 0, 0, 48888],
  [0, 0, 0, 2, -3149], [2, 0, -2, 0, 246158], [2, -1, -1, 0, -152138], [2, 0, 1, 0, -170733], [2, -1, 0, 0, -204586],
  [0, 1, -1, 0, -129620], [1, 0, 0, 0, 108743], [0, 1, 1, 0, 104755], [2, 0, 0, -2, 10321], [0, 0, 1, -2, 79661],
  [4, 0, -1, 0, -34782], [0, 0, 3, 0, -23210], [4, 0, -2, 0, -21636], [2, 1, -1, 0, 24208], [2, 1, 0, 0, 30824],
  [1, 0, -1, 0, -8379], [1, 1, 0, 0, -16675], [2, -1, 1, 0, -12831], [2, 0, 2, 0, -10445], [4, 0, 0, 0, -11650],
  [2, 0, -3, 0, 14403], [0, 1, -2, 0, -7003], [2, -1, -2, 0, 10056], [1, 0, 1, 0, 6322], [2, -2, 0, 0, -9884],
  [0, 1, 2, 0, 5751], [2, -2, -1, 0, -4950], [2, 0, 1, -2, 4130], [4, -1, -1, 0, -3958], [3, 0, -1, 0, 3258],
  [2, 1, 1, 0, 2616], [4, -1, -2, 0, -1897], [0, 2, -1, 0, -2117], [2, 2, -1, 0, 2354], [4, 0, 1, 0, -1423],
  [0, 0, 4, 0, -1117], [4, -1, 0, 0, -1571], [1, 0, -2, 0, -1739], [0, 0, 2, -2, -4421], [0, 2, 1, 0, 1165],
  [2, 0, -1, -2, 8752]
];
// 黄緯の項（D, M, M', F の係数と、100万分の1度）
var B_TERMS = [
  [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237], [2, 0, -1, 1, 55413],
  [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198], [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822],
  [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324], [2, 0, 1, 1, 4200], [2, 1, 0, -1, -3359], [2, -1, -1, 1, 2463],
  [2, -1, 0, 1, 2211], [2, -1, -1, -1, 2065], [0, 1, -1, -1, -1870], [4, 0, -1, -1, 1828], [0, 1, 0, 1, -1794],
  [0, 0, 0, 3, -1749], [0, 1, -1, 1, -1565], [1, 0, 0, 1, -1491], [0, 1, 1, 1, -1475], [0, 1, 1, -1, -1410],
  [0, 1, 0, -1, -1344], [1, 0, 0, -1, -1335], [0, 0, 3, 1, 1107], [4, 0, 0, -1, 1021], [4, 0, -1, 1, 833],
  [0, 0, 1, -3, 777], [4, 0, -2, 1, 671], [2, 0, 0, -3, 607], [2, 0, 2, -1, 596], [2, -1, 1, -1, 491],
  [2, 0, -2, 1, -451], [0, 0, 3, -1, 439], [2, 0, 2, 1, 422], [2, 0, -3, -1, 421], [2, 1, -1, 1, -366],
  [2, 1, 0, 1, -351], [4, 0, 0, 1, 331], [2, -1, 1, 1, 315], [2, -2, 0, -1, 302], [0, 0, 1, 3, -283],
  [2, 1, 1, -1, -229], [1, 1, 0, -1, 223], [1, 1, 0, 1, 223], [0, 1, -2, -1, -220], [2, 1, -1, -1, -220],
  [1, 0, 1, 1, -185], [2, -1, -2, -1, 181], [0, 1, 2, 1, -177], [4, 0, -2, -1, 176], [4, -1, -1, -1, 166],
  [1, 0, 1, -1, -164], [4, 0, 1, -1, 132], [1, 0, -1, -1, -119], [4, -1, 0, -1, 115], [2, -2, 0, 1, 107]
];
function sumTerms(terms, D, M, Mp, F, E, cosine) {
  var sum = 0, i, t, e, a;
  for (i = 0; i < terms.length; i++) {
    t = terms[i]; e = Math.abs(t[1]) === 1 ? E : Math.abs(t[1]) === 2 ? E * E : 1;
    a = (t[0] * D + t[1] * M + t[2] * Mp + t[3] * F) * RAD;
    sum += t[4] * e * (cosine ? Math.cos(a) : Math.sin(a));
  }
  return sum;
}
// 月の距離（地球の中心から。km）と、黄緯（度。北が＋）
function moonDistLat(ms) {
  var T = ((ms + DELTA_T) / 86400000 + 2440587.5 - 2451545.0) / 36525, T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  var Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000;
  var D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000;
  var M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000;
  var Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000;
  var F = 93.2720950 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000;
  var E = 1 - 0.002516 * T - 0.0000074 * T2, A1 = 119.75 + 131.849 * T, A3 = 313.45 + 481266.484 * T;
  var b = sumTerms(B_TERMS, D, M, Mp, F, E, false)
    - 2235 * Math.sin(Lp * RAD) + 382 * Math.sin(A3 * RAD) + 175 * Math.sin((A1 - F) * RAD) + 175 * Math.sin((A1 + F) * RAD)
    + 127 * Math.sin((Lp - Mp) * RAD) - 115 * Math.sin((Lp + Mp) * RAD);
  return { km: 385000.56 + sumTerms(R_TERMS, D, M, Mp, F, E, true) / 1000, lat: b / 1000000 };
}

// ── 月のできごと：近地点・遠地点（距離がいちばん小さい・大きい時）と、交点（黄緯が0になる時） ──
var EV_STEP = 2 * 3600000;
function refineExtreme(a, b, sign) {       // sign=1 で最小、-1 で最大。30秒より細かく
  var m1, m2;
  while (b - a > 30000) {
    m1 = a + (b - a) / 3; m2 = b - (b - a) / 3;
    if (sign * moonDistLat(m1).km < sign * moonDistLat(m2).km) b = m2; else a = m1;
  }
  return (a + b) / 2;
}
function refineZero(a, b) {
  var fa = moonDistLat(a).lat, m, fm;
  while (b - a > 30000) { m = (a + b) / 2; fm = moonDistLat(m).lat; if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; }
  return (a + b) / 2;
}
function minute(ms) { return Math.round(ms / 60000) * 60000; }
function moonEvents(fromMs, toMs) {
  var out = [], t = fromMs - EV_STEP, prev = moonDistLat(t - EV_STEP), cur = moonDistLat(t), next, at;
  for (; t <= toMs + EV_STEP; t += EV_STEP) {
    next = moonDistLat(t + EV_STEP);
    if (cur.km < prev.km && cur.km <= next.km) { at = refineExtreme(t - EV_STEP, t + EV_STEP, 1); out.push({ at: minute(at), type: 'perigee', km: Math.round(moonDistLat(at).km) }); }
    if (cur.km > prev.km && cur.km >= next.km) { at = refineExtreme(t - EV_STEP, t + EV_STEP, -1); out.push({ at: minute(at), type: 'apogee', km: Math.round(moonDistLat(at).km) }); }
    if ((cur.lat < 0) !== (next.lat < 0)) { at = refineZero(t, t + EV_STEP); out.push({ at: minute(at), type: cur.lat < 0 ? 'node_asc' : 'node_desc' }); }
    prev = cur; cur = next;
  }
  return out.filter(function (e) { return e.at >= fromMs && e.at < toMs; }).sort(function (a, b) { return a.at - b.at; });
}

// 星座に入る経度（2015年の値として扱う）と、日の種類
var EPOCH_YEAR = 2015, PRECESSION = 0.013969;   // 度／年（星座の境は、春分点から見ると、少しずつ先へ動く）
var SIGNS = [
  ['aries', 29.03, 'fruit'], ['taurus', 53.41, 'root'], ['gemini', 90.37, 'flower'], ['cancer', 118.20, 'leaf'],
  ['leo', 138.13, 'fruit'], ['virgo', 174.10, 'root'], ['libra', 217.75, 'flower'], ['scorpius', 241.08, 'leaf'],
  ['ophiuchus', 247.98, 'leaf'], ['sagittarius', 266.54, 'fruit'], ['capricornus', 299.66, 'root'],
  ['aquarius', 327.83, 'flower'], ['pisces', 351.52, 'leaf']
];
function signAt(ms) {
  var years = (ms / 86400000 + 2440587.5 - 2457023.5) / 365.2425;   // 2015年1月1日から何年か
  var lon = norm(moonLongitude(ms) - PRECESSION * years), i, s = SIGNS[SIGNS.length - 1];
  for (i = 0; i < SIGNS.length; i++) if (lon >= SIGNS[i][1]) s = SIGNS[i];
  return { sign: s[0], kind: s[2] };
}

// from から to までを、星座ごとの区切りにする。切りかわりの時刻は、1分より細かく合わせる
var STEP = 20 * 60000;
function edge(a, b, signA) {
  while (b - a > 30000) { var m = (a + b) / 2; if (signAt(m).sign === signA) a = m; else b = m; }
  return Math.round(b / 60000) * 60000;
}
function startOf(ms) {   // ms を含む区切りが始まった時刻
  var here = signAt(ms).sign, t = ms;
  for (var n = 0; n < 500; n++) { if (signAt(t - STEP).sign !== here) return edge(t - STEP, t, signAt(t - STEP).sign); t -= STEP; }
  return t;
}
function segments(fromMs, toMs) {
  var out = [], cur = signAt(fromMs), start = startOf(fromMs), t = fromMs, next, e;
  while (t < toMs) {
    next = signAt(t + STEP);
    if (next.sign !== cur.sign) {
      e = edge(t, t + STEP, cur.sign);
      out.push({ from: start, to: e, sign: cur.sign, kind: cur.kind });
      cur = next; start = e;
    }
    t += STEP;
  }
  // 終わりの区切りは、その終わりまでのばす
  for (var n = 0; n < 500; n++) {
    next = signAt(t + STEP);
    if (next.sign !== cur.sign) { out.push({ from: start, to: edge(t, t + STEP, cur.sign), sign: cur.sign, kind: cur.kind }); break; }
    t += STEP;
  }
  return out;
}
// 同じ種類が続く所（さそり→へびつかい）を、1つにまとめる
function byKind(list) {
  var out = [];
  list.forEach(function (s) {
    var last = out[out.length - 1];
    if (last && last.kind === s.kind && last.to === s.from) { last.to = s.to; last.signs.push(s.sign); }
    else out.push({ from: s.from, to: s.to, kind: s.kind, signs: [s.sign] });
  });
  return out;
}

var api = { moonLongitude: moonLongitude, moonDistLat: moonDistLat, moonEvents: moonEvents, signAt: signAt, segments: segments, byKind: byKind, SIGNS: SIGNS,
  method: { moon: 'Meeus, Astronomical Algorithms, ch.47（大きい項だけ）', bounds: 'IAU の星座の境（EarthSky が Guy Ottewell, Astronomical Calendar 2014・2015 から引いた表。2015年の値として扱う）',
    events: 'Meeus, Astronomical Algorithms, ch.47 の距離と黄緯の項から、近地点・遠地点・交点の時刻を自分でさがす' } };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (root && root.window) root.window.SommBioCal = api; else if (root) root.SommBioCal = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
