#!/usr/bin/env node
/**
 * Live full-site check (headless Chrome via playwright-core).
 *
 *   npm run check:live                     # https://wenzurich.github.io/just-math-and-luck/
 *   SITE_URL=http://127.0.0.1:4173/just-math-and-luck/ npm run check:live
 *   SITE_CHECK_OUT=/tmp/x npm run check:live
 *   CHROME_PATH=/path/to/chrome npm run check:live
 *
 * Loads every route at 390px (mobile) and 1280px (desktop), opens/closes the 更多 sheet,
 * checks the three marquees (熱門 / 美國總經 / 台灣總經) exist with official links, runs lookup
 * for one US and one TW ticker, and fails on: console errors, uncaught page errors, blank
 * views/sections, any 「資料不足」/「資料不全」 text, or 4xx/5xx same-origin assets.
 *
 * Expected noise that does NOT fail: live-quotes.js tries Yahoo / TWSE MIS directly first
 * and then falls back to a CORS proxy by design, so the browser logs CORS errors for those
 * hosts. They are counted as "expectedCors" in the report.
 *
 * Accessibility: every route/viewport also runs axe-core (WCAG 2.0/2.1/2.2 A+AA rules). A "serious" or
 * "critical" violation fails the check (e.g. text under 4.5:1 contrast, unlabeled button); "moderate"/"minor"
 * ones are warnings. Set SITE_CHECK_AXE=0 to skip.
 *
 * Screenshots + report.json go to /workspace/site-checks/YYYY-MM-DD/ (Asia/Taipei date).
 * Exit code 0 = all pass, 1 = at least one failure, 2 = could not start the browser.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { homedir } from "node:os";
import { chromium } from "playwright-core";

const BASE = (process.env.SITE_URL || "https://wenzurich.github.io/just-math-and-luck/").replace(/#.*$/, "");
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(new Date());
const OUT = process.env.SITE_CHECK_OUT || join("/workspace/site-checks", today);
const NAV_TIMEOUT = 45_000;
const SETTLE_MS = Number(process.env.SITE_CHECK_SETTLE_MS || 2500);
const STALE_WARN_DAYS = 3;
const STALE_FAIL_DAYS = 6;

/** Hosts whose direct-fetch CORS failures are an expected part of live-quotes.js fallback. */
const EXPECTED_CORS_HOSTS = [/(^|\.)yahoo\.com$/i, /^mis\.twse\.com\.tw$/i];
const JINA_HOST = "r.jina.ai";
/** Live-quote polling endpoints; blocked on every route except 今日 so 32 reloads don't get the proxy rate-limited. */
const LIVE_QUOTE_RE = /\/v7\/finance\/spark|mis\.twse\.com\.tw\/stock\/api\/getStockInfo/i;
const BANNED_TEXT = ["資料不足", "資料不全"];
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const AXE_FAIL_IMPACTS = new Set(["serious", "critical"]);
let AXE_SRC = null;
if (process.env.SITE_CHECK_AXE !== "0") {
  try { AXE_SRC = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8"); }
  catch { AXE_SRC = null; }
}
/** Page ids (vp/route) where the page's own r.jina.ai request was refused (401/403/429). */
const relayRefusedOn = new Map();

const VIEWPORTS = [
  { id: "m390", width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  { id: "d1280", width: 1280, height: 900, isMobile: false, hasTouch: false, deviceScaleFactor: 1 },
];

const ROUTES = [
  { id: "today", hash: "#today", view: "today" },
  { id: "logic", hash: "#logic", view: "logic" },
  { id: "research", hash: "#research", view: "research" },
  { id: "research-paper", hash: "#research/paper", view: "research" },
  { id: "strategies", hash: "#strategies", view: "strategies" },
  { id: "options", hash: "#options", view: "options" },
  { id: "earnings", hash: "#earnings", view: "earnings" },
  { id: "lookup-us", hash: "#lookup", view: "lookup", lookup: { market: "US", q: "NVDA" } },
  { id: "lookup-tw", hash: "#lookup", view: "lookup", lookup: { market: "TW", q: "2330" } },
  { id: "soxl", hash: "#soxl", view: "soxl" },
  { id: "txf", hash: "#txf", view: "txf" },
  { id: "podcasts", hash: "#podcasts", view: "podcasts" },
  { id: "podcasts-gooaye", hash: "#podcasts/gooaye", view: "podcasts" },
  { id: "letters", hash: "#letters", view: "letters" },
  { id: "manbao", hash: "#manbao", view: "manbao" },
  { id: "paper", hash: "#paper", view: "paper" },
];

function findChrome() {
  const cands = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium", "/usr/bin/chromium-browser"].filter(Boolean);
  const pw = join(homedir(), ".cache/ms-playwright");
  if (existsSync(pw)) {
    for (const d of readdirSync(pw).filter((n) => n.startsWith("chromium-")).sort().reverse()) {
      cands.push(join(pw, d, "chrome-linux64/chrome"), join(pw, d, "chrome-linux/chrome"));
    }
  }
  return cands.find((p) => existsSync(p)) || null;
}

const sameOrigin = (url) => {
  try { return new URL(url).origin === new URL(BASE).origin; } catch { return false; }
};
const hostOf = (url) => { try { return new URL(url).hostname; } catch { return ""; } };
/** Host that a request really targets (unwraps https://r.jina.ai/<url>). */
const targetHost = (url) => {
  const h = hostOf(url);
  if (h === JINA_HOST) { try { return hostOf(decodeURIComponent(new URL(url).pathname.slice(1))); } catch { return h; } }
  return h;
};
const isExpectedHost = (url) => EXPECTED_CORS_HOSTS.some((re) => re.test(targetHost(url)));
const isExpectedCors = (text, locUrl) => {
  const m = String(text).match(/fetch at '([^']+)'/);
  const url = m ? m[1] : locUrl || "";
  if (!url || sameOrigin(url)) return false;
  return isExpectedHost(url);
};

const report = {
  base: BASE, startedAt: new Date().toISOString(), out: OUT,
  failures: [], warnings: [], expectedCors: 0, proxyErrors: {}, pages: [],
};
const fail = (where, msg) => { report.failures.push(`[${where}] ${msg}`); console.log(`  FAIL ${where}: ${msg}`); };
const warn = (where, msg) => { report.warnings.push(`[${where}] ${msg}`); console.log(`  warn ${where}: ${msg}`); };

async function settle(page) {
  await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {});
  await page.waitForTimeout(SETTLE_MS);
}

