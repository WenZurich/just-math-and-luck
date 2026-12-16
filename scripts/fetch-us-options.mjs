#!/usr/bin/env node
/**
 * Fetch US equity light fundamentals + options snapshot (public APIs only).
 * Writes public/data/us-options-snapshot.json (+ docs/data/ when present).
 *
 * Revenue / earnings trend = true year-over-year (latest quarter vs the same
 * quarter one year earlier). Needs ≥5 quarterly points from Yahoo timeseries
 * (fallback: SEC companyfacts). Never invents numbers and never silently falls
 * back to a 3-quarters-earlier / 4-quarter compare; missing YoY → incomplete.
 *
 * Primary framework: McMillan《選擇權策略完全手冊》
 *   (research-library id book-mcmillan-options-handbook)
 * Light equity quality filter is secondary; options education is primary.
 *
 * Manual: node scripts/fetch-us-options.mjs
 * Optional later: after daily-scan writes latest.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { annualizedHistVol } from "./math-core.mjs";
import { SEC_UA } from "./sec-contact.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const LATEST = path.join(ROOT, "public/data/latest.json");
const LIBRARY = path.join(ROOT, "public/data/research-library.json");
const OUT_PUBLIC = path.join(ROOT, "public/data/us-options-snapshot.json");
const OUT_DOCS = path.join(ROOT, "docs/data/us-options-snapshot.json");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const DEFAULT_LIMIT = 8;
const SLEEP_MS = 400;
const PRIMARY_BOOK_ID = "book-mcmillan-options-handbook";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function round(n, d = 4) {
  if (n == null || !Number.isFinite(n)) return null;
  const p = 10 ** d;
  return Math.round(n * p) / p;
}

function raw(obj) {
  if (obj == null) return null;
  if (typeof obj === "number") return Number.isFinite(obj) ? obj : null;
  if (typeof obj === "object" && "raw" in obj) {
    const n = obj.raw;
    return typeof n === "number" && Number.isFinite(n) ? n : null;
  }
  return null;
}

function isUsTicker(t) {
  if (!t) return false;
  const s = String(t).toUpperCase();
  if (s.endsWith(".TW") || s.endsWith(".TWO")) return false;
  if (s.startsWith("^") || s.includes("=")) return false;
  return /^[A-Z][A-Z0-9.-]{0,11}$/.test(s);
}

function pickTickers(latest, limit) {
  const seen = new Set();
  const out = [];
  const push = (row) => {
    const t = String(row?.ticker || "").toUpperCase();
    if (!isUsTicker(t) || seen.has(t)) return;
    seen.add(t);
    out.push({
      ticker: t,
      name: row.name || t,
      price: row.price ?? null,
      dayPct: row.dayPct ?? null,
      screens: row.screens || [],
    });
  };
  for (const row of latest?.top5 || []) {
    if ((row.market || "").toUpperCase() === "US" || isUsTicker(row.ticker)) push(row);
  }
  for (const row of latest?.us || []) push(row);
  return out.slice(0, limit);
}

async function yahooSession() {
  const warm = await fetch("https://fc.yahoo.com", {
    headers: { "User-Agent": UA },
    redirect: "manual",
  });
  const cookies = (warm.headers.getSetCookie?.() || [])
    .map((c) => c.split(";")[0])
    .join("; ");
  const crumbRes = await fetch(
    "https://query1.finance.yahoo.com/v1/test/getcrumb",
    { headers: { "User-Agent": UA, Cookie: cookies } }
  );
  if (!crumbRes.ok) {
    return { ok: false, error: `crumb HTTP ${crumbRes.status}`, cookies: "", crumb: "" };
  }
  const crumb = (await crumbRes.text()).trim();
  if (!crumb || crumb.includes("{")) {
    return { ok: false, error: "crumb parse failed", cookies, crumb: "" };
  }
  return { ok: true, cookies, crumb };
}

async function yahooJson(session, urlPath) {
  const sep = urlPath.includes("?") ? "&" : "?";
  const hosts = ["query1.finance.yahoo.com", "query2.finance.yahoo.com"];
  let lastStatus = 0;
  for (const host of hosts) {
    const url = `https://${host}${urlPath}${sep}crumb=${encodeURIComponent(session.crumb)}`;
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": UA,
          Cookie: session.cookies,
          Accept: "application/json",
        },
      });
      lastStatus = res.status;
      if (!res.ok) continue;
      try {
        return { ok: true, status: res.status, data: await res.json(), host };
      } catch {
        continue;
      }
    } catch {
      continue;
    }
  }
  return { ok: false, status: lastStatus, data: null };
}

/** True YoY band: within ±8% counts as flat (same as the previous 4-quarter screen). */
export const YOY_FLAT_BAND = 8;
export const YOY_MIN_QUARTERS = 5;
export const YOY_MIN_DAYS = 330;
export const YOY_MAX_DAYS = 400;

