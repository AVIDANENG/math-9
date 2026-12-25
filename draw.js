// Questions answered by drawing on squared paper. Strokes are straightened and snapped to grid points,
// then checked exactly by geometry. Units are squares; y grows upwards.
const GW = 16, GH = 9, GK = 40;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const steps = (a, b) => { const n = gcd(b[0] - a[0], b[1] - a[1]), r = []; for (let i = 0; i < n; i++) { const p = t => [a[0] + (b[0] - a[0]) / n * t, a[1] + (b[1] - a[1]) / n * t]; r.push([p(i), p(i + 1)].map(String).sort().join(' ')); } return r; };
const edgeSet = segs => new Set(segs.flatMap(s => steps(...s)));
const same = (S, segs) => { const E = edgeSet(segs); return S.size === E.size && [...S].every(e => E.has(e)); };
const pts = (...a) => a.map((p, i) => [p, a[(i + 1) % a.length]]);
// One closed shape -> its corners in order, otherwise null
function corners(S) {
  const g = {}; for (const e of S) { const [a, b] = e.split(' '); (g[a] ||= []).push(b); (g[b] ||= []).push(a); }
  const k = Object.keys(g); if (k.length < 3 || k.some(v => g[v].length !== 2)) return null;
  const path = [k[0]]; let prev = null, at = k[0];
  do { const n = g[at][0] === prev ? g[at][1] : g[at][0]; prev = at; at = n; path.push(at); } while (at !== k[0]);
  if (path.length - 1 !== k.length) return null;
  const P = path.slice(0, -1).map(s => s.split(',').map(Number)), n = P.length;
  return P.filter((p, i) => cross(P[(i + n - 1) % n], p, p, P[(i + 1) % n]) !== 0);
}
const cross = (a, b, c, d) => (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
const dot = (a, b, c, d) => (b[0] - a[0]) * (d[0] - c[0]) + (b[1] - a[1]) * (d[1] - c[1]);
const areaOf = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const len2 = (a, b) => dot(a, b, a, b);
const good = { ok: true, m: 'נכון!' }, no = m => ({ m });
const blank = m => ({ m, bad: true }); // not counted as an answer
const notShape = blank('לא זיהיתי צורה סגורה אחת. ודאו שהקווים נפגשים בקודקודים.');

const DRAW = {
  'common-factor': [{ q: 'סרטטו קו אחד שמחלק את המלבן לשני מלבנים, כך שהשטח מתאים ל־$3 · 7 + 3 · 4 = 3(7 + 4)$.', g: [[[2, 3], [13, 3], [13, 6], [2, 6]]],
    h: 'שני המלבנים באותו גובה, 3. רוחב האחד 7 ורוחב השני 4.', s: 'קו אנכי מלמעלה למטה, במרחק 7 משבצות מאחד הצדדים ו־4 מהצד השני.',
    c: S => [9, 6].some(x => same(S, [[[x, 3], [x, 6]]])) ? good : no('בדקו: צריך קו אנכי אחד, מהצלע העליונה לתחתונה, ובמרחק 7 מאחד הצדדים.') }],
  'short-multiplication': [{ q: 'אורך צלע הריבוע הוא $5 + 2$. סרטטו שני קווים שמחלקים אותו לחלקים $a^2$, $ab$, $ab$, $b^2$, כאשר $a = 5$ ו־$b = 2$.', g: [[[4, 1], [11, 1], [11, 8], [4, 8]]],
    h: 'קו אנכי אחד וקו אופקי אחד, מצד לצד.', s: 'כל קו מחלק את הצלע ל־5 ול־2. השטחים: $25 + 10 + 10 + 4 = 49$.',
    c: S => [6, 9].some(x => [3, 6].some(y => same(S, [[[x, 1], [x, 8]], [[4, y], [11, y]]]))) ? good : no('בדקו: כל קו צריך לעבור מצד לצד ולחלק את הצלע ל־5 ול־2.') }],
  trinomial: [{ q: 'בפירוק של $x^2 + 7x + 12$ מחפשים מכפלה 12 וסכום 7. סרטטו מלבן ששטחו 12 משבצות והיקפו 14.', g: [],
    h: 'אם ההיקף 14, סכום שתי צלעות סמוכות הוא 7.', s: 'מלבן של 3 על 4: $3 · 4 = 12$, $3 + 4 = 7$. לכן $x^2 + 7x + 12 = (x + 3)(x + 4)$.',
    c: S => { const P = corners(S); if (!P) return notShape; if (P.length !== 4 || P.some((p, i) => dot(p, P[(i + 1) % 4], P[(i + 1) % 4], P[(i + 2) % 4]))) return no('הצורה סגורה, אבל היא לא מלבן.');
      const a = areaOf(P); if (a !== 12) return no(`זה מלבן, אבל השטח שלו ${a} ולא 12.`); return Math.abs(Math.sqrt(len2(P[0], P[1])) + Math.sqrt(len2(P[1], P[2])) - 7) < 1e-9 ? good : no('השטח נכון. עכשיו בדקו את ההיקף.'); } }],
  trapezoid: [
    { q: 'עברו בקו על שני הבסיסים של הטרפז.', g: [[[2, 1], [10, 5], [7, 7], [3, 5]]], h: 'הבסיסים הם הצלעות המקבילות. בדקו כמה משבצות כל צלע עולה וכמה היא מתקדמת.', s: 'הבסיסים הם הצלע התחתונה הארוכה והצלע העליונה שמולה. בשתיהן מתקדמים 2 משבצות ועולים 1.',
      c: S => same(S, [[[2, 1], [10, 5]], [[7, 7], [3, 5]]]) ? good : no('בדקו: צריך לסמן בדיוק שתי צלעות, אלה שמקבילות זו לזו.') },
    { q: 'סרטטו גובה בתוך הטרפז.', g: [[[2, 1], [13, 1], [10, 6], [4, 6]]], h: 'הגובה מאונך לשני הבסיסים.', s: 'כל קטע אנכי שמחבר את שני הבסיסים הוא גובה, למשל קטע שיורד מהקודקוד העליון.',
      c: S => { for (let x = 4; x <= 10; x++) if (same(S, [[[x, 1], [x, 6]]])) return good; return no('בדקו: הגובה הוא קטע אחד, מאונך לבסיסים, מבסיס לבסיס.'); } },
    { q: 'השלימו את הסרטוט לטרפז שווה שוקיים $ABCD$ שבו $AB ∥ DC$.', g: [], l: [[[2, 1], [12, 1]], [[2, 1], [5, 6]]], n: { A: [2, 1], B: [12, 1], D: [5, 6] }, h: 'השוק $BC$ היא תמונת ראי של השוק $AD$.', s: 'הקודקוד $C$ נמצא בגובה של $D$, ו־3 משבצות פנימה מ־$B$. מסרטטים את $DC$ ואת $CB$.',
      c: S => { const T0 = edgeSet([[[2, 1], [12, 1]], [[2, 1], [5, 6]]]), N = new Set([...S].filter(e => !T0.has(e)));
        if (same(N, [[[5, 6], [9, 6]], [[9, 6], [12, 1]]])) return good; if (same(N, [[[5, 6], [15, 6]], [[15, 6], [12, 1]]])) return no('השוקיים שוות, אבל יצאה מקבילית: יש בה שני זוגות של צלעות מקבילות.'); return no('בדקו: $DC$ מקביל ל־$AB$, ואורך $BC$ שווה לאורך $AD$.'); } }],
  pythagoras: [{ q: 'סרטטו משולש ישר זווית שאורך היתר שלו 5 משבצות.', g: [], h: 'חפשו שני מספרים שלמים שסכום ריבועיהם 25.', s: 'ניצבים של 3 ו־4 משבצות: $3^2 + 4^2 = 25 = 5^2$.',
    c: S => { const P = corners(S); if (!P) return notShape; if (P.length !== 3) return no('הצורה סגורה, אבל היא לא משולש.'); const q = [0, 1, 2].map(i => len2(P[i], P[(i + 1) % 3])).sort((a, b) => a - b);
      if (q[0] + q[1] !== q[2]) return no('זה משולש, אבל אין בו זווית ישרה.'); return q[2] === 25 ? good : no(`המשולש ישר זווית, אבל ריבוע היתר הוא ${q[2]} ולא 25.`); } }],
  'trapezoid-area': [{ q: 'סרטטו טרפז ששטחו 12 משבצות. יש יותר מתשובה אחת.', g: [], h: 'בחרו גובה, למשל 3. מה צריך להיות סכום הבסיסים?', s: 'למשל בסיסים 6 ו־2 וגובה 3: $S = \\f{(6 + 2) · 3}{2} = 12$.',
    c: S => { const P = corners(S); if (!P) return notShape; if (P.length !== 4) return no('הצורה סגורה, אבל אין לה ארבע צלעות.'); const E = pts(...P), p = !cross(...E[0], ...E[2]), r = !cross(...E[1], ...E[3]);
      if (p && r) return no('יצאה מקבילית: יש בה שני זוגות של צלעות מקבילות.'); if (!p && !r) return no('אין כאן צלעות מקבילות, ולכן זה לא טרפז.'); const a = areaOf(P); return a === 12 ? good : no(`זה טרפז, אבל השטח שלו ${a} ולא 12.`); } }]
};
for (const l of LESSONS) l.pr.push(...(DRAW[l.id] || []).map(x => ({ k: 'draw', ...x })));

// Straighten a hand-drawn stroke into grid segments
function tidy(raw) {
  const far = (P) => { if (P.length < 3) return P; const a = P[0], b = P.at(-1), L = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, k = 0;
    P.forEach((p, i) => { const d = L < .3 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs(cross(a, b, a, p)) / L; if (d > m) { m = d; k = i; } });
    return m > .5 ? [...far(P.slice(0, k + 1)).slice(0, -1), ...far(P.slice(k))] : [a, b]; };
  const V = far(raw).map(p => [Math.max(0, Math.min(GW, Math.round(p[0]))), Math.max(0, Math.min(GH, Math.round(p[1])))]), r = [];
  for (let i = 1; i < V.length; i++) if (String(V[i]) !== String(V[i - 1])) r.push([V[i - 1], V[i]]);
  return r;
}
function board(el, x) {
  const X = v => 10 + v * GK, Y = v => 10 + (GH - v) * GK, S = []; let live = null, id = null;
  let base = ''; for (let i = 0; i <= GW; i++) base += line(X(i), Y(0), X(i), Y(GH), 'opacity=".16"'); for (let i = 0; i <= GH; i++) base += line(X(0), Y(i), X(GW), Y(i), 'opacity=".16"');
  for (const p of x.g) base += poly(p.map(q => [X(q[0]), Y(q[1])]), 'var(--b1)');
  for (const [a, b] of x.l || []) base += line(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), 'style="stroke-width:3.5"');
  for (const n in x.n || {}) base += T(X(x.n[n][0]) + (n === 'B' ? 18 : -16), Y(x.n[n][1]) + (n === 'D' || n === 'C' ? -14 : 4), n) + (n === 'C' ? `<circle cx="${X(x.n[n][0])}" cy="${Y(x.n[n][1])}" r="6" fill="var(--ink)"/>` : '');
  el.innerHTML = `<svg viewBox="0 0 ${GW * GK + 20} ${GH * GK + 20}" role="img" aria-label="דף משבצות לסרטוט התשובה">${base}<g></g></svg><div class="row"><button class="main" data-do="check">בדיקה</button><button data-b="undo">ביטול קו</button><button data-b="clear">ניקוי</button></div>`;
  const V = $('svg', el), G = $('g', V), st = 'fill="none" stroke="var(--no)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
  const paint = () => { G.innerHTML = S.flat().map(([a, b]) => `<path d="M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}" ${st}/>`).join('') + (live ? `<polyline points="${live.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" ${st} opacity=".7"/>` : ''); };
  const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(V.getScreenCTM().inverse()); return [(p.x - 10) / GK, GH - (p.y - 10) / GK]; };
  V.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  V.addEventListener('pointerdown', e => { if (e.pointerType === 'pen') pencil = true; else if (pencil && e.pointerType === 'touch') return; if (live) return; e.preventDefault(); id = e.pointerId; V.setPointerCapture(id); live = [at(e)]; });
  V.addEventListener('pointermove', e => { if (live && e.pointerId === id) { live.push(at(e)); paint(); } });
  V.addEventListener('pointerup', e => { if (live && e.pointerId === id) { const t = tidy(live); live = null; if (t.length) S.push(t); paint(); } });
  V.addEventListener('pointercancel', e => { if (e.pointerId === id) { live = null; paint(); } });
  el.addEventListener('click', e => { const b = e.target.dataset?.b; if (b === 'undo') S.pop(); else if (b === 'clear') S.length = 0; if (b) paint(); });
  el.grade = () => S.length ? x.c(edgeSet(S.flat())) : blank('סרטטו תשובה ואז בדקו.');
}
