const questions = [
  {
    id: 1,
    category: "מצב נכסים",
    question: "כמה נכסי נדל\"ן בבעלותך היום?",
    type: "choice",
    options: [
      { text: "אין — זו הרכישה הראשונה שלי", scores: { flip: 2, presale: 2, pinuiBinui: 3, maniav: 2 } },
      { text: "אחד (דירת המגורים שלי)", scores: { flip: 2, presale: 3, pinuiBinui: 2, maniav: 2 } },
      { text: "שניים ומעלה", scores: { flip: 3, presale: 1, pinuiBinui: 2, maniav: 3 } },
    ],
  },
  {
    id: 13,
    category: "פרופיל אישי",
    question: "מה גילך?",
    type: "slider",
    min: 18,
    max: 75,
    step: 1,
    defaultValue: 35,
    format: (v) => v + " שנים",
    scores: (v) => {
      if (v < 30) return { flip: 2, presale: 3, pinuiBinui: 3, maniav: 1 };
      if (v < 45) return { flip: 3, presale: 3, pinuiBinui: 3, maniav: 2 };
      if (v < 60) return { flip: 2, presale: 2, pinuiBinui: 2, maniav: 3 };
      return { flip: 1, presale: 1, pinuiBinui: 2, maniav: 3 };
    },
  },
  {
    id: 2,
    category: "הון עצמי",
    question: "כמה הון עצמי אתה מעוניין להקדיש לטובת ההשקעה?",
    type: "slider",
    min: 100000,
    max: 2000000,
    step: 50000,
    defaultValue: 500000,
    format: (v) => v >= 2000000 ? "מעל 2,000,000 ₪" : formatMoney(v),
    scores: (v) => {
      if (v < 300000) return { flip: 2, presale: 3, pinuiBinui: 1, maniav: 1 };
      if (v < 700000) return { flip: 3, presale: 3, pinuiBinui: 2, maniav: 2 };
      if (v < 1300000) return { flip: 2, presale: 2, pinuiBinui: 3, maniav: 3 };
      return { flip: 1, presale: 1, pinuiBinui: 3, maniav: 3 };
    },
  },
  {
    id: 3,
    category: "יכולת מימון",
    question: "כמה אתה יכול להחזיר בחודש למשכנתא?",
    type: "slider",
    min: 2000,
    max: 20000,
    step: 500,
    defaultValue: 5000,
    format: (v) => v >= 20000 ? "מעל 20,000 ₪/חודש" : formatMoney(v) + "/חודש",
    scores: (v) => {
      if (v < 4000) return { flip: 2, presale: 2, pinuiBinui: 1, maniav: 1 };
      if (v < 8000) return { flip: 2, presale: 2, pinuiBinui: 2, maniav: 2 };
      if (v < 14000) return { flip: 2, presale: 2, pinuiBinui: 3, maniav: 3 };
      return { flip: 1, presale: 1, pinuiBinui: 3, maniav: 3 };
    },
  },
  {
    id: 4,
    category: "מטרת ההשקעה",
    question: "מה מטרת ההשקעה העיקרית שלך?",
    type: "choice",
    options: [
      { text: "הגדלת ההון העצמי — אני רוצה שהכסף שלי יגדל משמעותית לאורך זמן", scores: { flip: 2, presale: 3, pinuiBinui: 3, maniav: 2 } },
      { text: "הכנסה פסיבית חודשית — אני רוצה תזרים קבוע כל חודש", scores: { flip: 1, presale: 1, pinuiBinui: 2, maniav: 3 } },
      { text: "מימוש רווח מהיר — אני רוצה לצאת עם רווח בהקדם האפשרי", scores: { flip: 3, presale: 2, pinuiBinui: 1, maniav: 1 } },
      { text: "ביטחון פיננסי לטווח ארוך — אני בונה על העתיד, פנסיה, ירושה לילדים", scores: { flip: 1, presale: 2, pinuiBinui: 3, maniav: 3 } },
    ],
  },
  {
    id: 5,
    category: "טווח זמן",
    question: "לכמה זמן מוכן לחכות עד מימוש הרווח?",
    type: "choice",
    options: [
      { text: "עד שנתיים", scores: { flip: 3, presale: 1, pinuiBinui: 1, maniav: 1 } },
      { text: "2–4 שנים", scores: { flip: 2, presale: 3, pinuiBinui: 1, maniav: 2 } },
      { text: "5–8 שנים", scores: { flip: 1, presale: 2, pinuiBinui: 3, maniav: 3 } },
      { text: "גמיש לחלוטין — אני חושב לטווח ארוך", scores: { flip: 1, presale: 1, pinuiBinui: 3, maniav: 3 } },
    ],
  },
  {
    id: 6,
    category: "תזרים",
    question: "מה מצב התזרים השוטף שלך?",
    type: "choice",
    options: [
      { text: "אני זקוק להכנסה חודשית נוספת — זה חיוני עבורי", scores: { flip: 1, presale: 1, pinuiBinui: 1, maniav: 3 } },
      { text: "הכנסה נוספת תשפר את המצב, אך אינני תלוי בה", scores: { flip: 2, presale: 2, pinuiBinui: 2, maniav: 2 } },
      { text: "המצב הפיננסי שלי יציב — אינני זקוק לתזרים מהנכס", scores: { flip: 3, presale: 3, pinuiBinui: 3, maniav: 1 } },
    ],
  },
  {
    id: 7,
    category: "מטרה",
    question: "מה חשוב לך יותר?",
    type: "choice",
    options: [
      { text: "לממש רווח מהר ולצאת מהעסקה", scores: { flip: 3, presale: 2, pinuiBinui: 1, maniav: 1 } },
      { text: "לצבור ערך לטווח ארוך", scores: { flip: 1, presale: 2, pinuiBinui: 3, maniav: 2 } },
      { text: "שניהם — תזרים חודשי + השבחת ערך", scores: { flip: 1, presale: 2, pinuiBinui: 3, maniav: 3 } },
    ],
  },
  {
    id: 8,
    category: "מעורבות",
    question: "איזה סוג מעורבות מתאים לך בעסקה?",
    type: "choice",
    options: [
      { text: "פסיבי לחלוטין — חותם פעם אחת, ממתין לתוצאה, אין התעסקות שוטפת", scores: { flip: 1, presale: 3, pinuiBinui: 3, maniav: 1 } },
      { text: "מעורבות קלה — מוכן לנהל שוכר, לטפל בתקלה מדי פעם", scores: { flip: 1, presale: 2, pinuiBinui: 2, maniav: 3 } },
      { text: "מעורבות בינונית — מוכן לעקוב אחרי קבלן ולקבל החלטות תוך כדי תהליך", scores: { flip: 2, presale: 2, pinuiBinui: 2, maniav: 2 } },
      { text: "מעורבות גבוהה — מוכן לנהל את העסקה מקרוב, זה כמו עסק שני בשבילי", scores: { flip: 3, presale: 1, pinuiBinui: 1, maniav: 1 } },
    ],
  },
  {
    id: 9,
    category: "סיכון",
    question: "תרחיש: היזם מודיע לך שהפרויקט שהיה אמור להימסר בעוד שנה — נדחה בשנה נוספת בגלל עיכובים בירוקרטיים. איך אתה מגיב?",
    type: "choice",
    options: [
      { text: "לחץ גדול — עיכוב כזה משבש לי תוכניות אחרות, קשה לי עם חוסר ודאות לגבי מתי אראה את הכסף חזרה", scores: { flip: 2, presale: 1, pinuiBinui: 1, maniav: 3 } },
      { text: "לא נעים, אבל מסתדר — לא תכננתי סביב התאריך המדויק ואני יכול לחכות", scores: { flip: 2, presale: 3, pinuiBinui: 2, maniav: 2 } },
      { text: "לא מודאג — ידעתי מראש שבפרויקטים כאלה יש עיכובים, זה כבר מתומחר בציפיות שלי", scores: { flip: 2, presale: 2, pinuiBinui: 3, maniav: 1 } },
    ],
  },
  {
    id: 10,
    category: "סיכון",
    question: "מה הכי מפחיד אותך בהשקעה?",
    type: "choice",
    options: [
      { text: "להפסיד חלק מהקרן", scores: { flip: 1, presale: 2, pinuiBinui: 3, maniav: 3 } },
      { text: "לא לקבל תזרים חודשי", scores: { flip: 1, presale: 1, pinuiBinui: 1, maniav: 3 } },
      { text: "עיכובים ארוכים שאני לא שולט בהם", scores: { flip: 3, presale: 2, pinuiBinui: 1, maniav: 2 } },
      { text: "לא כלום — אני מוכן לכל תרחיש", scores: { flip: 3, presale: 3, pinuiBinui: 3, maniav: 2 } },
    ],
  },
  {
    id: 11,
    category: "מצב אישי",
    question: "האם אתה מתכנן להחליף את דירת המגורים שלך בעסקה הזו?",
    type: "choice",
    options: [
      { text: "כן — אני משפר דיור", scores: { flip: 1, presale: 3, pinuiBinui: 2, maniav: 1 } },
      { text: "לא — זו השקעה נפרדת", scores: { flip: 3, presale: 2, pinuiBinui: 3, maniav: 3 } },
    ],
  },
  {
    id: 12,
    category: "טקסט חופשי",
    question: "יש משהו נוסף שחשוב לך שנדע?",
    type: "text",
    placeholder: "מגבלות, ציפיות, מטרות אישיות — כל מידע נוסף יעזור לנו לדייק את ההמלצה עבורך",
    scores: null,
  },
];