const INCOMPLETE_YOY = Object.freeze({
  label: null,
  pct: null,
  incomplete: true,
  basis: "yoy",
});

function daysBetween(a, b) {
  const da = Date.parse(a);
  const db = Date.parse(b);
  if (!Number.isFinite(da) || !Number.isFinite(db)) return null;
  return (da - db) / 86_400_000;
}

function normalizeQuarterPoint(p) {
  if (p == null) return null;
  if (typeof p === "number" && Number.isFinite(p)) return null; // date required; never invent a period
  if (typeof p === "object") {
    const date = p.date || p.asOfDate || p.end || null;
    const value = p.value ?? p.val ?? raw(p.reportedValue);
    if (!date || value == null || !Number.isFinite(value)) return null;
    return { date: String(date).slice(0, 10), value };
  }
  return null;
}

/**
 * True year-over-year: latest quarter vs the same quarter one year earlier.
 * Requires ≥5 quarterly points and a counterpart 330–400 days earlier.
 * Missing / unmatched / zero-denominator → incomplete (UI: 資料不足).
 * Never falls back to a 3-quarters-earlier compare.
 *
 * @param {Array<{date:string,value:number}|{asOfDate:string,val:number}>} points
 */
export function yoyTrendFromQuarters(points) {
  if (!Array.isArray(points)) {
    return { ...INCOMPLETE_YOY, quartersAvailable: 0 };
  }
  const byDate = new Map();
  for (const rawPt of points) {
    const p = normalizeQuarterPoint(rawPt);
    if (!p) continue;
    if (!byDate.has(p.date)) byDate.set(p.date, p);
  }
  const sorted = [...byDate.values()].sort((a, b) => b.date.localeCompare(a.date));
  const available = sorted.length;
  if (available < YOY_MIN_QUARTERS) {
    return { ...INCOMPLETE_YOY, quartersAvailable: available };
  }
  const latest = sorted[0];
  let yearAgo = null;
  let bestDiff = Infinity;
  for (const p of sorted.slice(1)) {
    const days = daysBetween(latest.date, p.date);
    if (days == null || days < YOY_MIN_DAYS || days > YOY_MAX_DAYS) continue;
    const diff = Math.abs(days - 365);
    if (diff < bestDiff) {
      bestDiff = diff;
      yearAgo = p;
    }
  }
  if (!yearAgo) {
    return { ...INCOMPLETE_YOY, quartersAvailable: available, latestQuarter: latest.date };
  }
  if (yearAgo.value === 0) {
    return {
      ...INCOMPLETE_YOY,
      quartersAvailable: available,
      latestQuarter: latest.date,
      yearAgoQuarter: yearAgo.date,
    };
  }
  const pct = ((latest.value - yearAgo.value) / Math.abs(yearAgo.value)) * 100;
  if (!Number.isFinite(pct)) {
    return {
      ...INCOMPLETE_YOY,
      quartersAvailable: available,
      latestQuarter: latest.date,
      yearAgoQuarter: yearAgo.date,
    };
  }
  let label = "flat";
  if (pct > YOY_FLAT_BAND) label = "up";
  else if (pct < -YOY_FLAT_BAND) label = "down";
  return {
    label,
    pct: round(pct, 2),
    incomplete: false,
    basis: "yoy",
    latestQuarter: latest.date,
    yearAgoQuarter: yearAgo.date,
    latestValue: latest.value,
    yearAgoValue: yearAgo.value,
    quartersAvailable: available,
  };
}

export function parseYahooTimeseries(data, typeName) {
  const out = [];
  for (const s of data?.timeseries?.result || []) {
    const k = s?.meta?.type?.[0];
    if (k !== typeName) continue;
    for (const x of s[k] || []) {
      const value = raw(x?.reportedValue);
      if (x?.asOfDate && value != null) {
        out.push({ date: String(x.asOfDate).slice(0, 10), value, currency: x?.currencyCode || null });
      }
    }
  }
  // One currency per series: a YoY ratio across EUR and USD points would be meaningless.
  const newest = [...out].sort((a, b) => b.date.localeCompare(a.date))[0];
  const cur = newest?.currency ?? null;
  return out.filter((p) => (p.currency ?? null) === cur).map(({ date, value }) => ({ date, value }));
}

/**
 * Revenue series from a Yahoo timeseries payload. Most US filers report quarterlyTotalRevenue;
 * foreign private issuers such as ASML (20-F/6-K, no us-gaap 10-Q facts on SEC) only carry
 * quarterlyOperatingRevenue. Use TotalRevenue when it can give a YoY, else OperatingRevenue,
 * else whichever has data. Values are taken exactly as Yahoo reports them.
 */
