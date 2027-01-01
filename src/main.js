import "./style.css";
import { term, escapeHtml } from "./glossary.js";
import {
  t,
  applyDocumentLang,
  numberLocale,
  renderLangSwitcher,
  bindLangSwitcher,
  onLangChange,
  i18nReady,
} from "./i18n.js";
import { whyListHtml, whyPoints, riskPoints } from "./why-plain.js";
import { nyToday, pickEarningsInfo, pickEarningsDateLabel } from "./pick-earnings.js";
import { renderLogicSection, renderRegimeStrip } from "./logic.js";
// All 11 non-今日 routes: static shells from entry bundle, logic + route CSS via import() on first visit.
import {
  renderLookupSection,
  renderOptionsSection,
  renderEarningsSection,
  renderSoxlSection,
  renderTxfSection,
  renderStrategiesSection,
  renderResearchSection,
  renderPodcastsSection,
  renderLettersSection,
  renderManbaoSection,
  renderPaperShell,
} from "./section-shells.js";
import { startLiveQuotes, stopLiveQuotes, repaintLiveQuotes } from "./live-quotes.js";
import { initTablistA11y } from "./a11y-tabs.js";
import { initPageJump, refreshPageJump } from "./page-jump.js";
import "./page-jump.css";
import {
  renderUsMacroStripSlot,
  initUsMacroStrip,
} from "./us-macro.js";
import {
  renderTwMacroStripSlot,
  initTwMacroStrip,
} from "./tw-macro.js";


/** Archive notes end with「以 asOf 為準」(field-name jargon); the note already leads with the fetch time. */
function plainTimezoneNote(note) {
  return String(note).replace(/[，,；;]?\s*以\s*asOf\s*為準。?$/, "").replace(/[，,；;]\s*$/, "").replace(/([^。])$/, "$1。");
}
const DATA_URL = "./data/latest.json";
const TAIPEI_FX_URL = "./data/usd-twd-taipei.json";
const TW_INDEX_CLOSES_URL = "./data/tw-index-closes.json";
const PICK_EARNINGS_URL = "./data/us-picks-earnings.json";
const CORPORATE_ACTIONS_URL = "./data/corporate-actions.json";

/** Taiwan convention: 紅漲綠跌 */
function pctClass(n) {
  if (n == null || Number.isNaN(n)) return "flat";
  if (n > 0) return "up";
  if (n < 0) return "down";
  return "flat";
}

function fmtPct(n, digits = 2) {
  if (n == null || Number.isNaN(n)) return "—";
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(digits)}%`;
}

function fmtNum(n, digits = 2) {
  if (n == null || Number.isNaN(n)) return "—";
  return Number(n).toLocaleString(numberLocale(), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function fmtPrice(n, currency) {
  if (n == null || Number.isNaN(n)) return "—";
  const digits = currency === "TWD" && n >= 100 ? 0 : 2;
  const prefix = currency === "USD" ? "$" : currency === "TWD" ? "NT$" : "";
  return `${prefix}${fmtNum(n, digits)}`;
}

function fmtAsOf(iso) {
  try {
    const d = new Date(iso);
    return (
      d.toLocaleString(numberLocale(), {
        timeZone: "Asia/Taipei",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }) + t("taipei")
    );
  } catch {
    return iso;
  }
}

/** Compact header date for narrow phones; the full Taipei timestamp remains available. */
function fmtAsOfMobile(iso) {
  try {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Taipei",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      })
        .formatToParts(new Date(iso))
        .map(({ type, value }) => [type, value]),
    );
    return `${parts.month}/${parts.day} ${parts.hour}:${parts.minute}`;
  } catch {
    return iso;
  }
}

/** Plain-language chip: visible short label + full sentence as tooltip / accessible name. */
function chip(cls, label, tip) {
  const tipEsc = escapeHtml(tip);
  return `<span class="badge ${cls}" title="${tipEsc}" aria-label="${tipEsc}">${escapeHtml(label)}</span>`;
}

function smaBadges(stock) {
  // 2026-11-23: was cryptic 「SMA20↓」; now 「20日線下」 + a full sentence for hover / screen readers.
  const a20 = stock.aboveSma20
    ? chip("sma-on", `${t("chipMa20Above")}↑`, t("chipMa20AboveTip"))
    : chip("sma-off", `${t("chipMa20Below")}↓`, t("chipMa20BelowTip"));
  const a50 = stock.aboveSma50
    ? chip("sma-on", `${t("chipMa50Above")}↑`, t("chipMa50AboveTip"))
    : chip("sma-off", `${t("chipMa50Below")}↓`, t("chipMa50BelowTip"));
  return a20 + a50;
}

function screenBadges(screens) {
  if (!screens?.length) return "";
  return screens
    .map((s) => {
      const key = String(s);
      // 2026-11-23: bare 「A」「B」 had no explanation anywhere on the page.
      if (key === "A") return chip("screen", t("chipScreenA"), t("chipScreenATip"));
      if (key === "B") return chip("screen", t("chipScreenB"), t("chipScreenBTip"));
      if (key === "C") return `<span class="badge screen">${term("screenC", "C")}</span>`;
      if (key === "observe") return chip("screen observe", t("observe"), t("chipObserveTip"));
      return `<span class="badge screen">${escapeHtml(key)}</span>`;
    })
    .join("");
}

/** One-line legend under the list title so phone users (no hover) can read what the chips mean. */
function chipLegend() {
  return `<p class="chip-legend">${escapeHtml(t("chipLegend"))}</p>`;
}



/** Official publisher pages for 「熱門」 pills (real public URLs only). */
const INDEX_OFFICIAL_URLS = {
  tw: "https://www.twse.com.tw/zh/indices/taiex/mi-5min-indices.html",
  otc: "https://www.tpex.org.tw/zh-tw/mainboard/trading/info/daily-indices.html",
  spx: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
  nasdaq: "https://www.nasdaq.com/market-activity/index/comp",
  sox: "https://www.nasdaq.com/market-activity/index/sox",
  // CBC publishes Taipei Forex (台北外匯經紀) interbank closing USD/TWD
  usdTwd: "https://www.cbc.gov.tw/tw/lp-645-1.html",
};

function renderIndexStrip(indices) {
  const chips = [];

  const pushPct = (key, labelHtml, item) => {
    if (!item) return;
    const incomplete = item.incomplete;
    // Never print 資料不全 on the strip: show the value (with its own date) or a plain dash.
    const val = item.value != null ? fmtNum(item.value, 2) : "—";
    const dateTag = item.date && /^\d{4}-\d{2}-\d{2}$/.test(item.date)
      ? `<span class="asof-tag" data-lq-field="date">${item.date.slice(5, 7)}/${item.date.slice(8, 10)}</span>`
      : "";
    const pct =
      item.dayPct != null
        ? `<div data-lq-field="dayPct" class="pct ${pctClass(item.dayPct)}">${fmtPct(item.dayPct)}</div>`
        : "";
    const session =
      item.session === "intraday"
        ? ` · ${term("intraday", t("intraday"))}`
        : "";
    const href = INDEX_OFFICIAL_URLS[key];
    const tip = [
      item.name || key,
      item.date ? `${t("dataAsOf")} ${item.date}${item.stale ? "（上次成功值）" : ""}` : null,
      item.source || null,
      "official ↗",
    ].filter(Boolean).join(" · ");
    const title = href ? `title="${escapeHtml(tip)}"` : "";
    const otcOfficialAttrs =
      key === "otc" && item.value != null
        ? ` data-lq-tpex-close="${escapeHtml(String(item.value))}" data-lq-tpex-date="${
            item.date && /^\d{4}-\d{2}-\d{2}$/.test(item.date)
              ? `${item.date.slice(5, 7)}/${item.date.slice(8, 10)}`
              : ""
          }" data-lq-tpex-pct="${item.dayPct != null ? escapeHtml(String(item.dayPct)) : ""}"`
        : "";
    const inner = `
        <div class="label">${labelHtml}${session}${dateTag}</div>
        <div class="value" data-lq-field="value">${val}</div>
        ${pct}`;
    if (href) {
      chips.push(`
      <a class="index-chip ${incomplete && item.value == null ? "incomplete" : ""}" data-lq="index" data-lq-key="${escapeHtml(key)}"${otcOfficialAttrs} href="${escapeHtml(href)}"
         target="_blank" rel="noopener noreferrer" ${title}>${inner}
      </a>`);
    } else {
      chips.push(`
      <div class="index-chip ${incomplete ? "incomplete" : ""}" data-lq="index" data-lq-key="${escapeHtml(key)}"${otcOfficialAttrs}>${inner}
      </div>`);
    }
  };

  pushPct("tw", term("taiex", indices.tw?.name || t("taiex")), indices.tw);
  pushPct("otc", term("otc", indices.otc?.name || t("otc")), indices.otc);
  pushPct("spx", term("spx", indices.spx?.name || t("spx")), indices.spx);
  pushPct("nasdaq", term("nasdaq", indices.nasdaq?.name || t("nasdaq")), indices.nasdaq);
  pushPct("sox", term("sox", indices.sox?.name || t("sox")), indices.sox);

  if (indices.usdTwd) {
    const fx = indices.usdTwd;
    const show = fx.taipeiClose ?? fx.yahoo;
    const href = INDEX_OFFICIAL_URLS.usdTwd;
    const fxMd = /^\d{4}-\d{2}-\d{2}$/.test(fx.taipeiCloseDate || "")
      ? `${fx.taipeiCloseDate.slice(5, 7)}/${fx.taipeiCloseDate.slice(8, 10)}`
      : "";
    const tip = [
      "USD/TWD",
      fx.taipeiClose != null
        ? `${t("taipeiClose")}${fxMd ? ` ${fxMd}` : ""} ${fmtNum(fx.taipeiClose, 3)}（主數字）`
        : `${t("taipeiClose")} —`,
      fx.yahoo != null ? `Yahoo ${fmtNum(fx.yahoo, 3)}（副標）` : null,
      "CBC / 台北外匯 official ↗",
    ]
      .filter(Boolean)
      .join(" · ");
    chips.push(`
      <a class="index-chip" data-lq="index" data-lq-key="usdTwd"
         data-lq-taipei-close="${fx.taipeiClose != null ? escapeHtml(String(fx.taipeiClose)) : ""}"
         data-lq-taipei-date="${escapeHtml(fxMd)}"
         href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer"
         title="${escapeHtml(tip)}">
        <div class="label">${term("usdtwd", t("usdtwd"))}</div>
        <div class="value" data-lq-field="value">${fmtNum(show, 3)}</div>
        <div class="pct flat" data-lq-field="dayPct" style="font-size:0.7rem">
          ${escapeHtml(t("taipeiClose"))}${fxMd ? ` ${escapeHtml(fxMd)}` : ""} ${fx.taipeiClose != null ? fmtNum(fx.taipeiClose, 3) : "—"}
          · Yahoo ${fx.yahoo != null ? fmtNum(fx.yahoo, 3) : "—"}
        </div>
      </a>
    `);
  }

  if (!chips.length) {
    return `<div class="index-strip index-strip--marquee"></div>`;
  }

  const group = `<div class="index-marquee-group">${chips.join("")}</div>`;
  // Duplicate track for seamless ticker loop (desktop + mobile).
  return `
    <div class="index-strip index-strip--marquee">
      <div class="index-marquee" tabindex="0">
        <div class="index-marquee-track">
          ${group}
          <div class="index-marquee-group index-marquee-group--clone" aria-hidden="true" inert>${chips.join("").replace(/<a /g, '<a tabindex="-1" ')}</div>
        </div>
      </div>
    </div>`;
}

