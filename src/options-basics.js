/** Beginner guide: buying one call vs one put, using the selected ticker's saved public quotes. */
import { escapeHtml as e } from "./glossary.js";
import { getLang, numberLocale } from "./i18n.js";

const finite = (v) => typeof v === "number" && Number.isFinite(v);
const round2 = (v) => Math.round((v + Number.EPSILON) * 100) / 100;

function nearestContract(list, spot) {
  const usable = (Array.isArray(list) ? list : []).filter(
    (c) => c && finite(c.strike) && c.strike > 0 &&
      ((finite(c.ask) && c.ask > 0) || (finite(c.lastPrice) && c.lastPrice > 0))
  );
  const c = [...usable].sort((a, b) => Math.abs(a.strike - spot) - Math.abs(b.strike - spot) || a.strike - b.strike)[0];
  if (!c) return null;
  const basis = finite(c.ask) && c.ask > 0 ? "ask" : "last";
  const premium = basis === "ask" ? c.ask : c.lastPrice;
  return { contract: c, basis, premium };
}

/** Expiration-only P/L for a buyer. Scenario percentages are explicitly hypothetical. */
export function buildOptionsBasics(row) {
  const o = row?.options;
  const chain = o?.paperChain;
  if (!chain || !finite(chain.underlyingPrice) || chain.underlyingPrice <= 0) return null;
  if (!finite(chain.multiplier) || chain.multiplier <= 0) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(chain.expiration || ""))) return null;
  if (o.expiration && o.expiration !== chain.expiration) return null;
  const spot = chain.underlyingPrice;
  const multiplier = chain.multiplier;
  const out = { ticker: row.ticker || "", spot, multiplier, expiration: chain.expiration };
  for (const kind of ["call", "put"]) {
    const picked = nearestContract(kind === "call" ? chain.calls : chain.puts, spot);
    if (!picked) { out[kind] = null; continue; }
    const { contract: c, basis, premium } = picked;
    const cost = round2(premium * multiplier);
    out[kind] = {
      symbol: c.contractSymbol || "",
      strike: c.strike,
      premium,
      basis,
      cost,
      breakeven: round2(kind === "call" ? c.strike + premium : c.strike - premium),
    };
  }
  if (!out.call && !out.put) return null;
  out.scenarios = [-20, -10, 0, 10, 20].map((pct) => {
    const price = round2(spot * (1 + pct / 100));
    const s = { pct, price };
    for (const kind of ["call", "put"]) {
      const c = out[kind];
      if (!c) { s[kind] = null; continue; }
      const intrinsic = Math.max(0, kind === "call" ? price - c.strike : c.strike - price);
      s[kind] = round2(round2(intrinsic * multiplier) - c.cost);
    }
    return s;
  });
  return out;
}