export function pickYahooRevenue(data) {
  const total = parseYahooTimeseries(data, "quarterlyTotalRevenue");
  if (!yoyTrendFromQuarters(total).incomplete) return { points: total, type: "quarterlyTotalRevenue" };
  const op = parseYahooTimeseries(data, "quarterlyOperatingRevenue");
  if (!yoyTrendFromQuarters(op).incomplete) return { points: op, type: "quarterlyOperatingRevenue" };
  return total.length >= op.length
    ? { points: total, type: "quarterlyTotalRevenue" }
    : { points: op, type: "quarterlyOperatingRevenue" };
}

async function fetchYahooQuarterlyIncome(session, ticker) {
  const p2 = Math.floor(Date.now() / 1000);
  const p1 = p2 - 86400 * 2000;
  const res = await yahooJson(
    session,
    `/ws/fundamentals-timeseries/v1/finance/timeseries/${encodeURIComponent(ticker)}?type=quarterlyTotalRevenue,quarterlyOperatingRevenue,quarterlyNetIncome&period1=${p1}&period2=${p2}`
  );
  if (!res.ok) return { ok: false, revenue: [], netIncome: [] };
  const rev = pickYahooRevenue(res.data);
  return {
    ok: true,
    revenue: rev.points,
    revenueType: rev.type,
    netIncome: parseYahooTimeseries(res.data, "quarterlyNetIncome"),
  };
}

const SEC_REV_CONCEPTS = [
  "RevenueFromContractWithCustomerExcludingAssessedTax",
  "Revenues",
  "SalesRevenueNet",
  "RevenueFromContractWithCustomerIncludingAssessedTax",
];
const SEC_NI_CONCEPTS = [
  "NetIncomeLoss",
  "ProfitLoss",
  "NetIncomeLossAvailableToCommonStockholdersBasic",
];

function cik10ForTicker(ticker) {
  try {
    const j = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/company-profiles.json"), "utf8"));
    const cik = j?.us?.[String(ticker).toUpperCase()]?.cik;
    if (!cik) return null;
    const digits = String(cik).replace(/\D/g, "");
    return digits ? digits.padStart(10, "0") : null;
  } catch {
    return null;
  }
}

function quarterlyFromConcept(block) {
  const units = block?.units || {};
  const unitKey = units.USD ? "USD" : Object.keys(units)[0];
  if (!unitKey) return [];
  const byEnd = new Map();
  for (const x of units[unitKey] || []) {
    if (x?.end == null || x?.start == null || !Number.isFinite(x.val)) continue;
    const start = Date.parse(x.start);
    const end = Date.parse(x.end);
    if (!Number.isFinite(start) || !Number.isFinite(end)) continue;
    const days = (end - start) / 86_400_000;
    if (days < 70 || days > 110) continue; // skip annual / YTD cumulative
    const date = String(x.end).slice(0, 10);
    const formScore = /10-K|10-Q/.test(x.form || "") ? 2 : 0;
    const prev = byEnd.get(date);
    if (!prev || formScore > prev.formScore) {
      byEnd.set(date, { date, value: x.val, formScore });
    }
  }
  return [...byEnd.values()].map(({ date, value }) => ({ date, value }));
}

export function newestQuarterDate(rows) {
  let d = "";
  for (const r of rows || []) {
    const x = String(r?.date || "");
    if (x > d) d = x;
  }
  return d;
}

/**
 * Pick one SEC concept series. Order: can compute YoY → NEWEST latest quarter → more rows.
 * (Before 2026-12-14 "more rows" beat "newest", so a long retired concept such as MU
 * `Revenues` ending 2018-05-31 or QLYS ending 2020-12-31 was shown as the current trend.)
 */
export function pickSecSeries(facts, concepts, fromConcept = quarterlyFromConcept) {
  let best = [];
  for (const c of concepts) {
    const rows = fromConcept(facts?.[c]);
    if (!rows.length) continue;
    const newest = newestQuarterDate(rows);
    const bestNewest = newestQuarterDate(best);
    const rowsYoy = !yoyTrendFromQuarters(rows).incomplete;
    const bestYoy = best.length ? !yoyTrendFromQuarters(best).incomplete : false;
    if (
      (rowsYoy && !bestYoy) ||
      (rowsYoy === bestYoy && (newest > bestNewest || (newest === bestNewest && rows.length > best.length)))
    ) {
      best = rows;
    }
  }
  return best;
}

/** A quarter that ended more than this many days ago is not "the latest quarter" any more. */
export const TREND_MAX_AGE_DAYS = 200;

export function isFreshTrend(trend, now = Date.now()) {
  if (!trend || trend.incomplete || !trend.latestQuarter) return false;
  const t = Date.parse(trend.latestQuarter);
  return Number.isFinite(t) && (now - t) / 86_400_000 <= TREND_MAX_AGE_DAYS;
}

/**
 * Choose the revenue / net-income series: Yahoo primary (if fresh YoY), then SEC 10-Q facts,
 * then Yahoo operating revenue — whichever FRESH candidate has the newest latest quarter wins;
 * ties keep that priority order. Nothing fresh → incomplete (never a stale year shown as current).
 * @param {Array<{points:Array, source:string}>} candidates in priority order
 */
