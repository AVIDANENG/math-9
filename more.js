// Class-level question types: matching columns, filling in blanks, choosing the reason for each proof step.
// Loaded after draw.js. New exercises are appended, so results already saved keep their place.
MIN.euc2 = ['אוקלידס, יסודות, ספר א, משפטים 5, 6, 13, 15, 27–29, 32 (מהדורת D. E. Joyce)', MIN.euc[1]];

const ADD = {
  'short-multiplication': [
    { k: 'match', q: 'חברו בקו כל ביטוי לפירוק השווה לו.', A: ['25y^2 − 4', '25y^2 − 20y + 4', '25y^2 + 20y + 4', '4y^2 − 25'], B: ['(5y + 2)^2', '(2y + 5)(2y − 5)', '(5y + 2)(5y − 2)', '(5y − 2)^2'], a: [2, 3, 0, 1], h: 'שני איברים עם מינוס ביניהם הם הפרש ריבועים. בשלושה איברים, הסימן של האיבר האמצעי קובע את הנוסחה.', s: '$25y^2 − 4 = (5y + 2)(5y − 2)$, $25y^2 − 20y + 4 = (5y − 2)^2$, $25y^2 + 20y + 4 = (5y + 2)^2$, $4y^2 − 25 = (2y + 5)(2y − 5)$' },
    { k: 'fill', v: 'a', q: 'השלימו את החסר כך שיתקבל שוויון.', t: 'a^2 − 81 = (□ + □)(□ − □)', w: ['a', '9', 'a', '9'], h: 'המספר 81 הוא $9^2$.', s: '$a^2 − 81 = (a + 9)(a − 9)$' },
    { k: 'fill', v: 'a', q: 'השלימו את החסר כך שיתקבל שוויון.', t: '49 − 4a^2 = (□ − □)(□ + □)', w: ['7', '2a', '7', '2a'], h: '$4a^2 = (2a)^2$', s: '$49 − 4a^2 = 7^2 − (2a)^2 = (7 − 2a)(7 + 2a)$' },
    { k: 'fill', v: 'a', q: 'השלימו את החסר כך שיתקבל שוויון.', t: 'a^2 + □ + 36 = (□ + □)^2', w: ['12a', 'a', '6'], h: 'האיבר האמצעי הוא פעמיים המכפלה של שני האיברים שבסוגריים.', s: '$a^2 + 12a + 36 = (a + 6)^2$' },
    { k: 'fill', v: 'ab', q: 'השלימו את החסר כך שיתקבל שוויון.', t: '9a^2 − 30ab + □ = (□ − □)^2', w: ['25b²', '3a', '5b'], h: 'האיבר הראשון הוא $(3a)^2$, ולכן $30ab = 2 · 3a · 5b$.', s: '$9a^2 − 30ab + 25b^2 = (3a − 5b)^2$' },
    { k: 'fill', v: 'a', q: 'השלימו את החסר כך שיתקבל שוויון.', t: '□ + 40a + □ = (4a + □)^2', w: ['16a²', '25', '5'], h: 'מצאו קודם את המספר שבסוגריים: $2 · 4a · □ = 40a$.', s: '$16a^2 + 40a + 25 = (4a + 5)^2$' },
    { k: 'num', q: 'חשבו בלי מחשבון: $37^2 − 33^2$', a: '280', h: 'הפרש ריבועים: סכום כפול הפרש.', s: '$37^2 − 33^2 = (37 + 33)(37 − 33) = 70 · 4 = 280$' },
    { k: 'num', q: 'חשבו בלי מחשבון: $17^2 + 2 · 17 · 3 + 3^2$', a: '400', h: 'זהו ריבוע של סכום.', s: '$(17 + 3)^2 = 20^2 = 400$' },
    { k: 'num', q: 'חשבו בלי מחשבון: $45^2 − 2 · 45 · 15 + 15^2$', a: '900', h: 'זהו ריבוע של הפרש.', s: '$(45 − 15)^2 = 30^2 = 900$' }
  ],
  trinomial: [
    { k: 'match', q: 'חברו בקו כל טרינום לפירוק השווה לו.', A: ['x^2 + 5x − 24', 'x^2 − 5x − 24', 'x^2 + 11x + 24', 'x^2 − 11x + 24'], B: ['(x − 3)(x − 8)', '(x + 8)(x − 3)', '(x + 3)(x − 8)', '(x + 3)(x + 8)'], a: [1, 2, 3, 0], h: 'בכולם המספרים הם 3 ו־8. רק הסימנים משתנים.', s: '$x^2 + 5x − 24 = (x + 8)(x − 3)$, $x^2 − 5x − 24 = (x + 3)(x − 8)$, $x^2 + 11x + 24 = (x + 3)(x + 8)$, $x^2 − 11x + 24 = (x − 3)(x − 8)$' },
    { k: 'fill', v: 'x', q: 'השלימו את החסר כך שיתקבל שוויון.', t: 'x^2 − □ − 28 = (x − 7)(x + 4)', w: ['3x'], h: 'חברו את שני המספרים: $−7 + 4$.', s: '$x^2 − 3x − 28 = (x − 7)(x + 4)$' },
    { k: 'fill', v: 'y', q: 'השלימו את החסר כך שיתקבל שוויון.', t: 'y^2 + □ + □ = (y + 3)(y + 9)', w: ['12y', '27'], h: 'סכום המספרים הוא המקדם של $y$, ומכפלתם היא המספר החופשי.', s: '$y^2 + 12y + 27 = (y + 3)(y + 9)$' },
    { k: 'fill', v: 'b', q: 'השלימו את החסר כך שיתקבל שוויון.', t: 'b^2 + □ − 20 = (□ − 4)(□ + 5)', w: ['b', 'b', 'b'], h: '$−4 + 5 = 1$', s: '$b^2 + b − 20 = (b − 4)(b + 5)$' },
    { k: 'fill', v: 'c', q: 'השלימו את החסר כך שיתקבל שוויון.', t: '□ + □ − □ = (c − 5)(c + 9)', w: ['c²', '4c', '45'], h: 'פתחו את הסוגריים וכנסו איברים דומים.', s: '$c^2 + 4c − 45 = (c − 5)(c + 9)$' },
    { k: 'factor', q: 'פרקו לגורמים: $x^2 + 16x + 63$', a: '(x+7)(x+9)', h: 'חפשו מכפלה 63 וסכום 16.', s: '$7 · 9 = 63$, $7 + 9 = 16$, ולכן $(x + 7)(x + 9)$' },
    { k: 'factor', q: 'פרקו לגורמים: $x^2 + 6x − 40$', a: '(x+10)(x-4)', h: 'המכפלה שלילית, ולכן הסימנים שונים.', s: '$10 · (−4) = −40$, $10 − 4 = 6$, ולכן $(x + 10)(x − 4)$', trap: ['(x-10)(x+4)', 'המספרים נכונים. החליפו בין הסימנים.'] },
    { k: 'factor', q: 'סדרו את הטרינום ופרקו לגורמים: $−9x + 20 + x^2$', a: '(x-4)(x-5)', h: 'קודם כתבו $x^2 − 9x + 20$.', s: '$x^2 − 9x + 20 = (x − 4)(x − 5)$' },
    { k: 'factor', q: 'שטח המלבן הוא $x^2 + 13x + 36$. כתבו אותו כמכפלה של שני ביטויים שיכולים להיות אורכי הצלעות.', fig: { t: 'rect', l: 'x² + 13x + 36' }, a: '(x+4)(x+9)', h: 'שטח מלבן הוא מכפלת הצלעות, ולכן מפרקים את הטרינום.', s: '$x^2 + 13x + 36 = (x + 4)(x + 9)$, ולכן הצלעות יכולות להיות $x + 4$ ו־$x + 9$' },
    { k: 'num', q: 'מה שטח המלבן מהתרגיל הקודם, $x^2 + 13x + 36$, כאשר $x = 5$?', a: '126', h: 'אפשר להציב בצלעות: $x + 4$ ו־$x + 9$.', s: '$(5 + 4)(5 + 9) = 9 · 14 = 126$' }
  ]
};

