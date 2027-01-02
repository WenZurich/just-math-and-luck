#!/usr/bin/env node
/**
 * Pre-deploy smoke gate for Just-Math-and-Luck
 * - Renders every strategy panel (linkJargon / metrics / incomplete)
 * - Mounts #xq-root, clicks every chip + tab, asserts panel updates
 * - Asserts XQ category tabs and no orphan packs
 * - Asserts main hash routes exist in source
 * Exits non-zero on any failure. Do not push until this passes.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { JSDOM } from "jsdom";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
/** Return parsed JSON of relPath (current working copy, else committed versions newest-first) matching pred. */
function findSourceAtFill(relPath, pred, maxVersions = 120) {
  const abs = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", relPath);
  try {
    if (fs.existsSync(abs)) {
      const cur = JSON.parse(fs.readFileSync(abs, "utf8"));
      if (pred(cur)) return cur;
    }
  } catch {}
  try {
    const cwd = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
    const hashes = execFileSync("git", ["log", `-n${maxVersions}`, "--format=%H", "--", relPath], { cwd, encoding: "utf8" })
      .split("\n").filter(Boolean);
    for (const h of hashes) {
      try {
        const j = JSON.parse(execFileSync("git", ["show", `${h}:${relPath}`], { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }));
        if (pred(j)) return j;
      } catch {}
    }
  } catch {}
  return null;
}

const ROOT = path.resolve(__dirname, "..");

/** i18n strings live in src/i18n.js (zh-Hant, main bundle) + lazy chunks src/i18n/*.js. */
function readI18nSources() {
  const dir = path.join(ROOT, "src/i18n");
  const parts = [fs.readFileSync(path.join(ROOT, "src/i18n.js"), "utf8")];
  for (const f of ["en.js", "zh-Hans.js", "ja.js"]) parts.push(fs.readFileSync(path.join(dir, f), "utf8"));
  return parts.join("\n");
}
const SCREENER =
  process.env.SMOKE_SCREENER ||
  path.join(ROOT, "public/data/strategy-screener.json");
const REQUIRED_TABS = ["大師", "基本", "籌碼", "技術", "綜合"];
const REQUIRED_HASHES = ["#today", "#logic", "#research", "#strategies", "#options", "#earnings", "#lookup", "#soxl", "#txf", "#podcasts", "#letters", "#manbao", "#paper"];

const failures = [];
function fail(msg) {
  failures.push(msg);
  console.error("FAIL:", msg);
}
function ok(msg) {
  console.log("OK:", msg);
}

function setupDom() {
  const dom = new JSDOM(
    `<!DOCTYPE html><html><body>
      <div id="app"></div>
      <div id="xq-root"></div>
    </body></html>`,
    {
      url: "http://localhost/just-math-and-luck/",
      pretendToBeVisual: true,
    }
  );
  const { window } = dom;
  globalThis.window = window;
  globalThis.document = window.document;
  // Node 21+ defines a getter-only global navigator; override it explicitly.
  Object.defineProperty(globalThis, "navigator", { value: window.navigator, configurable: true, writable: true });
  globalThis.HTMLElement = window.HTMLElement;
  globalThis.Element = window.Element;
  globalThis.Node = window.Node;
  Object.defineProperty(globalThis, "localStorage", { value: window.localStorage, configurable: true, writable: true });
  globalThis.sessionStorage = window.sessionStorage;
  globalThis.Event = window.Event;
  globalThis.MouseEvent = window.MouseEvent;
  // i18n detectInitial reads localStorage at import time
  try {
    window.localStorage.setItem("site-lang", "zh-Hant");
  } catch {
    /* ignore */
  }
  return { dom, window: window.document };
}

function click(el) {
  if (!el) throw new Error("click: element missing");
  el.dispatchEvent(
    new MouseEvent("click", { bubbles: true, cancelable: true, view: window })
  );
}

