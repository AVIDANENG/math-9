// ---- Algebra checker: exact polynomials, so equivalent answers in any order are accepted ----
const Poly = {
  c: n => n ? { '': n } : {}, v: s => ({ [s]: 1 }),
  add(p, q, s = 1) { const r = { ...p }; for (const k in q) { r[k] = (r[k] || 0) + s * q[k]; if (Math.abs(r[k]) < 1e-9) delete r[k]; } return r; },
  mul(p, q) { let r = {}; for (const a in p) for (const b in q) r = Poly.add(r, { [[...a + b].sort().join('')]: p[a] * q[b] }); return r; },
  key(p) { const k = Object.keys(p).sort((a, b) => b.length - a.length || (a < b ? -1 : 1)), s = p[k[0]] < 0 ? -1 : 1; return k.map(x => x + ':' + s * p[x]).join('|'); },
  eq(p, q) { return !Object.keys(Poly.add(p, q, -1)).length; },
  isC: p => Object.keys(p).every(k => k === '')
};
function parse(src) {
  const s = src.replace(/\s/g, '').replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/²/g, '^2').replace(/³/g, '^3').replace(/,/g, '.').toLowerCase();
  let i = 0;
  const bad = m => { throw Error(m || 'לא הצלחתי לקרוא את הביטוי. בדקו סוגריים וסימנים.'); };
  if (!s) bad('כתבו תשובה ואז בדקו.');
  const expr = () => {
    let sign = 1; if (s[i] === '-') { sign = -1; i++; } else if (s[i] === '+') i++;
    let t = term(), p = Poly.mul(Poly.c(sign), t.p), n = 1, f = sign < 0 ? [Poly.c(-1), ...t.f] : t.f;
    while (s[i] === '+' || s[i] === '-') { const g = s[i++] === '+' ? 1 : -1; p = Poly.add(p, term().p, g); n++; }
    return { p, n, f: n > 1 ? [p] : f };
  };
  const term = () => {
    let r = pow();
    while (i < s.length && /[*\d.a-z(]/.test(s[i])) { if (s[i] === '*') i++; else if (/\d/.test(s[i]) && /[a-z]/.test(s[i - 1])) bad('לחזקה השתמשו במקש ².'); const q = pow(); r = { p: Poly.mul(r.p, q.p), f: [...r.f, ...q.f] }; }
    return r;
  };
  const pow = () => {
    let b; const m = /^\d*\.?\d+/.exec(s.slice(i));
    if (m) { i += m[0].length; const p = Poly.c(+m[0]); b = { p, f: [p] }; }
    else if (/[a-z]/.test(s[i] || '')) { const p = Poly.v(s[i++]); b = { p, f: [p] }; }
    else if (s[i] === '(') { i++; b = expr(); if (s[i++] !== ')') bad('חסר סוגר.'); }
    else bad();
    while (s[i] === '^') { i++; const d = s[i++]; if (!/[1-9]/.test(d || '')) bad(); let p = Poly.c(1), f = []; for (let j = 0; j < +d; j++) { p = Poly.mul(p, b.p); f = f.concat(b.f); } b = { p, f }; }
    return b;
  };
  const r = expr(); if (i < s.length) bad(); return { ...r, paren: s.includes('('), star: s.includes('*') };
}
const factors = r => r.f.filter(p => !Poly.isC(p)).map(Poly.key).sort().join(' # ');
function check(x, text) {
  let r; try { r = parse(text); } catch (e) { return { m: e.message, bad: true }; }
  const want = parse(x.a);
  if (Poly.eq(r.p, want.p)) {
    if (x.k === 'factor' && factors(r) !== factors(want)) return { m: 'הביטוי שווה למקורי, אבל הוא עוד לא מפורק עד הסוף.' };
    if (x.k === 'expand' && (r.paren || r.star || r.n !== Object.keys(want.p).length)) return { m: 'הביטוי נכון, אבל צריך לפתוח סוגריים ולכנס איברים דומים.' };
    return { ok: true, m: 'נכון!' };
  }
  if (x.trap && Poly.eq(r.p, parse(x.trap[0]).p)) return { m: x.trap[1] };
  return { m: 'עדיין לא. בדקו שוב, או פתחו רמז.' };
}