function renderTopCard(stock, rank) {
  const market =
    stock.market === "TW"
      ? term("twStock", t("twStock"))
      : stock.market === "US"
        ? term("usStock", t("usStock"))
        : escapeHtml(stock.market || "");
  const rsLabel =
    stock.rsVsIndexPp != null
      ? `<div class="metric"><div class="m-label">${term("rs", "RS")}</div><div class="m-val ${pctClass(stock.rsVsIndexPp)}">${fmtPct(stock.rsVsIndexPp)}</div></div>`
      : stock.priorClosePct != null
        ? `<div class="metric"><div class="m-label">${term("priorClose", t("priorCloseFull"))}</div><div class="m-val ${pctClass(stock.priorClosePct)}">${fmtPct(stock.priorClosePct)}</div></div>`
        : `<div class="metric"><div class="m-label">${term("rs", "RS")}</div><div class="m-val">—</div></div>`;

  const risk = riskHtml(stock);
  return `
    <article class="pick-card" data-lq="pick" data-lq-sym="${escapeHtml(stock.ticker)}">
      <div class="rank">TOP ${rank}</div>
      <div class="head">
        <div class="ticker-block">
          <div class="ticker">${escapeHtml(stock.ticker)}</div>
          <div class="name">${escapeHtml(stock.name || "")}</div>
        </div>
        <div class="price-block">
          <div class="price" data-lq-field="price">${fmtPrice(stock.price, stock.currency)}</div>
          <div class="day-pct ${pctClass(stock.dayPct)}" data-lq-field="dayPct">${fmtPct(stock.dayPct)}</div>
        </div>
      </div>
      <div class="flags">
        <span class="badge market">${market}</span>
        ${screenBadges(stock.screens)}
        ${smaBadges(stock)}
      </div>
      <div class="metrics">
        ${rsLabel}
        <div class="metric"><div class="m-label">${term("pct5d", t("pct5d"))}</div><div class="m-val ${pctClass(stock.pct5d)}">${fmtPct(stock.pct5d)}</div></div>
        <div class="metric"><div class="m-label">${term("pct1m", t("pct1m"))}</div><div class="m-val ${pctClass(stock.pct1m)}">${fmtPct(stock.pct1m)}</div></div>
        <div class="metric"><div class="m-label">${term("volRatio", t("volRatio"))}</div><div class="m-val">${stock.volRatio != null ? fmtNum(stock.volRatio, 2) + "×" : "—"}</div></div>
      </div>
      ${pickEarningsNote(stock, "pick-earn--card")}
      ${(stock.business || stock.why || risk) ? `<details class="fold-block card-fold"><summary>${escapeHtml(t("details"))}</summary>
        ${stock.business ? `<p class="card-text"><strong>${escapeHtml(t("business"))}</strong>　${escapeHtml(stock.business)}</p>` : ""}
        ${stock.why ? `<div class="card-text"><strong>${escapeHtml(t("reason"))}</strong>${whyListHtml(stock.why, escapeHtml)}</div>` : ""}
        ${risk ? `<p class="card-text risk"><strong>${escapeHtml(t("risk"))}</strong>　${risk}</p>` : ""}
      </details>` : ""}
    </article>
  `;
}

function linkRiskText(text, market) {
  let s = escapeHtml(text);
  // 漲停 is a TW-only concept; US lines never contain it (riskPoints rewords them).
  if (String(market || "").toUpperCase() !== "US") s = s.replace(/漲停/g, term("limitUp", t("limitUp")));
  s = s.replace(/動能/g, term("momentum", t("momentum")));
  return s;
}

/** Plain-language risk lines as escaped HTML joined by 「；」, or "" when there is no risk. */
function riskHtml(stock) {
  const market = stockMarket(stock);
  const pts = riskPoints(stock?.risk, market);
  return pts.length ? pts.map((p) => linkRiskText(p, market)).join("；") : "";
}

/* 2026-12-17 site check: a US pick reporting earnings soon (MU: 12/17 US) looked like any other
 * strong pick. us-picks-earnings.json (Yahoo calendarEvents, display-only) feeds one plain line on
 * the Top card, the desktop row and the phone card when the report is within 14 days (US date).
 * TW picks never show it; missing/past dates show nothing. */
let pickEarnings = new Map();

function setPickEarnings(file) {
  const m = new Map();
  const rows = file && file.market === "US" && file.tickers && typeof file.tickers === "object" ? file.tickers : {};
  for (const [k, v] of Object.entries(rows)) if (v) m.set(String(k).toUpperCase(), v);
  pickEarnings = m;
}

function pickEarningsNote(s, cls) {
  if (stockMarket(s) !== "US" || delistedOfPick(s)) return "";
  const info = pickEarningsInfo(pickEarnings.get(String(s?.ticker || "").toUpperCase()), nyToday());
  if (!info) return "";
  const date = pickEarningsDateLabel(info.date, numberLocale());
  const when = info.days === 0 ? t("pickEarnToday", { date }) : t("pickEarnSoon", { date, days: String(info.days) });
  return `<p class="pick-earn ${cls}" role="note"><span class="badge pick-earn-badge">${escapeHtml(t("pickEarnBadge"))}</span> <span class="pick-earn-when">${escapeHtml(when)}${info.isEstimate ? escapeHtml(t("pickEarnEstimate")) : ""}</span><span class="pick-earn-why">${escapeHtml(t("pickEarnWhy"))}</span></p>`;
}

async function loadPickEarnings() {
  try {
    const r = await fetch(PICK_EARNINGS_URL);
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}

/** One 「風險：…」 line (desktop table + mobile list share it so both show the same warning). */
function riskLine(s, cls) {
  const risk = riskHtml(s);
  return risk ? `<p class="${cls}">${escapeHtml(t("risk"))}：${risk}</p>` : "";
}

/* —— Delisted picks (display-only) ——
 * corporate-actions.json lists official mergers/delistings. A delisted ticker
 * can still come back from the price feed with its frozen last bars (ROKU kept
 * re-appearing with its 11/06 numbers), so on 今日選股 such a row is shown as
 * 已下市 with the official facts, moved to the end of its list, and skipped by
 * live quotes. Picks data and math are untouched. */
let pickDelisted = new Map();

function taipeiDay(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
  } catch {
    return "";
  }
}

function buildPickDelisted(source, asOf) {
  const day = taipeiDay(asOf);
  const m = new Map();
  const list = source?.corporateActions?.actions || source?.actions || [];
  for (const a of list) {
    const from = a.suspendedFrom || a.lastTradingDate;
    if (a?.ticker && from && day && day >= from) m.set(String(a.ticker).toUpperCase(), a);
  }
  return m;
}

