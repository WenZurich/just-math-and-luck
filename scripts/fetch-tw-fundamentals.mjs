#!/usr/bin/env node
/**
 * Official TW fundamentals snapshot for 查股／個股 (台股 only — never mixed with US data).
 *
 * Sources (all public, official, no key):
 *   上市 TWSE OpenAPI
 *     - BWIBBU_ALL  個股日本益比、殖利率及股價淨值比
 *     - t187ap05_L  上市公司每月營業收入彙總表（單位：千元）
 *     - t187ap14_L  上市公司各產業 EPS 統計資訊（今年累計至最新一季；單位：千元）
 *   上櫃 TPEx OpenAPI
 *     - tpex_mainboard_peratio_analysis  上櫃股票個股本益比、殖利率、股價淨值比
 *     - mopsfin_t187ap05_O               上櫃公司每月營業收入彙總表（千元）
 *     - mopsfin_t187ap14_O               上櫃公司各產業 EPS 統計資訊（千元）
 *
 * Browsers cannot read these APIs directly (no CORS headers), so the daily scan bakes them into
 * public/data/tw-fundamentals.json (+ docs/data copy). Values are copied as published (no derived
 * ratios). A field the source leaves blank / "-" / non-numeric is stored as null and the page
 * simply omits it. If one source fails, that source's previous values are kept and flagged stale.
 * Not used by stock-selection math.
 *
 *   node scripts/fetch-tw-fundamentals.mjs
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT_NAME = "tw-fundamentals.json";
const OUTS = [join(ROOT, "public/data", OUT_NAME), join(ROOT, "docs/data", OUT_NAME)];
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";

export const SOURCES = {
  valuation: {
    L: "https://openapi.twse.com.tw/v1/exchangeReport/BWIBBU_ALL",
    O: "https://www.tpex.org.tw/openapi/v1/tpex_mainboard_peratio_analysis",
  },
  revenue: {
    L: "https://openapi.twse.com.tw/v1/opendata/t187ap05_L",
    O: "https://www.tpex.org.tw/openapi/v1/mopsfin_t187ap05_O",
  },
  eps: {
    L: "https://openapi.twse.com.tw/v1/opendata/t187ap14_L",
    O: "https://www.tpex.org.tw/openapi/v1/mopsfin_t187ap14_O",
  },
};

/** "23.56" → 23.56; "", "-", "N/A", "0.00" for ratios that mean "not meaningful" handled by caller. */
export function num(v) {
  if (v == null) return null;
  const s = String(v).replace(/,/g, "").trim();
  if (!s || /^[-–—]+$/.test(s) || /^n\/?a$/i.test(s)) return null;
  if (!/^[-+]?\d+(\.\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** Ratio that the exchanges publish as 0 / blank when not meaningful (loss → no P/E). */
export function ratio(v) {
  const n = num(v);
  return n == null || n <= 0 ? null : n;
}

/** Round to d decimals only to trim float noise of long official decimals (e.g. 59.709757600700904). */
export function round(n, d = 2) {
  if (n == null) return null;
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

/** ROC date "1151203" → "2026-12-03"; null if malformed. */
export function rocYmd(s) {
  const m = /^(\d{2,3})(\d{2})(\d{2})$/.exec(String(s || "").trim());
  if (!m) return null;
  const y = Number(m[1]) + 1911;
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return `${y}-${m[2]}-${m[3]}`;
}

/** ROC year-month "11510" → "2026-10". */
export function rocYm(s) {
  const m = /^(\d{2,3})(\d{2})$/.exec(String(s || "").trim());
  if (!m) return null;
  const mo = Number(m[2]);
  if (mo < 1 || mo > 12) return null;
  return `${Number(m[1]) + 1911}-${m[2]}`;
}

const code = (r, ...keys) => {
  for (const k of keys) if (r?.[k] != null && String(r[k]).trim()) return String(r[k]).trim();
  return null;
};

export function parseValuation(list, board) {
  const out = {};
  let date = null;
  for (const r of list || []) {
    const c = code(r, "Code", "SecuritiesCompanyCode");
    if (!c || !/^\d{4,6}[A-Z]?$/.test(c)) continue;
    const d = rocYmd(r.Date);
    if (d && (!date || d > date)) date = d;
    out[c] = {
      b: board,
      pe: ratio(r.PEratio ?? r.PriceEarningRatio),
      dy: (() => { const n = num(r.DividendYield ?? r.YieldRatio); return n == null || n < 0 ? null : n; })(),
      pb: ratio(r.PBratio ?? r.PriceBookRatio),
      vd: d,
    };
  }
  return { rows: out, date };
}

export function parseRevenue(list, board) {
  const out = {};
  let month = null;
  for (const r of list || []) {
    const c = code(r, "公司代號");
    if (!c) continue;
    const ym = rocYm(r["資料年月"]);
    if (ym && (!month || ym > month)) month = ym;
    out[c] = {
      b: board,
      rm: ym,
      rev: num(r["營業收入-當月營收"]),
      revMom: round(num(r["營業收入-上月比較增減(%)"])),
      revYoy: round(num(r["營業收入-去年同月增減(%)"])),
      cumRev: num(r["累計營業收入-當月累計營收"]),
      cumYoy: round(num(r["累計營業收入-前期比較增減(%)"])),
    };
  }
  return { rows: out, month };
}

export function parseEps(list, board) {
  const out = {};
  let period = null;
  for (const r of list || []) {
    const c = code(r, "公司代號", "SecuritiesCompanyCode");
    if (!c) continue;
    const y = num(r["年度"] ?? r.Year);
    const q = num(r["季別"]);
    if (y == null || q == null || q < 1 || q > 4) continue;
    const year = y + 1911;
    const key = `${year}Q${q}`;
    if (!period || key > period) period = key;
    out[c] = {
      b: board,
      ey: year,
      eq: q,
      eps: num(r["基本每股盈餘(元)"] ?? r["基本每股盈餘"]),
      ytdRev: num(r["營業收入"]),
      ytdOp: num(r["營業利益"]),
      ytdNi: num(r["稅後淨利"]),
    };
  }
  return { rows: out, period };
}

async function getJson(url, timeoutMs = 60_000) {
  let lastErr = null;
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" }, signal: AbortSignal.timeout(timeoutMs) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const j = await res.json();
      if (!Array.isArray(j) || j.length < 100) throw new Error(`unexpected payload (${Array.isArray(j) ? j.length : typeof j})`);
      return j;
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 2000 * (i + 1)));
    }
  }
  throw lastErr;
}