const WHY = ['נתון', 'זוויות הבסיס במשולש שווה שוקיים שוות', 'סכום הזוויות במשולש הוא 180°', 'שתי זוויות ששוות לאותו גודל שוות זו לזו', 'זוויות מתחלפות שוות, ולכן הישרים מקבילים', 'זוויות מתאימות שוות, ולכן הישרים מקבילים', 'סכום זוויות חד־צדדיות הוא 180°, ולכן הישרים מקבילים'];

LESSONS.splice(3, 0, { id: 'parallel-lines', name: 'ישרים מקבילים וזוויות', sub: 'זוויות מתאימות, מתחלפות וחד־צדדיות',
  intro: 'כשישר חותך שני ישרים נוצרות שמונה זוויות. אם שני הישרים מקבילים, מספיק לדעת זווית אחת כדי למצוא את כל השאר.',
  fig: { t: 'par', th: 0, A: 62, L: [['a', '++', '1'], ['a', '-+', '2'], ['a', '--', '3'], ['a', '+-', '4'], ['b', '++', '5'], ['b', '-+', '6'], ['b', '--', '7'], ['b', '+-', '8']] },
  rule: [['$∠1 = ∠5$', 'זוויות מתאימות בין ישרים מקבילים שוות זו לזו'], ['$∠3 = ∠5$', 'זוויות מתחלפות בין ישרים מקבילים שוות זו לזו'], ['$∠4 + ∠5 = 180°$', 'סכום זוויות חד־צדדיות בין ישרים מקבילים']],
  facts: ['זה נכון גם להפך: אם זוויות מתאימות שוות, או מתחלפות שוות, או שסכום חד־צדדיות הוא 180°, אז הישרים מקבילים.', 'זוויות קודקודיות שוות: $∠1 = ∠3$. סכום זוויות צמודות הוא 180°: $∠1 + ∠2 = 180°$.', 'סכום הזוויות במשולש הוא 180°.', 'במשולש שווה שוקיים זוויות הבסיס שוות. גם להפך: משולש ששתי זוויות בו שוות הוא שווה שוקיים.'],
  lab: 'par', labT: 'שני ישרים וישר חותך', labP: 'בחרו זוג זוויות והזיזו את הישר החותך. אחר כך סובבו את הישר $b$ וראו מה קורה כשהישרים כבר לא מקבילים.',
  ex: [
    { t: 'מוצאים את כל הזוויות', q: 'נתון $a ∥ b$ וזווית אחת של 70°. מצאו את $α$ ואת $β$.', fig: { t: 'par', th: 0, A: 70, L: [['a', '++', '70°'], ['b', '++', 'α'], ['b', '-+', 'β']] }, s: [['זוויות מתאימות שוות', '$α = 70°$'], ['זוויות צמודות', '$β = 180° − 70° = 110°$']] },
    { t: 'משוואה עם זוויות', q: 'נתון $a ∥ b$. שתי זוויות מתחלפות הן $5x − 30°$ ו־$3x + 10°$. מצאו את $x$.', s: [['זוויות מתחלפות שוות', '$5x − 30 = 3x + 10$'], ['פותרים', '$2x = 40$, $x = 20°$'], ['בדיקה: גודל כל זווית', '$5 · 20 − 30 = 70°$, $3 · 20 + 10 = 70°$']] },
    { t: 'האם הישרים מקבילים?', q: 'שתי זוויות חד־צדדיות הן $75°$ ו־$100°$. האם הישרים מקבילים?', s: [['מחברים', '$75° + 100° = 175°$'], ['הסכום אינו 180°', 'הישרים אינם מקבילים']] },
    { t: 'הוכחה קצרה', q: 'במשולש $ABC$ נתון $AB = AC$ ו־$∠B = 55°$. דרך $A$ עובר ישר $AE$, ו־$∠EAC = 55°$. הוכיחו: $AE ∥ BC$.', fig: { t: 'geo', P: { A: [5, 7.14], B: [0, 0], C: [10, 0], E: [12, 7.14] }, S: ['AB', 'BC', 'CA', 'AE'], G: [['CBA', '55°'], ['EAC', '55°']] }, s: [['זוויות הבסיס במשולש שווה שוקיים שוות', '$∠C = ∠B = 55°$'], ['שתי הזוויות שוות ל־55°', '$∠C = ∠EAC$'], ['זוויות מתחלפות שוות, ולכן הישרים מקבילים', '$AE ∥ BC$']] }
  ],
  warn: ['קודם בודקים שהישרים מקבילים', 'השוויון בין זוויות מתאימות או מתחלפות נכון רק כשהישרים מקבילים. אם זה לא נתון, צריך להוכיח את זה, ולא להסתמך על הסרטוט.'],
  pr: [
    { k: 'fill', q: 'נתון $a ∥ b$. מצאו את הזוויות.', fig: { t: 'par', th: 0, A: 64, L: [['a', '++', '64°'], ['a', '--', 'β'], ['b', '++', 'γ'], ['b', '-+', 'α']] }, t: 'α = □°, β = □°, γ = □°', a: ['116', '64', '64'], h: 'התחילו מ־$β$, שהיא קודקודית לזווית הנתונה.', s: '$β = 64°$ (קודקודיות), $γ = 64°$ (מתאימות), $α = 180° − 64° = 116°$ (צמודה ל־$γ$)' },
    { k: 'fill', q: 'נתון $a ∥ b$. מצאו את הזוויות.', fig: { t: 'par', th: 24, A: 73, L: [['a', '+-', '107°'], ['a', '-+', 'β'], ['b', '--', 'α'], ['b', '+-', 'γ']] }, t: 'α = □°, β = □°, γ = □°', a: ['73', '107', '107'], h: 'הזווית $γ$ מתאימה לזווית הנתונה.', s: '$γ = 107°$ (מתאימות), $β = 107°$ (קודקודיות), $α = 180° − 107° = 73°$ (צמודה ל־$γ$)' },
    { k: 'num', u: '°', q: 'נתון $a ∥ b$. כמה מעלות ב־$x$?', fig: { t: 'par', th: 0, A: 120, L: [['a', '++', '3x'], ['b', '-+', 'x + 20°']] }, a: '40', h: 'הזווית שמתאימה ל־$3x$ צמודה ל־$x + 20°$.', s: '$3x + x + 20 = 180$, כלומר $4x = 160$ ולכן $x = 40°$' },
    { k: 'num', u: '°', q: 'נתון $a ∥ b$. כמה מעלות ב־$x$?', fig: { t: 'par', th: -12, A: 69, L: [['a', '--', '3x − 12°'], ['b', '++', '2x + 15°']] }, a: '27', h: 'אלה זוויות מתחלפות.', s: '$3x − 12 = 2x + 15$, ולכן $x = 27°$. כל אחת מהזוויות היא $69°$' },
    { k: 'pick', q: 'האם $a ∥ b$?', fig: { t: 'par', th: 0, A: 38, L: [['a', '--', '38°'], ['b', '+-', '142°']] }, o: ['כן', 'לא'], a: 0, h: 'מצאו את הזווית הצמודה ל־$142°$.', s: 'כן. הזווית הצמודה ל־$142°$, מימין ומעל הישר $b$, היא $180° − 142° = 38°$. היא מתחלפת לזווית של $38°$ שליד $a$ ושווה לה.' },
    { k: 'pick', q: 'האם $a ∥ b$?', fig: { t: 'par', th: 0, A: 97, Ab: 83, L: [['a', '++', '97°'], ['b', '-+', '97°']] }, o: ['כן', 'לא'], a: 1, h: 'שתי הזוויות שוות, אבל האם הן מתאימות או מתחלפות?', s: 'לא. הזווית המתאימה ל־$97°$ היא $180° − 97° = 83°$, והיא אינה שווה ל־$97°$.' },
    { k: 'fill', q: 'במשולש $ABC$ נתון $AB = AC$, $∠A = 48°$ ו־$DE ∥ BC$. מצאו את הזוויות.', fig: { t: 'geo', P: { A: [4.45, 10], B: [0, 0], C: [8.9, 0], D: [2.45, 5.5], E: [6.45, 5.5] }, S: ['AB', 'BC', 'CA', 'DE'], G: [['BAC', '48°']] }, t: '∠ADE = □°, ∠DEC = □°', a: ['66', '114'], h: 'מצאו קודם את זוויות הבסיס של המשולש $ABC$.', s: '$∠B = ∠C = (180° − 48°) : 2 = 66°$. לכן $∠ADE = ∠B = 66°$ (מתאימות), ו־$∠DEC = 180° − ∠C = 114°$ (חד־צדדיות)' },
    { k: 'fill', q: 'במשולש $ABC$ נתון $∠A = 58°$ ו־$∠B = 47°$. דרך $C$ עובר ישר $CE$ שמקביל ל־$AB$. מצאו את הזוויות.', fig: { t: 'geo', P: { A: [0, 0], B: [10, 0], C: [4.01, 6.42], E: [-2, 6.42] }, S: ['AB', 'BC', 'CA', 'CE'], G: [['BAC', '58°'], ['CBA', '47°']] }, t: '∠ACB = □°, ∠ACE = □°', a: ['75', '58'], h: 'הזווית $∠ACE$ מתחלפת לזווית $∠A$.', s: '$∠ACB = 180° − 58° − 47° = 75°$, ו־$∠ACE = ∠A = 58°$ (מתחלפות)' },
    { k: 'proof', q: 'נתון $AB = BC$, והקטע $AC$ חוצה את הזווית $∠BAD$. הוכיחו: $AD ∥ BC$. בחרו נימוק לכל שלב.', fig: { t: 'geo', P: { A: [0, 0], B: [2.63, 5.39], C: [8.63, 5.39], D: [10, 0] }, S: ['AB', 'BC', 'CA', 'AD'], G: [] }, st: ['∠BAC = ∠BCA', '∠BAC = ∠CAD', '∠BCA = ∠CAD', 'AD ∥ BC'], a: [1, 0, 3, 4], h: 'המשולש $ABC$ שווה שוקיים. הזוויות $∠BCA$ ו־$∠CAD$ נמצאות משני צידי $AC$.', s: '$∠BAC = ∠BCA$ כי אלה זוויות הבסיס במשולש שווה שוקיים. $∠BAC = ∠CAD$ נתון, כי $AC$ חוצה זווית. לכן $∠BCA = ∠CAD$, ואלה זוויות מתחלפות, ולכן $AD ∥ BC$.' },
    { k: 'proof', q: 'במשולש $ABC$ נתון $∠A = 70°$, $∠C = 65°$ ו־$∠DEC = 45°$. הוכיחו: $DE ∥ AB$. בחרו נימוק לכל שלב.', fig: { t: 'geo', P: { A: [0, 0], B: [10, 0], C: [2.67, 7.33], D: [1.2, 3.3], E: [6.7, 3.3] }, S: ['AB', 'BC', 'CA', 'DE'], G: [['BAC', '70°'], ['ACB', '65°'], ['DEC', '45°']] }, st: ['∠B = 180° − 70° − 65° = 45°', '∠DEC = 45°', '∠B = ∠DEC', 'DE ∥ AB'], a: [2, 0, 3, 5], h: 'הזוויות $∠B$ ו־$∠DEC$ נמצאות באותו צד של $BC$, כל אחת ליד ישר אחר.', s: '$∠B = 45°$ לפי סכום הזוויות במשולש. $∠DEC = 45°$ נתון. לכן $∠B = ∠DEC$, ואלה זוויות מתאימות, ולכן $DE ∥ AB$.' },
    { k: 'draw', q: 'סרטטו קטע שעובר דרך הנקודה $C$ ומקביל ל־$AB$.', g: [], l: [[[2, 1], [10, 5]]], n: { A: [2, 1], B: [10, 5], C: [6, 6] }, h: 'בקטע $AB$ מתקדמים 2 משבצות ועולים 1. עשו אותו דבר מהנקודה $C$.', s: 'למשל מ־$C$: 2 משבצות ימינה ו־1 למעלה, או 2 שמאלה ו־1 למטה.',
      c: S => { const E = [...S].map(e => e.split(' ').map(p => p.split(',').map(Number))), C = [6, 6]; if (E.some(([a, b]) => cross([0, 0], [2, 1], a, b))) return no('הקטע לא מקביל ל־$AB$. בדקו כמה משבצות עולים וכמה מתקדמים.'); return E.some(([a, b]) => String(a) === String(C) || String(b) === String(C)) ? (E.every(([a]) => !cross([0, 0], [2, 1], C, a)) ? good : no('סרטטו קטע אחד בלבד.')) : no('הקטע מקביל, אבל הוא לא עובר דרך $C$.'); } }
  ], src: ['g9', 'geo', 'euc2'] });