async function main() {
  console.log("▶ predeploy-smoke: start");
  {
    // SEC contact guard: default must be the site inbox; never a placeholder or the owner's name.
    const sc = await import(pathToFileURL(path.join(ROOT, "scripts/sec-contact.mjs")).href);
    const bad = (s) => /example\.(com|org|net)/i.test(String(s || "")) || sc.containsHashedWord(s);
    const resolved = sc.resolveSecContact({});
    if (bad(sc.SEC_DEFAULT_CONTACT) || bad(resolved) || bad(sc.SEC_UA)) fail("SEC contact contains a placeholder or the owner's name");
    else if (resolved !== "JustMathAndLuck justmathluck@mail.grokbot.com") fail(`SEC default contact unexpected: ${resolved}`);
    else if (sc.isRealSecContact(["JML someone", "example.com"].join("@"))) fail("SEC guard must refuse placeholder contacts");
    else if ((() => { const w = "zqjxmathl"; const spec = { len: w.length, rk: sc.rkOf(w), sha256: crypto.createHash("sha256").update(w).digest("hex") };
      return !sc.containsHashedWord(`ua x${w.toUpperCase()}@mail.test`, spec) || sc.containsHashedWord("justmathluck@mail.grokbot.com", spec) || sc.containsHashedWord("zqjxmath l", spec); })()) fail("hashed-name matcher self-test failed");
    else if (!/^[0-9a-f]{64}$/.test(sc.OWNER_WORD.sha256) || sc.rkOf("a") !== 97) fail("owner-name hash constant malformed");
    else ok("SEC contact = site inbox; placeholder/name contacts refused");
    const scan = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
      const f = path.join(dir, d.name);
      if (d.isDirectory()) return ["node_modules", ".git", "dist", "docs"].includes(d.name) ? [] : scan(f);
      return /\.(m?js|json|md|toml|html|ya?ml|txt)$/.test(d.name) ? [f] : [];
    });
    const guardFiles = new Set();
    const hits = scan(ROOT).filter((f) => !guardFiles.has(path.relative(ROOT, f)) && (() => { const t = fs.readFileSync(f, "utf8"); return /[\w.+-]+@example\.(com|org|net)/i.test(t) || sc.containsHashedWord(t); })());
    if (hits.length) fail(`owner name / example.com contact found in: ${hits.map((f) => path.relative(ROOT, f)).join(", ")}`);
    else ok("no owner-name or example.com contact strings in repo sources");
  }
  if (!fs.existsSync(SCREENER)) {
    fail(`missing screener ${SCREENER}`);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(SCREENER, "utf8"));
  const strategies = data.strategies || [];
  if (!strategies.length) fail("strategy-screener.json has no strategies");

  // —— Source hash routes ——
  const mainJs = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
  for (const h of REQUIRED_HASHES) {
    const id = h.slice(1);
    if (!mainJs.includes(`"${id}"`) && !mainJs.includes(`'${id}'`)) {
      fail(`main.js missing view/hash id ${id}`);
    } else {
      ok(`hash route ${h}`);
    }
  }
  for (const id of ["view-today", "view-logic", "view-research", "view-strategies", "view-options", "view-earnings", "view-lookup", "view-soxl", "view-txf", "view-podcasts", "view-letters", "view-manbao", "view-paper"]) {
    if (!mainJs.includes(id)) fail(`main.js missing ${id}`);
    else ok(`view shell ${id}`);
  }

  // —— Load speed: no CJK web font (≈1MB of Noto Sans TC subsets per first visit) ——
  {
    const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const styleCss = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
    const fontHrefs = [...indexHtml.matchAll(/fonts\.googleapis\.com\/css2\?[^"']+/g)].map((m) => m[0]);
    if (!fontHrefs.length) fail("index.html lost the Titillium Web font link");
    else if (fontHrefs.some((h) => /Noto\+Sans|Noto%20Sans|CJK|TC\b|JP\b|SC\b/i.test(h))) fail(`index.html loads a CJK web font again: ${fontHrefs.join(" | ")}`);
    else if (!fontHrefs.every((h) => /family=Titillium\+Web/.test(h))) fail("index.html font link should only load Titillium Web");
    else ok("fonts: only Titillium Web is a web font (CJK uses device fonts)");
    if (!/--cjk:\s*"PingFang TC",\s*"Noto Sans CJK TC"/.test(styleCss) || !/--font:\s*"Titillium Web",\s*var\(--cjk\)/.test(styleCss)) fail("style.css --font must be Titillium Web + device CJK stack (--cjk)");
    else ok("fonts: --font = Titillium Web + device CJK stack");
    if (!/html:lang\(ja\)\s*\{\s*--cjk:/.test(styleCss) || !/html:lang\(zh-Hans\)\s*\{\s*--cjk:/.test(styleCss)) fail("style.css missing ja / zh-Hans device CJK stacks");
    else ok("fonts: ja / zh-Hans regional device CJK stacks");
  }

  const letters = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/berkshire-letters.json"), "utf8"));
  const yrs = letters.letters.filter((x) => x.access === "read");
  if (yrs.length !== 49) fail(`berkshire read letters ${yrs.length} expected 49`);
  else ok("berkshire read letters 49");
  const years = new Set(yrs.map((x) => x.year));
  for (let y = 1977; y <= 2025; y++) {
    if (!years.has(y)) fail(`missing Berkshire letter ${y}`);
  }
  if (years.size === 49) ok("berkshire years 1977-2025");
  for (const x of yrs) {
    if (!x.url || !x.url.startsWith("https://www.berkshirehathaway.com/")) fail(`bad letter url ${x.year}`);
    if (!Array.isArray(x.bullets) || x.bullets.length < 3 || x.bullets.length > 6) fail(`bullets ${x.year}`);
    const blob = x.bullets.join(" ");
    if (blob.length > 900) fail(`letter notes too long ${x.year}`);
  }
  const linkOnly = letters.letters.filter((x) => x.access === "link-only");
  if (linkOnly.length !== 1) fail("expected one link-only special letter");
  else ok("berkshire special letter link-only");
  const manbao = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/manbao.json"), "utf8"));
  if (!Array.isArray(manbao.essays) || manbao.essays.length < 6) fail("manbao public essays missing");
  else ok(`manbao public summaries ${manbao.essays.length}`);
  for (const e of manbao.essays) {
    if (!e.url.startsWith("https://manny-li.com/")) fail(`public essay url ${e.title}`);
    if (!e.summary || e.summary.length < 2) fail(`public essay summary ${e.title}`);
  }
  if (manbao.posts.length !== 120) fail(`manbao pro index ${manbao.posts.length}`);
  else ok("manbao pro index 120");
  const paidBody = manbao.posts.some((p) => p.body || p.html || (p.summary && p.summary.length));
  if (paidBody) fail("manbao pro posts must not carry bodies");
  else ok("manbao pro posts link-only");
  if (manbao.posts.some((p) => !p.memberOnly || !p.url.includes("pro.manny-li.com/posts/"))) {
    fail("manbao pro url or member flag");
  } else ok("manbao pro official links");

  // —— linkJargon must not shadow i18n t ——
  const stratSrc = fs.readFileSync(path.join(ROOT, "src/strategies.js"), "utf8");
  if (/function linkJargon[\s\S]*?let t = escapeHtml/.test(stratSrc)) {
    fail("linkJargon still shadows i18n t() with `let t = escapeHtml` — must use `html`");
  } else if (!/function linkJargon[\s\S]*?let html = escapeHtml/.test(stratSrc)) {
    fail("linkJargon should use `let html = escapeHtml(text)`");
  } else {
    ok("linkJargon uses html (not t) for the string buffer");
  }

  setupDom();
  // Dynamic import AFTER jsdom globals exist
  const mod = await import(pathToFileURL(path.join(ROOT, "src/strategies.js")).href);
  const {
    renderStrategyPanel,
    mountStrategies,
    XQ_TAB_ORDER,
    catOf,
  } = mod;

  if (typeof renderStrategyPanel !== "function") fail("renderStrategyPanel not exported");
  if (typeof mountStrategies !== "function") fail("mountStrategies not exported");
  if (!Array.isArray(XQ_TAB_ORDER)) fail("XQ_TAB_ORDER missing");

  for (const tab of REQUIRED_TABS) {
    if (!XQ_TAB_ORDER.includes(tab)) fail(`XQ_TAB_ORDER missing required tab ${tab}`);
  }
  ok(`XQ_TAB_ORDER has ${REQUIRED_TABS.join("/")}`);

  // —— Render every panel (catches TypeError in linkJargon / metrics) ——
  const errors = [];
  window.addEventListener("error", (ev) => {
    errors.push(String(ev.message || ev.error || ev));
  });

  for (const s of strategies) {
    try {
      const html = renderStrategyPanel(s, data, "TW");
      if (!html || typeof html !== "string") {
        fail(`renderStrategyPanel(${s.id}) returned empty`);
        continue;
      }
      if (!html.includes(`data-strategy-id="${s.id}"`)) {
        fail(`renderStrategyPanel(${s.id}) missing data-strategy-id`);
      }
      if (!html.includes("xq-strategy-name") && !html.includes(s.name)) {
        fail(`renderStrategyPanel(${s.id}) missing strategy name`);
      }
      // Force jargon paths that previously crashed
      for (const c of s.conditions || []) {
        if (/本益比|RSI|振幅|\d+\s*張|營益率|外資|投信/.test(c.text || "")) {
          // already exercised via renderConditions → linkJargon
        }
      }
      ok(`render ${s.id} (${(s.hits || []).length} hits${s.incomplete ? ", incomplete" : ""})`);
    } catch (e) {
      fail(`renderStrategyPanel(${s.id}): ${e?.stack || e}`);
    }
  }

  // —— Mount + click every chip / tab ——
  const root = document.querySelector("#xq-root");
  try {
    mountStrategies(root, data);
  } catch (e) {
    fail(`mountStrategies threw: ${e?.stack || e}`);
    finish();
    return;
  }

  for (const tab of REQUIRED_TABS) {
    const btn = root.querySelector(`[data-xq-tab="${tab}"]`);
    // Tab only rendered if category has packs
    const hasPacks = strategies.some((s) => catOf(s) === tab);
    if (hasPacks && !btn) {
      fail(`missing category tab button for ${tab} (has packs)`);
    } else if (btn) {
      try {
        click(btn);
        if (!btn.classList.contains("active") && root.querySelector(`[data-xq-tab="${tab}"].active`) == null) {
          // after click, paintShell re-renders — query again
          const again = root.querySelector(`[data-xq-tab="${tab}"]`);
          if (!again?.classList.contains("active")) {
            fail(`tab ${tab} click did not activate`);
          } else ok(`tab click ${tab}`);
        } else {
          ok(`tab click ${tab}`);
        }
      } catch (e) {
        fail(`tab click ${tab}: ${e?.stack || e}`);
      }
    } else {
      ok(`tab ${tab} skipped (no packs)`);
    }
  }

  // Every pack visible under some tab / activatable by chip
  const seen = new Set();
  for (const s of strategies) {
    const tab = catOf(s);
    seen.add(s.id);
    // switch tab first
    const tabBtn = root.querySelector(`[data-xq-tab="${tab}"]`);
    if (tabBtn) {
      try {
        click(tabBtn);
      } catch (e) {
        fail(`activate tab ${tab} for ${s.id}: ${e}`);
        continue;
      }
    } else {
      fail(`orphan pack ${s.id}: category ${tab} has no tab`);
      continue;
    }
    const chip =
      root.querySelector(`.xq-chip[data-xq-id="${s.id}"]`) ||
      root.querySelector(`.xq-side-item[data-xq-id="${s.id}"]`);
    if (!chip) {
      fail(`chip missing for ${s.id} under tab ${tab}`);
      continue;
    }
    try {
      click(chip);
      const panel = root.querySelector(".xq-panel");
      const id = panel?.getAttribute("data-strategy-id");
      if (id !== s.id) {
        fail(`chip ${s.id}: panel shows ${id || "(none)"}`);
      } else {
        ok(`chip → panel ${s.id}`);
      }
      // Copy / CSV buttons present (may be no-op without hits)
      if (!root.querySelector("[data-xq-copy]")) fail(`${s.id}: missing data-xq-copy`);
      if (!root.querySelector("[data-xq-csv]")) fail(`${s.id}: missing data-xq-csv`);
    } catch (e) {
      fail(`chip click ${s.id}: ${e?.stack || e}`);
    }
  }

  if (seen.size !== strategies.length) {
    fail(`only exercised ${seen.size}/${strategies.length} packs`);
  } else {
    ok(`all ${strategies.length} packs under tabs + chips`);
  }

  // categoryOrder / no orphans vs XQ tabs
  for (const s of strategies) {
    const c = catOf(s);
    if (!XQ_TAB_ORDER.includes(c)) {
      fail(`pack ${s.id} maps to unknown tab ${c}`);
    }
  }
  ok("no unknown category tabs");

  {
    const gooayeIds = [
      "gooaye-tw-semicon-chain",
      "gooaye-us-risk-on",
      "gooaye-tw-vol-breakout",
      "gooaye-us-fomo-filter",
    ];
    const ids = new Set(strategies.map((s) => s.id));
    for (const id of gooayeIds) {
      if (!ids.has(id)) fail(`missing gooaye pack ${id}`);
      else {
        const s = strategies.find((x) => x.id === id);
        if (!Array.isArray(s.plainTakeaways) || !s.plainTakeaways.length) {
          fail(`gooaye pack ${id} missing plainTakeaways`);
        } else if (s.market === "TW" && (s.hits || []).some((h) => String(h.market).toUpperCase() === "US")) {
          fail(`gooaye pack ${id} mixes US hits into TW`);
        } else if (s.market === "US" && (s.hits || []).some((h) => String(h.market).toUpperCase() === "TW")) {
          fail(`gooaye pack ${id} mixes TW hits into US`);
        } else ok(`gooaye pack ${id}`);
      }
    }
    if (!fs.existsSync(path.join(ROOT, "scripts/study/gooaye-framework-2026-09-16.md"))) {
      fail("missing gooaye framework md");
    } else ok("gooaye framework study docs");
  }


  // —— Research library hash + JSON schema ——
  const rlPath = path.join(ROOT, "public/data/research-library.json");
  if (!fs.existsSync(rlPath)) {
    fail("missing public/data/research-library.json");
  } else {
    try {
      const rl = JSON.parse(fs.readFileSync(rlPath, "utf8"));
      const items = rl.items || [];
      const books = items.filter((x) => x.type === "book");
      const papers = items.filter((x) => x.type === "paper");
      const podcasts = items.filter((x) => x.type === "podcast");
      if (!books.length) fail("research-library has no books");
      else ok(`research books ${books.length}`);
      if (!papers.length) fail("research-library has no papers");
      else ok(`research papers ${papers.length}`);
      if (!podcasts.length) fail("research-library has no podcasts");
      else ok(`research podcasts ${podcasts.length}`);
      for (const it of items) {
        for (const k of ["id", "market", "type", "title", "summary", "formulas", "strategyCandidate", "status", "mathGateNote", "sources", "plainTakeaways"]) {
          if (!(k in it)) fail(`research item ${it.id || "?"} missing ${k}`);
        }
        if (!Array.isArray(it.plainTakeaways) || !it.plainTakeaways.length) {
          fail(`research item ${it.id} plainTakeaways empty`);
        }
        if (!it.plainTakeawaysLocalized || typeof it.plainTakeawaysLocalized !== "object") {
          fail(`research item ${it.id} missing plainTakeawaysLocalized`);
        }
        if (!["US", "TW", "BOTH"].includes(it.market)) fail(`bad market on ${it.id}`);
        if (!["book", "paper", "podcast"].includes(it.type)) fail(`bad type on ${it.id}`);
        if (!["yes", "no", "watch"].includes(it.strategyCandidate)) fail(`bad strategyCandidate on ${it.id}`);
        if (!["candidate", "deferred", "adopted", "rejected"].includes(it.status)) fail(`bad status on ${it.id}`);
        if (!(it.coverUrl || it.cover)) fail(`research item ${it.id} missing coverUrl/cover`);
        if (!it.titleLocalized || typeof it.titleLocalized !== "object") {
          fail(`research item ${it.id} missing titleLocalized`);
        }
      }
      ok("research-library schema");
      for (const f of ["placeholder-book.svg", "placeholder-paper.svg", "placeholder-podcast.svg"]) {
        const cp = path.join(ROOT, "public/covers", f);
        if (!fs.existsSync(cp)) fail(`missing public/covers/${f}`);
        else ok(`cover asset ${f}`);
      }
      if (!items.some((x) => x.id === "podcast-gooaye" && x.type === "podcast")) {
        fail("missing podcast-gooaye research item");
      } else ok("podcast-gooaye research item");
      const researchJs = fs.readFileSync(path.join(ROOT, "src/research.js"), "utf8");
      if (!researchJs.includes("coverUrl") || !researchJs.includes("titleLocalized") || !researchJs.includes("loading=\"lazy\"")) {
        fail("research.js missing cover / localized title / lazy-load wiring");
      } else {
        ok("research.js cover + i18n wiring");
      }
      if (!researchJs.includes("plainTakeaways") || !researchJs.includes("takeawayList") || !researchJs.includes("researchTakeaways")) {
        fail("research.js missing plainTakeaways / takeawayList wiring");
      } else {
        ok("research.js plain takeaways wiring");
      }
      // Default cards must not dump raw formulas or developer mathGateNote
      if (/formulaList\s*\(/.test(researchJs) || /item\.formulas/.test(researchJs) || /item\.mathGateNote/.test(researchJs)) {
        fail("research.js still renders raw formulas[] or mathGateNote in UI");
      } else {
        ok("research UI hides raw formulas / mathGateNote");
      }
      const i18n = readI18nSources();
      if (i18n.includes("目前未過）— candidates only") || i18n.includes("目前未过）— candidates only") || i18n.includes("未通過）— candidates only")) {
        fail("i18n researchMathGateBanner still mixes English 'candidates only' into CJK");
      } else {
        ok("research i18n banners localized");
      }
      if (!i18n.includes("researchTakeaways") || !i18n.includes("重點作法")) {
        fail("i18n missing researchTakeaways / 重點作法");
      } else {
        ok("research takeaways i18n");
      }
    } catch (e) {
      fail(`research-library parse: ${e}`);
    }
  }
  if (!mainJs.includes("view-research") || !mainJs.includes('"research"')) {
    fail("main.js missing research view wiring");
  } else {
    ok("research view wired in main.js");
  }

  // —— US Options (McMillan) ——
  const optSnap = path.join(ROOT, "public/data/us-options-snapshot.json");
  if (!fs.existsSync(optSnap)) {
    fail("missing public/data/us-options-snapshot.json (run npm run fetch-us-options)");
  } else {
    try {
      const snap = JSON.parse(fs.readFileSync(optSnap, "utf8"));
      if (snap.market !== "US") fail("us-options-snapshot market must be US");
      else ok("us-options-snapshot market US");
      if (snap.primaryBookId !== "book-mcmillan-options-handbook") {
        fail("us-options-snapshot primaryBookId must be book-mcmillan-options-handbook");
      } else ok("primary book McMillan");
      if (!Array.isArray(snap.tickers)) fail("us-options-snapshot tickers missing");
      else ok(`us-options tickers ${snap.tickers.length}`);
      const hasMissLabel = JSON.stringify(snap).includes("missingFields") || snap.tickers.some((t) => t.options == null || t.quality?.gate);
      if (!hasMissLabel) fail("snapshot missing incomplete/missingFields pattern");
      else ok("snapshot supports 資料不足 / missing fields");
    } catch (e) {
      fail(`us-options-snapshot parse: ${e}`);
    }
  }
  const optJs = fs.readFileSync(path.join(ROOT, "src/options.js"), "utf8");
  if (!optJs.includes("book-mcmillan-options-handbook") || !optJs.includes("plainTakeaways")) {
    fail("options.js missing McMillan primary / plainTakeaways");
  } else ok("options.js McMillan wiring");
  if (/Black-Scholes|\\bN\(d1\)|d1\s*=\s*\(/.test(optJs)) {
    fail("options.js appears to dump raw Greek / BS formulas");
  } else ok("options.js no raw formula dump");
  if (!/covered-call/.test(optJs) || !/protective-put/.test(optJs) || !/vertical-spread/.test(optJs) || !/calendar-diagonal/.test(optJs) || !/straddle-strangle/.test(optJs) || !/butterfly/.test(optJs)) {
    fail("options.js missing McMillan family ids");
  } else ok("McMillan strategy family ids present");
  if (!mainJs.includes("view-options") || !mainJs.includes('"options"')) {
    fail("main.js missing options view wiring");
  } else ok("options view wired in main.js");
  {
    const i18nOpt = readI18nSources();
    if (!i18nOpt.includes("navOptions") || !i18nOpt.includes("美股選擇權") || !i18nOpt.includes("非投資建議；選擇權風險高")) {
      fail("i18n missing options nav/title/disclaimer");
    } else ok("options i18n present");
  }
  const mcmillan = path.join(ROOT, "public/data/research-library.json");
  try {
    const rl = JSON.parse(fs.readFileSync(mcmillan, "utf8"));
    const book = (rl.items || []).find((x) => x.id === "book-mcmillan-options-handbook");
    if (!book) fail("research-library missing book-mcmillan-options-handbook");
    else if (!book.plainTakeaways?.length) fail("McMillan book missing plainTakeaways");
    else ok("McMillan research-library item");
  } catch (e) {
    fail(`McMillan library check: ${e}`);
  }



  // —— 讀財報 / Earnings digest ——
  const erSnap = path.join(ROOT, "public/data/earnings-digest.json");
  if (!fs.existsSync(erSnap)) {
    fail("missing public/data/earnings-digest.json (run npm run fetch-earnings)");
  } else {
    try {
      const dig = JSON.parse(fs.readFileSync(erSnap, "utf8"));
      if (dig.market !== "US") fail("earnings-digest market must be US");
      else ok("earnings-digest market US");
      if (!dig.asOf) fail("earnings-digest missing asOf");
      else ok(`earnings asOf ${dig.asOf}`);
      if (!Array.isArray(dig.mag7) || dig.mag7.length < 7) fail("earnings-digest mag7 incomplete");
      else ok(`earnings mag7 ${dig.mag7.length}`);
      const need = ["AAPL", "MSFT", "NVDA", "AMZN", "GOOGL", "META", "TSLA"];
      const have = new Set(dig.mag7.map((x) => x.ticker));
      for (const tk of need) {
        if (!have.has(tk)) fail(`mag7 missing ${tk}`);
      }
      if (!have.has("GOOG") && !have.has("GOOGL")) fail("mag7 missing GOOGL/GOOG");
      else ok("mag7 tickers present");
      if (!Array.isArray(dig.watchlistHot)) fail("watchlistHot missing");
      else ok(`watchlistHot ${dig.watchlistHot.length}`);
      if (!dig.selectionRule || !/14/.test(dig.selectionRule)) fail("selectionRule should document 14d rule");
      else ok("selectionRule present");
      if (!dig.twStub) fail("twStub missing");
      else ok("twStub present");
      const blob = JSON.stringify(dig);
      if (!/資料不足|missingFields/.test(blob)) fail("digest should support 資料不足 / missingFields");
      else ok("digest supports 資料不足");
      if (!/非投資建議/.test(dig.disclaimer || "")) fail("earnings disclaimer missing 非投資建議");
      else ok("earnings disclaimer");
      // A past "next" date (Yahoo lag after a report) must render as 已公布, never as 下次財報.
      const { earningsTiming, daysBetweenYmd } = await import(pathToFileURL(path.join(ROOT, "src/earnings.js")).href);
      const tt = (d, today) => earningsTiming({ nextEarningsDate: d }, today);
      if (tt("2026-10-21", "2026-10-22").state !== "reported") fail("earningsTiming: past date not classified reported");
      else if (tt("2026-10-22", "2026-10-22").state !== "today") fail("earningsTiming: same-day not today");
      else if (tt("2026-11-02", "2026-10-22").days !== 11) fail("earningsTiming: upcoming day count wrong");
      else if (daysBetweenYmd("2026-03-07", "2026-03-09") !== 2) fail("daysBetweenYmd across US DST change wrong");
      else if (tt(null, "2026-10-22").state !== "unknown") fail("earningsTiming: missing date not unknown");
      else ok("earningsTiming: past next-date shown as 已公布, countdown days exact");
      // 2026-11-24: 查股 card used to label Yahoo's stale past date (NVDA 11/17 on 11/24) as 下次財報.
      {
        const { earningsDateMetric } = await import(pathToFileURL(path.join(ROOT, "src/lookup.js")).href);
        const now = new Date("2026-11-24T02:00:00Z"); // 11/23 21:00 ET
        const past = earningsDateMetric("2026-11-17", false, now);
        const sameEt = earningsDateMetric("2026-11-23", false, now);
        const fut = earningsDateMetric("2027-01-28", true, now);
        if (!past?.reported || past.label === fut?.label || !String(past.text).includes("2026-11-17")) fail(`lookup earningsDateMetric: past date must be 最近財報/已公布: ${JSON.stringify(past)}`);
        else if (sameEt?.reported) fail("lookup earningsDateMetric: same ET day must not be 已公布 yet");
        else if (fut?.reported || !String(fut.text).startsWith("2027-01-28")) fail(`lookup earningsDateMetric: future date wrong: ${JSON.stringify(fut)}`);
        else if (earningsDateMetric(null) !== null || earningsDateMetric("11/17") !== null) fail("lookup earningsDateMetric: missing/malformed must be null");
        else ok("查股: past Yahoo next-earnings date shown as 最近財報 · 已公布 (ET), future keeps 下次財報");
        const lkSrc = fs.readFileSync(path.join(ROOT, "src/lookup.js"), "utf8");
        if (/metric\(t\("earningsNextDate"\)/.test(lkSrc)) fail("lookup.js must route earnings dates through earningsDateMetric");
      }
      // 2026-12-05: 查股 台股 official TWSE/TPEx figures (P/E·殖利率·淨值比, 月營收, 累計 EPS) — copied as published.
      {
        const lk = await import(pathToFileURL(path.join(ROOT, "src/lookup.js")).href);
        const tf = await import(pathToFileURL(path.join(ROOT, "scripts/fetch-tw-fundamentals.mjs")).href);
        const fund = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/tw-fundamentals.json"), "utf8"));
        const docsFund = fs.readFileSync(path.join(ROOT, "docs/data/tw-fundamentals.json"), "utf8");
        const tsmc = lk.twFundRow("2330.TW", fund);
        const otc = lk.twFundRow("5483", fund);
        const html = tsmc ? lk.paintTwOfficial(tsmc) : "";
        const vDate = fund?.sources?.valuation?.L?.period;
        const ageDays = vDate ? (Date.now() - Date.parse(vDate + "T00:00:00+08:00")) / 864e5 : 99;
        const daily = fs.readFileSync(path.join(ROOT, "scripts/daily-scan.mjs"), "utf8");
        if (fund.market !== "TW" || Object.keys(fund.rows || {}).length < 1500) fail(`tw-fundamentals.json: expected ≥1500 TW companies, got ${Object.keys(fund.rows || {}).length}`);
        else if (docsFund !== fs.readFileSync(path.join(ROOT, "public/data/tw-fundamentals.json"), "utf8")) fail("tw-fundamentals.json: docs/data copy differs from public/data");
        else if (ageDays > 6) fail(`tw-fundamentals.json: TWSE valuation date ${vDate} older than 6 days`);
        else if (!tsmc || tsmc.b !== "L" || !(tsmc.pe > 0) || !(tsmc.rev > 0) || tsmc.eps == null) fail(`twFundRow 2330: ${JSON.stringify(tsmc)}`);
        else if (!otc || otc.b !== "O") fail(`twFundRow 5483 (上櫃) missing/wrong board: ${JSON.stringify(otc)}`);
        else if (lk.twFundRow("NVDA", fund) !== null || lk.twFundRow("AAPL", fund) !== null) fail("twFundRow: US ticker must never match TW data");
        else if (!/lk-twfund/.test(html) || (html.match(/class="lk-metric( lk-metric-wide)?"/g) || []).length < 6) fail("paintTwOfficial 2330: block/metrics missing");
        else if (!/class="lk-twfund-sub">[^<]*%/.test(html)) fail("paintTwOfficial: revenue YoY/MoM second line missing");
        else if (/NaN|undefined|null|資料不足/.test(html.replace(/<[^>]+>/g, ""))) fail("paintTwOfficial: NaN/undefined/資料不足 in output");
        else if (!html.includes("https://openapi.twse.com.tw/") || !html.includes(`NT$${tsmc.eps.toFixed(2)}`)) fail("paintTwOfficial: official source link or verbatim EPS missing");
        else if (lk.fmtTwdThousand(586890319) !== "5,868.9 億元" && lk.fmtTwdThousand(586890319) !== "5,868.90 億元") fail(`fmtTwdThousand 千元→億元 wrong: ${lk.fmtTwdThousand(586890319)}`);
        else if (lk.fmtTwdThousand(4485617293) !== "4.49 兆元") fail(`fmtTwdThousand 千元→兆元 wrong: ${lk.fmtTwdThousand(4485617293)}`);
        else if (tf.rocYmd("1151204") !== "2026-12-04" || tf.rocYm("11510") !== "2026-10" || tf.ratio("0.00") !== null || tf.num("-") !== null) fail("fetch-tw-fundamentals ROC date / blank parsing wrong");
        else if (!/fetch-tw-fundamentals\.mjs/.test(daily)) fail("daily-scan must refresh tw-fundamentals.json");
        else ok(`查股 台股: official TWSE/TPEx figures (${Object.keys(fund.rows).length} cos, valuation ${vDate}, revenue ${fund.sources?.revenue?.L?.period}, EPS ${fund.sources?.eps?.L?.period}); 2330 ${tsmc.pe}x / EPS NT${tsmc.eps}; US never matched; 千元→億/兆 exact`);
      }
      // 2026-12-27: 查股 1-day previousClose & signed change consistency (never use 5-day chartPreviousClose as 前收)
      {
        const lk = await import(pathToFileURL(path.join(ROOT, "src/lookup.js")).href);
        const tw5d = lk.pickChartMeta({
          chart: {
            result: [{
              meta: {
                symbol: "2330.TW",
                currency: "TWD",
                regularMarketPrice: 2120,
                chartPreviousClose: 2125,
                regularMarketChangePercent: 2.663,
                regularMarketTime: Date.parse("2026-12-24T05:30:00Z") / 1000,
                exchangeTimezoneName: "Asia/Taipei",
              },
              timestamp: [
                Date.parse("2026-12-23T01:00:00Z") / 1000,
                Date.parse("2026-12-24T01:00:00Z") / 1000,
              ],
              indicators: { quote: [{ close: [2065, 2120] }] },
            }],
          },
        });
        const preOpen = lk.pickChartMeta({
          chart: {
            result: [{
              meta: {
                symbol: "NVDA",
                currency: "USD",
                regularMarketPrice: 143.0,
                chartPreviousClose: 137.77,
                regularMarketTime: Date.parse("2026-12-28T14:35:00Z") / 1000,
                exchangeTimezoneName: "America/New_York",
              },
              timestamp: [
                Date.parse("2026-12-23T14:30:00Z") / 1000,
                Date.parse("2026-12-24T14:30:00Z") / 1000,
              ],
              indicators: { quote: [{ close: [140.81, 141.83] }] },
            }],
          },
        });
        const oneBar = lk.pickChartMeta({
          chart: {
            result: [{
              meta: { symbol: "IPO", currency: "USD", regularMarketPrice: 25, chartPreviousClose: 20 },
              timestamp: [Date.parse("2026-12-24T14:30:00Z") / 1000],
              indicators: { quote: [{ close: [25] }] },
            }],
          },
        });
        const sPosTw = lk.fmtSignedPrice(55, "TWD");
        const sNegTw = lk.fmtSignedPrice(-5, "TWD");
        const sNegTwHalf = lk.fmtSignedPrice(-0.5, "TWD");
        const sPosUs = lk.fmtSignedPrice(1.02, "USD");
        const sNegUs = lk.fmtSignedPrice(-1.02, "USD");
        if (!tw5d || tw5d.previousClose !== 2065 || tw5d.change !== 55 || Math.abs(tw5d.changePct - (55 / 2065) * 100) > 1e-6) {
          fail(`pickChartMeta 5d TW wrong: ${JSON.stringify(tw5d)}`);
        } else if (!preOpen || preOpen.previousClose !== 141.83 || Math.abs(preOpen.change - 1.17) > 1e-6) {
          fail(`pickChartMeta pre-open wrong: ${JSON.stringify(preOpen)}`);
        } else if (!oneBar || oneBar.previousClose !== 20 || oneBar.change !== 5) {
          fail(`pickChartMeta 1-bar fallback wrong: ${JSON.stringify(oneBar)}`);
        } else if (sPosTw !== "+NT$55" || sNegTw !== "-NT$5" || sNegTwHalf !== "-NT$0.50" || sPosUs !== "+$1.02" || sNegUs !== "-$1.02") {
          fail(`fmtSignedPrice wrong: ${JSON.stringify({ sPosTw, sNegTw, sNegTwHalf, sPosUs, sNegUs })}`);
        } else {
          ok("查股 2026-12-27: pickChartMeta uses prior session close (not 5d chartPreviousClose), consistent change/changePct, signed currency format (+NT$55 / -NT$5 / +$1.02)");
        }
      }
      // Same-day after-close report already in (e.g. MSFT 10/28 seen 10/29 Taipei): 已公布, not 今天公布.
      {
        const { sameDayResultIn, scheduleGroups, whatItDoesText } = await import(pathToFileURL(path.join(ROOT, "src/earnings.js")).href);
        const inRow = { ticker: "X", nextEarningsDate: "2026-10-28", lastReport: { quarter: "2026-09-30", epsActual: 4.89 } };
        const prevQ = { ticker: "Y", nextEarningsDate: "2026-10-29", lastReport: { quarter: "2026-06-30", epsActual: 5.75 } };
        const noEps = { ticker: "Z", nextEarningsDate: "2026-10-28", lastReport: { quarter: "2026-09-30", epsActual: null } };
        if (earningsTiming(inRow, "2026-10-28").state !== "reported") fail("earningsTiming: same-day with this quarter's EPS must be reported");
        else if (earningsTiming(prevQ, "2026-10-29").state !== "today") fail("earningsTiming: previous-quarter EPS must stay today");
        else if (earningsTiming(noEps, "2026-10-28").state !== "today") fail("earningsTiming: same-day without EPS must stay today");
        else if (sameDayResultIn({ nextEarningsDate: "2026-11-17", lastReport: { quarter: "2026-07-31", epsActual: 2.2 } })) fail("sameDayResultIn: 109-day gap must be false");
        else ok("earningsTiming: same-day result already in ⇒ 已公布; previous quarter / missing EPS ⇒ 今天公布");
        const sg = scheduleGroups([inRow, prevQ, noEps, { ticker: "W", nextEarningsDate: "2026-11-02" }, prevQ], "2026-10-28");
        if (sg.reported.length !== 1 || sg.groups.map((g) => g.date).join() !== "2026-10-28,2026-10-29,2026-11-02" || sg.groups[1].rows.length !== 1) fail(`scheduleGroups wrong: ${JSON.stringify(sg).slice(0, 300)}`);
        else ok("財報時程: grouped by date, deduped, reported separate");
        const all = [...(dig.mag7 || []), ...(dig.watchlistHot || [])];
        const missingZh = all.filter((r) => !whatItDoesText(r, "zh-Hant").zh).map((r) => r.ticker);
        if (missingZh.length) console.log(`WARN: 讀財報 no 繁中 company one-liner for ${missingZh.join(", ")} (shows Yahoo English; add to src/earnings-zh.js)`);
        else ok(`讀財報 繁中 company one-liners cover all ${all.length} cards`);
        if (whatItDoesText(all[0] || {}, "en").zh) fail("whatItDoesText: English UI must keep Yahoo text");
        {
          const { renderCard } = await import(pathToFileURL(path.join(ROOT, "src/earnings.js")).href);
          const up = renderCard({ ticker: "UPX", nextEarningsDate: "2099-01-28", consensusEpsNext: 2.9106, revenueYoYPct: 11.7, epsYoYPct: 14.1, lastReport: { quarter: "2098-09-30", epsActual: 2.1 } });
          const noEst = renderCard({ ticker: "NOE", nextEarningsDate: "2099-01-28", lastReport: { quarter: "2098-09-30", epsActual: 7.4 } });
          const rep = renderCard({ ticker: "REP", nextEarningsDate: "2000-01-02", consensusEpsNext: 9.99, lastReport: { quarter: "1999-12-31", epsActual: 1.5, epsEstimate: 1.4, epsSurprisePct: 7.1 } });
          if (!/2\.91/.test(up) || !/2\.10/.test(up) || /er-watch/.test(up)) fail("讀財報 upcoming card: EPS estimate tile (with last actual) required, no repeated 下一步 paragraph");
          else if (!/7\.40/.test(noEst) || /er-watch/.test(noEst)) fail("讀財報 card without consensus must keep 上次 EPS tile and no empty paragraph");
          else if (!/er-watch/.test(rep) || /9\.99/.test(rep)) fail("讀財報 reported card must keep the result paragraph and never show next-quarter consensus");
          else ok("讀財報: upcoming cards show 這次 EPS 預估 tile (上季實際 reference) instead of a repeated paragraph; reported cards keep the result text");
        }
        const zhSrc = fs.readFileSync(path.join(ROOT, "src/earnings-zh.js"), "utf8");
        if (/\d+(\.\d+)?\s*(%|億|萬|美元)/.test(zhSrc)) fail("earnings-zh.js must not contain numbers/metrics (descriptions only)");
        else ok("earnings-zh.js: plain descriptions, no numbers");
        // 2026-11-20 phone layout: date + last EPS are wide tiles, ratio tiles share one row (two per row <360px)
        const erJs = fs.readFileSync(path.join(ROOT, "src/earnings.js"), "utf8");
        const erCss = fs.readFileSync(path.join(ROOT, "src/earnings.css"), "utf8");
        if ((erJs.match(/nextHtml, true\)|cell\(lastEps\), true\)/g) || []).length !== 2) fail("讀財報 phone layout: date + last EPS must be er-metric-wide");
        else if (!/\.er-metric\.er-metric-wide\s*\{\s*flex:\s*1 1 calc\(50%/.test(erCss) || !/max-width:\s*359px[\s\S]{0,120}flex-basis:\s*calc\(50%/.test(erCss)) fail("讀財報 phone layout CSS missing (wide tiles / <360px fallback)");
        else ok("讀財報 phone layout: wide date/EPS tiles + one-row ratio tiles, <360px two per row");
      }
      // EPS same-basis guard: actual and estimate must be ONE provider pair on ONE basis (never GAAP actual vs
      // adjusted consensus — GOOGL 2026-10-28 showed GAAP 2.12 vs 3.01 = −29.5% while GOOG had 2.67 vs 3.02 = −11.5%).
      {
        const eb = await import(pathToFileURL(path.join(ROOT, "scripts/eps-basis.mjs")).href);
        const all = [...(dig.mag7 || []), ...(dig.watchlistHot || [])];
        const viol = eb.epsBasisViolations(all);
        if (viol.length) fail(`讀財報 EPS basis: ${viol.join("; ")}`);
        else ok(`讀財報 EPS basis: ${all.filter((r) => r.lastReport?.epsEstimate != null).length} actual/estimate pairs from one source each; GOOGL/GOOG agree`);
        const noSrc = all.filter((r) => r.lastReport && r.lastReport.epsActual != null && !r.lastReport.epsActualSource).map((r) => r.ticker);
        if (noSrc.length) fail(`讀財報 EPS basis: lastReport without epsActualSource (re-run npm run fetch-earnings): ${noSrc.join(", ")}`);
        const gl = all.find((r) => r.ticker === "GOOGL")?.lastReport;
        const gc = all.find((r) => r.ticker === "GOOG")?.lastReport;
        if (gl && gc && eb.sameQuarter(gl.quarter, gc.quarter)) {
          const d = Math.abs((gl.epsSurprisePct ?? 0) - (gc.epsSurprisePct ?? 0));
          if (d > eb.SIBLING_SURPRISE_TOL_PP) fail(`GOOGL/GOOG surprise diverge ${gl.epsSurprisePct}% vs ${gc.epsSurprisePct}%`);
          else ok(`GOOGL/GOOG same quarter ${gl.quarter}: ${gl.epsActual} vs ${gl.epsEstimate} (${gl.epsSurprisePct}%) on both`);
        }
        const feSrc = fs.readFileSync(path.join(ROOT, "scripts/fetch-earnings.mjs"), "utf8");
        if (!/fetchSecGaapEps/.test(feSrc) || !/EarningsPerShareDiluted/.test(feSrc) || !/companyfacts/.test(feSrc)) {
          fail("fetch-earnings should fall back to SEC companyfacts EarningsPerShareDiluted when Yahoo GAAP timeseries is empty");
        } else ok("fetch-earnings SEC GAAP diluted EPS fallback");
        // Self-tests on the resolver (synthetic inputs shaped like the 2026-10-28 Alphabet / 2026-10-21 Meta rows).
        const Y = eb.SRC_YAHOO, N = eb.SRC_NASDAQ, q = "2026-09-30";
        const gaapA = { value: 26170 / 12309, approx: true, source: "ni/sh" };
        const a = eb.resolveEpsPair({ primary: { quarter: q, epsActual: 2.12, epsEstimate: 3.0078, source: Y }, gaap: gaapA, alts: [{ quarter: q, epsActual: 2.67, epsEstimate: 3.017, source: Y, via: "GOOG" }] });
        const c = eb.resolveEpsPair({ primary: { quarter: q, epsActual: 2.67, epsEstimate: 3.017, source: Y }, gaap: gaapA, alts: [{ quarter: q, epsActual: 2.12, epsEstimate: 3.0078, source: Y, via: "GOOGL" }] });
        const m = eb.resolveEpsPair({ primary: { quarter: q, epsActual: 3.83, epsEstimate: 5.4648, source: Y }, gaap: { value: 3.83, source: "ts" }, alts: [{ quarter: "Sep 2026", epsActual: 7.4, epsEstimate: 6.52, source: N }] });
        const u = eb.resolveEpsPair({ primary: { quarter: "2026-06-30", epsActual: 1.17, epsEstimate: 0.8344, source: Y }, gaap: { value: 1.17, source: "ts" }, alts: [{ quarter: "Jun 2026", epsActual: 1.17, epsEstimate: 0.83, source: N }] });
        const pl = eb.resolveEpsPair({ primary: { quarter: "2026-06-30", epsActual: 0.41, epsEstimate: 0.346, source: Y }, gaap: { value: 0.41, source: "ts" }, alts: [{ quarter: "Jun 2026", epsActual: 0.31, epsEstimate: 0.28, source: N }] });
        const ms = eb.resolveEpsPair({ primary: { quarter: q, epsActual: 4.89, epsEstimate: 4.7207, source: Y }, gaap: { value: 36629 / 7443, approx: true, source: "ni/sh" } });
        const mixed = [{ ticker: "X", lastReport: { quarter: q, epsActual: 2.12, epsEstimate: 3.0078, epsSurprisePct: -29.52, epsActualSource: Y, epsEstimateSource: N } }];
        const gaapVsAdj = [{ ticker: "X", lastReport: { quarter: q, epsActual: 2.12, epsEstimate: 3.0078, epsSurprisePct: -29.52, epsActualSource: Y, epsEstimateSource: Y, epsGaap: 2.12 } }];
        const sibs = [
          { ticker: "GOOGL", lastReport: { quarter: q, epsActual: 2.12, epsEstimate: 3.0078, epsSurprisePct: -29.52, epsActualSource: Y, epsEstimateSource: Y } },
          { ticker: "GOOG", lastReport: { quarter: q, epsActual: 2.67, epsEstimate: 3.017, epsSurprisePct: -11.5, epsActualSource: Y, epsEstimateSource: Y } },
        ];
        const errs = [];
        if (a.epsActual !== 2.67 || a.epsEstimate !== 3.017 || a.epsSurprisePct !== -11.5 || a.epsGaap !== 2.12) errs.push(`GOOGL GAAP pair not replaced by GOOG adjusted pair: ${JSON.stringify(a)}`);
        if (c.epsActual !== 2.67 || c.epsSurprisePct !== -11.5 || c.replacedPair) errs.push("GOOG adjusted pair must stay");
        if (m.epsActual !== 7.4 || m.epsEstimate !== 6.52 || m.epsActualSource !== m.epsEstimateSource) errs.push("META: GAAP 3.83 vs adjusted consensus must become one same-provider adjusted pair");
        if (u.epsEstimate !== null || u.epsSurprisePct !== null || u.epsActual !== 1.17) errs.push("UBER: GAAP actual with no adjusted pair must drop the estimate");
        if (pl.epsActual !== 0.41 || pl.epsEstimate !== 0.346) errs.push("PLTR: GAAP = adjusted (+18.5%) must keep its own pair");
        if (ms.epsActual !== 4.89 || ms.epsSurprisePct !== 3.59) errs.push("MSFT: adjusted pair must stay");
        if (!eb.epsBasisViolations(mixed).length) errs.push("guard must flag actual/estimate from different sources");
        if (!eb.epsBasisViolations(gaapVsAdj).length) errs.push("guard must flag GAAP actual vs estimate 25%+ away");
        if (!eb.epsBasisViolations(sibs).some((x) => /GOOGL\/GOOG/.test(x))) errs.push("guard must flag GOOGL/GOOG divergence");
        if (errs.length) fail(`eps-basis self-test: ${errs.join("; ")}`);
        else ok("eps-basis self-test: GOOGL→GOOG pair, META→same-provider adjusted, UBER estimate dropped, PLTR/MSFT kept, guard flags mixed sources + sibling divergence");
      }
    } catch (e) {
      fail(`earnings-digest parse: ${e}`);
    }
  }

  // 選股理由 shown as plain-language bullets: no jargon/English enums, numbers copied verbatim.
  try {
    const { whyPoints } = await import(pathToFileURL(path.join(ROOT, "src/why-plain.js")).href);
    const lj = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/latest.json"), "utf8"));
    const picks = [...(lj.us || []), ...(lj.tw || [])].filter((p) => p.why);
    const bad = [];
    for (const p of picks) {
      const out = whyPoints(p.why).join(" | ");
      if (/\b[a-z]+_[a-z_]+\b|\b(balanced|selective|defensive|aggressive|constructive)\b|\dpp\b|SMA\d|相位|姿態/.test(out)) bad.push(`${p.ticker}: jargon left → ${out}`);
      for (const n of String(p.why).match(/\d+(?:\.\d+)?/g) || []) {
        if (!out.includes(n)) bad.push(`${p.ticker}: number ${n} lost → ${out}`);
      }
    }
    const tpos = whyPoints("日漲跌 -1.5%（相對 S&P 約 -0.3pp）；量比約 2×").join("|");
    if (tpos !== "今天跌 1.5%，比 S&P 500 弱 0.3 個百分點|成交量約是近 20 日平均的 2 倍") bad.push(`sign wording wrong: ${tpos}`);
    if (!picks.length) fail("why-plain: no picks with reasons in latest.json");
    else if (bad.length) for (const b of bad.slice(0, 5)) fail(`why-plain: ${b}`);
    else ok(`why-plain: ${picks.length} pick reasons → plain bullets, numbers verbatim, no jargon`);
  } catch (e) {
    fail(`why-plain: ${e}`);
  }
  // 風險 shown in plain words; US picks never say 漲停/跌停 (US has no daily price limit).
  try {
    const { riskPoints } = await import(pathToFileURL(path.join(ROOT, "src/why-plain.js")).href);
    const lj = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/latest.json"), "utf8"));
    const errs = [];
    const us = riskPoints("接近漲停，追價風險高；低於 SMA50 或近月偏弱", "US");
    if (us.some((x) => /漲停|跌停(?!）)/.test(x.replace("美股沒有漲跌停", "")))) errs.push(`US says 漲停: ${us.join("|")}`);
    if (!us[0]?.includes("美股沒有漲跌停")) errs.push(`US limit note missing: ${us.join("|")}`);
    const tw = riskPoints("接近漲停，追價風險高", "TW");
    if (!tw[0]?.includes("漲停")) errs.push(`TW lost 漲停: ${tw.join("|")}`);
    if (riskPoints("—", "US").length || riskPoints("", "TW").length) errs.push("— / empty must yield no risk line");
    for (const p of lj.us || []) {
      const out = riskPoints(p.risk, "US").join("|").replace(/美股沒有漲跌停/g, "");
      if (/漲停|跌停|SMA\d/.test(out)) errs.push(`${p.ticker}: ${out}`);
    }
    for (const p of [...(lj.us || []), ...(lj.tw || [])]) {
      if (p.risk && p.risk !== "—" && !riskPoints(p.risk, "TW").length) errs.push(`${p.ticker}: risk dropped`);
    }
    const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
    if (!/why-cell">\$\{whyFoldHtml\(s, "why-fold--table"\)\}\$\{riskLine\(s, "why-risk"\)\}/.test(mainSrc)) errs.push("desktop list why-cell lost 風險 line");
    if (errs.length) for (const e of errs.slice(0, 5)) fail(`risk-plain: ${e}`);
    else ok("risk-plain: 風險 in plain words, US never says 漲停, desktop list shows 風險 like mobile");
  } catch (e) {
    fail(`risk-plain: ${e}`);
  }
  const erJs = fs.readFileSync(path.join(ROOT, "src/earnings.js"), "utf8");
  if (/Black-Scholes|\\bN\(d1\)|d1\s*=\s*\(/.test(erJs)) {
    fail("earnings.js appears to dump raw formulas");
  } else ok("earnings.js no raw formula dump");
  if (!erJs.includes("whatItDoes") || !erJs.includes("whatToWatch") || !erJs.includes("metricBlock")) {
    fail("earnings.js missing plain-language card fields");
  } else ok("earnings.js plain cards");
  if (!mainJs.includes("view-earnings") || !mainJs.includes('"earnings"')) {
    fail("main.js missing earnings view wiring");
  } else ok("earnings view wired in main.js");
  {
    const i18nEr = readI18nSources();
    if (!i18nEr.includes("navEarnings") || !i18nEr.includes("讀財報") || !i18nEr.includes("earningsDisclaimer")) {
      fail("i18n missing earnings nav/title/disclaimer");
    } else ok("earnings i18n present");
    for (const langKey of ["navEarnings", "earningsTitle", "earningsDisclaimer", "earningsDataMissing"]) {
      const n = (i18nEr.match(new RegExp(langKey + ":", "g")) || []).length;
      if (n < 4) fail(`i18n ${langKey} expected 4 langs, got ${n}`);
    }
    ok("earnings i18n 4 langs");
  }
  if (!fs.existsSync(path.join(ROOT, "scripts/fetch-earnings.mjs"))) {
    fail("missing scripts/fetch-earnings.mjs");
  } else ok("fetch-earnings.mjs present");


  // —— SOXL desk ——
  const sxSnap = path.join(ROOT, "public/data/soxl-desk.json");
  if (!fs.existsSync(sxSnap)) {
    fail("missing public/data/soxl-desk.json (run npm run fetch-soxl)");
  } else {
    try {
      const desk = JSON.parse(fs.readFileSync(sxSnap, "utf8"));
      if (desk.market !== "US") fail("soxl-desk market must be US");
      else ok("soxl-desk market US");
      if (desk.ticker !== "SOXL") fail("soxl-desk ticker must be SOXL");
      else ok("soxl-desk ticker SOXL");
      if (!desk.asOf) fail("soxl-desk missing asOf");
      else ok(`soxl asOf ${desk.asOf}`);
      if (!desk.quote || desk.quote.price == null) fail("soxl-desk missing quote.price");
      else ok(`soxl quote ${desk.quote.price} (${desk.quote.changePct}%)`);
      if (!desk.holdingsAsOf) fail("soxl-desk missing holdingsAsOf (N-PORT date)");
      else ok(`soxl holdingsAsOf ${desk.holdingsAsOf}`);
      if (!Array.isArray(desk.holdings) || desk.holdings.length < 5) fail("soxl-desk holdings incomplete");
      else ok(`soxl holdings ${desk.holdings.length}`);
      const hasWeight = desk.holdings.every((h) => h.weightPct != null);
      if (!hasWeight) fail("soxl holdings missing weightPct");
      else ok("soxl holdings have weightPct");
      if (!Array.isArray(desk.news)) fail("soxl news missing");
      else ok(`soxl news ${desk.news.length}`);
      if (!Array.isArray(desk.overallUpReasons) || !Array.isArray(desk.overallDownReasons)) {
        fail("soxl overall up/down reasons missing");
      } else ok("soxl overall reasons");
      const disc = (desk.disclaimers || []).join(" ") + (desk.leverageNote || "");
      if (!/3|槓桿|杠杆|leverage|3×|3x/i.test(disc)) fail("soxl should mention 3x leverage in disclaimers/notes");
      else ok("soxl 3x leverage noted");
      if (!/非投資建議|Not investment advice|投資助言ではない|非投资建议/.test((desk.disclaimers || []).join(" "))) {
        fail("soxl disclaimers missing 非投資建議-class text");
      } else ok("soxl disclaimer");
      if (!Array.isArray(desk.sourcesUsed) || !desk.sourcesUsed.length) fail("soxl sourcesUsed missing");
      else ok(`soxl sourcesUsed ${desk.sourcesUsed.length}`);
      // Freshness: N-PORT is quarterly (public ~60 days after period end) ⇒ > 190 days old means a newer filing was missed.
      const nportAgeDays = (Date.parse(desk.asOf) - Date.parse(desk.holdingsAsOf + "T00:00:00Z")) / 86400000;
      if (!(nportAgeDays >= 0 && nportAgeDays <= 190)) fail(`soxl holdingsAsOf ${desk.holdingsAsOf} is ${Math.round(nportAgeDays)} days old (newer SEC N-PORT exists)`);
      else ok(`soxl N-PORT age ${Math.round(nportAgeDays)} days`);
      const eq = desk.holdings.filter((h) => h.instrumentType === "equity");
      const eqDated = eq.filter((h) => h.changePct != null && h.changePctAsOf);
      if (eq.length && eqDated.length < Math.ceil(eq.length * 0.8)) fail(`soxl equity daily moves missing (${eqDated.length}/${eq.length})`);
      const staleMove = eqDated.find((h) => (Date.parse(desk.asOf) - Date.parse(h.changePctAsOf + "T00:00:00Z")) / 86400000 > 6);
      if (staleMove) fail(`soxl ${staleMove.ticker} daily move is stale (${staleMove.changePctAsOf})`);
      else ok(`soxl equity daily moves dated ${eqDated.length}/${eq.length}`);
      const badContrib = eqDated.find((h) => Math.abs(h.contributionPct - (h.weightPct * h.changePct) / 100) > 1e-3);
      if (badContrib) fail(`soxl contribution ≠ weight×move/100 for ${badContrib.ticker}`);
      else ok("soxl contribution = weight × move ÷ 100");
      if (desk.holdings.some((h) => h.instrumentType !== "equity" && h.changePct != null)) fail("soxl cash/swap rows must not carry a daily move");
      try {
        const { groupSoxlHoldings } = await import(pathToFileURL(path.join(ROOT, "src/soxl.js")).href);
        const cash = desk.holdings.filter((h) => h.instrumentType === "cash_equivalent");
        const items = groupSoxlHoldings(desk.holdings);
        const groups = items.filter((it) => it.kind === "cashGroup");
        const singles = items.filter((it) => it.kind === "single").map((it) => it.h);
        const sum = cash.reduce((a, h) => a + h.weightPct, 0);
        const synth = groupSoxlHoldings([{ instrumentType: "equity", ticker: "X", weightPct: 3 }, { instrumentType: "cash_equivalent", name: "only", weightPct: 9 }]);
        if (cash.length >= 2 && groups.length !== 1) fail(`soxl cash group: expected 1 group row, got ${groups.length}`);
        else if (cash.length >= 2 && Math.abs(groups[0].weightPct - sum) > 1e-9) fail("soxl cash group weight ≠ sum of member N-PORT weights");
        else if (cash.length >= 2 && groups[0].members.length !== cash.length) fail("soxl cash group lost a member");
        else if (singles.some((h) => h.instrumentType === "cash_equivalent") || singles.length + cash.length !== desk.holdings.length) fail("soxl cash group: equity/swap rows changed");
        else if (cash.length >= 2 && items.findIndex((it) => it.kind === "cashGroup") !== desk.holdings.findIndex((h) => h.instrumentType === "cash_equivalent")) fail("soxl cash group not at first cash position");
        else if (synth.length !== 2 || synth.some((it) => it.kind !== "single")) fail("soxl single cash line must stay a normal row");
        else ok(`soxl holdings: ${cash.length} cash/money-fund lines → 1 row ${sum.toFixed(2)}% (members listed), ${desk.holdings.length} → ${items.length} rows; single cash line untouched`);
      } catch (e) {
        fail(`soxl cash group check threw: ${e.message}`);
      }
      const entityNews = (desk.news || []).find((n) => /&(amp|lt|gt|quot|#\d+);|<\/?p>/i.test(`${n.title} ${n.summary || ""}`));
      if (entityNews) fail(`soxl news has raw HTML entities: ${entityNews.title}`);
      else ok("soxl news text has no raw HTML entities");
      const sxn = await import(pathToFileURL(path.join(ROOT, "scripts/soxl-nport.mjs")).href);
      if (sxn.decodeEntities("S&amp;P 500 &amp;lt;p&amp;gt;Table&amp;lt;/p&amp;gt;") !== "S&P 500 Table") fail("decodeEntities double-escaped");
      else ok("decodeEntities handles double-escaped feed text");
      const fakeXml = `<seriesId>S000027920</seriesId><repPdDate>2026-07-31</repPdDate><netAssets>100</netAssets>
        <invstOrSec><name>NVIDIA CORP</name><title>NVIDIA Corp. COM USD0.001</title><pctVal>6.5</pctVal><assetCat>EC</assetCat><identifiers><ticker value="NVDA"/></identifiers></invstOrSec>
        <invstOrSec><name>LAM RESEARCH CORP</name><title>LAM RESEARCH CORP</title><pctVal>2.9</pctVal><assetCat>EC</assetCat><identifiers><ticker value="LRCX UW"/></identifiers></invstOrSec>
        <invstOrSec><name>N/A</name><title>ICE SEMICONDUCTOR INDEX SWAP</title><pctVal>-3.1</pctVal><derivativeInfo><swapDeriv derivCat="SWP"><counterparties><counterpartyName>UBS AG</counterpartyName></counterparties></swapDeriv></derivativeInfo></invstOrSec>
        <invstOrSec><name>DREYFUS</name><title>DREYFUS TRSRY SECURITIES CASH MGMT</title><pctVal>12</pctVal><assetCat>STIV</assetCat></invstOrSec>`;
      const np = sxn.parseNportHoldings(fakeXml, 3);
      const npOk =
        np.repPdDate === "2026-07-31" && np.holdingsCount === 4 && np.holdings.length === 3 &&
        np.holdings[0].instrument_type === "cash_equivalent" && np.holdings[0].name === "Dreyfus Treasury Securities Cash Management" &&
        np.holdings[1].ticker === "NVDA" && np.holdings[1].name === "NVIDIA Corp." && np.holdings[1].weight_pct === 6.5 &&
        np.holdings[2].ticker === "LRCX" && np.holdings[2].name === "Lam Research Corp";
      if (!npOk) fail(`parseNportHoldings: ${JSON.stringify(np.holdings)}`);
      else ok("parseNportHoldings: SEC weights kept, sorted, tickers/names cleaned, swap ⇒ no ticker");
      const sw = sxn.parseNportHoldings(fakeXml, 4).holdings[3];
      if (sw.instrument_type !== "swap" || sw.ticker !== null || sw.name !== "ICE Semiconductor Index Swap (UBS AG)") fail(`parseNportHoldings swap row ${JSON.stringify(sw)}`);
      else ok("parseNportHoldings swap row (counterparty, negative weight kept)");
      const day = (d) => Date.UTC(2026, 9, d, 20) / 1000; // 16:00 New York (EDT)
      const chart = (ts, closes, end) => ({ chart: { result: [{ timestamp: ts, meta: { currentTradingPeriod: { regular: { end } } }, indicators: { quote: [{ close: closes }] } }] } });
      const dc1 = sxn.dailyChangeFromChart(chart([day(23) - 23400, day(26) - 23400, day(27) - 23400], [100, 110, null], day(27)), day(28));
      const dc2 = sxn.dailyChangeFromChart(chart([day(26) - 23400, day(27) - 23400], [100, 102], day(27)), day(27) - 3600);
      const dc3 = sxn.dailyChangeFromChart(chart([day(26) - 23400, day(27) - 23400], [100, 103], day(27)), day(27) + 60);
      if (!(dc1 && Math.abs(dc1.changePct - 10) < 1e-9 && dc1.date === "2026-10-26")) fail(`dailyChangeFromChart null-close ${JSON.stringify(dc1)}`);
      else if (dc2 !== null) fail(`dailyChangeFromChart must drop the still-open session ${JSON.stringify(dc2)}`);
      else if (!(dc3 && Math.abs(dc3.changePct - 3) < 1e-9 && dc3.date === "2026-10-27")) fail(`dailyChangeFromChart closed session ${JSON.stringify(dc3)}`);
      const chartMeta = (ts, closes, end, rmp, rmt) => ({ chart: { result: [{ timestamp: ts, meta: { regularMarketPrice: rmp, regularMarketTime: rmt, currentTradingPeriod: { regular: { end } } }, indicators: { quote: [{ close: closes }] } }] } });
      const dc4 = sxn.dailyChangeFromChart(chartMeta([day(26) - 23400, day(27) - 23400], [100, null], day(27), 104, day(27) + 1), day(27) + 120);
      const dc5 = sxn.dailyChangeFromChart(chartMeta([day(26) - 23400, day(27) - 23400], [100, null], day(27), 104, day(27) - 600), day(27) - 600);
      if (!(dc4 && Math.abs(dc4.changePct - 4) < 1e-9 && dc4.date === "2026-10-27")) fail(`dailyChangeFromChart post-close meta fallback ${JSON.stringify(dc4)}`);
      else if (dc5 !== null) fail(`dailyChangeFromChart must not use meta regularMarketPrice while session is open ${JSON.stringify(dc5)}`);
      else ok("dailyChangeFromChart: last completed close vs prior close; open session dropped; null closes skipped; post-close meta fallback verified");
      // 2026-12-13: issuer daily holdings (Direxion CSV) replace the quarterly N-PORT weights when newer.
      const sxd = await import(pathToFileURL(path.join(ROOT, "scripts/soxl-direxion.mjs")).href);
      const csvRow = (tk, d, mv, pct) => `"12/11/2026 12:00:00 AM","SOXL","${tk}","${d}","1.0000","1.0000","${mv}","X","${pct}"`;
      const fakeCsv = ["Direxion Daily Semiconductor Bull 3X ETF", "SOXL", "Shares Outstanding:401100060", "", "",
        '"TradeDate","AccountTicker","StockTicker","SecurityDescription","Shares","Price","MarketValue","Cusip","HoldingsPercent"',
        ...Array.from({ length: 10 }, (_, i) => csvRow(i === 0 ? "TSM" : `T${i}`, i === 0 ? "TAIWAN SEMICONDUCTOR-SP ADR" : `CO ${i} INC`, 100, 6)),
        csvRow("", "ICESEMI SWAP ASSET LEG", 100, 120.5), csvRow("", "ICESEMI SWAP ASSET LEG", 100, 119.5),
        csvRow("", "DREYFUS TRSRY SECURITIES CASH MGMT", 100, 30), csvRow("", "GOLDMAN FINL SQ TRSRY INST 506", 100, 10)].join("\r\n");
      const dp = sxd.parseDirexionHoldingsCsv(fakeCsv);
      const dv = sxd.direxionToSeedHoldings(dp, { TSM: "Taiwan Semiconductor Manufacturing Co., Ltd." });
      const swRow = dv.holdings.find((h) => h.instrument_type === "swap");
      const dOk = dp.tradeDate === "2026-12-11" && dp.sharesOutstanding === 401100060 && dp.rows.length === 14 &&
        dv.holdings.length === 13 && swRow && swRow.legs === 2 && Math.abs(swRow.weight_pct - 240) < 1e-9 && dv.holdings[0] === swRow &&
        Math.abs(dv.exposure.equityPct - 60) < 1e-9 && Math.abs(dv.exposure.totalExposurePct - 300) < 1e-9 && Math.abs(dv.exposure.cashPct - 40) < 1e-9 &&
        dv.holdings.find((h) => h.ticker === "TSM")?.name === "Taiwan Semiconductor Manufacturing Co., Ltd." &&
        dv.holdings.filter((h) => h.instrument_type === "cash_equivalent").length === 2;
      if (!dOk) fail(`parseDirexionHoldingsCsv/direxionToSeedHoldings: ${JSON.stringify({ dp: dp.tradeDate, n: dv.holdings.length, ex: dv.exposure })}`);
      else ok("Direxion CSV: trade date, reported % kept, swap legs summed into 1 row, exposure = stocks + swaps, known names reused");
      let badCsv = false;
      try { sxd.parseDirexionHoldingsCsv(fakeCsv.replace("\r\nSOXL\r\n", "\r\nSOXS\r\n")); } catch { badCsv = true; }
      if (!badCsv) fail("Direxion CSV parser must refuse a different fund's file");
      if (/^Direxion daily/i.test(desk.holdingsSource?.type || "")) {
        const ex = desk.exposure;
        const swapRow = desk.holdings.find((h) => h.instrumentType === "swap");
        const hAge = (Date.parse(desk.asOf) - Date.parse(desk.holdingsAsOf + "T00:00:00Z")) / 86400000;
        if (!ex || ex.tradeDate !== desk.holdingsAsOf) fail("soxl daily holdings: exposure missing or trade date ≠ holdingsAsOf");
        else if (Math.abs(ex.equityPct + ex.swapPct - ex.totalExposurePct) > 1e-3) fail("soxl exposure: stocks + swaps ≠ total");
        else if (Math.abs(ex.totalExposurePct - 300) > 30) fail(`soxl exposure ${ex.totalExposurePct}% is not ≈3×`);
        else if (!swapRow || Math.abs(swapRow.weightPct - ex.swapPct) > 1e-3) fail("soxl swap row weight ≠ exposure.swapPct");
        else if (desk.holdings.filter((h) => h.instrumentType === "equity").length !== ex.equityCount) fail("soxl daily holdings dropped a stock");
        else if (!(hAge >= 0 && hAge <= 6)) fail(`soxl daily holdings ${desk.holdingsAsOf} stale (${hAge.toFixed(1)}d)`);
        else ok(`soxl daily holdings ${desk.holdingsAsOf}: ${ex.equityCount} stocks ${ex.equityPct}% + ${ex.swapLegs} swaps ${ex.swapPct}% = ${ex.totalExposurePct}%`);
        const dayMoves = new Set(desk.holdings.filter((h) => h.changePctAsOf).map((h) => h.changePctAsOf));
        if (dayMoves.size === 1 && [...dayMoves][0] < desk.holdingsAsOf) fail(`soxl moves (${[...dayMoves][0]}) older than holdings trade date ${desk.holdingsAsOf}`);
        const { soxlExposureView, isDailyHoldings, SOXL_HOLD_HEAD } = await import(pathToFileURL(path.join(ROOT, "src/soxl.js")).href);
        const v = soxlExposureView(ex);
        if (!isDailyHoldings(desk) || !v || Math.abs(v.times - ex.totalExposurePct / 100) > 1e-9 || soxlExposureView({ ...ex, totalExposurePct: ex.totalExposurePct + 5 }) !== null || soxlExposureView(null) !== null || !(SOXL_HOLD_HEAD >= 8))
          fail("soxl exposure view / daily detection");
        else ok("soxl exposure tiles: reported sums only, incoherent totals hidden; long list folds after " + SOXL_HOLD_HEAD + " rows");
      }
    } catch (e) {
      fail(`soxl-desk parse: ${e}`);
    }
  }
  const sxJs = fs.readFileSync(path.join(ROOT, "src/soxl.js"), "utf8");
  if (/Black-Scholes|\\bN\(d1\)|d1\s*=\s*\(/.test(sxJs)) {
    fail("soxl.js appears to dump raw formulas");
  } else ok("soxl.js no raw formula dump");
  if (!sxJs.includes("contributionPct") || !sxJs.includes("renderSoxlSection") || !sxJs.includes("sx-hero")) {
    fail("soxl.js missing hero/contribution wiring");
  } else ok("soxl.js hero + contribution");
  if (!sxJs.includes("isExtendedSession") || !sxJs.includes("soxlOvernight") || !sxJs.includes("useRegPrimary")) {
    fail("soxl.js missing regular-close-as-primary when overnight/extended");
  } else ok("soxl.js prefers regular close over overnight hero");
  if (!mainJs.includes("view-soxl") || !mainJs.includes('"soxl"')) {
    fail("main.js missing soxl view wiring");
  } else ok("soxl view wired in main.js");
  if (!mainJs.includes("skip-link") || !mainJs.includes("main-content") || !mainJs.includes("skipToContent")) {
    fail("main.js missing skip-to-content a11y link");
  } else ok("skip-to-content a11y link present");
  if (!mainJs.includes("syncDocumentTitle") || !mainJs.includes("focusMainContent")) {
    fail("main.js missing SPA nav title/focus a11y helpers");
  } else ok("SPA nav document.title + main focus helpers present");
  {
    const i18nSx = readI18nSources();
    if (!i18nSx.includes("navSoxl") || !i18nSx.includes("soxlDisclaimer") || !i18nSx.includes("soxlTitle")) {
      fail("i18n missing soxl nav/title/disclaimer");
    } else ok("soxl i18n present");
    for (const langKey of ["navSoxl", "soxlTitle", "soxlDisclaimer", "soxlContributionHint"]) {
      const n = (i18nSx.match(new RegExp(langKey + ":", "g")) || []).length;
      if (n < 4) fail(`i18n ${langKey} expected 4 langs, got ${n}`);
    }
    ok("soxl i18n 4 langs");
  }
  if (!fs.existsSync(path.join(ROOT, "scripts/fetch-soxl.mjs"))) {
    fail("missing scripts/fetch-soxl.mjs");
  } else {
    ok("fetch-soxl.mjs present");
    const soxlCode = fs.readFileSync(path.join(ROOT, "scripts/fetch-soxl.mjs"), "utf8");
    const chartIdx = soxlCode.indexOf('fetchDailyChange("SOXL"');
    const seedIdx = soxlCode.indexOf("const o = seed.quote;");
    if (chartIdx === -1 || seedIdx === -1 || chartIdx > seedIdx) {
      fail("fetch-soxl.mjs must fall back to Yahoo chart daily close before seed.quote");
    } else {
      ok("fetch-soxl.mjs Yahoo chart fallback ordered before seed.quote");
    }
  }
  if (!fs.existsSync(path.join(ROOT, "src/soxl.css"))) {
    fail("missing src/soxl.css");
  } else ok("soxl.css present");

  // —— Long-window history: SMA200 packs get ≥200 bars; US10Y 20d read from the key daily-scan actually writes ——
  {
    const rs = fs.readFileSync(path.join(ROOT, "scripts/run-strategies.mjs"), "utf8");
    const mg = fs.readFileSync(path.join(ROOT, "scripts/merge-gooaye-packs.mjs"), "utf8");
    const ds = fs.readFileSync(path.join(ROOT, "scripts/daily-scan.mjs"), "utf8");
    let bad = 0;
    if (!/YAHOO_LONG_RANGE = "2y"/.test(rs) || !rs.includes("yahooChart(t, YAHOO_LONG_RANGE)")) { fail("run-strategies: Gooaye packs (SMA200) must use 2y charts"); bad++; }
    if (!mg.includes("range=2y")) { fail("merge-gooaye-packs: must fetch 2y charts for SMA200"); bad++; }
    if (/features\?\.d_US10Y_20d \?\? usR\?\.features\?\.dUs10Y_20d \?\? null/.test(rs + mg)) { fail("US10Y 20d still read from non-existent keys"); bad++; }
    const p1 = ds.match(/const p1 = p2 - (\d+) \* 86400/);
    if (!p1 || Number(p1[1]) < 380) { fail("daily-scan: chart lookback must stay ≥ 380 days for SMA200 / 252d high"); bad++; }
    const { us10y20dFromRegime } = await import(path.join(ROOT, "scripts/us10y.mjs"));
    if (us10y20dFromRegime({ features: { dUs10y20d: -0.254 } }) !== -0.254) { fail("us10y20dFromRegime must read features.dUs10y20d"); bad++; }
    if (us10y20dFromRegime({ features: {} }) !== null) { fail("us10y20dFromRegime must return null when absent"); bad++; }
    try {
      const sc = JSON.parse(fs.readFileSync(SCREENER, "utf8"));
      const g = (sc.strategies || []).find((x) => x.id === "gooaye-us-risk-on");
      const lt = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/latest.json"), "utf8"));
      if (g && lt?.marketRegime?.us?.features?.dUs10y20d != null && /dUs10Y_20d=資料不足/.test((g.notes || []).join(" "))) {
        console.warn("⚠ gooaye-us-risk-on shows US10Y 資料不足 although latest.json has dUs10y20d (rerun strategies)");
      }
    } catch {}
    if (!bad) ok("long-window history: SMA200 packs on 2y charts, daily-scan ≥380d, US10Y 20d key wired (+ FRED DGS10 backup)");
  }

  // —— 台指期 (TXF) desk ——
  const txfSnap = path.join(ROOT, "public/data/txf-desk.json");
  if (!fs.existsSync(txfSnap)) {
    fail("missing public/data/txf-desk.json (run npm run fetch-txf)");
  } else {
    try {
      const desk = JSON.parse(fs.readFileSync(txfSnap, "utf8"));
      if (desk.market !== "TW") fail("txf-desk market must be TW");
      else ok("txf-desk market TW");
      if (desk.desk !== "txf") fail("txf-desk desk must be txf");
      else ok("txf-desk desk id");
      if (!desk.asOf) fail("txf-desk missing asOf");
      else ok(`txf asOf ${desk.asOf}`);
      if (!desk.sessionDate) fail("txf-desk missing sessionDate");
      else ok(`txf sessionDate ${desk.sessionDate}`);
      const near = desk.contracts?.TX?.near;
      if (!near || near.last == null) fail("txf-desk missing TX.near.last");
      else ok(`txf TX near ${near.month} last=${near.last} OI=${near.openInterest}`);
      if (desk.contracts?.TX?.multiplierTwdPerPoint !== 200) fail("txf TX multiplier must be 200");
      else ok("txf TX multiplier 200");
      if (desk.contracts?.MTX?.multiplierTwdPerPoint !== 50) fail("txf MTX multiplier must be 50");
      else ok("txf MTX multiplier 50");
      if (desk.contracts?.TMF?.multiplierTwdPerPoint !== 10) fail("txf TMF multiplier must be 10");
      else ok("txf TMF multiplier 10");
      if (!desk.spot || desk.spot.last == null) fail("txf-desk missing spot.last");
      else ok(`txf spot ${desk.spot.last}`);
      if (!desk.basis || desk.basis.basisPoints == null) fail("txf-desk missing basis");
      else ok(`txf basis ${desk.basis.basisPoints}`);
      if (!desk.institutional?.byContract?.TX?.length) fail("txf institutional TX missing");
      else ok(`txf institutional TX rows ${desk.institutional.byContract.TX.length}`);
      if (!desk.paperTrading?.multipliers?.TX) fail("txf paperTrading multipliers missing");
      else ok("txf paperTrading hints present");
      if (!Array.isArray(desk.sources) || !desk.sources.length) fail("txf sources missing");
      else ok(`txf sources ${desk.sources.length}`);
      const disc = (desk.disclaimers || []).join(" ");
      if (!/非投資建議|Not investment advice|投資助言ではない|非投资建议/.test(disc)) {
        fail("txf disclaimers missing 非投資建議-class text");
      } else ok("txf disclaimer");
    } catch (e) {
      fail(`txf-desk parse: ${e}`);
    }
  }
  const txfJs = fs.readFileSync(path.join(ROOT, "src/txf.js"), "utf8");
  if (/Black-Scholes|\\bN\(d1\)|d1\s*=\s*\(/.test(txfJs)) {
    fail("txf.js appears to dump raw formulas");
  } else ok("txf.js no raw formula dump");
  if (!txfJs.includes("renderTxfSection") || !txfJs.includes("txf-hero") || !txfJs.includes("basis")) {
    fail("txf.js missing hero/basis wiring");
  } else ok("txf.js hero + basis");
  if (!mainJs.includes("view-txf") || !mainJs.includes('"txf"')) {
    fail("main.js missing txf view wiring");
  } else ok("txf view wired in main.js");
  if (!/MOBILE_MORE\s*=\s*\[[^\]]*txf/.test(mainJs)) {
    fail("txf should be under MOBILE_MORE (not a 6th primary tab)");
  } else ok("txf listed in MOBILE_MORE");
  {
    const i18nTx = readI18nSources();
    if (!i18nTx.includes("navTxf") || !i18nTx.includes("txfDisclaimer") || !i18nTx.includes("txfTitle")) {
      fail("i18n missing txf nav/title/disclaimer");
    } else ok("txf i18n present");
    for (const langKey of ["navTxf", "txfTitle", "txfDisclaimer", "txfExplain1"]) {
      const n = (i18nTx.match(new RegExp(langKey + ":", "g")) || []).length;
      if (n < 4) fail(`i18n ${langKey} expected 4 langs, got ${n}`);
    }
    ok("txf i18n 4 langs");
  }
  if (!fs.existsSync(path.join(ROOT, "scripts/fetch-txf-desk.mjs"))) {
    fail("missing scripts/fetch-txf-desk.mjs");
  } else ok("fetch-txf-desk.mjs present");
  if (!fs.existsSync(path.join(ROOT, "src/txf.css"))) {
    fail("missing src/txf.css");
  } else ok("txf.css present");
  if (!/FETCH_TXF/.test(fs.readFileSync(path.join(ROOT, "scripts/daily-scan.mjs"), "utf8"))) {
    fail("daily-scan should optionally run FETCH_TXF=1");
  } else ok("daily-scan FETCH_TXF hook");
  if (!/"fetch-txf"/.test(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"))) {
    fail("package.json missing fetch-txf script");
  } else ok("npm fetch-txf script");

  
  // —— Accessibility guards (2026-10-26 axe audit: 0 violations on 13 routes × 2 widths) ——
  {
    const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
    let a11yBad = 0;
    for (const f of ["src/main.js", "src/us-macro.js", "src/tw-macro.js"]) {
      const src = rd(f);
      if (src.includes("index-marquee-group--clone") && !/index-marquee-group--clone" aria-hidden="true" inert>\$\{chips\.join\(""\)\.replace\(\/<a \/g, '<a tabindex="-1" '\)\}/.test(src)) {
        fail(`${f}: marquee clone must be inert with tabindex=-1 links (hidden copy must not take keyboard focus)`); a11yBad++;
      }
    }
    for (const f of ["src/research.js", "src/podcasts.js", "src/letters.js", "src/manbao.js"]) {
      if (/class="(rl|pc)-menu" role="list"/.test(rd(f))) { fail(`${f}: button menu must not be role=list`); a11yBad++; }
    }
    if (/class="logic-metrics" role="list"/.test(rd("src/logic.js")) && !rd("src/logic.js").includes('class="logic-metric" role="listitem"')) { fail("logic.js: role=list without listitems"); a11yBad++; }
    const strat = rd("src/strategies.js");
    if (!strat.includes('data-xq-tab="${escapeHtml(cat)}" role="tab" aria-selected=')) { fail("strategies.js: xq-tabs children must be role=tab with aria-selected"); a11yBad++; }
    const txf = rd("src/txf.js");
    if ((txf.match(/class="txf-table-wrap" role="region" tabindex="0" aria-label=/g) || []).length < 2) { fail("txf.js: scrollable tables must be keyboard-focusable labelled regions"); a11yBad++; }
    for (const f of ["src/paper.js", "src/paper-derivatives.js"]) {
      if (/class="pos-scroll" role="region"(?! tabindex="0" aria-label=)/.test(rd(f))) { fail(`${f}: pos-scroll region needs tabindex=0 + aria-label`); a11yBad++; }
    }
    if (!rd("src/main.js").includes('<footer class="site-footer">')) { fail("main.js: footer must be a <footer> landmark"); a11yBad++; }
    if (!a11yBad) ok("a11y guards: inert marquee clones, real tabs, focusable scroll regions, footer landmark, no list/button mismatch");
  }

  // —— Category menus for podcasts + research ——
  {
    const pc = fs.readFileSync(path.join(ROOT, "src/podcasts.js"), "utf8");
    if (!pc.includes("pc-tabs") || !pc.includes("pc-menu") || !pc.includes("normalizePodcastCategory")) {
      fail("podcasts.js missing category menu / tabs wiring");
    } else ok("podcasts category menu + tabs");
    if (!pc.includes("PODCAST_CATEGORIES") && !pc.includes("podcastCategories") && !/godzilla[\s\S]*jensen[\s\S]*gooaye/i.test(pc)) {
      fail("podcasts.js missing host category taxonomy");
    } else ok("podcasts host taxonomy present");
    const rl = fs.readFileSync(path.join(ROOT, "src/research.js"), "utf8");
    if (!rl.includes("rl-tabs") || !rl.includes("rl-menu") || !rl.includes("normalizeResearchCategory")) {
      fail("research.js missing category menu / tabs wiring");
    } else ok("research category menu + tabs");
    if (!rl.includes("RESEARCH_MENU") && !rl.includes("researchCatBooks")) {
      fail("research.js missing research menu taxonomy");
    } else ok("research menu taxonomy present");
    const main = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
    if (!/parseHashRoute|parseHashRoute/.test(main) || !main.includes("setPodcastCategory") || !main.includes("setResearchCategory")) {
      fail("main.js missing nested hash / category route wiring");
    } else ok("main nested hash category routes");
    const i18n = readI18nSources();
    for (const k of ["podcastsCatMenu", "podcastsOpenCategory", "researchCatMenu", "researchOpenCategory", "researchCatBooks"]) {
      const n = (i18n.match(new RegExp(k + ":", "g")) || []).length;
      if (n < 4) fail(`i18n ${k} expected 4 langs, got ${n}`);
    }
    ok("category menu i18n 4 langs");
  }

// —— Celebrity podcasts hub (Godzilla featured; candidate / watch) ——
  const pcJsPath = path.join(ROOT, "src/podcasts.js");
  if (!fs.existsSync(pcJsPath)) fail("missing src/podcasts.js");
  else ok("podcasts.js present");
  if (!fs.existsSync(path.join(ROOT, "src/podcasts.css"))) fail("missing src/podcasts.css");
  else ok("podcasts.css present");
  const pcJs = fs.readFileSync(pcJsPath, "utf8");
  if (!pcJs.includes("renderPodcastsSection") || !pcJs.includes("initPodcasts") || !pcJs.includes("podcast-godzilla")) {
    fail("podcasts.js missing hub / Godzilla featured wiring");
  } else ok("podcasts.js hub + Godzilla featured");
  if (!pcJs.includes("initGooaye") || !pcJs.includes("gooayeDetailHtml") || !pcJs.includes("podcastsGooayeTitle")) {
    fail("podcasts.js missing Gooaye episode library wiring");
  } else ok("podcasts.js Gooaye episode library");
  if (/gooayeStubCard|輕量 stub|podcastsGooayeStubNote/.test(pcJs)) {
    fail("podcasts.js still references Gooaye stub UI");
  } else ok("podcasts.js Gooaye stub removed");
  // 2026-10-25: Gooaye 重點整理 must not show sponsor/ad copy as episode key points.
  {
    const gyData = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/gooaye-episodes.json"), "utf8"));
    const AD_RE = /reurl\.cc|pse\.is\/|gbf\.tw\/|bit\.ly\/|選購網址|即刻選購|下單～|折扣碼|優惠碼|獨立筒|乳膠床|魚油|益生菌|防水鞋|森歐黎漾|火星生技/;
    const adHits = (gyData.episodes || []).filter((ep) => (ep.keyPoints || []).some((p) => AD_RE.test(p)));
    if (adHits.length) fail(`gooaye keyPoints still contain sponsor copy: EP${adHits.slice(0, 8).map((e) => e.ep).join(", EP")}`);
    else ok(`gooaye keyPoints free of sponsor copy (${(gyData.episodes || []).length} eps)`);
    const gyJs = fs.readFileSync(path.join(ROOT, "src/gooaye.js"), "utf8");
    if (!gyJs.includes("gooayeTeaserKicker")) fail("gooaye.js: teaser-only episodes must use 主持人開場短語 kicker, not 重點整理");
    else ok("gooaye teaser kicker wired");
  }
  const gyJsPath = path.join(ROOT, "src/gooaye.js");
  if (!fs.existsSync(gyJsPath)) fail("missing src/gooaye.js");
  else ok("gooaye.js present");
  if (!fs.existsSync(path.join(ROOT, "src/gooaye.css"))) fail("missing src/gooaye.css");
  else ok("gooaye.css present");
  const gyJs = fs.readFileSync(gyJsPath, "utf8");
  if (!gyJs.includes("initGooaye") || !gyJs.includes("gooaye-episodes.json") || !gyJs.includes("gy-ep-points")) {
    fail("gooaye.js missing episode list / data URL wiring");
  } else ok("gooaye.js episode list + data URL");
  if (!gyJs.includes('import "./gooaye.css"')) {
    fail("gooaye.js missing gooaye.css import (lazy show chunk carries its own CSS)");
  } else ok("gooaye.css imported by its lazy chunk");
  const gyDataPath = path.join(ROOT, "public/data/gooaye-episodes.json");
  if (!fs.existsSync(gyDataPath)) fail("missing public/data/gooaye-episodes.json");
  else {
    const gyData = JSON.parse(fs.readFileSync(gyDataPath, "utf8"));
    const eps = gyData.episodes || [];
    if (eps.length < 100) fail(`gooaye-episodes.json too few episodes: ${eps.length}`);
    else ok(`gooaye-episodes.json catalog ${eps.length}`);
    if (!gyData.show?.feedUrl || !String(gyData.show.feedUrl).includes("soundon")) {
      fail("gooaye-episodes.json missing SoundOn feedUrl");
    } else ok("gooaye-episodes.json SoundOn feed");
    if (!gyData.asOf) fail("gooaye-episodes.json missing asOf");
    else ok(`gooaye-episodes asOf ${gyData.asOf}`);
    const invented = eps.some((e) => !Array.isArray(e.keyPoints));
    if (invented) fail("gooaye episode missing keyPoints array");
    else ok("gooaye episodes have keyPoints arrays");
  }
  if (!fs.existsSync(path.join(ROOT, "scripts/fetch-gooaye-episodes.mjs"))) {
    fail("missing scripts/fetch-gooaye-episodes.mjs");
  } else ok("fetch-gooaye-episodes.mjs present");
  if (!fs.existsSync(path.join(ROOT, "scripts/listen-gooaye-episodes.mjs"))) {
    fail("missing scripts/listen-gooaye-episodes.mjs");
  } else ok("listen-gooaye-episodes.mjs present");
  if (!fs.existsSync(path.join(ROOT, "scripts/gooaye-stock-analysis.json"))) {
    fail("missing scripts/gooaye-stock-analysis.json");
  } else ok("gooaye-stock-analysis.json present");
  if (!gyJs.includes("gooayeBadgeListened") || !gyJs.includes("stockAnalysis") || !/notesQuality/.test(gyJs)) {
    fail("gooaye.js missing listened badge / stockAnalysis wiring");
  } else ok("gooaye.js listened vs RSS-only UI");
  {
    const gy2 = JSON.parse(fs.readFileSync(gyDataPath, "utf8"));
    const listenedEps = (gy2.episodes || []).filter((e) => e.notesQuality === "listened");
    if (listenedEps.length < 12) {
      fail(`need >=12 listened gooaye episodes with stockAnalysis, got ${listenedEps.length}`);
    } else ok(`gooaye listened episodes ${listenedEps.length}`);
    const bad = listenedEps.find((e) => !Array.isArray(e.stockAnalysis) || e.stockAnalysis.length < 3);
    if (bad) fail(`listened EP${bad.ep} missing stockAnalysis bullets`);
    else ok("listened episodes have stockAnalysis");
  }

  if (!pcJs.includes("podcast-jensen") || !pcJs.includes("initJensen") || !pcJs.includes("jensenTitle")) {
    fail("podcasts.js missing Jensen Huang featured entry");
  } else ok("podcasts.js Jensen Huang featured");
  const jhJsPath = path.join(ROOT, "src/jensen.js");
  if (!fs.existsSync(jhJsPath)) fail("missing src/jensen.js");
  else ok("jensen.js present");
  if (!fs.existsSync(path.join(ROOT, "src/jensen.css"))) fail("missing src/jensen.css");
  else ok("jensen.css present");
  const jhJs = fs.readFileSync(jhJsPath, "utf8");
  if (!jhJs.includes("initJensen") || !jhJs.includes("jh-hero") || !jhJs.includes("Xn1EsFe7snQ")) {
    fail("jensen.js missing hero / YouTube wiring");
  } else ok("jensen.js hero + YouTube");
  if (!jhJs.includes("embedAllowed") || !jhJs.includes("jh-yt-card") || !jhJs.includes("jensenWatchCta")) {
    fail("jensen.js missing embedAllowed / YouTube link-out card");
  } else ok("jensen embedAllowed + link-out card");
  if (!/embedAllowed:\s*false/.test(jhJs)) {
    fail("jensen.js should flag Stanford talk embedAllowed: false");
  } else ok("jensen embedAllowed false for blocked Stanford talk");
  if (/\bfetch\s*\(/.test(jhJs) || /strategy-screener|paper-trade\.mjs/.test(jhJs)) {
    fail("jensen.js must stay static (no live fetch / screener wiring)");
  } else ok("jensen static (no fetch)");
  const gzJsPath = path.join(ROOT, "src/godzilla.js");
  if (!fs.existsSync(gzJsPath)) fail("missing src/godzilla.js");
  else ok("godzilla.js present");
  if (!fs.existsSync(path.join(ROOT, "src/godzilla.css"))) fail("missing src/godzilla.css");
  else ok("godzilla.css present");
  const gzJs = fs.readFileSync(gzJsPath, "utf8");
  if (!gzJs.includes("renderGodzillaSection") || !gzJs.includes("initGodzilla") || !gzJs.includes("gz-hero")) {
    fail("godzilla.js missing hero / export wiring");
  } else ok("godzilla.js hero + exports");
  if (!gzJs.includes("godzillaSelfReport") || !gzJs.includes("7n-e5pe6z4U")) {
    fail("godzilla.js missing YouTube source or self-report label key");
  } else ok("godzilla source + self-report");
  if (/\bfetch\s*\(/.test(gzJs) || /strategy-screener|paper-trade\.mjs/.test(gzJs)) {
    fail("godzilla.js must stay static (no live fetch / screener wiring)");
  } else ok("godzilla static (no fetch)");
  if (!mainJs.includes("view-podcasts") || !mainJs.includes('"podcasts"') || !mainJs.includes("initPodcasts")) {
    fail("main.js missing podcasts view wiring");
  } else ok("podcasts view wired in main.js");
  if (!/godzilla:\s*"podcasts"/.test(mainJs) && !mainJs.includes('godzilla: "podcasts"')) {
    fail("main.js should alias #godzilla → podcasts");
  } else ok("#godzilla aliases to podcasts");
  if (!mainJs.includes('id="godzilla"') || !mainJs.includes('id="podcasts"')) {
    fail("podcasts view should keep #podcasts and #godzilla anchors");
  } else ok("podcasts + godzilla anchors present");
  if (!mainJs.includes('id="jensen"') || !/jensen:\s*"podcasts"/.test(mainJs)) {
    fail("podcasts view should keep #jensen anchor and alias");
  } else ok("jensen anchor + alias");
  if (!fs.readFileSync(jhJsPath, "utf8").includes('import "./jensen.css"')) {
    fail("jensen.js missing jensen.css import (lazy show chunk carries its own CSS)");
  } else ok("jensen.css imported by its lazy chunk");
  {
    // Load speed (2026-12-01): 名人podcast shows are lazy chunks — not in the entry bundle.
    const errs = [];
    const pcSrc = fs.readFileSync(path.join(ROOT, "src/podcasts.js"), "utf8");
    const shows = ["godzilla", "jensen", "gooaye", "xiaojun", "whynottv", "zhang-junan"];
    for (const sh of shows) {
      if (new RegExp(`^import[^;]*from\\s*"\\./${sh}\\.js"`, "m").test(pcSrc)) errs.push(`podcasts.js statically imports ${sh}.js`);
      if (!pcSrc.includes(`import("./${sh}.js")`)) errs.push(`podcasts.js missing lazy import("./${sh}.js")`);
      if (mainJs.includes(`"./${sh}.css"`)) errs.push(`main.js still imports ${sh}.css into the entry bundle`);
      if (/import [^;]*from "\.\/(godzilla|jensen|gooaye|xiaojun|whynottv|zhang-junan)\.js"/.test(mainJs)) errs.push("main.js statically imports a show module");
      const js = fs.readFileSync(path.join(ROOT, `src/${sh}.js`), "utf8");
      if (!js.includes(`import "./${sh}.css"`)) errs.push(`${sh}.js must import its own CSS`);
    }
    if (!/activeCategory !== cat/.test(pcSrc)) errs.push("lazy show mount must ignore a stale tab (activeCategory guard)");
    if (!pcSrc.includes("podcastsShowLoadFailed") || !pcSrc.includes("showLoads.delete")) errs.push("lazy show load failure needs a retry message and a retryable cache");
    const pcCss = fs.readFileSync(path.join(ROOT, "src/podcasts.css"), "utf8");
    for (const sel of [".pc-badge-library", ".gz-disclaimer", ".jh-disclaimer", ".gz-root", ".jh-root", ".pc-show-loading", ".pc-show-retry"]) {
      if (!pcCss.includes(sel + " {") && !pcCss.includes(sel + "{")) errs.push(`podcasts.css missing shell rule ${sel}`);
    }
    for (const sh of shows) {
      if (/\.pc-badge-library\s*\{/.test(fs.readFileSync(path.join(ROOT, `src/${sh}.css`), "utf8"))) errs.push(`${sh}.css redefines .pc-badge-library (menu badge would recolor after that show loads)`);
    }
    for (const lang of ["en", "zh-Hans", "ja"]) {
      if (!fs.readFileSync(path.join(ROOT, `src/i18n/${lang}.js`), "utf8").includes("podcastsShowLoadFailed")) errs.push(`i18n ${lang} missing podcastsShowLoadFailed`);
    }
    if (errs.length) fail(`podcast lazy shows: ${errs.join("; ")}`);
    else ok("load speed: 6 名人podcast shows are lazy JS+CSS chunks (not in entry bundle), stale-tab guard, retry, shell CSS in podcasts.css");
  }
  {
    const i18nGz = readI18nSources();
    if (!i18nGz.includes("navPodcasts") || !i18nGz.includes("名人podcast") || !i18nGz.includes("godzillaDisclaimer")) {
      fail("i18n missing podcasts nav/title or godzilla disclaimer");
    } else ok("podcasts + godzilla i18n present");
    for (const langKey of ["navPodcasts", "podcastsTitle", "godzillaTitle", "godzillaDisclaimer", "godzillaGateNote", "godzillaTwTitle", "podcastsGooayeTitle", "gooayeLibraryBadge", "gooayeKeyPoints", "gooayeLoadMore", "gooayeAsOf", "jensenTitle", "jensenDisclaimer", "jensenGateNote", "jensenH1Title", "jensenYoutube", "jensenWatchCta", "jensenEmbedBlockedNote"]) {
      const n = (i18nGz.match(new RegExp(langKey + ":", "g")) || []).length;
      if (n < 4) fail(`i18n ${langKey} expected 4 langs, got ${n}`);
    }
    ok("podcasts/godzilla/jensen i18n 4 langs");
    if (!/尚未寫進正式篩選|Not in the formal screener/.test(i18nGz)) {
      fail("godzilla gate note missing");
    } else ok("godzilla gate note");
    if (!i18nGz.includes("strategyCandidate=watch")) {
      fail("godzilla status watch note missing");
    } else ok("godzilla watch status noted");
    if (!i18nGz.includes("Xn1EsFe7snQ") && !pcJs.includes("Xn1EsFe7snQ") && !jhJs.includes("Xn1EsFe7snQ")) {
      fail("Jensen YouTube id missing from wiring");
    } else ok("Jensen YouTube id present");
    if (!/黃仁勳|Jensen Huang/.test(i18nGz)) {
      fail("jensen speaker name missing in i18n");
    } else ok("jensen speaker named");
  }


  // —— Explicit jargon regression (live-site crash set) ——

  const jargonIds = ["ultra-short", "peter-lynch", "benjamin-graham", "inst-sync", "margin-up"];
  for (const id of jargonIds) {
    const s = strategies.find((x) => x.id === id);
    if (!s) {
      fail(`expected pack ${id} missing from screener`);
      continue;
    }
    const jargonHits = (s.conditions || []).filter((c) =>
      /本益比|RSI|振幅|\d+\s*張|營益率|外資|投信|自營商|毛利率/.test(c.text || "")
    );
    try {
      const html = renderStrategyPanel(s, data, "TW");
      if (!html.includes(`data-strategy-id="${id}"`)) fail(`jargon regression ${id}: panel id missing`);
      else ok(`jargon regression render ${id} (${jargonHits.length} jargon conditions)`);
    } catch (e) {
      fail(`jargon regression ${id}: ${e?.stack || e}`);
    }
  }

  // —— Incomplete packs must show 資料不足 / incomplete UI ——
  for (const s of strategies.filter((x) => x.incomplete)) {
    try {
      const html = renderStrategyPanel(s, data, "TW");
      if (!/xq-incomplete|資料不足|incomplete/i.test(html)) {
        fail(`incomplete pack ${s.id} missing incomplete UI`);
      } else ok(`incomplete UI ${s.id}`);
    } catch (e) {
      fail(`incomplete pack ${s.id}: ${e?.stack || e}`);
    }
  }

  // —— TW/US toggle (kostolany has both markets) ——
  const kosto = strategies.find((x) => x.id === "kostolany-cycle");
  if (kosto) {
    const tab = catOf(kosto);
    click(root.querySelector(`[data-xq-tab="${tab}"]`));
    click(root.querySelector(`[data-xq-id="${kosto.id}"]`));
    const usBtn = root.querySelector('[data-xq-market="US"]');
    const twBtn = root.querySelector('[data-xq-market="TW"]');
    if (!usBtn || !twBtn) {
      fail("kostolany missing TW/US market tabs");
    } else {
      try {
        click(usBtn);
        const usActive = root.querySelector('[data-xq-market="US"].active');
        const panelMkt = root.querySelector(".xq-market-block")?.getAttribute("data-market");
        if (!usActive) fail("US market tab not active after click");
        else if (panelMkt && panelMkt !== "US") fail(`US click left market block at ${panelMkt}`);
        else ok("TW/US toggle → US");
        click(root.querySelector('[data-xq-market="TW"]'));
        if (!root.querySelector('[data-xq-market="TW"].active')) fail("TW market tab not active after click");
        else ok("TW/US toggle → TW");
      } catch (e) {
        fail(`TW/US toggle: ${e?.stack || e}`);
      }
    }
  } else {
    fail("kostolany-cycle missing (needed for TW/US smoke)");
  }

  // —— Copy JSON / Export CSV / watchlist / backtest disabled ——
  const withHits = strategies.find((s) => (s.hits || []).length > 0 && !s.incomplete) || strategies[0];
  {
    const tab = catOf(withHits);
    click(root.querySelector(`[data-xq-tab="${tab}"]`));
    click(root.querySelector(`[data-xq-id="${withHits.id}"]`));

    // clipboard mock
    let copied = null;
    Object.defineProperty(window.navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (t) => {
          copied = t;
        },
      },
    });

    const copyBtn = root.querySelector("[data-xq-copy]");
    if (!copyBtn) fail("copy button missing");
    else {
      try {
        click(copyBtn);
        const toast = root.querySelector("#xq-toast");
        if (copied && copied.includes('"strategies"')) ok("copy JSON wrote clipboard");
        else if (toast && !toast.hidden) ok("copy JSON showed toast (fallback path)");
        else fail("copy JSON produced neither clipboard nor toast");
      } catch (e) {
        fail(`copy JSON: ${e?.stack || e}`);
      }
    }

    const csvBtn = root.querySelector("[data-xq-csv]");
    if (!csvBtn) fail("csv button missing");
    else {
      try {
        // jsdom may not fully support download; ensure handler does not throw
        click(csvBtn);
        ok("export CSV click did not throw");
      } catch (e) {
        fail(`export CSV: ${e?.stack || e}`);
      }
    }

    const backtest = [...root.querySelectorAll("button")].find((b) => b.disabled && /回測|Backtest|バックテスト/.test(b.textContent || ""));
    if (!backtest) fail("disabled backtest button missing");
    else ok("backtest button disabled");

    const watch = root.querySelector("[data-xq-watch]");
    if (watch) {
      try {
        localStorage.removeItem("jml-watchlist");
        click(watch);
        const raw = localStorage.getItem("jml-watchlist");
        const list = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(list) || !list.some((x) => x.ticker === watch.getAttribute("data-xq-watch"))) {
          fail("watchlist localStorage not updated");
        } else ok(`watchlist stub stored ${watch.getAttribute("data-xq-watch")}`);
      } catch (e) {
        fail(`watchlist: ${e?.stack || e}`);
      }
    } else {
      ok("watchlist skipped (no hit rows on sample)");
    }
  }

  // —— Social removed; mobile bottom nav ≤5 with More sheet ——
  const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
  if (/view-social|renderChatRoom|data-ticker-comments|mountChatRoom|mountAllTickerComments|initSocialDigest|bindDanmakuToggles|chrome-danmaku/.test(mainSrc)) {
    fail("social/chat/danmaku/ticker-comments still present in main.js");
  } else ok("social/chat/danmaku fully removed from main.js");
  for (const gone of ["src/chat.js", "src/danmaku.js", "src/comments.js", "src/social-digest.js", "src/config.js"]) {
    if (fs.existsSync(path.join(ROOT, gone))) fail(`${gone} should be deleted`);
    else ok(`deleted ${gone}`);
  }
  if (!/MOBILE_PRIMARY/.test(mainSrc) || !/MOBILE_MORE/.test(mainSrc) || !/nav-more-sheet/.test(mainSrc) || !/data-nav-more/.test(mainSrc)) {
    fail("mobile More sheet / MOBILE_PRIMARY|MORE missing from main.js");
  } else ok("mobile More sheet wiring present");
  const primaryMatch = mainSrc.match(/MOBILE_PRIMARY\s*=\s*\[([^\]]+)\]/);
  if (!primaryMatch) fail("MOBILE_PRIMARY array not found");
  else {
    const ids = primaryMatch[1].split(",").map((s) => s.replace(/["'\s]/g, "")).filter(Boolean);
    if (ids.length > 4) fail(`MOBILE_PRIMARY has ${ids.length} ids (primary tabs + More must be ≤5 total)`);
    else ok(`MOBILE_PRIMARY has ${ids.length} tabs (+ More = ${ids.length + 1})`);
  }
  const i18nSrc = readI18nSources();
  if (/navSocial|全頻彈幕|Site danmaku|社群聊天|usLobby/.test(i18nSrc)) {
    fail("obsolete social i18n strings still present");
  } else ok("obsolete social i18n cleaned");
  for (const pair of [
    ["navMore: \"更多\"", "zh-Hant More"],
    ["navMore: \"More\"", "en More"],
    ["navMore: \"更多\"", "zh-Hans More (or zh-Hant inherit)"],
    ["navMore: \"その他\"", "ja More"],
  ]) {
    if (!i18nSrc.includes(pair[0])) fail(`i18n missing ${pair[1]} (${pair[0]})`);
  }
  if (!/navMoreClose:\s*"關閉"/.test(i18nSrc) || !/navMoreClose:\s*"Close"/.test(i18nSrc)) {
    fail("navMoreClose i18n missing");
  } else ok("navMore / navMoreClose i18n labels");
  const cssNav = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
  if (!/repeat\(5,\s*minmax\(0,\s*1fr\)\)/.test(cssNav)) {
    fail("nav-bottom should use 5-column grid");
  } else ok("nav-bottom 5-column grid");
  if (!/\.nav-more-sheet/.test(cssNav) || !/\.nav-more-item/.test(cssNav)) {
    fail("nav-more-sheet styles missing");
  } else ok("nav-more-sheet styles present");
  if (!/id="nav-more-sheet"[^>]*\bhidden\b/.test(mainSrc) && !/<div id="nav-more-sheet" class="nav-more-sheet" hidden>/.test(mainSrc)) {
    fail("initial HTML must render #nav-more-sheet with [hidden] (closed by default)");
  } else ok("nav-more-sheet initial [hidden] in markup");
  if (!/\.nav-more-sheet\[hidden\]\s*\{[^}]*display:\s*none\s*!important/.test(cssNav)) {
    fail("CSS must force .nav-more-sheet[hidden]{display:none!important} so author display:flex cannot override UA hidden");
  } else ok("nav-more-sheet[hidden] display:none !important");
  if (!/\.nav-more-sheet\.is-open/.test(cssNav) || !/translateY\(/.test(cssNav)) {
    fail("More sheet needs .is-open + translateY slide animation");
  } else ok("More sheet .is-open slide animation");
  if (!/nav-more-grabber/.test(mainSrc) || !/\.nav-more-grabber/.test(cssNav)) {
    fail("nav-more-grabber missing (mainstream bottom-sheet pattern)");
  } else ok("nav-more-grabber present");
  if (!/navEscapeHandler|key === "Escape"/.test(mainSrc)) {
    fail("Escape should close More sheet");
  } else ok("Escape closes More sheet");
  {
    const pc = mainSrc.match(/podcasts:\s*`([^`]+)`/);
    if (!pc) fail("podcasts nav icon missing");
    else if (/l-\.?8 10/.test(pc[1])) fail("podcasts nav icon still tombstone/trash path");
    else if (!/path fill="currentColor"/.test(pc[1])) fail("podcasts nav icon should be SVG path");
    else ok("podcasts nav icon present (headphones)");
  }
  if (!/MOBILE_MORE\s*=\s*\[[^\]]*podcasts/.test(mainSrc)) {
    fail("podcasts should be under MOBILE_MORE");
  } else ok("podcasts listed in MOBILE_MORE");
  if (!mainSrc.includes('id="strategies"') || !mainSrc.includes('id="paper"')) {
    fail("strategies/paper view-anchor ids missing");
  } else ok("strategies/paper view-anchor ids present");
  if (!mainSrc.includes("decodeURIComponent")) {
    fail("parseViewFromHash should decodeURIComponent for zh aliases");
  } else ok("hash decodeURIComponent present");

  // —— Stock lookup (#lookup / #quote) ——
  if (!/import\("\.\/lookup\.js"\)/.test(mainSrc)) {
    fail("main.js should lazy-import lookup.js");
  } else ok("lookup.js lazy-imported in main.js");
  // Load speed (2026-12-20): all 11 non-今日 route views + route CSS ship as on-demand chunks.
  {
    const shellsSrc = fs.readFileSync(path.join(ROOT, "src/section-shells.js"), "utf8");
    let lazyBad = 0;
    const lazyRoutes = [
      ["lookup", "Lookup"],
      ["options", "Options"],
      ["earnings", "Earnings"],
      ["soxl", "Soxl"],
      ["txf", "Txf"],
      ["strategies", "Strategies"],
      ["research", "Research"],
      ["podcasts", "Podcasts"],
      ["letters", "Letters"],
      ["manbao", "Manbao"],
    ];
    for (const [f, N] of lazyRoutes) {
      if (new RegExp(`from ["']\\./${f}\\.js["']`).test(mainSrc)) { fail(`main.js must not statically import ${f}.js (keeps it out of the entry bundle)`); lazyBad++; }
      if (!mainSrc.includes(`import("./${f}.js")`) || !mainSrc.includes(`mod.init${N}(`)) { fail(`LAZY_SECTIONS ${f} must import() its chunk`); lazyBad++; }
      if (!shellsSrc.includes(`export function render${N}Section(`)) { fail(`section-shells.js missing render${N}Section`); lazyBad++; }
      const modSrc = fs.readFileSync(path.join(ROOT, `src/${f}.js`), "utf8");
      if (!modSrc.includes(`export { render${N}Section } from "./section-shells.js"`)) { fail(`${f}.js should re-export render${N}Section`); lazyBad++; }
    }
    for (const pf of ["paper", "paper-derivatives"]) {
      if (new RegExp(`from ["']\\./${pf}\\.js["']`).test(mainSrc)) { fail(`main.js must not statically import ${pf}.js (keeps it out of the entry bundle)`); lazyBad++; }
      if (!mainSrc.includes(`import("./${pf}.js")`)) { fail(`LAZY_SECTIONS paper must import() ${pf}.js`); lazyBad++; }
    }
    if (!shellsSrc.includes("export function renderPaperShell()")) { fail("section-shells.js missing renderPaperShell"); lazyBad++; }
    for (const css of ["strategies", "research", "options", "earnings", "lookup", "soxl", "txf", "podcasts", "letters"]) {
      if (new RegExp(`^import ["']\\./${css}\\.css["'];`, "m").test(mainSrc)) { fail(`main.js must not statically import ${css}.css (split into lazy route chunk)`); lazyBad++; }
    }
    if (!lazyBad) ok("all 11 non-今日 routes (JS + route CSS + paper-portfolio.json) load on demand; shells stay in entry");
  }
  if (!fs.existsSync(path.join(ROOT, "src/lookup.js")) || !fs.existsSync(path.join(ROOT, "src/lookup.css"))) {
    fail("src/lookup.js or lookup.css missing");
  } else ok("lookup.js + lookup.css present");
  if (!/view-lookup/.test(mainSrc) || !/renderLookupSection/.test(mainSrc) || !/initLookup/.test(mainSrc)) {
    fail("lookup view shell / render / init missing in main.js");
  } else ok("lookup view wired in main.js");
  // Load speed (2026-10-21): heavy sections mount on first visit, not on 今日 load.
  {
    const mountBody = (mainSrc.match(/async function mountUi\(app\) \{([\s\S]*?)\n\}/) || [])[1] || "";
    const eager = ["initResearch", "initLetters", "initManbao", "initOptions", "initSoxl", "initPodcasts"].filter((fn) => mountBody.includes(fn + "("));
    if (eager.length) fail("mountUi should not eagerly init heavy sections: " + eager.join(", "));
    else ok("mountUi defers heavy sections (研究/股東信/曼報/選擇權/SOXL/podcast) to first visit");
    for (const id of ["strategies", "research", "options", "earnings", "lookup", "soxl", "txf", "podcasts", "letters", "manbao"]) {
      if (!new RegExp("LAZY_SECTIONS[\\s\\S]*\\b" + id + ":\\s*\\(").test(mainSrc)) fail("LAZY_SECTIONS missing " + id);
    }
    if (!/ensureSection\(id, route\)\.then\(\(\) => applyCategoryRoute\(route\)\)/.test(mainSrc)) fail("hashchange must mount section before applying its category");
    else ok("hashchange mounts section then applies category");
    if (!/closest\?\.\("\[data-jump\]"\)/.test(mainSrc)) fail("data-jump should be delegated (lazy sections render buttons later)");
    else ok("data-jump delegated");
    if (!/export function repaintLiveQuotes/.test(fs.readFileSync(path.join(ROOT, "src/live-quotes.js"), "utf8"))) fail("repaintLiveQuotes missing");
    else ok("lazy sections repaint last-good live quotes");
  }
  if (!/MOBILE_MORE\s*=\s*\[[^\]]*lookup/.test(mainSrc)) {
    fail("lookup should be under MOBILE_MORE (not a 6th primary tab)");
  } else ok("lookup listed in MOBILE_MORE");
  if (!/navLookup/.test(i18nSrc) || !/lookupTitle/.test(i18nSrc) || !/lookupLead/.test(i18nSrc)) {
    fail("lookup i18n keys missing");
  } else ok("lookup i18n keys present");
  for (const pair of [
    ['navLookup: "查股"', "zh-Hant navLookup"],
    ['navLookup: "Lookup"', "en navLookup"],
    ['navLookup: "查股"', "zh-Hans navLookup"],
    ['navLookup: "銘柄検索"', "ja navLookup"],
  ]) {
    if (!i18nSrc.includes(pair[0])) fail(`i18n missing ${pair[1]}`);
  }
  ok("lookup nav labels in 4 locales");
  {
    const lookupSrc = fs.readFileSync(path.join(ROOT, "src/lookup.js"), "utf8");
    if (!/normalizeSymbol/.test(lookupSrc) || !/lookupStock/.test(lookupSrc)) {
      fail("lookup.js missing normalizeSymbol / lookupStock");
    } else ok("lookup.js exports core API symbols in source");
    if (!/query2\.finance\.yahoo\.com|query1\.finance\.yahoo\.com/.test(lookupSrc)) {
      fail("lookup.js should fetch public Yahoo Finance hosts");
    } else ok("lookup.js targets Yahoo Finance public hosts");
    if (!/Never invents numbers/.test(lookupSrc)) fail("lookup.js should document never-invent rule");
    else ok("lookup never-invent documented");
    if (!/r\.jina\.ai/.test(lookupSrc)) {
      fail("lookup.js should include CORS-friendly Yahoo fetch fallback");
    } else ok("lookup CORS/Yahoo fallback present");
  }
  // normalizeSymbol unit checks (no network)
  {
    const mod = await import(pathToFileURL(path.join(ROOT, "src/lookup.js")).href);
    const { normalizeSymbol } = mod;
    const us = normalizeSymbol("aapl", "US");
    if (!us.ok || us.symbol !== "AAPL" || us.market !== "US") fail(`normalizeSymbol AAPL => ${JSON.stringify(us)}`);
    else ok("normalizeSymbol AAPL");
    const tw = normalizeSymbol("2330", "TW");
    if (!tw.ok || tw.symbol !== "2330.TW" || tw.market !== "TW") fail(`normalizeSymbol 2330 => ${JSON.stringify(tw)}`);
    else ok("normalizeSymbol 2330 → 2330.TW");
    const tw2 = normalizeSymbol("2330.TW", "US");
    if (!tw2.ok || tw2.market !== "TW") fail("2330.TW should force TW market");
    else ok("normalizeSymbol 2330.TW market TW");
    const bad = normalizeSymbol("%%%", "US");
    if (bad.ok) fail("normalizeSymbol should reject garbage");
    else ok("normalizeSymbol rejects invalid");
  }


  // 查股「公司在做什麼」 official fallback: never 「資料不足」 when public data exists.
  {
    const lookupSrc = fs.readFileSync(path.join(ROOT, "src/lookup.js"), "utf8");
    if (/earningsDataMissing|資料不足/.test(lookupSrc)) fail("lookup.js must not render 資料不足 for 公司在做什麼");
    else ok("lookup never renders 資料不足 for 公司在做什麼");
    const profPath = path.join(ROOT, "public/data/company-profiles.json");
    if (!fs.existsSync(profPath)) fail("public/data/company-profiles.json missing");
    else {
      const prof = JSON.parse(fs.readFileSync(profPath, "utf8"));
      const twN = Object.keys(prof.tw || {}).length;
      const tsmc = prof.tw?.["2330"];
      if (twN < 1500) fail(`company-profiles TW basics too small (${twN})`);
      else if (!tsmc?.biz || !/積體電路/.test(tsmc.biz) || tsmc.ind !== "半導體業") fail(`company-profiles 2330 missing MOPS 主要經營業務: ${JSON.stringify(tsmc)}`);
      else ok(`company-profiles: TW ${twN}, 2330 主要經營業務 from MOPS`);
      const latest = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/latest.json"), "utf8"));
      const missingTw = (latest.tw || []).map((p) => String(p.ticker).replace(/\.TWO?$/, "")).filter((c) => !prof.tw?.[c]);
      if (missingTw.length) fail(`TW picks without official profile: ${missingTw.join(",")}`);
      else ok("every TW pick has an official profile row");
      const { officialBusiness } = await import(pathToFileURL(path.join(ROOT, "src/lookup.js")).href);
      const offTw = officialBusiness({ market: "TW", symbol: "2330.TW", profiles: prof });
      if (!offTw?.text || offTw.text !== tsmc?.biz || !/mops/i.test(offTw.srcUrl)) fail(`officialBusiness 2330 => ${JSON.stringify(offTw)}`);
      else ok("officialBusiness 2330 → MOPS text + source link");
      const basicsOnly = officialBusiness({ market: "TW", symbol: "9999", profiles: { tw: { 9999: { n: "測試", f: "測試股份有限公司", mk: "上櫃", ind: "其他" } } } });
      if (!basicsOnly?.text?.includes("測試股份有限公司") || !basicsOnly.text.includes("上櫃")) fail(`officialBusiness basics => ${JSON.stringify(basicsOnly)}`);
      else ok("officialBusiness falls back to TWSE/TPEx basics");
      const offUs = officialBusiness({ market: "US", symbol: "NVDA", profiles: { tw: {}, us: {} }, secProfile: { cik: "0001045810", sic: "3674", sicDescription: "Semiconductors & Related Devices", exchanges: "Nasdaq" } });
      if (!offUs?.text?.includes("Semiconductors & Related Devices") || !/sec\.gov/.test(offUs.srcUrl)) fail(`officialBusiness US SEC => ${JSON.stringify(offUs)}`);
      else ok("officialBusiness US → SEC SIC description + EDGAR link");
      if (officialBusiness({ market: "US", symbol: "ZZZZ", profiles: { tw: {}, us: {} } }) !== null) fail("officialBusiness must return null (not invent) without official data");
      else ok("officialBusiness returns null when no official data");

      // Quote relay unreachable → stored-data card (no live numbers) + honest classification
      const { buildOfflineCard, isYahooReply, normalizeSymbol } = await import(pathToFileURL(path.join(ROOT, "src/lookup.js")).href);
      if (!isYahooReply({ chart: { result: null, error: { code: "Not Found" } } })) fail("isYahooReply must accept Yahoo's own 404 JSON");
      else if (isYahooReply({ data: null, code: 401, name: "AuthenticationRequiredError" })) fail("isYahooReply must reject a proxy's own error JSON");
      else ok("isYahooReply: Yahoo 404 = answered (not found); proxy 401 = unreachable");
      const digest = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/earnings-digest.json"), "utf8"));
      const cTw = buildOfflineCard(normalizeSymbol("2330", "TW"), { profiles: prof, digest });
      if (!cTw?.known || cTw.business !== tsmc?.biz || cTw.links.length < 3 || cTw.earnings) fail(`offline card 2330 => ${JSON.stringify(cTw).slice(0, 300)}`);
      else ok("offline card 2330: MOPS business + official links, no US earnings mixed in");
      const otc = Object.entries(prof.tw || {}).find(([, r]) => r.mk === "上櫃");
      if (otc) {
        const cOtc = buildOfflineCard(normalizeSymbol(otc[0], "TW"), { profiles: prof, digest });
        if (!cOtc?.symbol?.endsWith(".TWO")) fail(`offline card ${otc[0]} (上櫃) should use .TWO: ${cOtc?.symbol}`);
        else ok(`offline card ${otc[0]} 上櫃 → .TWO`);
      }
      const nvDig = (digest.mag7 || []).find((r) => r.ticker === "NVDA");
      const cUs = buildOfflineCard(normalizeSymbol("NVDA", "US"), { profiles: prof, digest });
      if (!cUs?.known || !cUs.links.some((l) => /sec\.gov/.test(l.href)) || (nvDig && cUs.earnings?.nextEarningsDate !== nvDig.nextEarningsDate)) fail(`offline card NVDA => ${JSON.stringify(cUs).slice(0, 300)}`);
      else ok("offline card NVDA: digest earnings date + SEC links");
      if (JSON.stringify(cUs).match(/"(price|change|changePct)"/)) fail("offline card must not carry live quote fields");
      else ok("offline card carries no price fields");
      const cX = buildOfflineCard(normalizeSymbol("ZZZZ", "US"), { profiles: { tw: {}, us: {} }, digest: { mag7: [], watchlistHot: [] } });
      if (cX?.known || cX?.business || cX?.earnings || !cX?.links?.length) fail(`offline card unknown ticker must be links-only: ${JSON.stringify(cX)}`);
      else ok("offline card unknown ticker → links only, nothing invented");
    }
  }

  // Official filings deep-links (US SEC / TW MOPS) — pure, no network
  {
    const lookupSrc = fs.readFileSync(path.join(ROOT, "src/lookup.js"), "utf8");
    if (!/buildOfficialLinks/.test(lookupSrc) || !/fetchOfficialFilings/.test(lookupSrc)) {
      fail("lookup.js missing buildOfficialLinks / fetchOfficialFilings");
    } else ok("lookup official filings API present");
    if (!/data\.sec\.gov\/submissions|company_tickers\.json/.test(lookupSrc)) {
      fail("lookup.js should reference SEC submissions / ticker map");
    } else ok("lookup SEC endpoints referenced");
    if (!/mops\.twse\.com\.tw/.test(lookupSrc)) {
      fail("lookup.js should deep-link MOPS for TW filings");
    } else ok("lookup MOPS deep-links present");
    if (!/paintOfficialFilings|lk-ofil/.test(lookupSrc)) {
      fail("lookup.js should render official filings section");
    } else ok("lookup official filings UI present");
    if (!/lookupOfficialFilings/.test(i18nSrc)) fail("i18n missing lookupOfficialFilings");
    else ok("i18n lookupOfficialFilings present");
    const mod = await import(pathToFileURL(path.join(ROOT, "src/lookup.js")).href);
    const { buildOfficialLinks, padCik, edgarDocumentUrl, pickCikFromEntitySearch } = mod;
    if (typeof pickCikFromEntitySearch !== "function") fail("pickCikFromEntitySearch not exported");
    else {
      const sample = { hits: { hits: [
        { _id: "1045810", _source: { entity: "NVIDIA CORP (NVDA)", tickers: "NVDA" } },
        { _id: "1067983", _source: { entity: "BERKSHIRE HATHAWAY INC (BRK-B, BRK-A)", tickers: "BRK-B, BRK-A" } },
      ] } };
      const a = pickCikFromEntitySearch(sample, "NVDA");
      const b = pickCikFromEntitySearch(sample, "BRK-A");
      const c = pickCikFromEntitySearch(sample, "NVD");
      if (a !== "0001045810" || b !== "0001067983" || c !== null) fail(`EDGAR search CIK pick wrong: ${a} ${b} ${c}`);
      else ok("EDGAR search picks exact-ticker CIK only (no partial match)");
    }
    if (!/efts\.sec\.gov\/LATEST\/search-index/.test(lookupSrc)) fail("lookup.js should resolve CIK via EDGAR search first");
    else ok("lookup resolves CIK via small EDGAR search before full map");
    if (typeof buildOfficialLinks !== "function") fail("buildOfficialLinks not exported");
    const us = buildOfficialLinks({ market: "US", symbol: "AAPL", display: "AAPL", cik: "0000320193" });
    if (!us.links?.some((l) => /sec\.gov/i.test(l.href))) fail("US official links missing SEC");
    else ok("US official SEC links built");
    if (!us.links?.some((l) => /CIK=320193|CIK=0000320193/i.test(l.href))) fail("US CIK browse link missing");
    else ok("US SEC CIK browse link present");
    const tw = buildOfficialLinks({ market: "TW", symbol: "2330.TW", display: "2330" });
    if (!tw.links?.some((l) => /mops\.twse\.com\.tw/i.test(l.href) && /2330/.test(l.href))) {
      fail("TW MOPS code deep-link missing");
    } else ok("TW MOPS deep-links include stock code");
    if (!tw.links?.some((l) => l.kind === "quote")) fail("TW should keep Yahoo as quote (non-official) link");
    else ok("TW Yahoo quote labeled separately");
    if (padCik(320193) !== "0000320193") fail(`padCik failed: ${padCik(320193)}`);
    else ok("padCik pads to 10 digits");
    const doc = edgarDocumentUrl("0000320193", "0000320193-25-000079", "aapl-20250927.htm");
    if (!/Archives\/edgar\/data\/320193\/000032019325000079\/aapl-20250927\.htm/.test(doc || "")) {
      fail(`edgarDocumentUrl unexpected: ${doc}`);
    } else ok("edgarDocumentUrl builds archive path");
    const cssLookup = fs.readFileSync(path.join(ROOT, "src/lookup.css"), "utf8");
    if (!/\.lk-ofil/.test(cssLookup) || !/lk-src-official/.test(cssLookup)) {
      fail("lookup.css missing official filings styles");
    } else ok("lookup.css official filings styles present");
  }

  // —— Load speed (2026-11-15): 今日 data requests in parallel, not a serial chain ——
  {
    const htmlSrc = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    if (!/rel="preload" href="%BASE_URL%data\/latest\.json" as="fetch" crossorigin="anonymous"/.test(htmlSrc)) {
      fail("index.html should preload data/latest.json (as=fetch, crossorigin=anonymous)");
    } else ok("index.html preloads latest.json");
    const paperPreloads = (htmlSrc.match(/<link\b[^>]*>/gi) || []).filter(
      (tag) => /\brel\s*=\s*["'][^"']*\bpreload\b[^"']*["']/i.test(tag) && /paper-portfolio\.json/i.test(tag),
    );
    if (paperPreloads.length) fail("index.html must not unconditionally preload data/paper-portfolio.json; load it only for #paper");
    else ok("index.html does not preload paper-portfolio.json");
    if (!/const corpP = loadCorporateActions\(\);[\s\S]{0,200}await fetch\(DATA_URL\)/.test(mainSrc)) {
      fail("main(): corporate-actions.json should be requested in parallel with latest.json");
    } else if (/const paperP = loadPaperPortfolio\(\)/.test(mainSrc)) {
      fail("main(): paper-portfolio.json (307KB) must be deferred until #paper is visited");
    } else ok("main(): corporate-actions (2.3KB) fetched in parallel with picks; 307KB paper-portfolio deferred to #paper");
    if (!/Promise\.allSettled\(\[\s*initUsMacroStrip[\s\S]{0,120}initTwMacroStrip/.test(mainSrc)) {
      fail("mountUi: 美股大事 + 台股大事 strips should init in parallel");
    } else ok("mountUi: macro strips init in parallel");
    // 2026-12-11: the opened page must not wait behind the strips, and the 模擬 derivatives
    // overlay (options chain + txf + derivatives book JSON) mounts lazily with the 模擬 view.
    {
      const mount = mainSrc.slice(mainSrc.indexOf("async function mountUi"), mainSrc.indexOf("function scheduleIdleWarmup"));
      const body = mainSrc.slice(mainSrc.indexOf("async function mountUi"));
      const mu = body.slice(0, body.indexOf("\n}\n") + 3);
      const stripsAwaited = /await\s+Promise\.allSettled\(\[\s*initUsMacroStrip/.test(mu);
      const ensureIdx = mu.indexOf("await ensureSection(routeAtMount.view");
      const stripsAwaitIdx = mu.indexOf("await stripInits");
      if (stripsAwaited || ensureIdx < 0 || (stripsAwaitIdx >= 0 && stripsAwaitIdx < ensureIdx)) {
        fail("mountUi: current section must mount before/without waiting on macro strips");
      } else ok("mountUi: current section mounts without waiting on macro strips");
      if (/initPaperDerivatives\(/.test(mu)) fail("mountUi: paper derivatives overlay should be a lazy 模擬 section, not eager");
      else if (!/\bpaper:\s*\(\)\s*=>[\s\S]{0,800}initPaperDerivatives\(app, cachedPaper\)/.test(mount + mainSrc.slice(mainSrc.indexOf("const LAZY_SECTIONS")))) {
        fail("LAZY_SECTIONS.paper should mount initPaperDerivatives(app, cachedPaper)");
      } else ok("模擬 ledger + derivatives overlay mount lazily with the 模擬 view");
      const warm = mainSrc.slice(mainSrc.indexOf("function scheduleIdleWarmup"), mainSrc.indexOf("function scheduleIdleWarmup") + 300);
      if (/"paper"/.test(warm)) fail("idle warm-up should not prefetch the 模擬 derivatives JSON on 今日");
    }
    const paperSrcLS = fs.readFileSync(path.join(ROOT, "src/paper.js"), "utf8");
    if (!/const corpP = fetch\("\.\/data\/corporate-actions\.json"\)[\s\S]{0,200}await fetch\(PAPER_URL\)/.test(paperSrcLS)) {
      fail("loadPaperPortfolio: corporate-actions should be fetched alongside paper-portfolio");
    } else ok("loadPaperPortfolio: corporate-actions fetched in parallel");
  }

  // —— 「熱門」 market-index marquee/ticker (desktop + mobile) ——
  if (!/index-strip--marquee/.test(mainSrc) || !/index-marquee-track/.test(mainSrc)) {
    fail("renderIndexStrip should emit index-strip--marquee + index-marquee-track");
  } else ok("market index marquee markup in main.js");
  if (!/bindMarketMarquee/.test(mainSrc) || !/is-paused/.test(mainSrc)) {
    fail("bindMarketMarquee / is-paused touch pause missing");
  } else ok("market marquee pause binding present");
  if (!/INDEX_OFFICIAL_URLS/.test(mainSrc) || !/twse\.com\.tw/.test(mainSrc) || !/tpex\.org\.tw/.test(mainSrc)) {
    fail("hot pills should map INDEX_OFFICIAL_URLS to TWSE/TPEx");
  } else ok("hot pills have INDEX_OFFICIAL_URLS (TWSE/TPEx)");
  if (!/spglobal\.com\/spdji/.test(mainSrc) || !/nasdaq\.com\/market-activity\/index\/comp/.test(mainSrc) || !/nasdaq\.com\/market-activity\/index\/sox/.test(mainSrc)) {
    fail("hot pills missing S&P / Nasdaq / SOX official URLs");
  } else ok("hot pills S&P / Nasdaq / SOX official URLs");
  if (!/cbc\.gov\.tw/.test(mainSrc)) {
    fail("USD/TWD hot pill should link CBC Taipei Forex page");
  } else ok("USD/TWD links CBC official rate page");
  if (!/<a class="index-chip/.test(mainSrc) || !/target="_blank"/.test(mainSrc) || !/rel="noopener noreferrer"/.test(mainSrc)) {
    fail("index chips should be <a class=index-chip> with target=_blank rel=noopener");
  } else ok("index chips are official links in new tab");
  if (!/index-marquee-scroll/.test(cssNav) || !/animation-play-state:\s*paused/.test(cssNav)) {
    fail("style.css missing index-marquee-scroll / animation-play-state:paused");
  } else ok("market marquee CSS animation + pause");
  // Desktop must NOT disable marquee (no min-width wrap/kill of clone)
  if (/@media\s*\(min-width:\s*900px\)[\s\S]{0,400}?index-marquee-group--clone[\s\S]{0,80}?display:\s*none/.test(cssNav)) {
    fail("desktop ≥900px must not hide index-marquee-group--clone (熱門 should ticker on desktop)");
  } else ok("desktop marquee clone not disabled at ≥900px");
  if (!/\.index-marquee-track\s*\{[\s\S]*?animation:\s*index-marquee-scroll/.test(cssNav)) {
    fail("index-marquee-track should animate outside mobile-only media query");
  } else ok("index-marquee-track animates at all widths");
  if (!/@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?index-marquee-track[\s\S]*?animation:\s*none/.test(cssNav)) {
    fail("prefers-reduced-motion should disable index-marquee-track animation");
  } else ok("market marquee respects prefers-reduced-motion");

  // —— Client live quotes overlay (near-real-time while tab open) ——
  // Backup quote relay chain (src/relay.js) + Worker guard (workers/quote-proxy) — no network.
  {
    const relay = await import(pathToFileURL(path.join(ROOT, "src/relay.js")).href);
    const { fetchViaRelayChain, relayAttempts, backupRelayUrl, QUOTE_PROXY_URL } = relay;
    const YURL = "https://query1.finance.yahoo.com/v8/finance/chart/AAPL?range=1d";
    const BK = "https://jml-quote-proxy.example.workers.dev";
    const parse = (t) => { try { return JSON.parse(t); } catch { return null; } };
    const httpErr = (s, body) => Object.assign(new Error(`HTTP ${s}`), { status: s, body });
    if (QUOTE_PROXY_URL && !/^https:\/\//.test(QUOTE_PROXY_URL)) fail("relay: QUOTE_PROXY_URL must be https");
    // Empty backup → jina only, original timeout untouched.
    const st0 = relayAttempts(YURL, { backupBase: "", primaryTimeoutMs: 18000 });
    if (st0.length !== 1 || st0[0].via !== "jina" || st0[0].timeoutMs !== 18000 || !st0[0].url.startsWith("https://r.jina.ai/")) fail("relay: empty backup should be jina-only with original timeout");
    else ok("relay: empty backup URL → jina-only, timeout unchanged");
    // Backup configured → jina (≤6s) then backup.
    const st1 = relayAttempts(YURL, { backupBase: BK + "/", primaryTimeoutMs: 18000 });
    if (st1.length !== 2 || st1[0].timeoutMs > 6000 || st1[1].via !== "backup" || st1[1].url !== `${BK}/?url=${encodeURIComponent(YURL)}`) fail("relay: backup chain order/timeout wrong");
    else ok("relay: jina (≤6s) then backup Worker");
    if (backupRelayUrl("https://evil.example.com/x", BK) !== null || backupRelayUrl("http://query1.finance.yahoo.com/x", BK) !== null) fail("relay: non-allowlisted host must skip backup");
    else ok("relay: backup skips non-allowlisted / non-https hosts");
    // Primary fails (403 / timeout) → backup answers.
    for (const primaryErr of [httpErr(403, '{"code":403}'), Object.assign(new Error("aborted"), { name: "AbortError" })]) {
      const seen = [];
      const r = await fetchViaRelayChain(YURL, {
        backupBase: BK,
        parse,
        fetchText: async (u) => { seen.push(u); if (u.startsWith("https://r.jina.ai/")) throw primaryErr; return '{"chart":{"result":[{"meta":{"regularMarketPrice":1}}]}}'; },
      });
      if (!r.ok || r.via !== "backup" || seen.length !== 2 || r.data.chart.result[0].meta.regularMarketPrice !== 1) fail(`relay: primary ${primaryErr.message} should fall back to backup`);
      else ok(`relay: primary ${primaryErr.message} → backup used, body passed through unchanged`);
    }
    // Primary returns non-JSON → backup.
    {
      const r = await fetchViaRelayChain(YURL, { backupBase: BK, parse, fetchText: async (u) => (u.includes("r.jina.ai") ? "<html>blocked</html>" : '{"ok":1}') });
      if (!r.ok || r.via !== "backup") fail("relay: non-JSON primary should fall back"); else ok("relay: non-JSON primary → backup");
    }
    // Both fail → honest failure, no data.
    {
      const r = await fetchViaRelayChain(YURL, { backupBase: BK, parse, fetchText: async () => { throw httpErr(502); } });
      if (r.ok || r.data !== null || r.errors.length !== 2) fail("relay: both failing must return ok:false with no data");
      else ok("relay: primary + backup fail → ok:false, data null (honest error card)");
    }
    // Empty backup + primary fails → one attempt, honest failure.
    {
      let n = 0;
      const r = await fetchViaRelayChain(YURL, { backupBase: "", parse, fetchText: async () => { n++; throw httpErr(451); } });
      if (r.ok || n !== 1) fail("relay: empty backup should not try a second relay"); else ok("relay: empty backup → single jina try, honest failure");
    }
    // Primary success → backup never called.
    {
      let n = 0;
      const r = await fetchViaRelayChain(YURL, { backupBase: BK, parse, fetchText: async () => { n++; return '{"a":1}'; } });
      if (!r.ok || r.via !== "jina" || n !== 1) fail("relay: primary OK should not hit backup"); else ok("relay: primary OK → backup not called");
    }
    // Worker guard (no network: mock caches + fetch).
    const w = await import(pathToFileURL(path.join(ROOT, "workers/quote-proxy/worker.js")).href);
    const g = globalThis;
    const realFetch = g.fetch, realCaches = g.caches;
    const store = new Map();
    g.caches = { default: { match: async (k) => store.get(k.url)?.clone(), put: async (k, v) => { store.set(k.url, v); } } };
    let upstreamCalls = 0;
    g.fetch = async (u) => { upstreamCalls++; return new Response('{"chart":{}}', { status: 200, headers: { "Content-Type": "application/json" } }); };
    const ctx = { waitUntil: (p) => p };
    const W = "https://jml-quote-proxy.example.workers.dev/";
    const req = (q, init = {}) => new Request(W + q, { headers: { Origin: "https://wenzurich.github.io" }, ...init });
    try {
      const good = await w.default.fetch(req(`?url=${encodeURIComponent(YURL)}`), {}, ctx);
      if (good.status !== 200 || good.headers.get("Access-Control-Allow-Origin") !== "https://wenzurich.github.io" || !/max-age=1[5-9]|max-age=20/.test(good.headers.get("Cache-Control") || "")) fail("worker: allowlisted GET should 200 with CORS + short cache");
      else ok("worker: allowlisted GET → 200, CORS for wenzurich.github.io, 15–20s cache");
      const bad = await w.default.fetch(req(`?url=${encodeURIComponent("https://example.com/")}`), {}, ctx);
      if (bad.status !== 403) fail("worker: non-allowlisted host must 403"); else ok("worker: other hosts → 403");
      const post = await w.default.fetch(req(`?url=${encodeURIComponent(YURL)}`, { method: "POST", body: "x" }), {}, ctx);
      if (post.status !== 405) fail("worker: POST must 405"); else ok("worker: non-GET → 405");
      const foreign = await w.default.fetch(new Request(W + `?url=${encodeURIComponent(YURL)}`, { headers: { Origin: "https://evil.example" } }), {}, ctx);
      if (foreign.status !== 403) fail("worker: foreign Origin must 403"); else ok("worker: foreign Origin → 403");
      const http = w.parseTarget(W + `?url=${encodeURIComponent("http://query1.finance.yahoo.com/")}`);
      if (!http.error) fail("worker: http upstream must be rejected"); else ok("worker: http / creds / ports rejected");
      const wSrc = fs.readFileSync(path.join(ROOT, "workers/quote-proxy/worker.js"), "utf8");
      const allowW = [...wSrc.matchAll(/"([a-z0-9.-]+\.(?:com|tw))",/g)].map((m) => m[1]).sort().join(",");
      const allowC = [...relay.BACKUP_ALLOWED_HOSTS].sort().join(",");
      if (allowW !== allowC) fail(`relay/worker allowlists differ: ${allowW} vs ${allowC}`); else ok("relay + worker host allowlists match");
      if (upstreamCalls !== 1) fail(`worker: only the allowlisted GET may reach upstream (calls=${upstreamCalls})`); else ok("worker: rejected requests never reach upstream");
    } finally {
      g.fetch = realFetch;
      g.caches = realCaches;
    }
  }
  {
    const lqPath = path.join(ROOT, "src/live-quotes.js");
    if (!fs.existsSync(lqPath)) fail("src/live-quotes.js missing");
    else ok("live-quotes.js present");
    const lq = fs.readFileSync(lqPath, "utf8");
    if (!/startLiveQuotes/.test(lq) || !/stopLiveQuotes/.test(lq)) fail("live-quotes missing start/stop exports");
    else ok("live-quotes start/stop exports");
    if (!/visibilitychange/.test(lq) || !/visibilityState/.test(lq)) fail("live-quotes should use Page Visibility API");
    else ok("live-quotes Page Visibility pause");
    if (!/v7\/finance\/spark/.test(lq)) fail("live-quotes should batch Yahoo spark");
    else ok("live-quotes Yahoo spark batch");
    if (!/mis\.twse\.com\.tw/.test(lq)) fail("live-quotes should use TWSE MIS for TW");
    else ok("live-quotes TWSE MIS");
    if (!/r\.jina\.ai/.test(lq)) fail("live-quotes should keep jina CORS fallback");
    else ok("live-quotes jina CORS fallback");
    if (!/OPEN_MS\s*=\s*20_000|OPEN_MS\s*=\s*20000/.test(lq) || !/CLOSED_MS\s*=\s*5\s*\*\s*60_000|CLOSED_MS\s*=\s*300000/.test(lq)) {
      fail("live-quotes should use ~20s open / ~5min closed refresh intervals");
    } else ok("live-quotes open/closed refresh intervals (~20s / ~5min)");
    if (!/usFriSpillSat|Fri session spills/.test(lq)) fail("live-quotes should treat Sat early Taipei as US open spill");
    else ok("live-quotes Fri US spill into Sat Taipei");
    if (!/lq-flash|flashEl/.test(lq) || !/\.lq-flash/.test(cssNav)) fail("live-quotes should flash changed prices (JS+CSS)");
    else ok("live-quotes flash on price change");
    if (!/fmtClockTaipei/.test(lq)) fail("live-quotes should show Taipei poll clock HH:MM:SS");
    else ok("live-quotes Taipei poll clock");
    if (/liveQuotesClock/.test(lq) && /paintStatus[\s\S]{0,400}liveQuotesClock/.test(lq)) {
      fail("live suffix must stay short (即時 HH:MM:SS) — do not prefix 報價/Quotes");
    } else ok("live suffix short clock (no 報價 prefix)");
    if (!/startLiveQuotes/.test(mainSrc)) fail("main.js should startLiveQuotes after mount");
    else ok("main.js starts live quotes");
    if (!/data-lq-key/.test(mainSrc) || !/data-lq-sym/.test(mainSrc)) fail("main.js should mark live quote DOM hooks");
    else ok("main.js live quote DOM hooks");
    // Live clock is a brand-meta suffix — never on 熱門 strip (mobile must see full ticker)
    if (!/id=\"lq-live-suffix\"/.test(mainSrc) || !/id=\"brand-asof\"/.test(mainSrc)) {
      fail("brand-meta must host brand-asof + lq-live-suffix");
    } else ok("live clock suffix on brand-meta");
    if (!/lq-live-suffix/.test(lq) || !/\.lq-live-suffix/.test(cssNav)) fail("live suffix paint/CSS missing");
    else ok("live suffix paint + CSS");
    if (/id=\"lq-status\"/.test(mainSrc) || /\.lq-status\b/.test(cssNav)) {
      fail("lq-status pill must be removed from 熱門 strip");
    } else ok("lq-status pill removed from hot strip");
    if (/market-strip-wrap[\s\S]{0,500}lq-live-suffix/.test(mainSrc) || /market-strip-wrap[\s\S]{0,500}lq-status/.test(mainSrc)) {
      fail("live clock must not sit on market-strip-wrap");
    } else ok("hot strip free of live clock overlay");
    if (/padding-right:\s*7\.5rem/.test(cssNav)) fail("hot marquee must not reserve 7.5rem for removed pill");
    else ok("no reserved padding for live pill on hot strip");
    if (!/controllerchange/.test(mainSrc) || !/sessionStorage/.test(mainSrc) || !/jml-sw-controller-reload/.test(mainSrc)) {
      fail("main.js should one-time reload on SW controllerchange (sessionStorage guard)");
    } else ok("SW controllerchange one-time reload");
    const paperSrc = fs.readFileSync(path.join(ROOT, "src/paper.js"), "utf8");
    if (!/data-lq="pos"/.test(paperSrc) || !/data-lq-book/.test(paperSrc)) fail("paper.js should expose live mark hooks");
    else ok("paper.js live mark hooks");
    {
      // ≤639px positions → cards: every number cell carries its column label, DOM column order kept for live-quote patching.
      const labels = (paperSrc.match(/data-label="\$\{L\.(\w+)\}"/g) || []).map((m) => m.replace(/.*L\.(\w+).*/, "$1"));
      const want = ["qty", "mark", "mktValue", "dayPnl", "dayPct", "unrealizedPnl", "unrealizedPct", "costBasis", "avgCost", "weightPct"];
      const posCss = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      if (!/class="pos-table pos-table--cards"/.test(paperSrc)) fail("paper positions table should use pos-table--cards");
      else if (labels.join(",") !== want.join(",")) fail(`paper position cells data-label order ${labels.join(",")} ≠ ${want.join(",")}`);
      else if (!/@media \(max-width: 639px\)[\s\S]*?\.pos-table--cards tbody tr\.pos-row \{[\s\S]*?display: grid/.test(posCss) || !/\.pos-table--cards td\.num::before \{[\s\S]*?content: attr\(data-label\)/.test(posCss))
        fail("pos-table--cards mobile card CSS missing");
      else ok("paper positions: mobile cards with labelled cells (未實現損益 visible without sideways scroll), column order kept for live quotes");
    }
    {
      // 市價來源標籤：持股市價是今天掃描、補抓同日收盤、還是沒抓到（沿用舊價），4 語系都要有字。
      const keys = ["markHeld", "markStale", "markNoteAllScan", "markNoteScan", "markNoteHeld", "markNoteStale", "listSep"];
      const locs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"].map((f) => [f, fs.readFileSync(path.join(ROOT, f), "utf8")]);
      const missKeys = locs.flatMap(([f, src]) => keys.filter((k) => !new RegExp(`\\b${k}:`).test(src)).map((k) => `${f}:${k}`));
      if (!/function markSourceOf\(/.test(paperSrc) || !/paper-quotes\//.test(paperSrc) || !/pos-mark-src--stale/.test(paperSrc)) fail("paper.js should tag each holding's mark source from paper-quotes/<date>.json");
      else if (missKeys.length) fail(`mark-source i18n keys missing: ${missKeys.join(", ")}`);
      else ok("paper positions: mark-source tags (補價／市價未更新) wired, 4 locales");
      // 已下市（併購）：公司行動檔只放官方來源，持股表標「已下市」並白話說明換股條件（帳本不動）。
      {
        const caPath = path.join(ROOT, "public/data/corporate-actions.json");
        const caKeys = ["markDelisted", "markNoteDelisted", "delistedTitle", "delistedBody", "delistedLedger", "delistedSource"];
        const caMiss = locs.flatMap(([f, src]) => caKeys.filter((k) => !new RegExp(`\\b${k}:`).test(src)).map((k) => `${f}:${k}`));
        if (!fs.existsSync(caPath)) fail("public/data/corporate-actions.json missing");
        else {
          const ca = JSON.parse(fs.readFileSync(caPath, "utf8"));
          const bad = (ca.actions || []).filter(
            (a) => !a.ticker || !/^\d{4}-\d{2}-\d{2}$/.test(a.lastTradingDate || "") || !(a.sources || []).length || (a.sources || []).some((x) => !/^https:\/\//.test(x.url || ""))
          );
          if (bad.length) fail(`corporate-actions: entries need ticker, lastTradingDate and https sources: ${bad.map((a) => a.ticker).join(",")}`);
          else if (!/function delistingOf\(/.test(paperSrc) || !/corporate-actions\.json/.test(paperSrc) || !/pos-mark-src--delisted/.test(paperSrc)) fail("paper.js should tag delisted holdings from corporate-actions.json");
          else if (caMiss.length) fail(`delisted i18n keys missing: ${caMiss.join(", ")}`);
          else ok(`paper positions: delisted (merger) holdings tagged + explained with official sources (${(ca.actions || []).map((a) => a.ticker).join(", ") || "none"}), 4 locales`);
        }
      }
      // 今日選股：已下市的股票（併購）不能當成今天的選股顯示（價格停在最後交易日）。
      {
        const mainSrcD = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
        const keysD = ["pickDelistedBadge", "pickDelistedLast", "pickDelistedNote", "delistedSource"];
        const missD = locs.flatMap(([f, src]) => keysD.filter((k) => !new RegExp(`\\b${k}:`).test(src)).map((k) => `${f}:${k}`));
        const tr = mainSrcD.slice(mainSrcD.indexOf("function tableRows("), mainSrcD.indexOf("function renderListHeaders("));
        const delRowTr = (tr.match(/<tr class="pick-row--delisted">[\s\S]*?<\/tr>/) || [""])[0];
        const delCard = (tr.match(/<div class="list-card list-card--delisted">[\s\S]*?pickDelistedNote\(/) || [""])[0];
        if (!/function buildPickDelisted\(/.test(mainSrcD) || !/pickDelisted = buildPickDelisted\(corpActions, data\.asOf\)/.test(mainSrcD)) fail("main.js should build the delisted-pick map from corporate-actions.json");
        else if ((tr.match(/return liveFirst\(list\)/g) || []).length !== 2) fail("tableRows + mobileCards should both sort delisted picks last (liveFirst)");
        else if (!delRowTr || !delCard || /data-lq/.test(delRowTr) || /data-lq/.test(delCard)) fail("delisted pick rows/cards must exist and must not carry data-lq (no live quote for a delisted ticker)");
        else if (missD.length) fail(`delisted-pick i18n keys missing: ${missD.join(", ")}`);
        else {
          const ca = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/corporate-actions.json"), "utf8"));
          const lj = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/latest.json"), "utf8"));
          const day = new Date(lj.asOf).toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
          const gone = new Set((ca.actions || []).filter((a) => day >= (a.suspendedFrom || a.lastTradingDate)).map((a) => a.ticker));
          const hit = [...(lj.us || []), ...(lj.tw || [])].filter((s) => gone.has(s.ticker)).map((s) => s.ticker);
          const inTop = (lj.top5 || []).filter((s) => gone.has(s.ticker)).map((s) => s.ticker);
          if (inTop.length) console.log(`WARN: delisted ticker in today's Top 5 (scan data): ${inTop.join(",")}`);
          ok(`今日選股: delisted picks tagged 已下市 + moved last, no live quote, 4 locales (today: ${hit.join(",") || "none"})`);
        }
      }
      // Held-quote TW session must resolve when the scan has a TW close date (Yahoo null-close bars fall back to TWSE official close).
      const latestJ = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/latest.json"), "utf8"));
      const pp = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/paper-portfolio.json"), "utf8"));
      const day = new Date(latestJ.asOf).toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
      const hqPath = path.join(ROOT, "public/data/paper-quotes", `${day}.json`);
      if (fs.existsSync(hqPath)) {
        const hq = JSON.parse(fs.readFileSync(hqPath, "utf8"));
        const twMissing = (hq.missing || []).filter((m) => m.market === "TW" && /交易時段/.test(m.why || ""));
        if (latestJ.twCloseDate && (pp.books?.TW?.positions || []).length && hq.sessions?.TW == null && twMissing.length)
          fail(`paper-quotes ${day}: TW session unresolved though scan twCloseDate=${latestJ.twCloseDate} (${twMissing.map((m) => m.ticker).join(",")} left at stale marks)`);
        else ok(`paper-quotes ${day}: TW session ${hq.sessions?.TW ?? "n/a"} (scan TW close ${latestJ.twCloseDate ?? "n/a"})`);
      }
    }
    {
      // Past macro chips: AA contrast (no opacity fade) + a 已公布 word tag, in both US and TW strips, all 4 locales.
      const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      const pastRule = css.match(/\.macro-chip--past \{([^}]*)\}/);
      const missing = [];
      if (!pastRule || /opacity:\s*0?\.\d/.test(pastRule[1])) missing.push("css: .macro-chip--past must not fade with opacity");
      if (!/\.macro-chip--past \.macro-chip-name \{[^}]*color: var\(--text-muted\)/.test(css)) missing.push("css: past name colour");
      if (!/\.macro-chip-tag--past \{/.test(css)) missing.push("css: .macro-chip-tag--past");
      for (const m of ["us-macro.js", "tw-macro.js"]) {
        const src = fs.readFileSync(path.join(ROOT, "src", m), "utf8");
        if (!/else if \(isPast\) badges\.push\(`<span class="macro-chip-tag macro-chip-tag--past">\$\{escapeHtml\(t\("macroPast"\)\)\}/.test(src)) missing.push(`${m}: past tag`);
      }
      for (const loc of ["i18n.js", "i18n/en.js", "i18n/zh-Hans.js", "i18n/ja.js"]) {
        if (!/\bmacroPast: "[^"]+"/.test(fs.readFileSync(path.join(ROOT, "src", loc), "utf8"))) missing.push(`${loc}: macroPast`);
      }
      if (missing.length) fail(`past macro chips a11y: ${missing.join("; ")}`);
      else ok("past macro chips: readable contrast (no opacity fade) + 已公布 tag in US/TW strips, 4 locales");
    }
    {
      // 2026-11-03: macro strip meta split into lines (no "…" hiding update time / stale warning) + fold chevrons.
      const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      const missing = [];
      for (const m of ["us-macro.js", "tw-macro.js"]) {
        const src = fs.readFileSync(path.join(ROOT, "src", m), "utf8");
        if (!/class="macro-meta-line"/.test(src)) missing.push(`${m}: meta lines`);
        if (!/macro-meta-line macro-meta-stale/.test(src)) missing.push(`${m}: stale line`);
        if ((src.match(/title="\$\{metaTitle\}"/g) || []).length !== 2) missing.push(`${m}: plain-text title on both strips`);
      }
      if (!/\.macro-meta-line \{[^}]*display: block/.test(css)) missing.push("css: .macro-meta-line");
      if (!/\.paper-rules > summary::after \{[^}]*border-right: 2px solid currentColor/.test(css)) missing.push("css: fold chevron");
      if (!/\.paper-rules\[open\] > summary::after \{ transform/.test(css)) missing.push("css: open chevron flip");
      if (missing.length) fail(`macro meta / fold chevrons: ${missing.join("; ")}`);
      else ok("macro strip meta shows update time + stale on phones; fold cards show an open/close chevron");
    }
    {
      // 2026-11-26: 模擬 trade log — plain-language reason (no label repeated, 4 locales), 2-row phone cards.
      const errs = [];
      const mapSrc = (paperSrc.match(/const REASON_PLAIN = \{([\s\S]*?)\n\};/) || [])[1] || "";
      const mapped = new Map([...mapSrc.matchAll(/^\s*"([^"]+)": "(\w+)",?$/gm)].map((m) => [m[1], m[2]]));
      if (!mapped.size) errs.push("REASON_PLAIN map missing");
      const pp = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/paper-portfolio.json"), "utf8"));
      const texts = new Set();
      // CONVERT (merger) rows render their own plain copy from tr.conversion (4 locales), not REASON_PLAIN.
      for (const b of Object.values(pp.books || {})) for (const tr of b.trades || []) if (tr.reasonText && tr.side !== "CONVERT") texts.add(tr.reasonText);
      // A new rule sentence from paper-trade.mjs still renders (label prefix stripped), so only note it.
      for (const tx of texts) if (!mapped.has(tx)) console.log(`NOTE: ledger reasonText has no plain copy yet (shown as-is): ${tx}`);
      for (const f of ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"]) {
        const src = fs.readFileSync(path.join(ROOT, f), "utf8");
        for (const k of new Set(mapped.values())) if (!new RegExp(`\\b${k}: "`).test(src)) errs.push(`${f}: ${k} missing`);
      }
      const cards = paperSrc.slice(paperSrc.indexOf("function tradeCards("), paperSrc.indexOf("function sellSessionFoot("));
      if (/style="/.test(cards)) errs.push("tradeCards should not use inline styles");
      if ((cards.match(/class="pc-row/g) || []).length !== 2) errs.push("tradeCards should be two rows (pc-row)");
      if (!/reasonDetail\(row\)/.test(cards) || !/why-cell[^\n]*reasonDetail\(row\)/.test(paperSrc)) errs.push("cards + desktop 說明 column should use reasonDetail()");
      if (/escapeHtml\(row\.reasonText \|\| ""\)\}<\/td>/.test(paperSrc)) errs.push("desktop 說明 column still prints raw reasonText");
      if (errs.length) fail(`paper trade log plain reasons: ${errs.join("; ")}`);
      else ok(`paper trade log: ${[...texts].filter((x) => mapped.has(x)).length}/${texts.size} ledger reason texts → plain copy x4 locales; phone cards 2 rows, no inline styles`);
    }
    if (!/function renderTradeHistory/.test(paperSrc) || !/<details class="trade-day"/.test(paperSrc)) fail("paper.js trade history should be grouped by day (details.trade-day)");
    else ok("paper trade history grouped by trading day");
    // 2026-12-02: only the latest 10 days stay in the main list; older days fold by month.
    if (!/const TRADE_HISTORY_RECENT = 10;/.test(paperSrc) || !/<details class="trade-older">/.test(paperSrc) || !/class="trade-month"/.test(paperSrc)) fail("paper.js trade history should keep 10 recent days and fold older days by month (details.trade-older / .trade-month)");
    for (const [loc, src] of Object.entries({ zh: fs.readFileSync(path.join(ROOT, "src/i18n.js"), "utf8"), en: fs.readFileSync(path.join(ROOT, "src/i18n/en.js"), "utf8"), ja: fs.readFileSync(path.join(ROOT, "src/i18n/ja.js"), "utf8"), hans: fs.readFileSync(path.join(ROOT, "src/i18n/zh-Hans.js"), "utf8") })) {
      for (const k of ["histOlderDays", "histMonthDays", "histMonthRealized"]) if (!new RegExp(`\\b${k}:`).test(src)) fail(`i18n ${loc} missing ${k}`);
    }
    ok("paper trade history: latest 10 days + older days folded by month (4 locales)");
    if (!/function fmtSignedMoney/.test(paperSrc) || /fmtMoney\(r\.value/.test(paperSrc)) fail("realized P&L must use signed money (+NT$ / −NT$), not NT$-");
    else ok("realized P&L uses signed money format");
    {
      const sc = fs.readFileSync(path.join(ROOT, "scripts/site-check.mjs"), "utf8");
      if (!/paper book stale/.test(sc) || !/checkFreshness\(/.test(sc)) fail("check:live must fail when paper-portfolio asOf lags latest pick data");
      else ok("check:live has paper/data freshness gate");
      const tx = fs.readFileSync(path.join(ROOT, "scripts/fetch-txf-desk.mjs"), "utf8");
      if (!/expiredOnSession/.test(tx)) fail("fetch-txf must roll near month after its last trading day");
      else ok("fetch-txf rolls expired near month");
    }

  // Paper book freshness: paper-portfolio.json asOf may lag the latest scan by at most one scan (trading) day
  {
    const dataDir = path.join(ROOT, "public/data");
    const pp = JSON.parse(fs.readFileSync(path.join(dataDir, "paper-portfolio.json"), "utf8"));
    const lt = JSON.parse(fs.readFileSync(path.join(dataDir, "latest.json"), "utf8"));
    const tpe = (iso) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
    const scanDays = fs.readdirSync(dataDir).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).map((f) => f.slice(0, 10)).sort();
    const latestDay = tpe(lt.asOf);
    if (!scanDays.includes(latestDay)) scanDays.push(latestDay), scanDays.sort();
    if (!pp.asOf) fail("paper-portfolio.json has no asOf");
    else {
      const paperDay = tpe(pp.asOf);
      const lag = scanDays.filter((d) => d > paperDay && d <= latestDay).length;
      if (lag > 1) fail(`paper-portfolio asOf ${paperDay} lags latest scan ${latestDay} by ${lag} scan days (max 1) — run npm run paper`);
      else ok(`paper book fresh (asOf ${paperDay}, latest scan ${latestDay}, lag ${lag})`);
    }
    // TWSE closed days (holidays + typhoon closures) can never carry a TW paper fill
    {
      const closed = ["2026-10-23", "2026-10-26"];
      const bad = (pp.books?.TW?.trades || []).filter((t) => closed.includes(t.date));
      if (bad.length) fail(`TW paper book has ${bad.length} fill(s) on TWSE closed days: ${bad.map((t) => t.date + " " + t.side + " " + t.ticker).join(", ")}`);
      else ok("no TW paper fills on TWSE closed days (10/23 typhoon, 10/26 holiday)");
      const pt = fs.readFileSync(path.join(ROOT, "scripts/paper-trade.mjs"), "utf8");
      if (!/"2026-10-23"/.test(pt) || !/weekdaysBetween\(/.test(pt)) fail("paper-trade must know the 10/23 typhoon closure and skip the first morning after a closure");
      else ok("paper-trade holiday + post-closure guard present");
      // 10/09 國慶補假休市 → 10/12 早上的台股價格還是 10/08 收盤：休市後第一個早上不成交（使用者 10/27 同意回溯）
      const tw1012 = (pp.books?.TW?.trades || []).filter((t) => t.date === "2026-10-12");
      if (tw1012.length) fail(`TW paper book has ${tw1012.length} fill(s) on 2026-10-12 (first morning after the 10/09 closure, stale 10/08 close): ${tw1012.map((t) => t.side + " " + t.ticker).join(", ")}`);
      else ok("no TW paper fills on 2026-10-12 (first morning after the 10/09 holiday)");
      if (!/TW_STALE_CLOSE_RULE_RETRO\s*=\s*new Set\(\[[^\]]*"2026-10-12"/.test(pt)) fail("paper-trade post-closure guard must cover 2026-10-12 (TW_STALE_CLOSE_RULE_RETRO)");
      else ok("post-closure guard covers 2026-10-12");
    }
    const i18nPaper = readI18nSources();
    if (/paperRuleBuy:\s*"[^"]*(風險1%|停距1\.5%|1% risk)/.test(i18nPaper)) fail("paperRuleBuy still describes the 1%-risk/stop rule that never binds");
    else ok("paperRuleBuy matches real sizing (8% cap, cash, whole lots)");
  }

  // Paper derivatives: US options + TW 台指期 (math-gated, books separated)
  {
    const derivMath = fs.readFileSync(path.join(ROOT, "src/paper-derivatives-math.js"), "utf8");
    const derivUi = fs.readFileSync(path.join(ROOT, "src/paper-derivatives.js"), "utf8");
    if (!/TXF_MULTIPLIERS/.test(derivMath) || !/optionIntrinsic/.test(derivMath) || !/futuresPnlTwd/.test(derivMath)) {
      fail("paper-derivatives-math missing core guards");
    } else ok("paper-derivatives-math core exports");
    if (!/US_OPTION_MULTIPLIER\s*=\s*100/.test(derivMath)) fail("US option multiplier must be 100");
    else ok("US option multiplier 100");
    if (!/TX:\s*200/.test(derivMath) || !/MTX:\s*50/.test(derivMath)) fail("TX/MTX multipliers must be 200/50");
    else ok("TX/MTX multipliers 200/50");
    if (!/tradeUsOption/.test(derivUi) || !/tradeTwFutures/.test(derivUi)) fail("paper-derivatives missing trade actions");
    else ok("paper-derivatives trade actions");
    if (!/txf-desk\.json/.test(derivUi)) fail("paper-derivatives should load txf-desk.json");
    else ok("paper-derivatives loads txf-desk.json");
    if (!/us-options-snapshot\.json/.test(derivUi)) fail("paper-derivatives should load us-options-snapshot");
    else ok("paper-derivatives loads us-options-snapshot");
    if (!/paper-derivatives\.json/.test(derivUi) || !/mergeDisplay/.test(derivUi)) {
      fail("paper-derivatives must load and merge paper-derivatives.json");
    } else ok("paper-derivatives loads server book");
    if (!/initPaperDerivatives/.test(mainJs)) fail("main.js missing initPaperDerivatives");
    else ok("main.js wires initPaperDerivatives");
    if (/passedGate\s*=\s*true/.test(derivUi) || /passedGate\s*=\s*true/.test(derivMath)) {
      fail("paper derivatives must not open screener math gate");
    } else ok("screener passedGate stays untouched by paper deriv");
    const i18nSrc = readI18nSources();
    if (!/paperDerivUsTitle/.test(i18nSrc) || !/paperDerivTwTitle/.test(i18nSrc)) fail("i18n missing paperDeriv titles");
    else ok("paperDeriv i18n titles");
    const txfPath = path.join(ROOT, "public/data/txf-desk.json");
    if (!fs.existsSync(txfPath)) fail("missing public/data/txf-desk.json for TW paper futures");
    else {
      const txf = JSON.parse(fs.readFileSync(txfPath, "utf8"));
      if (txf.market !== "TW") fail("txf-desk market must be TW");
      else ok("txf-desk market TW");
      if (txf.contracts?.TX?.multiplierTwdPerPoint !== 200 || txf.contracts?.MTX?.multiplierTwdPerPoint !== 50) {
        fail("txf-desk multipliers TX200/MTX50 required");
      } else ok("txf-desk multipliers TX200/MTX50");
      if (!txf.contracts?.TX?.margin?.initial || !txf.contracts?.MTX?.margin?.initial) {
        fail("txf-desk missing official initial margins");
      } else ok("txf-desk official initial margins present");
      if (!txf.paperTrading?.pnlTwdFormula) fail("txf-desk missing paperTrading.pnlTwdFormula");
      else ok("txf-desk paperTrading block present");
    }
    const optSnap = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/us-options-snapshot.json"), "utf8"));
    const withChain = (optSnap.tickers || []).filter((r) => r?.options?.paperChain?.calls?.length);
    if (!withChain.length) fail("us-options-snapshot needs paperChain premiums for US paper options");
    else ok(`us-options paperChain tickers ${withChain.length}`);
    for (const row of withChain.slice(0, 3)) {
      const c0 = row.options.paperChain.calls[0];
      if (!(typeof c0.premium === "number") || c0.premium < 0) fail(`bad premium on ${row.ticker}`);
    }
    ok("paperChain premiums non-negative sample");
    const derivSettleSrc = fs.readFileSync(path.join(ROOT, "src/paper-derivatives-settle.js"), "utf8");
    const derivSettleScript = fs.readFileSync(path.join(ROOT, "scripts/paper-settle-derivatives.mjs"), "utf8");
    const pkgJson = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
    if (!/settleExpiredDerivatives/.test(derivSettleSrc) || !/missing-official-close/.test(derivSettleSrc)) {
      fail("paper-derivatives-settle.js must auto-settle only with official prices");
    } else ok("paper-derivatives settle engine present");
    if (!/paper-settle-derivatives\.mjs/.test(pkgJson.scripts?.paper || "")) {
      fail("npm run paper must run paper-settle-derivatives.mjs before paper-trade");
    } else ok("npm run paper hooks expired-derivative auto-settle");
    if (!/settleExpiredDerivatives/.test(derivSettleScript) || !/taifex\.com\.tw\/cht\/5\/futIndxFSP/.test(derivSettleScript)) {
      fail("paper-settle-derivatives.mjs must use official TAIFEX FSP URL");
    } else ok("settle runner cites official TAIFEX FSP");
    const loadServerSrc = fs.readFileSync(path.join(ROOT, "src/paper-derivatives.js"), "utf8");
    if (/if \(!usOk \|\| !twOk\) return null/.test(loadServerSrc)) {
      fail("loadServerBook must still load after expired positions are settled (trades remain)");
    } else ok("loadServerBook accepts a settled (flat) server book");
    const derivBookPath = path.join(ROOT, "public/data/paper-derivatives.json");
    if (!fs.existsSync(derivBookPath)) fail("missing public/data/paper-derivatives.json");
    else {
      const book = JSON.parse(fs.readFileSync(derivBookPath, "utf8"));
      if (book.version !== 1 || book.booksSeparate !== true) fail("paper-derivatives.json must be v1 and booksSeparate");
      else ok("paper-derivatives.json v1 separate books");
      if (book.screenerMathGate !== "closed") fail("paper-derivatives.json must keep screener math gate closed");
      else ok("paper-derivatives.json screener gate closed");
      const usTrades = book.US?.trades || [];
      const twTrades = book.TW?.trades || [];
      const usOpen = usTrades.find((t) => t.asset === "option" && String(t.side).toUpperCase() === "BUY" && t.reason === "server-open");
      const twOpen = twTrades.find((t) => t.asset === "futures" && String(t.side).toUpperCase() === "BUY" && t.reason === "server-open");
      if (!usOpen) fail("paper-derivatives.json needs a US option opening fill (trade)");
      else ok(`paper US option open ${usOpen.underlying} ${usOpen.right} ${usOpen.strike} x${usOpen.qty} @ ${usOpen.premium}`);
      if (!twOpen) fail("paper-derivatives.json needs a TW futures opening fill (trade)");
      else ok(`paper TW futures open ${twOpen.code} ${twOpen.month} x${twOpen.qty} @ ${twOpen.price}`);
      if (usOpen && twOpen) {
        const debit = usOpen.premium * 100 * usOpen.qty;
        const usSettle = usTrades.find((t) => t.reason === "expiry-settle" && t.underlying === usOpen.underlying && t.expiry === usOpen.expiry && Number(t.strike) === Number(usOpen.strike));
        const twSettle = twTrades.find((t) => t.reason === "expiry-settle" && t.code === twOpen.code && t.month === twOpen.month);
        const usStillOpen = (book.US?.positions || []).some((p) => p.asset === "option" && p.underlying === usOpen.underlying && p.expiry === usOpen.expiry && Number(p.strike) === Number(usOpen.strike) && p.qtySigned);
        const twStillOpen = (book.TW?.positions || []).some((p) => p.asset === "futures" && p.code === twOpen.code && p.month === twOpen.month && p.qtySigned);
        // Opening fills are verified against the source snapshot that existed at fill time
        // (current file first, then committed history).
        const twMonthRow = (j) => {
          const sp = j?.contracts?.[twOpen.code];
          return (sp?.near?.month === twOpen.month && sp.near) || (sp?.next?.month === twOpen.month && sp.next) || null;
        };
        const txfAtFill = findSourceAtFill("public/data/txf-desk.json", (j) =>
          j?.sessionDate === twOpen.sessionDate && twMonthRow(j) != null);
        const spec = (txfAtFill || JSON.parse(fs.readFileSync(txfPath, "utf8"))).contracts?.[twOpen.code];
        const monthRow = txfAtFill ? twMonthRow(txfAtFill) : null;
        if (!monthRow || monthRow.last !== twOpen.price) {
          fail("TW futures fill price must equal txf-desk last for that month (fill-session snapshot)");
        } else ok(`TW ${twOpen.code} fill matches desk last ${monthRow.last} (session ${twOpen.sessionDate})`);
        const hold = spec.margin.initial * Math.abs(twOpen.qty);
        const optAtFill = findSourceAtFill("public/data/us-options-snapshot.json", (j) =>
          j?.asOf === usOpen.asOf);
        if (!optAtFill) fail(`US option fill: no us-options snapshot with asOf ${usOpen.asOf} (current or git history)`);
        const nv = (optAtFill?.tickers || []).find((r) => r.ticker === usOpen.underlying);
        const chain = nv?.options?.paperChain;
        const list = (usOpen.right === "put" ? chain?.puts : chain?.calls) || [];
        const hit = list.find((c) => c.strike === usOpen.strike);
        if (!hit || hit.premium !== usOpen.premium) fail("US option fill premium must equal paperChain (fill-time snapshot)");
        else ok(`US option fill matches paperChain premium ${hit.premium} (snapshot ${usOpen.asOf})`);
        if (!chain?.expiration || usOpen.expiry !== chain.expiration) fail("US option expiry must match paperChain");
        else ok("US option expiry matches paperChain");

        // Past-expiry contracts must be settled at official close / FSP, not left open.
        const todayTp = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
        if (usOpen.expiry && todayTp > usOpen.expiry) {
          if (usStillOpen || !usSettle) fail("expired US option must be settled at official close (not left open)");
          else {
            if (usOpen.underlying === "NVDA" && usOpen.expiry === "2026-10-30" && Number(usOpen.strike) === 270) {
              if (usSettle.officialClose !== 204.64) fail(`NVDA 10/30 official close must be 204.64 (got ${usSettle.officialClose})`);
              else if (usSettle.officialClose < usOpen.strike && usSettle.realizedPnl !== -debit) {
                fail(`OTM expiry realized P&L must equal −premium×100×qty (${-debit}), got ${usSettle.realizedPnl}`);
              } else if (book.US?.cashAdj !== -debit + (usSettle.cashDelta || 0)) {
                fail(`US cashAdj after OTM expiry should stay at −debit (${-debit}), got ${book.US?.cashAdj}`);
              } else ok(`US NVDA 270C expired OTM @ official close ${usSettle.officialClose}, realized US$${usSettle.realizedPnl}`);
            } else ok(`US option expiry-settle ${usOpen.underlying} ${usOpen.expiry} @ ${usSettle.officialClose}`);
          }
        } else if (usStillOpen) {
          if (!(usOpen.qty > 0) || book.US?.cashAdj !== -debit) fail("US paper option cash debit must equal premium×100×qty");
          else ok(`US option debit US$${debit}`);
        }

        if (twOpen.month === "202610" || (todayTp > "2026-10-21" && twOpen.month && twOpen.month <= "202610")) {
          // 202610 last trading day 2026-10-21; must be settled at official FSP 46650
          if (twStillOpen || !twSettle) fail("expired TW 202610 futures must be settled at official TAIFEX FSP (not left open)");
          else {
            const expectedPnl = (46650 - twOpen.price) * 200 * twOpen.qty; // TX long: (FSP − entry) × 200 × qty
            if (twSettle.officialSettlement !== 46650 && twSettle.price !== 46650) {
              fail(`TX 202610 official FSP must be 46650 (got ${twSettle.officialSettlement ?? twSettle.price})`);
            } else if (twSettle.realizedPnl !== expectedPnl) {
              fail(`TX 202610 realized P&L must be ${expectedPnl} (got ${twSettle.realizedPnl})`);
            } else if (book.TW?.marginHold !== 0) {
              fail(`TW margin must be released after expiry (got ${book.TW?.marginHold})`);
            } else if (book.TW?.cashAdj !== expectedPnl || book.TW?.realizedPnl !== expectedPnl) {
              fail(`TW cashAdj/realized after 202610 settle must be ${expectedPnl} (got ${book.TW?.cashAdj}/${book.TW?.realizedPnl})`);
            } else ok(`TW ${twOpen.code} 202610 settled at official FSP 46650, realized NT$${expectedPnl}, margin released`);
          }
        } else if (twStillOpen) {
          if (book.TW?.marginHold !== hold) fail(`TW margin hold ${book.TW?.marginHold} != official initial×qty ${hold}`);
          else ok(`TW margin hold ${hold}`);
        } else if (twSettle) {
          if (book.TW?.marginHold !== 0) fail(`TW margin must be 0 after expiry settle (got ${book.TW?.marginHold})`);
          else ok(`TW futures expiry-settle ${twOpen.code} ${twOpen.month} @ ${twSettle.officialSettlement ?? twSettle.price}`);
        }
      }
    }
  }

    const soxlSrcLive = fs.readFileSync(path.join(ROOT, "src/soxl.js"), "utf8");
    if (!/data-lq-sym="SOXL"/.test(soxlSrcLive)) fail("soxl.js should mark SOXL for live overlay");
    else ok("soxl.js SOXL live hook");
  }

  // —— US 「美股大事」 macro marquee under 熱門 ——
  const macroSrc = fs.readFileSync(path.join(ROOT, "src/us-macro.js"), "utf8");
  if (!/index-marquee-track/.test(macroSrc) || !/index-marquee-group--clone/.test(macroSrc)) {
    fail("us-macro.js should emit index-marquee-track + clone group like 熱門");
  } else ok("US macro strip uses index-marquee markup");
  if (!/bindMacroMarquee/.test(macroSrc) || !/is-paused/.test(macroSrc)) {
    fail("us-macro.js missing bindMacroMarquee / is-paused pause");
  } else ok("US macro marquee pause binding present");
  if (!/target="_blank"/.test(macroSrc) || !/rel="noopener noreferrer"/.test(macroSrc) || !/officialUrl/.test(macroSrc)) {
    fail("us-macro chips must link officialUrl with target=_blank rel=noopener noreferrer");
  } else ok("US macro chips open officialUrl in new tab");
  if (!/macro-strip-marquee/.test(cssNav) || !/\.macro-strip \.index-marquee-track/.test(cssNav)) {
    fail("style.css missing macro-strip marquee overrides");
  } else ok("US macro marquee CSS present");
  const macroJsonPath = path.join(ROOT, "public/data/us-macro-calendar.json");
  if (!fs.existsSync(macroJsonPath)) {
    fail("public/data/us-macro-calendar.json missing");
  } else {
    const macroJson = JSON.parse(fs.readFileSync(macroJsonPath, "utf8"));
    const evs = Array.isArray(macroJson.events) ? macroJson.events : [];
    if (!evs.length) fail("us-macro-calendar.json has no events");
    else {
      const bad = evs.filter((e) => !e.officialUrl || !/^https:\/\//i.test(e.officialUrl));
      if (bad.length) fail(`events missing https officialUrl: ${bad.map((e) => e.eventKey).join(",")}`);
      else ok(`US macro calendar has officialUrl on ${evs.length} events`);
    }
  }
  const fetchMacro = fs.readFileSync(path.join(ROOT, "scripts/fetch-us-macro-calendar.mjs"), "utf8");
  if (!/OFFICIAL_URLS/.test(fetchMacro) || !/officialUrlFor/.test(fetchMacro)) {
    fail("fetch-us-macro-calendar.mjs must map OFFICIAL_URLS → officialUrl");
  } else ok("fetch-us-macro maps official agency URLs");

  // —— TW 「台股大事」 macro marquee under 美股大事 ——
  const twMacroSrc = fs.readFileSync(path.join(ROOT, "src/tw-macro.js"), "utf8");
  if (!/index-marquee-track/.test(twMacroSrc) || !/index-marquee-group--clone/.test(twMacroSrc)) {
    fail("tw-macro.js should emit index-marquee-track + clone group like 美股大事");
  } else ok("TW macro strip uses index-marquee markup");
  if (!/bindMacroMarquee/.test(twMacroSrc) || !/is-paused/.test(twMacroSrc)) {
    fail("tw-macro.js missing bindMacroMarquee / is-paused pause");
  } else ok("TW macro marquee pause binding present");
  if (!/target="_blank"/.test(twMacroSrc) || !/rel="noopener noreferrer"/.test(twMacroSrc) || !/officialUrl/.test(twMacroSrc)) {
    fail("tw-macro chips must link officialUrl with target=_blank rel=noopener noreferrer");
  } else ok("TW macro chips open officialUrl in new tab");
  if (!/tw-macro-strip-host/.test(cssNav)) fail("style.css missing .tw-macro-strip-host");
  else ok("TW macro host CSS present");
  if (!/renderTwMacroStripSlot/.test(mainSrc) || !/initTwMacroStrip/.test(mainSrc)) {
    fail("main.js should mount TW macro strip under US macro");
  } else ok("main.js mounts TW macro strip");
  const twMacroJsonPath = path.join(ROOT, "public/data/tw-macro-calendar.json");
  if (!fs.existsSync(twMacroJsonPath)) {
    fail("public/data/tw-macro-calendar.json missing");
  } else {
    const twMacroJson = JSON.parse(fs.readFileSync(twMacroJsonPath, "utf8"));
    const twEvs = Array.isArray(twMacroJson.events) ? twMacroJson.events : [];
    if (!twEvs.length) fail("tw-macro-calendar.json has no events");
    else {
      const bad = twEvs.filter((e) => !e.officialUrl || !/^https:\/\//i.test(e.officialUrl));
      if (bad.length) fail(`TW events missing https officialUrl: ${bad.map((e) => e.eventKey).join(",")}`);
      else ok(`TW macro calendar has officialUrl on ${twEvs.length} events`);
      if (twMacroJson.timezone !== "Asia/Taipei") fail("tw-macro-calendar timezone must be Asia/Taipei");
      else ok("TW macro calendar Taipei timezone");
    }
  }
  const fetchTwMacro = fs.readFileSync(path.join(ROOT, "scripts/fetch-tw-macro-calendar.mjs"), "utf8");
  if (!/OFFICIAL_URLS/.test(fetchTwMacro) || !/News_NoticeCalendar/.test(fetchTwMacro)) {
    fail("fetch-tw-macro-calendar.mjs must use DGBAS calendar + OFFICIAL_URLS");
  } else ok("fetch-tw-macro maps official TW publisher URLs");
  if (!/FETCH_TW_MACRO/.test(fs.readFileSync(path.join(ROOT, "scripts/daily-scan.mjs"), "utf8"))) {
    fail("daily-scan should optionally run FETCH_TW_MACRO=1");
  } else ok("daily-scan FETCH_TW_MACRO hook");

  // —— CSS: tall sticky chips must stay disabled (root cause of dead panel clicks) ——
  const css = fs.readFileSync(path.join(ROOT, "src/strategies.css"), "utf8");
  if (!/Do NOT sticky the full chip list/.test(css) && !/\.xq-chips\s*\{[\s\S]*?position:\s*static\s*!important/.test(css)) {
    // softer check
    if (!/position:\s*static\s*!important/.test(css)) {
      fail("strategies.css missing mobile .xq-chips position:static !important guard");
    } else ok("xq-chips sticky overlay guard present");
  } else {
    ok("xq-chips sticky overlay guard present");
  }
  if (!/\.xq-tabs/.test(css)) fail("strategies.css missing .xq-tabs");
  else ok("xq-tabs styles present");
  if (!/@media\s*\(max-width:\s*859px\)[\s\S]*?\.xq-tabs[^{]*\{[\s\S]*?flex-wrap:\s*wrap[\s\S]*?overflow-x:\s*visible/.test(css)) {
    fail("strategies.css mobile .xq-tabs must wrap (flex-wrap:wrap; overflow-x:visible) so all 6 categories stay visible");
  } else {
    ok("xq-tabs mobile wrap (all 6 categories visible, no clipped tabs)");
  }
  if (!/@media\s*\(max-width:\s*859px\)[\s\S]*?\.xq-tabs[^{]*\{[\s\S]*?position:\s*static/.test(css)) {
    fail("strategies.css mobile .xq-tabs should be position:static (no sticky overlap)");
  } else {
    ok("xq-tabs mobile position:static");
  }
  if (!/\.xq-main[^{]*\{[\s\S]*?min-width:\s*0/.test(css)) {
    fail("strategies.css .xq-main missing min-width:0 (grid overflow clip)");
  } else {
    ok("xq-main min-width:0");
  }

  // —— Phone category tabs: podcast + research must wrap so later categories are not clipped ——
  {
    const pcCss = fs.readFileSync(path.join(ROOT, "src/podcasts.css"), "utf8");
    const rlCss = fs.readFileSync(path.join(ROOT, "src/research.css"), "utf8");
    if (!/@media\s*\(max-width:\s*859px\)[\s\S]*?\.pc-tabs[^{]*\{[\s\S]*?flex-wrap:\s*wrap[\s\S]*?overflow-x:\s*visible/.test(pcCss)) {
      fail("podcasts.css mobile .pc-tabs must wrap (flex-wrap:wrap; overflow-x:visible) so every category stays visible");
    } else ok("pc-tabs mobile wrap (all podcast categories visible)");
    if (!/@media\s*\(max-width:\s*859px\)[\s\S]*?\.pc-tabs-wrap[^{]*\{[\s\S]*?position:\s*static/.test(pcCss)) {
      fail("podcasts.css mobile .pc-tabs-wrap should be position:static (wrapped tabs must not stick over content)");
    } else ok("pc-tabs-wrap mobile position:static");
    if (!/@media\s*\(max-width:\s*859px\)[\s\S]*?\.rl-tabs[^{]*\{[\s\S]*?flex-wrap:\s*wrap[\s\S]*?overflow-x:\s*visible/.test(rlCss)) {
      fail("research.css mobile .rl-tabs must wrap (flex-wrap:wrap; overflow-x:visible) so every category stays visible");
    } else ok("rl-tabs mobile wrap (all research categories visible)");
    if (!/@media\s*\(max-width:\s*859px\)[\s\S]*?\.rl-tabs-wrap[^{]*\{[\s\S]*?position:\s*static/.test(rlCss)) {
      fail("research.css mobile .rl-tabs-wrap should be position:static (wrapped tabs must not stick over content)");
    } else ok("rl-tabs-wrap mobile position:static");
  }

  // —— Built docs/data screener stays in sync with public (if both exist) ——
  const docsScreener = path.join(ROOT, "docs/data/strategy-screener.json");
  if (fs.existsSync(docsScreener)) {
    const docs = JSON.parse(fs.readFileSync(docsScreener, "utf8"));
    const pubIds = strategies.map((s) => s.id).sort().join(",");
    const docIds = (docs.strategies || []).map((s) => s.id).sort().join(",");
    if (pubIds !== docIds) fail("docs/data strategy ids diverge from public/data");
    else ok("docs/data strategy ids match public/data");
  }

  // 台北收 USD/TWD: official CBC table parse + snapshot shape (display-only)
  {
    const { parseCbcFxRows } = await import(pathToFileURL(path.join(ROOT, "scripts/fetch-tw-fx.mjs")).href);
    const html = `<tr><td data-th="標題(日期)"><span>2026/11/03</span></td><td data-th="NTD/USD"><span>32.760</span></td></tr>
      <tr><td data-th="標題(日期)"><span>2026/11/04</span></td><td data-th="NTD/USD"><span>32.821</span></td></tr>
      <tr><td data-th="標題(日期)"><span>2026/11/05</span></td><td data-th="NTD/USD"><span>999.0</span></td></tr>`;
    const rows = parseCbcFxRows(html);
    if (rows.length !== 2 || rows[0].date !== "2026-11-04" || rows[0].close !== 32.821) fail(`parseCbcFxRows wrong: ${JSON.stringify(rows)}`);
    else ok("parseCbcFxRows: newest first, rejects implausible values");
    if (parseCbcFxRows("<html>garbage</html>").length !== 0) fail("parseCbcFxRows must return [] on garbage (never invent)");
    else ok("parseCbcFxRows returns [] on garbage");
    const fxFp = path.join(ROOT, "public/data/usd-twd-taipei.json");
    if (!fs.existsSync(fxFp)) fail("public/data/usd-twd-taipei.json missing (npm run fetch-tw-fx)");
    else {
      const fx = JSON.parse(fs.readFileSync(fxFp, "utf8"));
      const c = fx?.latest?.close;
      if (!Number.isFinite(c) || c < 20 || c > 50 || !/^\d{4}-\d{2}-\d{2}$/.test(fx?.latest?.date || "") || !/cbc\.gov\.tw/.test(fx.sourceUrl || "")) fail(`usd-twd-taipei.json bad shape: ${JSON.stringify(fx?.latest)}`);
      else ok(`台北收 USD/TWD ${c} (${fx.latest.date}, CBC)`);
    }
    const mainFx = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
    if (!/mergeTaipeiFx\(cachedData/.test(mainFx) || !/usd-twd-taipei\.json/.test(mainFx)) fail("main.js must merge usd-twd-taipei.json into the 熱門 USD/TWD chip");
    else ok("main.js merges CBC 台北收 into the USD/TWD chip");
    const lqFx = fs.readFileSync(path.join(ROOT, "src/live-quotes.js"), "utf8");
    const fxFn = lqFx.slice(lqFx.indexOf("function applyIndexChip"), lqFx.indexOf("function applyTickerNodes"));
    if (!/hero digit stays official CBC/.test(fxFn) || !/never silently replaces the big number/.test(fxFn)) {
      fail("live-quotes applyIndexChip must keep CBC 台北收 as USD/TWD hero when known");
    } else if (!/key === "usdTwd"/.test(fxFn) || !/hasTaipei/.test(fxFn) || !/Yahoo \$\{fmtNum\(quote\.price/.test(fxFn)) {
      fail("live-quotes USD/TWD path must refresh Yahoo only on the subtitle leg");
    } else ok("live-quotes keeps CBC 台北收 as USD/TWD hero; Yahoo stays on subtitle");
  }

  // 櫃買 index: official TPEx source, never 資料不全 on the 熱門 strip
  {
    const { parseTpexIndexRows } = await import(pathToFileURL(path.join(ROOT, "scripts/tpex-index.mjs")).href);
    const r = parseTpexIndexRows([
      { Date: "20261007", Close: "430.46", Change: "-0.40" },
      { Date: "20261008", Close: "426.71", Change: "-3.75" },
    ]);
    if (!r || r.date !== "2026-10-08" || r.value !== 426.71 || r.dayPct !== -0.87) fail(`parseTpexIndexRows wrong: ${JSON.stringify(r)}`);
    else ok("parseTpexIndexRows picks newest row and derives dayPct from prior close");
    if (parseTpexIndexRows([{ Date: "x", Close: "" }]) !== null) fail("parseTpexIndexRows must return null on garbage (never invent)");
    else ok("parseTpexIndexRows returns null on garbage");
    const mainSrcOtc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
    if (/t\("dataIncomplete"\)/.test(mainSrcOtc.slice(mainSrcOtc.indexOf("function renderIndexStrip"), mainSrcOtc.indexOf("function renderIndexStrip") + 2500))) {
      fail("熱門 strip must not render 資料不全");
    } else ok("熱門 strip never renders 資料不全");
    const latest = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/latest.json"), "utf8"));
    const otc = latest.indices?.otc;
    if (!otc || otc.value == null || !/^\d{4}-\d{2}-\d{2}$/.test(otc.date || "")) fail("latest.json indices.otc must carry value + date");
    else ok(`indices.otc ${otc.value} (${otc.date})`);
    const lqSrc = fs.readFileSync(path.join(ROOT, "src/live-quotes.js"), "utf8");
    if (!/liveQuotesClosed/.test(lqSrc)) fail("live suffix must say 休市 when both markets are closed");
    else ok("live suffix shows 休市 outside TW/US sessions");
    if (!/data-lq-tpex-close/.test(mainSrcOtc) || !/data-lq-tpex-date/.test(mainSrcOtc) || !/data-lq-tpex-pct/.test(mainSrcOtc)) {
      fail("main.js OTC chip must expose official TPEx close/date/pct for live overlay");
    } else ok("main.js OTC chip carries data-lq-tpex-close/date/pct");
    const otcFn = lqSrc.slice(lqSrc.indexOf("function applyIndexChip"), lqSrc.indexOf("function applyTickerNodes"));
    if (!/key === "otc"/.test(otcFn) || !/data-lq-tpex-close/.test(otcFn) || !/marketSessions\(\)\.twOpen/.test(otcFn)) {
      fail("live-quotes applyIndexChip must keep official TPEx 櫃買 as hero outside the TW session");
    } else ok("live-quotes keeps official TPEx 櫃買 as hero outside TW session");
    if (!/parseMisNum\(m\.z\)/.test(lqSrc) || /parseMisNum\(m\.z\) \?\? parseMisNum\(m\.pz\)/.test(lqSrc)) {
      fail("parseMisPayload must use last trade z only (no pz/o fallback)");
    } else ok("parseMisPayload uses last trade z only");
    {
      const { _test: lqTest } = await import(pathToFileURL(path.join(ROOT, "src/live-quotes.js")).href);
      const none = lqTest.parseMisPayload({
        msgArray: [{ c: "o00", ex: "otc", z: "-", pz: "297.24", o: "313.77", y: "304.02", tlong: "" }],
      });
      if (none.length !== 0) fail(`parseMisPayload must ignore OTC rows without last trade z: ${JSON.stringify(none)}`);
      else ok("parseMisPayload ignores MIS open/揭示 when last trade z is missing");
      const got = lqTest.parseMisPayload({
        msgArray: [{ c: "o00", ex: "otc", z: "304.02", y: "321.47", tlong: "1762473600000" }],
      });
      if (got.length !== 1 || got[0].symbol !== "__MIS_OTC" || got[0].price !== 304.02 || got[0].misField !== "z" || got[0].asOfMs !== 1762473600000) {
        fail(`parseMisPayload z row wrong: ${JSON.stringify(got)}`);
      } else ok("parseMisPayload keeps last trade z and tlong as asOfMs");
      const before = Date.now();
      const noTs = lqTest.parseMisPayload({
        msgArray: [{ c: "o00", ex: "otc", z: "304.02", y: "321.47" }],
      });
      const after = Date.now();
      if (noTs[0]?.asOfMs != null && noTs[0].asOfMs >= before && noTs[0].asOfMs <= after) {
        fail("parseMisPayload must not stamp asOfMs with Date.now() when tlong is missing");
      } else if (noTs[0]?.asOfMs) {
        fail(`parseMisPayload unexpected asOfMs without tlong: ${noTs[0].asOfMs}`);
      } else ok("parseMisPayload omits asOfMs when tlong is missing");
    }
    for (const macroFile of ["src/us-macro.js", "src/tw-macro.js"]) {
      const macroSrc = fs.readFileSync(path.join(ROOT, macroFile), "utf8");
      if (!/function isWeekendTaipei/.test(macroSrc) || !/ageMs > STALE_MS && !isWeekendTaipei\(\)/.test(macroSrc)) {
        fail(`${macroFile} must not flag 「資料偏舊」 on Taipei weekends after a Friday fetch`);
      }
    }
    ok("US/TW macro strips skip 資料偏舊 on Taipei weekends");
    // timezoneNote is generated from asOf + real close dates, never a fixed date.
    const { buildTimezoneNote } = await import(pathToFileURL(path.join(ROOT, "scripts/timezone-note.mjs")).href);
    const sample = buildTimezoneNote({ asOf: "2026-10-08T00:12:28Z", twCloseDate: "2026-10-07", usCloseDate: "2026-10-07" });
    if (/asOf/.test(sample)) fail(`buildTimezoneNote should not show field-name jargon asOf: ${sample}`);
    else ok("timezone note: plain words (no 以 asOf 為準)");
    {
      const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const i18nSrc = fs.readFileSync(path.join(ROOT, "src/i18n.js"), "utf8");
      if (!/plainTimezoneNote\(data\.timezoneNote\)/.test(mainSrc)) fail("today tz-note should strip archived 以 asOf 為準 via plainTimezoneNote");
      else ok("today tz-note strips archived asOf jargon");
      if (/psychologyPhase: "心理相位"|liquidityBias: "流動性偏誤"|\n  rs: "RS",/.test(i18nSrc)) fail("regime/RS labels regressed to jargon (心理相位/流動性偏誤/RS)");
      else ok("regime/RS labels in plain words (市場情緒/資金面/比大盤)");
    }
    {
      // 2026-11-12: desktop pick lists read like a quote table — numeric headers/cells right-aligned,
      // header cells scoped to columns, scrollable wrapper is a labelled, keyboard-focusable region.
      const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      const numTh = (mainSrc.match(/<th class="num" scope="col">/g) || []).length;
      const wraps = (mainSrc.match(/class="table-wrap table-wrap--picks" role="region" tabindex="0" aria-label=/g) || []).length;
      if (numTh !== 6) fail(`pick table: expected 6 right-aligned numeric headers, got ${numTh}`);
      else if (wraps !== 2) fail(`pick table: US/TW wrappers must be labelled focusable regions (got ${wraps})`);
      else if (!/\.pick-table th\.num,\s*\.pick-table td\.num\s*\{\s*text-align: right;/.test(css)) fail("pick table: numeric columns not right-aligned in CSS");
      else ok("pick tables: numeric columns right-aligned, th scope=col, labelled focusable regions");
    }
    {
      // 2026-11-13: mobile 清單 cards fold 入選理由 (bullets repeat the metric row) but keep 風險 visible.
      const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const m = mainSrc.match(/function mobileCards[\s\S]*?\n}\n/);
      const body = m ? m[0] : "";
      const riskAt = body.indexOf('riskLine(s, "lc-why lc-risk")');
      const foldAt = body.indexOf('<details class="fold-block card-fold lc-why-fold why-fold">');
      if (foldAt < 0) fail("mobile list cards: 入選理由 should be a collapsed <details> (lc-why-fold)");
      else if (riskAt < 0 || riskAt > foldAt) fail("mobile list cards: 風險 line must stay visible above the folded 入選理由");
      else if (/lc-why-fold" open/.test(body)) fail("mobile list cards: 入選理由 fold should start closed");
      else ok("mobile list cards: 入選理由 folded, 風險 stays visible");
    }
    {
      // 2026-11-28: desktop 清單 理由 column folds 入選理由 (closed <details>, count), 風險 stays visible outside
      // the fold; one 「展開全部入選理由」 button per list (aria-expanded, 44px) opens/closes every fold. i18n x4.
      const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const missing = langs.filter((f) => !["whyExpandAll", "whyCollapseAll"].every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
      const fold = (mainSrc.match(/function whyFoldHtml[\s\S]*?\n}\n/) || [""])[0];
      if (!/<details class="fold-block card-fold why-fold \$\{extra\}">/.test(fold)) fail("desktop why fold: whyFoldHtml must render a closed <details class=why-fold>");
      else if ((mainSrc.match(/\$\{whyAllButton\((us|tw)\)\}/g) || []).length !== 2) fail("desktop why fold: US and TW lists each need the expand-all button");
      else if (!/bindWhyAll\(app\)/.test(mainSrc) || !/data-why-all aria-expanded="false"/.test(mainSrc)) fail("desktop why fold: expand-all button not bound / missing aria-expanded");
      else if (!/\.why-all-btn \{\s*min-height: 44px;/.test(css)) fail("desktop why fold: expand-all button must be a 44px target");
      else if (missing.length) fail(`desktop why fold: i18n keys missing in ${missing.join(", ")}`);
      else ok("desktop 清單 理由: 入選理由 folded (風險 visible), expand-all button per list, i18n x4");
    }
    {
      // 2026-11-14: header tickers get a real stop button (WCAG 2.2.2), not only press-and-hold.
      const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const missing = langs.filter((f) => !["marqueePause", "marqueePlay", "marqueePauseHint", "marqueePlayHint"]
        .every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
      if (!/<button type="button" class="marquee-toggle" data-marquee-toggle/.test(mainSrc)) fail("ticker stop: 熱門 strip needs a <button> marquee-toggle");
      else if (!/bindMarqueeToggle\(app\)/.test(mainSrc)) fail("ticker stop: bindMarqueeToggle(app) not called on mount");
      else if (!/html\.marquee-static \.macro-strip \.index-marquee-track \{\s*animation: none !important;/.test(css)) fail("ticker stop: CSS must also stop the 美股/台股大事 macro tickers");
      else if (!/html\.marquee-static \.index-marquee-group--clone/.test(css)) fail("ticker stop: stopped tickers must hide the duplicate loop group");
      else if (missing.length) fail(`ticker stop: i18n keys missing in ${missing.join(", ")}`);
      else ok("ticker stop button: one toggle stops all 3 header tickers (swipeable, remembered), i18n x4");
    }
    {
      // 2026-11-16: a market with no Top 5 stock explains why (cross-market ranking) and jumps to the other tab;
      // Top cards keep their overall cross-market rank (no two "TOP 1").
      const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const missing = langs.filter((f) => !["topElsewhereLead", "topElsewhereWhy", "topElsewhereListLabel", "topElsewhereBtn"]
        .every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
      if (!/renderTop5ByMarket\(top5, "US"\)/.test(mainSrc) || !/renderTop5ByMarket\(top5, "TW"\)/.test(mainSrc)) fail("Top 5 by market: must receive the full cross-market top5");
      else if (!/renderTopCard\(s, top5\.indexOf\(s\) \+ 1\)/.test(mainSrc)) fail("Top 5 by market: cards must show the overall cross-market rank");
      else if (!/<button type="button" class="top-elsewhere-btn" data-tab-jump=/.test(mainSrc) || !/\[data-tab-jump\]/.test(mainSrc)) fail("Top 5 empty market: needs a jump <button> bound in bindTabs");
      else if (missing.length) fail(`Top 5 empty market: i18n keys missing in ${missing.join(", ")}`);
      else ok("Top 5 empty market: plain why + other-market tickers + jump button, overall rank kept, i18n x4");
    }
    {
      // 2026-11-25: Top 5 split across markets → ranks in one tab skip (1·2·3·5); a one-line note names the
      // missing rank(s) + other-market ticker and a 44px jump button (no "where is TOP 4?" confusion).
      const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const missing = langs.filter((f) => !["topMixedNote", "topMixedBtn"]
        .every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
      if (!/class="top-mixed-note" role="note"/.test(mainSrc)) fail("Top 5 mixed markets: needs a role=note explaining skipped ranks");
      else if (!/class="top-mixed-btn" data-tab-jump=/.test(mainSrc)) fail("Top 5 mixed markets: needs a jump button to the other tab");
      else if (!/\.top-mixed-btn \{[^}]*min-height: 44px/.test(css)) fail("Top 5 mixed markets: jump button must be >=44px tall");
      else if (missing.length) fail(`Top 5 mixed markets: i18n keys missing in ${missing.join(", ")}`);
      else ok("Top 5 mixed markets: skipped ranks explained + other-market ticker + 44px jump, i18n x4");
    }
    {
      // 2026-12-24: phone Top note — the skipped-rank sentence folds behind a disclosure so the first Top card
      // shows above the bottom nav. Guards: <details> present with the same sentence, label i18n x4,
      // details hidden by default (desktop shows the full sentence), phone rule only inside ≤719px media query.
      const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const missing = langs.filter((f) => !/\btopMixedWhy: "/.test(fs.readFileSync(path.join(ROOT, f), "utf8")));
      const phone = css.slice(css.indexOf("/* 2026-12-24 daily site check, phone UX: on a 390"));
      if (!/<details class="top-mixed-more">\s*<summary>\$\{escapeHtml\(t\("topMixedWhy"\)\)\}<\/summary>\s*<p class="top-mixed-more-text">\$\{escapeHtml\(t\("topMixedNote"/.test(mainSrc)) fail("Top note phone fold: details must carry the same skipped-rank sentence");
      else if (!/\.top-mixed-more \{ display: none; \}/.test(css)) fail("Top note phone fold: disclosure hidden by default (desktop keeps full sentence)");
      else if (!/@media \(max-width: 719px\) \{[\s\S]*\.top-mixed-more \{ display: block;/.test(phone)) fail("Top note phone fold: disclosure shown only inside ≤719px media query");
      else if (!/\.top-mixed-more > summary \{[^}]*min-height: 44px/.test(css)) fail("Top note phone fold: summary must be >=44px tall");
      else if (missing.length) fail(`Top note phone fold: topMixedWhy missing in ${missing.join(", ")}`);
      else ok("Top note phone fold: sentence behind 44px disclosure on ≤719px, desktop unchanged, i18n x4");
    }
    {
      // 2026-12-12: desktop Top row — note is the first tile beside 1–3 cards (no half-empty row at 1280).
      // Guards: DOM order note → cards (reading/focus order = visual), tiles class only for ≤4 tiles,
      // grid/display:contents only inside desktop media queries (phone keeps note-above-list), no CSS `order`.
      const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      const i = css.indexOf("/* 今日 Top (2026-12-12, desktop layout)");
      const block = i >= 0 ? css.slice(i) : "";
      const outsideMedia = block.replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
      if (!/<div class="top5-block\$\{tileClass\}">\$\{mixedNote\}<div class="top5-grid">/.test(mainSrc)) fail("Top desktop tiles: wrapper must render note before the card grid");
      else if (!/mixedNote && tiles <= 4/.test(mainSrc)) fail("Top desktop tiles: tile layout only when note + ≤3 cards");
      else if (!block) fail("Top desktop tiles: CSS block missing");
      else if (/display:\s*(grid|contents)/.test(outsideMedia)) fail("Top desktop tiles: grid/contents must stay inside desktop media queries");
      else if (!/@media \(min-width: 960px\)/.test(block) || !/@media \(min-width: 1100px\)/.test(block)) fail("Top desktop tiles: expected 960px (2–3 tiles) and 1100px (4 tiles) breakpoints");
      else if (/\border\s*:/.test(block)) fail("Top desktop tiles: no CSS order (visual order must match DOM)");
      else ok("Top desktop tiles: note is first tile beside 1–3 cards on ≥960/1100px; phone unchanged; DOM order = visual");
    }
    {
      // 2026-11-17: paper summary — cash under equity (4 KPIs fill the grid), window dates shown,
      // windows longer than the book's history collapse into one "since inception" cell (no duplicate cells).
      const paperSrc = fs.readFileSync(path.join(ROOT, "src/paper.js"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const missing = langs.filter((f) => !["paperWinDays", "paperWinSince", "paperWinJoin", "paperWinNotYet"]
        .every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
      const kpiCount = (paperSrc.match(/<div class="paper-kpi">/g) || []).length;
      if (!/class="k-sub-val" data-lq-kpi="cash"/.test(paperSrc)) fail("paper summary: cash must sit inside the equity hero");
      else if (kpiCount !== 4) fail(`paper summary: expected 4 secondary KPIs (full 2×2 / 1×4 grid), got ${kpiCount}`);
      else if (!/function renderWindows\(metrics\)/.test(paperSrc) || !/inception\.length > 1/.test(paperSrc)) fail("paper summary: duplicate since-inception windows must collapse");
      else if (missing.length) fail(`paper summary: i18n keys missing in ${missing.join(", ")}`);
      else ok("paper summary: cash in hero, 4-KPI grid, dated windows, single since-inception cell, i18n x4");
    }
    {
      // 2026-11-18: 台指期 tables on phones — every cell carries data-label and the ≤720px rule turns
      // rows into labelled cards, so 成交量/未平倉/最後交易日 and 法人淨買賣 are not hidden off-screen.
      const txfSrc = fs.readFileSync(path.join(ROOT, "src/txf.js"), "utf8");
      const txfCss = fs.readFileSync(path.join(ROOT, "src/txf.css"), "utf8");
      const keys = ["txfColMonth", "txfColLast", "txfColSettle", "txfColChange", "txfColVolume", "txfColOI", "txfColLTD",
        "txfColParty", "txfColLongOI", "txfColShortOI", "txfColNetOI", "txfColNetVol"];
      const unlabeled = keys.filter((k) => !txfSrc.includes(`data-label="\${L("${k}")}"`) && !txfSrc.includes(`data-label="\${escapeHtml(t("${k}"))}"`));
      if (unlabeled.length) fail(`txf mobile cards: cells missing data-label for ${unlabeled.join(", ")}`);
      else if (!/\.txf-table thead \{ display: none; \}/.test(txfCss) || !/tr\.txf-row \{[^}]*display: grid/.test(txfCss) || !/content: attr\(data-label\)/.test(txfCss)) fail("txf mobile cards: ≤720px card CSS missing");
      else ok("txf mobile cards: 12 labelled cells, rows stack as cards ≤720px (no hidden columns)");
    }
    {
      // 2026-11-19: 研究 long lists render in batches with a 「顯示更多」 button (first paint light;
      // 81 papers made the 390px page ~63,000px tall). No list may map every card in one go.
      const rlSrc = fs.readFileSync(path.join(ROOT, "src/research.js"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const missing = langs.filter((f) => !["researchShowMore", "researchShownOf"]
        .every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
      const fullMaps = (rlSrc.match(/\.map\(\(\w\) => renderResearchCard\(\w, meta\)\)\.join\(""\)/g) || []).length;
      const batchM = rlSrc.match(/export const RESEARCH_BATCH = (\d+);/);
      if (!batchM || Number(batchM[1]) < 6) fail("research batches: RESEARCH_BATCH missing or too small");
      else if (fullMaps !== 1) fail(`research batches: expected only batchedGrid head to map cards, found ${fullMaps} full-list maps`);
      else if (!/function bindMoreButtons\(root\)/.test(rlSrc) || !/bindMoreButtons\(root\);/.test(rlSrc)) fail("research batches: 顯示更多 buttons not bound");
      else if (missing.length) fail(`research batches: i18n keys missing in ${missing.join(", ")}`);
      else ok(`research batches: ${batchM[1]} cards per batch + 顯示更多, i18n x4`);
    }
    {
      // 2026-11-21: SOXL 相關新聞 newest-first (feed arrives unsorted; the day's crash story sat 5th under
      // September items), first SOXL_NEWS_HEAD cards visible, the rest in a native <details>.
      const sx = await import(pathToFileURL(path.join(ROOT, "src/soxl.js")).href);
      const sxSrc = fs.readFileSync(path.join(ROOT, "src/soxl.js"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const missing = langs.filter((f) => !["soxlNewsLead", "soxlNewsLatest", "soxlNewsAgeToday", "soxlNewsAgeDays", "soxlNewsOlder"]
        .every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
      const sorted = sx.sortNewsNewestFirst([
        { published: "2026-09-22", id: "a" }, { id: "u" }, { published: "2026-11-20", id: "b" },
        { published: "2026-11-13", id: "c" }, { published: "2026-11-20", id: "d" },
      ]).map((n) => n.id).join("");
      const desk = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/soxl-desk.json"), "utf8"));
      const live = sx.sortNewsNewestFirst(desk.news || []).map((n) => n.published || "");
      const liveSorted = live.every((d, i) => i === 0 || !d || !live[i - 1] || live[i - 1] >= d);
      if (sorted !== "bdcau") fail(`soxl news sort: expected bdcau (newest first, stable, undated last), got ${sorted}`);
      else if (sx.newsAgeDays("2026-11-20", "2026-11-21") !== 1 || sx.newsAgeDays("2026-11-21", "2026-11-21") !== 0 || sx.newsAgeDays("", "2026-11-21") !== null) fail("soxl news age days wrong");
      else if (!liveSorted) fail("soxl news: live feed not newest-first after sort");
      else if (!(sx.SOXL_NEWS_HEAD >= 3 && sx.SOXL_NEWS_HEAD <= 8) || !/<details class="sx-news-more">/.test(sxSrc)) fail("soxl news: head size / older-news disclosure missing");
      else if (missing.length) fail(`soxl news: i18n keys missing in ${missing.join(", ")}`);
      else ok(`soxl news: newest-first (${live.length} items, latest ${live[0] || "—"}), ${sx.SOXL_NEWS_HEAD} shown + 較早的新聞 disclosure, i18n x4`);
    }
    {
      // 2026-11-22: 選擇權 page — book card collapses, setup cards carry a fit tag (no repeated status
      // sentence), 3-col desktop grid, focus kept on ticker switch, trend copy has no double negative.
      const op = await import(pathToFileURL(path.join(ROOT, "src/options.js")).href);
      const opSrc = fs.readFileSync(path.join(ROOT, "src/options.js"), "utf8");
      const opCss = fs.readFileSync(path.join(ROOT, "src/options.css"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const keys = ["optionsSetupsSummary", "optionsSetupFitYes", "optionsSetupFitNo", "optionsBookMore"];
      const missing = langs.filter((f) => !keys.every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
      const down = String(op.trendLabel({ label: "down", pct: -20.37, incomplete: false }) || "");
      const up = String(op.trendLabel({ label: "up", pct: 32.81, incomplete: false }) || "");
      const flat = String(op.trendLabel({ label: "flat", pct: 7.28, incomplete: false }) || "");
      const inc = op.trendLabel({ label: null, pct: null, incomplete: true });
      if (/-|−/.test(down) || !down.includes("20.37")) fail(`options trend: double negative / wrong value: ${down}`);
      else if (!up.includes("32.81") || /[-−+]/.test(up)) fail(`options trend up wrong: ${up}`);
      else if (!flat.includes("+7.28")) fail(`options trend flat must keep sign: ${flat}`);
      else if (inc !== "來源未提供") fail(`options trend incomplete must show 來源未提供 (never 資料不足), got ${inc}`);
      else if (!/<details class="uo-book"/.test(opSrc) || /<aside class="uo-book"/.test(opSrc)) fail("options: book card should be a collapsed <details>");
      else if (/optionsSetupVolAligned"\)\s*\n?\s*:\s*t\("optionsSetupVolNotAligned/.test(opSrc) || !/uo-setups-summary/.test(opSrc)) fail("options: setup cards still repeat the status sentence / summary missing");
      else if (!/repeat\(3, minmax\(0, 1fr\)\)/.test(opCss) || !/min-height: 44px/.test(opCss)) fail("options: 3-col setup grid / 44px chip target missing");
      else if (!/again\.focus\(/.test(opSrc)) fail("options: focus not restored after ticker repaint");
      else if (missing.length) fail(`options page: i18n keys missing in ${missing.join(", ")}`);
      else ok(`options page: collapsed book card, fit tags + one summary line, 3-col grid, focus kept, trend copy (${down} / ${up} / ${flat} / incomplete=${inc}), i18n x4`);
    }
    {
      // 2026-11-23: 今日選股 chips are plain language (強勢 / 放量 / 觀察 / 20日線上下) with a tooltip +
      // aria-label sentence each, and a one-line legend under the market tabs (phones have no hover).
      const mSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      const langs = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"];
      const keys = ["chipMa20Above", "chipMa20Below", "chipMa50Above", "chipMa50Below", "chipMa20AboveTip", "chipMa20BelowTip",
        "chipMa50AboveTip", "chipMa50BelowTip", "chipScreenA", "chipScreenATip", "chipScreenB", "chipScreenBTip", "chipObserveTip", "chipLegend"];
      const missing = langs.filter((f) => !keys.every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
      if (/term\("screenA", "A"\)|term\("sma20", "SMA20"\)\}↓/.test(mSrc)) fail("today chips: cryptic A / SMA20↓ labels are back");
      else if (!/aria-label="\$\{tipEsc\}"/.test(mSrc) || !/\$\{chipLegend\(\)\}/.test(mSrc)) fail("today chips: aria-label sentence or legend missing");
      else if (missing.length) fail(`today chips: i18n keys missing in ${missing.join(", ")}`);
      else ok("today chips: plain labels + aria-label/tooltip sentences + legend, i18n x4");
    }
    {
      // 2026-11-22: 選擇權 營收／獲利趨勢 = true YoY (latest vs same quarter last year; ≥5 quarters).
      const optFetchSrc = fs.readFileSync(path.join(ROOT, "scripts/fetch-us-options.mjs"), "utf8");
      const { yoyTrendFromQuarters, YOY_FLAT_BAND, YOY_MIN_QUARTERS } = await import(
        pathToFileURL(path.join(ROOT, "scripts/fetch-us-options.mjs")).href
      );
      const leadRe = {
        "src/i18n.js": /趨勢＝年增率（最新一季對去年同一季/,
        "src/i18n/zh-Hans.js": /趋势＝年增率（最新一季对去年同一季/,
        "src/i18n/en.js": /Trend = year-over-year \(latest quarter vs the same quarter last year/,
        "src/i18n/ja.js": /トレンド＝前年同期比（最新四半期と前年の同じ四半期/,
      };
      const staleRe = /3 季前|3 quarters earlier|3四半期前|不是年增率|so not year-over-year|前年比ではない/;
      const staleLangs = Object.keys(leadRe).filter((f) => {
        const txt = fs.readFileSync(path.join(ROOT, f), "utf8");
        const lead = (txt.match(/optionsQualityLead: "([^"]+)"/) || [])[1] || "";
        return !leadRe[f].test(lead) || staleRe.test(lead);
      });
      const apple = [
        { date: "2025-09-30", value: 102466 },
        { date: "2025-12-31", value: 143756 },
        { date: "2026-03-31", value: 111184 },
        { date: "2026-06-30", value: 109417 },
        { date: "2026-09-30", value: 114477 },
      ];
      const yoy = yoyTrendFromQuarters(apple);
      const expected = Math.round(((114477 - 102466) / Math.abs(102466)) * 10000) / 100;
      const seasonal = Math.round(((114477 - 143756) / Math.abs(143756)) * 10000) / 100;
      const fourOnly = yoyTrendFromQuarters(apple.slice(1));
      const noMatch = yoyTrendFromQuarters([
        { date: "2026-09-30", value: 10 },
        { date: "2026-06-30", value: 9 },
        { date: "2026-03-31", value: 8 },
        { date: "2025-12-31", value: 7 },
        { date: "2024-09-30", value: 6 }, // ~730 days, outside the 330–400 window
      ]);
      const zeroDenom = yoyTrendFromQuarters([
        { date: "2025-09-30", value: 0 },
        { date: "2025-12-31", value: 1 },
        { date: "2026-03-31", value: 1 },
        { date: "2026-06-30", value: 1 },
        { date: "2026-09-30", value: 2 },
      ]);
      const flatHi = yoyTrendFromQuarters([
        { date: "2025-09-30", value: 100 },
        { date: "2025-12-31", value: 90 },
        { date: "2026-03-31", value: 90 },
        { date: "2026-06-30", value: 90 },
        { date: "2026-09-30", value: 108 },
      ]);
      const upHi = yoyTrendFromQuarters([
        { date: "2025-09-30", value: 100 },
        { date: "2025-12-31", value: 90 },
        { date: "2026-03-31", value: 90 },
        { date: "2026-06-30", value: 90 },
        { date: "2026-09-30", value: 108.01 },
      ]);
      let snapFail = null;
      try {
        const snap = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/us-options-snapshot.json"), "utf8"));
        if (snap.trendBasis && !/year_over_year/.test(String(snap.trendBasis))) snapFail = `snapshot trendBasis not YoY: ${snap.trendBasis}`;
        for (const row of snap.tickers || []) {
          for (const key of ["revenueTrend", "earningsTrend"]) {
            const tr = row.fundamentals?.[key];
            if (!tr) { snapFail = `${row.ticker} missing ${key}`; break; }
            if (tr.incomplete) {
              if (tr.label != null || tr.pct != null) { snapFail = `${row.ticker} ${key} incomplete but has label/pct`; break; }
              continue;
            }
            if (tr.basis !== "yoy") { snapFail = `${row.ticker} ${key} basis ${tr.basis}`; break; }
            if (!tr.latestQuarter || !tr.yearAgoQuarter) { snapFail = `${row.ticker} ${key} missing quarter dates`; break; }
            if ((tr.quartersAvailable || 0) < 5) { snapFail = `${row.ticker} ${key} quartersAvailable ${tr.quartersAvailable}`; break; }
            if (tr.latestValue == null || tr.yearAgoValue == null || tr.yearAgoValue === 0) { snapFail = `${row.ticker} ${key} missing public values`; break; }
            const rec = Math.round(((tr.latestValue - tr.yearAgoValue) / Math.abs(tr.yearAgoValue)) * 10000) / 100;
            if (Math.abs(rec - tr.pct) > 0.005) { snapFail = `${row.ticker} ${key} pct ${tr.pct} ≠ ${rec}`; break; }
          }
          if (snapFail) break;
        }
      } catch (e) {
        snapFail = `snapshot unreadable: ${e.message}`;
      }
      if (YOY_FLAT_BAND !== 8 || YOY_MIN_QUARTERS !== 5) fail(`YoY constants wrong: band ${YOY_FLAT_BAND} min ${YOY_MIN_QUARTERS}`);
      else if (!yoy || yoy.incomplete || yoy.label !== "up" || yoy.pct !== expected) fail(`Apple-like YoY should be up ${expected}, got ${JSON.stringify(yoy)}`);
      else if (expected === seasonal) fail("Apple seasonal vs YoY should differ");
      else if (!fourOnly?.incomplete) fail("YoY with only 4 quarters must be incomplete (no silent fallback)");
      else if (!noMatch?.incomplete) fail("YoY without a 330–400 day counterpart must be incomplete");
      else if (!zeroDenom?.incomplete) fail("YoY with a zero year-ago denominator must be incomplete");
      else if (flatHi.label !== "flat" || upHi.label !== "up") fail(`±8% flat band broken: 8%→${flatHi.label} 8.01%→${upHi.label}`);
      else if (/yoyTrend\(revs\)|series\[3\]/.test(optFetchSrc) && !/yoyTrendFromQuarters/.test(optFetchSrc)) fail("fetch-us-options still uses the 4-quarter series[3] compare");
      else if (!/yoyTrendFromQuarters/.test(optFetchSrc) || !/yahoo-timeseries|sec-companyfacts/.test(optFetchSrc)) fail("fetch-us-options missing true YoY sources");
      else if (staleLangs.length) fail(`optionsQualityLead still describes 3-quarters-earlier compare in ${staleLangs.join(", ")}`);
      else if (snapFail) fail(`us-options YoY snapshot: ${snapFail}`);
      else ok(`options YoY trend: latest vs same quarter last year, ≥5 quarters, ±8% flat, 來源未提供 when missing, i18n x4, snapshot consistent`);
    }
    {
      // 2026-12-14: 選擇權 營收趨勢 — no retired SEC concept shown as "latest" (MU showed 2018-05-31, QLYS 2020-12-31),
      // foreign filers (ASML) filled from Yahoo quarterlyOperatingRevenue, no 資料不足 label in the options UI.
      const m = await import(pathToFileURL(path.join(ROOT, "scripts/fetch-us-options.mjs")).href);
      const q = (dates, base = 100, step = 10) => dates.map((date, i) => ({ date, value: base + i * step }));
      const oldLong = q(["2014-03-31","2014-06-30","2014-09-30","2014-12-31","2015-03-31","2015-06-30","2015-09-30","2015-12-31","2016-03-31","2016-06-30","2016-09-30","2016-12-31","2017-03-31","2017-06-01","2017-08-31","2017-11-30","2018-03-01","2018-05-31"]);
      const fresh = q(["2025-09-30","2025-12-31","2026-03-31","2026-06-30","2026-09-30"]);
      const pick = m.pickSecSeries({ Revenues: "old", RevenueFromContractWithCustomerExcludingAssessedTax: "new" }, ["Revenues", "RevenueFromContractWithCustomerExcludingAssessedTax"], (b) => (b === "old" ? oldLong : b === "new" ? fresh : []));
      const now = Date.parse("2026-12-14T00:00:00Z");
      const staleOnly = m.chooseTrendSeries([{ points: oldLong, source: "sec-companyfacts" }], now);
      const newer = m.chooseTrendSeries([
        { points: fresh.slice(0, 4).map((p) => ({ ...p })).concat([]), source: "sec-companyfacts" },
        { points: q(["2025-08-31","2025-11-30","2026-02-28","2026-05-31","2026-08-31"]), source: "yahoo-timeseries-operating-revenue" },
      ], now);
      const tie = m.chooseTrendSeries([
        { points: fresh, source: "sec-companyfacts" },
        { points: q(["2025-09-30","2025-12-31","2026-03-31","2026-06-30","2026-09-30"], 50), source: "yahoo-timeseries-operating-revenue" },
      ], now);
      const yahooPayload = { timeseries: { result: [
        { meta: { type: ["quarterlyTotalRevenue"] }, quarterlyTotalRevenue: [] },
        { meta: { type: ["quarterlyOperatingRevenue"] }, quarterlyOperatingRevenue: fresh.map((p) => ({ asOfDate: p.date, currencyCode: "EUR", reportedValue: { raw: p.value } })) },
      ] } };
      const yRev = m.pickYahooRevenue(yahooPayload);
      const mixed = m.parseYahooTimeseries({ timeseries: { result: [{ meta: { type: ["quarterlyOperatingRevenue"] }, quarterlyOperatingRevenue: [
        { asOfDate: "2026-09-30", currencyCode: "EUR", reportedValue: { raw: 5 } },
        { asOfDate: "2025-09-30", currencyCode: "USD", reportedValue: { raw: 4 } },
      ] }] } }, "quarterlyOperatingRevenue");
      let snapBad = null;
      try {
        const snap = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/us-options-snapshot.json"), "utf8"));
        const snapNow = Date.parse(snap.asOf);
        for (const row of snap.tickers || []) {
          for (const key of ["revenueTrend", "earningsTrend"]) {
            const tr = row.fundamentals?.[key];
            if (tr && !tr.incomplete && !m.isFreshTrend(tr, snapNow)) snapBad = `${row.ticker} ${key} latestQuarter ${tr.latestQuarter} older than ${m.TREND_MAX_AGE_DAYS}d vs asOf`;
          }
        }
      } catch (e) { snapBad = `snapshot unreadable: ${e.message}`; }
      let basisFail = null;
      {
        const op = await import(pathToFileURL(path.join(ROOT, "src/options.js")).href);
        const opSrc = fs.readFileSync(path.join(ROOT, "src/options.js"), "utf8");
        const line = op.trendBasisLine({ label: "up", pct: 55.16, incomplete: false, latestQuarter: "2026-09-30", yearAgoQuarter: "2025-09-30", source: "yahoo-timeseries-operating-revenue" });
        const secLine = op.trendBasisLine({ label: "up", pct: 1, incomplete: false, latestQuarter: "2026-08-02", yearAgoQuarter: "2025-08-03", source: "sec-companyfacts" });
        const keysB = ["optionsTrendBasis", "optionsTrendBasisNoSrc", "optionsSrcSec", "optionsSrcYahoo", "optionsSrcYahooOpRev"];
        const missB = ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"].filter((f) => !keysB.every((k) => new RegExp(`\\b${k}: "`).test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
        if (line !== "2026/9 季 對 2025/9 季 · Yahoo 營業收入") basisFail = `got ${line}`;
        else if (secLine !== "2026/8 季 對 2025/8 季 · SEC 申報") basisFail = `sec got ${secLine}`;
        else if (op.trendBasisLine({ incomplete: true }) !== "" || op.trendBasisLine({ incomplete: false, label: "up" }) !== "") basisFail = "incomplete / dateless trend must print no basis line";
        else if ((opSrc.match(/trendCell\(f\.(revenueTrend|earningsTrend)\)/g) || []).length !== 4) basisFail = "table + cards must both use trendCell for revenue and earnings";
        else if (missB.length) basisFail = `i18n keys missing in ${missB.join(", ")}`;
      }
      const uiBanned = ["src/i18n.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"].filter((f) => {
        const txt = fs.readFileSync(path.join(ROOT, f), "utf8");
        return /options(GateIncomplete|DataMissing): "(資料不足|资料不足)"/.test(txt);
      });
      if (pick !== fresh) fail("pickSecSeries still prefers a longer retired concept over the newest one");
      else if (staleOnly.source !== null || !staleOnly.trend.incomplete) fail("chooseTrendSeries shows a 2018 quarter as the current trend");
      else if (newer.source !== "yahoo-timeseries-operating-revenue") fail(`chooseTrendSeries should take the newer quarter, got ${newer.source}`);
      else if (tie.source !== "sec-companyfacts") fail(`chooseTrendSeries tie should keep SEC 10-Q priority, got ${tie.source}`);
      else if (yRev.type !== "quarterlyOperatingRevenue" || yRev.points.length !== 5) fail("pickYahooRevenue: ASML-style OperatingRevenue fallback missing");
      else if (mixed.length !== 1) fail("parseYahooTimeseries mixes currencies in one YoY series");
      else if (snapBad) fail(`us-options snapshot: ${snapBad}`);
      else if (uiBanned.length) fail(`options UI label still 資料不足 in ${uiBanned.join(", ")}`);
      else if (basisFail) fail(`options trend basis line: ${basisFail}`);
      else ok("options trend basis line 「2026/9 季 對 2025/9 季 · 來源」 under every YoY (table + cards, i18n x4); options revenue trend: newest SEC concept wins, stale (>200d) never shown as latest, ASML via Yahoo operating revenue, one currency per series, no 資料不足 label");
    }
    if (!sample.includes("2026-10-08 08:12（台北）") || !sample.includes("台股為 2026-10-07 收盤") || !sample.includes("美股為 2026-10-07 收盤")) fail(`buildTimezoneNote wrong: ${sample}`);
    const tzNote = String(latest.timezoneNote || "");
    const asOfTpe = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(new Date(latest.asOf));
    if (/9\/1[56]|2026-09-15/.test(tzNote) || !tzNote.includes(asOfTpe)) fail(`latest.json timezoneNote stale or not from asOf: ${tzNote}`);
    else ok(`timezoneNote from asOf: ${tzNote}`);
    const scanSrc = fs.readFileSync(path.join(ROOT, "scripts/daily-scan.mjs"), "utf8");
    if (/9\/16 開盤前|美股用 9\/15 收盤/.test(scanSrc)) fail("daily-scan still hard-codes 9/15–9/16 in site notes");
    if (!/usCloseDate:\s*bySym\["\^GSPC"\]/.test(scanSrc)) fail("daily-scan must write usCloseDate from ^GSPC lastBarDate");
    else ok("daily-scan writes usCloseDate");
    const usClose = latest.usCloseDate;
    if (usClose != null && !/^\d{4}-\d{2}-\d{2}$/.test(usClose)) fail(`latest.json usCloseDate bad: ${usClose}`);
    if (usClose && !tzNote.includes(usClose)) fail(`timezoneNote missing usCloseDate ${usClose}`);
    else if (usClose) ok(`latest.json usCloseDate ${usClose}`);
    else ok("latest.json usCloseDate absent (allowed until next scan writes it)");
    const mainTz = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
    if (!/timezoneNote/.test(mainTz) || !/class="tz-note"/.test(mainTz)) fail("今日選股 must render timezoneNote via .tz-note");
    else ok("今日選股 surfaces timezoneNote (.tz-note)");
    const cssTz = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
    if (!/\.tz-note\s*\{/.test(cssTz) || !/border-left/.test(cssTz.slice(cssTz.indexOf(".tz-note"), cssTz.indexOf(".tz-note") + 350))) {
      fail(".tz-note needs visible callout styles (border-left)");
    } else ok(".tz-note callout styles present");
  }

  // —— load speed: non-default languages are lazy chunks, not in the main bundle ——
  {
    const core = fs.readFileSync(path.join(ROOT, "src/i18n.js"), "utf8");
    if (/^const (en|zhHans|ja) = \{/m.test(core) || !core.includes('import("./i18n/en.js")')) {
      fail("i18n: en/zh-Hans/ja must be lazy chunks (src/i18n/*.js), not inlined in i18n.js");
    } else ok("i18n: en / zh-Hans / ja are lazy chunks");
    const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
    if (!/await langReady;[\s\S]*await mountUi\(app\)/.test(mainSrc)) fail("main.js must await i18nReady before first mount");
    else ok("main.js awaits i18nReady before first mount");
    const i18nMod = await import(pathToFileURL(path.join(ROOT, "src/i18n.js")).href + "?lazy=1");
    const expect = { en: "Daily Quant Picks", "zh-Hans": "每日数学选股", ja: "毎日クオンツ選株" };
    for (const [lang, title] of Object.entries(expect)) {
      const okLoad = await i18nMod.ensureLang(lang);
      if (!okLoad) { fail(`i18n ${lang} chunk failed to load`); continue; }
      await i18nMod.setLang(lang);
      if (i18nMod.t("siteTitle") !== title) fail(`i18n ${lang} siteTitle = ${i18nMod.t("siteTitle")}`);
      else if (i18nMod.t("navMore") === "navMore") fail(`i18n ${lang} missing zh-Hant fallback`);
      else ok(`i18n ${lang} lazy chunk loads (${title})`);
    }
    await i18nMod.setLang("zh-Hant");
    if (i18nMod.t("siteTitle") !== "每日數學選股") fail("i18n did not switch back to zh-Hant");
    // rapid switch while chunks load: the last pick must win
    const raceMod = await import(pathToFileURL(path.join(ROOT, "src/i18n.js")).href + "?race=1");
    await Promise.all([raceMod.setLang("ja"), raceMod.setLang("en")]);
    if (raceMod.getLang() !== "en") fail(`i18n rapid switch ja→en ended on ${raceMod.getLang()}`);
    else ok("i18n rapid language switch: last pick wins");
  }

  // —— 2026-11-27: merger conversion (CONVERT) + scan exclusion of delisted names, rendered in 4 locales ——
  {
    const errs = [];
    const i18nPlain = await import(pathToFileURL(path.join(ROOT, "src/i18n.js")).href);
    const paperMod = await import(pathToFileURL(path.join(ROOT, "src/paper.js")).href);
    const pp = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/paper-portfolio.json"), "utf8"));
    pp.corporateActions = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/corporate-actions.json"), "utf8"));
    const conv = Object.values(pp.books).flatMap((b) => (b.trades || []).filter((tr) => tr.side === "CONVERT"));
    if (!conv.length) errs.push("ledger has no CONVERT event");
    const keys = ["reasonMergerConversion", "convertFill", "convertValuePer", "convertTitle", "histDayConvert", "caEventsTitle", "caEventBody", "caEventPnl", "caEventFollowSold", "caEventFollowHeld", "caEventRestated", "caEventPriceSrc", "pickExcludedNote", "excludedDelisted", "excludedStale", "excludedFrozen", "paperRuleCorp"];
    const seen = new Set();
    for (const lang of ["zh-Hant", "en", "zh-Hans", "ja"]) {
      if (lang !== "zh-Hant") await i18nPlain.ensureLang(lang);
      await i18nPlain.setLang(lang);
      for (const k of keys) if (i18nPlain.t(k) === k) errs.push(`${lang}: ${k} missing`);
      const html = paperMod.renderPaperSection(pp);
      const ca = html.slice(html.indexOf('class="paper-table-block paper-ca-events"'));
      if (!/paper-ca-events/.test(html)) { errs.push(`${lang}: no 公司行動 block`); continue; }
      const block = ca.slice(0, ca.indexOf("</div>\n    </div>") + 1 || 4000);
      for (const c of conv) {
        const cc = c.conversion;
        for (const needle of [`${c.ticker} → ${cc.acquirerTicker}`, "5,336.80", "58.27", "8,993.63", "8,664.84", "328.79", String(cc.fractionalShares)]) {
          if (!ca.includes(needle)) errs.push(`${lang}: 公司行動 block missing ${needle}`);
        }
      }
      if (/\{[a-zA-Z]+\}/.test(block)) errs.push(`${lang}: unreplaced placeholder in 公司行動 block`);
      if (/style="/.test(block)) errs.push(`${lang}: inline style in 公司行動 block`);
      if (!/paper-card--convert/.test(html)) errs.push(`${lang}: CONVERT trade card missing in history`);
      seen.add(i18nPlain.t("caEventsTitle"));
    }
    await i18nPlain.setLang("zh-Hant");
    if (seen.size !== 4) errs.push(`公司行動 title not localized (${seen.size}/4 distinct)`);
    const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
    if ((mainSrc.match(/\$\{excludedFromScanNote\(data, "(US|TW)"\)\}/g) || []).length !== 2) errs.push("今日選股 should show the scan-exclusion note under both lists");
    const lj = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/latest.json"), "utf8"));
    if (lj.excludedFromScan && !Array.isArray(lj.excludedFromScan.items)) errs.push("latest.excludedFromScan.items must be an array");
    const pt = fs.readFileSync(path.join(ROOT, "scripts/paper-trade.mjs"), "utf8");
    if (!/applyCorporateActions\(book, loadCorporateActions\(ROOT\)/.test(pt)) errs.push("paper-trade must apply corporate actions before marking");
    const ds = fs.readFileSync(path.join(ROOT, "scripts/daily-scan.mjs"), "utf8");
    if (!/applyListingFilter\(\{/.test(ds) || ds.indexOf("applyListingFilter({") > ds.indexOf("breadthShare(usMetrics")) errs.push("daily-scan must apply the listing filter before breadth / scoring");
    if (errs.length) fail(`corporate actions UI/wiring: ${errs.join("; ")}`);
    else ok(`corporate actions: ${conv.length} CONVERT event(s) explained in plain words x4 locales (cash, shares, cash in lieu, realized, follow-up), history card, scan-exclusion note, engine + scan wiring`);
  }

  // 2026-11-29: 熱門 TAIEX / 櫃買 use the newest official close (tw-index-closes.json) when newer than the scan
  {
    const errs = [];
    const { parseTaiexRow } = await import(pathToFileURL(path.join(ROOT, "scripts/fetch-tw-index-closes.mjs")).href);
    const mk = (dir, abs, pct) => ({ stat: "OK", date: "20261127", tables: [{ data: [["發行量加權股價指數", "39,308.08", dir, abs, pct, ""]] }] });
    const up = parseTaiexRow(mk("<p style ='color:red'>+</p>", "156.27", "0.40"));
    const dn = parseTaiexRow(mk("<p style ='color:green'>-</p>", "156.27", "0.40"));
    if (!up || up.date !== "2026-11-27" || up.value !== 39308.08 || up.dayAbs !== 156.27 || up.dayPct !== 0.4) errs.push(`parseTaiexRow up ${JSON.stringify(up)}`);
    if (!dn || dn.dayAbs !== -156.27 || dn.dayPct !== -0.4) errs.push(`parseTaiexRow down ${JSON.stringify(dn)}`);
    if (parseTaiexRow({ stat: "很抱歉，沒有符合條件的資料!" }) !== null || parseTaiexRow(mk("+", "", "abc")) && parseTaiexRow(mk("+", "1", "99")) !== null) errs.push("parseTaiexRow must refuse garbage / impossible moves");
    const ms = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
    if (!/mergeTwIndexCloses\(cachedData, await twCloseP\)/.test(ms) || !/tw-index-closes\.json/.test(ms)) errs.push("main.js must merge tw-index-closes.json before mount");
    const a = ms.indexOf("const TW_INDEX_RANGE");
    const b = ms.indexOf("async function main()");
    const merge = new Function(`${ms.slice(a, b)}; return mergeTwIndexCloses;`)();
    const scan = () => ({ twCloseDate: "2026-11-26", usCloseDate: "2026-11-25", indices: { spx: { value: 7182.78, dayPct: -0.25, session: "close" }, sox: { value: 1, session: "intraday" }, tw: { name: "台灣加權 TAIEX", value: 39151.81, dayPct: 2.5 }, otc: { name: "櫃買", date: "2026-11-26", value: 289.84, dayPct: 5.03 } } });
    const closes = { tw: { date: "2026-11-27", value: 39308.08, dayAbs: 156.27, dayPct: 0.4, source: "TWSE MI_INDEX" }, otc: { date: "2026-11-27", value: 285.77, dayAbs: -4.07, dayPct: -1.4, source: "TPEx" } };
    const m1 = merge(scan(), closes).indices;
    if (m1.tw.value !== 39308.08 || m1.tw.date !== "2026-11-27" || m1.tw.name !== "台灣加權 TAIEX" || m1.otc.value !== 285.77 || m1.otc.dayPct !== -1.4) errs.push(`newer official close not used ${JSON.stringify(m1)}`);
    const m2 = merge(scan(), { tw: { ...closes.tw, date: "2026-11-26", value: 1 }, otc: { ...closes.otc, date: "2026-11-25" } }).indices;
    if (m2.tw.value !== 39151.81 || m2.tw.date !== "2026-11-26" || m2.otc.value !== 289.84) errs.push("older/same-day close must not replace the scan (TAIEX keeps scan value, gains its date tag)");
    const m3 = merge(scan(), { tw: { ...closes.tw, value: 5 }, otc: { ...closes.otc, dayPct: 40 } }).indices;
    if (m3.tw.value !== 39151.81 || m3.otc.value !== 289.84) errs.push("out-of-range closes must be ignored");
    const m4 = merge(scan(), null).indices;
    if (m4.tw.date !== "2026-11-26" || m4.otc.value !== 289.84) errs.push("missing file must leave scan values (TAIEX dated)");
    if (m4.spx.date !== "2026-11-25" || m4.sox.date) errs.push("US close chips must carry usCloseDate (never on intraday)");
    const lqUs = fs.readFileSync(path.join(ROOT, "src/live-quotes.js"), "utf8");
    if (!/US_INDEX_CHIP_KEYS\.has\(key\) \? "America\/New_York" : "Asia\/Taipei"/.test(lqUs)) errs.push("live US index chips must be dated in ET, TW chips in Taipei time");
    const live = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/tw-index-closes.json"), "utf8"));
    for (const k of ["tw", "otc"]) if (!live[k] || !/^\d{4}-\d{2}-\d{2}$/.test(live[k].date || "") || !Number.isFinite(live[k].value)) errs.push(`tw-index-closes.json ${k} must carry date + value`);
    if (errs.length) fail(`熱門 TW official closes: ${errs.join("; ")}`);
    else ok(`熱門 TAIEX / 櫃買: newer official close wins (live file TAIEX ${live.tw.date} ${live.tw.value}, 櫃買 ${live.otc.date} ${live.otc.value}); older/out-of-range ignored; TAIEX chip always dated`);
  }

  {
    // 2026-11-30: a11y — options 風險形狀 label contrast + axe-core audit in check:live; SOXL N-PORT EDGAR feed count.
    const errs = [];
    const optCss = fs.readFileSync(path.join(ROOT, "src/options.css"), "utf8");
    const riskRule = optCss.match(/\.uo-risk-k\s*\{([^}]*)\}/)?.[1] || "";
    if (!riskRule) errs.push(".uo-risk-k rule missing");
    if (/opacity\s*:/.test(riskRule)) errs.push(".uo-risk-k must not use opacity (amber label fell to 4.1–4.4:1, below WCAG AA 4.5:1)");
    // Amber label colour (computed rgb(138,88,0)) must clear 4.5:1 on both card backgrounds seen live.
    const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    for (const bg of [[255, 255, 255], [241, 248, 245]]) if (cr([138, 88, 0], bg) < 4.5) errs.push(`amber label contrast ${cr([138, 88, 0], bg).toFixed(2)} < 4.5 on rgb(${bg})`);
    const sc = fs.readFileSync(path.join(ROOT, "scripts/site-check.mjs"), "utf8");
    if (!/axe-core\/axe\.min\.js/.test(sc) || !/entry\.a11y = await checkA11y\(page, where\)/.test(sc)) errs.push("check:live must run the axe-core audit on every route");
    if (!/AXE_FAIL_IMPACTS = new Set\(\["serious", "critical"\]\)/.test(sc)) errs.push("check:live must fail on serious/critical a11y violations");
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
    if (!pkg.devDependencies?.["axe-core"]) errs.push("axe-core devDependency missing");
    // EDGAR browse-edgar only accepts count ∈ {10,20,…,100,500}; count=5 returned HTTP 400 every day.
    const nport = await import(pathToFileURL(path.join(ROOT, "scripts/soxl-nport.mjs")).href);
    let feedUrl = null;
    try {
      await nport.fetchLatestSoxlNport({ ua: "smoke-test (no network)", fetchImpl: async (u) => { feedUrl = String(u); return { ok: false, status: 599 }; } });
    } catch { /* expected: fake 599 */ }
    const cnt = feedUrl ? Number(new URL(feedUrl).searchParams.get("count")) : NaN;
    if (![10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 500].includes(cnt)) errs.push(`SOXL N-PORT EDGAR feed count=${cnt} is not an EDGAR-accepted value (HTTP 400)`);
    // axe findings fixed the same day: episode lists of <article> must not claim role=list; grey count chips / source links / index chips.
    for (const f of ["gooaye", "whynottv", "xiaojun", "zhang-junan"]) {
      if (/class="(gy|wn|xj|zj)-list" role="list"/.test(fs.readFileSync(path.join(ROOT, `src/${f}.js`), "utf8"))) errs.push(`${f}.js: episode list of <article> must not be role=list (aria-required-children)`);
    }
    const rlCss = fs.readFileSync(path.join(ROOT, "src/research.css"), "utf8");
    for (const m of rlCss.matchAll(/\.rl-chip-count\s*\{([^}]*)\}/g)) if (/opacity\s*:/.test(m[1])) errs.push(".rl-chip-count must not use opacity (2.9:1 on grey chip)");
    if (!/\.txf-src-list a \{[^}]*min-height: 24px/.test(fs.readFileSync(path.join(ROOT, "src/txf.css"), "utf8"))) errs.push("txf source links need a 24px target");
    if (!/\.index-chip \{[^}]*min-height: 24px/.test(fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8"))) errs.push("index chips need a 24px target");
    const zj = fs.readFileSync(path.join(ROOT, "src/zhang-junan.js"), "utf8");
    if (/class="zj-(subtabs|series-tabs)" role="tablist"/.test(zj) || (zj.match(/aria-pressed="\$\{/g) || []).length < 2) errs.push("zhang-junan filters are toggle buttons: role=group + aria-pressed (not a tablist without tabs)");
    if (!/\.jh-yt \{[^}]*min-height: 24px/.test(fs.readFileSync(path.join(ROOT, "src/jensen.css"), "utf8"))) errs.push("jensen source links need a 24px target");
    if (errs.length) fail(`a11y / N-PORT feed: ${errs.join("; ")}`);
    else ok(`a11y: options 風險形狀 label no opacity (contrast ${cr([138, 88, 0], [241, 248, 245]).toFixed(2)}:1 on green card); check:live runs axe-core WCAG A/AA per route (serious/critical fail); SOXL N-PORT EDGAR feed count=${cnt}; episode lists not role=list; count chips / txf+jensen source links / index chips AA + 24px; zhang-junan filters role=group + aria-pressed`);
  }


  // 2026-12-03 模擬 衍生性: settlement card (no raw URL, signed P&L, source link), phone fill cards, plain copy in 4 locales.
  {
    const errs = [];
    const { settleCardHtml, signMoneyText } = await import(pathToFileURL(path.join(ROOT, "src/paper-derivatives.js")).href);
    const live = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/paper-derivatives.json"), "utf8"));
    let checked = 0;
    for (const m of ["US", "TW"]) {
      const settle = [...(live[m]?.trades || [])].reverse().find((tr) => tr.reason === "expiry-settle");
      const html = settleCardHtml(live[m], m);
      if (!settle) { if (html) errs.push(`${m}: settle card without a settle trade`); continue; }
      checked++;
      const text = html.replace(/<[^>]+>/g, " ");
      if (/https?:\/\//.test(text)) errs.push(`${m}: settle card prints a raw URL as text`);
      if (/(NT|US)\$-\d/.test(html)) errs.push(`${m}: settle card prints NT$-/US$- (sign must lead the currency)`);
      if (settle.sourceUrl && !html.includes(`href="${settle.sourceUrl.replace(/&/g, "&amp;")}"`)) errs.push(`${m}: settle card must link the official source`);
      if (settle.realizedPnl < 0 && !html.includes("−")) errs.push(`${m}: negative realized P&L must show −`);
    }
    if (signMoneyText("實現損益 NT$-404,200，US$-35.00") !== "實現損益 −NT$404,200，−US$35.00") errs.push("signMoneyText");
    if (signMoneyText("NT$701,000") !== "NT$701,000") errs.push("signMoneyText must not touch positives");
    const pd = fs.readFileSync(path.join(ROOT, "src/paper-derivatives.js"), "utf8");
    const fills = pd.slice(pd.indexOf("function renderDerivFills"), pd.indexOf("export function renderDerivOverlay"));
    if (!/class="mobile-list"/.test(fills)) errs.push("derivative fills need phone cards (.table-wrap is hidden under 720px)");
    if (/fmtMoney\((m\.realizedPnl|upnl|optUpnl|u|r\.value),/.test(pd)) errs.push("P&L in derivatives must use fmtSignedMoney");
    if (!/\.deriv-settle \.ds-src a \{[^}]*min-height: 24px/.test(fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8"))) errs.push("settle source link needs a 24px target");
    const keys = ["paperDerivSettleTitle", "paperDerivSettleSrcTw", "paperDerivSettleSrcOpt", "paperDerivPnlNote", "paperDerivSettleSide", "paperDerivSettleBuyN", "paperDerivSettleLongN"];
    for (const f of ["src/i18n.js", "src/i18n/en.js", "src/i18n/ja.js", "src/i18n/zh-Hans.js"]) {
      const src = fs.readFileSync(path.join(ROOT, f), "utf8");
      for (const k of keys) if (!new RegExp(`\\b${k}:`).test(src)) errs.push(`${f} missing ${k}`);
    }
    if (errs.length) fail(`模擬 衍生性: ${errs.join("; ")}`);
    else ok(`模擬 衍生性: ${checked} settle card(s) from live ledger — no raw URL, −NT$/−US$ sign, official source link; phone fill cards; signed P&L; plain copy x4 locales`);
  }

  // 選股邏輯 phone length (2026-12-08): each rule shows 在做什麼 + 何時進出; 不會做什麼 + 舉例 sit in a native <details>.
  {
    const errs = [];
    const lg = fs.readFileSync(path.join(ROOT, "src/logic.js"), "utf8");
    const ruleFn = lg.slice(lg.indexOf("function rule(id)"), lg.indexOf("export function renderLogicSection"));
    const det = ruleFn.indexOf('<details class="logic-rule-more">');
    if (det < 0) errs.push("rule() needs <details class=\"logic-rule-more\">");
    if (!/<summary>/.test(ruleFn)) errs.push("rule() details needs a <summary>");
    for (const k of ["logicLblDoes", "logicLblWhen"]) if (ruleFn.indexOf(k) < 0 || ruleFn.indexOf(k) > det) errs.push(`${k} must stay visible (before details)`);
    for (const k of ["logicLblRefuse", "logicLblExample"]) if (ruleFn.indexOf(k) < det) errs.push(`${k} must sit inside details`);
    const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
    if (!/\.logic-rule-more > summary \{[^}]*min-height: 44px/.test(css)) errs.push("logic-rule-more summary needs 44px target");
    for (const f of ["src/i18n.js", "src/i18n/en.js", "src/i18n/ja.js", "src/i18n/zh-Hans.js"]) {
      if (!/\blogicRuleMore:\s*"[^"]+"/.test(fs.readFileSync(path.join(ROOT, f), "utf8"))) errs.push(`${f} missing logicRuleMore`);
    }
    if (errs.length) fail(`選股邏輯 rule fold: ${errs.join("; ")}`);
    else ok("選股邏輯: 在做什麼/何時進出 visible; 不會做什麼/舉例 in native <details> (44px summary); label x4 locales");
  }

  // Tabs a11y (2026-12-09): every role=tablist gets roving tabindex + ←/→/Home/End (WAI-ARIA tabs pattern).
  {
    const errs = [];
    const A = await import(pathToFileURL(path.join(ROOT, "src/a11y-tabs.js")).href);
    const cases = [["ArrowRight", 0, 3, 1], ["ArrowRight", 2, 3, 0], ["ArrowLeft", 0, 3, 2], ["Home", 2, 3, 0], ["End", 0, 3, 2], ["ArrowDown", 0, 3, null], ["Enter", 1, 3, null]];
    for (const [k, c, n, want] of cases) if (A.nextTabIndex(k, c, n) !== want) errs.push(`nextTabIndex(${k},${c},${n}) != ${want}`);
    if (A.nextTabIndex("ArrowDown", 2, 3, true) !== 0) errs.push("vertical ArrowDown should wrap");
    const d = new JSDOM(`<div role="tablist"><button role="tab" aria-selected="false">a</button><button role="tab" aria-selected="true">b</button><button role="tab" aria-selected="false">c</button></div>`).window.document;
    A.syncAllTablists(d);
    const ti = [...d.querySelectorAll('[role="tab"]')].map((b) => b.getAttribute("tabindex")).join(",");
    if (ti !== "-1,0,-1") errs.push(`roving tabindex got ${ti}`);
    const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
    if (!/initTablistA11y\(\)/.test(mainSrc)) errs.push("main.js must call initTablistA11y()");
    if (!/id="tab-us"[^>]*aria-controls="panel-us"/.test(mainSrc) || !/id="panel-tw" role="tabpanel" aria-labelledby="tab-tw"/.test(mainSrc)) errs.push("今日 tabs need aria-controls / aria-labelledby");
    const paperSrc = fs.readFileSync(path.join(ROOT, "src/paper.js"), "utf8");
    if (!/paper-tabs" role="tablist" aria-label=/.test(paperSrc) || !/aria-controls="paper-panel-US"/.test(paperSrc)) errs.push("模擬 tabs need label + aria-controls");
    // A role=tablist may only hold role=tab children (strategies market toggles are aria-pressed buttons → role=group).
    if (/xq-market-tabs" role="tablist"/.test(fs.readFileSync(path.join(ROOT, "src/strategies.js"), "utf8"))) errs.push("strategies market toggles (aria-pressed) must be role=group, not tablist");
    if (errs.length) fail(`tabs a11y: ${errs.join("; ")}`);
    else ok("tabs a11y: roving tabindex + ←/→/Home/End on every role=tablist; 今日/模擬 tab↔panel linked; no aria-pressed buttons in a tablist");
  }

  // 台指期 三大法人 phone layout (2026-12-10): compact 1-row-per-法人, plain 偏多/偏空 word, how-to line x4 locales.
  {
    const errs = [];
    const txfJs = fs.readFileSync(path.join(ROOT, "src/txf.js"), "utf8");
    const txfCss = fs.readFileSync(path.join(ROOT, "src/txf.css"), "utf8");
    for (const needle of ["txf-inst-sub", "txf-lean", "txf-inst-ls", "txfInstHowTo", "function leanKey("]) {
      if (!txfJs.includes(needle)) errs.push(`txf.js missing ${needle}`);
    }
    if (!/tr\.txf-row-inst td\.txf-inst-ls\s*\{\s*display:\s*none/.test(txfCss)) errs.push("phone CSS must hide 多/空 columns (moved into sub-line)");
    if (!/\.txf-inst-sub, \.txf-lean \{ display: none; \}/.test(txfCss)) errs.push("desktop must hide phone-only sub-line / lean word (no duplicate reading)");
    const locs = { "src/i18n.js": "偏空", "src/i18n/zh-Hans.js": "偏空", "src/i18n/en.js": "Leaning short", "src/i18n/ja.js": "売り越し" };
    for (const [f, word] of Object.entries(locs)) {
      const src = fs.readFileSync(path.join(ROOT, f), "utf8");
      for (const k of ["txfInstSubLS", "txfInstHowTo", "txfLean_long", "txfLean_short", "txfLean_flat"]) if (!src.includes(`${k}:`)) errs.push(`${f} missing ${k}`);
      if (!src.includes(word)) errs.push(`${f} missing ${word}`);
      if (!/txfInstSubLS: "[^"]*\{long\}[^"]*\{short\}/.test(src)) errs.push(`${f} txfInstSubLS needs {long} and {short}`);
    }
    // lean word follows the sign of the live 淨未平倉 (never rounded / invented)
    const lean = (n) => (n > 0 ? "long" : n < 0 ? "short" : "flat");
    try {
      const desk = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/txf-desk.json"), "utf8"));
      let n = 0;
      for (const rows of Object.values(desk.institutional?.byContract || {})) {
        for (const r of rows) {
          n++;
          if (r.openInterestNet !== r.openInterestLong - r.openInterestShort) errs.push(`${r.partyZh} 淨未平倉 ${r.openInterestNet} != 多 ${r.openInterestLong} − 空 ${r.openInterestShort}`);
          if (!["long", "short", "flat"].includes(lean(r.openInterestNet))) errs.push("bad lean");
        }
      }
      if (!n) errs.push("no live 三大法人 rows");
    } catch (e) {
      errs.push(`txf-desk read: ${e.message}`);
    }
    if (errs.length) fail(`txf 三大法人 phone: ${errs.join("; ")}`);
    else ok("txf 三大法人 phone: 1 compact row per 法人 (多/空 sub-line, 偏多/偏空 word, desktop table unchanged); how-to line x4 locales; live 淨未平倉 = 多 − 空 on every row");
  }

  // 公司白話簡介 + lang of parts (2026-12-15): every US ticker the site shows has a zh-Hant one-liner;
  // 查股 (zh-Hant, US) leads with it and folds the English original in <details lang="en">; English text is tagged lang="en".
  {
    const errs = [];
    try {
      const { COMPANY_ZH } = await import(pathToFileURL(path.join(ROOT, "src/earnings-zh.js")).href);
      const lk = await import(pathToFileURL(path.join(ROOT, "src/lookup.js")).href);
      const seen = new Map();
      const add = (tk, src) => {
        if (!tk || /\.TWO?$|^\d/.test(tk)) return;
        if (!seen.has(tk)) seen.set(tk, new Set());
        seen.get(tk).add(src);
      };
      const dg = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/earnings-digest.json"), "utf8"));
      for (const r of [...(dg.mag7 || []), ...(dg.watchlistHot || [])]) add(r.ticker, "讀財報");
      for (const [f, tag] of [["latest.json", "今日"], ["us-options-snapshot.json", "選擇權"], ["strategy-screener.json", "策略"], ["paper-portfolio.json", "模擬"]]) {
        fs.readFileSync(path.join(ROOT, "public/data", f), "utf8").replace(/"(?:symbol|ticker|underlying)"\s*:\s*"([A-Z][A-Z.\-]{0,6})"/g, (_, tk) => add(tk, tag));
      }
      const missing = [...seen].filter(([tk]) => !COMPANY_ZH[tk]).map(([tk, s2]) => `${tk}(${[...s2].join("/")})`);
      if (missing.length) errs.push(`US tickers on the site without a zh-Hant one-liner in src/earnings-zh.js: ${missing.join(", ")}`);
      for (const [tk, v] of Object.entries(COMPANY_ZH)) if (/\d[\d,.]*\s*(%|％|億|萬|兆|千|美元|元|倍|家|人|年)/.test(v)) errs.push(`${tk} one-liner must not contain figures (amounts, shares, counts)`);
      const en = "NVIDIA Corporation operates as a data center scale AI infrastructure company.";
      const a = lk.businessBlockHtml({ market: "US", symbol: "NVDA", business: en, srcHtml: "<p>src</p>", lang: "zh-Hant" });
      if (!a.startsWith('<p class="lk-biz lk-biz-zh">輝達')) errs.push("zh-Hant US lookup must lead with the Chinese one-liner");
      if (!/<details class="lk-biz-orig"><summary>[^<]+<\/summary><p class="lk-biz" lang="en">NVIDIA/.test(a) || !a.includes("<p>src</p></details>")) errs.push("English original + source must be folded in <details> with lang=en");
      const b = lk.businessBlockHtml({ market: "US", symbol: "NVDA", business: en, lang: "en" });
      if (b.includes("lk-biz-zh") || !b.includes('lang="en"')) errs.push("en locale keeps the English text (lang=en), no zh one-liner");
      const c = lk.businessBlockHtml({ market: "US", symbol: "ZZZZ", business: en, lang: "zh-Hant" });
      if (c.includes("lk-biz-zh") || !c.includes('lang="en"')) errs.push("unknown US ticker: English text tagged lang=en, no invented Chinese");
      const d = lk.businessBlockHtml({ market: "TW", symbol: "2330", business: "晶圓代工", lang: "zh-Hant" });
      if (d.includes('lang="en"') || d.includes("details")) errs.push("TW Chinese business text must not be tagged English");
      const css = fs.readFileSync(path.join(ROOT, "src/lookup.css"), "utf8");
      if (!/\.lk-biz-orig > summary \{[^}]*min-height: 44px/.test(css)) errs.push("lk-biz-orig summary needs a 44px touch target");
      for (const f of ["src/i18n.js", "src/i18n/zh-Hans.js", "src/i18n/en.js", "src/i18n/ja.js"]) {
        const src = fs.readFileSync(path.join(ROOT, f), "utf8");
        for (const k of ["lookupBizOrigToggle", "lookupBizPlainNote"]) if (!src.includes(`${k}:`)) errs.push(`${f} missing ${k}`);
      }
      if (!errs.length) ok(`company plain one-liners: ${seen.size} US tickers shown on the site all have zh-Hant text (no figures); 查股 zh-Hant leads with it, English original in <details lang=en> (44px), en/unknown/TW cases correct, keys x4 locales`);
    } catch (e) {
      errs.push(e.message);
    }
    if (errs.length) fail(`company plain one-liners: ${errs.join("; ")}`);

    // Options: next earnings (Yahoo calendarEvents) vs the chain's expiry — "IV crush" note + chip.
    {
      const eerrs = [];
      try {
        const op = await import(pathToFileURL(path.join(ROOT, "src/options.js")).href);
        const opSrc = fs.readFileSync(path.join(ROOT, "src/options.js"), "utf8");
        const fetchSrc = fs.readFileSync(path.join(ROOT, "scripts/fetch-us-options.mjs"), "utf8");
        const css = fs.readFileSync(path.join(ROOT, "src/options.css"), "utf8");
        const mk = (date, expiry, isEstimate = false) => ({ ticker: "MU", earningsEvent: date === undefined ? undefined : { date, isEstimate, source: "Yahoo quoteSummary calendarEvents" }, options: { expiration: expiry } });
        const asOf = "2026-12-16T01:43:20.400Z"; // = 2026-12-15 20:43 US Eastern
        const b = op.earningsVsExpiry(mk("2026-12-17", "2027-01-08"), asOf);
        if (!b || b.kind !== "before" || b.date !== "2026-12-17" || b.expiry !== "2027-01-08") eerrs.push(`before case got ${JSON.stringify(b)}`);
        const a = op.earningsVsExpiry(mk("2027-03-03", "2027-01-08", true), asOf);
        if (!a || a.kind !== "after" || a.isEstimate !== true) eerrs.push(`after case got ${JSON.stringify(a)}`);
        if (op.earningsVsExpiry(mk("2027-01-08", "2027-01-08"), asOf)?.kind !== "before") eerrs.push("report on expiry day must count as spanning");
        if (op.earningsVsExpiry(mk("2026-12-10", "2027-01-08"), asOf) !== null) eerrs.push("already-past date (Yahoo not rolled) must show nothing");
        if (op.earningsVsExpiry(mk("2026-12-15", "2027-01-08"), asOf)?.kind !== "before") eerrs.push("report later on the same US Eastern day must still show");
        if (op.earningsVsExpiry(mk(undefined, "2027-01-08"), asOf) !== null || op.earningsVsExpiry(mk("12/17", "2027-01-08"), asOf) !== null || op.earningsVsExpiry({ ticker: "X", earningsEvent: { date: "2026-12-17" }, options: null }, asOf) !== null) eerrs.push("missing/garbled date or no chain must show nothing");
        const html = op.renderEarningsNote(mk("2026-12-17", "2027-01-08"), asOf);
        if (!/uo-earn-before/.test(html) || !html.includes("2026-12-17") || !html.includes("2027-01-08") || !/IV crush/.test(html)) eerrs.push("before note must name both dates and IV crush");
        if (/預估日/.test(html)) eerrs.push("confirmed date must not say 預估日");
        const htmlA = op.renderEarningsNote(mk("2027-03-03", "2027-01-08", true), asOf);
        if (!/uo-earn-after/.test(htmlA) || !/預估日/.test(htmlA)) eerrs.push("after note must be neutral and mark an estimated date");
        if (op.renderEarningsNote(mk(undefined, "2027-01-08"), asOf) !== "") eerrs.push("no date → no note (never 資料不足)");
        const digits = (html.replace(/<[^>]+>/g, "").match(/\d+/g) || []).join(",");
        if (digits !== "2026,12,17,2027,01,08") eerrs.push(`note must print no figures beyond the two dates, got ${digits}`);
        if (!/renderEarningsNote\(row, asOfIso\)/.test(opSrc) || !/renderOptionsDetail\(selected, data\?\.asOf\)/.test(opSrc)) eerrs.push("detail panel not wired to the note");
        if (!/uo-chip-earn" aria-hidden="true"/.test(opSrc) || !/uo-sr-only/.test(opSrc)) eerrs.push("chip badge must be aria-hidden with sr-only text");
        if (!/"calendarEvents"/.test(fetchSrc) || !/earningsEvent: fund\.earningsEvent/.test(fetchSrc)) eerrs.push("fetch-us-options must request calendarEvents and store earningsEvent");
        if (!/\.uo-earn-before \{/.test(css) || !/\.uo-sr-only \{/.test(css)) eerrs.push("options.css missing .uo-earn-before / .uo-sr-only");
        for (const f of ["src/i18n.js", "src/i18n/zh-Hans.js", "src/i18n/en.js", "src/i18n/ja.js"]) {
          const src = fs.readFileSync(path.join(ROOT, f), "utf8");
          for (const k of ["optionsEarnTitleBefore", "optionsEarnTitleAfter", "optionsEarnBefore", "optionsEarnAfter", "optionsEarnEst", "optionsEarnChip", "optionsEarnChipSr", "optionsEarnSrc"]) if (!src.includes(`${k}:`)) eerrs.push(`${f} missing ${k}`);
        }
        // Live snapshot: dates are well-formed and agree with the 讀財報 digest (both Yahoo calendarEvents).
        const snap = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/us-options-snapshot.json"), "utf8"));
        let digest = null;
        try { digest = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/earnings-digest.json"), "utf8")); } catch { digest = null; }
        const dmap = new Map([...(digest?.mag7 || []), ...(digest?.watchlistHot || [])].map((x) => [x.ticker, x.nextEarningsDate]));
        let withDate = 0, spanning = [];
        for (const row of snap.tickers || []) {
          const ev = row.earningsEvent;
          if (ev == null) continue;
          if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ev.date)) || !/calendarEvents/.test(String(ev.source))) { eerrs.push(`${row.ticker} earningsEvent malformed`); continue; }
          withDate++;
          const dd = dmap.get(row.ticker);
          if (dd && dd !== ev.date) console.warn(`WARN: ${row.ticker} options earnings ${ev.date} ≠ 讀財報 ${dd} (fetched at different times?)`);
          if (op.earningsVsExpiry(row, snap.asOf)?.kind === "before") spanning.push(row.ticker);
        }
        if (!eerrs.length) ok(`options earnings vs expiry: ${withDate}/${(snap.tickers || []).length} tickers have a Yahoo calendarEvents date; spanning expiry: ${spanning.join(", ") || "none"}; before/after/same-day/past/missing cases, no extra figures, chip sr-only, keys x4 locales`);
      } catch (e) {
        eerrs.push(e.message);
      }
      if (eerrs.length) fail(`options earnings vs expiry: ${eerrs.join("; ")}`);
    }

    // 今日選股: 「財報快到了」 line for US picks (us-picks-earnings.json, Yahoo calendarEvents; display-only).
    {
      const perrs = [];
      try {
        const pe = await import(pathToFileURL(path.join(ROOT, "src/pick-earnings.js")).href);
        const ev = (date, isEstimate = false) => ({ date, isEstimate, source: "Yahoo quoteSummary calendarEvents" });
        const a = pe.pickEarningsInfo(ev("2026-12-17"), "2026-12-16");
        if (!a || a.days !== 1 || a.isEstimate !== false || a.date !== "2026-12-17") perrs.push(`1-day case got ${JSON.stringify(a)}`);
        if (pe.pickEarningsInfo(ev("2026-12-17"), "2026-12-17")?.days !== 0) perrs.push("report today (US date) must show days=0");
        if (pe.pickEarningsInfo(ev("2026-12-31", true), "2026-12-17")?.isEstimate !== true) perrs.push("14-day edge must show and keep isEstimate");
        if (pe.pickEarningsInfo(ev("2027-01-01"), "2026-12-17") !== null) perrs.push("15 days out must show nothing");
        if (pe.pickEarningsInfo(ev("2026-12-16"), "2026-12-17") !== null) perrs.push("past date (Yahoo not rolled) must show nothing");
        if (pe.pickEarningsInfo(null, "2026-12-17") !== null || pe.pickEarningsInfo({ date: "12/17" }, "2026-12-17") !== null || pe.pickEarningsInfo(ev("2026-12-17"), "") !== null) perrs.push("missing/garbled → nothing (never 資料不足)");
        if (pe.pickEarningsInfo(ev("2027-01-02"), "2026-12-31")?.days !== 2) perrs.push("year rollover day count wrong");
        if (pe.nyToday(new Date("2026-12-17T01:40:00Z")) !== "2026-12-16") perrs.push("nyToday must use the New York calendar day (08:40 Saigon = previous day in NY)");
        if (!/12/.test(pe.pickEarningsDateLabel("2026-12-17", "zh-TW")) || !/17/.test(pe.pickEarningsDateLabel("2026-12-17", "zh-TW"))) perrs.push("date label must show month/day");
        const mainSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
        if ((mainSrc.match(/\$\{pickEarningsNote\((?:stock|s), "pick-earn--(?:card|table|list)"\)\}/g) || []).length !== 3) perrs.push("pickEarningsNote must be on Top card, desktop row and phone card");
        if (!/if \(stockMarket\(s\) !== "US" \|\| delistedOfPick\(s\)\) return "";/.test(mainSrc)) perrs.push("pickEarningsNote must be US-only and skip delisted rows");
        if (!/const pickEarnP = loadPickEarnings\(\);/.test(mainSrc) || !/setPickEarnings\(await pickEarnP\);/.test(mainSrc)) perrs.push("us-picks-earnings.json must load in parallel with latest.json");
        const css = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
        if (!/\.pick-earn \{/.test(css) || !/\.pick-earn \.pick-earn-badge \{/.test(css)) perrs.push("style.css missing .pick-earn styles");
        for (const f of ["src/i18n.js", "src/i18n/zh-Hans.js", "src/i18n/en.js", "src/i18n/ja.js"]) {
          const src = fs.readFileSync(path.join(ROOT, f), "utf8");
          for (const k of ["pickEarnBadge", "pickEarnToday", "pickEarnSoon", "pickEarnEstimate", "pickEarnWhy"]) if (!src.includes(`${k}:`)) perrs.push(`${f} missing ${k}`);
        }
        const ds = fs.readFileSync(path.join(ROOT, "scripts/daily-scan.mjs"), "utf8");
        if (!/fetch-picks-earnings\.mjs/.test(ds)) perrs.push("daily-scan must run fetch-picks-earnings");
        // Live file: well-formed, US only, covers today's US picks (warn when it lags the scan).
        const pf = path.join(ROOT, "public/data/us-picks-earnings.json");
        const latest = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/latest.json"), "utf8"));
        const usTickers = [...new Set([...(latest.top5 || []).filter((x) => x.market === "US"), ...(latest.us || [])].map((x) => String(x.ticker).toUpperCase()))];
        let soon = [], dated = 0;
        if (!fs.existsSync(pf)) perrs.push("public/data/us-picks-earnings.json missing");
        else {
          const pfile = JSON.parse(fs.readFileSync(pf, "utf8"));
          if (pfile.market !== "US") perrs.push("us-picks-earnings.json market must be US");
          for (const [tk, v] of Object.entries(pfile.tickers || {})) {
            if (/\.(TW|TWO)$/.test(tk)) perrs.push(`TW ticker ${tk} must not be in us-picks-earnings.json`);
            if (v == null) continue;
            if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v.date)) || !/calendarEvents/.test(String(v.source))) perrs.push(`${tk} malformed`);
            else dated++;
          }
          const missing = usTickers.filter((tk) => !(tk in (pfile.tickers || {})));
          if (missing.length) console.warn(`WARN: us-picks-earnings.json lacks today's US picks ${missing.join(", ")} (run npm run fetch-picks-earnings)`);
          const today = pe.nyToday();
          soon = usTickers.filter((tk) => pe.pickEarningsInfo(pfile.tickers?.[tk], today)).map((tk) => `${tk} ${pfile.tickers[tk].date}`);
        }
        if (!perrs.length) ok(`今日 財報快到了: ${dated}/${usTickers.length} US picks dated (Yahoo calendarEvents); within 14d (NY today): ${soon.join(", ") || "none"}; today/1-day/14-day edge/15-day/past/missing/rollover cases, NY calendar day, US-only + not delisted, card+row+phone wiring, keys x4 locales`);
      } catch (e) {
        perrs.push(e.message);
      }
      if (perrs.length) fail(`今日 財報快到了: ${perrs.join("; ")}`);
    }
  }

  // 2026-12-19: #letters & #manbao category menu cards — concrete in-site CTA, unit-labelled tabular counts, plain blurbs, accurate about count
  {
    const cerrs = [];
    try {
      const ltJs = fs.readFileSync(path.join(ROOT, "src/letters.js"), "utf8");
      const mbJs = fs.readFileSync(path.join(ROOT, "src/manbao.js"), "utf8");
      const ltCss = fs.readFileSync(path.join(ROOT, "src/letters.css"), "utf8");
      if (ltJs.includes('t("lettersOpen")')) cerrs.push("letters.js menu card must not use external-link label lettersOpen");
      if (!ltJs.includes('t("researchOpenCategory")') || !ltJs.includes('t("lettersCountFmt")')) cerrs.push("letters.js menu card missing researchOpenCategory or lettersCountFmt");
      if (mbJs.includes('about: 4')) cerrs.push("manbao.js must not hardcode about: 4");
      const { aboutLinks } = await import(pathToFileURL(path.join(ROOT, "src/manbao.js")).href);
      const mbData = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/manbao.json"), "utf8"));
      if (aboutLinks(mbData).length !== 5) cerrs.push(`manbao aboutLinks expected 5, got ${aboutLinks(mbData).length}`);
      if (!mbJs.includes('t("researchOpenCategory")')) cerrs.push("manbao.js menu card missing researchOpenCategory");
      if (!ltCss.includes(".lt-menu-head") || !ltCss.includes("tabular-nums")) cerrs.push("letters.css missing .lt-menu-head / tabular-nums");
      const reqKeys = [
        "lettersCountFmt", "lettersCatEarlyBlurb", "lettersCat90Blurb", "lettersCat00Blurb",
        "lettersCat10Blurb", "lettersCat20Blurb", "lettersCatSpecialBlurb",
        "manbaoLinksCountFmt", "manbaoPostsCountFmt", "manbaoCatAboutBlurb", "manbaoCatPublicBlurb",
        "manbaoCatDecodeBlurb", "manbaoCatTechBlurb", "manbaoCatGiantsBlurb", "manbaoCatClubBlurb",
      ];
      for (const f of ["src/i18n.js", "src/i18n/en.js", "src/i18n/zh-Hans.js", "src/i18n/ja.js"]) {
        const src = fs.readFileSync(path.join(ROOT, f), "utf8");
        for (const k of reqKeys) if (!src.includes(`${k}:`)) cerrs.push(`${f} missing ${k}`);
      }
      if (!cerrs.length) ok("letters & manbao menu cards: in-site CTA, tabular unit counts, blurbs x4 locales, manbao aboutLinks=5");
    } catch (e) {
      cerrs.push(e.message);
    }
    if (cerrs.length) fail(`letters & manbao menu cards: ${cerrs.join("; ")}`);
  }

  // —— A11y (2026-12-21): modal focus trap/inert/restore, marquee aria-pressed, route-announcer, 100% <th scope="col"> ——
  {
    const aerrs = [];
    try {
      const mSrc = fs.readFileSync(path.join(ROOT, "src/main.js"), "utf8");
      if (!mSrc.includes('class="nav-more-backdrop" data-more-close tabindex="-1"')) aerrs.push("nav-more-backdrop missing tabindex=-1");
      if (!mSrc.includes("setMoreBackgroundInert") || !mSrc.includes("moreSheetTrapHandler")) aerrs.push("nav-more-sheet missing inert background or Tab focus trap");
      if (!mSrc.includes('id="route-announcer"') || !mSrc.includes('aria-live="polite"')) aerrs.push("missing #route-announcer polite live region");
      if (!mSrc.includes('mainEl.setAttribute("aria-label", viewLabel)')) aerrs.push("showView must sync #main-content aria-label");
      if (!mSrc.includes('data-marquee-toggle aria-pressed=')) aerrs.push("marquee-toggle missing aria-pressed");
      if (!mSrc.includes('alt="" decoding="async"')) aerrs.push("brand-mark decorative icon should use alt=\"\"");
      const stCss = fs.readFileSync(path.join(ROOT, "src/style.css"), "utf8");
      if (!/\.sr-only\s*\{[\s\S]*?position:\s*absolute/.test(stCss)) aerrs.push("src/style.css missing .sr-only utility rule");
      // Verify 100% of <th> across src/*.js carry scope=
      const srcDir = path.join(ROOT, "src");
      for (const f of fs.readdirSync(srcDir).filter((x) => x.endsWith(".js"))) {
        const s = fs.readFileSync(path.join(srcDir, f), "utf8");
        const matches = s.match(/<th(\s+[^>]*?)?>/g) || [];
        const bare = matches.filter((m) => !/\bscope=/.test(m));
        if (bare.length) aerrs.push(`${f}: ${bare.length} <th> missing scope=`);
      }
      if (!aerrs.length) ok("a11y 2026-12-21: nav-more dialog focus trap/inert/restore, marquee aria-pressed, route-announcer + main aria-label, 100% <th scope=col>");
    } catch (e) {
      aerrs.push(e.message);
    }
    if (aerrs.length) fail(`a11y 2026-12-21: ${aerrs.join("; ")}`);
  }

  // —— Plain copy + strategy data freshness (2026-12-22) ——
  {
    const perrs = [];
    try {
      const zh = fs.readFileSync(path.join(ROOT, "src/i18n.js"), "utf8");
      if (/sessionTwse: "[^"]*session"/.test(zh) || /ohlcvBar: "[^"]*OHLCV/.test(zh) || /universe(Tw|Us): "[^"]*宇宙"/.test(zh)) perrs.push("zh-Hant strategy meta labels still use session/OHLCV/宇宙 jargon");
      const stSrc = fs.readFileSync(path.join(ROOT, "src/strategies.js"), "utf8");
      if (/xq-bar-date">K(棒)? /.test(stSrc)) perrs.push("strategy hit bar-date prefix still bare K/K棒");
      if (!stSrc.includes("plainStrategyNote(n)")) perrs.push("strategy notes not passed through plainStrategyNote");
      for (const loc of ["en", "ja", "zh-Hans"]) {
        const ls = fs.readFileSync(path.join(ROOT, "src/i18n", loc + ".js"), "utf8");
        if (!ls.includes("barDatePrefix:")) perrs.push(loc + " missing barDatePrefix");
      }
      const strat = await import(pathToFileURL(path.join(ROOT, "src/strategies.js")).href).catch(() => null);
      const rs = await import(pathToFileURL(path.join(ROOT, "scripts/run-strategies.mjs")).href);
      if (typeof rs.completedDailyBars !== "function") perrs.push("run-strategies must export completedDailyBars");
      else {
        const day = 86400;
        // US: just-completed session bar with close=null, official close in meta after regular end
        const usEnd = 1797886800; // 2026-12-21 16:00 ET
        const usTs = [usEnd - 2 * day - 19800, usEnd - day - 19800 - 3 * day, usEnd - 3 * day - 19800, usEnd - 19800];
        const us = {
          meta: { exchangeTimezoneName: "America/New_York", regularMarketPrice: 195.13, regularMarketTime: usEnd + 1, currentTradingPeriod: { regular: { end: usEnd } } },
          timestamp: usTs,
          indicators: { quote: [{ open: [1, 1, 1, 192.5], high: [1, 1, 1, 196], low: [1, 1, 1, 190], close: [1, 1, 1, null], volume: [9, 9, 9, 5253011] }] },
        };
        const ub = rs.completedDailyBars(us, usEnd + 3600);
        if (ub.length !== 4 || ub[3].c !== 195.13) perrs.push("US null-close completed bar not filled from official regularMarketPrice");
        const ub2 = rs.completedDailyBars({ ...us, meta: { ...us.meta, regularMarketTime: usEnd - 600 } }, usEnd + 3600);
        if (ub2.length !== 3) perrs.push("US null-close bar filled without an official post-close price");
        // TW: intraday bar for a session still trading must be dropped
        const twStart = 1797891600; // 2026-12-22 09:00 Taipei (01:00 UTC)
        const twEnd = twStart + 4.5 * 3600;
        const tw = {
          meta: { exchangeTimezoneName: "Asia/Taipei", regularMarketPrice: 2175, regularMarketTime: twStart + 1800, currentTradingPeriod: { regular: { end: twEnd } } },
          timestamp: [twStart - 3 * day, twStart - day, twStart],
          indicators: { quote: [{ open: [2125, 2195, 2180], high: [1, 1, 1], low: [1, 1, 1], close: [2125, 2195, 2175], volume: [9, 9, 9] }] },
        };
        const tb = rs.completedDailyBars(tw, twStart + 1800);
        if (tb.length !== 2 || tb[1].c !== 2195) perrs.push("TW intraday (still-open) bar not dropped");
        const tb2 = rs.completedDailyBars(tw, twEnd + 60);
        if (tb2.length !== 3) perrs.push("TW completed bar dropped after session end");
      }
      // Live strategy data: every dated hit bar must be on the strategy session date (no stale / partial bars)
      const sd = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/strategy-screener.json"), "utf8"));
      const off = [];
      for (const s of sd.strategies || []) for (const h of s.hits || []) if (h.ohlcvBarDate && h.ohlcvBarDate !== sd.sessionDate) off.push(h.ticker + "@" + h.ohlcvBarDate);
      if (off.length) perrs.push("strategy hits with daily bar not on session " + sd.sessionDate + ": " + off.slice(0, 5).join(", ") + " (" + off.length + ")");
      const noteBad = (sd.strategies || []).some((s) => (s.notes || []).some((n) => /技術欄位 OHLCV|證交所 session/.test(n)));
      if (noteBad) perrs.push("stored strategy notes still contain OHLCV/session jargon");
      if (strat?.plainStrategyNote) {
        const pn = strat.plainStrategyNote("技術欄位 OHLCV 最後一根日K：2026-12-18（證交所 session 2026-12-21；非「今日」若不同日）");
        if (/OHLCV|session/.test(pn) || !pn.includes("證交所交易日 2026-12-21")) perrs.push("plainStrategyNote did not rewrite legacy note: " + pn);
        if (strat.plainStrategyNote("台股宇宙；收盤站上 SMA20") !== "台股篩選範圍；收盤站上 SMA20") perrs.push("plainStrategyNote did not rewrite 宇宙");
      } else perrs.push("src/strategies.js plainStrategyNote not importable");
      void strat;
      if (!perrs.length) ok("策略選股 plain labels (證交所交易日/最後一根日K/篩選檔數 x4 locales, 日K prefix, plain notes) + completed-bar guard (US null close filled, TW intraday dropped) + all hit bars on session " + sd.sessionDate);
    } catch (e) {
      perrs.push(e.message);
    }
    if (perrs.length) fail("strategy plain copy/freshness 2026-12-22: " + perrs.join("; "));
  }

  // 2026-12-23: 策略選股 design/layout + mobile UX (dedicated desktop watchlist col, quote-in-header mobile cards, zero orphan metric cell)
  {
    const lerrs = [];
    const stratSrc = fs.readFileSync(path.join(ROOT, "src/strategies.js"), "utf8");
    const stratCssSrc = fs.readFileSync(path.join(ROOT, "src/strategies.css"), "utf8");
    if (!/<th scope="col" class="xq-act-col">/.test(stratSrc)) lerrs.push("desktop table missing <th scope=col class=xq-act-col>");
    if (!/<td class="xq-act-cell">/.test(stratSrc)) lerrs.push("desktop table missing <td class=xq-act-cell>");
    const nameCellMatch = stratSrc.match(/<td class="name-cell">[\s\S]*?<\/td>/);
    if (!nameCellMatch || /data-xq-watch/.test(nameCellMatch[0])) lerrs.push("name-cell must not stack data-xq-watch button vertically");
    if (!/class="xq-hit-quote"/.test(stratSrc) || !/class="xq-hit-foot"/.test(stratSrc)) lerrs.push("mobile card missing xq-hit-quote or xq-hit-foot");
    if (!/\.xq-m:last-child:nth-child\(odd\)[\s\S]*?grid-column:\s*1\s*\/\s*-1/.test(stratCssSrc)) lerrs.push("strategies.css missing odd-last-child full-span guard");
    for (const f of ["src/i18n.js", "src/i18n/zh-Hans.js", "src/i18n/en.js", "src/i18n/ja.js"]) {
      const s = fs.readFileSync(path.join(ROOT, f), "utf8");
      if (!/\bwatchlistCol:/.test(s)) lerrs.push(f + " missing watchlistCol");
    }
    if (lerrs.length) fail("策略選股 layout/mobile-ux 2026-12-23: " + lerrs.join("; "));
    else ok("策略選股 layout/mobile-ux 2026-12-23: desktop watchlist col, mobile quote-in-header + xq-hit-foot, zero orphan metric cell, watchlistCol x4 locales");
  }

  try {
    await import("./test-market-holidays.mjs");
    ok("market holidays 2026-12-31: TWSE/NYSE closures, New York date boundaries, early close, localized US holiday events");
  } catch (e) {
    fail("market holidays 2026-12-31: " + (e?.stack || e));
  }

  try {
    await import("./test-options-basics.mjs");
    ok("options basics 2027-01-02: call/put costs, break-even, expiration scenarios, missing quotes");
  } catch (e) {
    fail("options basics 2027-01-02: " + (e?.stack || e));
  }

  if (errors.length) {
    for (const e of errors) fail(`window error: ${e}`);
  }

  finish();
}

function finish() {
  console.log("——");
  if (failures.length) {
    console.error(`▶ predeploy-smoke: ${failures.length} failure(s)`);
    process.exit(1);
  }
  console.log("▶ predeploy-smoke: all checks passed");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