// ===== חישוב תקציב כולל =====
function calcBudget() {
  const capital = answers[2] || 500000;
  const monthly = answers[3] || 5000;
  const propertyCount = answers[1] || 0;
  const isFirst = propertyCount === 0;       // אין נכסים — דירה ראשונה
  const isAdditional = propertyCount >= 1;   // יש נכס אחד ומעלה — חייב במס רכישה

  // נוסחת משכנתא: ריבית 5% שנתית, 30 שנה
  const r = 0.05 / 12;
  const n = 360;
  const mortgageByPayment = Math.round(monthly * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n))));

  // מדרגות מימון: דירה יחידה עד 75%, דירה שנייה עד 70%, שלישית ומעלה עד 50%
  const maxLTV = propertyCount === 0 ? 0.75 : propertyCount === 1 ? 0.70 : 0.50;

  // הוצאות נלוות — משולמות מההון העצמי
  // מעל מיליון ₪: 5% ממחיר הנכס. מתחת למיליון ₪: סכום קבוע של 45,000 ₪.
  // בשתי המדרגות: מס רכישה 8% נוסף בדירה נוספת בלבד.
  const CLOSING_FIXED_FEE = 45000;
  const CLOSING_PCT = 0.05;
  const purchaseTaxPct = isAdditional ? 0.08 : 0;

  function solveBudget(useFixedFee) {
    const feePct = useFixedFee ? purchaseTaxPct : (CLOSING_PCT + purchaseTaxPct);
    const priceByLTV = useFixedFee
      ? Math.round((capital - CLOSING_FIXED_FEE) / (1 - maxLTV + purchaseTaxPct))
      : Math.round(capital / (1 - maxLTV + feePct));
    const mortByLTV = Math.round(priceByLTV * maxLTV);
    if (mortgageByPayment >= mortByLTV) {
      // אחוז המימון המקסימלי הוא הגורם המגביל — מחיר הנכס כבר פתור נכון
      const costs = useFixedFee ? (CLOSING_FIXED_FEE + Math.round(priceByLTV * purchaseTaxPct)) : Math.round(priceByLTV * feePct);
      return { price: priceByLTV, mortgage: mortByLTV, costs, mortByLTV };
    }
    // יכולת ההחזר החודשית היא הגורם המגביל
    const mortgage = mortgageByPayment;
    const grossBudget = capital + mortgage;
    const price = useFixedFee
      ? Math.round((grossBudget - CLOSING_FIXED_FEE) / (1 + purchaseTaxPct))
      : Math.round(grossBudget / (1 + feePct));
    const costs = useFixedFee ? (CLOSING_FIXED_FEE + Math.round(price * purchaseTaxPct)) : (grossBudget - price);
    return { price, mortgage, costs, mortByLTV };
  }

  // פתרון ראשוני לפי מדרגת האחוזים (מעל מיליון); אם המחיר שיוצא נמוך ממיליון, פותרים שוב לפי המדרגה הקבועה
  let result = solveBudget(false);
  const costsTier = result.price < 1000000 ? 'fixed' : 'percent';
  if (costsTier === 'fixed') result = solveBudget(true);

  const actualMortgage  = result.mortgage;
  const propertyPrice   = result.price;
  const closingCosts    = result.costs;
  const mortgageByLTV   = result.mortByLTV;
  const grossBudget     = capital + actualMortgage;
  const effectiveBudget = propertyPrice;
  const actualLTV       = propertyPrice > 0 ? Math.round((actualMortgage / propertyPrice) * 100) : 0;
  const totalCostsPct   = propertyPrice > 0 ? closingCosts / propertyPrice : 0;

  return {
    capital, monthly, actualMortgage, grossBudget, effectiveBudget,
    closingCosts, closingCostsPct: CLOSING_PCT, purchaseTaxPct, totalCostsPct, costsTier,
    isFirst, isAdditional, maxLTV, actualLTV,
    mortgageByPayment, mortgageByLTV,
  };
}