export function chooseTrendSeries(candidates, now = Date.now()) {
  let best = null;
  for (const c of candidates) {
    const trend = yoyTrendFromQuarters(c.points);
    if (!isFreshTrend(trend, now)) continue;
    if (!best || trend.latestQuarter > best.trend.latestQuarter) best = { ...c, trend };
  }
  if (!best) {
    const anyQ = Math.max(0, ...candidates.map((c) => yoyTrendFromQuarters(c.points).quartersAvailable || 0));
    return { trend: { ...yoyTrendFromQuarters([]), quartersAvailable: anyQ }, source: null };
  }
  return { trend: attachTrendSource(best.trend, best.source), source: best.source };
}

async function fetchSecQuarterlyIncome(ticker) {
  if (!SEC_UA) return { ok: false, revenue: [], netIncome: [] };
  const cik = cik10ForTicker(ticker);
  if (!cik) return { ok: false, revenue: [], netIncome: [] };
  try {
    const res = await fetch(`https://data.sec.gov/api/xbrl/companyfacts/CIK${cik}.json`, {
      headers: { "User-Agent": SEC_UA, Accept: "application/json" },
    });
    if (!res.ok) return { ok: false, revenue: [], netIncome: [] };
    const facts = (await res.json())?.facts?.["us-gaap"] || {};
    return {
      ok: true,
      revenue: pickSecSeries(facts, SEC_REV_CONCEPTS),
      netIncome: pickSecSeries(facts, SEC_NI_CONCEPTS),
    };
  } catch {
    return { ok: false, revenue: [], netIncome: [] };
  }
}

function attachTrendSource(trend, source) {
  if (!trend || trend.incomplete) return trend;
  return { ...trend, source };
}

function scoreQuality(f) {
  /** Light equity hygiene before options education — not a buy signal. */
  const missing = [];
  const notes = [];
  let score = 0;
  let max = 0;

  const pe = f.trailingPE ?? f.forwardPE;
  max += 2;
  if (pe == null) missing.push("PE");
  else if (pe > 0 && pe < 25) {
    score += 2;
    notes.push("pe_ok");
  } else if (pe > 0 && pe < 45) {
    score += 1;
    notes.push("pe_elevated");
  } else notes.push("pe_stretched");

  max += 1;
  if (f.priceToBook == null) missing.push("PB");
  else if (f.priceToBook > 0 && f.priceToBook < 5) {
    score += 1;
    notes.push("pb_ok");
  } else if (f.priceToBook >= 5) notes.push("pb_high");

  max += 2;
  if (f.roe == null) missing.push("ROE");
  else if (f.roe >= 0.15) {
    score += 2;
    notes.push("roe_strong");
  } else if (f.roe >= 0.08) {
    score += 1;
    notes.push("roe_ok");
  } else notes.push("roe_weak");

  max += 2;
  if (f.debtToEquity == null) missing.push("debt");
  else if (f.debtToEquity < 80) {
    score += 2;
    notes.push("debt_low");
  } else if (f.debtToEquity < 150) {
    score += 1;
    notes.push("debt_ok");
  } else notes.push("debt_high");

  max += 2;
  if (f.revenueTrend?.incomplete) missing.push("revenueTrend");
  else if (f.revenueTrend?.label === "up") {
    score += 2;
    notes.push("rev_up");
  } else if (f.revenueTrend?.label === "flat") {
    score += 1;
    notes.push("rev_flat");
  } else if (f.revenueTrend?.label === "down") notes.push("rev_down");

  max += 1;
  if (f.earningsTrend?.incomplete) missing.push("earningsTrend");
  else if (f.earningsTrend?.label === "up") {
    score += 1;
    notes.push("earn_up");
  } else if (f.earningsTrend?.label === "down") notes.push("earn_down");

  const ratio = max > 0 ? score / max : 0;
  let gate = "watch";
  if (missing.length >= 4) gate = "incomplete";
  else if (ratio >= 0.65 && !(notes.includes("debt_high") && notes.includes("roe_weak")))
    gate = "pass";
  else if (ratio < 0.35) gate = "fail";

  return {
    score: round(ratio, 3),
    scoreRaw: score,
    scoreMax: max,
    gate,
    notes,
    missingFields: missing,
  };
}

function pickAtm(contracts, spot) {
  if (!contracts?.length || spot == null) return null;
  const usable = contracts.filter(
    (c) =>
      c &&
      typeof c.strike === "number" &&
      (c.impliedVolatility == null || c.impliedVolatility >= 0.02 || (c.bid ?? 0) > 0)
  );
  const pool = usable.length ? usable : contracts;
  return pool.reduce((best, c) =>
    Math.abs(c.strike - spot) < Math.abs(best.strike - spot) ? c : best
  );
}


