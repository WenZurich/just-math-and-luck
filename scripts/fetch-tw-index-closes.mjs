#!/usr/bin/env node
/**
 * 熱門 strip: newest OFFICIAL Taiwan index closes, independent of the weekday picks scan.
 *
 * Why: latest.json is written by the weekday 08:00 scan, so on weekends / holidays its
 * indices.tw / indices.otc lag the last TW session by a day (Sun 11/29 showed TAIEX 11/26
 * while the 台指期 page already showed the official 11/27 close). The front end uses this
 * file only when its date is newer than the scan's own TW close date.
 *
 * Sources (official, public):
 *   - TWSE MI_INDEX  發行量加權股價指數  https://www.twse.com.tw/rwd/zh/afterTrading/MI_INDEX?response=json&type=IND
 *   - TPEx OpenAPI   tpex_index          https://www.tpex.org.tw/openapi/v1/tpex_index  (via tpex-index.mjs)
 *
 * Never invents numbers: a source that fails keeps its last good row (with its own date).
 * Output: public/data/tw-index-closes.json (+ docs/data, dist/data when present).
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { fetchTpexIndex } from "./tpex-index.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const FILE = "tw-index-closes.json";
export const TWSE_MI_URL = "https://www.twse.com.tw/rwd/zh/afterTrading/MI_INDEX?response=json&type=IND";
export const TWSE_TAIEX_PAGE = "https://www.twse.com.tw/zh/indices/taiex/mi-5min-indices.html";

function num(x) {
  const s = String(x ?? "").replace(/,/g, "").trim();
  if (s === "" || s === "--") return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** Pure: TWSE MI_INDEX JSON → { date, value, dayAbs, dayPct } or null. */
export function parseTaiexRow(mi) {
  if (!mi || mi.stat !== "OK" || !/^\d{8}$/.test(String(mi.date || ""))) return null;
  for (const t of Array.isArray(mi.tables) ? mi.tables : []) {
    for (const row of Array.isArray(t?.data) ? t.data : []) {
      if (!Array.isArray(row) || row[0] !== "發行量加權股價指數") continue;
      const value = num(row[1]);
      let dayAbs = num(row[3]);
      let dayPct = num(row[4]);
      const dir = String(row[2] || "");
      // Magnitude in col 3; direction is the +/- glyph (or green/red colour) in col 2.
      const glyph = dir.replace(/<[^>]*>/g, "").trim();
      const neg = glyph === "-" || /color:\s*green/i.test(dir);
      if (dayAbs != null) dayAbs = neg ? -Math.abs(dayAbs) : Math.abs(dayAbs);
      if (dayPct != null) dayPct = neg ? -Math.abs(dayPct) : Math.abs(dayPct);
      if (value == null || value < 1000 || value > 200000) return null;
      if (dayPct != null && Math.abs(dayPct) > 11) return null;
      const d = String(mi.date);
      return { date: `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`, value, dayAbs, dayPct };
    }
  }
  return null;
}

function readLast() {
  for (const dir of ["public/data", "docs/data"]) {
    const p = join(ROOT, dir, FILE);
    if (!existsSync(p)) continue;
    try { return JSON.parse(readFileSync(p, "utf8")); } catch { /* ignore */ }
  }
  return null;
}

async function fetchTaiex(timeoutMs = 30000) {
  const ctrl = new AbortController();
  const tm = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(TWSE_MI_URL, {
      signal: ctrl.signal,
      headers: { "User-Agent": "Mozilla/5.0 (just-math-and-luck index closes)", Accept: "application/json" },
    });
    if (!res.ok) return null;
    return parseTaiexRow(await res.json());
  } catch {
    return null;
  } finally {
    clearTimeout(tm);
  }
}

async function main() {
  const last = readLast() || {};
  const now = new Date().toISOString();
  const taiex = await fetchTaiex();
  const otc = await fetchTpexIndex();
  const out = {
    asOf: now,
    market: "TW",
    note: "Official closes for the header 熱門 strip; used only when newer than latest.json twCloseDate.",
    tw: taiex
      ? { name: "台灣加權 TAIEX", ...taiex, source: "TWSE MI_INDEX", sourceUrl: TWSE_TAIEX_PAGE, fetchedAt: now }
      : last.tw ? { ...last.tw, stale: true } : null,
    otc: otc && otc.value != null
      ? { name: "櫃買", date: otc.date, value: otc.value, dayAbs: otc.dayAbs, dayPct: otc.dayPct,
          source: otc.source, sourceUrl: otc.sourceUrl, fetchedAt: otc.fetchedAt || now, ...(otc.stale ? { stale: true } : {}) }
      : last.otc ? { ...last.otc, stale: true } : null,
  };
  if (!out.tw && !out.otc) {
    console.error("TW index closes: no live or last-good value; file left unchanged");
    process.exit(1);
  }
  const body = JSON.stringify(out, null, 2) + "\n";
  for (const dir of ["public/data", "docs/data", "dist/data"]) {
    const d = join(ROOT, dir);
    if (!existsSync(d)) { if (dir !== "public/data") continue; mkdirSync(d, { recursive: true }); }
    writeFileSync(join(d, FILE), body);
  }
  const fmt = (x) => (x ? `${x.date} ${x.value} (${x.dayPct}%)${x.stale ? " [last good]" : ""}` : "—");
  console.log(`TW index closes: TAIEX ${fmt(out.tw)}; 櫃買 ${fmt(out.otc)}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
