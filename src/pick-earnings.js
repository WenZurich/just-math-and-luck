/**
 * 今日選股: 「財報快到了」 note for US picks (display-only; never touches picking math or the ledger).
 *
 * Data: data/us-picks-earnings.json (scripts/fetch-picks-earnings.mjs, Yahoo calendarEvents).
 * The date is a US calendar day, so "days left" is counted from today's date in New York.
 * Only reports within the next PICK_EARN_WINDOW_DAYS (incl. today) are shown; past dates,
 * missing dates and anything malformed show nothing (never guessed).
 */
export const PICK_EARN_WINDOW_DAYS = 14;

const YMD = /^\d{4}-\d{2}-\d{2}$/;

/** Today's calendar day in New York as YYYY-MM-DD. */
export function nyToday(now = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
  } catch {
    return "";
  }
}

function dayNum(ymd) {
  const [y, m, d] = ymd.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}

/**
 * @param {{date?:string,isEstimate?:boolean|null}|null|undefined} ev
 * @param {string} todayNy YYYY-MM-DD (New York)
 * @returns {{date:string, days:number, isEstimate:boolean}|null}
 */
export function pickEarningsInfo(ev, todayNy, windowDays = PICK_EARN_WINDOW_DAYS) {
  if (!ev || typeof ev.date !== "string" || !YMD.test(ev.date) || !YMD.test(todayNy || "")) return null;
  const days = dayNum(ev.date) - dayNum(todayNy);
  if (!Number.isFinite(days) || days < 0 || days > windowDays) return null;
  return { date: ev.date, days, isEstimate: ev.isEstimate === true };
}

/** "12/17（週四）"-style label in the reader's locale; the date is treated as a plain calendar day. */
export function pickEarningsDateLabel(ymd, locale) {
  const [y, m, d] = ymd.split("-").map(Number);
  try {
    return new Intl.DateTimeFormat(locale, { month: "numeric", day: "numeric", weekday: "short", timeZone: "UTC" }).format(
      new Date(Date.UTC(y, m - 1, d)),
    );
  } catch {
    return `${m}/${d}`;
  }
}
