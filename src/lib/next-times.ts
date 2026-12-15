/**
 * The next free times shown on a doctor's page once online booking is live (NextTimes.astro). Pure, so the test runs
 * without a browser. Only syntax Node can strip: test/next-times.test.mjs imports this file directly.
 */
export type ApiSlot = { id: string; startsAt: string; available: boolean };
export type NextTime = { slotId: string; /** YYYY-MM-DD in Hyderabad. */ date: string; day: string; time: string; spoken: string };

const TZ = 'Asia/Kolkata';
const part = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-IN', { timeZone: TZ, ...options });
const isoDate = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const weekday = part({ weekday: 'short' });
const longWeekday = part({ weekday: 'long' });
const dayNumber = part({ day: 'numeric' });
const month = part({ month: 'short' });
const longMonth = part({ month: 'long' });
const clock = part({ hour: 'numeric', minute: '2-digit', hour12: true });

/** Up to `max` free times, at most `perDay` on one day, so the list shows a choice of days and not one morning. */
export function nextTimes(slots: readonly ApiSlot[], max = 4, perDay = 2): NextTime[] {
  const free = slots
    .filter((s) => s.available && !Number.isNaN(Date.parse(s.startsAt)))
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const seen = new Map<string, number>();
  const out: NextTime[] = [];
  for (const s of free) {
    if (out.length >= max) break;
    const at = new Date(s.startsAt);
    const date = isoDate.format(at);
    const n = seen.get(date) ?? 0;
    if (n >= perDay) continue;
    seen.set(date, n + 1);
    const time = clock.format(at).replace(/\s/g, ' ').toUpperCase();
    out.push({
      slotId: s.id,
      date,
      day: `${weekday.format(at)} ${dayNumber.format(at)} ${month.format(at)}`,
      time,
      spoken: `${longWeekday.format(at)} ${dayNumber.format(at)} ${longMonth.format(at)}, ${time}`,
    });
  }
  return out;
}