// ---- Extra random exercises ----
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), one = a => a[rnd(0, a.length - 1)];
const nz = (a, b) => { let n; do n = rnd(a, b); while (!n); return n; };
const tm = (c, v, first) => !c ? '' : (first ? (c < 0 ? '−' : '') : c < 0 ? ' − ' : ' + ') + (Math.abs(c) === 1 && v ? '' : Math.abs(c)) + v;
const GEN = {
  'common-factor'() { const k = rnd(2, 9), b = nz(-9, 9); return { k: 'factor', q: `פרקו לגורמים: $${tm(k, 'x^2', 1)}${tm(k * b, 'x')}$`, a: `${k}x(x+${b})`.replace('+-', '-'), h: `גם $${k}$ וגם $x$ משותפים לשני האיברים.`, s: `$${k}x(x${tm(b, '')})$` }; },
  'short-multiplication'() {
    const n = rnd(2, 12), g = one([1, -1]), t = rnd(0, 2);
    if (t === 0) return { k: 'expand', q: `פתחו סוגריים: $(x${tm(g * n, '')})^2$`, a: `x^2+${2 * g * n}x+${n * n}`.replace('+-', '-'), h: `האיבר האמצעי הוא $2 · x · ${n}$, עם הסימן המתאים.`, s: `$x^2${tm(2 * g * n, 'x')} + ${n * n}$` };
    if (t === 1) return { k: 'expand', q: `פתחו סוגריים: $(x + ${n})(x − ${n})$`, a: `x^2-${n * n}`, h: 'סכום כפול הפרש.', s: `$x^2 − ${n * n}$` };
    return { k: 'factor', q: `פרקו לגורמים: $x^2 − ${n * n}$`, a: `(x-${n})(x+${n})`, h: `$${n * n} = ${n}^2$`, s: `$(x + ${n})(x − ${n})$` };
  },
  trinomial() { let m, n; do { m = nz(-9, 9); n = nz(-9, 9); } while (m + n === 0); return { k: 'factor', q: `פרקו לגורמים: $x^2${tm(m + n, 'x')}${tm(m * n, '')}$`, a: `(x+${m})(x+${n})`.replaceAll('+-', '-'), h: `חפשו מכפלה $${tm(m * n, '', 1)}$ וסכום $${tm(m + n, '', 1)}$.`, s: `$(x${tm(m, '')})(x${tm(n, '')})$` }; },
  trapezoid() { const a = rnd(35, 85); return { k: 'num', u: '°', q: `בטרפז $ABCD$ מתקיים $AB ∥ DC$ ו־$∠B = ${a}°$. כמה מעלות ב־$∠C$?`, a: '' + (180 - a), h: 'הזוויות $B$ ו־$C$ נמצאות ליד אותה שוק.', s: `$180° − ${a}° = ${180 - a}°$` }; },
  pythagoras() {
    const [a, b, c] = one([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]).map((v, i, t) => v * (t[0] === 3 ? GEN.k = i ? GEN.k : rnd(1, 6) : 1));
    return rnd(0, 1) ? { k: 'num', u: 'ס"מ', q: `הניצבים הם ${a} ס"מ ו־${b} ס"מ. מה אורך היתר?`, a: '' + c, h: 'מחברים את ריבועי הניצבים.', s: `$c^2 = ${a * a} + ${b * b} = ${c * c}$, ולכן $c = ${c}$ ס"מ` }
      : { k: 'num', u: 'ס"מ', q: `היתר הוא ${c} ס"מ ואחד הניצבים הוא ${a} ס"מ. מה אורך הניצב השני?`, a: '' + b, h: 'היתר נתון, ולכן מחסרים.', s: `$${c * c} − ${a * a} = ${b * b}$, ולכן הניצב הוא ${b} ס"מ` };
  },
  'trapezoid-area'() { const b = rnd(2, 9), a = b + rnd(1, 9), h = rnd(1, 6) * 2; return { k: 'num', u: 'סמ"ר', q: `הבסיסים הם ${a} ס"מ ו־${b} ס"מ, והגובה ${h} ס"מ. מה השטח?`, a: '' + (a + b) * h / 2, h: 'סכום הבסיסים כפול הגובה, חלקי 2.', s: `$S = \\f{(${a} + ${b}) · ${h}}{2} = ${(a + b) * h / 2}$ סמ"ר`, trap: ['' + (a + b) * h, 'שכחתם לחלק ב־2.'] }; }
};