const COPY = {
  "zh-Hant": {
    title: "新手入門：買權和賣權有什麼不同？",
    lead: (t) => "買權（Call）期待上漲，賣權（Put）期待下跌。" + (t ? "點開看看 " + t + " 的實際合約例子。" : "點開看白話說明。"),
    intro: "買選擇權是先付一筆費用（權利金），換取在到期日前依約定價格買進或賣出股票的權利。買方可以不使用這個權利；到期後權利就結束。",
    call: "買進買權（Call）",
    put: "買進賣權（Put）",
    callDesc: "約定以固定價格買進股票。到期時股價要漲得夠多，扣掉權利金後才會賺錢。",
    putDesc: "約定以固定價格賣出股票。到期時股價要跌得夠多，扣掉權利金後才會賺錢。",
    strike: "約定價格（履約價）",
    cost: "買一口要付",
    be: "到期時不賺不賠的股價",
    loss: "最多虧損",
    impossible: "即使股價跌到 0 也無法回本",
    ask: "賣方報價",
    last: "最近成交價",
    basis: (x, s, d, m) => x + " 快照股價 " + s + "。以下假設分別買一口買權或一口賣權，持有到 " + d + " 到期；這組資料一口以 " + m + " 股計算。",
    caption: "假設到期股價的損益比較",
    scenario: "假設到期股價",
    flat: "不變",
    tableNote: "上表的漲跌幅度只是教學假設，不是預測。到期時，買權的每股價值＝股價減履約價，賣權＝履約價減股價；算出來小於 0 就當作 0。再乘上每口股數、扣掉買進成本，就是表中的損益。",
    lesson: "方向看對了，也可能虧錢：漲跌幅度不夠大，就賺不回已付的權利金。買權到期不賺不賠價＝履約價＋每股權利金；賣權＝履約價－每股權利金。",
    note: "到期前轉賣的價格會受到剩餘時間和市場波動影響，與到期時不同。這裡只談買方；如果你是賣出選擇權給別人的一方，風險不同，損失可能遠大於收到的權利金。調整後合約的股數可能不同，實際交易前請核對合約規格。",
    source: "報價來源：Yahoo Finance 選擇權快照；優先採用買方買進時參考的賣方報價（Ask），沒有賣方報價時改用最近成交價。未計手續費與稅金。僅供教學，不是投資建議。",
    contract: "合約",
  },
  "zh-Hans": {
    title: "新手入门：看涨期权和看跌期权有什么不同？",
    lead: (t) => "看涨期权（Call）期待上涨，看跌期权（Put）期待下跌。" + (t ? "展开看看 " + t + " 的实际合约例子。" : "展开看通俗说明。"),
    intro: "买入期权是先付一笔费用（权利金），换取在到期日前按约定价格买入或卖出股票的权利。买方可以不使用这个权利；到期后权利就结束。",
    call: "买入看涨期权（Call）",
    put: "买入看跌期权（Put）",
    callDesc: "约定以固定价格买入股票。到期时股价要涨得够多，扣掉权利金后才会赚钱。",
    putDesc: "约定以固定价格卖出股票。到期时股价要跌得够多，扣掉权利金后才会赚钱。",
    strike: "约定价格（行权价）",
    cost: "买一张要付",
    be: "到期时不赚不亏的股价",
    loss: "最多亏损",
    impossible: "即使股价跌到 0 也无法回本",
    ask: "卖方报价",
    last: "最近成交价",
    basis: (x, s, d, m) => x + " 快照股价 " + s + "。以下假设分别买一张看涨期权或一张看跌期权，持有到 " + d + " 到期；这组数据一张按 " + m + " 股计算。",
    caption: "假设到期股价的盈亏比较",
    scenario: "假设到期股价",
    flat: "不变",
    tableNote: "上表的涨跌幅度只是教学假设，不是预测。到期时，看涨期权的每股价值＝股价减行权价，看跌期权＝行权价减股价；算出来小于 0 就当作 0。再乘上每张股数、扣掉买入成本，就是表中的盈亏。",
    lesson: "方向看对了，也可能亏钱：涨跌幅度不够大，就赚不回已付的权利金。看涨期权到期盈亏平衡价＝行权价＋每股权利金；看跌期权＝行权价－每股权利金。",
    note: "到期前转卖的价格会受到剩余时间和市场波动影响，与到期时不同。这里只谈买方；如果你是卖出期权给别人的一方，风险不同，损失可能远大于收到的权利金。调整后合约的股数可能不同，实际交易前请核对合约规格。",
    source: "报价来源：Yahoo Finance 期权快照；优先采用买方买入时参考的卖方报价（Ask），没有卖方报价时改用最近成交价。未计手续费与税费。仅供教学，不是投资建议。",
    contract: "合约",
  },
  en: {
    title: "Beginner guide: what is the difference between calls and puts?",
    lead: (t) => "Calls benefit when prices rise; puts benefit when prices fall." + (t ? " Open to see an example using " + t + " contracts." : " Open for a plain-language explanation."),
    intro: "Buying an option means paying a fee (the premium) for the right to buy or sell shares at an agreed price before expiration. The buyer does not have to use this right, and it ends at expiration.",
    call: "Buy a call",
    put: "Buy a put",
    callDesc: "The right to buy shares at a fixed price. At expiration, the stock must rise enough to cover the premium before you make a profit.",
    putDesc: "The right to sell shares at a fixed price. At expiration, the stock must fall enough to cover the premium before you make a profit.",
    strike: "Agreed price (strike)",
    cost: "Cost of one contract",
    be: "Break-even stock price at expiration",
    loss: "Maximum loss",
    impossible: "Cannot break even, even if the stock falls to 0",
    ask: "ask",
    last: "last trade",
    basis: (x, s, d, m) => x + " stock price in this snapshot: " + s + ". Each example below assumes buying one call or one put separately and holding it until expiration on " + d + ". This data uses " + m + " shares per contract.",
    caption: "Profit or loss at hypothetical expiration prices",
    scenario: "Hypothetical price at expiration",
    flat: "unchanged",
    tableNote: "The price changes above are teaching examples, not forecasts. At expiration, a call is worth the stock price minus the strike per share; a put is worth the strike minus the stock price. If that is below zero, the value is zero. Multiply by the shares per contract and subtract the purchase cost to get the profit or loss.",
    lesson: "You can lose money even if you guess the direction correctly: a small move may not cover the premium. At expiration, call break-even = strike + premium per share; put break-even = strike − premium per share.",
    note: "The price for selling an option before expiration also depends on time remaining and market volatility. This guide covers buyers only. Selling (writing) options carries different risks, and losses can be much larger than the premium received. Adjusted contracts may cover a different number of shares; check the contract specifications before trading.",
    source: "Prices: Yahoo Finance options snapshot. Uses the ask price a buyer would see; if there is no ask, uses the last trade. Excludes fees and taxes. For education only, not investment advice.",
    contract: "Contract",
  },
  ja: {
    title: "初心者ガイド：コールとプットの違い",
    lead: (t) => "コールは株価の上昇、プットは株価の下落を見込む取引です。" + (t ? "開いて " + t + " の契約を使った例を見る。" : "開いて説明を見る。"),
    intro: "オプションの買いは、先に代金（プレミアム）を支払い、満期までに決められた価格で株を買う、または売る権利を得る取引です。買い手は権利を使わなくてもよく、満期を過ぎると権利はなくなります。",
    call: "コールを買う",
    put: "プットを買う",
    callDesc: "決められた価格で株を買う権利です。満期時に株価が十分に上がり、プレミアムを上回れば利益になります。",
    putDesc: "決められた価格で株を売る権利です。満期時に株価が十分に下がり、プレミアムを上回れば利益になります。",
    strike: "決められた価格（権利行使価格）",
    cost: "1枚の購入代金",
    be: "満期時の損益分岐株価",
    loss: "最大損失",
    impossible: "株価が0になっても回収できません",
    ask: "売り気配",
    last: "最終取引価格",
    basis: (x, s, d, m) => x + " の記録時点の株価は " + s + " です。コールまたはプットを別々に1枚買い、" + d + " の満期まで保有すると仮定します。このデータでは1枚を " + m + " 株として計算します。",
    caption: "満期時の仮定株価ごとの損益",
    scenario: "満期時の仮定株価",
    flat: "変化なし",
    tableNote: "上の変動率は説明のための仮定であり、予測ではありません。満期時の1株あたりの価値は、コールが株価－権利行使価格、プットが権利行使価格－株価です。0未満なら0になります。1枚の株数を掛け、購入代金を引いたものが表の損益です。",
    lesson: "方向を当てても損をすることがあります。値動きが小さいと、支払ったプレミアムを回収できません。満期時の損益分岐点は、コールが権利行使価格＋1株あたりのプレミアム、プットが権利行使価格－1株あたりのプレミアムです。",
    note: "満期前に売却する際の価格は、残り時間や市場の変動にも左右されます。ここでは買い手のみを説明しています。オプションを売る側のリスクは異なり、損失が受け取ったプレミアムを大きく上回ることがあります。調整後の契約では株数が異なる場合があるため、取引前に契約内容を確認してください。",
    source: "価格：Yahoo Finance のオプション記録。買い手が購入する際の売り気配（Ask）を優先し、売り気配がない場合は最終取引価格を使います。手数料・税金は含みません。学習用であり、投資助言ではありません。",
    contract: "契約",
  },
};