async function loadCorporateActions() {
  try {
    const r = await fetch(CORPORATE_ACTIONS_URL);
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}

function delistedOfPick(s) {
  return pickDelisted.get(String(s?.ticker || "").toUpperCase()) || null;
}

/** Live rows first, delisted rows last (stable order otherwise). */
function liveFirst(list) {
  return [...list.filter((s) => !delistedOfPick(s)), ...list.filter((s) => delistedOfPick(s))];
}

function pickDelistedNote(s, ca, cls) {
  const cur = ca.currency || s.currency || "USD";
  const note = t("pickDelistedNote", {
    date: ca.lastTradingDate || "",
    acquirer: ca.acquirer || "",
    into: ca.acquirerTicker || "",
    cash: fmtPrice(ca.cashPerShare, cur),
    shares: ca.sharesPerShare != null ? fmtNum(ca.sharesPerShare, 4) : "—",
    suspended: ca.suspendedFrom || "",
  });
  const links = (ca.sources || [])
    .filter((x) => /^https:\/\//.test(x?.url || ""))
    .map((x) => `<a href="${escapeHtml(x.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(x.label || x.url)}</a>`)
    .join("、");
  return `<p class="${cls}" role="note"><span class="badge pick-delisted-badge">${escapeHtml(t("pickDelistedBadge"))}</span> ${escapeHtml(note)}${links ? `<span class="pick-delisted-src">${escapeHtml(t("delistedSource"))}${links}</span>` : ""}</p>`;
}

/** 掃描排除的已下市／價格停住股票（latest.excludedFromScan）：一行白話＋官方來源。 */
function excludedFromScanNote(data, market) {
  const items = (data?.excludedFromScan?.items || []).filter((x) => x && x.market === market);
  if (!items.length) return "";
  const list = items
    .map((x) => {
      if (x.status === "delisted") {
        const ca = pickDelisted.get(String(x.ticker || "").toUpperCase());
        return t("excludedDelisted", { ticker: x.ticker, date: x.lastTradingDate || x.lastBarDate || "", acquirer: ca?.acquirer || ca?.acquirerTicker || "—" });
      }
      if (x.status === "stale") return t("excludedStale", { ticker: x.ticker, date: x.lastBarDate || "", n: String(x.sessionsBehind ?? "") });
      return t("excludedFrozen", { ticker: x.ticker, n: String(x.frozenSessions ?? x.sessionsBehind ?? "") });
    })
    .join(t("listSep"));
  const links = items
    .flatMap((x) => x.sources || [])
    .filter((x) => /^https:\/\//.test(x?.url || ""))
    .map((x) => `<a href="${escapeHtml(x.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(x.label || x.url)}</a>`)
    .join("、");
  return `<p class="pick-excluded-note" role="note">${escapeHtml(t("pickExcludedNote", { n: String(items.length), list }))}${links ? ` <span class="pick-delisted-src">${escapeHtml(t("delistedSource"))}${links}</span>` : ""}</p>`;
}

function delistedPriceHtml(s, ca) {
  return `<span class="pick-delisted-price">${fmtPrice(s.price, s.currency)}</span><span class="pick-delisted-last">${escapeHtml(t("pickDelistedLast", { date: ca.lastTradingDate || "" }))}</span>`;
}

/* 2026-11-28 site check: desktop 清單 rows printed every 入選理由 bullet (5–7 lines that mostly
 * repeat the 今日／比大盤／5 日／約 1 月／量比 columns), so one row was 100–180px tall and 12 US picks
 * filled ~3 screens. The 理由 column now folds them like the phone cards (native <details>, count
 * badge) and keeps the 風險 line visible; a 「展開全部入選理由」 button per list opens them all. */
function whyFoldHtml(s, extra) {
  if (!s.why) return "";
  const n = whyPoints(s.why).length;
  if (!n) return "";
  return `<details class="fold-block card-fold why-fold ${extra}"><summary>${escapeHtml(t("whyPicked"))}<span class="lc-why-count">${n}</span></summary>${whyListHtml(s.why, escapeHtml)}</details>`;
}

function whyAllButton(list) {
  if (!list.some((s) => s.why && !delistedOfPick(s))) return "";
  return `<button type="button" class="why-all-btn" data-why-all aria-expanded="false">${escapeHtml(t("whyExpandAll"))}</button>`;
}

function bindWhyAll(root) {
  root.querySelectorAll("[data-why-all]").forEach((btn) => {
    const section = btn.closest(".section");
    if (!section) return;
    const folds = () => [...section.querySelectorAll("details.why-fold")];
    const sync = () => {
      const all = folds();
      const open = all.length > 0 && all.every((d) => d.open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = t(open ? "whyCollapseAll" : "whyExpandAll");
    };
    btn.addEventListener("click", () => {
      const want = btn.getAttribute("aria-expanded") !== "true";
      for (const d of folds()) d.open = want;
      sync();
    });
    section.addEventListener("toggle", sync, true);
  });
}

function tableRows(list) {
  return liveFirst(list)
    .map((s) => {
      const ca = delistedOfPick(s);
      if (ca) {
        return `
      <tr class="pick-row--delisted">
        <td><span class="ticker">${escapeHtml(s.ticker)}</span></td>
        <td class="name-cell">${escapeHtml(s.name || "")}</td>
        <td class="num">${delistedPriceHtml(s, ca)}</td>
        <td class="num">—</td>
        <td colspan="7">${pickDelistedNote(s, ca, "pick-delisted-note")}</td>
      </tr>`;
      }
      const rsVal = s.rsVsIndexPp ?? s.priorClosePct;
      const rsLabel =
        s.rsVsIndexPp != null
          ? fmtPct(s.rsVsIndexPp)
          : s.priorClosePct != null
            ? fmtPct(s.priorClosePct)
            : "—";
      return `
      <tr data-lq="pick" data-lq-sym="${escapeHtml(s.ticker)}">
        <td><span class="ticker">${escapeHtml(s.ticker)}</span></td>
        <td class="name-cell">${escapeHtml(s.name || "")}</td>
        <td class="num" data-lq-field="price">${fmtPrice(s.price, s.currency)}</td>
        <td class="num ${pctClass(s.dayPct)}" data-lq-field="dayPct">${fmtPct(s.dayPct)}</td>
        <td class="num ${pctClass(rsVal)}">${rsLabel}</td>
        <td class="num ${pctClass(s.pct5d)}">${fmtPct(s.pct5d)}</td>
        <td class="num ${pctClass(s.pct1m)}">${fmtPct(s.pct1m)}</td>
        <td class="num">${s.volRatio != null ? fmtNum(s.volRatio, 2) + "×" : "—"}</td>
        <td>${smaBadges(s)}</td>
        <td>${screenBadges(s.screens)}</td>
        <td class="why-cell">${whyFoldHtml(s, "why-fold--table")}${riskLine(s, "why-risk")}${pickEarningsNote(s, "pick-earn--table")}</td>
      </tr>`;
    })
    .join("");
}

function mobileCards(list) {
  return liveFirst(list)
    .map((s) => {
      const ca = delistedOfPick(s);
      if (ca) {
        return `
      <div class="list-card list-card--delisted">
        <div class="lc-head">
          <div>
            <span class="ticker lc-ticker">${escapeHtml(s.ticker)}</span>
            <span class="lc-name">${escapeHtml(s.name || "")}</span>
          </div>
          <div class="lc-price">${delistedPriceHtml(s, ca)}</div>
        </div>
        ${pickDelistedNote(s, ca, "pick-delisted-note")}
      </div>`;
      }
      const rs =
        s.rsVsIndexPp != null
          ? `<span class="${pctClass(s.rsVsIndexPp)}">${term("rs", "RS")} ${fmtPct(s.rsVsIndexPp)}</span>`
          : s.priorClosePct != null
            ? `<span class="${pctClass(s.priorClosePct)}">${term("priorClose", t("priorClose"))} ${fmtPct(s.priorClosePct)}</span>`
            : "";
      return `
      <div class="list-card" data-lq="pick" data-lq-sym="${escapeHtml(s.ticker)}">
        <div class="lc-head">
          <div>
            <span class="ticker" style="font-family:var(--mono);font-weight:600">${escapeHtml(s.ticker)}</span>
            <span style="color:var(--text-muted);font-size:0.85rem;margin-left:0.35rem">${escapeHtml(s.name || "")}</span>
          </div>
          <div style="text-align:right">
            <div style="font-family:var(--mono)" data-lq-field="price">${fmtPrice(s.price, s.currency)}</div>
            <div class="${pctClass(s.dayPct)}" data-lq-field="dayPct" style="font-family:var(--mono);font-weight:600">${fmtPct(s.dayPct)}</div>
          </div>
        </div>
        <div class="lc-metrics">
          ${rs}
          <span class="${pctClass(s.pct5d)}">${term("pct5d", "5d")} ${fmtPct(s.pct5d)}</span>
          <span class="${pctClass(s.pct1m)}">${term("pct1m", "1m")} ${fmtPct(s.pct1m)}</span>
          <span>${term("volRatio", t("volRatio"))} ${s.volRatio != null ? fmtNum(s.volRatio, 2) + "×" : "—"}</span>
        </div>
        <div class="flags" style="margin-bottom:0.4rem">${smaBadges(s)}${screenBadges(s.screens)}</div>
        ${riskLine(s, "lc-why lc-risk")}
        ${pickEarningsNote(s, "pick-earn--list")}
        ${s.why ? `<details class="fold-block card-fold lc-why-fold why-fold"><summary>${escapeHtml(t("whyPicked"))}<span class="lc-why-count">${whyPoints(s.why).length}</span></summary><div class="lc-why">${whyListHtml(s.why, escapeHtml)}</div></details>` : ""}
      </div>`;
    })
    .join("");
}

function renderListHeaders() {
  return `
    <tr>
      <th scope="col">${term("ticker", t("ticker"))}</th>
      <th scope="col">${escapeHtml(t("name"))}</th>
      <th class="num" scope="col">${escapeHtml(t("price"))}</th>
      <th class="num" scope="col">${term("dayPct", t("dayPct"))}</th>
      <th class="num" scope="col">${term("rs", "RS")}／${term("priorClose", t("priorClose"))}</th>
      <th class="num" scope="col">${term("pct5d", t("pct5d"))}</th>
      <th class="num" scope="col">${term("pct1m", t("pct1m"))}</th>
      <th class="num" scope="col">${term("volRatio", t("volRatio"))}</th>
      <th scope="col">${escapeHtml(t("ma"))}</th>
      <th scope="col">${term("screening", t("screening"))}</th>
      <th scope="col">${escapeHtml(t("reason"))}</th>
    </tr>`;
}


function stockMarket(s) {
  if (!s) return "US";
  if (s.market === "TW" || s.market === "US") return s.market;
  return String(s.ticker || "").toUpperCase().endsWith(".TW") ? "TW" : "US";
}



function renderTop5ByMarket(top5, market) {
  const marketLabel = market === "US" ? t("usStock") : t("twStock");
  const list = top5.filter((s) => stockMarket(s) === market);
  if (!list.length) {
    const otherMarket = market === "US" ? "TW" : "US";
    const other = top5.filter((s) => stockMarket(s) === otherMarket);
    if (!other.length) {
      return `<div class="empty-state">${escapeHtml(t("emptyTop", { market: marketLabel }))}</div>`;
    }
    const otherLabel = otherMarket === "US" ? t("usStock") : t("twStock");
    const chips = other
      .map((s) => `<li><span class="top-elsewhere-rank">${top5.indexOf(s) + 1}</span>${escapeHtml(String(s.ticker || "").replace(/\.TW(O)?$/i, ""))}<span class="top-elsewhere-name">${escapeHtml(s.name || "")}</span></li>`)
      .join("");
    return `
      <div class="empty-state top-elsewhere" role="note">
        <p class="top-elsewhere-lead">${escapeHtml(t("topElsewhereLead", { market: marketLabel, other: otherLabel, n: other.length }))}</p>
        <p class="top-elsewhere-why">${escapeHtml(t("topElsewhereWhy", { market: marketLabel }))}</p>
        <ol class="top-elsewhere-list" aria-label="${escapeHtml(t("topElsewhereListLabel", { other: otherLabel }))}">${chips}</ol>
        <button type="button" class="top-elsewhere-btn" data-tab-jump="${otherMarket.toLowerCase()}">${escapeHtml(t("topElsewhereBtn", { other: otherLabel }))}</button>
      </div>`;
  }
  // Some of today's Top 5 sit in the other market → ranks here skip (e.g. 1·2·3·5). Say why in one line
  // and name the missing ranks, with a jump to the other tab (2026-11-25).
  const otherMarket = market === "US" ? "TW" : "US";
  const missing = top5.filter((s) => stockMarket(s) === otherMarket);
  let mixedNote = "";
  if (missing.length) {
    const otherLabel = otherMarket === "US" ? t("usStock") : t("twStock");
    const ranks = missing.map((s) => top5.indexOf(s) + 1).join("、");
    const names = missing
      .map((s) => `<span class="top-mixed-pick"><span class="top-elsewhere-rank">${top5.indexOf(s) + 1}</span>${escapeHtml(String(s.ticker || "").replace(/\.TW(O)?$/i, ""))}${s.name ? ` <span class="top-elsewhere-name">${escapeHtml(s.name)}</span>` : ""}</span>`)
      .join("");
    mixedNote = `
      <div class="top-mixed-note" role="note">
        <p class="top-mixed-text">${escapeHtml(t("topMixedNote", { ranks, other: otherLabel }))}</p>
        <details class="top-mixed-more">
          <summary>${escapeHtml(t("topMixedWhy"))}</summary>
          <p class="top-mixed-more-text">${escapeHtml(t("topMixedNote", { ranks, other: otherLabel }))}</p>
        </details>
        <div class="top-mixed-row">${names}<button type="button" class="top-mixed-btn" data-tab-jump="${otherMarket.toLowerCase()}">${escapeHtml(t("topMixedBtn", { other: otherLabel }))}</button></div>
      </div>`;
  }
  // Desktop (≥960px): the note becomes the first tile of the card row (same height as the cards) instead of a
  // full-width banner above 1–4 cards that left half the row empty (2026-12-12). Phone/tablet layout unchanged.
  const tiles = list.length + 1;
  const tileClass = mixedNote && tiles <= 4 ? ` top5-block--mixed top5-block--tiles-${tiles}` : "";
  return `<div class="top5-block${tileClass}">${mixedNote}<div class="top5-grid">${list
    .map((s) => renderTopCard(s, top5.indexOf(s) + 1))
    .join("")}</div></div>`;
}


function getViews() {
  return [
    { id: "today", label: t("navToday"), hash: "today" },
    { id: "logic", label: t("navLogic"), hash: "logic" },
    { id: "research", label: t("navResearch"), hash: "research" },
    { id: "strategies", label: t("navStrategies"), hash: "strategies" },
    { id: "options", label: t("navOptions"), hash: "options" },
    { id: "earnings", label: t("navEarnings"), hash: "earnings" },
    { id: "lookup", label: t("navLookup"), hash: "lookup" },
    { id: "soxl", label: t("navSoxl"), hash: "soxl" },
    { id: "txf", label: t("navTxf"), hash: "txf" },
    { id: "podcasts", label: t("navPodcasts"), hash: "podcasts" },
    { id: "letters", label: t("navLetters"), hash: "letters" },
    { id: "manbao", label: t("navManbao"), hash: "manbao" },
    { id: "paper", label: t("navPaper"), hash: "paper" },
  ];
}

/** Primary mobile bottom tabs (≤5). Secondary live under 「更多」. */
const MOBILE_PRIMARY = ["today", "strategies", "paper", "research"];
const MOBILE_MORE = ["logic", "options", "earnings", "lookup", "soxl", "txf", "podcasts", "letters", "manbao"];

const HASH_ALIASES = {
  today: "today",
  logic: "logic",
  research: "research",
  strategies: "strategies",
  options: "options",
  earnings: "earnings",
  lookup: "lookup",
  quote: "lookup",
  soxl: "soxl",
  txf: "txf",
  "futures-tw": "txf",
  台指期: "txf",
  臺指期: "txf",
  "tx-futures": "txf",
  podcasts: "podcasts",
  podcast: "podcasts",
  名人podcast: "podcasts",
  "celebrity-podcasts": "podcasts",
  godzilla: "podcasts",
  jensen: "podcasts",
  xiaojun: "podcasts",
  whynottv: "podcasts",
  "zhang-junan": "podcasts",
  zhangjunan: "podcasts",
  "張濬安": "podcasts",
  whynot: "podcasts",
  huang: "podcasts",
  "jensen-huang": "podcasts",
  "黃仁勳": "podcasts",
  nvidia: "podcasts",
  letters: "letters",
  berkshire: "letters",
  buffett: "letters",
  股東信: "letters",
  股东信: "letters",
  巴菲特: "letters",
  manbao: "manbao",
  "mann-pro": "manbao",
  曼報: "manbao",
  曼报: "manbao",
  "曼報pro": "manbao",
  "曼報Pro": "manbao",
  paper: "paper",
  // retired social → home
  social: "today",
  danmaku: "today",
  "social-digest": "today",
  giscus: "today",
  help: "logic",
  glossary: "logic",
  bookshelf: "research",
  library: "research",
  研究: "research",
  "us-options": "options",
  選擇權: "options",
  美股選擇權: "options",
  mcmillan: "options",
  "讀財報": "earnings",
  reports: "earnings",
  "us-earnings": "earnings",
  財報: "earnings",
  查股: "lookup",
  個股: "lookup",
  "stock-lookup": "lookup",
  "us-quote": "lookup",
  "tw-quote": "lookup",
  "soxl-desk": "soxl",
  semiconductor: "soxl",
  半導體: "soxl",
  三倍半導體: "soxl",
  台指期貨: "txf",
  臺股期貨: "txf",
  哥吉拉: "podcasts",
  哥吉拉心法: "podcasts",
  "godzilla-playbook": "podcasts",
  playbook: "podcasts",
  黃仁勳: "podcasts",
  "jen-hsun": "podcasts",
  etl: "podcasts",
  method: "logic",
  邏輯: "logic",
};

const NAV_ICONS = {
  today: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2zm12 8H5v10h14V10zm-2-5H7v2h10V5z"/></svg>`,
  logic: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 2h2v2h-2v-2zm3 0h2v2h-2v-2zm-3 3h2v2h-2v-2zm3 0h2v2h-2v-2zm3-3h2v5h-2v-5z"/></svg>`,
  research: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5zM8 12h8v1.5H8V12zm0 3.5h8V17H8v-1.5zm0 3.5h5V20.5H8V19z"/></svg>`,
  strategies: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 19h16v2H4v-2zm2.5-3.5 4-4 3 3L21 6.5 19.5 5l-6 7.5-3-3L4 14.5l2.5 1z"/></svg>`,
  options: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 12a8 8 0 1 1 16 0H4zm8-6a6 6 0 0 0-5.65 4h11.3A6 6 0 0 0 12 6zm0 12a6 6 0 0 0 5.65-4H6.35A6 6 0 0 0 12 18z"/></svg>`,
  earnings: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2 4v2h10V7H7zm0 4v2h10v-2H7zm0 4v2h6v-2H7z"/></svg>`,
  lookup: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 3a7 7 0 0 1 5.47 11.34l4.1 4.09-1.42 1.42-4.09-4.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>`,
  soxl: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 17.25 9.5 9l3.5 4.5L17 8l4 9.25H3zM5 19h14v2H5v-2z"/></svg>`,
  txf: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 18h16v2H4v-2zm1.5-3.5 3.2-4.2 2.8 3.3L16 8l4 6.5H5.5zM7 4h2v2H7V4zm4 0h2v2h-2V4zm4 0h2v2h-2V4z"/></svg>`,
  podcasts: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 0 0-9 9v7a2 2 0 0 0 2 2h3v-8H7v-1a5 5 0 0 1 10 0v1h-1v8h3a2 2 0 0 0 2-2v-7a9 9 0 0 0-9-9zm-4 11v5H5v-5h3zm11 5h-3v-5h3v5zM12 7a3 3 0 0 0-3 3v1h6v-1a3 3 0 0 0-3-3z"/></svg>`,
  letters: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm8 8.2L5.2 6.5 4 7.9l8 6.2 8-6.2-1.2-1.4L12 12.2z"/></svg>`,
  manbao: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h11l4 4v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm10 1.5V8h3.5L15 4.5zM7 11h10v1.6H7V11zm0 3.4h10v1.6H7v-1.6zM7 18h6v1.6H7V18z"/></svg>`,
  paper: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 14.93V17h-2v-.07A8.01 8.01 0 0 1 5.07 13H7v-2H5.07A8.01 8.01 0 0 1 11 5.07V7h2V5.07A8.01 8.01 0 0 1 18.93 11H17v2h1.93A8.01 8.01 0 0 1 13 16.93z"/></svg>`,
  more: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 10h4v4H5v-4zm5 0h4v4h-4v-4zm5 0h4v4h-4v-4z"/></svg>`,
};

const PODCAST_DIRECT_SUB = {
  godzilla: "godzilla",
  "godzilla-playbook": "godzilla",
  playbook: "godzilla",
  "哥吉拉": "godzilla",
  "哥吉拉心法": "godzilla",
  jensen: "jensen",
  huang: "jensen",
  "jensen-huang": "jensen",
  nvidia: "jensen",
  "jen-hsun": "jensen",
  etl: "jensen",
  "黃仁勳": "jensen",
  "黄仁勋": "jensen",
  gooaye: "gooaye",
  "股癌": "gooaye",
  xiaojun: "xiaojun",
  "張小珺": "xiaojun",
  "张小珺": "xiaojun",
  whynottv: "whynottv",
  whynot: "whynottv",
  "WhynotTV": "whynottv",
  "zhang-junan": "zhang-junan",
  zhangjunan: "zhang-junan",
  "張濬安": "zhang-junan",
  "张浚安": "zhang-junan",
};

/** Parse #view or #view/sub/... plus direct aliases like #godzilla → podcasts/godzilla. */
function parseHashRoute() {
  const raw = (location.hash || "").replace(/^#/, "");
  const segments = raw.split(/[/?&]/).filter(Boolean);
  const decoded = segments.map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  });
  const first = decoded[0] || "";
  const key = first.toLowerCase();

  if (PODCAST_DIRECT_SUB[key] || PODCAST_DIRECT_SUB[first]) {
    return {
      view: "podcasts",
      sub: PODCAST_DIRECT_SUB[key] || PODCAST_DIRECT_SUB[first],
      parts: decoded.slice(1),
    };
  }

  const view = HASH_ALIASES[key] || HASH_ALIASES[first] || "today";
  const parts = decoded.slice(1);
  let sub = parts[0] || null;
  let letterYear = null;
  if (view === "letters") {
    const yearSeg = parts.find((p) => /^\d{4}$/.test(p));
    const wantsSpecial = parts.some((p) => String(p).toLowerCase() === "special");
    if (wantsSpecial) letterYear = "special";
    else if (yearSeg) letterYear = yearSeg;
    const catSrc = wantsSpecial ? "special" : yearSeg || sub;
    if (catSrc) sub = catSrc;
  }
  if (view === "research" && sub) {
    // shelf deep-link: #research/shelf/<id>
    if (sub.toLowerCase() === "shelf" && parts[1]) {
      return { view, sub: "menu", shelf: parts[1], parts };
    }
  }
  return { view, sub, parts, shelf: null, letterYear };
}

function parseViewFromHash() {
  return parseHashRoute().view;
}

function renderNavButton(v, variant) {
  const icon = NAV_ICONS[v.id] || "";
  return `
      <button type="button"
        class="nav-item"
        data-nav="${v.id}"
        data-variant="${variant}"
        aria-label="${escapeHtml(v.label)}"
        aria-current="false">
        <span class="nav-icon">${icon}</span>
        <span class="nav-label">${escapeHtml(v.label)}</span>
      </button>`;
}

function renderNavItems(variant) {
  return getViews().map((v) => renderNavButton(v, variant)).join("");
}

function renderMobileBottomNav() {
  const byId = Object.fromEntries(getViews().map((v) => [v.id, v]));
  const primary = MOBILE_PRIMARY.map((id) => renderNavButton(byId[id], "mobile")).join("");
  const moreBtn = `
      <button type="button"
        class="nav-item nav-more-btn"
        data-nav-more
        data-variant="mobile"
        aria-label="${escapeHtml(t("navMore"))}"
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-controls="nav-more-sheet"
        aria-current="false">
        <span class="nav-icon">${NAV_ICONS.more}</span>
        <span class="nav-label">${escapeHtml(t("navMore"))}</span>
      </button>`;
  const sheetItems = MOBILE_MORE.map((id) => {
    const v = byId[id];
    const icon = NAV_ICONS[id] || "";
    return `
        <button type="button"
          class="nav-more-item"
          data-nav="${v.id}"
          aria-label="${escapeHtml(v.label)}"
          aria-current="false">
          <span class="nav-icon">${icon}</span>
          <span class="nav-label">${escapeHtml(v.label)}</span>
        </button>`;
  }).join("");
  return `
    <nav class="nav-bottom" aria-label="${escapeHtml(t("navMain"))}">
      ${primary}
      ${moreBtn}
    </nav>
    <div id="nav-more-sheet" class="nav-more-sheet" hidden>
      <button type="button" class="nav-more-backdrop" data-more-close tabindex="-1" aria-label="${escapeHtml(t("navMoreClose"))}"></button>
      <div class="nav-more-panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(t("navMore"))}">
        <div class="nav-more-grabber" aria-hidden="true"></div>
        <div class="nav-more-head">
          <h2 class="nav-more-title">${escapeHtml(t("navMore"))}</h2>
          <button type="button" class="nav-more-close" data-more-close aria-label="${escapeHtml(t("navMoreClose"))}">×</button>
        </div>
        <div class="nav-more-list">
          ${sheetItems}
        </div>
      </div>
    </div>`;
}

function renderApp(data, corpActions) {
  const top5 = data.top5 || [];
  const us = data.us || [];
  const tw = data.tw || [];
  const disclaimer = escapeHtml(t("disclaimer"));
  const headers = renderListHeaders();
  const logoUrl = `${import.meta.env.BASE_URL}logo.svg?v=5`;
  pickDelisted = buildPickDelisted(corpActions, data.asOf);

  return `
    <a class="skip-link" href="#main-content">${escapeHtml(t("skipToContent"))}</a>
    <div id="route-announcer" class="sr-only" role="status" aria-live="polite" aria-atomic="true"></div>
    <header class="site-chrome">
      <div class="chrome-row">
        <div class="chrome-brand">
          <img class="brand-mark" src="${logoUrl}" width="40" height="40" alt="" decoding="async" />
          <div class="brand-text">
            <h1>${escapeHtml(t("siteTitle"))}</h1>
            <p class="brand-meta"><span id="brand-asof" title="${escapeHtml(t("dataAsOf"))} ${fmtAsOf(data.asOf)}"><span class="brand-asof-full">${escapeHtml(t("dataAsOf"))} ${fmtAsOf(data.asOf)}</span><span class="brand-asof-compact">${escapeHtml(t("dataAsOf"))} ${escapeHtml(fmtAsOfMobile(data.asOf))}</span></span><span id="lq-live-suffix" class="lq-live-suffix" hidden aria-live="polite"></span></p>
          </div>
        </div>
        <div class="chrome-actions">
          ${renderLangSwitcher()}
          <nav class="nav-desktop" aria-label="${escapeHtml(t("navMain"))}">
            ${renderNavItems("desktop")}
          </nav>
        </div>
      </div>
      <p class="disclaimer-line" role="note">${disclaimer}</p>
      <div class="market-strip-wrap" aria-label="${escapeHtml(t("marketQuotes"))}">
        <div class="market-strip-side">
          <span class="market-strip-label">${escapeHtml(t("hot"))}</span>
          ${renderMarqueeToggle()}
        </div>
        ${renderIndexStrip(data.indices || {})}
      </div>
      ${renderUsMacroStripSlot()}
      ${renderTwMacroStripSlot()}
    </header>

    <main class="view-host" id="main-content" tabindex="-1">
      <div class="view" id="view-today" data-view="today" hidden>
        <span id="today" class="view-anchor" tabindex="-1"></span>
        <header class="view-header view-header-tight">
          <h2 class="view-title">${escapeHtml(t("todayPicks"))}</h2>
          ${data.timezoneNote ? `<p class="tz-note" role="note">${escapeHtml(plainTimezoneNote(data.timezoneNote))}</p>` : ""}
        </header>
        ${renderRegimeStrip(data.marketRegime)}
        <div class="tabs market-tabs" role="tablist" aria-label="${escapeHtml(t("market"))}">
          <button type="button" class="tab-btn active" data-tab="us" id="tab-us" role="tab" aria-selected="true" aria-controls="panel-us">${term("usStock", t("usStock"))}（${us.length}）</button>
          <button type="button" class="tab-btn" data-tab="tw" id="tab-tw" role="tab" aria-selected="false" aria-controls="panel-tw" tabindex="-1">${term("twStock", t("twStock"))}（${tw.length}）</button>
        </div>
        ${chipLegend()}
        <div class="panel active" id="panel-us" role="tabpanel" aria-labelledby="tab-us">
          <section class="section">
            <h2 class="section-title">${escapeHtml(t("usTop"))}</h2>
            ${renderTop5ByMarket(top5, "US")}
          </section>
          <section class="section">
            <div class="section-head-row"><h2 class="section-title">${escapeHtml(t("usList"))}</h2>${whyAllButton(us)}</div>
            <div class="table-wrap table-wrap--picks" role="region" tabindex="0" aria-label="${escapeHtml(t("usList"))}">
              <table class="stock-table pick-table">
                <thead>${headers}</thead>
                <tbody>${tableRows(us)}</tbody>
              </table>
            </div>
            <div class="mobile-list">${mobileCards(us)}</div>
            ${excludedFromScanNote(data, "US")}
          </section>
        </div>
        <div class="panel" id="panel-tw" role="tabpanel" aria-labelledby="tab-tw">
          <section class="section">
            <h2 class="section-title">${escapeHtml(t("twTop"))}</h2>
            ${renderTop5ByMarket(top5, "TW")}
          </section>
          <section class="section">
            <div class="section-head-row"><h2 class="section-title">${escapeHtml(t("twList"))}</h2>${whyAllButton(tw)}</div>
            <div class="table-wrap table-wrap--picks" role="region" tabindex="0" aria-label="${escapeHtml(t("twList"))}">
              <table class="stock-table pick-table">
                <thead>${headers}</thead>
                <tbody>${tableRows(tw)}</tbody>
              </table>
            </div>
            <div class="mobile-list">${mobileCards(tw)}</div>
            ${excludedFromScanNote(data, "TW")}
          </section>
        </div>
      </div>
      <div class="view" id="view-logic" data-view="logic" hidden>
        <span id="logic" class="view-anchor" tabindex="-1"></span>
        ${renderLogicSection(data)}
      </div>

      <div class="view" id="view-research" data-view="research" hidden>
        <span id="research" class="view-anchor" tabindex="-1"></span>
        ${renderResearchSection()}
      </div>

      <div class="view" id="view-strategies" data-view="strategies" hidden>
        <span id="strategies" class="view-anchor" tabindex="-1"></span>
        ${renderStrategiesSection()}
      </div>

      <div class="view" id="view-options" data-view="options" hidden>
        <span id="options" class="view-anchor" tabindex="-1"></span>
        ${renderOptionsSection()}
      </div>

      <div class="view" id="view-earnings" data-view="earnings" hidden>
        <span id="earnings" class="view-anchor" tabindex="-1"></span>
        ${renderEarningsSection()}
      </div>

      <div class="view" id="view-lookup" data-view="lookup" hidden>
        <span id="lookup" class="view-anchor" tabindex="-1"></span>
        <span id="quote" class="view-anchor" tabindex="-1"></span>
        ${renderLookupSection()}
      </div>

      <div class="view" id="view-soxl" data-view="soxl" hidden>
        <span id="soxl" class="view-anchor" tabindex="-1"></span>
        ${renderSoxlSection()}
      </div>

      <div class="view" id="view-txf" data-view="txf" hidden>
        <span id="txf" class="view-anchor" tabindex="-1"></span>
        <span id="futures-tw" class="view-anchor" tabindex="-1"></span>
        ${renderTxfSection()}
      </div>

      <div class="view" id="view-podcasts" data-view="podcasts" hidden>
        <span id="podcasts" class="view-anchor" tabindex="-1"></span>
        <span id="godzilla" class="view-anchor" tabindex="-1"></span>
        <span id="jensen" class="view-anchor" tabindex="-1"></span>
        <span id="xiaojun" class="view-anchor" tabindex="-1"></span>
        <span id="whynottv" class="view-anchor" tabindex="-1"></span>
        <span id="zhang-junan" class="view-anchor" tabindex="-1"></span>
        ${renderPodcastsSection()}
      </div>

      <div class="view" id="view-letters" data-view="letters" hidden>
        <span id="letters" class="view-anchor" tabindex="-1"></span>
        ${renderLettersSection()}
      </div>

      <div class="view" id="view-manbao" data-view="manbao" hidden>
        <span id="manbao" class="view-anchor" tabindex="-1"></span>
        ${renderManbaoSection()}
      </div>

      <div class="view" id="view-paper" data-view="paper" hidden>
        <span id="paper" class="view-anchor" tabindex="-1"></span>
        <div id="paper-root">${renderPaperShell()}</div>
      </div>
    </main>

    ${renderMobileBottomNav()}

    <footer class="site-footer">${escapeHtml(t("footer"))}</footer>
  `;
}

let moreSheetCloseTimer = null;

function prefersReducedMotion() {
  try {
    return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

let moreSheetTrapHandler = null;

function setMoreBackgroundInert(root, inert) {
  root.querySelectorAll("header.site-chrome, #main-content, footer, .nav-bottom").forEach((el) => {
    if (inert) {
      el.setAttribute("inert", "");
      el.inert = true;
    } else {
      el.removeAttribute("inert");
      el.inert = false;
    }
  });
}

function setMoreSheetOpen(root, open, { restoreFocus = true } = {}) {
  const sheet = root.querySelector("#nav-more-sheet");
  const btn = root.querySelector("[data-nav-more]");
  if (!sheet || !btn) return;

  if (moreSheetCloseTimer) {
    clearTimeout(moreSheetCloseTimer);
    moreSheetCloseTimer = null;
  }
  if (moreSheetTrapHandler) {
    window.removeEventListener("keydown", moreSheetTrapHandler);
    moreSheetTrapHandler = null;
  }

  if (open) {
    sheet.hidden = false;
    setMoreBackgroundInert(root, true);
    const panel = sheet.querySelector(".nav-more-panel");
    const focusables = () => [...(panel?.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') || [])];
    moreSheetTrapHandler = (e) => {
      if (e.key !== "Tab" || sheet.hidden) return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !panel.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !panel.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", moreSheetTrapHandler);
    // Two rAFs so display:flex paints before .is-open starts the slide/fade.
    requestAnimationFrame(() => {
      if (!sheet.hidden) {
        const target = panel?.querySelector('.nav-more-item[aria-current="page"]')
          || panel?.querySelector(".nav-more-item")
          || panel?.querySelector(".nav-more-close");
        target?.focus?.({ preventScroll: true });
      }
      requestAnimationFrame(() => {
        if (!sheet.hidden) sheet.classList.add("is-open");
      });
    });
    btn.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-more-open");
    return;
  }

  const wasVisible = sheet.classList.contains("is-open") || !sheet.hidden;
  sheet.classList.remove("is-open");
  btn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-more-open");
  setMoreBackgroundInert(root, false);
  if (wasVisible && restoreFocus) {
    try { btn.focus({ preventScroll: true }); } catch { btn.focus(); }
  }
  if (!wasVisible || prefersReducedMotion()) {
    sheet.hidden = true;
    return;
  }
  moreSheetCloseTimer = setTimeout(() => {
    sheet.hidden = true;
    moreSheetCloseTimer = null;
  }, 340);
}

function setNavActive(root, viewId) {
  const inMore = MOBILE_MORE.includes(viewId);
  root.querySelectorAll(".nav-item[data-nav]").forEach((btn) => {
    const on = btn.dataset.nav === viewId;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-current", on ? "page" : "false");
  });
  const moreBtn = root.querySelector("[data-nav-more]");
  if (moreBtn) {
    moreBtn.classList.toggle("is-active", inMore);
    moreBtn.setAttribute("aria-current", inMore ? "true" : "false");
  }
  root.querySelectorAll(".nav-more-item").forEach((btn) => {
    const on = btn.dataset.nav === viewId;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-current", on ? "page" : "false");
  });
}

function syncDocumentTitle(viewId) {
  const site = t("siteTitle");
  const view = getViews().find((v) => v.id === viewId);
  document.title = view?.label ? `${view.label} · ${site}` : site;
}

function focusMainContent(root) {
  const main = root?.querySelector?.("#main-content");
  if (!main) return;
  try {
    main.focus({ preventScroll: true });
  } catch {
    main.focus();
  }
}

function showView(root, viewId, { updateHash = true, scrollTop = true } = {}) {
  const id = HASH_ALIASES[viewId] || "today";
  root.querySelectorAll(".view").forEach((el) => {
    const on = el.dataset.view === id;
    el.hidden = !on;
    el.classList.toggle("is-active", on);
  });
  setNavActive(root, id);
  setMoreSheetOpen(root, false, { restoreFocus: false });
  syncDocumentTitle(id);
  const viewLabel = getViews().find((v) => v.id === id)?.label || t("siteTitle");
  const mainEl = root.querySelector("#main-content");
  if (mainEl) mainEl.setAttribute("aria-label", viewLabel);
  if (updateHash) {
    const next = `#${id}`;
    if (location.hash !== next) {
      history.replaceState(null, "", next);
    }
  }
  if (scrollTop) {
    const announcer = root.querySelector("#route-announcer");
    if (announcer) announcer.textContent = viewLabel;
    window.scrollTo(0, 0);
    // Keyboard / SR: after SPA nav, land in main (pairs with skip-link).
    focusMainContent(root);
  }
  refreshPageJump();
  return id;
}

let navHashHandler = null;
let navEscapeHandler = null;
let navJumpHandler = null;

function bindAppNav(root) {
  const go = (viewId, opts) => {
    const id = showView(root, viewId, opts);
    void ensureSection(id);
    return id;
  };

  root.querySelectorAll(".nav-item[data-nav], .nav-more-item[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => go(btn.dataset.nav));
  });
  // Delegated: sections mount lazily, so their 「前往…」 buttons render after this
  // bind (e.g. 選擇權 →「研究」 was rendered too late and never navigated).
  if (navJumpHandler) root.removeEventListener("click", navJumpHandler);
  navJumpHandler = (e) => {
    const btn = e.target?.closest?.("[data-jump]");
    if (btn && root.contains(btn)) go(btn.dataset.jump);
  };
  root.addEventListener("click", navJumpHandler);
  const moreBtn = root.querySelector("[data-nav-more]");
  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      const expanded = moreBtn.getAttribute("aria-expanded") === "true";
      setMoreSheetOpen(root, !expanded);
    });
  }
  root.querySelectorAll("[data-more-close]").forEach((el) => {
    el.addEventListener("click", () => setMoreSheetOpen(root, false));
  });

  if (navEscapeHandler) window.removeEventListener("keydown", navEscapeHandler);
  navEscapeHandler = (e) => {
    if (e.key === "Escape") setMoreSheetOpen(root, false);
  };
  window.addEventListener("keydown", navEscapeHandler);

  if (navHashHandler) window.removeEventListener("hashchange", navHashHandler);
  navHashHandler = () => {
    const route = parseHashRoute();
    const id = showView(root, route.view, { updateHash: false });
    // First visit mounts with the route's category; later visits re-apply it.
    void ensureSection(id, route).then(() => applyCategoryRoute(route));
  };
  window.addEventListener("hashchange", navHashHandler);

  const initial = parseHashRoute();
  const nested = Boolean(initial.sub || initial.shelf);
  // Plain showView here: mountUi mounts the initial section with its URL category.
  showView(root, initial.view, { updateHash: !nested, scrollTop: false });
  // Category apply happens after section inits in mountUi.
  return { go };
}

function applyCategoryRoute(route) {
  if (!route) return;
  if (route.view === "podcasts") {
    sectionMods.get("podcasts")?.setPodcastCategory?.(route.sub || "menu", { syncUrl: false });
  }
  if (route.view === "research") {
    sectionMods.get("research")?.setResearchCategory?.(route.sub || "menu", {
      syncUrl: false,
      shelf: route.shelf || null,
    });
  }
  if (route.view === "letters") {
    sectionMods.get("letters")?.setLettersCategory?.(route.sub || "menu", {
      syncUrl: false,
      year: route.letterYear,
    });
  }
  if (route.view === "manbao") {
    sectionMods.get("manbao")?.setManbaoCategory?.(route.sub || "menu", { syncUrl: false });
  }
}


/* ---- Ticker motion control (WCAG 2.2.2 Pause, Stop, Hide) ----
 * The three header tickers (熱門 / 美股大事 / 台股大事) scroll forever. Press-and-hold
 * only pauses while a finger is down, so give readers a real stop button: one toggle
 * stops all three, resets them to the first item and turns them into swipeable rows.
 * The choice is remembered on this device (localStorage). */
const MARQUEE_PREF_KEY = "jml-marquee-static";
function readMarqueeStatic() {
  try { return localStorage.getItem(MARQUEE_PREF_KEY) === "1"; } catch { return false; }
}
function applyMarqueeStatic(on) {
  document.documentElement.classList.toggle("marquee-static", !!on);
}
const MARQUEE_ICON_PAUSE = '<svg class="marquee-toggle-icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><rect x="3.5" y="3" width="3" height="10" rx="1"/><rect x="9.5" y="3" width="3" height="10" rx="1"/></svg>';
const MARQUEE_ICON_PLAY = '<svg class="marquee-toggle-icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M4.5 2.8v10.4a.6.6 0 0 0 .92.5l8.1-5.2a.6.6 0 0 0 0-1L5.42 2.3a.6.6 0 0 0-.92.5z"/></svg>';
function marqueeToggleInner(isStatic) {
  return `${isStatic ? MARQUEE_ICON_PLAY : MARQUEE_ICON_PAUSE}<span class="marquee-toggle-text">${escapeHtml(t(isStatic ? "marqueePlay" : "marqueePause"))}</span><span class="sr-only"> — ${escapeHtml(t(isStatic ? "marqueePlayHint" : "marqueePauseHint"))}</span>`;
}
function renderMarqueeToggle() {
  const isStatic = readMarqueeStatic();
  return `<button type="button" class="marquee-toggle" data-marquee-toggle aria-pressed="${isStatic ? "true" : "false"}"
    title="${escapeHtml(t(isStatic ? "marqueePlayHint" : "marqueePauseHint"))}">${marqueeToggleInner(isStatic)}</button>`;
}
function bindMarqueeToggle(root) {
  applyMarqueeStatic(readMarqueeStatic());
  const btn = root.querySelector("[data-marquee-toggle]");
  if (!btn || btn.dataset.bound === "1") return;
  btn.dataset.bound = "1";
  btn.addEventListener("click", () => {
    const next = !document.documentElement.classList.contains("marquee-static");
    try { localStorage.setItem(MARQUEE_PREF_KEY, next ? "1" : "0"); } catch { /* private mode */ }
    applyMarqueeStatic(next);
    btn.setAttribute("aria-pressed", next ? "true" : "false");
    btn.innerHTML = marqueeToggleInner(next);
    btn.title = t(next ? "marqueePlayHint" : "marqueePauseHint");
    if (next) document.querySelectorAll(".index-marquee").forEach((m) => { m.scrollLeft = 0; });
  });
}
applyMarqueeStatic(readMarqueeStatic());

/** Pause/resume 「熱門」 ticker on press (CSS :hover / :active also cover pointer). */
function bindMarketMarquee(root) {
  const el = root.querySelector(".index-marquee");
  if (!el || el.dataset.marqueeBound === "1") return;
  el.dataset.marqueeBound = "1";
  const pause = () => el.classList.add("is-paused");
  const resume = () => el.classList.remove("is-paused");
  el.addEventListener("pointerdown", pause);
  el.addEventListener("pointerup", resume);
  el.addEventListener("pointercancel", resume);
  el.addEventListener("pointerleave", resume);
  el.addEventListener("touchstart", pause, { passive: true });
  el.addEventListener("touchend", resume, { passive: true });
  el.addEventListener("touchcancel", resume, { passive: true });
}

function bindTabs(root) {
  const buttons = root.querySelectorAll(".tab-btn");
  const select = (tab) => {
    buttons.forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    root.querySelectorAll(".panel").forEach((p) => {
      p.classList.toggle("active", p.id === `panel-${tab}`);
    });
  };
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => select(btn.dataset.tab));
  });
  // "Top 5 is all in the other market" note → jump to that tab, keep focus on its tab button.
  root.querySelectorAll("[data-tab-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tabJump;
      select(tab);
      const target = root.querySelector(`.tab-btn[data-tab="${tab}"]`);
      if (target) {
        target.focus({ preventScroll: true });
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
      }
    });
  });
}


