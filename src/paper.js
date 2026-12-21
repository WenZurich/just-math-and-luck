import { term, escapeHtml } from "./glossary.js";
import { t, numberLocale } from "./i18n.js";
import {
  isFiniteNumber,
  resolveTradeRealizedPnl,
  sumSellRealizedPnl,
} from "./paper-derivatives-math.js";

const PAPER_URL = "./data/paper-portfolio.json";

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

function moneyPrefix(currency) {
  if (currency === "USD") return "US$";
  if (currency === "TWD") return "NT$";
  return "";
}

function fmtMoney(n, currency) {
  if (n == null || Number.isNaN(n)) return "—";
  const digits = currency === "TWD" ? 0 : 2;
  return `${moneyPrefix(currency)}${fmtNum(n, digits)}`;
}

/** Profit/loss money: explicit sign in front of the currency (+NT$12,800 / −NT$16,750), never NT$-16,750. */
function fmtSignedMoney(n, currency) {
  if (n == null || Number.isNaN(n)) return "—";
  const digits = currency === "TWD" ? 0 : 2;
  const abs = fmtNum(Math.abs(n), digits);
  if (abs === fmtNum(0, digits)) return `${moneyPrefix(currency)}${abs}`;
  return `${n > 0 ? "+" : "−"}${moneyPrefix(currency)}${abs}`;
}

function fmtPrice(n, currency) {
  if (n == null || Number.isNaN(n)) return "—";
  const digits = currency === "TWD" && n >= 100 ? 0 : 2;
  return `${moneyPrefix(currency)}${fmtNum(n, digits)}`;
}

function reasonLabel(code) {
  const map = {
    "screen-buy": t("reasonScreenBuy"),
    add: t("reasonAdd"),
    stop: t("reasonStop"),
    "take-profit": t("reasonTakeProfit"),
    "momentum-break": t("reasonMomentumBreak"),
    "off-list": t("reasonOffList"),
    "limit-up-chase": t("reasonLimitUpChase"),
    "merger-conversion": t("reasonMergerConversion"),
  };
  return map[code] || code || "";
}

const mmdd = (d) => (typeof d === "string" && /^\d{4}-\d{2}-\d{2}/.test(d) ? `${d.slice(5, 7)}/${d.slice(8, 10)}` : "");

function windowCell(name, w, note = "") {
  if (!w) return `<div class="paper-win-col"><div class="win-name">${escapeHtml(name)}</div><div class="paper-win"><div class="w-label">—</div><div class="w-val">—</div></div></div>`;
  const tag = w.sinceInception
    ? term("sinceInception", t("sinceInception"))
    : escapeHtml(isFiniteNumber(w.days) ? t("paperWinDays", { n: w.days }) : w.label || "");
  const range = w.sinceInception
    ? (w.fromDate ? t("paperWinSince", { date: w.fromDate }) : "")
    : (w.fromDate && w.toDate ? `${mmdd(w.fromDate)} → ${mmdd(w.toDate)}` : "");
  return `
    <div class="paper-win-col">
      <div class="win-name">${escapeHtml(name)}</div>
      <div class="paper-win">
        <div class="w-label">${tag}</div>
        <div class="w-val ${pctClass(w.pct)}">${fmtPct(w.pct)}</div>
        ${range ? `<div class="w-range">${escapeHtml(range)}</div>` : ""}
        ${note ? `<div class="w-note">${escapeHtml(note)}</div>` : ""}
      </div>
    </div>`;
}

/** Week / month / quarter / year; windows longer than the book's history all equal "since inception", so show that once. */
function renderWindows(metrics) {
  const all = [
    [t("weekPerf"), metrics?.week],
    [t("monthPerf"), metrics?.month],
    [t("quarterPerf"), metrics?.quarter],
    [t("yearPerf"), metrics?.year],
  ];
  const cells = [];
  const inception = all.filter(([, w]) => w?.sinceInception);
  for (const [name, w] of all) if (!w?.sinceInception) cells.push(windowCell(name, w));
  if (inception.length === 1) cells.push(windowCell(inception[0][0], inception[0][1]));
  else if (inception.length > 1) {
    const list = inception.map(([n]) => n).join(t("paperWinJoin"));
    cells.push(windowCell(list, inception[0][1], t("paperWinNotYet")));
  }
  return `<div class="paper-windows paper-windows--n${cells.length}" style="--win-n:${cells.length}">${cells.join("")}</div>`;
}

function impliedAvgCost(row) {
  if (isFiniteNumber(row?.avgCostAtSale)) return row.avgCostAtSale;
  if (isFiniteNumber(row?.avgCost)) return row.avgCost;
  // Identity: realized = (price − avg) × qty  →  avg = price − realized/qty
  if (
    isFiniteNumber(row?.realizedPnl) &&
    isFiniteNumber(row?.price) &&
    isFiniteNumber(row?.qty) &&
    row.qty > 0
  ) {
    const avg = row.price - row.realizedPnl / row.qty;
    return isFiniteNumber(avg) ? avg : null;
  }
  return null;
}