export function renderOptionsBasics(row, open = false) {
  if (!row) return "";
  const L = COPY[getLang()] || COPY["zh-Hant"];
  const d = buildOptionsBasics(row);
  const money = (v, max = 2) =>
    "$" + Number(v).toLocaleString(numberLocale(), { minimumFractionDigits: 2, maximumFractionDigits: max });
  const signed = (v) => (v == null ? "—" : v > 0 ? "+" + money(v) : v < 0 ? "−" + money(-v) : money(0));
  const tone = (v) => (v > 0 ? "is-gain" : v < 0 ? "is-loss" : "");
  const card = (kind) => {
    const c = d?.[kind];
    return '<div class="uo-basics-card">' +
      '<h4>' + e(L[kind]) + '</h4>' +
      '<p>' + e(L[kind + "Desc"]) + '</p>' +
      (c ? '<dl>' +
        '<div><dt>' + e(L.strike) + '</dt><dd>' + money(c.strike, 4) + '</dd></div>' +
        '<div><dt>' + e(L.cost) + '</dt><dd><strong>' + money(c.cost) + '</strong><small>' +
          money(c.premium, 4) + (getLang() === 'en' ? ' (' : '（') + e(L[c.basis]) + (getLang() === 'en' ? ') × ' : '）× ') + d.multiplier + '</small></dd></div>' +
        '<div><dt>' + e(L.be) + '</dt><dd>' + (c.breakeven < 0 ? e(L.impossible) : money(c.breakeven, 4)) + '</dd></div>' +
        '<div><dt>' + e(L.loss) + '</dt><dd>' + money(c.cost) + '</dd></div>' +
      '</dl><p class="uo-basics-symbol">' + e(L.contract) + ' ' + e(c.symbol) + '</p>' : '') +
    '</div>';
  };
  return '<details class="uo-basics"' + (open ? ' open' : '') + '>' +
    '<summary><span class="uo-basics-title">' + e(L.title) + '</span>' +
    '<span class="uo-basics-lead">' + e(L.lead(d ? d.ticker : "")) + '</span></summary>' +
    '<div class="uo-basics-body">' +
    '<p>' + e(L.intro) + '</p>' +
    (d ? '<p>' + e(L.basis(d.ticker, money(d.spot, 4), d.expiration, d.multiplier)) + '</p>' : '') +
    '<div class="uo-basics-cards">' + card("call") + card("put") + '</div>' +
    (d ? '<table class="uo-basics-table"><caption>' + e(L.caption) + '</caption><thead><tr>' +
      '<th scope="col">' + e(L.scenario) + '</th><th scope="col">' + e(L.call) + '</th><th scope="col">' + e(L.put) + '</th>' +
      '</tr></thead><tbody>' +
      d.scenarios.map((s) => '<tr data-uo-scenario="' + s.pct + '"><th scope="row">' + money(s.price, 4) +
        '<small>' + (s.pct === 0 ? e(L.flat) : (s.pct > 0 ? "+" : "−") + Math.abs(s.pct) + "%") + '</small></th>' +
        '<td class="' + tone(s.call) + '">' + signed(s.call) + '</td>' +
        '<td class="' + tone(s.put) + '">' + signed(s.put) + '</td></tr>').join("") +
      '</tbody></table>' +
      '<p>' + e(L.tableNote) + '</p><p class="uo-basics-lesson">' + e(L.lesson) + '</p>' +
      '<p class="uo-basics-source">' + e(L.source) + '</p>' : '') +
    '<p class="uo-basics-source">' + e(L.note) + '</p>' +
    '</div></details>';
}
