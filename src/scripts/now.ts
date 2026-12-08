// «Зараз у садочку»: places the marker on the hero day bar by the time in Europe/Kyiv (schedule W-F022).
// Without JS the bar and the card show «Працюємо пн–пт, 8:00–20:00» and no marker (space reserved, no layout shift).
import { SCHEDULE, toMin, DAY_START, DAY_END } from "../data/site";

interface NowState { label: string; what: string; p: number; open: boolean; }

function kyivNow(date = new Date()): { day: number; min: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Kyiv", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function stateAt(day: number, min: number): NowState {
  const weekday = day >= 1 && day <= 5;
  if (!weekday) return { label: "Працюємо пн–пт, 8:00–20:00", what: "", p: 0, open: false };
  if (min < DAY_START) return { label: "Садочок відчиняється о 8:00", what: "", p: 0, open: false };
  if (min >= DAY_END) {
    return day === 5
      ? { label: "Працюємо пн–пт, 8:00–20:00", what: "", p: 0, open: false }
      : { label: "Садочок відчиняється о 8:00", what: "", p: 0, open: false };
  }
  const p = ((min - DAY_START) / (DAY_END - DAY_START)) * 100;
  const cur = SCHEDULE.find((s) => min >= toMin(s.from) && min < toMin(s.to));
  if (cur) return { label: `Зараз у садочку, ${cur.from}–${cur.to}:`, what: cur.what.toLowerCase(), p, open: true };
  const next = SCHEDULE.find((s) => toMin(s.from) > min);
  return next
    ? { label: `Далі о ${next.from}:`, what: next.what.toLowerCase(), p, open: true }
    : { label: "Працюємо пн–пт, 8:00–20:00", what: "", p, open: true };
}

function render(): void {
  const { day, min } = kyivNow();
  const st = stateAt(day, min);
  document.querySelectorAll<HTMLElement>("[data-now-label]").forEach((el) => { el.textContent = st.label; });
  document.querySelectorAll<HTMLElement>("[data-now-what]").forEach((el) => { el.textContent = st.what; });
  document.querySelectorAll<HTMLElement>("[data-now-progress]").forEach((el) => { el.style.setProperty("--p", String(st.p / 100)); });

  const marker = document.querySelector<HTMLElement>("[data-now]");
  if (marker) {
    marker.classList.toggle("is-open", st.open);
    marker.classList.toggle("is-late", st.p > 50);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && st.open && !marker.dataset.placed) {
      // Effect 1: the marker rides along the bar to the current hour, once, after the fonts are in.
      marker.classList.add("is-moving");
      requestAnimationFrame(() => requestAnimationFrame(() => marker.style.setProperty("--p", String(st.p))));
    } else {
      marker.style.setProperty("--p", String(st.p));
    }
    marker.dataset.placed = "1";
  }
  document.querySelector("[data-daycard]")?.classList.add("is-ready");
}

const start = () => { render(); window.setInterval(render, 60_000); };
if (document.fonts?.ready) document.fonts.ready.then(start, start); else start();