async function checkView(page, where, view) {
  const r = await page.evaluate(({ view, banned }) => {
    const el = document.querySelector(`#view-${view}`);
    const vis = (n) => { const s = getComputedStyle(n); const b = n.getBoundingClientRect();
      return s.display !== "none" && s.visibility !== "hidden" && b.height > 0 && b.width > 0; };
    if (!el) return { missing: true };
    const text = (el.innerText || "").trim();
    const blankSections = [];
    el.querySelectorAll("section").forEach((s, i) => {
      if (!vis(s)) return;
      const t = (s.innerText || "").trim();
      const media = s.querySelector("img,svg,canvas,video,iframe");
      if (t.length < 2 && !media) blankSections.push(s.className || s.id || `section#${i}`);
    });
    const bodyText = document.body.innerText || "";
    const bannedHits = banned.filter((b) => bodyText.includes(b)).map((b) => {
      const i = bodyText.indexOf(b);
      return `${b} … 「${bodyText.slice(Math.max(0, i - 30), i + 20).replace(/\s+/g, " ")}」`;
    });
    const loading = /載入中|Loading…|Loading\.\.\./.test(text);
    return { active: el.classList.contains("is-active") && vis(el), textLen: text.length, blankSections, bannedHits, loading };
  }, { view, banned: BANNED_TEXT });
  if (r.missing) return fail(where, `#view-${view} not found`);
  if (!r.active) fail(where, `#view-${view} is not the visible active view`);
  if (r.textLen < 40) fail(where, `#view-${view} looks blank (${r.textLen} chars)`);
  for (const s of r.blankSections) fail(where, `blank section: ${s}`);
  for (const b of r.bannedHits) fail(where, `banned text: ${b}`);
  if (r.loading) warn(where, "still shows a loading message after settle");
  return r;
}

