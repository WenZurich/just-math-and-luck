#!/usr/bin/env node
/**
 * Next earnings date for every US ticker on today's 今日選股 list (latest.json us + top5 US).
 *
 * Display-only: the 今日 cards show a plain 「財報將在 N 天內公布」 note so a reader knows a
 * strong pick may swing on the report. Never read by any picking math or the paper ledger.
 *
 * Source: Yahoo Finance quoteSummary calendarEvents (public, crumb session) — the same field
 * and the same date rule as fetch-us-options.mjs / fetch-earnings.mjs (nextEarningsFromCalendar).
 * A ticker Yahoo has no date for is stored as null and shows nothing (never guessed).
 * On a total failure (no session) the previous file is kept untouched.
 *
 * Output: public/data/us-picks-earnings.json (+ docs/data copy when present).
 *   node scripts/fetch-picks-earnings.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { nextEarningsFromCalendar } from "./fetch-us-options.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const LATEST = path.join(ROOT, "public/data/latest.json");
const OUT_NAME = "us-picks-earnings.json";
const OUT_PUBLIC = path.join(ROOT, "public/data", OUT_NAME);
const OUT_DOCS = path.join(ROOT, "docs/data", OUT_NAME);
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
const SLEEP_MS = 350;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** US tickers on today's page (plain symbols, no .TW/.TWO), de-duplicated, page order. */
export function usPickTickers(latest) {
  const out = [];
  const seen = new Set();
  const add = (s) => {
    const t = String(s?.ticker || "").trim().toUpperCase();
    if (!t || !/^[A-Z][A-Z0-9.\-]{0,9}$/.test(t) || /\.(TW|TWO)$/.test(t)) return;
    if (s.market && s.market !== "US") return;
    if (seen.has(t)) return;
    seen.add(t);
    out.push(t);
  };
  for (const s of latest?.top5 || []) add(s);
  for (const s of latest?.us || []) add(s);
  return out;
}

async function yahooSession() {
  const warm = await fetch("https://fc.yahoo.com", { headers: { "User-Agent": UA }, redirect: "manual" });
  const cookies = (warm.headers.getSetCookie?.() || []).map((c) => c.split(";")[0]).join("; ");
  const r = await fetch("https://query1.finance.yahoo.com/v1/test/getcrumb", {
    headers: { "User-Agent": UA, Cookie: cookies },
  });
  if (!r.ok) return { ok: false, error: `crumb HTTP ${r.status}` };
  const crumb = (await r.text()).trim();
  if (!crumb || crumb.includes("{")) return { ok: false, error: "crumb parse failed" };
  return { ok: true, cookies, crumb };
}

async function calendarFor(session, ticker) {
  for (const host of ["query1.finance.yahoo.com", "query2.finance.yahoo.com"]) {
    const url = `https://${host}/v10/finance/quoteSummary/${encodeURIComponent(ticker)}?modules=calendarEvents&crumb=${encodeURIComponent(session.crumb)}`;
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA, Cookie: session.cookies, Accept: "application/json" } });
      if (!res.ok) continue;
      const j = await res.json();
      const block = j?.quoteSummary?.result?.[0];
      if (!block) continue;
      return { ok: true, event: nextEarningsFromCalendar(block.calendarEvents) };
    } catch {
      /* try next host */
    }
  }
  return { ok: false, event: null };
}

async function main() {
  const latest = JSON.parse(fs.readFileSync(LATEST, "utf8"));
  const tickers = usPickTickers(latest);
  const session = await yahooSession();
  if (!session.ok) {
    console.warn("Yahoo session failed:", session.error, "— keeping previous", OUT_NAME);
    process.exit(0);
  }
  const prev = fs.existsSync(OUT_PUBLIC) ? JSON.parse(fs.readFileSync(OUT_PUBLIC, "utf8")) : null;
  const rows = {};
  let fetched = 0;
  for (const t of tickers) {
    const r = await calendarFor(session, t);
    if (r.ok) {
      fetched += 1;
      rows[t] = r.event;
    } else if (prev?.tickers?.[t] !== undefined) {
      rows[t] = prev.tickers[t]; // keep last-good for this ticker on a fetch error
    } else {
      rows[t] = null;
    }
    console.log(" ", t, rows[t]?.date || "—", rows[t]?.isEstimate ? "(est)" : "");
    await sleep(SLEEP_MS);
  }
  if (!fetched) {
    console.warn("no ticker fetched — keeping previous", OUT_NAME);
    process.exit(0);
  }
  const out = {
    asOf: new Date().toISOString(),
    scanAsOf: latest.asOf || null,
    usCloseDate: latest.usCloseDate || null,
    market: "US",
    source: "Yahoo Finance quoteSummary calendarEvents (public)",
    note: "Display-only next earnings date per US pick (US calendar day). null = Yahoo has no date; never guessed.",
    tickers: rows,
  };
  fs.writeFileSync(OUT_PUBLIC, JSON.stringify(out, null, 2) + "\n");
  if (fs.existsSync(path.dirname(OUT_DOCS))) fs.writeFileSync(OUT_DOCS, JSON.stringify(out, null, 2) + "\n");
  console.log("wrote", OUT_NAME, `${fetched}/${tickers.length} fetched`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