/** Cached fetch for lang re-render without reload */
let cachedData = null;
let cachedCorporateActions = null;
let cachedPaper = null;
async function mountUi(app) {
  const data = cachedData;
  const viewBefore = parseViewFromHash();
  app.innerHTML = renderApp(data, cachedCorporateActions);
  sectionInits = new Map(); // fresh DOM → sections mount again on demand
  document.title = t("siteTitle");
  applyDocumentLang();

  const nav = bindAppNav(app);
  const routeAtMount = parseHashRoute();
  const keepNested = Boolean(routeAtMount.sub || routeAtMount.shelf);
  showView(app, viewBefore, { updateHash: !keepNested, scrollTop: false });
  bindTabs(app);
  initTablistA11y();
  initPageJump();
  bindWhyAll(app);
  bindMarketMarquee(app);
  bindMarqueeToggle(app);
  bindLangSwitcher(app);
  // Load speed: the 美股大事 / 台股大事 strips fetch their own small JSON into
  // their own DOM slot. Start them, but do NOT make the page being opened wait
  // behind them (2026-12-11: a 台指期/選擇權/SOXL/財報 deep link used to wait for both
  // strips + the 模擬 derivatives overlay before even requesting its own JSON).
  const stripInits = Promise.allSettled([
    initUsMacroStrip("#us-macro-strip"),
    initTwMacroStrip("#tw-macro-strip"),
  ]);
  // Load speed: only the section being opened fetches its JSON now; the rest
  // (研究 ~550KB, 股東信, 曼報, 選擇權, SOXL…) load on first visit, so 今日
  // no longer waits on ~1.2MB of data it never shows. The 模擬 derivatives
  // overlay (選擇權 chain + 台指期 + 衍生性帳本 JSON) is one of those lazy sections.
  await ensureSection(routeAtMount.view, routeAtMount);
  void nav;
  void startLiveQuotes(app);
  scheduleIdleWarmup();
  for (const s of await stripInits) {
    if (s.status === "rejected") console.warn("strip init failed", s.reason);
  }
}

