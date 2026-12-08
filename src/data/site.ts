// Facts of the client only (veon/client.json). Nothing here is invented.
// Phones/email/address/socials: company.contacts, socials (confirmed). Prices: W-F018. Schedule: W-F022. Documents: W-F023.

export const NAME = "7 Зірочок";

export const PHONE_MAIN = { label: "+38 (067) 992-82-72", href: "tel:+380679928272" } as const;
export const PHONE_SECOND = { label: "+38 (098) 377-44-38", href: "tel:+380983774438" } as const;
export const EMAIL = { label: "lisetska.nata@gmail.com", href: "mailto:lisetska.nata@gmail.com" } as const;
export const INSTAGRAM = "https://www.instagram.com/7zirochok/";
export const FACEBOOK = "https://www.facebook.com/7zirochok";
export const ADDRESS_SHORT = "пл. Князя Святослава, 5/8";
export const ADDRESS_FULL = "м. Львів, площа Князя Святослава, 5/8";
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, площа Князя Святослава, 5/8");
export const HOURS = "Пн–пт, 8:00–20:00";

export const FUTURE_NOTE = "Розділ у розробці";

export const NAV = [
  { href: "#program", label: "Програма" },
  { href: "#day", label: "Один день" },
  { href: "#prices", label: "Ціни" },
  { href: "#space", label: "Простір" },
  { href: "#enroll", label: "Як вступити" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const FUTURE_PAGES = ["Про нас", "Усі ціни та що входить", "Галерея", "Блог"] as const;

/** Part of the day, drives the stepwise colour (sun → white → ember → night). */
export type Period = "morning" | "day" | "afternoon" | "evening";

export interface Slot {
  from: string; // "8:00"
  to: string;
  what: string;
  short: string; // label on the hero day bar
  period: Period;
}

/** W-F022 — орієнтовний розпорядок дня (https://7zirochok.lviv.ua/about/). */
export const SCHEDULE: readonly Slot[] = [
  { from: "8:00", to: "9:00", what: "Зустріч дітей", short: "зустріч", period: "morning" },
  { from: "9:00", to: "10:00", what: "Рухливі ігри та зарядка", short: "зарядка", period: "morning" },
  { from: "10:00", to: "10:40", what: "Сніданок", short: "сніданок", period: "morning" },
  { from: "10:40", to: "11:20", what: "Художня майстерня, юні кухарята, плавання, хореографія", short: "майстерні", period: "morning" },
  { from: "11:20", to: "12:30", what: "Прогулянка, «Я в навколишньому світі»", short: "прогулянка", period: "day" },
  { from: "12:30", to: "13:00", what: "Творча майстерня", short: "творча майстерня", period: "day" },
  { from: "13:00", to: "13:40", what: "Обід", short: "обід", period: "day" },
  { from: "14:00", to: "16:00", what: "Відпочинок", short: "відпочинок", period: "day" },
  { from: "16:00", to: "16:15", what: "Підвечірок", short: "підвечірок", period: "afternoon" },
  { from: "16:15", to: "17:10", what: "Англійська, польська", short: "англійська й польська", period: "afternoon" },
  { from: "17:10", to: "17:50", what: "Перша вечеря", short: "вечеря", period: "afternoon" },
  { from: "17:50", to: "19:00", what: "Мова, читання, письмо, підготовка до свят, музика", short: "читання й музика", period: "evening" },
  { from: "19:00", to: "19:15", what: "Друга вечеря", short: "друга вечеря", period: "evening" },
  { from: "19:15", to: "20:00", what: "Рухливі ігри", short: "рухливі ігри", period: "evening" },
];

/** Labels shown on the hero day bar (desktop), chosen so that they do not collide. */
export const BAR_LABELS = ["8:00", "9:00", "10:00", "11:20", "13:00", "14:00", "16:15", "17:50", "19:15"] as const;

export const toMin = (t: string): number => {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};
export const DAY_START = toMin("8:00");
export const DAY_END = toMin("20:00");
export const pct = (t: string): number => ((toMin(t) - DAY_START) / (DAY_END - DAY_START)) * 100;

/** W-F023 — документи для вступу. */
export const DOCUMENTS = [
  "Копія свідоцтва про народження дитини",
  "Копія паспорта та ІПН одного з батьків",
  "Довідка про стан здоров’я",
  "Форма про щеплення № 063/о або письмова відмова",
  "Аналізи за формою № 220/о",
] as const;