/** Compact chain for paper fills — only public Yahoo fields; never invent premiums. */
function slimContract(c) {
  if (!c || typeof c.strike !== "number") return null;
  const last = c.lastPrice ?? null;
  const bid = c.bid ?? null;
  const ask = c.ask ?? null;
  let premium = null;
  if (typeof last === "number" && last >= 0) premium = last;
  else if (typeof bid === "number" && typeof ask === "number" && bid >= 0 && ask >= 0) {
    premium = (bid + ask) / 2;
  } else if (typeof bid === "number" && bid >= 0) premium = bid;
  else if (typeof ask === "number" && ask >= 0) premium = ask;
  if (premium == null || !Number.isFinite(premium) || premium < 0) return null;
  return {
    contractSymbol: c.contractSymbol || null,
    strike: c.strike,
    premium: round(premium, 4),
    lastPrice: typeof last === "number" ? round(last, 4) : null,
    bid: typeof bid === "number" ? round(bid, 4) : null,
    ask: typeof ask === "number" ? round(ask, 4) : null,
    volume: c.volume ?? null,
    openInterest: c.openInterest ?? null,
    inTheMoney: !!c.inTheMoney,
  };
}

function buildPaperChain(calls, puts, spot, expiration, expirationUnix) {
  const ATM_BAND = 8; // keep ±8 strikes around ATM for paper ticket
  const slimCalls = (calls || []).map(slimContract).filter(Boolean);
  const slimPuts = (puts || []).map(slimContract).filter(Boolean);
  if (!slimCalls.length && !slimPuts.length) return null;
  let atm = spot;
  if (!(typeof atm === "number" && Number.isFinite(atm))) {
    const pool = [...slimCalls, ...slimPuts];
    atm = pool.length ? pool.reduce((b, c) => (Math.abs(c.strike - (b?.strike ?? c.strike)) < Math.abs((atm ?? c.strike) - c.strike) ? c : b), pool[0]).strike : null;
  }
  const near = (arr) => {
    if (atm == null) return arr.slice(0, ATM_BAND * 2);
    return [...arr]
      .sort((a, b) => Math.abs(a.strike - atm) - Math.abs(b.strike - atm))
      .slice(0, ATM_BAND * 2)
      .sort((a, b) => a.strike - b.strike);
  };
  return {
    expiration,
    expirationUnix,
    underlyingPrice: typeof spot === "number" ? spot : null,
    asOfPremiumSource: "Yahoo options last/bid/ask (public)",
    multiplier: 100,
    calls: near(slimCalls),
    puts: near(slimPuts),
  };
}

function sanitizeIv(iv) {
  if (iv == null || !Number.isFinite(iv)) return null;
  if (iv < 0.02) return null;
  if (iv > 5) return null;
  return round(iv, 4);
}

function volRegime(atmIv, hv) {
  if (atmIv == null) return "unknown";
  if (hv == null || hv <= 0) return "iv_only";
  const ratio = atmIv / hv;
  if (ratio >= 1.25) return "iv_rich";
  if (ratio <= 0.8) return "iv_cheap";
  return "iv_fair";
}

function educationalSetups(row) {
  const iv = row.options?.atmIv;
  const hv = row.options?.historicalVol;
  const regime = volRegime(iv, hv);
  const setups = [
    { id: "covered-call", outlook: "mild_bull_or_flat", volBias: ["iv_fair", "iv_rich", "iv_only", "unknown"], plainRisk: "upside_capped" },
    { id: "protective-put", outlook: "own_shares_want_floor", volBias: ["iv_fair", "iv_cheap", "iv_only", "unknown"], plainRisk: "premium_cost" },
    { id: "vertical-spread", outlook: "directional_defined_risk", volBias: ["iv_fair", "iv_rich", "iv_cheap", "iv_only", "unknown"], plainRisk: "defined_max_loss" },
    { id: "calendar-diagonal", outlook: "time_and_vol_view", volBias: ["iv_cheap", "iv_fair", "iv_only"], plainRisk: "timing_and_iv_change" },
    { id: "straddle-strangle", outlook: "big_move_either_way", volBias: ["iv_cheap", "iv_fair"], plainRisk: "needs_large_move" },
    { id: "butterfly", outlook: "pin_near_strike", volBias: ["iv_rich", "iv_fair"], plainRisk: "narrow_profit_zone" },
  ];
  return setups.map((s) => ({
    ...s,
    shown: true,
    volRegime: regime,
    volAligned: s.volBias.includes(regime),
    ivNote: iv == null ? "iv_missing" : "iv_present",
  }));
}

/**
 * Next earnings date from Yahoo quoteSummary calendarEvents (public). Returned exactly as
 * Yahoo reports it (first earningsDate, YYYY-MM-DD in UTC, which is the US calendar day for
 * a midnight-UTC stamp); null when Yahoo has no date. Never guessed.
 */