function realizedCell(row, currency) {
  const side = String(row?.side || "").toUpperCase();
  // Buys are not 實現損益 — leave blank dash.
  if (side === "BUY") {
    return { html: "—", cls: "flat", value: null, avgCost: null };
  }
  const r = resolveTradeRealizedPnl(row);
  const avg = impliedAvgCost(row);
  if (r.status === "ok" && isFiniteNumber(r.value)) {
    return { html: fmtSignedMoney(r.value, currency), cls: pctClass(r.value), value: r.value, avgCost: avg };
  }
  if (r.status === "open") {
    return { html: escapeHtml(t("realizedOpenOnly")), cls: "flat", value: null, avgCost: avg };
  }
  return { html: escapeHtml(t("costMissing")), cls: "flat", value: null, avgCost: null };
}

function tradeRows(trades, currency) {
  if (!trades.length) {
    return `<tr><td colspan="7" class="empty-cell">${escapeHtml(t("noTradesToday"))}</td></tr>`;
  }
  return trades
    .map((row) => {
      const rp = realizedCell(row, currency);
      const costHint =
        isFiniteNumber(rp.avgCost)
          ? `<div class="rp-cost">${escapeHtml(t("avgCost"))} ${fmtPrice(rp.avgCost, currency)}</div>`
          : "";
      const cv = isConvert(row) ? row.conversion : null;
      return `
      <tr${cv ? ' class="trade-row--convert"' : ""}>
        <td><span class="ticker">${escapeHtml(row.ticker)}</span></td>
        <td class="name-cell">${escapeHtml(row.name || "")}</td>
        <td class="num">${row.qty?.toLocaleString(numberLocale())}</td>
        <td class="num"${cv ? ` title="${escapeHtml(t("convertValuePer", { value: fmtPrice(row.price, currency) }))}"` : ""}>${fmtPrice(row.price, currency)}</td>
        <td class="num ${rp.cls}">${rp.html}${costHint}</td>
        <td><span class="badge reason ${escapeHtml(row.reason || "")}">${escapeHtml(reasonLabel(row.reason))}</span></td>
        <td class="why-cell"${row.reasonText && reasonDetail(row) !== row.reasonText ? ` title="${escapeHtml(row.reasonText)}"` : ""}>${escapeHtml(reasonDetail(row))}</td>
      </tr>`;
    })
    .join("");
}

function dayPnlOf(p) {
  if (p.dayPct == null || Number.isNaN(p.dayPct) || p.mark == null || p.qty == null) return null;
  // dayPct is mark change vs prior close; dollar day P/L ≈ mark * qty * dayPct/100
  return (p.mark * p.qty * p.dayPct) / 100;
}

// 每檔持股的市價從哪來：當天選股名單（scan）、補抓的同時段收盤（paper-quotes 的 quotes），
// 或當天抓不到（missing：市價沿用上次、當天不買賣）。資料來自 paper-quotes/<台北日期>.json。
// 已下市（例如被併購）：官方公告的最後交易日早於帳本日期 → 標「已下市」並說明換股條件。
// paper-trade 在生效後第一次掃描會照官方條件換股（CONVERT），之後就不會再持有這檔。
function delistingOf(ticker, held) {
  const ca = (held?.corporateActions || []).find((a) => a.ticker === ticker);
  if (!ca || !ca.lastTradingDate || !held.asOfDate || ca.lastTradingDate >= held.asOfDate) return null;
  return ca;
}

function markSourceOf(ticker, held) {
  if (!held) return null;
  const ca = delistingOf(ticker, held);
  if (ca) return { kind: "delisted", ca };
  const miss = (held.missing || []).find((m) => m.ticker === ticker);
  if (miss) return { kind: "stale", why: miss.why || "" };
  const q = (held.quotes || []).find((x) => x.ticker === ticker);
  if (q) return { kind: "held", session: q.session || "", source: q.source || "" };
  return { kind: "scan" };
}

function shortDate(ymd) {
  const m = /^\d{4}-(\d{2})-(\d{2})$/.exec(ymd || "");
  return m ? `${m[1]}/${m[2]}` : ymd || "";
}

function markSourceTag(src) {
  if (!src || src.kind === "scan") return "";
  if (src.kind === "delisted") {
    const into = src.ca.acquirerTicker || src.ca.acquirer || "";
    return `<span class="pos-mark-src pos-mark-src--delisted">${escapeHtml(t("markDelisted", { into }))}</span>`;
  }
  if (src.kind === "stale") {
    return `<span class="pos-mark-src pos-mark-src--stale" title="${escapeHtml(src.why)}">${escapeHtml(t("markStale"))}</span>`;
  }
  return `<span class="pos-mark-src" title="${escapeHtml(src.source)}">${escapeHtml(t("markHeld", { date: shortDate(src.session) }))}</span>`;
}

