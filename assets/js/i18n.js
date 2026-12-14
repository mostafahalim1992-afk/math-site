/* ============================================================
   اللغتين — English (default) و العربية
   كل نص على الصفحة ليه نسخة إنجليزي (النص الأصلي في الـ HTML)
   ونسخة عربي في data-ar. التبديل بيحصل من غير أي reload.
   ============================================================ */
import { CONFIG } from "./config.js";

const KEY = "mh_lang_v1";
const DEFAULT = (CONFIG.lang && CONFIG.lang.default) || "en";

export const getLang = () => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch (e) { /* التخزين مقفول */ }
  return DEFAULT;
};

export let LANG = getLang();
export const isAr = () => LANG === "ar";

/* نص بلغتين: t("English", "العربي") */
export const t = (en, ar) => (isAr() ? ar : en);

/* تنسيق الأرقام والتواريخ حسب اللغة */
export const num = (n) => Number(n).toLocaleString(isAr() ? "ar-EG" : "en-GB", { useGrouping: false });

export const fmtDate = (ms) => {
  if (!ms) return "";
  const d = new Date(ms);
  return d.toLocaleDateString(isAr() ? "ar-EG" : "en-GB", { day: "numeric", month: "short" });
};

/* تطبيق اللغة على الصفحة كلها */
export function apply(lang) {
  if (typeof lang !== "string" || (lang !== "ar" && lang !== "en")) lang = null;
  LANG = lang || getLang();
  const html = document.documentElement;
  html.lang = LANG;
  html.dir = isAr() ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar]").forEach((el) => {
    if (el.dataset.en === undefined) el.dataset.en = el.textContent;
    el.textContent = isAr() ? el.dataset.ar : el.dataset.en;
  });

  document.querySelectorAll("[data-ar-ph]").forEach((el) => {
    if (el.dataset.enPh === undefined) el.dataset.enPh = el.getAttribute("placeholder") || "";
    el.setAttribute("placeholder", isAr() ? el.dataset.arPh : el.dataset.enPh);
  });

  document.querySelectorAll("[data-ar-aria]").forEach((el) => {
    if (el.dataset.enAria === undefined) el.dataset.enAria = el.getAttribute("aria-label") || "";
    el.setAttribute("aria-label", isAr() ? el.dataset.arAria : el.dataset.enAria);
  });

  document.querySelectorAll("[data-lang-btn]").forEach((b) => {
    b.classList.toggle("on", b.dataset.langBtn === LANG);
  });

  document.dispatchEvent(new CustomEvent("langchange", { detail: LANG }));
}

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch (e) { /* التخزين مقفول */ }
  apply(lang);
}

/* يتربط مرة واحدة عند تحميل أي صفحة */
export function initLang() {
  apply(getLang());
  document.querySelectorAll("[data-lang-btn]").forEach((b) => {
    b.addEventListener("click", (ev) => {
      ev.preventDefault();
      setLang(b.dataset.langBtn);
    });
  });
}