for (const l of LESSONS) l.pr.push(...ADD[l.id] || []);
const GEN_PAR = () => { const A = 5 * rnd(8, 27) + rnd(1, 3), p = one([['++', A, 'מתאימות שוות'], ['--', A, 'מתאימות שוות, ואחר כך קודקודיות'], ['-+', 180 - A, 'מתאימות שוות, ואחר כך צמודות'], ['+-', 180 - A, 'מתאימות שוות, ואחר כך צמודות']]);
  return { k: 'num', u: '°', q: 'נתון $a ∥ b$. כמה מעלות ב־$α$?', fig: { t: 'par', th: rnd(-3, 3) * 6, A, L: [['a', '++', A + '°'], ['b', p[0], 'α']] }, a: '' + p[1], h: 'מצאו קודם ליד הישר $b$ את הזווית שמתאימה לזווית הנתונה.', s: `זוויות ${p[2]}. לכן $α = ${p[1]}°$` }; };

// ---- Figures ----
const at2 = (p, d, r) => [p[0] + Math.cos(d) * r, p[1] - Math.sin(d) * r], RAD = Math.PI / 180;
function wedge(p, d1, d2, t, col = 'var(--no)') { // arc from direction d1 to d2 (degrees, short way) with a label
  let s = ((d2 - d1) % 360 + 360) % 360; if (s > 180) { [d1, d2] = [d2, d1]; s = 360 - s; }
  const a = at2(p, d1 * RAD, 20), b = at2(p, d2 * RAD, 20), w = Math.max(1, t.length * 4.3), m = (d1 + s / 2) * RAD, r = Math.max(34, Math.min(72, 14 / Math.sin(s / 2 * RAD) + 12)) + Math.abs(Math.cos(m)) * Math.max(0, w - 10), q = at2(p, m, r);
  return `<path d="M${a}A20 20 0 0 0 ${b}" fill="none" stroke="${col}" stroke-width="2.5"/>` + T(q[0].toFixed(1), q[1].toFixed(1), t, { s: 18 });
}
const QD = { '++': [0, 1], '-+': [1, 2], '--': [2, 3], '+-': [3, 4] };
FIG.par = f => {
  const H = 270, ph = f.th + f.A, Ab = f.Ab ?? f.A, g = 66 / Math.max(.5, Math.abs(Math.sin(f.A * RAD))), W = Math.max(360, Math.ceil(2 * (Math.abs(Math.cos(ph * RAD)) * g + 156))), C = [W / 2, 135], Pa = at2(C, ph * RAD, g), Pb = at2(C, ph * RAD, -g), th = { a: f.th, b: ph - Ab }, P = { a: Pa, b: Pb };
  const seg = (p, d, r1, r2) => { const u = at2(p, d * RAD, -r1), v = at2(p, d * RAD, r2); return line(u[0].toFixed(1), u[1].toFixed(1), v[0].toFixed(1), v[1].toFixed(1), 'style="stroke-width:3"'); };
  let s = seg(C, ph, g + 58, g + 58);
  for (const n of ['a', 'b']) { s += seg(P[n], th[n], 125, 125); const e = at2(P[n], th[n] * RAD, -138); s += T(e[0].toFixed(1), e[1].toFixed(1), n, { i: 1, s: 22 }); }
  for (const [n, q, t] of f.L) { const d = [th[n], ph, th[n] + 180, ph + 180, th[n] + 360], [i, j] = QD[q]; s += wedge(P[n], d[i], d[j], t); }
  return svg(W, H, s, 'שני ישרים a ו־b וישר שחותך אותם');
};
FIG.geo = f => {
  const V = Object.values(f.P), x0 = Math.min(...V.map(p => p[0])), x1 = Math.max(...V.map(p => p[0])), y0 = Math.min(...V.map(p => p[1])), y1 = Math.max(...V.map(p => p[1])), k = Math.min(270 / (x1 - x0), 190 / (y1 - y0)), W = 340, H = (y1 - y0) * k + 64;
  const Q = {}; for (const n in f.P) Q[n] = [(W - (x1 - x0) * k) / 2 + (f.P[n][0] - x0) * k, H - 32 - (f.P[n][1] - y0) * k];
  const c = [0, 1].map(i => Object.values(Q).reduce((a, p) => a + p[i], 0) / V.length), dir = (a, b) => Math.atan2(Q[a][1] - Q[b][1], Q[b][0] - Q[a][0]) / RAD;
  let s = f.S.map(([a, b]) => line(...Q[a].map(v => v.toFixed(1)), ...Q[b].map(v => v.toFixed(1)), 'style="stroke-width:3"')).join('');
  for (const [n, t] of f.G) s += wedge(Q[n[1]], dir(n[1], n[0]), dir(n[1], n[2]), t);
  for (const n in Q) { const l = Math.hypot(Q[n][0] - c[0], Q[n][1] - c[1]) || 1; s += T((Q[n][0] + (Q[n][0] - c[0]) / l * 19).toFixed(1), (Q[n][1] + (Q[n][1] - c[1]) / l * 19).toFixed(1), n); }
  return svg(W, H.toFixed(0), s, 'סרטוט לשאלה');
};
FIG.rect = f => svg(340, 150, poly([[40, 20], [300, 20], [300, 130], [40, 130]], 'var(--b1)') + T(170, 76, f.l, { s: 24 }), 'מלבן ששטחו ' + f.l);