function positionRows(positions, currency, positionsValue, held) {
  const colCount = 11;
  if (!positions.length) {
    return `<tr><td colspan="${colCount}" class="empty-cell">${escapeHtml(t("noPositions"))}</td></tr>`;
  }
  const bookMv = positionsValue > 0 ? positionsValue : positions.reduce((s, p) => s + (p.mark || 0) * (p.qty || 0), 0);
  // Column labels repeated on each cell so the ≤639px card layout can show them (CSS ::before).
  const L = Object.fromEntries(
    ["qty", "mark", "mktValue", "dayPnl", "dayPct", "unrealizedPnl", "unrealizedPct", "costBasis", "avgCost", "weightPct"].map(
      (k) => [k, escapeHtml(t(k))]
    )
  );
  return positions
    .map((p) => {
      const mv = (p.mark || 0) * (p.qty || 0);
      const cost = (p.avgCost || 0) * (p.qty || 0);
      const u = (p.mark - p.avgCost) * p.qty;
      const r = p.avgCost ? ((p.mark - p.avgCost) / p.avgCost) * 100 : 0;
      const src = markSourceOf(p.ticker, held);
      // 已下市：沒有「今天」的漲跌，日損益顯示 —；也不接即時報價（data-lq-frozen），但市值仍算進帳戶總值。
      const gone = src?.kind === "delisted";
      const dayPct = gone ? null : p.dayPct;
      const dayPnl = gone ? null : dayPnlOf(p);
      const weight = bookMv > 0 ? (mv / bookMv) * 100 : null;
      const name = p.name ? escapeHtml(p.name) : "";
      const srcTag = markSourceTag(src);
      return `
      <tr class="pos-row" data-lq="pos" data-lq-sym="${escapeHtml(p.ticker)}"
          data-ticker="${escapeHtml(p.ticker)}"
          data-lq-qty="${p.qty ?? ""}" data-lq-avg="${p.avgCost ?? ""}" data-lq-ccy="${escapeHtml(currency)}"
          data-lq-mark="${p.mark ?? ""}" data-lq-daypct="${dayPct ?? ""}"${gone ? ' data-lq-frozen="1"' : ""}
          tabindex="0">
        <td class="pos-sym">
          <span class="ticker">${escapeHtml(p.ticker)}</span>
          ${name ? `<span class="pos-name">${name}</span>` : ""}
          ${srcTag}
        </td>
        <td class="num" data-label="${L.qty}">${p.qty?.toLocaleString(numberLocale())}</td>
        <td class="num" data-label="${L.mark}" data-lq-field="price">${fmtPrice(p.mark, currency)}</td>
        <td class="num" data-label="${L.mktValue}">${fmtMoney(mv, currency)}</td>
        <td class="num ${pctClass(dayPnl)}" data-label="${L.dayPnl}">${dayPnl == null ? "—" : fmtSignedMoney(dayPnl, currency)}</td>
        <td class="num ${pctClass(dayPct)}" data-label="${L.dayPct}" data-lq-field="dayPct">${dayPct == null ? "—" : fmtPct(dayPct)}</td>
        <td class="num ${pctClass(u)}" data-label="${L.unrealizedPnl}">${fmtSignedMoney(u, currency)}</td>
        <td class="num ${pctClass(r)}" data-label="${L.unrealizedPct}">${fmtPct(r)}</td>
        <td class="num" data-label="${L.costBasis}">${fmtMoney(cost, currency)}</td>
        <td class="num" data-label="${L.avgCost}">${fmtPrice(p.avgCost, currency)}</td>
        <td class="num" data-label="${L.weightPct}">${weight == null ? "—" : `${weight.toFixed(2)}%`}</td>
      </tr>`;
    })
    .join("");
}

function renderBookCard(id, book, metrics) {
  const currency = book.currency;
  const title = id === "TW" ? t("paperBookTw") : t("paperBookUs");
  const start = fmtMoney(book.startCash, currency);
  const pnl = metrics?.totalPnl ?? book.equity - book.startCash;
  const pnlPct =
    metrics?.totalPnlPct ??
    (book.startCash ? ((book.equity - book.startCash) / book.startCash) * 100 : 0);
  const realized = metrics?.realizedPnl ?? book.realizedPnl ?? 0;
  const unrealized =
    metrics?.unrealizedPnl ??
    (isFiniteNumber(pnl) && isFiniteNumber(realized) ? pnl - realized : null);
  return `
    <article class="paper-book">
      <h3 class="paper-book-title">${escapeHtml(title)}</h3>
      <p class="paper-start">${term("principal", t("principal"))} ${start}</p>
      <div class="paper-kpis">
        <div class="paper-kpi paper-kpi--equity">
          <div class="k-label">${term("position", t("equity"))}</div>
          <div class="k-val" data-lq-kpi="equity">${fmtMoney(book.equity, currency)}</div>
          <div class="k-sub"><span class="k-sub-label">${escapeHtml(t("cash"))}</span> <span class="k-sub-val" data-lq-kpi="cash">${fmtMoney(book.cash, currency)}</span></div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${escapeHtml(t("totalPnl"))}</div>
          <div class="k-val ${pctClass(pnl)}" data-lq-kpi="pnl">${fmtSignedMoney(pnl, currency)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${escapeHtml(t("totalPnlPct"))}</div>
          <div class="k-val ${pctClass(pnlPct)}" data-lq-kpi="pnlPct">${fmtPct(pnlPct)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${escapeHtml(t("realizedPnl"))}</div>
          <div class="k-val ${pctClass(realized)}" data-lq-kpi="realized">${fmtSignedMoney(realized, currency)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${escapeHtml(t("unrealizedPnl"))}</div>
          <div class="k-val ${pctClass(unrealized)}" data-lq-kpi="unrealized">${fmtSignedMoney(unrealized, currency)}</div>
        </div>
      </div>
      ${renderWindows(metrics)}
    </article>`;
}

