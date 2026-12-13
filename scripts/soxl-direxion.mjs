/**
 * SOXL daily holdings straight from the issuer: Direxion publishes one CSV per trading day
 * (https://www.direxion.com/holdings/SOXL.csv). Positions are the fund's book going into the
 * TradeDate session, priced at the prior close — so weight × that day's return is the day's
 * basket contribution estimate.
 *
 * Every number is copied from the file: HoldingsPercent (percent of net assets) is used as-is.
 * The only arithmetic is summing reported percents (the 9-ish ICE swap legs collapse into one row;
 * exposure totals by type). Any parse doubt ⇒ throw, caller keeps the SEC N-PORT snapshot.
 */
import { cleanSecurityName } from "./soxl-nport.mjs";

export const DIREXION_SOXL_CSV = "https://www.direxion.com/holdings/SOXL.csv";
export const DIREXION_SOXL_PAGE = "https://www.direxion.com/product/daily-semiconductor-bull-bear-3x-etfs";

/** Minimal CSV line splitter (quoted fields, "" escapes). */
function splitCsvLine(line) {
  const out = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') q = false;
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ",") { out.push(cur); cur = ""; }
    else cur += c;
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

const CASH_RE = /TRSRY|TRSY|TREASURY|CASH|GOVT|GOV\b|MONEY MARKET|FIN GOV|FINL SQ/i;

export function classifyDirexionRow(stockTicker, desc) {
  if (/\bSWAP\b/i.test(desc)) return "swap";
  if (stockTicker) return "equity";
  if (CASH_RE.test(desc)) return "cash_equivalent";
  return "other";
}

