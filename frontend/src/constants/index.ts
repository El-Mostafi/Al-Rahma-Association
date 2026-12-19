import type { NavLink } from "../types";

export const SITE_NAME = "معهد الرحمة";

export const NAV_LINKS: NavLink[] = [
  { path: "/", label: "الرئيسية" },
  { path: "/about", label: "من نحن" },
  { path: "/sheikhs", label: "المشايخ" },
  { path: "/news", label: "الأخبار" },
  { path: "/schedule", label: "البرنامج الأسبوعي" },
  { path: "/contact", label: "اتصل بنا" },
];

export const WEEK_DAYS = [
  "الأحد",
  "الإثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
];

/**
 * الأشهر بالعربي
 */
export const ARABIC_MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];