const FIELDS = { valuation: ["pe", "dy", "pb", "vd"], revenue: ["rm", "rev", "revMom", "revYoy", "cumRev", "cumYoy"], eps: ["ey", "eq", "eps", "ytdRev", "ytdOp", "ytdNi"] };

async function main() {
  const prev = existsSync(OUTS[0]) ? JSON.parse(readFileSync(OUTS[0], "utf8")) : null;
  const rows = {};
  const meta = { valuation: {}, revenue: {}, eps: {} };
  const parsers = { valuation: parseValuation, revenue: parseRevenue, eps: parseEps };
  let okCount = 0;
  for (const kind of Object.keys(SOURCES)) {
    for (const board of ["L", "O"]) {
      const url = SOURCES[kind][board];
      try {
        const list = await getJson(url);
        const p = parsers[kind](list, board);
        for (const [c, v] of Object.entries(p.rows)) rows[c] = { ...(rows[c] || {}), ...v };
        meta[kind][board] = { url, count: Object.keys(p.rows).length, period: p.date || p.month || p.period || null, fetchedAt: new Date().toISOString(), stale: false };
        okCount++;
        console.log(`ok ${kind}/${board}: ${Object.keys(p.rows).length} rows, period ${meta[kind][board].period}`);
      } catch (e) {
        console.warn(`FAIL ${kind}/${board}: ${e?.message || e} — keeping previous values`);
        const pm = prev?.sources?.[kind]?.[board];
        meta[kind][board] = { url, ...(pm || {}), stale: true, error: String(e?.message || e) };
        for (const [c, v] of Object.entries(prev?.rows || {})) {
          if (v.b !== board) continue;
          const keep = {};
          for (const f of FIELDS[kind]) if (v[f] !== undefined) keep[f] = v[f];
          rows[c] = { b: board, ...(rows[c] || {}), ...keep };
        }
      }
    }
  }
  if (!okCount) {
    console.error("all TW fundamentals sources failed; previous file left untouched");
    process.exit(prev ? 0 : 1);
  }
  // Drop null fields to keep the file small; the page treats missing as "not published".
  const compact = {};
  for (const c of Object.keys(rows).sort()) {
    const o = {};
    for (const [k, v] of Object.entries(rows[c])) if (v != null) o[k] = v;
    compact[c] = o;
  }
  const out = {
    asOf: new Date().toISOString(),
    market: "TW",
    units: { rev: "千元 (NT$ thousand)", cumRev: "千元", ytdRev: "千元", ytdOp: "千元", ytdNi: "千元", pe: "倍", dy: "%", pb: "倍", revMom: "%", revYoy: "%", cumYoy: "%" },
    note: "Official TWSE / TPEx OpenAPI values copied as published; ytd* and eps are cumulative from Q1 to the stated quarter. 台股專用，不含美股。Not used by stock-selection math.",
    sources: meta,
    rows: compact,
  };
  const body = JSON.stringify(out);
  for (const p of OUTS) {
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, body);
  }
  console.log(`wrote ${OUT_NAME}: ${Object.keys(compact).length} companies, ${(body.length / 1024).toFixed(0)} KB`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
