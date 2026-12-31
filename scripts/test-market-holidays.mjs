
import assert from "node:assert/strict";
import { marketSessions } from "../src/live-quotes.js";
import { withUsHolidays, usHolidayLabel, US_HOLIDAYS, NYSE_HOLIDAY_URL } from "../src/market-holidays.js";
import fs from "node:fs";

const cases = [
  ["2026-12-31T10:00:00+08:00", true, false],
  ["2026-12-31T23:00:00+08:00", false, true],
  // 01:00 Taipei on Jan 1 is still 12:00 ET on Dec 31 in New York.
  ["2027-01-01T01:00:00+08:00", false, true],
  ["2027-01-01T10:00:00+08:00", false, false],
  ["2027-01-01T23:00:00+08:00", false, false],
  ["2027-01-02T01:00:00+08:00", false, false],
  ["2027-01-04T10:00:00+08:00", true, false],
  ["2027-01-04T23:00:00+08:00", false, true],
  // MLK day: Taiwan is open on Jan 18; the US is closed that evening.
  ["2027-01-18T10:00:00+08:00", true, false],
  ["2027-01-18T23:00:00+08:00", false, false],
  // Taiwan Lunar New Year: US remains open.
  ["2027-02-04T10:00:00+08:00", false, false],
  ["2027-02-04T23:00:00+08:00", false, true],
  ["2026-12-25T10:00:00+08:00", false, false],
  ["2026-12-25T23:00:00+08:00", false, false],
  // Friday after Thanksgiving 2027: NYSE closes early at 13:00 ET.
  ["2027-11-27T01:59:00+08:00", false, true],
  ["2027-11-27T02:00:00+08:00", false, false],
  // Jan 1, 2028 is a Saturday; NYSE remains open on Friday Dec 31, 2027, while Taiwan is closed.
  ["2027-12-31T10:00:00+08:00", false, false],
  ["2027-12-31T23:00:00+08:00", false, true],
];
for (const [time, tw, us] of cases) {
  const s = marketSessions(new Date(time));
  assert.equal(s.twOpen, tw, time + " TW");
  assert.equal(s.usOpen, us, time + " US");
}
const data = JSON.parse(fs.readFileSync(new URL("../public/data/us-macro-calendar.json", import.meta.url), "utf8"));
const original = JSON.stringify(data.events);
const merged = withUsHolidays(data.events, "2026-12-30");
assert.equal(JSON.stringify(data.events), original);
const ny = merged.find(e => e.id === "nyseHoliday-2027-01-01");
assert(ny, "New Year's Day NYSE closure missing");
assert.equal(ny.officialUrl, NYSE_HOLIDAY_URL);
assert(merged.some(e => e.id === "nyseHoliday-2027-01-18"));
assert.deepEqual(withUsHolidays(merged, "2026-12-30"), merged);
for (const e of data.events) assert(merged.includes(e), "original macro event lost");
for (let i = 1; i < merged.length; i++) assert(merged[i - 1].dayEt <= merged[i].dayEt);
assert(!withUsHolidays([], "2027-01-02").some(e => e.dayEt === "2027-01-01"));
assert(withUsHolidays([], "2027-01-01").some(e => e.dayEt === "2027-01-01"));
assert.equal(usHolidayLabel(ny, "zh-Hant"), "美股休市 · 元旦");
assert.equal(usHolidayLabel(ny, "en"), "US market closed · New Year's Day");
assert.equal(usHolidayLabel(ny, "zh-Hans"), "美股休市 · 元旦");
assert.equal(usHolidayLabel(ny, "ja"), "米国市場休場 · 元日");
for (const day of Object.keys(US_HOLIDAYS)) {
  const wd = new Date(day + "T12:00:00Z").getUTCDay();
  assert(wd !== 0 && wd !== 6, day + " falls on weekend");
}
console.log("market holidays: all checks passed");