/**
 * Lazy section mount (load-speed). Each section's init runs once per mount,
 * the first time its view is shown (nav tap, hash link, or initial URL).
 * Category/shelf from the URL are passed through on that first init.
 */
let sectionInits = new Map();
const sectionMods = new Map();
const LAZY_SECTIONS = {
  strategies: () =>
    Promise.all([import("./strategies.css"), import("./strategies.js")]).then(([, mod]) =>
      mod.initStrategies("#xq-root"),
    ),
  research: (r) =>
    Promise.all([import("./research.css"), import("./research.js")]).then(([, mod]) => {
      sectionMods.set("research", mod);
      return mod.initResearch("#rl-root", undefined, {
        category: r.view === "research" ? r.sub || "menu" : "menu",
        shelf: r.view === "research" ? r.shelf : null,
        syncUrl: false,
      });
    }),
  options: () =>
    Promise.all([import("./options.css"), import("./options.js")]).then(([, mod]) =>
      mod.initOptions("#uo-root"),
    ),
  earnings: () =>
    Promise.all([import("./earnings.css"), import("./earnings.js")]).then(([, mod]) =>
      mod.initEarnings("#er-root"),
    ),
  lookup: () =>
    Promise.all([import("./lookup.css"), import("./lookup.js")]).then(([, mod]) =>
      mod.initLookup("#lk-root"),
    ),
  soxl: () =>
    Promise.all([import("./soxl.css"), import("./soxl.js")]).then(([, mod]) =>
      mod.initSoxl("#sx-root"),
    ),
  txf: () =>
    Promise.all([import("./txf.css"), import("./txf.js")]).then(([, mod]) =>
      mod.initTxf("#txf-root"),
    ),
  podcasts: (r) =>
    Promise.all([import("./podcasts.css"), import("./podcasts.js")]).then(([, mod]) => {
      sectionMods.set("podcasts", mod);
      return mod.initPodcasts("#pc-root", {
        category: r.view === "podcasts" ? r.sub || "menu" : "menu",
        syncUrl: false,
      });
    }),
  letters: (r) =>
    Promise.all([import("./podcasts.css"), import("./letters.css"), import("./letters.js")]).then(
      ([, , mod]) => {
        sectionMods.set("letters", mod);
        return mod.initLetters("#lt-root", {
          category: r.view === "letters" ? r.sub || "menu" : "menu",
          year: r.view === "letters" ? r.letterYear : undefined,
          syncUrl: false,
        });
      },
    ),
  manbao: (r) =>
    Promise.all([import("./podcasts.css"), import("./letters.css"), import("./manbao.js")]).then(
      ([, , mod]) => {
        sectionMods.set("manbao", mod);
        return mod.initManbao("#mb-root", {
          category: r.view === "manbao" ? r.sub || "menu" : "menu",
          syncUrl: false,
        });
      },
    ),
  // 模擬: defer 307KB paper-portfolio.json + paper.js + paper-derivatives.js until #paper is visited.
  paper: () =>
    Promise.all([import("./paper.js"), import("./paper-derivatives.js")]).then(
      async ([paperMod, derivMod]) => {
        if (!cachedPaper) cachedPaper = await paperMod.loadPaperPortfolio();
        const app = document.getElementById("app");
        const host = document.getElementById("paper-root");
        if (host) {
          host.innerHTML = paperMod.renderPaperSection(cachedPaper);
          paperMod.bindPaperTabs(host);
          initTablistA11y();
        }
        return app && cachedPaper ? derivMod.initPaperDerivatives(app, cachedPaper) : null;
      },
    ),
};