export function nextEarningsFromCalendar(calendarEvents) {
  const cal = calendarEvents?.earnings || {};
  const dates = Array.isArray(cal.earningsDate) ? cal.earningsDate : [];
  if (!dates.length) return null;
  // Same rule as fetch-earnings.mjs fmtDate: Yahoo's own "fmt" first, else the unix stamp's UTC day.
  let date = null;
  const fmt = dates[0] && typeof dates[0] === "object" ? dates[0].fmt : null;
  if (typeof fmt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(fmt)) date = fmt;
  else {
    const n = raw(dates[0]);
    if (n == null) return null;
    const d = new Date((n > 1e12 ? n : n * 1000));
    if (Number.isNaN(d.getTime())) return null;
    date = d.toISOString().slice(0, 10);
  }
  return {
    date,
    isEstimate: typeof cal.isEarningsDateEstimate === "boolean" ? cal.isEarningsDateEstimate : null,
    source: "Yahoo quoteSummary calendarEvents",
  };
}

async function fetchFundamentals(session, ticker) {
  const modules = [
    "defaultKeyStatistics",
    "financialData",
    "summaryDetail",
    "calendarEvents",
  ].join(",");
  const [res, yahooTs] = await Promise.all([
    yahooJson(
      session,
      `/v10/finance/quoteSummary/${encodeURIComponent(ticker)}?modules=${modules}`
    ),
    fetchYahooQuarterlyIncome(session, ticker),
  ]);
  if (!res.ok) {
    return { ok: false, blocker: `Yahoo quoteSummary HTTP ${res.status}`, fundamentals: null };
  }
  const block = res.data?.quoteSummary?.result?.[0];
  if (!block) {
    return { ok: false, blocker: "Yahoo quoteSummary empty", fundamentals: null };
  }
  const ks = block.defaultKeyStatistics || {};
  const fd = block.financialData || {};
  const sd = block.summaryDetail || {};
  const earningsEvent = nextEarningsFromCalendar(block.calendarEvents);

  const yahooRevSource =
    yahooTs.revenueType === "quarterlyOperatingRevenue" ? "yahoo-timeseries-operating-revenue" : "yahoo-timeseries";
  const yahooRevPrimary = yahooTs.revenueType === "quarterlyOperatingRevenue" ? [] : yahooTs.revenue || [];
  const yahooRevOperating = yahooTs.revenueType === "quarterlyOperatingRevenue" ? yahooTs.revenue || [] : [];
  const nis = yahooTs.netIncome || [];
  const needSec =
    !isFreshTrend(yoyTrendFromQuarters(yahooRevPrimary)) || !isFreshTrend(yoyTrendFromQuarters(nis));
  const sec = needSec ? await fetchSecQuarterlyIncome(ticker) : { revenue: [], netIncome: [] };

  const revenueTrend = chooseTrendSeries([
    { points: yahooRevPrimary, source: "yahoo-timeseries" },
    { points: sec.revenue, source: "sec-companyfacts" },
    { points: yahooRevOperating, source: yahooRevSource },
  ]).trend;
  const earningsTrend = chooseTrendSeries([
    { points: nis, source: "yahoo-timeseries" },
    { points: sec.netIncome, source: "sec-companyfacts" },
  ]).trend;
  const quartersAvailable = Math.max(
    revenueTrend.quartersAvailable || 0,
    earningsTrend.quartersAvailable || 0
  );

  return {
    ok: true,
    blocker: null,
    earningsEvent,
    fundamentals: {
      trailingPE: round(raw(ks.trailingPE) ?? raw(sd.trailingPE), 2),
      forwardPE: round(raw(ks.forwardPE) ?? raw(sd.forwardPE), 2),
      priceToBook: round(raw(ks.priceToBook), 2),
      roe: round(raw(fd.returnOnEquity), 4),
      debtToEquity: round(raw(fd.debtToEquity), 2),
      profitMargin: round(raw(fd.profitMargins), 4),
      grossMargin: round(raw(fd.grossMargins), 4),
      revenueTrend,
      earningsTrend,
      quartersAvailable,
      trendBasis: "yoy",
    },
  };
}

async function fetchHistoricalVol(session, ticker) {
  const p2 = Math.floor(Date.now() / 1000) + 3600;
  const p1 = p2 - 80 * 86400;
  const res = await yahooJson(
    session,
    `/v8/finance/chart/${encodeURIComponent(ticker)}?interval=1d&period1=${p1}&period2=${p2}`
  );
  if (!res.ok) return null;
  const r = res.data?.chart?.result?.[0];
  const closes = (r?.indicators?.quote?.[0]?.close || []).filter((c) => c != null);
  // 21 daily log returns, sample stdev, ×√252 — single source of truth in math-core (guarded by test:math).
  const hv = annualizedHistVol(closes, { window: 21, periodsPerYear: 252, minCloses: 22, minReturns: 20 });
  return hv == null ? null : round(hv, 4);
}

