/* ============================================================
   طبقة البيانات — نفس الواجهة في وضع المعاينة وفي Firebase
   ============================================================ */
import { CONFIG, DEMO_PORTFOLIO } from "./config.js";
import { t } from "./i18n.js";

const LS = {
  users: "mh_users_v1",
  session: "mh_session_v1",
  requests: "mh_requests_v1",
  seeded: "mh_seeded_v1"
};

export const STATUS = {
  new: { en: "New", ar: "جديد", tone: "new" },
  answered: { en: "Answered", ar: "تم الرد", tone: "answered" },
  closed: { en: "Closed", ar: "مقفول", tone: "closed" }
};

/* ---------- أدوات ---------- */
const read = (k, fb) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; }
};
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const code = () => "REQ-" + Math.random().toString(36).slice(2, 6).toUpperCase();
const hash = async (s) => {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
};

const seed = () => {
  if (read(LS.seeded, false)) return;
  const now = Date.now();
  const day = 86400000;
  const rows = [
    { name: "Sara Ahmed", phone: "01001234567", year: "Secondary 2", subject: "Calculus",
      board: "Thanaweya Amma (national)", need: "Teaching", payment: "Per session",
      note: t("I need to start limits from the beginning, and I have an exam in three weeks.", "محتاجة نبدأ من الأول في النهايات، وعندي امتحان بعد ٣ أسابيع."),
      createdAt: now - day * 1.2, status: "new", reply: "", demo: true },
    { name: "Omar Khaled", phone: "01122334455", year: "IGCSE Year 11", subject: "Algebra",
      board: "Edexcel", need: "Past papers", payment: "Per course",
      note: t("Paper 2 June 2024 — I want to work through four papers before the January mocks.", "Paper 2 June 2024 — عايز نحل ٤ امتحانات قبل mocks في يناير."),
      createdAt: now - day * 2.4, status: "new", reply: "", demo: true },
    { name: "Mariam Samir", phone: "01233445566", year: "AS Level", subject: "Pure Maths",
      board: "Cambridge", need: "Revision", payment: "Per session",
      note: t("Revision of Integration before the exam.", "مراجعة فصل Integration قبل الامتحان."),
      createdAt: now - day * 5, status: "answered", demo: true,
      reply: t("Hello Mariam. That works: we start Thursday at 5:30 online, and the revision covers two topics — Integration and Differentiation. Send me the papers you have on WhatsApp and I will prepare the plan before the lesson.", "أهلاً مريم، مفيش مشكلة. هبدأ معاكي الخميس ٥ ونص أونلاين، والمراجعة على فصلين: Integration و Differentiation. ابعتلي الورق اللي معاكي على الواتساب وأنا أجهز الخطة قبل الحصة.") },
    { name: "Youssef Hassan", phone: "01555667788", year: "Secondary 1", subject: "Algebra",
      board: "Thanaweya Amma (national)", need: "Foundations", payment: "Per session",
      note: t("My maths has been weak since prep school; I need to build it up from zero.", "الرياضيات ضعيفة من إعدادي، محتاج تأسيس من الصفر."),
      createdAt: now - day * 9, status: "answered", demo: true,
      reply: t("Sure, Youssef. Foundations with me is six lessons: the first three on the basics (fractions, indices, equations) and then we go into the Secondary 1 syllabus. If you like, we can start with a free trial lesson on Saturday at 4 pm.", "تمام يا يوسف. التأسيـس معايا ٦ حصص: أول ٣ في الأساسيات (كسور، أسس، معادلات) وبعدها ندخل على منهج أولى ثانوي. لو تحب نبدأ بحصة تجريبية مجانية السبت ٤ العصر قولي.") }
  ];
  write(LS.requests, rows.map(r => ({ id: uid(), code: code(), uid: null, email: null, ...r })));
  write(LS.seeded, true);
};

/* ============================================================
   وضع المعاينة (demo) — كل حاجة على الجهاز
   ============================================================ */