/**
 * 交易明細的「說明」：帳本 reasonText 是 paper-trade.mjs 寫死的中文規則句（例如
 * 「停損：未實現報酬 ≤ −3%」），開頭又重複了旁邊的理由標籤。這裡只換成白話、
 * 四種語言的說明；帳本原句放在 title 供對照。未知句子：只去掉重複的標籤前綴，原樣顯示。
 * 純顯示，不改規則、不改帳本數字。
 */
const REASON_PLAIN = {
  "停損：未實現報酬 ≤ −3%": "reasonPlainStop",
  "漲停追價隔日急殺：買進時近漲停，今日日漲跌 ≤ −5%": "reasonPlainLimitUpChase",
  "動能轉弱：未站上 SMA20 且當日跌超過 2%": "reasonPlainMomentumBreak",
  "離開當日名單且未實現虧損": "reasonPlainOffList",
  "停利：未實現報酬 ≥ +12%（賣一半或全數）": "reasonPlainTakeProfit",
  "名單新開倉（單檔上限 8%）": "reasonPlainScreenBuy",
  "名單新開倉（風險 1%、上限 8%）": "reasonPlainScreenBuyRisk",
  "持續買進：仍在名單且未滿 8% 權益上限": "reasonPlainAdd",
};

/** Merger conversion rows (side CONVERT): booked event, not a normal sell. */
function isConvert(row) {
  return String(row?.side || "").toUpperCase() === "CONVERT" && row?.conversion && typeof row.conversion === "object";
}

function convertFillText(row, currency) {
  const c = row.conversion;
  return t("convertFill", {
    qty: (row.qty ?? 0).toLocaleString(numberLocale()),
    cash: fmtMoney(c.cashTotal, currency),
    whole: (c.wholeShares ?? 0).toLocaleString(numberLocale()),
    into: c.acquirerTicker || "",
  });
}

export function reasonDetail(row) {
  if (isConvert(row)) {
    const c = row.conversion;
    return t("convertFill", {
      qty: (row.qty ?? 0).toLocaleString(numberLocale()),
      cash: fmtMoney(c.cashTotal, row.currency || (/\.(TW|TWO)$/i.test(row.ticker || "") ? "TWD" : "USD")),
      whole: (c.wholeShares ?? 0).toLocaleString(numberLocale()),
      into: c.acquirerTicker || "",
    });
  }
  const raw = String(row?.reasonText || "").trim();
  if (!raw) return "";
  const key = REASON_PLAIN[raw];
  if (key) return t(key);
  const label = reasonLabel(row?.reason);
  if (label && raw.startsWith(label + "：")) return raw.slice(label.length + 1);
  return raw;
}

function tradeCards(trades, currency) {
  if (!trades.length) {
    return `<div class="list-card empty-card">${escapeHtml(t("noTradesToday"))}</div>`;
  }
  return trades
    .map((row) => {
      const conv = isConvert(row);
      const isSell = String(row.side || "").toUpperCase() === "SELL" || conv;
      const side = conv ? t("convertTitle") : isSell ? t("sell") : t("buy");
      const rp = realizedCell(row, currency);
      const detail = conv ? t("convertValuePer", { value: fmtPrice(row.price, currency) }) : reasonDetail(row);
      const raw = String(row.reasonText || "");
      const costLine =
        isSell && isFiniteNumber(rp.avgCost)
          ? `<span class="pc-cost">${escapeHtml(t("avgCost"))} ${fmtPrice(rp.avgCost, currency)}</span>`
          : "";
      return `
      <div class="list-card paper-card${conv ? " paper-card--convert" : ""}">
        <div class="pc-row">
          <span class="pc-id"><span class="ticker">${escapeHtml(row.ticker)}</span><span class="pc-name">${escapeHtml(row.name || "")}</span></span>
          <span class="pc-fill">${conv ? `${escapeHtml(side)} ${escapeHtml(convertFillText(row, currency))}` : `${escapeHtml(side)} ${row.qty?.toLocaleString(numberLocale())} ${escapeHtml(t("shares"))} <span class="pc-at">@</span> ${fmtPrice(row.price, currency)}`}</span>
        </div>
        <div class="pc-row pc-row--sub">
          <span class="pc-why"><span class="badge reason ${escapeHtml(row.reason || "")}">${escapeHtml(reasonLabel(row.reason))}</span>${detail ? ` <span class="pc-detail"${raw && raw !== detail ? ` title="${escapeHtml(raw)}"` : ""}>${escapeHtml(detail)}</span>` : ""}</span>
          ${isSell ? `<span class="pc-pnl"><span class="${rp.cls}"><span class="pc-lbl">${escapeHtml(t("realizedPnl"))} </span>${rp.html}</span>${costLine}</span>` : ""}
        </div>
      </div>`;
    })
    .join("");
}

function sellSessionFoot(trades, currency) {
  const sells = (trades || []).filter((tr) => String(tr.side || "").toUpperCase() === "SELL");
  if (!sells.length) return "";
  const agg = sumSellRealizedPnl(sells);
  if (!agg.ok) return "";
  const missingNote =
    agg.missing > 0
      ? ` · ${escapeHtml(t("costMissingCount", { n: String(agg.missing) }))}`
      : "";
  return `
    <p class="paper-realized-foot">
      ${escapeHtml(t("sessionRealizedPnl"))}
      <strong class="${pctClass(agg.sum)}">${fmtSignedMoney(agg.sum, currency)}</strong>${missingNote}
    </p>`;
}

