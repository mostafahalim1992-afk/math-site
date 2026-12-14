/* ============================================================
   عناصر مشتركة: هيدر، نافيجيشن، فوتر، أيقونات، توست
   ============================================================ */
import { CONFIG, isDemo } from "./config.js";
import { t, LANG, isAr, getLang, apply, num, fmtDate as i18nDate, setLang } from "./i18n.js";

export const ICON = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/></svg>',
  work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/><path d="M8 13.5h8M8 17h5"/></svg>',
  form: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 3.5h3A2 2 0 0 1 20.5 5.5v15a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2h3"/><rect x="8.5" y="2" width="7" height="4" rx="1.4"/><path d="M8 12h8M8 16.5h5"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 12.5a8 8 0 0 1-11.6 7.1L4 21l1.5-4.7A8 8 0 1 1 20.5 12.5Z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20.5c1.4-3.4 4-5 7.2-5s5.8 1.6 7.2 5"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.34-1.4c1.44.78 3.06 1.2 4.7 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm5.76 14.02c-.24.68-1.4 1.3-1.93 1.35-.5.05-.97.24-3.3-.72-2.78-1.14-4.53-4.02-4.67-4.2-.13-.2-1.1-1.5-1.1-2.86s.7-2.02.95-2.3c.25-.27.54-.34.72-.34l.52.01c.17 0 .4-.06.62.48.23.55.78 1.9.85 2.04.07.14.11.3.02.48-.09.18-.16.29-.32.45l-.48.55c-.16.16-.33.34-.15.66.18.32.8 1.33 1.72 2.15 1.18 1.06 2.03 1.36 2.32 1.5.29.14.46.12.63-.07.17-.2.72-.85.92-1.14.2-.29.4-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.21.55.33.07.11.07.66-.17 1.34Z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.2h2.5l.4-2.9h-2.9V9.1c0-.8.24-1.4 1.45-1.4h1.55V5.1c-.27-.04-1.2-.1-2.28-.1-2.26 0-3.8 1.35-3.8 3.83v2.07H8v2.9h2.42V21h3.08Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.15" fill="currentColor" stroke="none"/></svg>',
  tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-2.9v13.1a2.4 2.4 0 1 1-2.4-2.4c.24 0 .47.04.7.11V9.9a5.5 5.5 0 1 0 4.6 5.42V8.5c.9.72 2.02 1.15 3.24 1.18V6.75A4.75 4.75 0 0 1 16.6 2Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6l-6 6 6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5 10-11"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.6" cy="10" r="1.6"/><path d="M4 17l4.8-4.6 3.4 3.1 2.8-2.4L20 17"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2 2 0 0 1 6 3.5h6v17H6a2 2 0 0 1-2-2v-13Z"/><path d="M20 5.5a2 2 0 0 0-2-2h-6v17h6a2 2 0 0 0 2-2v-13Z"/></svg>',
  sigma: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 5H7l6 7-6 7h11"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.2 2"/></svg>'
};

export const NAV = [
  { id: "home", href: "index.html", en: "Home", ar: "الرئيسية", icon: "home" },
  { id: "work", href: "work.html", en: "My work", ar: "شغلي", icon: "work" },
  { id: "request", href: "request.html", en: "Book a lesson", ar: "اطلب حصة", icon: "form" },
  { id: "contact", href: "contact.html", en: "Contact", ar: "تواصل", icon: "chat" },
  { id: "account", href: "account.html", en: "My account", ar: "حسابي", icon: "user" }
];

export const waReady = () => !!String(CONFIG.contact.whatsapp || "").trim();

const waNumber = (p) => {
  const d = String(p || "").replace(/\D/g, "");
  if (!d) return "";
  if (d.startsWith("00")) return d.slice(2);
  if (d.startsWith("20")) return d;
  if (d.startsWith("0")) return "20" + d.slice(1);
  return d;
};

