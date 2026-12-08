// Page behaviour: mobile menu, bottom call bar, the lived day (effect 2), seven stars (effect 3), photo reveal (effect 5).
// Everything is progressive: without JS the content is visible and links work.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasIO = "IntersectionObserver" in window;

/* ---------- Mobile menu: open/close, Esc, focus kept inside, closes on anchor ---------- */
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
const label = toggle?.querySelector<HTMLElement>("[data-menu-label]");
if (toggle && menu) {
  const focusables = () =>
    [toggle, ...menu.querySelectorAll<HTMLElement>("a[href], [tabindex='0']")].filter((el) => el.offsetParent !== null);
  const setOpen = (open: boolean, restoreFocus = true) => {
    toggle.setAttribute("aria-expanded", String(open));
    if (label) label.textContent = open ? "Закрити" : "Меню";
    menu.hidden = !open;
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) menu.querySelector<HTMLElement>("a[href]")?.focus();
    else if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("[data-menu-link]")) setOpen(false, false);
  });
  document.addEventListener("keydown", (e) => {
    if (menu.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    if (e.key === "Tab") {
      const list = focusables();
      const first = list[0];
      const last = list[list.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches && !menu.hidden) setOpen(false, false); });
}

/* ---------- Bottom call bar (phones): after the hero, not over contacts/footer ---------- */
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
if (bar && hero && hasIO) {
  let heroVisible = true;
  let endVisible = false;
  const update = () => bar.classList.toggle("is-shown", !heroVisible && !endVisible);
  new IntersectionObserver(([e]) => { heroVisible = !!e?.isIntersecting; update(); }).observe(hero);
  if (contacts) {
    new IntersectionObserver((entries) => {
      for (const e of entries) endVisible = e.isIntersecting || e.boundingClientRect.top < 0;
      update();
    }).observe(contacts);
  }
}

/* ---------- Effect 2: the day is lived while scrolling ---------- */
const sched = document.querySelector<HTMLElement>("[data-schedule]");
if (sched && hasIO && !reduce) {
  sched.setAttribute("data-live", "");
  const rows = [...sched.querySelectorAll<HTMLElement>("[data-slot]")];
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const row = e.target as HTMLElement;
      const passed = e.isIntersecting || e.boundingClientRect.top < 0;
      row.classList.toggle("is-passed", passed);
    }
    const active = rows.filter((r) => r.classList.contains("is-passed")).pop();
    rows.forEach((r) => r.classList.toggle("is-active", r === active));
  }, { rootMargin: "0px 0px -45% 0px" });
  rows.forEach((r) => io.observe(r));
}

/* ---------- Effect 3: the seven stars light up one by one, once ---------- */
const starSets = document.querySelectorAll<HTMLElement>("[data-stars]");
if (reduce || !hasIO) starSets.forEach((s) => s.classList.add("is-lit"));
else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-lit"); io.unobserve(e.target); }
  }, { threshold: 0.6 });
  starSets.forEach((s) => io.observe(s));
}

/* ---------- Effect 5: photos in «Простір» open once ---------- */
const photos = document.querySelector<HTMLElement>("[data-photos]");
if (photos && hasIO && !reduce && photos.getBoundingClientRect().top > window.innerHeight) {
  photos.classList.add("is-armed");
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { photos.classList.add("is-open"); io.disconnect(); }
  }, { rootMargin: "0px 0px -15% 0px" });
  io.observe(photos);
}

/* ---------- Current section in the desktop nav ---------- */
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>(".hdr__nav a[href^='#']")];
if (navLinks.length && hasIO) {
  const byId = new Map(navLinks.map((a) => [a.getAttribute("href")!.slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      navLinks.forEach((a) => a.removeAttribute("aria-current"));
      byId.get(e.target.id)?.setAttribute("aria-current", "true");
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}