function renderTradeTable(title, trades, currency, { showSessionRealized = false } = {}) {
  return `
    <div class="paper-table-block">
      <h4>${escapeHtml(title)}</h4>
      <div class="table-wrap">
        <table class="stock-table paper-table">
          <thead>
            <tr>
              <th scope="col">${term("ticker", t("ticker"))}</th>
              <th scope="col">${escapeHtml(t("name"))}</th>
              <th scope="col">${escapeHtml(t("qty"))}</th>
              <th scope="col">${escapeHtml(t("price"))}</th>
              <th scope="col" class="num">${escapeHtml(t("realizedPnl"))}</th>
              <th scope="col">${escapeHtml(t("reason"))}</th>
              <th scope="col">${escapeHtml(t("note"))}</th>
            </tr>
          </thead>
          <tbody>${tradeRows(trades, currency)}</tbody>
        </table>
      </div>
      <div class="mobile-list">${tradeCards(trades, currency)}</div>
      ${showSessionRealized ? sellSessionFoot(trades, currency) : ""}
    </div>`;
}

/**
 * 成交紀錄 by trading day: one collapsible row per day that says, in plain words, how many
 * buys/sells happened and how much money the day's sells made or lost. All days start folded
 * (today's fills are already listed above; if the newest day is older than today it opens) so
 * the phone page is not a 9,000px wall of cards.
 */
const TRADE_HISTORY_RECENT = 10;

function renderTradeHistory(all, currency, asOfDate) {
  if (!all.length) return "";
  const byDate = new Map();
  for (const tr of all) {
    const d = tr.date || "—";
    if (!byDate.has(d)) byDate.set(d, []);
    byDate.get(d).push(tr);
  }
  const days = [...byDate.entries()];
  const dayRow = ([date, trades], i) => {
      const buys = trades.filter((tr) => String(tr.side || "").toUpperCase() === "BUY").length;
      const converts = trades.filter((tr) => String(tr.side || "").toUpperCase() === "CONVERT").length;
      const sells = trades.length - buys - converts;
      const sellRows = trades.filter((tr) => ["SELL", "CONVERT"].includes(String(tr.side || "").toUpperCase()));
      const agg = sellRows.length ? sumSellRealizedPnl(sellRows) : null;
      const pnl =
        agg && agg.ok
          ? `<span class="th-pnl ${pctClass(agg.sum)}">${escapeHtml(t("histDayRealized"))} ${fmtSignedMoney(agg.sum, currency)}</span>`
          : `<span class="th-pnl flat">${escapeHtml(t("histNoSells"))}</span>`;
      return `
      <details class="trade-day"${i === 0 && date !== asOfDate ? " open" : ""}>
        <summary>
          <span class="th-date">${escapeHtml(date)}</span>
          <span class="th-count">${escapeHtml(t("histDayCount", { b: String(buys), s: String(sells) }))}${converts ? ` · ${escapeHtml(t("histDayConvert", { n: String(converts) }))}` : ""}</span>
          ${pnl}
        </summary>
        <div class="table-wrap">
          <table class="stock-table paper-table">
            <thead>
              <tr>
                <th scope="col">${term("ticker", t("ticker"))}</th>
                <th scope="col">${escapeHtml(t("name"))}</th>
                <th scope="col">${escapeHtml(t("qty"))}</th>
                <th scope="col">${escapeHtml(t("price"))}</th>
                <th scope="col" class="num">${escapeHtml(t("realizedPnl"))}</th>
                <th scope="col">${escapeHtml(t("reason"))}</th>
                <th scope="col">${escapeHtml(t("note"))}</th>
              </tr>
            </thead>
            <tbody>${tradeRows(trades, currency)}</tbody>
          </table>
        </div>
        <div class="mobile-list">${tradeCards(trades, currency)}</div>
      </details>`;
  };
  // 2026-12-02: only the latest TRADE_HISTORY_RECENT days stay in the main list; older days
  // fold into one 「更早的 N 個交易日」 block grouped by month, so the 模擬 page does not grow by
  // one row per trading day forever (42 days on 12/02 ≈ 2,100px on a phone).
  const recent = days.slice(0, TRADE_HISTORY_RECENT);
  const older = days.slice(TRADE_HISTORY_RECENT);
  const recentHtml = recent.map(dayRow).join("");
  let olderHtml = "";
  if (older.length) {
    const byMonth = new Map();
    for (const day of older) {
      const m = /^\d{4}-\d{2}/.test(day[0]) ? day[0].slice(0, 7) : "—";
      if (!byMonth.has(m)) byMonth.set(m, []);
      byMonth.get(m).push(day);
    }
    const months = [...byMonth.entries()]
      .map(([month, mDays]) => {
        const mSells = mDays.flatMap(([, trades]) =>
          trades.filter((tr) => ["SELL", "CONVERT"].includes(String(tr.side || "").toUpperCase())),
        );
        const mAgg = mSells.length ? sumSellRealizedPnl(mSells) : null;
        const mPnl =
          mAgg && mAgg.ok
            ? `<span class="tm-pnl ${pctClass(mAgg.sum)}">${escapeHtml(t("histMonthRealized"))} ${fmtSignedMoney(mAgg.sum, currency)}</span>`
            : "";
        return `
        <div class="trade-month">
          <h5 class="trade-month-head">
            <span class="tm-month">${escapeHtml(month)}</span>
            <span class="tm-count">${escapeHtml(t("histMonthDays", { n: String(mDays.length) }))}</span>
            ${mPnl}
          </h5>
          ${mDays.map((day) => dayRow(day, -1)).join("")}
        </div>`;
      })
      .join("");
    const from = older[older.length - 1][0];
    const to = older[0][0];
    olderHtml = `
      <details class="trade-older">
        <summary>
          <span class="to-label">${escapeHtml(t("histOlderDays", { n: String(older.length) }))}</span>
          <span class="to-range">${escapeHtml(from)} → ${escapeHtml(to)}</span>
        </summary>
        ${months}
      </details>`;
  }
  return `
    <div class="paper-table-block paper-history">
      <h4>${escapeHtml(t("tradeHistory"))}</h4>
      <p class="paper-history-hint">${escapeHtml(t("tradeHistoryHint", { n: String(days.length), total: String(all.length) }))}</p>
      ${recentHtml}
      ${olderHtml}
    </div>`;
}