GEN['parallel-lines'] = GEN_PAR;

// ---- Saved results (this device only) ----
// rec[exercise] = { n: checks, first: right on first check, ok: solved, hint, sol: solution opened before solving, t }
// Grade = exercises right on the first check / all exercises in the lesson * 100, given once all are answered.
const KEY = 'math9-v1'; let rec = {}, hist = {}, free = {}, saves = true;
const store = () => { try { localStorage.setItem(KEY, JSON.stringify({ rec, hist, free })); } catch { saves = false; } };
const take = d => { for (const k in d?.done || {}) rec[k] ||= { n: 0, ok: 1 }; Object.assign(rec, d?.rec); Object.assign(hist, d?.hist); Object.assign(free, d?.free); };
try { take(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { saves = false; } store();
// Backup code: a view that forgets (such as the Claude app) can be filled again from it. Only known ids and numbers are let in.
const pack = () => 'M9' + btoa(JSON.stringify({ rec, hist, free }));
function unpack(code) {
  const d = JSON.parse(atob(code.replace(/\s/g, '').replace(/^M9/, ''))), n = v => Math.max(0, Math.round(+v || 0)), o = { rec: {}, hist: {}, free: {} };
  for (const l of LESSONS) {
    for (const i of ids(l)) { const x = d.rec?.[i]; if (x) { const y = { n: n(x.n) }; for (const k of ['first', 'ok', 'hint', 'sol']) if (x[k]) y[k] = 1; if (x.t) y.t = n(x.t); o.rec[i] = y; } }
    if (Array.isArray(d.hist?.[l.id])) o.hist[l.id] = d.hist[l.id].map(x => ({ g: Math.min(100, n(x.g)), t: n(x.t) }));
    if (d.free?.[l.id]) o.free[l.id] = { n: n(d.free[l.id].n), ok: n(d.free[l.id].ok) };
  }
  return o;
}
const state = id => { const r = rec[id]; return !r || !r.n && !r.sol ? '' : r.first ? 'first' : r.ok ? 'later' : 'wrong'; };
const ids = l => l.pr.map((_, i) => l.id + '-' + i);
const count = l => ids(l).filter(i => rec[i]?.ok).length;
const answered = l => ids(l).filter(state).length;
const grade = l => answered(l) < l.pr.length ? null : Math.round(ids(l).filter(i => state(i) === 'first').length / l.pr.length * 100);
const day = t => new Date(t).toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric', year: 'numeric' });
const SAY = { '': 'עוד לא נענה', first: 'נכון בתשובה הראשונה', later: 'נפתר אחרי טעות או פתרון', wrong: 'עוד לא נפתר' };
function note(id, change) { const r = rec[id] ||= { n: 0 }; change(r); r.t = Date.now(); store(); nav(); const g = $('#grade'); if (g) g.innerHTML = gradeLine(L()); }
const gradeLine = l => { const g = grade(l); return g === null ? `נענו ${answered(l)} מתוך ${l.pr.length}. הציון יופיע אחרי שכל התרגילים ייענו.` : `<b>הציון בשיעור: ${g}</b>`; };

// ---- Pages ----
let cur = '', extra = null, keep = {};
const main = $('#main'), pad = $('#pad');
function nav() {
  $('#nav').innerHTML = `<a href="#start"${cur === 'start' ? ' aria-current="page"' : ''}>כל השיעורים</a><a href="#progress"${cur === 'progress' ? ' aria-current="page"' : ''}>ציונים</a>` + LESSONS.map(l => `<a href="#${l.id}"${cur === l.id ? ' aria-current="page"' : ''}>${l.name}<small dir="ltr">${count(l)}/${l.pr.length}</small></a>`).join('');
}
function home() {
  const next = LESSONS.find(l => count(l) < l.pr.length) || LESSONS[0], any = Object.keys(rec).length;
  main.innerHTML = `<section class="band hero"><div class="in"><div><h1>מתמטיקה לכיתה ט</h1><p>שבעה שיעורים באלגברה ובגאומטריה. בכל שיעור יש כלל, ציור שמזיזים באצבע, דוגמאות פתורות ותרגול עם בדיקה מיידית. על חלק מהשאלות עונים בסרטוט או בחיבור קו.</p><a class="go" href="#${next.id}">${any ? 'ממשיכים' : 'מתחילים'}: ${next.name}</a></div>${pythPic(4, 3, true)}</div></section>
  <section class="band grid"><div class="in"><h2>השיעורים</h2><ul class="list">${LESSONS.map(l => `<li><a href="#${l.id}"><h3>${l.name}</h3><p>${l.sub}</p><b aria-label="${count(l)} מתוך ${l.pr.length} תרגילים נפתרו">${count(l)}/${l.pr.length}</b>${grade(l) === null ? '' : `<p>ציון: ${grade(l)}</p>`}</a></li>`).join('')}</ul>
  <p class="src" style="margin-top:18px">${saves ? 'ההתקדמות והציונים נשמרים במכשיר הזה בלבד.' : 'הדפדפן לא מאפשר לשמור התקדמות, ולכן היא תתאפס כשהדף ייסגר.'}</p></div></section>`;
}
const CHECK = '<div class="row"><button class="main" data-do="check">בדיקה</button></div>', PENCIL = { draw: 1, match: 1 };
const row = (l, x, i) => `<div class="q${rec[l.id + '-' + i]?.ok ? ' done' : ''}" data-i="${i}"><h3>${i === 'x' ? 'תרגיל נוסף' : 'תרגיל ' + (i + 1) + ({ draw: ': עונים בסרטוט', match: ': מחברים בקו', proof: ': הוכחה' }[x.k] || '')}</h3><p>${say(x.q)}</p>${x.fig ? `<div class="fig">${figure(x.fig)}</div>` : ''}
  ${x.k === 'draw' ? '<p class="src">הקווים מתיישרים לנקודות המשבצות.</p><div class="board"></div>' : x.k === 'match' ? '<p class="src">גררו קו מביטוי לביטוי, או הקישו על שניהם בזה אחר זה.</p>' + matchHtml(x) + CHECK : x.k === 'fill' ? fillHtml(x) + CHECK : x.k === 'proof' ? proofHtml(x, 'q-' + l.id + '-' + i) + CHECK : `<div class="row">${x.k === 'pick' ? x.o.map((o, j) => `<button data-o="${j}">${o}</button>`).join('') : `<input id="q-${l.id}-${i}" inputmode="none" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="התשובה לתרגיל">${x.u ? `<span>${x.u}</span>` : ''}<button class="main" data-do="check">בדיקה</button>`}</div>`}
  <p class="msg" aria-live="polite">${state(l.id + '-' + i) ? `<span class="${rec[l.id + '-' + i].ok ? 'ok' : 'no'}">${SAY[state(l.id + '-' + i)]}</span>` : ''}</p>
  <div class="row"><button data-do="hint" aria-expanded="false">רמז</button><button data-do="sol" aria-expanded="false">פתרון</button>${PENCIL[x.k] ? '' : '<button data-do="draft" aria-expanded="false">דף טיוטה</button>'}${i === 'x' ? '<button data-do="new">תרגיל אחר</button>' : ''}</div>
  <div class="note" data-n="hint" hidden>${say(x.h)}</div><div class="note" data-n="sol" hidden>${say(x.s)}</div><div class="draft" hidden></div></div>`;
function lesson(l) {
  const n = LESSONS[LESSONS.indexOf(l) + 1]; extra = GEN[l.id]();
  main.innerHTML = `<section class="band grid"><div class="in"><h1>${l.name}</h1><div class="${l.fig ? 'two' : ''}"><p style="font-size:20px">${say(l.intro)}</p>${l.fig ? `<div class="fig">${figure(l.fig)}</div>` : ''}</div>
   <ul class="rule">${l.rule.map(r => `<li>${tex(r[0].slice(1, -1))}<small>${say(r[1])}</small></li>`).join('')}</ul><ul class="facts">${l.facts.map(f => `<li>${say(f)}</li>`).join('')}</ul></div></section>
  <section class="band pale"><div class="in"><h2>${l.labT}</h2><p>${say(l.labP)}</p><div class="lab" id="lab"></div></div></section>
  <section class="band"><div class="in"><h2>דוגמאות פתורות</h2><div class="exs">${l.ex.map(e => `<div class="ex"><h3>${e.t}</h3><p>${say(e.q)}</p>${e.fig ? `<div class="fig">${figure(e.fig)}</div>` : ''}<ol>${e.s.map(s => `<li><span>${say(s[0])}</span><span>${say(s[1])}</span></li>`).join('')}</ol></div>`).join('')}
   <div class="warn"><h3>${l.warn[0]}</h3><p>${say(l.warn[1])}</p></div></div></div></section>
  <section class="band pale"><div class="in"><h2>תרגול</h2><p id="grade" aria-live="polite">${gradeLine(l)}</p><p class="src">הציון נקבע לפי התשובה הראשונה לכל תרגיל. רמז לא מוריד מהציון. פתיחת הפתרון לפני תשובה נכונה נחשבת כטעות.</p><div class="exs" id="prs">${l.pr.map((x, i) => row(l, x, i)).join('')}${row(l, extra, 'x')}</div></div></section>
  <section class="band"><div class="in"><h2>מקורות</h2><ul class="facts src">${l.src.map(k => `<li><a href="${MIN[k][1]}" target="_blank" rel="noopener">${MIN[k][0]}</a></li>`).join('')}</ul>
   <div class="foot" style="margin-top:24px"><a class="go" href="#start">כל השיעורים</a>${n ? `<a class="go" href="#${n.id}">השיעור הבא: ${n.name}</a>` : ''}</div></div></section>`;
  LABS[l.lab]($('#lab'));
  main.querySelectorAll('.match').forEach(m => matcher(m, l.pr[+m.closest('.q').dataset.i]));
  main.querySelectorAll('[data-blank]').forEach((f, n) => { const q = f.closest('.q'); f.id = `q-${l.id}-${q.dataset.i}-b${[...q.querySelectorAll('[data-blank]')].indexOf(f)}`; });
  main.querySelectorAll('.board').forEach(b => board(b, l.pr[+b.closest('.q').dataset.i]));
}
function progress() {
  const G = LESSONS.map(grade).filter(g => g !== null), avg = G.length ? Math.round(G.reduce((a, b) => a + b, 0) / G.length) : null, all = LESSONS.reduce((n, l) => n + l.pr.length, 0), sol = LESSONS.reduce((n, l) => n + count(l), 0);
  main.innerHTML = `<section class="band hero"><div class="in"><div><h1>התקדמות וציונים</h1><p>${sol} מתוך ${all} תרגילים נפתרו.</p></div><div class="big"><b>${avg ?? '–'}</b><span>${avg === null ? 'הממוצע יופיע אחרי שיעור אחד שכל התרגילים בו נענו' : `ממוצע הציונים ב${G.length === 1 ? 'שיעור אחד שהושלם' : '־' + G.length + ' שיעורים שהושלמו'}`}</span></div></div></section>
  <section class="band grid"><div class="in"><p class="row key">${['first', 'later', 'wrong', ''].map(k => `<span><i class="dot ${k}"></i>${SAY[k]}</span>`).join('')}</p>
  <div class="exs">${LESSONS.map(l => { const g = grade(l), R = ids(l).map(i => rec[i]).filter(Boolean), last = Math.max(0, ...R.map(r => r.t || 0)), h = R.filter(r => r.hint).length, f = free[l.id];
    return `<div class="q"><div class="gr"><div><h3><a href="#${l.id}">${l.name}</a></h3><p class="src">נענו ${answered(l)} מתוך ${l.pr.length}. רמזים: ${h}.${f ? ` תרגול נוסף: ${f.ok} נכונים מתוך ${f.n}.` : ''}${last ? ` תרגול אחרון: ${day(last)}.` : ''}${hist[l.id]?.length ? ` ציונים קודמים: ${hist[l.id].map(x => `${x.g} (${day(x.t)})`).join(', ')}.` : ''}</p></div><b class="num">${g ?? '–'}</b></div>
    <div class="dots">${ids(l).map((i, n) => `<i class="dot ${state(i)}" role="img" aria-label="תרגיל ${n + 1}: ${SAY[state(i)]}">${n + 1}</i>`).join('')}</div>${g === null ? '' : `<div class="row"><button data-again="${l.id}">ניסיון חדש בשיעור</button></div>`}</div>`; }).join('')}</div>
  <h2 style="margin-top:32px">איך מחושב הציון</h2><p>הציון הוא אחוז התרגילים בשיעור שנענו נכון בתשובה הראשונה, מ־0 עד 100, מעוגל למספר שלם. הממוצע הוא ממוצע חשבוני של ציוני השיעורים שהושלמו. "תרגיל נוסף" נרשם אבל לא נכלל בציון.</p>
  <div class="row"><button id="copy">העתקת הדוח</button><button id="wipe">מחיקת כל התוצאות</button></div><p class="msg" id="pm" aria-live="polite"></p>
  <h2 style="margin-top:24px">גיבוי ושחזור</h2><p>אם התוצאות נעלמות כשסוגרים את האתר, העתיקו את קוד הגיבוי בסוף התרגול ושמרו אותו, למשל בפתקים. בפעם הבאה הדביקו אותו כאן.</p>
  <textarea id="code" dir="ltr" rows="3" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="קוד גיבוי" placeholder="M9..."></textarea><div class="row"><button id="save">יצירת קוד והעתקה</button><button id="load">שחזור מהקוד</button></div><p class="msg" id="cm" aria-live="polite"></p><p class="src">${saves ? 'התוצאות נשמרות במכשיר הזה בלבד ולא נשלחות לאף אחד.' + (window.APP ? '' : ' באפליקציה של Claude ייתכן שהן לא יישמרו אחרי סגירה.') : 'הדפדפן לא מאפשר לשמור, ולכן התוצאות יתאפסו כשהדף ייסגר.'}</p></div></section>`;
  $('#copy').onclick = async () => {
    const t = [`מתמטיקה לכיתה ט, דוח מ־${day(Date.now())}`, avg === null ? '' : `ממוצע: ${avg}`, ...LESSONS.map(l => `${l.name}: ${grade(l) === null ? 'אין ציון עדיין' : 'ציון ' + grade(l)}, נענו ${answered(l)} מתוך ${l.pr.length}`)].filter(Boolean).join('\n');
    try { await navigator.clipboard.writeText(t); $('#pm').textContent = 'הדוח הועתק. אפשר להדביק אותו בהודעה.'; } catch { $('#pm').textContent = 'ההעתקה לא הצליחה בדפדפן הזה.'; }
  };
  const tell = (t, ok) => { $('#cm').className = 'msg ' + (ok ? 'ok' : 'no'); $('#cm').textContent = t; };
  $('#save').onclick = async () => { const c = $('#code'); c.value = pack(); try { await navigator.clipboard.writeText(c.value); tell('הקוד הועתק. שמרו אותו במקום בטוח.', 1); } catch { c.focus(); c.select(); tell('סמנו את הקוד שבתיבה והעתיקו אותו.', 1); } };
  $('#load').onclick = () => { let o; try { o = unpack($('#code').value); } catch { return tell('זה לא קוד גיבוי תקין. העתיקו אותו שוב, מההתחלה ועד הסוף.'); } if (!Object.keys(o.rec).length && !Object.keys(o.hist).length) return tell('אין תוצאות בקוד הזה.'); ({ rec, hist, free } = o); store(); nav(); progress(); $('#cm').className = 'msg ok'; $('#cm').textContent = 'התוצאות שוחזרו.'; };
  $('#wipe').onclick = e => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'למחוק הכול? הקישו שוב לאישור'; return; } rec = {}; hist = {}; free = {}; store(); nav(); progress(); };
  main.querySelectorAll('[data-again]').forEach(b => b.onclick = () => { const l = LESSONS.find(x => x.id === b.dataset.again); (hist[l.id] ||= []).push({ g: grade(l), t: Date.now() }); for (const i of ids(l)) delete rec[i]; store(); location.hash = l.id; });
}
function route() {
  const id = location.hash.slice(1), l = LESSONS.find(x => x.id === id), to = l || id === 'progress' ? id : 'start';
  if (to === cur) return; cur = to; closePad(); nav(); l ? lesson(l) : to === 'progress' ? progress() : home();
  scrollTo({ top: 0, behavior: 'instant' }); $('#nav [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' });
}
const L = () => LESSONS.find(l => l.id === cur), exOf = q => q.dataset.i === 'x' ? extra : L().pr[+q.dataset.i];
function result(q, r) {
  const m = $('.msg', q), i = q.dataset.i; let t = r.m;
  if (!r.bad) {
    if (i === 'x') { if (!extra.seen) { const f = free[cur] ||= { n: 0, ok: 0 }; f.n++; if (r.ok && !extra.sol) f.ok++; extra.seen = 1; store(); } }
    else { const id = cur + '-' + i; note(id, k => { if (r.ok && !k.n && !k.sol) k.first = 1; if (!k.ok || !k.n) k.n++; if (r.ok) k.ok = 1; }); if (r.ok && !rec[id].first) t += ' הציון נקבע לפי התשובה הראשונה.'; }
  }
  m.className = 'msg ' + (r.ok ? 'ok' : 'no'); m.innerHTML = say(t); if (r.ok) q.classList.add('done');
}
const submit = q => {
  const x = exOf(q), all = s => [...q.querySelectorAll(s)].map(f => f.value);
  result(q, x.k === 'draw' ? $('.board', q).grade() : x.k === 'match' ? $('.match', q).grade() : x.k === 'fill' ? checkFill(x, all('[data-blank]')) : x.k === 'proof' ? checkProof(x, all('select')) : check(x, $('input', q).value)); closePad();
};
main.addEventListener('click', e => {
  const b = e.target.closest('button'), q = b?.closest('.q'); if (!q) return;
  const d = b.dataset.do;
  if (b.dataset.o) { const x = exOf(q); press(b.parentNode, b); result(q, +b.dataset.o === x.a ? { ok: true, m: 'נכון!' } : { m: 'עדיין לא. בדקו שוב, או פתחו רמז.' }); }
  else if (d === 'check') submit(q);
  else if (d === 'hint' || d === 'sol') {
    const id = cur + '-' + q.dataset.i, x = q.dataset.i === 'x';
    if (d === 'sol' && !x && !state(id) && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'לפתוח? זה ייחשב כטעות'; return; }
    if (d === 'sol') b.textContent = 'פתרון';
    if (x) { if (d === 'sol') extra.sol = 1; } else if (d === 'hint') { if (!state(id)) note(id, k => k.hint = 1); } else if (!state(id)) note(id, k => k.sol = 1);
    const n = $(`[data-n=${d}]`, q); n.hidden = !n.hidden; b.setAttribute('aria-expanded', !n.hidden); }
  else if (d === 'draft') { const n = $('.draft', q); n.hidden = !n.hidden; b.setAttribute('aria-expanded', !n.hidden); if (!n.hidden && !n.firstChild) draft(n); }
  else if (d === 'new') { extra = GEN[cur](); q.outerHTML = row(L(), extra, 'x'); }
});

