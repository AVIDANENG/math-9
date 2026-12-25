// Maths text, figures and the touch figures ("labs").
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hasHeb = s => /[\u0590-\u05FF]/.test(s);
const tex = s => '<bdi class="m" dir="ltr">' + esc(s)
  .replace(/\\f\{([^{}]*)\}\{([^{}]*)\}/g, '<span class="f"><span>$1</span><span>$2</span></span>')
  .replace(/\\r\{([^{}]*)\}/g, '√<span class="r">$1</span>')
  .replace(/\^(\d+|[a-z])/g, '<sup>$1</sup>')
  .replace(/(<[^>]*>)|([a-z])/g, (_, tag, c) => tag || '<i>' + c + '</i>') + '</bdi>';
const say = s => String(s).split('$').map((p, i) => i % 2 ? tex(p) : esc(p)).join('');
let pencil = false; // true once an Apple Pencil was used: touches are then ignored while drawing
const $ = (s, r = document) => r.querySelector(s);
const neat = n => String(+n.toFixed(1));
const root = n => { const r = Math.sqrt(n); return Number.isInteger(r) ? '= ' + r : '≈ ' + r.toFixed(1); };

const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 20}" text-anchor="${o.a || 'middle'}" dominant-baseline="middle"${o.i ? ' font-style="italic"' : ''}${hasHeb(t) ? ' direction="rtl"' : ''}${o.c ? ` style="fill:${o.c}"` : ''}>${esc(t)}</text>`;
const poly = (p, fill, x = '') => `<polygon points="${p.map(q => q.map(v => +v.toFixed(1)).join()).join(' ')}" fill="${fill}" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round" ${x}/>`;
const line = (x1, y1, x2, y2, x = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-width="2" ${x}/>`;
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const lab1 = t => ({ i: /^[a-z]$/.test(t) });

const FIG = {}; // more figure types are added in more.js
// Labelled static figures for examples and exercises
function figure(f) {
  if (FIG[f.t]) return FIG[f.t](f);
  const W = 340, H = 220, l = f.l || {};
  if (f.t === 'tri') {
    const k = Math.min(230 / f.a, 140 / f.b), x = 60, y = 180, X = x + f.a * k, Y = y - f.b * k;
    return svg(W, H, poly([[x, y], [X, y], [x, Y]], 'var(--b1)') + `<path d="M${x + 16} ${y}v-16h-16" fill="none" stroke="var(--ink)" stroke-width="2"/>`
      + T((x + X) / 2, y + 22, l.a, lab1(l.a)) + T(x - 22, (y + Y) / 2, l.b, lab1(l.b)) + T((x + X) / 2 + 16, (y + Y) / 2 - 16, l.c, lab1(l.c)), 'משולש ישר זווית');
  }
  const k = Math.min(230 / f.a, 130 / f.h), x = (W - f.a * k) / 2, y = 178, t = y - f.h * k;
  const A = [x, y], B = [x + f.a * k, y], D = [x + f.x * k, t], C = [D[0] + f.b * k, t];
  let s = poly([A, B, C, D], 'var(--b1)');
  const legX = f.a - f.x - f.b;
  if (l.h) { const hx = f.x ? D[0] : D[0] + 26; s += line(hx, t, hx, y, 'stroke-dasharray="6 5"') + (f.x ? `<path d="M${hx + 11} ${y}v-11h-11" fill="none" stroke="var(--ink)" stroke-width="2"/>` : '') + T(hx + (l.h.length > 2 ? 24 : 14), (t + y) / 2, l.h, { ...lab1(l.h), a: 'middle' }); }
  if (l.a) s += T((A[0] + B[0]) / 2, y + 20, l.a, lab1(l.a));
  if (l.b) s += T((C[0] + D[0]) / 2, t - 16, l.b, lab1(l.b));
  if (l.d) s += T((A[0] + D[0]) / 2 - 24, (t + y) / 2 - 4, l.d, lab1(l.d));
  if (l.c) s += T((B[0] + C[0]) / 2 + 24, (t + y) / 2 - 4, l.c, lab1(l.c));
  if (f.n) s += T(A[0] - 14, y + 10, 'A') + T(B[0] + 14, y + 10, 'B') + T(C[0] + 14, t - 10, 'C') + T(D[0] - 14, t - 10, 'D');
  if (l.A) s += T(A[0] + (f.x ? 44 : 24), y - 14, l.A, { s: 17 });
  if (l.B) s += T(B[0] - (legX > 1 ? 42 : 24), y - 14, l.B, { s: 17 });
  if (l.C) s += T(C[0] - 14, t + 18, l.C, { s: 17 });
  if (l.D) s += T(D[0] + 16, t + 18, l.D, { s: 17 });
  return svg(W, H, s, 'טרפז');
}

const slider = (id, name, min, max, v) => `<label for="${id}"><span dir="ltr" style="text-align:right">${say('$' + name + '$')} = <output id="${id}-v">${v}</output></span><input type="range" id="${id}" min="${min}" max="${max}" value="${v}"></label>`;
const val = id => { const n = +$('#' + id).value; $('#' + id + '-v').textContent = n; return n; };
const press = (box, b) => box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));

const LABS = {
  factor(el) {
    el.innerHTML = `<div id="pic"></div><p class="out" id="out" aria-live="polite"></p><div class="sl">${slider('la', 'a', 1, 6, 4)}${slider('lb', 'b', 1, 8, 5)}${slider('lc', 'c', 1, 8, 3)}</div>`;
    const draw = () => {
      const a = val('la'), b = val('lb'), c = val('lc'), k = 36, x = 60, y = 34, X = x + b * k;
      let s = `<rect x="${x}" y="${y}" width="${b * k}" height="${a * k}" fill="var(--b1)"/><rect x="${X}" y="${y}" width="${c * k}" height="${a * k}" fill="var(--pink)"/>`;
      for (let i = 0; i <= b + c; i++) s += line(x + i * k, y, x + i * k, y + a * k, i === 0 || i === b || i === b + c ? 'style="stroke-width:3"' : 'opacity=".25"');
      for (let i = 0; i <= a; i++) s += line(x, y + i * k, x + (b + c) * k, y + i * k, i === 0 || i === a ? 'style="stroke-width:3"' : 'opacity=".25"');
      s += T(x + b * k / 2, 16, 'b = ' + b) + T(X + c * k / 2, 16, 'c = ' + c) + T(x - 8, y + a * k / 2, 'a = ' + a, { a: 'end', s: 18 });
      $('#pic').innerHTML = svg(660, 262, s, 'שני מלבנים צמודים באותו גובה');
      $('#out').innerHTML = tex(`${a} · ${b} + ${a} · ${c} = ${a}(${b} + ${c}) = ${a * (b + c)}`);
    };
    el.oninput = draw; draw();
  },

  square(el) {
    el.innerHTML = `<div class="row" id="modes"><button data-m="0" aria-pressed="true">${tex('(a + b)^2')}</button><button data-m="1" aria-pressed="false">${tex('(a − b)^2')}</button><button data-m="2" aria-pressed="false">${tex('a^2 − b^2')}</button></div><div id="pic"></div><p class="out" id="out" aria-live="polite"></p><div class="row"><button id="cut" hidden>גזרו והזיזו את החלק הוורוד</button></div><div class="sl">${slider('la', 'a', 4, 9, 7)}${slider('lb', 'b', 1, 3, 3)}</div>`;
    let m = 0, moved = false;
    const R = (x, y, w, h, f, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="var(--ink)" stroke-width="2.5"/>` + (t ? T(x + w / 2, y + h / 2, t, { c: f === 'var(--mark)' ? '#14173a' : '', s: Math.min(w, h) < 40 ? 16 : 22 }) : '');
    const draw = () => {
      const a = val('la'), b = val('lb'), k = 25, x = 200, y = 30; let s, o;
      if (m === 0) {
        s = R(x, y, a * k, a * k, 'var(--b1)', 'a²') + R(x + a * k, y, b * k, a * k, 'var(--pink)', 'ab') + R(x, y + a * k, a * k, b * k, 'var(--pink)', 'ab') + R(x + a * k, y + a * k, b * k, b * k, 'var(--mark)', 'b²')
          + T(x + a * k / 2, 14, 'a', { i: 1 }) + T(x + (a + b / 2) * k, 14, 'b', { i: 1 }) + T(x - 16, y + a * k / 2, 'a', { i: 1 }) + T(x - 16, y + (a + b / 2) * k, 'b', { i: 1 });
        o = tex(`(${a} + ${b})^2 = ${a}^2 + 2 · ${a} · ${b} + ${b}^2 = ${a * a} + ${2 * a * b} + ${b * b} = ${(a + b) ** 2}`);
      } else if (m === 1) {
        const c = a - b;
        s = R(x, y, c * k, c * k, 'var(--b1)', c > 2 ? '(a − b)²' : '') + R(x + c * k, y, b * k, c * k, 'var(--pink)') + R(x, y + c * k, c * k, b * k, 'var(--pink)') + R(x + c * k, y + c * k, b * k, b * k, 'var(--mark)', 'b²')
          + T(x + a * k + 18, y + a * k / 2, 'a', { i: 1 }) + T(x + c * k / 2, 14, 'a − b', { i: 1 }) + T(x + (c + b / 2) * k, 14, 'b', { i: 1 });
        o = tex(`(${a} − ${b})^2 = ${a}^2 − 2 · ${a} · ${b} + ${b}^2 = ${a * a} − ${2 * a * b} + ${b * b} = ${c * c}`) + '<br>כל רצועה בשטח ' + tex('ab') + ' כוללת גם את הפינה הצהובה. הפינה הוחסרה פעמיים, ולכן מוסיפים ' + tex('b^2') + ' פעם אחת.';
      } else {
        const c = a - b;
        s = R(x, y, a * k, c * k, 'var(--b1)') + T(x - 34, y + c * k / 2, 'a − b', { i: 1 });
        if (moved) s += R(x + a * k, y, b * k, c * k, 'var(--pink)') + T(x + a * k / 2, 14, 'a', { i: 1 }) + T(x + (a + b / 2) * k, 14, 'b', { i: 1 });
        else s += R(x, y + c * k, c * k, b * k, 'var(--pink)') + `<rect x="${x + c * k}" y="${y + c * k}" width="${b * k}" height="${b * k}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5"/>` + T(x + (c + b / 2) * k, y + (c + b / 2) * k, 'b²', { s: 18 }) + T(x + a * k / 2, 14, 'a', { i: 1 }) + T(x - 16, y + (c + b / 2) * k, 'b', { i: 1 });
        o = tex(`${a}^2 − ${b}^2 = (${a} + ${b})(${a} − ${b}) = ${a + b} · ${c} = ${a * a - b * b}`);
      }
      $('#pic').innerHTML = svg(660, 340, s, 'ריבוע מחולק לחלקים לפי הנוסחה'); $('#out').innerHTML = o;
      $('#cut').hidden = m !== 2; $('#cut').textContent = moved ? 'החזירו למקום' : 'גזרו והזיזו את החלק הוורוד';
    };
    $('#modes').onclick = e => { const b = e.target.closest('button'); if (!b) return; m = +b.dataset.m; press($('#modes'), b); draw(); };
    $('#cut').onclick = () => { moved = !moved; draw(); };
    el.oninput = draw; draw();
  },

  pairs(el) {
    const L = [[7, 12], [-8, 15], [2, -24], [-3, -18]], sg = n => n < 0 ? '−' + -n : '' + n;
    const tri = (b, c) => `x^2 ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, fac = n => `(x ${n < 0 ? '−' : '+'} ${Math.abs(n)})`;
    el.innerHTML = `<div class="row" id="modes">${L.map((t, i) => `<button data-i="${i}" aria-pressed="${!i}">${tex(tri(...t))}</button>`).join('')}</div><p id="ask" style="margin:0"></p><div class="row" id="prs"></div><p class="out" id="out" aria-live="polite"></p>`;
    const show = i => {
      const [b, c] = L[i], n = Math.abs(c), P = [];
      for (let d = 1; d * d <= n; d++) if (n % d === 0) P.push(...(c > 0 ? [[d, n / d], [-d, -n / d]] : [[-d, n / d], [d, -n / d]]));
      $('#ask').innerHTML = 'מחפשים מכפלה ' + tex(sg(c)) + ' וסכום ' + tex(sg(b));
      $('#prs').innerHTML = P.map(p => `<button data-p="${p}" aria-pressed="false">${tex(sg(p[0]) + ' , ' + sg(p[1]))}</button>`).join('');
      $('#out').textContent = 'הקישו על זוג.';
      $('#prs').onclick = e => {
        const k = e.target.closest('button'); if (!k) return; press($('#prs'), k);
        const [p, q] = k.dataset.p.split(',').map(Number), w = v => v < 0 ? `(${sg(v)})` : v, ok = p + q === b;
        $('#out').innerHTML = tex(`${w(p)} · ${w(q)} = ${sg(c)}`) + ' , ' + tex(`${sg(p)} + ${w(q)} = ${sg(p + q)}`) + '<br>' + (ok ? '<b class="ok">זה הזוג.</b> ' + tex(`${tri(b, c)} = ${fac(p)}${fac(q)}`) : 'הסכום אינו ' + tex(sg(b)) + '. נסו זוג אחר.');
      };
    };
    $('#modes').onclick = e => { const b = e.target.closest('button'); if (b) { press($('#modes'), b); show(+b.dataset.i); } };
    show(0);
  },

  trap(el) {
    el.innerHTML = `<div class="row" id="modes"><button data-t="4,11,8">טרפז כללי</button><button data-t="3,11,7">שווה שוקיים</button><button data-t="0,8,7">ישר זווית</button></div><svg id="tz" viewBox="0 0 660 330" role="group" aria-label="טרפז שאפשר לגרור"></svg><p class="out" id="out" aria-live="polite"></p>`;
    const k = 36, ox = 76, oy = 292, a = 14, S = $('#tz'); let d = 4, c = 11, h = 7, drag = null;
    const deg = (u, v) => Math.round(Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI);
    const draw = () => {
      const X = v => ox + v * k, Y = v => oy - v * k, A = deg([1, 0], [d, h]), B = deg([-1, 0], [c - a, h]), D = 180 - A, C = 180 - B;
      const par = c - d === a, iso = !par && d === a - c, right = !par && (d === 0 || c === a);
      let g = ''; for (let i = 0; i <= a; i++) g += line(X(i), 20, X(i), oy, 'opacity=".1"'); for (let i = 0; i <= 7; i++) g += line(ox, Y(i), X(a), Y(i), 'opacity=".1"');
      const H = (n, x) => `<g class="h" data-h="${n}" tabindex="0" role="button" aria-label="קודקוד ${n}, אפשר להזיז במקשי החצים"><circle cx="${X(x)}" cy="${Y(h)}" r="30" fill="transparent"/><circle cx="${X(x)}" cy="${Y(h)}" r="13" fill="var(--mark)" stroke="#14173a" stroke-width="2.5"/></g>`;
      const f = document.activeElement?.dataset?.h;
      S.innerHTML = g + poly([[X(0), oy], [X(a), oy], [X(c), Y(h)], [X(d), Y(h)]], 'var(--b1)', 'fill-opacity=".85"')
        + line(X(0), oy, X(c), Y(h), 'stroke-dasharray="7 6" opacity=".6"') + line(X(a), oy, X(d), Y(h), 'stroke-dasharray="7 6" opacity=".6"')
        + T(X(0) - 18, oy + 14, 'A') + T(X(a) + 18, oy + 14, 'B') + T(X(c) + 28, Y(h) - 14, 'C') + T(X(d) - 28, Y(h) - 14, 'D')
        + T(X(0) - 38, oy - 14, A + '°', { s: 19 }) + T(X(a) + 38, oy - 14, B + '°', { s: 19 }) + T(X(c) + 46, Y(h) + 14, C + '°', { s: 19 }) + T(X(d) - 46, Y(h) + 14, D + '°', { s: 19 }) + H('D', d) + H('C', c);
      if (f) $(`[data-h=${f}]`, S)?.focus();
      const ac = Math.hypot(c, h), bd = Math.hypot(a - d, h);
      $('#out').innerHTML = `<b>${par ? 'זוהי מקבילית, לא טרפז: שני זוגות של צלעות מקבילות.' : iso ? 'טרפז שווה שוקיים.' : right ? 'טרפז ישר זווית.' : 'טרפז כללי.'}</b><br>` + tex(`∠A + ∠D = ${A}° + ${D}° = 180°`) + '<br>אלכסונים: ' + tex(`AC ≈ ${neat(ac)}`) + ' , ' + tex(`BD ≈ ${neat(bd)}`);
    };
    const put = (n, x, y) => { h = Math.max(3, Math.min(7, y)); if (n === 'D') d = Math.max(0, Math.min(c - 2, x)); else c = Math.max(d + 2, Math.min(a, x)); draw(); };
    S.addEventListener('pointerdown', e => { const t = e.target.closest('.h'); if (t) { drag = t.dataset.h; S.setPointerCapture(e.pointerId); e.preventDefault(); } });
    S.addEventListener('touchstart', e => { if (e.target.closest('.h')) e.preventDefault(); }, { passive: false });
    S.addEventListener('pointermove', e => { if (!drag) return; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(S.getScreenCTM().inverse()); const x = Math.round((p.x - ox) / k), y = Math.round((oy - p.y) / k); if (x !== (drag === 'D' ? d : c) || y !== h) put(drag, x, y); });
    for (const t of ['pointerup', 'pointercancel']) S.addEventListener(t, () => drag = null);
    S.addEventListener('keydown', e => { const n = e.target.dataset?.h, v = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (n && v) { e.preventDefault(); put(n, (n === 'D' ? d : c) + v[0], h + v[1]); } });
    $('#modes').onclick = e => { const b = e.target.closest('button'); if (b) { [d, c, h] = b.dataset.t.split(',').map(Number); h = Math.min(h, 7); draw(); } };
    draw();
  },

  pyth(el) {
    el.innerHTML = `<div id="pic"></div><p class="out" id="out" aria-live="polite"></p><div class="sl">${slider('la', 'a', 2, 12, 4)}${slider('lb', 'b', 2, 12, 3)}</div>`;
    const draw = () => { const a = val('la'), b = val('lb'); $('#pic').innerHTML = pythPic(a, b); $('#out').innerHTML = tex(`${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${a * a + b * b}`) + ' , ' + tex(`c = \\r{${a * a + b * b}} ${root(a * a + b * b)}`); };
    el.oninput = draw; draw();
  },

  area(el) {
    el.innerHTML = `<div id="pic"></div><p class="out" id="out" aria-live="polite"></p><div class="row"><button id="cut" aria-pressed="false">הוסיפו עותק הפוך</button></div><div class="sl">${slider('la', 'a', 6, 12, 10)}${slider('lb', 'b', 1, 11, 4)}${slider('lh', 'h', 2, 8, 4)}</div>`;
    let two = false;
    const draw = () => {
      const a = val('la'); if (+$('#lb').value > a - 1) $('#lb').value = a - 1;
      const b = val('lb'), h = val('lh'), k = 25, d = (a - b) / 2, x = two ? 40 : 180, y = 246, p = (u, v) => [x + u * k, y - v * k];
      let s = poly([p(0, 0), p(a, 0), p(a - d, h), p(d, h)], 'var(--b1)') + line(...p(d, 0), ...p(d, h), 'stroke-dasharray="6 5"') + T(p(d, 0)[0] + 16, p(0, h / 2)[1], 'h', { i: 1 }) + T(p(a / 2, 0)[0], y + 20, 'a = ' + a) + T(p(a / 2, 0)[0], p(0, h)[1] - 15, 'b = ' + b);
      if (two) s += poly([p(a, 0), p(a + b, 0), p(a + b + d, h), p(a - d, h)], 'var(--pink)') + T(p(a + b / 2, 0)[0], y + 20, 'b = ' + b) + T(p(b + d + a / 2, 0)[0], p(0, h)[1] - 15, 'a = ' + a);
      $('#pic').innerHTML = svg(660, 280, s, two ? 'טרפז ועותק הפוך שלו יוצרים מקבילית' : 'טרפז שווה שוקיים');
      const L = d * d + h * h, r = Math.sqrt(L), e = Number.isInteger(r);
      $('#out').innerHTML = (two ? 'שטח המקבילית: ' + tex(`(${a} + ${b}) · ${h} = ${(a + b) * h}`) + '<br>' : '') + 'שטח הטרפז: ' + tex(`S = \\f{(${a} + ${b}) · ${h}}{2} = ${(a + b) * h / 2}`)
        + '<br>שוק לפי פיתגורס: ' + tex(`\\r{${h}^2 + ${d}^2} ${root(L)}`) + ' , היקף: ' + tex(`P ${e ? '=' : '≈'} ${neat(a + b + 2 * r)}`);
    };
    $('#cut').onclick = e => { two = !two; e.currentTarget.setAttribute('aria-pressed', two); draw(); };
    el.oninput = draw; draw();
  }
};

function pythPic(a, b, hero) {
  const W = 660, H = hero ? 560 : 430, k = Math.min((W - 40) / (a + 2 * b), (H - 30) / (2 * a + b)), ox = (W - (a + 2 * b) * k) / 2 + b * k, oy = (H - (2 * a + b) * k) / 2 + (a + b) * k;
  const p = (x, y) => [ox + x * k, oy - y * k], c = [(a + b) / 2, (a + b) / 2], n = Math.max(17, Math.min(34, k * Math.min(a, b) / 3));
  const ink = hero ? '#14173a' : '', C = hero ? ['#ffc9d6', '#b9c3ff', '#ffe14d', '#fff'] : ['var(--pink)', 'var(--b1)', 'var(--mark)', 'var(--card)'];
  return svg(W, H, poly([p(0, 0), p(a, 0), p(a, -a), p(0, -a)], C[0]) + poly([p(0, 0), p(0, b), p(-b, b), p(-b, 0)], C[1]) + poly([p(a, 0), p(a + b, a), p(b, a + b), p(0, b)], C[2]) + poly([p(0, 0), p(a, 0), p(0, b)], C[3])
    + T(...p(a / 2, -a / 2), hero ? 'a²' : a * a, { s: n, c: ink }) + T(...p(-b / 2, b / 2), hero ? 'b²' : b * b, { s: n, c: ink }) + T(...p(...c), hero ? 'c²' : a * a + b * b, { s: n, c: '#14173a' }), 'משולש ישר זווית וריבועים על שלוש צלעותיו');
}