function markSourceNote(positions, held) {
  if (!held || !positions.length) return "";
  const srcs = positions.map((p) => markSourceOf(p.ticker, held));
  const nHeld = srcs.filter((x) => x?.kind === "held").length;
  const nStale = srcs.filter((x) => x?.kind === "stale").length;
  const delisted = srcs.filter((x) => x?.kind === "delisted").map((x) => x.ca);
  const nGone = delisted.length;
  const caNote = delisted.map((ca) => delistedNote(ca, positions.find((p) => p.ticker === ca.ticker))).join("");
  if (!nHeld && !nStale && !nGone) return `<p class="pos-mark-note">${escapeHtml(t("markNoteAllScan"))}</p>`;
  const parts = [t("markNoteScan", { n: String(positions.length - nHeld - nStale - nGone) })];
  if (nHeld) parts.push(t("markNoteHeld", { n: String(nHeld) }));
  if (nStale) parts.push(t("markNoteStale", { n: String(nStale) }));
  if (nGone) parts.push(t("markNoteDelisted", { n: String(nGone) }));
  return `<p class="pos-mark-note${nStale ? " pos-mark-note--warn" : ""}" role="note">${escapeHtml(parts.join(t("listSep")))}</p>${caNote}`;
}

// 白話說明：哪天最後交易、每股換什麼、帳本現在怎麼算，附官方來源連結。
function delistedNote(ca, pos) {
  const ccy = ca.currency || "USD";
  const srcLinks = (ca.sources || [])
    .filter((s) => /^https:\/\//.test(s.url || ""))
    .map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label || s.url)}</a>`)
    .join("、");
  const body = t("delistedBody", {
    ticker: ca.ticker,
    acquirer: ca.acquirer || "",
    last: shortDate(ca.lastTradingDate),
    cash: fmtPrice(ca.cashPerShare, ccy),
    shares: String(ca.sharesPerShare ?? ""),
    into: ca.acquirerTicker || "",
  });
  const ledger = t("delistedLedger", {
    mark: fmtPrice(pos?.mark ?? ca.lastClose, ccy),
    last: shortDate(ca.lastTradingDate),
    into: ca.acquirerTicker || "",
  });
  return `<div class="pos-ca-note" role="note">
      <p class="pos-ca-title"><strong>${escapeHtml(t("delistedTitle", { ticker: ca.ticker }))}</strong></p>
      <p>${escapeHtml(body)}</p>
      <p>${escapeHtml(ledger)}</p>
      ${srcLinks ? `<p class="pos-ca-src">${escapeHtml(t("delistedSource"))}${srcLinks}</p>` : ""}
    </div>`;
}

function renderPosTable(positions, currency, positionsValue, held) {
  const bookHeld = held
    ? { quotes: held.quotes || [], missing: held.missing || [], corporateActions: held.corporateActions || [], asOfDate: held.asOfDate || "" }
    : null;
  return `
    <div class="paper-table-block paper-pos-block">
      <div class="pos-block-head">
        <h4>${escapeHtml(t("positions"))}</h4>
        <span class="pos-scroll-hint">${escapeHtml(t("posScrollHint"))}</span>
      </div>
      ${markSourceNote(positions, bookHeld)}
      <div class="pos-scroll" role="region" tabindex="0" aria-label="${escapeHtml(t("positions"))}">
        <table class="pos-table pos-table--cards">
          <thead>
            <tr>
              <th scope="col" class="pos-sym">${term("ticker", t("ticker"))}</th>
              <th scope="col" class="num">${escapeHtml(t("qty"))}</th>
              <th scope="col" class="num">${escapeHtml(t("mark"))}</th>
              <th scope="col" class="num">${escapeHtml(t("mktValue"))}</th>
              <th scope="col" class="num">${escapeHtml(t("dayPnl"))}</th>
              <th scope="col" class="num">${escapeHtml(t("dayPct"))}</th>
              <th scope="col" class="num">${escapeHtml(t("unrealizedPnl"))}</th>
              <th scope="col" class="num">${escapeHtml(t("unrealizedPct"))}</th>
              <th scope="col" class="num">${escapeHtml(t("costBasis"))}</th>
              <th scope="col" class="num">${escapeHtml(t("avgCost"))}</th>
              <th scope="col" class="num">${escapeHtml(t("weightPct"))}</th>
            </tr>
          </thead>
          <tbody>${positionRows(positions, currency, positionsValue, bookHeld)}</tbody>
        </table>
      </div>
    </div>`;
}

const srcLinksHtml = (list) =>
  (list || [])
    .filter((s) => /^https:\/\//.test(s?.url || ""))
    .map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label || s.url)}</a>`)
    .join("、");