async function fetchOptions(session, ticker, spotHint) {
  const list = await yahooJson(
    session,
    `/v7/finance/options/${encodeURIComponent(ticker)}`
  );
  if (!list.ok) {
    return { ok: false, blocker: `Yahoo options HTTP ${list.status}`, options: null };
  }
  const chain = list.data?.optionChain?.result?.[0];
  if (!chain) {
    return { ok: false, blocker: "Yahoo options empty chain", options: null };
  }
  const spot = chain.quote?.regularMarketTime
    ? chain.quote?.regularMarketPrice ?? spotHint ?? null
    : chain.quote?.regularMarketPrice ?? spotHint ?? null;
  const exps = chain.expirationDates || [];
  if (!exps.length) {
    return { ok: false, blocker: "no expirationDates", options: null };
  }
  const now = Date.now() / 1000;
  let chosen = exps.find((e) => e - now >= 21 * 86400 && e - now <= 45 * 86400);
  if (chosen == null) chosen = exps.find((e) => e - now >= 14 * 86400) ?? exps[0];

  await sleep(SLEEP_MS);
  const dated = await yahooJson(
    session,
    `/v7/finance/options/${encodeURIComponent(ticker)}?date=${chosen}`
  );
  if (!dated.ok) {
    return { ok: false, blocker: `Yahoo options date HTTP ${dated.status}`, options: null };
  }
  const opt = dated.data?.optionChain?.result?.[0]?.options?.[0];
  const calls = opt?.calls || [];
  const puts = opt?.puts || [];
  if (!calls.length && !puts.length) {
    return { ok: false, blocker: "empty calls/puts for expiry", options: null };
  }

  const atmCall = pickAtm(calls, spot);
  const atmPut = pickAtm(puts, spot);
  let atmIvCall = sanitizeIv(atmCall?.impliedVolatility);
  let atmIvPut = sanitizeIv(atmPut?.impliedVolatility);
  // Fallback: nearest strikes with usable IV if ATM quote IV is junk/zero
  if (atmIvCall == null && spot != null) {
    const near = [...calls]
      .filter((c) => sanitizeIv(c.impliedVolatility) != null)
      .sort((a, b) => Math.abs(a.strike - spot) - Math.abs(b.strike - spot));
    if (near[0]) atmIvCall = sanitizeIv(near[0].impliedVolatility);
  }
  if (atmIvPut == null && spot != null) {
    const near = [...puts]
      .filter((c) => sanitizeIv(c.impliedVolatility) != null)
      .sort((a, b) => Math.abs(a.strike - spot) - Math.abs(b.strike - spot));
    if (near[0]) atmIvPut = sanitizeIv(near[0].impliedVolatility);
  }
  let atmIv = atmIvCall ?? atmIvPut;
  if (atmIvCall != null && atmIvPut != null) atmIv = round((atmIvCall + atmIvPut) / 2, 4);
  // Yahoo sometimes returns near-zero junk IV (~0.03); treat <5% annualized as unusable
  if (atmIv != null && atmIv < 0.05) {
    atmIv = null;
    atmIvCall = null;
    atmIvPut = null;
  }

  const callVol = calls.reduce((s, c) => s + (c.volume || 0), 0);
  const putVol = puts.reduce((s, c) => s + (c.volume || 0), 0);
  const callOi = calls.reduce((s, c) => s + (c.openInterest || 0), 0);
  const putOi = puts.reduce((s, c) => s + (c.openInterest || 0), 0);

  const missing = [];
  if (atmIv == null) missing.push("atmIv");
  if (spot == null) missing.push("spot");
  // Keep chain usable with HV + volume even if ATM IV missing — do not brand whole card incomplete
  const softOnly = missing.length === 1 && missing[0] === "atmIv" && (callVol > 0 || putVol > 0);

  return {
    ok: true,
    blocker: missing.length && !softOnly ? `options fields incomplete: ${missing.join(",")}` : null,
    options: {
      asOfUnderlying: spot,
      expiration: new Date(chosen * 1000).toISOString().slice(0, 10),
      expirationUnix: chosen,
      atmStrikeCall: atmCall?.strike ?? null,
      atmStrikePut: atmPut?.strike ?? null,
      atmIv,
      atmIvCall,
      atmIvPut,
      historicalVol: null,
      ivHvRatio: null,
      callVolume: callVol,
      putVolume: putVol,
      putCallVolumeRatio: callVol > 0 ? round(putVol / callVol, 3) : null,
      callOpenInterest: callOi,
      putOpenInterest: putOi,
      putCallOiRatio: callOi > 0 ? round(putOi / callOi, 3) : null,
      contractCounts: { calls: calls.length, puts: puts.length },
      missingFields: missing,
      paperChain: buildPaperChain(calls, puts, spot, new Date(chosen * 1000).toISOString().slice(0, 10), chosen),
    },
  };
}

