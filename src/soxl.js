/**
 * SOXL desk — quote hero, events, news, holdings + contribution estimates.
 * Data: public/data/soxl-desk.json
 * Never invents metrics; missing fields omitted.
 */
import { escapeHtml } from "./glossary.js";
import { t, numberLocale } from "./i18n.js";

const DATA_URL = "./data/soxl-desk.json";

function fmtAsOf(iso) {
  try {
    return (
      new Date(iso).toLocaleString(numberLocale(), {
        timeZone: "Asia/Taipei",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }) + t("taipei")
    );
  } catch {
    return iso || "—";
  }
}

function fmtNum(n, d = 2) {
  if (n == null || Number.isNaN(n)) return null;
  return Number(n).toLocaleString(numberLocale(), {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
}

function fmtPct(n, d = 2) {
  if (n == null || Number.isNaN(n)) return null;
  const sign = n > 0 ? "+" : "";
  return `${sign}${Number(n).toFixed(d)}%`;
}

function fmtMoney(n, d = 2) {
  if (n == null || Number.isNaN(n)) return null;
  const sign = n > 0 ? "+" : n < 0 ? "" : "";
  return `${sign}${fmtNum(n, d)}`;
}

/** Cards shown before the 「較早的新聞」 disclosure. */
/** Data writer's generic "no stock-specific news" line (scripts/fetch-soxl.mjs). Shown as a short note instead. */
const GENERIC_NO_NEWS = /^近期沒有公開報導特別點名這檔/;

/**
 * 2026-12-07: several cash / money-market fund lines (same explanation, no daily move) collapse into
 * one row placed where the first one sat; members stay listed (name + N-PORT weight) in a <details>.
 * Display only — weights are summed as reported; nothing else is computed.
 */
export function groupSoxlHoldings(holdings) {
  const list = Array.isArray(holdings) ? holdings : [];
  const cash = list.filter((h) => h && h.instrumentType === "cash_equivalent");
  if (cash.length < 2) return list.map((h) => ({ kind: "single", h }));
  const out = [];
  let placed = false;
  for (const h of list) {
    if (h && h.instrumentType === "cash_equivalent") {
      if (!placed) {
        placed = true;
        const weighted = cash.filter((m) => Number.isFinite(m.weightPct));
        out.push({
          kind: "cashGroup",
          members: cash,
          weightPct: weighted.length ? weighted.reduce((a, m) => a + m.weightPct, 0) : null,
          reasons: [...new Set(cash.flatMap((m) => (Array.isArray(m.reasons) ? m.reasons : [])))],
          sources: [...new Set(cash.flatMap((m) => (Array.isArray(m.sources) ? m.sources : [])))],
        });
      }
    } else out.push({ kind: "single", h });
  }
  return out;
}

export const SOXL_NEWS_HEAD = 6;

/** Grouped holding rows shown before the 「看其餘 N 檔」 disclosure (daily file lists ~30 stocks). */
export const SOXL_HOLD_HEAD = 12;

/** 2026-12-13: weights come from Direxion's daily holdings CSV (else the quarterly SEC N-PORT). */
export function isDailyHoldings(data) {
  return /^Direxion daily/i.test(String(data?.holdingsSource?.type || ""));
}

/**
 * Exposure tiles from the data file's reported sums (stocks + swap notional = total, ≈3×).
 * Display only: nothing is recomputed except total ÷ 100 for the "≈ N×" label. Null when absent/incoherent.
 */
export function soxlExposureView(ex) {
  if (!ex) return null;
  const nums = [ex.equityPct, ex.swapPct, ex.totalExposurePct, ex.cashPct];
  if (!nums.every((n) => Number.isFinite(n) && n >= 0)) return null;
  if (Math.abs(ex.equityPct + ex.swapPct - ex.totalExposurePct) > 0.01) return null;
  return {
    stocks: { pct: ex.equityPct, n: ex.equityCount },
    swaps: { pct: ex.swapPct, n: ex.swapLegs },
    total: ex.totalExposurePct,
    times: ex.totalExposurePct / 100,
    cash: ex.cashPct,
    stockShare: ex.equityPct / ex.totalExposurePct,
  };
}

/** Newest first by YYYY-MM-DD `published`; undated items keep their order at the end. */
export function sortNewsNewestFirst(list) {
  return list
    .map((n, i) => ({ n, i, d: /^\d{4}-\d{2}-\d{2}/.test(n?.published || "") ? n.published.slice(0, 10) : "" }))
    .sort((a, b) => (a.d === b.d ? a.i - b.i : !a.d ? 1 : !b.d ? -1 : a.d < b.d ? 1 : -1))
    .map((x) => x.n);
}

function tpeDay(iso) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(new Date(iso));
  } catch {
    return null;
  }
}