/** 台股 card must carry the official TWSE/TPEx figures block (also on the offline card); 美股 never. */
function checkTwFund(where, market, q, r) {
  if (market === "TW") {
    if (r.twFund < 4) fail(where, `lookup TW ${q}: 官方數字（證交所／櫃買中心） block has ${r.twFund} metrics (need ≥4)`);
    else if (/NaN|undefined|null|資料不足/.test(r.twFundText)) fail(where, `lookup TW ${q}: 官方數字 block shows NaN/undefined/資料不足`);
  } else if (r.twFund) fail(where, `lookup ${market} ${q}: TW-only 官方數字 block leaked onto a US card`);
}

async function checkLookup(page, where, { market, q }) {
  await page.click(`[data-lk-market="${market}"]`);
  await page.fill("[data-lk-input]", q);
  await page.click(".lk-submit");
  try {
    await page.waitForFunction(() => {
      const r = document.querySelector("#lk-root");
      return r && !r.querySelector(".lk-loading") && !r.querySelector(".lk-muted:only-child");
    }, null, { timeout: 40_000 });
  } catch { return fail(where, `lookup ${market} ${q} did not finish in 40s`); }
  const r = await page.evaluate(() => {
    const root = document.querySelector("#lk-root");
    return { empty: root.querySelector(".lk-empty")?.innerText?.trim() || null,
      unreach: Boolean(root.querySelector(".lk-unreach")), retry: Boolean(root.querySelector("[data-lk-retry]")),
      officialLinks: root.querySelectorAll(".lk-ofil-link").length,
      biz: root.querySelector(".lk-biz")?.innerText?.trim() || "",
      twFund: root.querySelectorAll(".lk-twfund .lk-metric").length,
      twFundText: root.querySelector(".lk-twfund")?.innerText || "",
      badge: root.querySelector(".lk-badge")?.className || "", textLen: (root.innerText || "").trim().length };
  });
  checkTwFund(where, market, q, r);
  if (r.unreach) {
    // The page says the quote relay refused/timed out. That is only acceptable when the relay is
    // provably blocking THIS checker's network (probe at start); then the stored-data card must still be useful.
    // r.jina.ai can start refusing this checker's IP partway through a run (its own traffic trips
    // "bad IP reputation"), so re-probe before blaming the site.
    if (!report.relayBlockedForChecker) await probeRelay();
    // The probe can pass while the lookup's own relay call was refused moments earlier (the relay
    // rates this checker's IP request by request). The page's own 401/403/429 is direct evidence.
    if (!report.relayBlockedForChecker && relayRefusedOn.has(where)) {
      report.relayBlockedForChecker = `${relayRefusedOn.get(where)} on the page's own relay request`;
    }
    if (!report.relayBlockedForChecker) return fail(where, `lookup ${market} ${q} says quote source unreachable, but the relay probe was fine`);
    if (!r.badge.includes(market === "TW" ? "lk-badge-tw" : "lk-badge-us")) fail(where, `lookup ${market} ${q} offline card: wrong/missing market badge`);
    if (!r.retry) fail(where, `lookup ${market} ${q} offline card: no 重試 button`);
    if (r.officialLinks < 2) fail(where, `lookup ${market} ${q} offline card: only ${r.officialLinks} official links`);
    if (r.biz.length < 8) fail(where, `lookup ${market} ${q} offline card: 公司在做什麼 has no text`);
    warn(where, `lookup ${market} ${q}: live quote NOT verified — r.jina.ai blocks this checker's network (${report.relayBlockedForChecker}); offline card OK`);
    return;
  }
  if (r.empty) fail(where, `lookup ${market} ${q} error: ${r.empty}`);
  else if (!r.badge.includes(market === "TW" ? "lk-badge-tw" : "lk-badge-us")) fail(where, `lookup ${market} ${q} wrong/missing market badge`);
  else if (r.textLen < 40) fail(where, `lookup ${market} ${q} result looks blank`);
  // 公司在做什麼 must carry text (Yahoo, digest, or the official TWSE/TPEx/MOPS/SEC fallback).
  if (!r.empty && r.biz.length < 8) fail(where, `lookup ${market} ${q}: 公司在做什麼 has no text`);
}