LABS.par = el => {
  const M = { 'מתאימות': [['a', '++'], ['b', '++']], 'מתחלפות': [['a', '--'], ['b', '++']], 'חד־צדדיות': [['a', '+-'], ['b', '++']], 'קודקודיות': [['a', '++'], ['a', '--']], 'צמודות': [['a', '++'], ['a', '-+']] };
  el.innerHTML = `<div class="row" id="modes">${Object.keys(M).map((n, i) => `<button data-m="${n}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div id="pic" class="mid"></div><p class="out" id="out" aria-live="polite"></p><div class="sl"><label for="pa">זווית הישר החותך<input type="range" id="pa" min="35" max="145" value="62"></label><label for="pb">סיבוב הישר b<input type="range" id="pb" min="-15" max="15" value="0"></label></div>`;
  let m = 'מתאימות';
  const draw = () => {
    const A = +$('#pa').value, d = +$('#pb').value, Ab = A + d, v = ([n, q]) => { const x = n === 'a' ? A : Ab; return q === '++' || q === '--' ? x : 180 - x; }, [p, q] = M[m], x = v(p), y = v(q), far = p[0] !== q[0];
    $('#pic').innerHTML = FIG.par({ th: 0, A, Ab, L: [[...p, 'α'], [...q, 'β']] });
    const sum = m === 'חד־צדדיות' || m === 'צמודות';
    $('#out').innerHTML = tex(`α = ${x}°`) + ' , ' + tex(`β = ${y}°`) + (sum ? ' , ' + tex(`α + β = ${x + y}°`) : '') + '<br>' + (far ? (d ? `<b>הישרים אינם מקבילים</b>, ולכן ${sum ? 'הסכום אינו 180°' : 'הזוויות אינן שוות'}.` : `<b>הישרים מקבילים</b>, ולכן ${sum ? 'סכום הזוויות הוא 180°' : 'הזוויות שוות'}.`) : `זה נכון תמיד, גם כשהישרים אינם מקבילים.`);
  };
  $('#modes').onclick = e => { const b = e.target.closest('button'); if (b) { m = b.dataset.m; press($('#modes'), b); draw(); } };
  el.oninput = draw; draw();
};