/** Whole days between a news date and the data date (both YYYY-MM-DD); null when unknown. */
export function newsAgeDays(published, refDay) {
  const a = /^\d{4}-\d{2}-\d{2}/.test(published || "") ? Date.parse(published.slice(0, 10) + "T00:00:00Z") : NaN;
  const b = /^\d{4}-\d{2}-\d{2}$/.test(refDay || "") ? Date.parse(refDay + "T00:00:00Z") : NaN;
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.max(0, Math.round((b - a) / 86400000));
}

/** Taiwan convention: 紅漲綠跌 */
function dirClass(n) {
  if (n == null || Number.isNaN(n) || n === 0) return "sx-flat";
  return n > 0 ? "sx-up" : "sx-down";
}

function isExtendedSession(session) {
  return /overnight|extended|Blue Ocean|盤後|夜盤/i.test(String(session || ""));
}

function paint(root, data) {
  const q = data?.quote || {};
  const reg = q.regularClose;
  // Finance desk: when Yahoo only has overnight/extended as "latest", show
  // the last regular close as the hero number so closed-market readers are not
  // misled. Overnight stays as a secondary line (no live overwrite of primary).
  const useRegPrimary = reg?.price != null && isExtendedSession(q.session);
  const primary = useRegPrimary
    ? {
        price: reg.price,
        change: reg.change,
        changePct: reg.changePct,
        session: reg.session || t("soxlRegularClose"),
      }
    : {
        price: q.price,
        change: q.change,
        changePct: q.changePct,
        session: q.session,
      };
  const chg = primary.change;
  const chgPct = primary.changePct;
  const dir = dirClass(chgPct ?? chg);
  const secondaryLine = useRegPrimary
    ? `<p class="sx-regular sx-overnight">${escapeHtml(t("soxlOvernight"))}: $${escapeHtml(fmtNum(q.price, 2) || "—")}
        <span class="${dirClass(q.changePct)}">${escapeHtml(fmtMoney(q.change, 2) || "")} (${escapeHtml(fmtPct(q.changePct, 2) || "")})</span>
        ${q.session ? ` · ${escapeHtml(q.session)}` : ""}</p>`
    : reg?.price != null
      ? `<p class="sx-regular">${escapeHtml(t("soxlRegularClose"))}: $${escapeHtml(fmtNum(reg.price, 2))}
          <span class="${dirClass(reg.changePct)}">${escapeHtml(fmtMoney(reg.change, 2) || "")} (${escapeHtml(fmtPct(reg.changePct, 2) || "")})</span>
          ${reg.session ? ` · ${escapeHtml(reg.session)}` : ""}</p>`
      : "";

  const hero = `
    <section class="sx-hero" aria-label="${escapeHtml(t("soxlHeroLabel"))}">
      <div class="sx-hero-main">
        <div class="sx-symbol-row">
          <span class="sx-symbol">SOXL</span>
          <span class="sx-badge">3×</span>
          <span class="sx-fund">${escapeHtml(data?.fundName || t("soxlFundFallback"))}</span>
        </div>
        <div class="sx-price-row ${dir}"${useRegPrimary ? "" : ' data-lq="soxl" data-lq-sym="SOXL"'}>
          <span class="sx-price"${useRegPrimary ? "" : ' data-lq-field="price"'}>$${escapeHtml(fmtNum(primary.price, 2) || "—")}</span>
          <span class="sx-chg">${escapeHtml(fmtMoney(chg, 2) || "—")}</span>
          <span class="sx-chgp"${useRegPrimary ? "" : ' data-lq-field="dayPct"'}>${escapeHtml(fmtPct(chgPct, 2) || "—")}</span>
        </div>
        <p class="sx-session">${escapeHtml(primary.session || "")} · ${escapeHtml(t("dataAsOf"))} ${escapeHtml(fmtAsOf(data?.asOf))}</p>
        ${secondaryLine}
      </div>
      <div class="sx-hero-side">
        <p class="sx-lev">${escapeHtml(t("soxlLeverageNote"))}</p>
        <p class="sx-hold-date"><strong>${escapeHtml(t("soxlHoldingsAsOf"))}</strong> ${escapeHtml(data?.holdingsAsOf || "—")}
          <span class="sx-muted">（${escapeHtml(t(isDailyHoldings(data) ? "soxlHoldingsDailyNote" : "soxlHoldingsNotSameDay"))}）</span></p>
      </div>
    </section>`;

  const events = Array.isArray(data?.events) ? data.events : [];
  const eventsHtml = events.length
    ? `<section class="sx-events" aria-label="${escapeHtml(t("soxlEventsTitle"))}">
        <h3 class="sx-h3">${escapeHtml(t("soxlEventsTitle"))}</h3>
        <ul class="sx-event-list">
          ${events
            .map(
              (e) => `<li class="sx-event sx-sev-${escapeHtml(e.severity || "info")}">
              <div class="sx-event-title">${escapeHtml(e.title || "")}</div>
              <p class="sx-event-detail">${escapeHtml(e.detail || "")}</p>
            </li>`
            )
            .join("")}
        </ul>
      </section>`
    : "";

  // 2026-11-21: news newest-first (the feed arrives unsorted — today's biggest story was 5th,
  // under September items); first SOXL_NEWS_HEAD visible, older ones in a native <details>.
  const news = sortNewsNewestFirst(Array.isArray(data?.news) ? data.news : []);
  const refDay = tpeDay(data?.asOf);
  const newsCard = (n, i) => {
    const age = newsAgeDays(n.published, refDay);
    const ageTxt = age == null ? "" : age <= 0 ? t("soxlNewsAgeToday") : t("soxlNewsAgeDays", { n: String(age) });
    return `<a class="sx-news-card${i === 0 ? " sx-news-latest" : ""}" href="${escapeHtml(n.url || "#")}" target="_blank" rel="noopener noreferrer">
              ${i === 0 && age != null && age <= 3 ? `<span class="sx-news-chip">${escapeHtml(t("soxlNewsLatest"))}</span>` : ""}
              <div class="sx-news-title">${escapeHtml(n.title || "")}</div>
              ${n.published ? `<div class="sx-news-meta"><time datetime="${escapeHtml(n.published)}">${escapeHtml(n.published)}</time>${ageTxt ? ` · ${escapeHtml(ageTxt)}` : ""}</div>` : ""}
              ${n.summary ? `<p class="sx-news-sum">${escapeHtml(n.summary)}</p>` : ""}
            </a>`;
  };
  const head = news.slice(0, SOXL_NEWS_HEAD);
  const rest = news.slice(SOXL_NEWS_HEAD);
  const newsHtml = `
    <section class="sx-news" aria-label="${escapeHtml(t("soxlNewsTitle"))}">
      <h3 class="sx-h3">${escapeHtml(t("soxlNewsTitle"))}</h3>
      ${news.length ? `<p class="sx-panel-lead sx-news-lead">${escapeHtml(t("soxlNewsLead", { n: String(news.length) }))}</p>` : ""}
      <div class="sx-news-list">
        ${news.length ? head.map(newsCard).join("") : `<p class="sx-empty">${escapeHtml(t("soxlNewsEmpty"))}</p>`}
      </div>
      ${
        rest.length
          ? `<details class="sx-news-more">
        <summary>${escapeHtml(t("soxlNewsOlder", { n: String(rest.length) }))}</summary>
        <div class="sx-news-list">${rest.map((n, i) => newsCard(n, i + SOXL_NEWS_HEAD)).join("")}</div>
      </details>`
          : ""
      }
    </section>`;

  const holdings = Array.isArray(data?.holdings) ? data.holdings : [];
  const TYPE_KEY = { equity: "soxlTypeEquity", cash_equivalent: "soxlTypeCash", swap: "soxlTypeSwap" };
  const typeLabel = (it) => t(TYPE_KEY[it] || "soxlTypeOther");
  const mdDate = (iso) => (/^\d{4}-(\d{2})-(\d{2})$/.test(iso || "") ? `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}` : iso || "");
  const moveDay = holdings.find((h) => h.changePctAsOf)?.changePctAsOf || null;
  const srcLinks = (srcs) =>
    srcs.length
      ? `<div class="sx-srcs">${srcs
          .slice(0, 3)
          .map(
            (u, i) =>
              `<a href="${escapeHtml(u)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("soxlSourceN", { n: String(i + 1) }))}</a>`
          )
          .join(" · ")}</div>`
      : "";
  const reasonItem = (r) =>
    GENERIC_NO_NEWS.test(r) ? `<li class="sx-generic">${escapeHtml(t("soxlNoStockNews"))}</li>` : `<li>${escapeHtml(r)}</li>`;
  const singleRow = (h) => {
      const isEquity = h.instrumentType === "equity";
      const label = h.ticker || typeLabel(h.instrumentType);
      const chgCls = dirClass(h.changePct);
      const contribCls = dirClass(h.contributionPct);
      const reasons = Array.isArray(h.reasons) ? h.reasons : [];
      const srcs = Array.isArray(h.sources) ? h.sources : [];
      const noMove = isEquity ? "—" : t("soxlNoDailyMove");
      return `<tr class="sx-row sx-row-${escapeHtml(h.instrumentType || "other")}">
        <td class="sx-cell-name">
          <div class="sx-tk">${escapeHtml(String(label))}</div>
          <div class="sx-name">${escapeHtml(h.name || "")}</div>
          ${h.instrumentType && h.ticker ? `<span class="sx-itype">${escapeHtml(typeLabel(h.instrumentType))}</span>` : ""}
        </td>
        <td class="sx-num" data-label="${escapeHtml(t("soxlColWeight"))}">${h.weightPct != null ? escapeHtml(fmtNum(h.weightPct, 2)) + "%" : "—"}</td>
        <td class="sx-num ${chgCls}" data-label="${escapeHtml(t("soxlColReturn"))}">${
          h.changePct != null
            ? `${escapeHtml(fmtPct(h.changePct, 2))}${h.changePctAsOf ? `<span class="sx-asof">${escapeHtml(t("soxlReturnAsOf", { date: mdDate(h.changePctAsOf) }))}</span>` : ""}`
            : `<span class="sx-na">${escapeHtml(noMove)}</span>`
        }</td>
        <td class="sx-num ${contribCls}" data-label="${escapeHtml(t("soxlColContrib"))}" title="${escapeHtml(t("soxlContributionHint"))}">
          ${h.contributionPct != null ? `${escapeHtml(fmtMoney(h.contributionPct, 3))} <span class="sx-unit">${escapeHtml(t("soxlPp"))}</span>*` : `<span class="sx-na">${escapeHtml(noMove)}</span>`}
        </td>
        <td class="sx-reasons" data-label="${escapeHtml(t("soxlColReasons"))}">
          <ul>${reasons.map(reasonItem).join("")}</ul>
          ${srcLinks(srcs)}
        </td>
      </tr>`;
  };
  const cashGroupRow = (g) => {
    const na = `<span class="sx-na">${escapeHtml(t("soxlNoDailyMove"))}</span>`;
    return `<tr class="sx-row sx-row-cash_equivalent sx-row-cash-group">
        <td class="sx-cell-name">
          <div class="sx-tk">${escapeHtml(t("soxlTypeCash"))}</div>
          <div class="sx-name">${escapeHtml(t("soxlCashGroupName", { n: String(g.members.length) }))}</div>
        </td>
        <td class="sx-num" data-label="${escapeHtml(t("soxlColWeight"))}">${g.weightPct != null ? escapeHtml(fmtNum(g.weightPct, 2)) + "%" : "—"}</td>
        <td class="sx-num" data-label="${escapeHtml(t("soxlColReturn"))}">${na}</td>
        <td class="sx-num" data-label="${escapeHtml(t("soxlColContrib"))}">${na}</td>
        <td class="sx-reasons" data-label="${escapeHtml(t("soxlColReasons"))}">
          <ul>${g.reasons.map(reasonItem).join("")}</ul>
          <details class="sx-cash-list">
            <summary>${escapeHtml(t("soxlCashGroupList", { n: String(g.members.length) }))}</summary>
            <ul>${g.members
              .map((m) => `<li><span>${escapeHtml(m.name || "")}</span><span class="sx-cash-w">${m.weightPct != null ? escapeHtml(fmtNum(m.weightPct, 2)) + "%" : "—"}</span></li>`)
              .join("")}</ul>
          </details>
          ${srcLinks(g.sources)}
        </td>
      </tr>`;
  };
  const rowItems = groupSoxlHoldings(holdings).map((it) => (it.kind === "cashGroup" ? cashGroupRow(it) : singleRow(it.h)));
  const rows = rowItems.slice(0, SOXL_HOLD_HEAD).join("");
  const restRows = rowItems.slice(SOXL_HOLD_HEAD);

  const daily = isDailyHoldings(data);
  const holdingsLead = data?.holdingsAsOf
    ? t(daily ? "soxlHoldingsLeadDaily" : "soxlHoldingsLeadDated", { date: data.holdingsAsOf, day: moveDay || "—" })
    : t("soxlHoldingsLead");
  const srcUrl = data?.holdingsSource?.index_url || data?.holdingsSource?.url;
  const srcLabel = daily ? t("soxlSrcDaily") : "SEC N-PORT";
  const tableHead = `<thead>
            <tr>
              <th scope="col">${escapeHtml(t("soxlColName"))}</th>
              <th scope="col">${escapeHtml(t("soxlColWeight"))}</th>
              <th scope="col">${escapeHtml(t("soxlColReturn"))}</th>
              <th scope="col">${escapeHtml(t("soxlColContrib"))}</th>
              <th scope="col">${escapeHtml(t("soxlColReasons"))}</th>
            </tr>
          </thead>`;
  const ev = soxlExposureView(data?.exposure);
  const pct2 = (n) => `${fmtNum(n, 2)}%`;
  const expoHtml = ev
    ? `<div class="sx-expo" role="group" aria-label="${escapeHtml(t("soxlExpoTitle"))}">
        <h4 class="sx-expo-title">${escapeHtml(t("soxlExpoTitle"))}</h4>
        <div class="sx-expo-bar" aria-hidden="true"><span class="sx-expo-seg sx-expo-seg-stk" style="width:${(ev.stockShare * 100).toFixed(1)}%"></span><span class="sx-expo-seg sx-expo-seg-swp"></span></div>
        <dl class="sx-expo-grid">
          <div class="sx-expo-item sx-expo-stk"><dt>${escapeHtml(t("soxlExpoStocks", { n: String(ev.stocks.n ?? "—") }))}</dt><dd>${escapeHtml(pct2(ev.stocks.pct))}</dd></div>
          <div class="sx-expo-item sx-expo-swp"><dt>${escapeHtml(t("soxlExpoSwaps", { n: String(ev.swaps.n ?? "—") }))}</dt><dd>${escapeHtml(pct2(ev.swaps.pct))}</dd></div>
          <div class="sx-expo-item sx-expo-tot"><dt>${escapeHtml(t("soxlExpoTotal"))}</dt><dd>${escapeHtml(pct2(ev.total))}<span class="sx-expo-x">${escapeHtml(t("soxlExpoTimes", { x: fmtNum(ev.times, 2) }))}</span></dd></div>
        </dl>
        <p class="sx-expo-plain">${escapeHtml(t("soxlExpoPlain", { cash: fmtNum(ev.cash, 2) }))}</p>
      </div>`
    : "";
  const holdingsHtml = `
    <section class="sx-holdings" aria-label="${escapeHtml(t("soxlHoldingsTitle"))}">
      <h3 class="sx-h3">${escapeHtml(t("soxlHoldingsTitle"))}</h3>
      <p class="sx-panel-lead">${escapeHtml(holdingsLead)}${
        srcUrl ? ` <a href="${escapeHtml(srcUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(srcLabel)}</a>` : ""
      }</p>
      ${expoHtml}
      <div class="sx-table-wrap">
        <table class="sx-table">
          <caption class="sx-sr-only">${escapeHtml(t("soxlHoldingsTitle"))}</caption>
          ${tableHead}
          <tbody>${rows || `<tr><td colspan="5">${escapeHtml(t("soxlHoldingsEmpty"))}</td></tr>`}</tbody>
        </table>
      </div>
      ${
        restRows.length
          ? `<details class="sx-hold-more">
        <summary>${escapeHtml(t("soxlHoldMore", { n: String(restRows.length) }))}</summary>
        <div class="sx-table-wrap">
          <table class="sx-table">
            <caption class="sx-sr-only">${escapeHtml(t("soxlHoldMore", { n: String(restRows.length) }))}</caption>
            ${tableHead}
            <tbody>${restRows.join("")}</tbody>
          </table>
        </div>
      </details>`
          : ""
      }
      <p class="sx-footnote">* ${escapeHtml(t("soxlContributionHint"))}</p>
    </section>`;

  const up = Array.isArray(data?.overallUpReasons) ? data.overallUpReasons : [];
  const down = Array.isArray(data?.overallDownReasons) ? data.overallDownReasons : [];
  const overallHtml = `
    <section class="sx-overall" aria-label="${escapeHtml(t("soxlOverallTitle"))}">
      <h3 class="sx-h3">${escapeHtml(t("soxlOverallTitle"))}</h3>
      <div class="sx-overall-grid">
        <article class="sx-card sx-card-up">
          <h4>${escapeHtml(t("soxlWhyUp"))}</h4>
          <ul>${up.map((x) => `<li>${escapeHtml(x)}</li>`).join("") || `<li>${escapeHtml(t("earningsDataMissing"))}</li>`}</ul>
        </article>
        <article class="sx-card sx-card-down">
          <h4>${escapeHtml(t("soxlWhyDown"))}</h4>
          <ul>${down.map((x) => `<li>${escapeHtml(x)}</li>`).join("") || `<li>${escapeHtml(t("earningsDataMissing"))}</li>`}</ul>
        </article>
      </div>
    </section>`;

  const discs = Array.isArray(data?.disclaimers) ? data.disclaimers : [];
  const discHtml = discs.length
    ? `<ul class="sx-disc-list">${discs.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>`
    : `<p>${escapeHtml(t("soxlDisclaimer"))}</p>`;

  root.innerHTML = `
    ${hero}
    ${eventsHtml}
    ${newsHtml}
    ${holdingsHtml}
    ${overallHtml}
    <div class="sx-disclaimer" role="note">${discHtml}</div>
  `;
}

export { renderSoxlSection } from "./section-shells.js";

export async function initSoxl(selector = "#sx-root") {
  const root = typeof selector === "string" ? document.querySelector(selector) : selector;
  if (!root) return { ok: false };
  try {
    const res = await fetch(DATA_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    paint(root, data);
    return { ok: true, data };
  } catch (err) {
    root.innerHTML = `
      <div class="sx-empty" role="status">
        <p>${escapeHtml(t("soxlLoadError", { msg: err.message || String(err) }))}</p>
      </div>`;
    return { ok: false, error: err };
  }
}