/** Parse the Direxion holdings CSV → { fund, ticker, tradeDate (YYYY-MM-DD), sharesOutstanding, rows[] }. */
export function parseDirexionHoldingsCsv(text, expectTicker = "SOXL") {
  const lines = String(text || "").replace(/\r/g, "").split("\n");
  const fund = (lines[0] || "").replace(/^"|"$/g, "").trim() || null;
  const tk = (lines[1] || "").replace(/^"|"$/g, "").trim();
  if (tk !== expectTicker) throw new Error(`Direxion CSV: ticker line "${tk}" ≠ ${expectTicker}`);
  const so = Number(String(lines.find((l) => /Shares Outstanding/i.test(l)) || "").replace(/[^0-9.]/g, ""));
  const hi = lines.findIndex((l) => /TradeDate/.test(l) && /HoldingsPercent/.test(l));
  if (hi < 0) throw new Error("Direxion CSV: no header row");
  const head = splitCsvLine(hi >= 0 ? lines[hi] : "");
  const col = (n) => head.indexOf(n);
  const need = ["TradeDate", "AccountTicker", "StockTicker", "SecurityDescription", "Shares", "Price", "MarketValue", "HoldingsPercent"];
  for (const n of need) if (col(n) < 0) throw new Error(`Direxion CSV: missing column ${n}`);
  const rows = [];
  const dates = new Set();
  for (const l of lines.slice(hi + 1)) {
    if (!l.trim()) continue;
    const f = splitCsvLine(l);
    if (f[col("AccountTicker")] !== expectTicker) throw new Error(`Direxion CSV: row for ${f[col("AccountTicker")]}`);
    const m = (f[col("TradeDate")] || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (!m) throw new Error(`Direxion CSV: bad TradeDate ${f[col("TradeDate")]}`);
    dates.add(`${m[3]}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`);
    const pct = Number(f[col("HoldingsPercent")]);
    const mv = Number(f[col("MarketValue")]);
    if (!Number.isFinite(pct) || !Number.isFinite(mv)) throw new Error(`Direxion CSV: non-numeric row ${l.slice(0, 80)}`);
    const stockTicker = (f[col("StockTicker")] || "").trim() || null;
    const desc = f[col("SecurityDescription")] || "";
    rows.push({
      ticker: stockTicker,
      description: desc,
      shares: Number(f[col("Shares")]),
      price: Number(f[col("Price")]),
      marketValue: mv,
      cusip: col("Cusip") >= 0 ? f[col("Cusip")] || null : null,
      weightPct: pct,
      instrumentType: classifyDirexionRow(stockTicker, desc),
    });
  }
  if (dates.size !== 1) throw new Error(`Direxion CSV: ${dates.size} trade dates`);
  if (rows.filter((r) => r.instrumentType === "equity").length < 10) throw new Error("Direxion CSV: fewer than 10 stock rows");
  return { fund, ticker: tk, tradeDate: [...dates][0], sharesOutstanding: Number.isFinite(so) && so > 0 ? so : null, rows };
}

const ACRONYM = [[/\bKla\b/g, "KLA"], [/\bNxp\b/g, "NXP"], [/\bAsml\b/g, "ASML"], [/\bAse\b/g, "ASE"], [/\bMacom\b/g, "MACOM"], [/\bSk\b/g, "SK"], [/\bNvidia\b/g, "NVIDIA"], [/\bMan Ins\b/g, "Management Institutional"], [/\bMicroelectron$/g, "Microelectronics"], [/\bStmicroelectronics\b/g, "STMicroelectronics"]];
/** Readable name from a Direxion SecurityDescription (all caps, share-class tails, 28-char truncation). */
export function cleanDirexionName(desc, ticker, knownNames = {}) {
  if (ticker && knownNames[ticker]) return knownNames[ticker];
  let s = cleanSecurityName(desc)
    .replace(/\s*-\s*(Sp Adr|Sp|Adr|Ny Reg Shs|Ny Shs|A)$/i, "")
    .replace(/\s+(Holdi|H)$/i, "")
    .trim();
  for (const [re, to] of ACRONYM) s = s.replace(re, to);
  return s;
}

const sum = (xs) => xs.reduce((a, x) => a + x, 0);

/**
 * Rows → seed-style holdings (same shape fetch-soxl.mjs reads from the N-PORT seed) + exposure totals.
 * Swap legs (one per counterparty/reset) collapse into one "ICE Semiconductor Index Swap" row whose
 * weight is the sum of the reported leg percents; equities and cash lines stay one row each.
 */
export function direxionToSeedHoldings(parsed, knownNames = {}) {
  const eq = parsed.rows.filter((r) => r.instrumentType === "equity");
  const sw = parsed.rows.filter((r) => r.instrumentType === "swap");
  const cash = parsed.rows.filter((r) => r.instrumentType === "cash_equivalent");
  const other = parsed.rows.filter((r) => r.instrumentType === "other");
  const holdings = [
    ...eq.map((r) => ({ ticker: r.ticker, name: cleanDirexionName(r.description, r.ticker, knownNames), weight_pct: r.weightPct, instrument_type: "equity" })),
    ...cash.map((r) => ({ ticker: null, name: cleanDirexionName(r.description, null), weight_pct: r.weightPct, instrument_type: "cash_equivalent" })),
    ...other.map((r) => ({ ticker: null, name: cleanDirexionName(r.description, null), weight_pct: r.weightPct, instrument_type: "other" })),
  ];
  if (sw.length) {
    holdings.push({ ticker: null, name: `ICE Semiconductor Index swaps (${sw.length} contracts)`, weight_pct: sum(sw.map((r) => r.weightPct)), instrument_type: "swap", legs: sw.length });
  }
  holdings.sort((a, b) => b.weight_pct - a.weight_pct);
  const exposure = {
    equityPct: sum(eq.map((r) => r.weightPct)),
    equityCount: eq.length,
    swapPct: sum(sw.map((r) => r.weightPct)),
    swapLegs: sw.length,
    cashPct: sum(cash.map((r) => r.weightPct)),
    cashCount: cash.length,
    otherPct: sum(other.map((r) => r.weightPct)),
  };
  exposure.totalExposurePct = exposure.equityPct + exposure.swapPct;
  return { holdings: holdings.map((h, i) => ({ rank: i + 1, ...h })), exposure };
}

export async function fetchDirexionSoxlHoldings({ fetchImpl = fetch, ua } = {}) {
  const r = await fetchImpl(DIREXION_SOXL_CSV, { headers: { "User-Agent": ua || "Mozilla/5.0", Accept: "text/csv,*/*" } });
  if (!r.ok) throw new Error(`Direxion CSV HTTP ${r.status}`);
  const text = await r.text();
  if (!/HoldingsPercent/.test(text)) throw new Error("Direxion CSV: not a holdings file (bot check page?)");
  return { text, parsed: parseDirexionHoldingsCsv(text) };
}
