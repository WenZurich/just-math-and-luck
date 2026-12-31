/**
 * Display-only exchange holiday calendars. Does not affect stock selection or the paper ledger.
 * TWSE: https://www.twse.com.tw/zh/trading/holiday.html (2026–2027)
 * NYSE: https://www.nyse.com/markets/hours-calendars (2027–2029)
 * Unscheduled closures (e.g. typhoons) are not listed here.
 */
export const NYSE_HOLIDAY_URL = "https://www.nyse.com/markets/hours-calendars";

export const TW_HOLIDAYS = new Set([
  "2026-01-01",
  "2026-02-12",
  "2026-02-13",
  "2026-02-16",
  "2026-02-17",
  "2026-02-18",
  "2026-02-19",
  "2026-02-20",
  "2026-02-27",
  "2026-04-03",
  "2026-04-06",
  "2026-05-01",
  "2026-06-19",
  "2026-09-25",
  "2026-09-28",
  "2026-10-09",
  "2026-10-26",
  "2026-12-25",
  "2027-01-01",
  "2027-02-02",
  "2027-02-03",
  "2027-02-04",
  "2027-02-05",
  "2027-02-08",
  "2027-02-09",
  "2027-02-10",
  "2027-03-01",
  "2027-04-05",
  "2027-04-06",
  "2027-04-30",
  "2027-06-09",
  "2027-09-15",
  "2027-09-28",
  "2027-10-11",
  "2027-10-25",
  "2027-12-24",
  "2027-12-31"
]);

export const US_HOLIDAYS = {
  "2027-01-01": [
    "newYear",
    "元旦",
    "New Year's Day",
    "元旦",
    "元日"
  ],
  "2027-01-18": [
    "mlk",
    "馬丁路德金紀念日",
    "Martin Luther King, Jr. Day",
    "马丁路德金纪念日",
    "キング牧師記念日"
  ],
  "2027-02-15": [
    "washington",
    "華盛頓誕辰紀念日",
    "Washington's Birthday",
    "华盛顿诞辰纪念日",
    "ワシントン誕生日"
  ],
  "2027-03-26": [
    "goodFriday",
    "耶穌受難日",
    "Good Friday",
    "耶稣受难日",
    "聖金曜日"
  ],
  "2027-05-31": [
    "memorial",
    "陣亡將士紀念日",
    "Memorial Day",
    "阵亡将士纪念日",
    "戦没将兵追悼記念日"
  ],
  "2027-06-18": [
    "juneteenth",
    "六月節",
    "Juneteenth",
    "六月节",
    "ジューンティーンス"
  ],
  "2027-07-05": [
    "independence",
    "美國獨立紀念日（補假）",
    "Independence Day (observed)",
    "美国独立纪念日（补假）",
    "独立記念日（振替）"
  ],
  "2027-09-06": [
    "labor",
    "美國勞動節",
    "Labor Day",
    "美国劳动节",
    "米国労働者の日"
  ],
  "2027-11-25": [
    "thanksgiving",
    "感恩節",
    "Thanksgiving Day",
    "感恩节",
    "感謝祭"
  ],
  "2027-12-24": [
    "christmas",
    "聖誕節（補假）",
    "Christmas Day (observed)",
    "圣诞节（补假）",
    "クリスマス（振替）"
  ],
  "2028-01-17": [
    "mlk",
    "馬丁路德金紀念日",
    "Martin Luther King, Jr. Day",
    "马丁路德金纪念日",
    "キング牧師記念日"
  ],
  "2028-02-21": [
    "washington",
    "華盛頓誕辰紀念日",
    "Washington's Birthday",
    "华盛顿诞辰纪念日",
    "ワシントン誕生日"
  ],
  "2028-04-14": [
    "goodFriday",
    "耶穌受難日",
    "Good Friday",
    "耶稣受难日",
    "聖金曜日"
  ],
  "2028-05-29": [
    "memorial",
    "陣亡將士紀念日",
    "Memorial Day",
    "阵亡将士纪念日",
    "戦没将兵追悼記念日"
  ],
  "2028-06-19": [
    "juneteenth",
    "六月節",
    "Juneteenth",
    "六月节",
    "ジューンティーンス"
  ],
  "2028-07-04": [
    "independence",
    "美國獨立紀念日",
    "Independence Day",
    "美国独立纪念日",
    "独立記念日"
  ],
  "2028-09-04": [
    "labor",
    "美國勞動節",
    "Labor Day",
    "美国劳动节",
    "米国労働者の日"
  ],
  "2028-11-23": [
    "thanksgiving",
    "感恩節",
    "Thanksgiving Day",
    "感恩节",
    "感謝祭"
  ],
  "2028-12-25": [
    "christmas",
    "聖誕節",
    "Christmas Day",
    "圣诞节",
    "クリスマス"
  ],
  "2029-01-01": [
    "newYear",
    "元旦",
    "New Year's Day",
    "元旦",
    "元日"
  ],
  "2029-01-15": [
    "mlk",
    "馬丁路德金紀念日",
    "Martin Luther King, Jr. Day",
    "马丁路德金纪念日",
    "キング牧師記念日"
  ],
  "2029-02-19": [
    "washington",
    "華盛頓誕辰紀念日",
    "Washington's Birthday",
    "华盛顿诞辰纪念日",
    "ワシントン誕生日"
  ],
  "2029-03-30": [
    "goodFriday",
    "耶穌受難日",
    "Good Friday",
    "耶稣受难日",
    "聖金曜日"
  ],
  "2029-05-28": [
    "memorial",
    "陣亡將士紀念日",
    "Memorial Day",
    "阵亡将士纪念日",
    "戦没将兵追悼記念日"
  ],
  "2029-06-19": [
    "juneteenth",
    "六月節",
    "Juneteenth",
    "六月节",
    "ジューンティーンス"
  ],
  "2029-07-04": [
    "independence",
    "美國獨立紀念日",
    "Independence Day",
    "美国独立纪念日",
    "独立記念日"
  ],
  "2029-09-03": [
    "labor",
    "美國勞動節",
    "Labor Day",
    "美国劳动节",
    "米国労働者の日"
  ],
  "2029-11-22": [
    "thanksgiving",
    "感恩節",
    "Thanksgiving Day",
    "感恩节",
    "感謝祭"
  ],
  "2029-12-25": [
    "christmas",
    "聖誕節",
    "Christmas Day",
    "圣诞节",
    "クリスマス"
  ]
};

