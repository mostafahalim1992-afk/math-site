/* ============================================================
   إعدادات الموقع — عدّل هنا فقط
   ============================================================ */

export const CONFIG = {
  /* الوضع الحالي:
     "demo"    = الموقع يشتغل كامل على الجهاز ده (بيانات محفوظة في المتصفح) — للمعاينة
     "firebase"= الموقع بيشتغل على Firebase الحقيقي (بعد ما تفتح مشروعك وتحط بياناته تحت)
  */
  mode: "demo",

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

  /* الأماكن */
  places: {
    inPerson: ["مدينة نصر", "مصر الجديدة (هليوبوليس)"],
    online: "أونلاين في كل مصر"
  },

  /* الحصة التجريبية المجانية */
  trial: {
    days: "السبت والاتنين والأربع (٤ – ٥ مساءً)",
    note: "جروب مجاني للتجربة — تبعت رسالة واتساب وتاخد اللينك."
  }
};

/* أعمال البورتفوليو في وضع المعاينة (فاضية لحد ما يبعت صور/PDF).
   كل عنصر: { title, type, level, desc, file, thumb }
   type: "شرح" | "مراجعة" | "حل امتحانات" | "تأسيس"
   file: لينك الصورة أو الـ PDF (مثال: "assets/portfolio/paper1.pdf") */
export const DEMO_PORTFOLIO = [];

export const NEEDS = ["شرح", "مراجعة", "حل امتحانات", "تأسيس"];
export const BOARDS = ["Edexcel", "Cambridge", "ثانوي عام (وزاري)", "أخرى"];
export const YEARS = [
  "أولى ثانوي", "ثانية ثانوي", "ثالثة ثانوي (ثانوية عامة)",
  "IGCSE Year 9", "IGCSE Year 10", "IGCSE Year 11", "AS Level", "A2 Level",
  "أعدادي", "أخرى"
];
export const SUBJECTS = [
  "جبر", "هندسة", "تفاضل وتكامل", "ميكانيكا", "إحصاء",
  "رياضيات بحتة (Pure)", "رياضيات تطبيقية", "منهج كامل"
];
export const PAYMENT = ["بالكورس", "بالحصة"];

export const isDemo = CONFIG.mode !== "firebase";