function loadPrimaryBook() {
  if (!fs.existsSync(LIBRARY)) return null;
  try {
    const lib = JSON.parse(fs.readFileSync(LIBRARY, "utf8"));
    const it = (lib.items || []).find((x) => x.id === PRIMARY_BOOK_ID);
    if (!it) return null;
    return {
      id: it.id,
      title: it.title,
      titleLocalized: it.titleLocalized || null,
      plainTakeaways: it.plainTakeaways || [],
      plainTakeawaysLocalized: it.plainTakeawaysLocalized || null,
    };
  } catch {
    return null;
  }
}

async function main() {
  const limit = Number(process.env.US_OPTIONS_LIMIT || DEFAULT_LIMIT);
  if (!fs.existsSync(LATEST)) {
    console.error("missing", LATEST);
    process.exit(1);
  }
  const latest = JSON.parse(fs.readFileSync(LATEST, "utf8"));
  const picks = pickTickers(latest, limit);
  const primaryBook = loadPrimaryBook();

  const session = await yahooSession();
  const asOf = new Date().toISOString();
  const tickers = [];
  let sessionBlocker = null;

  if (!session.ok) {
    sessionBlocker = session.error || "Yahoo session failed";
    console.warn("Yahoo session blocker:", sessionBlocker);
  }

  for (const pick of picks) {
    if (!session.ok) {
      tickers.push({
        ...pick,
        fundamentals: null,
        quality: { gate: "incomplete", score: null, missingFields: ["session"], notes: [] },
        options: null,
        setups: educationalSetups({ options: null }),
        blockers: [sessionBlocker],
      });
      continue;
    }

    console.log("fetch", pick.ticker);
    const blockers = [];
    const fund = await fetchFundamentals(session, pick.ticker);
    await sleep(SLEEP_MS);
    const opt = await fetchOptions(session, pick.ticker, pick.price);
    await sleep(SLEEP_MS);
    const hv = await fetchHistoricalVol(session, pick.ticker);
    await sleep(SLEEP_MS);

    if (!fund.ok) blockers.push(fund.blocker);
    if (!opt.ok && opt.blocker) blockers.push(opt.blocker);
    else if (opt.blocker) blockers.push(opt.blocker);

    if (opt.options) {
      opt.options.historicalVol = hv;
      if (opt.options.atmIv != null && hv != null && hv > 0) {
        opt.options.ivHvRatio = round(opt.options.atmIv / hv, 3);
      } else {
        opt.options.ivHvRatio = null;
        const miss = new Set(opt.options.missingFields || []);
        if (opt.options.atmIv == null) miss.add("atmIv");
        if (hv == null) miss.add("historicalVol");
        opt.options.missingFields = [...miss];
      }
    }

    const quality = fund.fundamentals
      ? scoreQuality(fund.fundamentals)
      : {
          gate: "incomplete",
          score: null,
          scoreRaw: 0,
          scoreMax: 0,
          notes: [],
          missingFields: ["fundamentals"],
        };

    const row = {
      ticker: pick.ticker,
      name: pick.name,
      price: opt.options?.asOfUnderlying ?? pick.price,
      dayPct: pick.dayPct,
      screens: pick.screens,
      fundamentals: fund.fundamentals,
      earningsEvent: fund.earningsEvent || null,
      quality,
      options: opt.options,
      blockers,
    };
    row.setups = educationalSetups(row);
    tickers.push(row);
  }

  const snapshot = {
    asOf,
    market: "US",
    source:
      "Yahoo Finance public quoteSummary + fundamentals-timeseries + options + chart (crumb session); YoY trend from quarterly timeseries (SEC companyfacts fallback). Never invents numbers.",
    trendBasis:
      "year_over_year: latest quarter vs the same quarter last year; requires ≥5 quarterly points; ±8% = flat; no silent fallback to a 3-quarters-earlier compare",
    disclaimer:
      "非投資建議；選擇權風險高。Educational screen only — not personalized advice.",
    primaryBookId: PRIMARY_BOOK_ID,
    primaryBook,
    limit,
    refreshHint:
      "node scripts/fetch-us-options.mjs  （可選：daily-scan 後手動／排程）",
    sessionOk: session.ok,
    sessionBlocker,
    tickers,
  };

  fs.mkdirSync(path.dirname(OUT_PUBLIC), { recursive: true });
  fs.writeFileSync(OUT_PUBLIC, JSON.stringify(snapshot, null, 2) + "\n");
  console.log("wrote", OUT_PUBLIC, "tickers=", tickers.length);

  if (fs.existsSync(path.dirname(OUT_DOCS))) {
    fs.writeFileSync(OUT_DOCS, JSON.stringify(snapshot, null, 2) + "\n");
    console.log("wrote", OUT_DOCS);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