const investmentTypes = {
  flip: {
    name: "עסקת פליפ",
    icon: "🔄",
    tagline: "קנה עמוק מתחת לשוק, שפץ, מכור ברווח",
    description: "על פי הנתונים שמסרת, עסקת פליפ היא ההתאמה הגבוהה ביותר עבורך. אתה מחפש רווח בטווח קצר ומוכן לעסקה אקטיבית. חשוב לדעת: ההצלחה בפליפ תלויה בעיקר ביכולת לאתר נכס שנרכש עמוק מתחת למחיר השוק — בלי זה, הרווח נשחק מעלויות שיפוץ, מיסוי ועלויות מכירה. עסקה טובה יכולה להניב 150,000–400,000 ₪ תוך 12–18 חודשים, אך דורשת זמינות, זריזות ועבודת שטח אמיתית.",
    checks: [
      "שמאי לפני הרכישה — לוודא שאתה קונה עמוק מתחת למחיר השוק",
      "הצעת מחיר מפורטת מקבלן לפני חתימה — להבין את עלויות השיפוץ במדויק",
      "בדיקת חובות ועיקולים בטאבו — הנכס חייב להיות נקי לחלוטין",
      "בדיקת תב\"ע — מה מותר לשנות, להרחיב, להוסיף",
      "חישוב מס שבח + עלויות מכירה כחלק מכדאיות העסקה מהיום הראשון",
      "עורך דין מטעמך מהרגע הראשון — לפני כל הבטחה או חתימה",
    ],
  },
  presale: {
    name: "פריסייל",
    icon: "📋",
    tagline: "קנה מוקדם במחיר מוזל, מכור בסיום הבנייה",
    description: function(ans) {
      const propertyCount = ans[1] || 0;
      const base = "על פי הנתונים שמסרת, פריסייל היא ההתאמה הגבוהה ביותר עבורך. אתה מחפש עסקה פסיבית עם צמיחת ערך בטווח בינוני. רוכשים דירה בשלב התכנון במחיר מוזל של 15%–25% מהמחיר הצפוי בסיום — הרווח נוצר מעצם הקנייה המוקדמת.";
      if (propertyCount === 0) {
        return base + " יתרון מיסויי חשוב: מכיוון שזו דירתך היחידה — אם תמתין 18 חודשים ממועד קבלת טופס 4, תהיה פטור ממלוא מס השבח בעת המכירה. תכנון נכון של מועד המכירה יכול לחסוך עשרות עד מאות אלפי שקלים.";
      }
      return base + " לאור מצב הנכסים שלך, פריסייל מציע יתרון מיסויי — ספירת הזמן לפטור ממס שבח מתחילה רק ממועד מסירת הדירה (טופס 4), לא מיום הרכישה, מה שמאפשר תכנון מדויק של מועד המכירה.";
    },
    checks: [
      "בדיקת הקבלן — פרויקטים קודמים, עמידה בלוחות זמנים, יציבות פיננסית",
      "היתר בנייה תקף — חייב להיות קיים לפני חתימה על חוזה",
      "ליווי בנקאי לפרויקט — מגן על הכסף שלך לאורך כל הבנייה",
      "עורך דין מטעמך בלבד שיבדוק את חוזה הרכישה",
      "לוח תשלומים — לוודא שאתה יכול לעמוד בו לאורך כל שלבי הבנייה",
      "בדיקת מיקום מול תוכניות פיתוח עירוניות עתידיות",
    ],
  },
  pinuiBinui: {
    name: "פינוי בינוי",
    icon: "🏗️",
    tagline: "קנה ישן, קבל חדש — הרווח עובד בשבילך",
    description: "על פי הנתונים שמסרת, פינוי בינוי היא ההתאמה הגבוהה ביותר עבורך. אתה קונה במחיר של דירה ישנה ובסוף מקבל דירה חדשה ומשודרגת — ללא שיפוץ, ללא עלייה על הגג. לאחר הסיום תוכל להשכיר בשכירות גבוהה, כשהמשכנתא על ערך הישנה — מה שיוצר תזרים חיובי. עם הדירה החדשה ביד ניתן למנף ולמחזר מימון לעסקה הבאה. מניסיון שטח: ברוב הפרמטרים — זו העסקה הרווחית ביותר בשוק הישראלי כיום.",
    checks: [
      "בדיקת הכרזת הרשות המקומית — האזור חייב להיות מוכרז רשמית לפינוי-בינוי",
      "בדיקת חוסן היזם — פרויקט ארוך, היזם חייב להחזיק שנים ארוכות",
      "עורך דין המתמחה בפינוי-בינוי בלבד — לא עורך דין כללי",
      "מפרט הדירה החדשה: גודל, קומה, חניה, מחסן, גמר",
      "ביטוחות ובטוחות לפי חוק — מה קורה אם הפרויקט מתעכב",
      "הבנת השלכות המס לפי מצב הנכסים שלך: מס שבח, מס רכישה",
    ],
  },
  maniav: {
    name: "נדל\"ן מניב",
    icon: "🏠",
    tagline: "נכס שמייצר הכנסה חודשית קבועה",
    description: "על פי הנתונים שמסרת, נדל\"ן מניב היא ההתאמה הגבוהה ביותר עבורך. אתה מחפש יציבות, הכנסה שוטפת ושקט נפשי. המפתח: יחס נכון בין ההחזר החודשי למשכנתא לבין דמי השכירות — תזרים חיובי אמיתי. טיפ מקצועי: אם ניתן לשלב נדל\"ן מניב עם פינוי בינוי — שכירות שוטפת היום + דירה חדשה בעתיד. זו הקומבינציה החזקה ביותר.",
    checks: [
      "שמאי לפני הרכישה — לא לשלם מעל מחיר השוק",
      "בדיקת שוק השכירות באזור — ביקוש, מחירים, אוכלוסיית שוכרים",
      "חישוב תזרים אמיתי: שכירות פחות משכנתא, ועד בית, ארנונה, תחזוקה",
      "ייעוץ מיסוי — מס הכנסה על שכירות, כדאיות חברה מול פרטי",
      "בדיקת מצב הנכס — חוות דעת הנדסית לפני חתימה",
      "בדיקת חובות ועיקולים בטאבו",
    ],
  },
};