/** Does r.jina.ai (the CORS relay lookup/live quotes fall back to) serve this checker's network? */
/** axe-core audit of the current page state (after settle). Returns a compact summary for report.json. */
async function checkA11y(page, where) {
  if (!AXE_SRC) return null;
  let violations;
  try {
    await page.addScriptTag({ content: AXE_SRC });
    violations = await page.evaluate(async (tags) => {
      // eslint-disable-next-line no-undef
      const r = await axe.run(document, { runOnly: { type: "tag", values: tags }, resultTypes: ["violations"] });
      return r.violations.map((v) => ({
        id: v.id, impact: v.impact, help: v.help, n: v.nodes.length,
        nodes: v.nodes.slice(0, 3).map((n) => `${n.target.join(" ")} — ${String(n.failureSummary || "").replace(/\s+/g, " ").slice(0, 160)}`),
      }));
    }, AXE_TAGS);
  } catch (e) {
    warn(where, `a11y audit could not run: ${String(e.message || e).split("\n")[0]}`);
    return null;
  }
  for (const v of violations) {
    const msg = `a11y ${v.impact} ${v.id} ×${v.n}: ${v.help} — ${v.nodes[0] || ""}`;
    if (AXE_FAIL_IMPACTS.has(v.impact)) fail(where, msg); else warn(where, msg);
  }
  return violations.map((v) => `${v.impact}:${v.id}×${v.n}`);
}

async function probeRelay() {
  report.relayBlockedForChecker = null;
  try {
    const res = await fetch(`https://${JINA_HOST}/https://query1.finance.yahoo.com/v8/finance/chart/SPY?range=1d&interval=1d`,
      { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20_000) });
    const body = await res.text();
    if (res.status === 401 || res.status === 403 || res.status === 429) {
      const m = body.match(/"message"\s*:\s*"([^"]{0,160})/);
      report.relayBlockedForChecker = `HTTP ${res.status}${m ? `: ${m[1]}` : ""}`;
      console.log(`! relay probe: r.jina.ai refuses this checker (${report.relayBlockedForChecker}) — live lookup cannot be verified from here`);
    } else console.log(`relay probe: r.jina.ai HTTP ${res.status}`);
  } catch (e) { console.log(`relay probe failed: ${e.message}`); }
}

async function checkMarquees(page, where) {
  const r = await page.evaluate(() => {
    const strips = [
      { id: "熱門", el: document.querySelector(".market-strip-wrap") },
      { id: "美國總經", el: document.querySelector("#us-macro-strip") },
      { id: "台灣總經", el: document.querySelector("#tw-macro-strip") },
    ];
    return strips.map(({ id, el }) => {
      if (!el) return { id, missing: true };
      const links = [...el.querySelectorAll('a[href^="http"]')].map((a) => a.href);
      return { id, missing: false, hasMarquee: Boolean(el.querySelector(".index-marquee-track")),
        textLen: (el.innerText || "").trim().length, links: [...new Set(links)] };
    });
  });
  for (const s of r) {
    if (s.missing) { fail(where, `marquee ${s.id} missing`); continue; }
    if (!s.hasMarquee) fail(where, `marquee ${s.id} has no scrolling track`);
    if (s.textLen < 10) fail(where, `marquee ${s.id} is empty`);
    if (!s.links.length) fail(where, `marquee ${s.id} has no official https links`);
  }
  return r.map((s) => ({ id: s.id, linkHosts: [...new Set((s.links || []).map(hostOf))] }));
}