function ensureSection(viewId, route = null) {
  const id = HASH_ALIASES[viewId] || viewId;
  const init = LAZY_SECTIONS[id];
  if (!init) return Promise.resolve(false);
  if (sectionInits.has(id)) return sectionInits.get(id);
  const r = route && (HASH_ALIASES[route.view] || route.view) === id ? route : { view: id };
  const p = Promise.resolve()
    .then(() => init(r))
    .then(() => {
      repaintLiveQuotes();
      return true;
    })
    .catch((err) => {
      console.warn(`section ${id} init failed`, err);
      sectionInits.delete(id); // allow retry on next visit
      return false;
    });
  sectionInits.set(id, p);
  return p;
}

let intentWarmupBound = false;
/** Load only the tab the user points to, focuses, or touches; nothing downloads on idle. */
function scheduleIdleWarmup() {
  if (intentWarmupBound) return;
  intentWarmupBound = true;
  const intentTabs = new Set(["strategies", "earnings", "txf", "soxl"]);
  const onIntent = (event) => {
    if (navigator.connection?.saveData) return;
    if (!(event.target instanceof Element)) return;
    const item = event.target.closest("[data-nav]");
    if (!item) return;
    const id = item.dataset.nav;
    // ensureSection caches both in-flight and completed mounts for the current UI.
    if (intentTabs.has(id) && !sectionInits.has(id)) void ensureSection(id);
  };
  document.addEventListener("pointerover", onIntent, { capture: true, passive: true });
  document.addEventListener("focusin", onIntent, { capture: true });
  document.addEventListener("touchstart", onIntent, { capture: true, passive: true });
}