/**
 * 公司行動（併購換股）白話說明：每筆 CONVERT 事件一張卡，寫清楚換到多少現金、多少股、
 * 零股怎麼折現、實現損益，以及換到的股票後來怎麼處理（照一般賣出規則）。數字全部來自帳本。
 */
function renderCorpEvents(book, currency) {
  const trades = book.trades || [];
  const events = trades.filter(isConvert);
  if (!events.length) return "";
  const cards = events
    .slice()
    .reverse()
    .map((ev) => {
      const c = ev.conversion;
      const ca = { ticker: ev.ticker, acquirer: c.acquirer || c.acquirerTicker };
      const body = t("caEventBody", {
        ticker: ev.ticker,
        acquirer: ca.acquirer,
        eff: c.effectiveSession,
        date: ev.date,
        qty: (ev.qty ?? 0).toLocaleString(numberLocale()),
        cashPer: fmtPrice(c.cashPerShare, currency),
        ratio: String(c.sharesPerShare),
        into: c.acquirerTicker,
        cash: fmtMoney(c.cashConsideration, currency),
        whole: (c.wholeShares ?? 0).toLocaleString(numberLocale()),
        frac: String(c.fractionalShares),
        px: fmtPrice(c.acquirerPrice, currency),
        cil: fmtMoney(c.cashInLieu, currency),
      });
      const pnl = t("caEventPnl", {
        value: fmtMoney(c.considerationValue, currency),
        per: fmtPrice(ev.price, currency),
        cost: fmtMoney(c.costBasis, currency),
        pnl: fmtSignedMoney(ev.realizedPnl, currency),
      });
      const later = trades.filter((tr) => tr.ticker === c.acquirerTicker && tr.date >= ev.date && String(tr.side).toUpperCase() === "SELL");
      const stillHeld = (book.positions || []).find((p) => p.ticker === c.acquirerTicker);
      const follow = later
        .map((s) =>
          t("caEventFollowSold", {
            into: c.acquirerTicker,
            date: s.date,
            rule: reasonLabel(s.reason),
            qty: (s.qty ?? 0).toLocaleString(numberLocale()),
            price: fmtPrice(s.price, currency),
            pnl: fmtSignedMoney(s.realizedPnl, currency),
          })
        )
        .concat(stillHeld ? [t("caEventFollowHeld", { into: c.acquirerTicker, qty: (stillHeld.qty ?? 0).toLocaleString(numberLocale()) })] : [])
        .join(" ");
      const rs = c.restatement;
      const restated = rs ? t("caEventRestated", { restatedOn: rs.restatedOn, ticker: ev.ticker, from: rs.fromDate }) : "";
      const off = srcLinksHtml(c.sources);
      const px = srcLinksHtml(c.priceSources);
      return `
      <div class="pos-ca-note paper-ca-event" role="note" data-ca-id="${escapeHtml(ev.corporateActionId || "")}">
        <p class="pos-ca-title"><strong>${escapeHtml(ev.ticker)} → ${escapeHtml(c.acquirerTicker)}</strong> <span class="badge reason merger-conversion">${escapeHtml(t("reasonMergerConversion"))}</span> <span class="ca-pnl ${pctClass(ev.realizedPnl)}">${fmtSignedMoney(ev.realizedPnl, currency)}</span></p>
        <p>${escapeHtml(body)}</p>
        <p>${escapeHtml(pnl)}</p>
        ${follow ? `<p>${escapeHtml(follow)}</p>` : ""}
        ${restated ? `<p class="ca-restated">${escapeHtml(restated)}</p>` : ""}
        ${off ? `<p class="pos-ca-src">${escapeHtml(t("delistedSource"))}${off}</p>` : ""}
        ${px ? `<p class="pos-ca-src">${escapeHtml(t("caEventPriceSrc"))}${px}</p>` : ""}
      </div>`;
    })
    .join("");
  return `
    <div class="paper-table-block paper-ca-events">
      <h4>${escapeHtml(t("caEventsTitle"))}</h4>
      ${cards}
    </div>`;
}

function renderBookPanel(id, book, metrics, asOfDate, active, startDate, held) {
  if (!book) return "";
  const currency = book.currency;
  const all = [...(book.trades || [])].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0
  );
  const today = all.filter((tr) => tr.date === asOfDate);
  const todayBuys = today.filter((tr) => tr.side === "BUY");
  const todaySells = today.filter((tr) => tr.side === "SELL");
  const todayConverts = today.filter((tr) => tr.side === "CONVERT");
  const inception = startDate || book.startDate || "2026-09-15";
  return `
    <div class="paper-panel ${active ? "active" : ""}" id="paper-panel-${id}" role="tabpanel" aria-labelledby="paper-tab-${escapeHtml(id)}"
         data-lq-book="${escapeHtml(id)}" data-lq-cash="${book.cash ?? ""}"
         data-lq-start="${book.startCash ?? ""}" data-lq-ccy="${escapeHtml(currency)}">
      ${renderBookCard(id, book, metrics)}
      <p class="paper-session-note">${escapeHtml(t("paperSession", { date: asOfDate || "—", inception }))}</p>
      ${renderTradeTable(`${t("buy")} ${asOfDate || ""}`, todayBuys, currency)}
      ${renderTradeTable(`${t("sell")} ${asOfDate || ""}`, todaySells, currency, { showSessionRealized: true })}
      ${todayConverts.length ? renderTradeTable(`${t("convertTitle")} ${asOfDate || ""}`, todayConverts, currency) : ""}
      ${renderCorpEvents(book, currency)}
      ${renderPosTable(book.positions || [], currency, book.positionsValue, held)}
      ${renderTradeHistory(all, currency, asOfDate)}
    </div>`;
}