function formatMoney(n) {
  return n.toLocaleString('he-IL') + ' ₪';
}

// ===== פרויקציה פיננסית מותאמת לסוג השקעה =====
function calcProjection(key) {
  const b = calcBudget();
  const prop = b.effectiveBudget;
  const cap  = b.capital;

  if (key === 'pinuiBinui') {
    const years = 7;
    const newAtHandover = prop + 800000;
    const futureValue   = Math.round(newAtHandover * Math.pow(1.04, years));
    const profit        = futureValue - prop;
    const roi           = Math.round((profit / cap) * 100);
    return {
      key, years, timeLabel: `${years} שנים`,
      rows: [
        { label: 'קניית דירה ישנה',              val: formatMoney(prop) },
        { label: 'דירה חדשה ביום המסירה',         val: formatMoney(newAtHandover), highlight: false },
        { label: `שווי בעוד ${years} שנים (4% שנתי)`, val: formatMoney(futureValue), highlight: true },
      ],
      profit, profitLabel: 'רווח צפוי על ההשקעה', roi,
      cta: `הפוטנציאל שלך: ${formatMoney(profit)} ב-${years} שנים — בפגישה נבנה את תוכנית הפעולה המדויקת`,
    };
  }

  if (key === 'presale') {
    const years = 3;
    const marketValue = Math.round(prop / 0.85);
    const futureValue = Math.round(marketValue * Math.pow(1.04, years));
    const profit      = futureValue - prop;
    const roi         = Math.round((profit / cap) * 100);
    return {
      key, years, timeLabel: `${years} שנים`,
      rows: [
        { label: 'מחיר רכישה (15% הנחת פריסייל)', val: formatMoney(prop) },
        { label: 'שווי שוק אמיתי של הנכס',          val: formatMoney(marketValue) },
        { label: `שווי בעוד ${years} שנים (4% שנתי)`, val: formatMoney(futureValue), highlight: true },
      ],
      profit, profitLabel: 'רווח צפוי על ההשקעה', roi,
      cta: `הפוטנציאל שלך: ${formatMoney(profit)} ב-${years} שנים — בפגישה נבנה את תוכנית הפעולה המדויקת`,
    };
  }

  if (key === 'flip') {
    const marketValue = Math.round(prop / 0.85);
    const renovation  = Math.round(prop * 0.08);
    const salePrice   = marketValue;
    const profit      = salePrice - prop - renovation;
    const roi         = Math.round((profit / cap) * 100);
    return {
      key, years: null, timeLabel: '18 חודשים',
      rows: [
        { label: 'קנייה (15% מתחת לשוק)',  val: formatMoney(prop) },
        { label: 'עלות שיפוץ (8%)',         val: formatMoney(renovation) },
        { label: 'מכירה במחיר שוק מלא',     val: formatMoney(salePrice), highlight: true },
      ],
      profit, profitLabel: 'רווח נקי צפוי', roi,
      cta: `הפוטנציאל שלך: ${formatMoney(profit)} תוך 18 חודשים — בפגישה נבנה את תוכנית הפעולה המדויקת`,
    };
  }

  if (key === 'maniav') {
    const years       = 7;
    const monthlyRent = Math.round(prop * 0.05 / 12);
    const totalRent   = monthlyRent * 12 * years;
    const futureValue = Math.round(prop * Math.pow(1.04, years));
    const appreciation = futureValue - prop;
    const profit      = totalRent + appreciation;
    const roi         = Math.round((profit / cap) * 100);
    return {
      key, years, timeLabel: `${years} שנים`,
      monthlyRent,
      rows: [
        { label: `שכירות חודשית (5% תשואה)`,        val: formatMoney(monthlyRent) + '/חודש' },
        { label: `סה"כ שכירות ב-${years} שנים`,      val: formatMoney(totalRent) },
        { label: `עליית ערך הנכס (4% שנתי)`,         val: formatMoney(appreciation), highlight: true },
      ],
      profit, profitLabel: `סה"כ תשואה ב-${years} שנים`, roi,
      cta: `הפוטנציאל שלך: ${formatMoney(monthlyRent)}/חודש + ${formatMoney(appreciation)} עליית ערך — בפגישה נבנה את תוכנית הפעולה המדויקת`,
    };
  }
}