async function remount() {
  const app = document.getElementById("app");
  if (!app || !cachedData) return;
  stopLiveQuotes();
  await mountUi(app);
}

/** Official CBC / 台北外匯 USD/TWD close (display-only; never blocks the page). */
async function loadTaipeiFx() {
  try {
    const r = await fetch(TAIPEI_FX_URL);
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}

/** Fill indices.usdTwd.taipeiClose from usd-twd-taipei.json when the scan left it empty. */
function mergeTaipeiFx(data, fx) {
  const slot = data?.indices?.usdTwd;
  const close = fx?.latest?.close;
  const date = fx?.latest?.date;
  if (!slot || slot.taipeiClose != null) return data;
  if (!Number.isFinite(close) || close < 20 || close > 50 || !/^\d{4}-\d{2}-\d{2}$/.test(date || "")) return data;
  slot.taipeiClose = close;
  slot.taipeiCloseDate = date;
  return data;
}

/** Official TWSE / TPEx closes (tw-index-closes.json); display-only, never blocks the page. */
async function loadTwIndexCloses() {
  try {
    const r = await fetch(TW_INDEX_CLOSES_URL);
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}

const TW_INDEX_RANGE = { tw: [1000, 200000], otc: [20, 2000] };

/**
 * 熱門 strip: the weekday scan writes indices.tw / indices.otc, so on weekends and holidays
 * they lag the last TW session (Sun 11/29 showed TAIEX 11/26 while 台指期 showed the official
 * 11/27 close). Use the official close only when it is NEWER than the scan's own date, and
 * always give the TAIEX chip a date tag so the strip never shows an undated number.
 */
function mergeTwIndexCloses(data, closes) {
  const idx = data?.indices;
  if (!idx) return data;
  // US chips: date them with the scan's own US close date (live quotes re-date them when they land).
  const usYmd = /^\d{4}-\d{2}-\d{2}$/.test(data.usCloseDate || "") ? data.usCloseDate : null;
  for (const key of ["spx", "nasdaq", "sox"]) {
    const cur = idx[key];
    if (cur && !cur.date && usYmd && cur.value != null && cur.session !== "intraday") cur.date = usYmd;
  }
  const scanYmd = /^\d{4}-\d{2}-\d{2}$/.test(data.twCloseDate || "") ? data.twCloseDate : null;
  for (const key of ["tw", "otc"]) {
    const cur = idx[key];
    if (cur && !cur.date && scanYmd && cur.value != null) cur.date = scanYmd;
    const c = closes?.[key];
    if (!c || !/^\d{4}-\d{2}-\d{2}$/.test(c.date || "")) continue;
    const [lo, hi] = TW_INDEX_RANGE[key];
    if (!Number.isFinite(c.value) || c.value < lo || c.value > hi) continue;
    if (c.dayPct != null && !(Number.isFinite(c.dayPct) && Math.abs(c.dayPct) <= 11)) continue;
    const curYmd = cur?.date || scanYmd;
    if (curYmd && c.date <= curYmd) continue;
    idx[key] = {
      name: cur?.name || c.name,
      date: c.date,
      value: c.value,
      dayAbs: c.dayAbs ?? null,
      dayPct: c.dayPct ?? null,
      source: c.source,
      sourceUrl: c.sourceUrl,
      ...(c.stale ? { stale: true } : {}),
    };
  }
  return data;
}

async function main() {
  const app = document.getElementById("app");
  // Saved non-default language: fetch its string chunk in parallel with data.
  const langReady = i18nReady();
  applyDocumentLang();
  const loading = document.getElementById("loading");
  if (loading) loading.textContent = t("loading");
  try {
    // Load speed: picks, 台北收匯率 and corporate-actions (2.3KB) are independent files —
    // request them together; 307KB paper-portfolio.json waits until #paper is opened.
    const fxP = loadTaipeiFx();
    const twCloseP = loadTwIndexCloses();
    const corpP = loadCorporateActions();
    const pickEarnP = loadPickEarnings();
    const res = await fetch(DATA_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    cachedData = await res.json();
    mergeTaipeiFx(cachedData, await fxP);
    mergeTwIndexCloses(cachedData, await twCloseP);
    cachedCorporateActions = await corpP;
    setPickEarnings(await pickEarnP);
    await langReady;
    applyDocumentLang();
    await mountUi(app);
    if (!main._langHooked) {
      main._langHooked = true;
      onLangChange(() => {
        void remount();
      });
    }
  } catch (err) {
    app.innerHTML = `<div class="error">${escapeHtml(t("loadError", { msg: err.message }))}</div>`;
  }
}


/** PWA: register service worker (GitHub Pages base path) */
function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const base = import.meta.env.BASE_URL || "/";
  const swUrl = `${base}sw.js`;
  const SW_RELOAD_KEY = "jml-sw-controller-reload";
  // One-time reload when a new SW takes control so open tabs pick up hashed bundles.
  // sessionStorage guard prevents a reload loop; cleared after the post-reload load.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    try {
      if (sessionStorage.getItem(SW_RELOAD_KEY) === "1") {
        sessionStorage.removeItem(SW_RELOAD_KEY);
        return;
      }
      sessionStorage.setItem(SW_RELOAD_KEY, "1");
    } catch {
      /* private mode — still attempt a single reload */
    }
    window.location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(swUrl, { scope: base }).catch(() => {
      /* quiet — SW optional */
    });
  });
}