// ---- Fill in the blanks. x.a: exact answers. Otherwise any positive terms that make the equality true. ----
const fillHtml = (x, id) => '<div class="fill">' + x.t.split(',').map(part => { return `<span class="eqn" dir="ltr">${part.trim().split('□').map((s, i, all) => tex(s) + (i < all.length - 1 ? '<input data-blank inputmode="none" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="מקום ריק">' : '')).join('')}</span>`; }).join('') + '</div>';
function checkFill(x, vals) {
  if (vals.some(v => !v.trim())) return { m: 'מלאו את כל המקומות הריקים ואז בדקו.', bad: true };
  let P; try { P = vals.map(v => parse(v).p); } catch (e) { return { m: e.message, bad: true }; }
  if (x.a) { const n = P.filter((p, i) => Poly.eq(p, parse(x.a[i]).p)).length; return n === P.length ? good : no(n ? `${n} מתוך ${P.length} נכונות. בדקו את השאר.` : 'עדיין לא. בדקו שוב, או פתחו רמז.'); }
  if (P.some(p => { const k = Object.keys(p); return k.length !== 1 || p[k[0]] < 0; })) return { m: 'בכל מקום ריק כתבו איבר אחד, בלי סימן מינוס.', bad: true };
  let i = 0; const [l, r] = x.t.replace(/□/g, () => `(${vals[i++]})`).split('=');
  return Poly.eq(parse(l).p, parse(r).p) ? good : no('עדיין אין שוויון. פתחו את הסוגריים ובדקו כל איבר.');
}