const US_CLOSED = new Set([...Object.keys(US_HOLIDAYS), ...["2026-12-25"]]);

export function isTwHoliday(day) {
  return TW_HOLIDAYS.has(day);
}
export function isUsHoliday(day) {
  return US_CLOSED.has(day);
}

// NYSE early closes: core session ends 13:00 ET.
export const US_EARLY_CLOSES = new Set(["2027-11-26", "2028-07-03", "2028-11-24", "2029-07-03", "2029-11-23", "2029-12-24"]);

export function newYorkParts(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(date);
  const get = (k) => parts.find((p) => p.type === k)?.value;
  return { ymd: get("year") + "-" + get("month") + "-" + get("day"), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const HOLIDAY_PREFIX = {
  "zh-Hant": "美股休市",
  en: "US market closed",
  "zh-Hans": "美股休市",
  ja: "米国市場休場",
};
const LANG_INDEX = { "zh-Hant": 0, en: 1, "zh-Hans": 2, ja: 3 };

export function usHolidayLabel(ev, lang) {
  const h = US_HOLIDAYS[ev?.dayEt];
  const prefix = HOLIDAY_PREFIX[lang] || HOLIDAY_PREFIX["zh-Hant"];
  if (!h) return prefix;
  return prefix + " · " + h[1 + (LANG_INDEX[lang] ?? 0)];
}

function shiftDay(day, n) {
  const d = new Date(day + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Merge all-day NYSE closures into the displayed US events, in chronological order. */
export function withUsHolidays(events, todayEt) {
  const base = Array.isArray(events) ? events.filter((e) => e?.eventKey !== "nyseHoliday") : [];
  const end = shiftDay(todayEt, 35);
  const holidays = Object.entries(US_HOLIDAYS)
    .filter(([day]) => day >= todayEt && day <= end)
    .map(([day, h]) => ({
      id: "nyseHoliday-" + day,
      eventKey: "nyseHoliday",
      eventName: "US market closed · " + h[2],
      shortName: "US market closed",
      importance: "med",
      highImpact: false,
      // Date anchor only. The UI displays the date without a time.
      scheduledAt: day + "T14:30:00.000Z",
      dayEt: day,
      periodLabel: null,
      source: "nyse",
      officialUrl: NYSE_HOLIDAY_URL,
    }));
  // A holiday is an all-day event and appears before releases on the same day.
  return [...base, ...holidays].sort((a, b) => {
    const byDay = String(a.dayEt).localeCompare(String(b.dayEt));
    if (byDay) return byDay;
    if (a.eventKey === "nyseHoliday") return -1;
    if (b.eventKey === "nyseHoliday") return 1;
    return String(a.scheduledAt).localeCompare(String(b.scheduledAt));
  });
}