/** Discreet mobile "Add to Home Screen" hint — not noisy */
const PWA_HINT_KEY = "jml-pwa-hint-dismissed";
function isStandaloneDisplay() {
  try {
    if (window.matchMedia("(display-mode: standalone)").matches) return true;
    if (window.navigator.standalone === true) return true;
  } catch {
    /* ignore */
  }
  return false;
}
function isMobileLike() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
}
function maybeShowInstallHint() {
  if (isStandaloneDisplay()) return;
  if (!isMobileLike()) return;
  try {
    if (localStorage.getItem(PWA_HINT_KEY) === "1") return;
  } catch {
    return;
  }
  if (document.getElementById("pwa-install-hint")) return;

  const bar = document.createElement("div");
  bar.id = "pwa-install-hint";
  bar.className = "pwa-install-hint";
  bar.setAttribute("role", "status");
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  const tip = isIOS
    ? "可「分享 → 加入主畫面」離線開啟"
    : "可加入主畫面，離線也能開";
  bar.innerHTML = `<span class="pwa-install-hint__text">${tip}</span><button type="button" class="pwa-install-hint__close" aria-label="關閉">×</button>`;
  document.body.appendChild(bar);
  const dismiss = () => {
    bar.remove();
    try {
      localStorage.setItem(PWA_HINT_KEY, "1");
    } catch {
      /* ignore */
    }
  };
  bar.querySelector(".pwa-install-hint__close")?.addEventListener("click", dismiss);
  // Auto-fade after a while so it stays discreet
  window.setTimeout(() => {
    if (bar.isConnected) bar.classList.add("pwa-install-hint--fade");
  }, 8000);
  window.setTimeout(() => {
    if (bar.isConnected) dismiss();
  }, 12000);
}

registerServiceWorker();
main();
window.setTimeout(() => {
  try {
    maybeShowInstallHint();
  } catch {
    /* ignore */
  }
}, 2500);