const demo = {
  init() { seed(); },

  async signUp(email, password, name) {
    const users = read(LS.users, []);
    if (users.some(u => u.email === email.toLowerCase())) throw new Error(t("That email is already registered — try signing in.", "الإيميل ده متسجل قبل كده — جرّب تسجيل الدخول."));
    const user = { uid: uid(), email: email.toLowerCase(), name: name || "", pass: await hash(password), createdAt: Date.now() };
    users.push(user); write(LS.users, users);
    write(LS.session, user.uid);
    return { uid: user.uid, email: user.email, name: user.name };
  },

  async signIn(email, password) {
    const users = read(LS.users, []);
    const p = await hash(password);
    const user = users.find(u => u.email === email.toLowerCase() && u.pass === p);
    if (!user) throw new Error(t("Wrong email or password.", "الإيميل أو كلمة السر غلط."));
    write(LS.session, user.uid);
    return { uid: user.uid, email: user.email, name: user.name };
  },

  async signOut() { localStorage.removeItem(LS.session); },

  currentUser() {
    const id = read(LS.session, null);
    if (!id) return null;
    const u = read(LS.users, []).find(x => x.uid === id);
    return u ? { uid: u.uid, email: u.email, name: u.name } : null;
  },

  isAdmin() {
    const u = this.currentUser();
    return !!(u && CONFIG.adminEmails.map(e => e.toLowerCase()).includes(u.email));
  },

  async createRequest(data) {
    const rows = read(LS.requests, []);
    const me = this.currentUser();
    const row = {
      id: uid(), code: code(), createdAt: Date.now(), status: "new", reply: "",
      uid: me ? me.uid : null, email: me ? me.email : null, demo: true, ...data
    };
    rows.unshift(row); write(LS.requests, rows);
    return row;
  },

  async listMyRequests() {
    const me = this.currentUser();
    if (!me) return [];
    return read(LS.requests, []).filter(r => r.uid === me.uid).sort((a, b) => b.createdAt - a.createdAt);
  },

  async listAllRequests() {
    if (!this.isAdmin()) throw new Error(t("This page is for the teacher only.", "الصفحة دي للمستر بس."));
    return read(LS.requests, []).sort((a, b) => b.createdAt - a.createdAt);
  },

  async replyToRequest(id, { status, reply }) {
    const rows = read(LS.requests, []);
    const i = rows.findIndex(r => r.id === id);
    if (i < 0) throw new Error(t("That request was not found.", "الطلب مش موجود."));
    rows[i] = { ...rows[i], status: status || rows[i].status, reply: reply ?? rows[i].reply, repliedAt: Date.now() };
    write(LS.requests, rows);
    return rows[i];
  },

  async listPortfolio() { return DEMO_PORTFOLIO; }
};

/* ============================================================
   وضع Firebase — نفس الواجهة بالظبط
   ============================================================ */
const fb = (() => {
  let auth, db, a, f, user = null;
  const ready = (async () => {
    const [appMod, authMod, fsMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js")
    ]);
    a = authMod; f = fsMod;
    const app = appMod.initializeApp(CONFIG.firebase);
    auth = a.getAuth(app); db = f.getFirestore(app);
    await new Promise(res => a.onAuthStateChanged(auth, u => { user = u; res(); }));
    return true;
  })();

  const norm = (u) => u ? { uid: u.uid, email: u.email, name: u.displayName || "" } : null;

  return {
    init: () => ready,
    async signUp(email, password, name) {
      await ready;
      const cred = await a.createUserWithEmailAndPassword(auth, email, password);
      if (name) await a.updateProfile(cred.user, { displayName: name });
      await f.setDoc(f.doc(db, "students", cred.user.uid), { name: name || "", email: email.toLowerCase(), createdAt: f.serverTimestamp() }, { merge: true });
      user = cred.user;
      return norm(cred.user);
    },
    async signIn(email, password) {
      await ready;
      const cred = await a.signInWithEmailAndPassword(auth, email, password);
      user = cred.user;
      return norm(cred.user);
    },
    async signOut() { await ready; await a.signOut(auth); user = null; },
    currentUser() { return norm(user); },
    isAdmin() {
      const u = norm(user);
      return !!(u && CONFIG.adminEmails.map(e => e.toLowerCase()).includes(u.email.toLowerCase()));
    },
    async createRequest(data) {
      await ready;
      const payload = {
        ...data, status: "new", reply: "", code: "REQ-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
        uid: user ? user.uid : null, email: user ? user.email : null,
        createdAt: f.serverTimestamp()
      };
      const ref = await f.addDoc(f.collection(db, "requests"), payload);
      return { id: ref.id, ...payload, createdAt: Date.now() };
    },
    async listMyRequests() {
      await ready;
      if (!user) return [];
      const q = f.query(f.collection(db, "requests"), f.where("uid", "==", user.uid), f.orderBy("createdAt", "desc"));
      const snap = await f.getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data(), createdAt: d.data().createdAt?.toMillis?.() || Date.now() }));
    },
    async listAllRequests() {
      await ready;
      if (!this.isAdmin()) throw new Error(t("This page is for the teacher only.", "الصفحة دي للمستر بس."));
      const q = f.query(f.collection(db, "requests"), f.orderBy("createdAt", "desc"));
      const snap = await f.getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data(), createdAt: d.data().createdAt?.toMillis?.() || Date.now() }));
    },
    async replyToRequest(id, { status, reply }) {
      await ready;
      if (!this.isAdmin()) throw new Error(t("This page is for the teacher only.", "الصفحة دي للمستر بس."));
      const ref = f.doc(db, "requests", id);
      await f.updateDoc(ref, { status, reply: reply ?? "", repliedAt: f.serverTimestamp() });
      return { id, status, reply };
    },
    async listPortfolio() {
      await ready;
      const snap = await f.getDocs(f.collection(db, "portfolio"));
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
  };
})();

export const store = CONFIG.mode === "firebase" ? fb : demo;
export const isDemo = CONFIG.mode !== "firebase";

/* وضع المعاينة: نزرع الطلبات التجريبية أول مرة الصفحة تفتح على الجهاز ده */
if (isDemo) { try { seed(); } catch (e) { /* التخزين مقفول؟ نكمل من غير بيانات تجريبية */ } }
export const requestCode = code;