async function checkMoreSheet(page, where, shot) {
  const btn = await page.$("[data-nav-more]");
  if (!btn || !(await btn.isVisible())) return fail(where, "更多 button not visible");
  await btn.click();
  try {
    await page.waitForFunction(() => { const s = document.querySelector("#nav-more-sheet");
      return s && !s.hidden && s.classList.contains("is-open") && getComputedStyle(s).display !== "none"; }, null, { timeout: 4000 });
  } catch { return fail(where, "更多 sheet did not open"); }
  await page.waitForTimeout(400);
  const items = await page.$$eval("#nav-more-sheet .nav-more-item", (n) => n.length);
  if (items < 3) fail(where, `更多 sheet has only ${items} items`);
  await page.screenshot({ path: shot });
  await page.click("#nav-more-sheet .nav-more-close");
  try {
    await page.waitForFunction(() => { const s = document.querySelector("#nav-more-sheet");
      return s && s.hidden && !s.classList.contains("is-open"); }, null, { timeout: 4000 });
  } catch { fail(where, "更多 sheet did not close"); }
}

async function checkData(where) {
  try {
    const res = await fetch(new URL("data/latest.json", BASE), { cache: "no-store" });
    if (!res.ok) return fail(where, `data/latest.json HTTP ${res.status}`);
    const j = await res.json();
    const ageDays = (Date.now() - Date.parse(j.asOf)) / 86_400_000;
    report.dataAsOf = j.asOf; report.timezoneNote = j.timezoneNote;
    if (!Number.isFinite(ageDays)) fail(where, "latest.json asOf is not a date");
    else if (ageDays > STALE_FAIL_DAYS) fail(where, `latest.json asOf ${j.asOf} is ${ageDays.toFixed(1)} days old`);
    else if (ageDays > STALE_WARN_DAYS) warn(where, `latest.json asOf ${j.asOf} is ${ageDays.toFixed(1)} days old`);
    const usBad = (j.us || []).filter((p) => /^\d{4}/.test(p.ticker) || /\.TWO?$/i.test(p.ticker));
    const twBad = (j.tw || []).filter((p) => !/^\d{4}/.test(String(p.ticker)));
    if (usBad.length) fail(where, `TW tickers in US list: ${usBad.map((p) => p.ticker).join(",")}`);
    if (twBad.length) fail(where, `non-TW tickers in TW list: ${twBad.map((p) => p.ticker).join(",")}`);
    if (!(j.us || []).length || !(j.tw || []).length) fail(where, "US or TW pick list is empty");
  } catch (e) { fail(where, `latest.json fetch failed: ${e.message}`); }
}

const tpeDay = (iso) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
async function liveJson(name) {
  const res = await fetch(new URL(`data/${name}`, BASE), { cache: "no-store" });
  if (!res.ok) throw new Error(`data/${name} HTTP ${res.status}`);
  return res.json();
}

/**
 * Every data block on the live site must be fresh:
 *  - paper-portfolio.json asOf (Taipei day) must not be behind latest.json (the pick data) — the
 *    daily scan must run `npm run paper` after the picks; a lag means the 模擬交易 book froze.
 *  - 台指期: futures session must equal the TAIEX spot session (no mixing days in 基差) and the
 *    near month must not be a contract that already expired on/before that session.
 *  - SOXL / 美股大事 / 台股大事 / 選擇權 / 財報日 / 台指期 asOf: warn > STALE_WARN_DAYS, fail > STALE_FAIL_DAYS.
 */