/* من غير رقم متأكد بيرجّع "" — عشان مفيش زرار يودّي على رقم غلط */
export const waLink = (text, phone) => {
  const n = waNumber(phone || CONFIG.contact.whatsapp);
  if (!n) return "";
  const base = `https://wa.me/${n}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

/* زر واتساب: لو الرقم لسه مش متأكد، الزر بيتقفل وبيقول إن الرقم هيتأكد قبل النشر */
export function setWa(el, text, phone) {
  if (!el) return false;
  if (!el.dataset.waLabel) el.dataset.waLabel = el.textContent.trim();
  const href = waLink(text, phone);
  if (href) {
    el.href = href;
    el.target = "_blank";
    el.rel = "noopener";
    el.classList.remove("is-off");
    el.removeAttribute("aria-disabled");
    el.textContent = el.dataset.waLabel;
    return true;
  }
  el.removeAttribute("href");
  el.setAttribute("aria-disabled", "true");
  el.classList.add("is-off");
  el.textContent = t("Number coming soon", "الرقم هيتأكد قبل النشر");
  return false;
}

export function mountChrome(active) {
  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="wrap header-in">
        <a class="brand" href="index.html" aria-label="${t("Mr. Mostafa — Maths", "مستر مصطفى — الرياضيات")}">
          <span class="brand-logo" id="brand-logo">
            <img src="assets/brand/logo.png" alt="" onerror="this.parentNode.classList.add('is-slot')">
            <span class="brand-mark">M</span>
          </span>
          <span class="brand-text">
            <span class="brand-name">${t("Mr. Mostafa", "مستر مصطفى")}</span>
            <span class="brand-sub">MATHS · IGCSE</span>
          </span>
        </a>
        <span class="header-tools">
          <span class="lang-toggle">
            <button type="button" class="lang-btn ${LANG === "en" ? "on" : ""}" data-lang-btn="en">EN</button>
            <button type="button" class="lang-btn ${LANG === "ar" ? "on" : ""}" data-lang-btn="ar">ع</button>
          </span>
          <a class="btn btn-primary btn-sm header-cta" href="request.html">${t("Book a lesson", "اطلب حصة")}</a>
        </span>
      </div>`;
  }

  const nav = document.getElementById("bottom-nav");
  if (nav) {
    nav.innerHTML = NAV.map(n => `
      <a class="nav-item ${n.id === active ? "on" : ""}" href="${n.href}">
        <span class="nav-ico">${ICON[n.icon]}</span>
        <span>${t(n.en, n.ar)}</span>
      </a>`).join("");
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="wrap footer-in">
        <div class="footer-links">
          <a href="index.html">${t("Home", "الرئيسية")}</a>
          <a href="work.html">${t("My work", "شغلي")}</a>
          <a href="request.html">${t("Book a lesson", "اطلب حصة")}</a>
          <a href="contact.html">${t("Contact", "تواصل")}</a>
          <a href="account.html">${t("Student account", "حساب الطالب")}</a>
          <a href="admin.html">${t("Teacher panel", "لوحة المستر")}</a>
        </div>
        <div class="footer-note">© ${new Date().getFullYear()} ${t("Mr. Mostafa — Maths tuition · Nasr City, Heliopolis and online.", "مستر مصطفى — دروس رياضيات · مدينة نصر ومصر الجديدة وأونلاين.")}</div>
      </div>`;
  }

  if (isDemo) {
    let bar = document.querySelector(".demo-bar");
    if (!bar) { bar = document.createElement("div"); bar.className = "demo-bar"; document.body.prepend(bar); }
    bar.textContent = t(
      "Preview: the data here is sample data saved in this browser only, and requests you send from the form do not reach Mr. Mostafa until the site is connected to its database.",
      "وضع معاينة: البيانات اللي هنا تجريبية وبتتخزن على الجهاز ده لوحده — والطلبات اللي بتبعتها من الفورم مش بتوصل لمستر مصطفى لحد ما نوصل الموقع بقاعدة البيانات."
    );
  }
}

/* لما اللغة تتغير: نبني الهيدر والفوتر والنافيجيشن تاني، ونربط أزرار اللغة الجديدة */
export function initChrome(active) {
  const bind = () => {
    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      if (b.dataset.bound) return;
      b.dataset.bound = "1";
      b.addEventListener("click", (ev) => { ev.preventDefault(); setLang(b.dataset.langBtn); });
    });
  };
  const render = () => {
    mountChrome(active);
    document.querySelectorAll("[data-ico]").forEach(el => el.innerHTML = ICON[el.dataset.ico] || "");
    bind();
  };
  render();
  document.addEventListener("langchange", render);
}

export function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
  el.textContent = msg;
  requestAnimationFrame(() => el.classList.add("on"));
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("on"), 2600);
}

export const arNum = (n) => num(n);

export const fmtDate = (ms) => i18nDate(ms);

export const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