// ---- Match two columns by dragging a line, or by tapping one item and then the other ----
const matchHtml = x => `<div class="match"><svg aria-hidden="true"></svg><div>${x.A.map((t, i) => `<button data-c="A" data-j="${i}">${tex(t)}</button>`).join('')}</div><div>${x.B.map((t, i) => `<button data-c="B" data-j="${i}">${tex(t)}</button>`).join('')}</div></div>`;
function matcher(el, x) {
  const V = $('svg', el), M = {}; let from = null, live = null, held = null;
  const B = (c, j) => $(`[data-c=${c}][data-j="${j}"]`, el);
  const paint = () => {
    const o = el.getBoundingClientRect(), edge = b => { const r = b.getBoundingClientRect(); return [b.dataset.c === 'A' ? r.left - o.left : r.right - o.left, r.top + r.height / 2 - o.top]; }, L = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--no)" stroke-width="4" stroke-linecap="round"/>`;
    V.innerHTML = Object.keys(M).map(i => L(edge(B('A', i)), edge(B('B', M[i])))).join('') + (live && from ? L(edge(from), [live[0] - o.left, live[1] - o.top]) : '');
    el.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === from));
  };
  const join = (p, q) => { const [a, b] = p.dataset.c === 'A' ? [p, q] : [q, p]; for (const i in M) if (M[i] === +b.dataset.j) delete M[i]; M[a.dataset.j] = +b.dataset.j; from = null; };
  const hit = b => { if (from && from.dataset.c !== b.dataset.c) join(from, b); else from = from === b ? null : b; paint(); };
  el.addEventListener('touchstart', e => { if (e.target.closest('button')) e.preventDefault(); }, { passive: false });
  el.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b || held) return; e.preventDefault(); held = { b, id: e.pointerId, x: e.clientX, y: e.clientY, drag: false }; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (!held || e.pointerId !== held.id) return; if (!held.drag && Math.hypot(e.clientX - held.x, e.clientY - held.y) > 10) { held.drag = true; from = held.b; } if (held.drag) { live = [e.clientX, e.clientY]; paint(); } });
  el.addEventListener('pointerup', e => { if (!held || e.pointerId !== held.id) return; const h = held; held = live = null; if (!h.drag) return hit(h.b); const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('button'); if (t && el.contains(t) && t.dataset.c !== h.b.dataset.c) join(h.b, t); else from = null; paint(); });
  el.addEventListener('pointercancel', () => { held = live = from = null; paint(); });
  el.addEventListener('keydown', e => { const b = e.target.closest('button'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); hit(b); } });
  const ro = new ResizeObserver(paint); ro.observe(el);
  el.grade = () => { const n = x.A.length; if (Object.keys(M).length < n) return { m: 'חברו את כל הביטויים ואז בדקו.', bad: true }; const k = x.a.filter((b, i) => M[i] === b).length; return k === n ? good : no(`${k} מתוך ${n} חיבורים נכונים.`); };
}

// ---- Proof: choose the reason for each step ----
const proofHtml = (x, id) => `<ol class="proof">${x.st.map((s, i) => `<li><span>${tex(s)}</span><select id="${id}-s${i}" aria-label="נימוק לשלב ${i + 1}"><option value="">בחרו נימוק</option>${WHY.map((w, j) => `<option value="${j}">${w}</option>`).join('')}</select></li>`).join('')}</ol>`;
function checkProof(x, v) { if (v.some(s => s === '')) return { m: 'בחרו נימוק לכל שלב ואז בדקו.', bad: true }; const k = v.filter((s, i) => +s === x.a[i]).length; return k === v.length ? good : no(`${k} מתוך ${v.length} נימוקים נכונים.`); }
