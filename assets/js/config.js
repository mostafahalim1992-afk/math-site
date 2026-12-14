/* ============================================================
   إعدادات الموقع — عدّل هنا فقط
   ============================================================ */

export const CONFIG = {
  /* الوضع الحالي:
     "demo"    = الموقع يشتغل كامل على الجهاز ده (بيانات محفوظة في المتصفح) — للمعاينة
     "firebase"= الموقع بيشتغل على Firebase الحقيقي (بعد ما تفتح مشروعك وتحط بياناته تحت)
  */
  mode: "demo",

  /* اللغة: "en" = إنجليزي (الافتراضي، لأن طلبة IGCSE بيدرسوا بالإنجليزي)، "ar" = عربي */
  lang: { default: "en" },

  /* بيانات Firebase — تتحط هنا بعد إنشاء المشروع (Project settings > Your apps > Web app) */
  firebase: {
    apiKey: "PUT_API_KEY_HERE",
    authDomain: "PUT_PROJECT_ID.firebaseapp.com",
    projectId: "PUT_PROJECT_ID",
    storageBucket: "PUT_PROJECT_ID.appspot.com",
    messagingSenderId: "PUT_SENDER_ID",
    appId: "PUT_APP_ID"
  },

  /* إيميلات لوحة المستر (لازم تكون نفس إيميلات حسابات Firebase Auth) */
  adminEmails: ["mostafahalim1992@gmail.com"],

  /* بيانات التواصل — اللي بين قوسين لازم يتأكد منها المستر */
  contact: {
    // رقم الواتساب الرسمي (كود دولي من غير +)
    whatsapp: "201500091436",
    // الشكل اللي بيتعرض على الموقع
    whatsappDisplay: "0150 009 1436",
    // رقم تاني للاتصال المباشر (اختياري — سيبها فاضية لو مش عايزه يظهر)
    phone: "",
    email: "mostafahalim1992@gmail.com"
  },

  /* لينكات السوشيال — اللي فاضي بيظهر على الموقع كـ"قريب" بدل ما يودّي على مكان غلط */
  social: {
    facebook: "",                                   // ← محتاج لينك صفحة "Mostafa's Math Hub"
    instagram: "",                                  // ← الحساب @mostafasmathhub مسجّل عندنا، بس اللينك نفسه لسه ما اتأكدش
    tiktok: "",                                     // ← لسه مفيش حساب تيك توك
    youtube: ""
  },

  /* الأماكن — إنجليزي وعربي */
  places: {
    inPersonEn: ["Nasr City", "Heliopolis (مصر الجديدة)"],
    inPersonAr: ["مدينة نصر", "مصر الجديدة (هليوبوليس)"],
    onlineEn: "Anywhere in Egypt",
    onlineAr: "أونلاين في كل مصر"
  },

  /* الحصة التجريبية المجانية */
  trial: {
    daysEn: "Saturday, Monday and Wednesday — 4 to 5 pm",
    daysAr: "السبت والاتنين والأربع — ٤ لـ ٥ مساءً",
    noteEn: "A free group session — message me on WhatsApp and I will send the link.",
    noteAr: "جروب مجاني للتجربة — تبعت رسالة واتساب وتاخد اللينك."
  }
};

/* أعمال البورتفوليو في وضع المعاينة (فاضية لحد ما يبعت صور/PDF).
   كل عنصر: { title, type, level, desc, file, thumb }
   type: "شرح" | "مراجعة" | "حل امتحانات" | "تأسيس"
   file: لينك الصورة أو الـ PDF (مثال: "assets/portfolio/paper1.pdf") */
export const DEMO_PORTFOLIO = [];

/* خيارات الفورم — [إنجليزي (القيمة المحفوظة), عربي] */
export const NEEDS = [
  ["Teaching", "شرح"],
  ["Revision", "مراجعة"],
  ["Past papers", "حل امتحانات"],
  ["Foundations", "تأسيس"]
];
export const BOARDS = [
  ["Edexcel", "Edexcel"],
  ["Cambridge", "Cambridge"],
  ["Thanaweya Amma (national)", "ثانوي عام (وزاري)"],
  ["Other", "أخرى"]
];
export const YEARS = [
  ["Secondary 1", "أولى ثانوي"],
  ["Secondary 2", "ثانية ثانوي"],
  ["Secondary 3 (Thanaweya Amma)", "ثالثة ثانوي (ثانوية عامة)"],
  ["IGCSE Year 9", "IGCSE سنة 9"],
  ["IGCSE Year 10", "IGCSE سنة 10"],
  ["IGCSE Year 11", "IGCSE سنة 11"],
  ["AS Level", "AS Level"],
  ["A2 Level", "A2 Level"],
  ["Prep 3", "ثالثة إعدادي"],
  ["Other", "أخرى"]
];
export const SUBJECTS = [
  ["Algebra", "جبر"],
  ["Geometry", "هندسة"],
  ["Calculus", "تفاضل وتكامل"],
  ["Mechanics", "ميكانيكا"],
  ["Statistics", "إحصاء"],
  ["Pure Maths", "رياضيات بحتة (Pure)"],
  ["Applied Maths", "رياضيات تطبيقية"],
  ["Full syllabus", "منهج كامل"]
];
export const PAYMENT = [
  ["Per course", "بالكورس"],
  ["Per session", "بالحصة"]
];

/* تحويل القيمة المحفوظة (إنجليزي) لعرض مترجم */
export const labelOf = (v) => {
  const all = [...NEEDS, ...BOARDS, ...YEARS, ...SUBJECTS, ...PAYMENT];
  const hit = all.find((p) => p[0] === v);
  if (!hit) return v;
  const ar = document.documentElement.lang === "ar";
  return ar ? hit[1] : hit[0];
};

export const isDemo = CONFIG.mode !== "firebase";