async function checkFreshness(where) {
  report.freshness = {};
  let latest;
  try { latest = await liveJson("latest.json"); } catch (e) { return fail(where, e.message); }
  const latestDay = tpeDay(latest.asOf);
  try {
    const pp = await liveJson("paper-portfolio.json");
    const paperDay = pp.asOf ? tpeDay(pp.asOf) : null;
    report.freshness.paper = { asOf: pp.asOf, paperDay, latestDay };
    if (!paperDay) fail(where, "paper-portfolio.json has no asOf");
    else if (paperDay < latestDay) fail(where, `paper book stale: paper-portfolio asOf ${paperDay} is behind latest pick data ${latestDay} — daily scan must run npm run paper`);
    else console.log(`  ok paper book asOf ${paperDay} (latest picks ${latestDay})`);
  } catch (e) { fail(where, `paper-portfolio: ${e.message}`); }
  try {
    const x = await liveJson("txf-desk.json");
    const near = x?.contracts?.TX?.near;
    report.freshness.txf = { asOf: x.asOf, sessionDate: x.sessionDate, spotSession: x?.spot?.sessionDate, near: near?.month };
    if (x.sessionDate && x?.spot?.sessionDate && x.sessionDate !== x.spot.sessionDate)
      fail(where, `台指期 futures session ${x.sessionDate} ≠ TAIEX spot session ${x.spot.sessionDate} (基差 mixes two days) — rerun npm run fetch-txf`);
    else console.log(`  ok 台指期 session ${x.sessionDate}, near ${near?.month}`);
    if (near?.lastTradingDay && x.sessionDate && near.lastTradingDay <= x.sessionDate && x.sessionDate < tpeDay(new Date().toISOString()))
      fail(where, `台指期 near month ${near.month} expired ${near.lastTradingDay} but is still shown as 近月`);
  } catch (e) { fail(where, `txf-desk: ${e.message}`); }
  const blocks = [
    ["txf-desk.json", "台指期"], ["soxl-desk.json", "SOXL"], ["us-macro-calendar.json", "美股大事"],
    ["tw-macro-calendar.json", "台股大事"], ["us-options-snapshot.json", "選擇權"], ["earnings-digest.json", "財報日"],
    ["usd-twd-taipei.json", "台北收匯率"],
  ];
  for (const [file, label] of blocks) {
    try {
      const j = await liveJson(file);
      const age = (Date.now() - Date.parse(j.asOf)) / 86_400_000;
      report.freshness[file] = { asOf: j.asOf, ageDays: Number.isFinite(age) ? +age.toFixed(2) : null };
      if (!Number.isFinite(age)) fail(where, `${label} (${file}) asOf missing`);
      else if (age > STALE_FAIL_DAYS) fail(where, `${label} asOf ${j.asOf} is ${age.toFixed(1)} days old`);
      else if (age > STALE_WARN_DAYS) warn(where, `${label} asOf ${j.asOf} is ${age.toFixed(1)} days old`);
      else console.log(`  ok ${label} asOf ${j.asOf} (${age.toFixed(2)}d)`);
    } catch (e) { fail(where, `${label}: ${e.message}`); }
  }
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const exe = findChrome();
  if (!exe) { console.error("No Chrome/Chromium found. Set CHROME_PATH."); process.exit(2); }
  console.log(`site-check ${BASE}\nbrowser ${exe}\nout ${OUT}\na11y ${AXE_SRC ? `axe-core (${AXE_TAGS.join(", ")})` : "skipped"}`);
  let browser;
  try {
    browser = await chromium.launch({ executablePath: exe, headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  } catch (e) { console.error("browser launch failed:", e.message); process.exit(2); }

  await checkData("data");
  await checkFreshness("freshness");
  await probeRelay();

  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.deviceScaleFactor,
      isMobile: vp.isMobile, hasTouch: vp.hasTouch, locale: "zh-TW", timezoneId: "Asia/Taipei",
      serviceWorkers: "block",
    });
    await ctx.addInitScript(() => { try { localStorage.setItem("site-lang", "zh-Hant"); } catch {} });
    const page = await ctx.newPage();
    page.setDefaultTimeout(NAV_TIMEOUT);
    let where = vp.id;
    page.on("console", (m) => {
      if (m.type() !== "error") return;
      const text = m.text(); const loc = m.location()?.url || "";
      if (isExpectedCors(text, loc)) { report.expectedCors++; return; }
      fail(where, `console error: ${text.slice(0, 300)}${loc ? ` (${loc})` : ""}`);
    });
    page.on("pageerror", (e) => fail(where, `uncaught error: ${String(e.message || e).slice(0, 300)}`));
    page.on("response", (r) => {
      if (r.status() < 400) return;
      try {
        if (new URL(r.url()).hostname === JINA_HOST && [401, 403, 429].includes(r.status())) relayRefusedOn.set(where, `HTTP ${r.status()}`);
      } catch { /* ignore */ }
      if (sameOrigin(r.url())) fail(where, `HTTP ${r.status()} ${r.url()}`);
      else if (isExpectedHost(r.url())) {
        const k = `${hostOf(r.url())} HTTP ${r.status()}`;
        report.proxyErrors[k] = (report.proxyErrors[k] || 0) + 1;
      } else warn(where, `third-party HTTP ${r.status()} ${r.url()}`);
    });
    page.on("requestfailed", (r) => {
      if (sameOrigin(r.url())) fail(where, `request failed ${r.failure()?.errorText} ${r.url()}`);
    });

    let blockLiveQuotes = false;
    await page.route(LIVE_QUOTE_RE, (r) => (blockLiveQuotes ? r.abort("blockedbyclient") : r.continue()));

    for (const route of ROUTES) {
      where = `${vp.id}/${route.id}`;
      blockLiveQuotes = route.id !== "today";
      console.log(`- ${where}`);
      const t0 = Date.now();
      try {
        // Force a full load per route so errors are attributed to the right page.
        await page.goto("about:blank");
        await page.goto(BASE + route.hash, { waitUntil: "load", timeout: NAV_TIMEOUT });
        await settle(page);
        if (route.lookup) await checkLookup(page, where, route.lookup);
        const r = await checkView(page, where, route.view);
        const entry = { viewport: vp.id, route: route.id, ms: Date.now() - t0, textLen: r?.textLen };
        if (route.id === "today") {
          entry.marquees = await checkMarquees(page, where);
          if (vp.isMobile) await checkMoreSheet(page, `${vp.id}/more`, join(OUT, `${vp.id}-more-open.png`));
        }
        entry.a11y = await checkA11y(page, where);
        await page.screenshot({ path: join(OUT, `${vp.id}-${route.id}.png`), fullPage: true });
        report.pages.push(entry);
      } catch (e) {
        fail(where, `navigation/check threw: ${e.message.split("\n")[0]}`);
        await page.screenshot({ path: join(OUT, `${vp.id}-${route.id}-ERROR.png`) }).catch(() => {});
      }
    }
    await ctx.close();
  }
  await browser.close();

  report.finishedAt = new Date().toISOString();
  report.ok = report.failures.length === 0;
  writeFileSync(join(OUT, "report.json"), JSON.stringify(report, null, 2));
  console.log(`\n${report.ok ? "PASS" : "FAIL"}: ${report.pages.length} page checks, ${report.failures.length} failures, ${report.warnings.length} warnings, ${report.expectedCors} expected live-quote CORS/blocked errors ignored`);
  const proxy = Object.entries(report.proxyErrors).map(([k, n]) => `${k} ×${n}`).join(", ");
  if (proxy) console.log(`  (fallback proxy / Yahoo errors, not counted as failures: ${proxy})`);
  for (const f of report.failures) console.log(`  ✗ ${f}`);
  for (const w of report.warnings) console.log(`  ! ${w}`);
  console.log(`report ${join(OUT, "report.json")}`);
  process.exit(report.ok ? 0 : 1);
}

main().catch((e) => { console.error(e); process.exit(2); });