// ---- Installed copy on its own host: works offline ----
if (window.APP && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

// ---- Draft sheet for finger or pencil. Once a pencil is used, touches (the palm) are ignored. ----
function draft(box) {
  box.innerHTML = '<canvas aria-label="דף טיוטה לציור"></canvas><div class="row"><button data-c="undo">ביטול קו</button><button data-c="clear">ניקוי הדף</button></div>';
  const c = $('canvas', box), g = c.getContext('2d'), S = []; let s = null;
  const paint = () => {
    const w = c.clientWidth, h = c.clientHeight, r = devicePixelRatio || 1; if (!w) return;
    if (c.width !== Math.round(w * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
    g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); g.strokeStyle = getComputedStyle(c).color; g.lineWidth = 2.6; g.lineCap = g.lineJoin = 'round';
    for (const t of S) { g.beginPath(); g.moveTo(...t[0]); for (const p of t) g.lineTo(...p); if (t.length === 1) g.lineTo(t[0][0] + .1, t[0][1]); g.stroke(); }
  };
  const at = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.onpointerdown = e => { if (e.pointerType === 'pen') pencil = true; else if (pencil && e.pointerType === 'touch' || s) return; e.preventDefault(); c.setPointerCapture(e.pointerId); s = [at(e)]; s.id = e.pointerId; S.push(s); paint(); };
  c.onpointermove = e => { if (!s || e.pointerId !== s.id) return; for (const p of e.getCoalescedEvents?.() || [e]) s.push(at(p)); paint(); };
  c.onpointerup = c.onpointercancel = e => { if (s && e.pointerId === s.id) s = null; };
  box.onclick = e => { const k = e.target.dataset?.c; if (k === 'undo') S.pop(); else if (k === 'clear') S.length = 0; paint(); };
  const ro = new ResizeObserver(paint); ro.observe(c); paint();
}

// ---- On-screen maths keys, shown in place of the iPad keyboard ----
let field = null;
function openPad(f) {
  field = f; const x = exOf(f.closest('.q')), num = x.k === 'num' || x.k === 'fill' && !!x.a;
  const K = num ? ['1', '2', '3', '4', '5', '<', '>', 'del', 'x!', '6', '7', '8', '9', '0', '.', '−', 'go']
    : ['1', '2', '3', '4', '5', '(', ')', 'del', 'x!', '6', '7', '8', '9', '0', '+', '−', '<', '>', ...(x.v || 'x'), '²', '³', 'go'];
  const N = { '<': ['◀', 'הזזת הסמן שמאלה'], '>': ['▶', 'הזזת הסמן ימינה'], del: ['מחיקה', ''], 'x!': ['סגירה', ''], go: ['בדיקה', ''] };
  pad.innerHTML = '<div>' + K.map(k => `<button data-k="${k}" tabindex="-1" class="${k === 'go' ? 'main w' : k.length > 1 ? 'w' : ''}"${N[k]?.[1] ? ` aria-label="${N[k][1]}"` : ''}>${N[k]?.[0] || k}</button>`).join('') + '</div>';
  pad.hidden = false; document.body.style.paddingBottom = pad.offsetHeight + 'px';
  const r = f.getBoundingClientRect(); if (r.bottom > innerHeight - pad.offsetHeight - 16 || r.top < 80) f.closest('.row').scrollIntoView({ block: 'center' });
}
function closePad() { if (pad.hidden) return; pad.hidden = true; document.body.style.paddingBottom = ''; const f = field; field = null; f?.blur(); }
main.addEventListener('focusin', e => { if (e.target.matches('.q input')) openPad(e.target); });
main.addEventListener('focusout', e => { if (e.target === field && !pad.contains(e.relatedTarget)) setTimeout(() => { if (field === e.target && document.hasFocus() && document.activeElement !== field) closePad(); }, 150); });
main.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.q input')) submit(e.target.closest('.q')); });
pad.addEventListener('pointerdown', e => e.preventDefault());
pad.addEventListener('mousedown', e => e.preventDefault());
pad.addEventListener('click', e => {
  const k = e.target.closest('button')?.dataset.k; if (!k || !field) return;
  const f = field, a = f.selectionStart, b = f.selectionEnd;
  if (k === 'go') return submit(f.closest('.q')); if (k === 'x!') return closePad();
  if (k === '<' || k === '>') { const p = Math.max(0, Math.min(f.value.length, a + (k === '<' ? -1 : 1))); f.setSelectionRange(p, p); }
  else if (k === 'del') f.setRangeText('', a === b ? Math.max(0, a - 1) : a, b, 'end');
  else f.setRangeText(k, a, b, 'end');
  f.focus({ preventScroll: true });
});

// ---- Start, keeping typed answers when a new version loads ----
window.claude?.hot?.snapshot?.(() => ({ h: cur, rec, hist, free, v: [...document.querySelectorAll('.q input, .q select')].filter(i => i.value && !i.id.endsWith('-x')).map(i => [i.id, i.value]) }));
const boot = d => { if (d) take(d); route(); for (const [i, v] of d?.v || []) { const f = document.getElementById(i); if (f) f.value = v; } };
addEventListener('hashchange', route);
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