// 只用跟帳本同一天的補價檔；日期對不上就不顯示來源（不猜）。
function heldFor(hq, market, asOfDate, ca) {
  const actions = (ca?.actions || []).filter((a) => a.market === market);
  if (!hq || hq.date !== asOfDate) return null;
  return {
    quotes: (hq.quotes || []).filter((q) => q.market === market),
    // 已下市的檔不再算「抓不到」，改由已下市說明處理
    missing: (hq.missing || []).filter((m) => m.market === market && !actions.some((a) => a.ticker === m.ticker && a.lastTradingDate < asOfDate)),
    corporateActions: actions,
    asOfDate,
  };
}

export { renderPaperShell } from "./section-shells.js";

export function renderPaperSection(paper) {
  if (!paper || !paper.books) {
    return `
      <section class="section paper-section" id="paper">
        <h2 class="section-title">${term("paperTrade", t("paper"))}</h2>
        <p class="paper-missing">${escapeHtml(t("paperMissing"))}</p>
      </section>`;
  }

  const tw = paper.books.TW;
  const us = paper.books.US;
  const date = (paper.asOf || "").slice(0, 10);
  let asOfDate = date;
  try {
    asOfDate = new Date(paper.asOf).toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
  } catch {
    /* keep */
  }

  const startDate = paper.startDate || tw?.startDate || us?.startDate || "2026-09-15";

  return `
    <section class="section paper-section" id="paper">
      <h2 class="section-title">${term("paperTrade", t("paper"))}</h2>
      <p class="paper-disclaimer" role="note">
        ${escapeHtml(t("paperDisclaimer", { date: startDate }))}
      </p>
      <details class="paper-rules">
        <summary>${escapeHtml(t("paperRules"))}</summary>
        <ul>
          <li>${escapeHtml(t("paperRuleTw"))}</li>
          <li>${escapeHtml(t("paperRuleUs"))}</li>
          <li>${escapeHtml(t("paperRuleBuy"))}</li>
          <li>${escapeHtml(t("paperRuleSell"))}</li>
          <li>${escapeHtml(t("paperRuleCorp"))}</li>
          <li>${escapeHtml(t("paperRuleOpt"))}</li>
          <li>${escapeHtml(t("paperRuleTxf"))}</li>
        </ul>
      </details>
      <div class="tabs paper-tabs" role="tablist" aria-label="${escapeHtml(t("market"))}">
        <button type="button" class="paper-tab-btn active" data-paper-tab="TW" id="paper-tab-TW" role="tab" aria-selected="true" aria-controls="paper-panel-TW">${escapeHtml(t("paperTabTw"))}</button>
        <button type="button" class="paper-tab-btn" data-paper-tab="US" id="paper-tab-US" role="tab" aria-selected="false" aria-controls="paper-panel-US" tabindex="-1">${escapeHtml(t("paperTabUs"))}</button>
      </div>
      ${renderBookPanel("TW", tw, paper.metrics?.TW, asOfDate, true, startDate, heldFor(paper.heldQuotes, "TW", asOfDate, paper.corporateActions))}
      ${renderBookPanel("US", us, paper.metrics?.US, asOfDate, false, startDate, heldFor(paper.heldQuotes, "US", asOfDate, paper.corporateActions))}
    </section>`;
}

export function bindPaperTabs(root) {
  const buttons = root.querySelectorAll(".paper-tab-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.paperTab;
      buttons.forEach((b) => {
        const on = b.dataset.paperTab === tab;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      root.querySelectorAll(".paper-panel").forEach((p) => {
        p.classList.toggle("active", p.id === `paper-panel-${tab}`);
      });
    });
  });
}

export async function loadPaperPortfolio() {
  // Load speed: corporate-actions.json does not depend on the book, so ask for
  // it at the same time as paper-portfolio.json (only paper-quotes needs asOf).
  const corpP = fetch("./data/corporate-actions.json")
    .then((cr) => (cr.ok ? cr.json() : null))
    .catch(() => null);
  try {
    const res = await fetch(PAPER_URL);
    if (!res.ok) return null;
    const paper = await res.json();
    try {
      const d = new Date(paper.asOf).toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
      if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
        const hr = await fetch(`./data/paper-quotes/${d}.json`);
        if (hr.ok) paper.heldQuotes = await hr.json();
      }
    } catch {
      /* 補價檔缺了就不顯示來源 */
    }
    const corp = await corpP; // 沒有公司行動檔就照舊顯示
    if (corp) paper.corporateActions = corp;
    return paper;
  } catch {
    return null;
  }
}
