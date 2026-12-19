const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/godzilla-7ZPbYcQt.js","assets/godzilla-BU6ICy_6.css","assets/jensen-DvEYYCqL.js","assets/jensen-gXzkL3OR.css","assets/gooaye-CR34k_50.js","assets/gooaye-Dmuq3u2j.css","assets/xiaojun-JH5WJqwK.js","assets/xiaojun-NomJmLiN.css","assets/whynottv-DUWFZODV.js","assets/whynottv-CVOarrSp.css","assets/zhang-junan-1ZGYzalo.js","assets/zhang-junan-DWWup8M-.css","assets/earnings-kH9yVYsF.js","assets/earnings-zh-Bdj7EKZL.js","assets/lookup-2cP9VD5T.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function a(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=a(i);fetch(i.href,o)}})();const Ss="modulepreload",ks=function(e){return"/just-math-and-luck/"+e},Pa={},V=function(t,a,n){let i=Promise.resolve();if(a&&a.length>0){let l=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),u=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=l(a.map(d=>{if(d=ks(d),d in Pa)return;Pa[d]=!0;const h=d.endsWith(".css"),p=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${p}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Ss,h||(f.as="script"),f.crossOrigin="",f.href=d,u&&f.setAttribute("nonce",u),document.head.appendChild(f),h)return new Promise((m,y)=>{f.addEventListener("load",m),f.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return i.then(l=>{for(const c of l||[])c.status==="rejected"&&o(c.reason);return t().catch(o)})},mn=[{id:"zh-Hant",label:"繁體中文",short:"繁"},{id:"en",label:"English",short:"EN"},{id:"zh-Hans",label:"简体中文",short:"简"},{id:"ja",label:"日本語",short:"日"}],gn=mn.map(e=>e.id),vn="site-lang",qe="zh-Hant",Et=new Set;function Ts(){try{const t=localStorage.getItem(vn);if(t&&gn.includes(t))return t}catch{}const e=typeof navigator<"u"&&navigator.language||"";return/^zh[-_]?(CN|Hans|SG)/i.test(e)?"zh-Hans":/^zh/i.test(e)?"zh-Hant":/^ja/i.test(e)?"ja":/^en/i.test(e)?"en":qe}let z=Ts();function gt(){return z}let xa=0;async function ws(e){if(!gn.includes(e))return!1;const t=++xa;if(e===z||!await bn(e)||t!==xa||e===z)return!1;z=e;try{localStorage.setItem(vn,e)}catch{}return typeof document<"u"&&(document.documentElement.lang=e==="zh-Hant"?"zh-Hant":e==="zh-Hans"?"zh-Hans":e),Et.forEach(a=>{try{a(e)}catch{}}),!0}function Ps(e){return Et.add(e),()=>Et.delete(e)}function q(){return z==="en"?"en-US":z==="ja"?"ja-JP":z==="zh-Hans"?"zh-CN":"zh-TW"}function At(){typeof document>"u"||(document.documentElement.lang=z==="zh-Hant"?"zh-Hant":z==="zh-Hans"?"zh-Hans":z)}const yn={siteTitle:"每日數學選股",loading:"載入中…",disclaimer:"投資涉及風險，資訊僅供參考，非投資建議",footer:"投資涉及風險，資訊僅供參考，非投資建議",dataAsOf:"資料",taipei:"（台北）",navMain:"主要導覽",skipToContent:"跳到主要內容",navToday:"今日",navStrategies:"策略",navPaper:"模擬",navMore:"更多",navMoreClose:"關閉",navLogic:"邏輯",researchTitle:"研究",navResearch:"研究",navOptions:"選擇權",navEarnings:"讀財報",earningsTitle:"讀財報",earningsLead:"美股 Magnificent 7 與高關注財報摘要：公司在做什麼、關鍵數字、下一步看什麼——白話、每日更新，非投資建議。",earningsDisclaimer:"非投資建議。數字來自公開 Yahoo Finance；缺欄略過不顯示，不構成個人化投資建議。",earningsUsFocus:"以美股為主",earningsTwStub:"台股財報稍後開放（規劃中）",earningsSelectionTitle:"關注名單規則：",earningsSelectionFallback:"除了 Mag7，再挑未來 14 天內要公布財報、市值最大的美國大公司；也納入 Yahoo 當日成交最熱、近期剛公布或即將公布的股票。名單不滿時，用 45 天內的重要財報補上，最多 14 家。",earningsLatestDate:"最近財報",earningsReportedOn:"{date} 已公布",earningsResultTitle:"這次財報結果",earningsReportedHead:"{date} 已公布（{q} 那一季）。",earningsReportedEps:"每股盈餘（EPS）{a} 美元",earningsBeat:"，市場原本預估 {e}，高於預估 {p}%。",earningsMiss:"，市場原本預估 {e}，低於預估 {p}%。",earningsInline:"，與市場預估 {e} 相同。",earningsGaapNote:"這兩個數字都是調整後的算法（扣掉一次性或非現金項目），用同一套標準比；照會計準則算是 {g} 美元。",earningsNoSameBasis:"。這個數字含一次性收益或費用，市場預估沒有含，兩者不能直接比，所以不標高於或低於預估。",earningsNextUnknown:"下一次財報日期公司尚未公布。",earningsReportedPending:"{date} 已公布；這次的數字資料源還沒更新，明天再看。",earningsInDays:"還有 {n} 天",earningsToday:"今天公布",earningsWatchUpcoming:"{date} 公布，還有 {n} 天。重點看營收和每股盈餘（EPS）有沒有達到市場預估。",earningsWatchToday:"今天（美東時間）公布。重點看營收和每股盈餘（EPS）有沒有達到市場預估。",earningsWatchConsensus:"市場預估這次 EPS 約 {e} 美元。",earningsWatchTrend:"最近一年營收成長 {rev}、獲利成長 {eps}（Yahoo）。",earningsMag7Title:"Magnificent 7",earningsMag7Lead:"AAPL、MSFT、NVDA、AMZN、GOOGL／GOOG、META、TSLA——上次財報與下次日期（已知時）。",earningsMag7Badge:"Mag7",earningsHotTitle:"高關注／熱門財報",earningsHotLead:"依上方規則挑選；標籤說明為何入選。",earningsHotEmpty:"目前視窗內暫無符合條件的標的",earningsWhatItDoes:"這家公司在做什麼",earningsSchedTitle:"財報時程",earningsSchedLead:"依公布日期（美東時間）排好；點代號直接跳到那家公司。公布後，看實際 EPS 有沒有高於卡片上的預估。",earningsSchedDone:"已公布",earningsWhatToWatch:"下一步看什麼",earningsNextDate:"下次財報",earningsLastEps:"上次 EPS",earningsEpsEst:"這次 EPS 預估",earningsEpsPrevActual:"上季實際 {a}（{q}）",earningsEpsPrevActualNoQ:"上季實際 {a}",earningsRevYoy:"營收年增",earningsEpsYoy:"獲利年增",earningsPe:"本益比",earningsForwardPe:"預估本益",earningsEstimate:"預估",earningsDataMissing:"資料不足",earningsTagPrimary:"14 日內・大型",earningsTagActives:"熱門成交・14 日內",earningsTagRecent:"近日已公布",earningsTagFallback:"45 日行事曆亮點",earningsTagOther:"關注",earningsPartialBlocker:"部分資料受阻",earningsRefreshHow:"資料會隨站點更新；若畫面異常請稍後再試。",earningsLoadError:"無法載入財報摘要（{msg}）",earningsEmpty:"財報摘要整理中，請稍後再看。",navLookup:"查股",lookupTitle:"查股／個股",lookupLead:"輸入美股或台股代碼，查看公司簡介、即時報價、財報重點與官方財報連結——白話整理；行情來自 Yahoo，官方申報連至 SEC／公開資訊觀測站。非投資建議。",lookupDisclaimer:"非投資建議。行情數字來自公開 Yahoo Finance；官方財報連結連至 SEC EDGAR／公開資訊觀測站。缺欄不顯示、不編造。即時抓取可能受網路或來源限制。",lookupInputLabel:"股票代碼",lookupPlaceholderUs:"例如 AAPL",lookupPlaceholderTw:"例如 2330 或 2330.TW",lookupHintUs:"美股：輸入代號如 AAPL、MSFT、NVDA",lookupHintTw:"台股：四碼代號如 2330（自動加 .TW；上櫃可試 .TWO）",lookupSearch:"查詢",lookupIdle:"輸入代碼後按查詢，即可查看報價與財報摘要。",lookupLoading:"正在向 Yahoo Finance 抓取…",lookupEmptyInput:"請輸入股票代碼",lookupInvalid:"代碼格式無法辨識。美股如 AAPL；台股如 2330 或 2330.TW",lookupNotFound:"找不到此代碼的報價。請確認市場分頁（美股／台股）與代碼是否正確。",lookupUnreachTitle:"即時報價暫時連不上——不是代碼打錯",lookupUnreachBody:"本站透過公開轉接服務向 Yahoo 讀取行情，現在對方拒絕連線或逾時（常見於轉接服務限流或網路壅塞）。請等一兩分鐘再按「重試」。下面先列出本站已整理好的官方資料與連結，不放任何猜的數字。",lookupRetry:"重試",lookupOfflineTag:"未含即時報價",lookupOfflineUnknown:"本站資料裡還沒有這檔；連線恢復後按「重試」就能確認代碼。",lookupOfflineDigestAsOf:"以上是本站 {at}（台北）整理的公開財報日程，不是即時資料。",lookupBizSrcDigest:"本站 {at}（台北）整理的 Yahoo 公開公司簡介",lookupEstSuffix:"（預估）",lookupOfflineFilingsNote:"近期 10-K／10-Q／8-K 清單要連上 SEC 才列得出來，暫時無法載入。",lookupError:"查詢失敗（{msg}）",lookupBizSourceLabel:"來源：",lookupBizSrcMops:"公開資訊觀測站・公司基本資料（主要經營業務）",lookupBizSrcTwOpenApi:"證交所／櫃買中心 OpenAPI 公司基本資料",lookupBizOrigToggle:"看英文原文與來源",lookupBizPlainNote:"上面是本站人工寫的白話說明（只講主要業務、不含數字）；原始英文簡介和來源收在下面。",lookupBizSrcSec:"SEC EDGAR 公司登記資料",lookupBizTwBasics:"{n}（{f}），{mk}公司，產業類別：{ind}。",lookupBizUsSic:"SEC 登記行業：{desc}（SIC {sic}）{ex}",lookupBizOfficialOnly:"公司簡介暫時抓不到，請看官方資料：",lookupBusiness:"公司在做什麼",lookupQuoteStats:"報價與關鍵數據",lookupFinancials:"財務摘要",lookupEarnings:"財報重點",lookupPrevClose:"前收",lookupVolume:"成交量",lookupDayRange:"今日區間",lookup52w:"52 週高低",lookupMarketCap:"市值",lookupEps:"每股盈餘",lookupBeta:"Beta",lookupDivYield:"殖利率",lookupRevenue:"營收",lookupGrossMargin:"毛利率",lookupProfitMargin:"淨利率",lookupEpsConsensus:"預估 EPS",lookupEpsSurprise:"EPS 驚喜",lookupSources:"來源",lookupPartial:"部分進階欄位暫無法取得（已顯示可得數字，未編造）。",lookupTwFundTitle:"官方數字（證交所／櫃買中心）",lookupTwFundLead:"證交所／櫃買中心公開的最新月營收、今年累計每股盈餘，以及每天更新的本益比，照官方原數字列出；報價連不上時也看得到。",lookupTwFundRev:"{ym}營收",lookupTwFundCumRev:"今年 1–{m} 月累計營收",lookupTwFundYoy:"比去年同期 {p}",lookupTwFundMom:"比上個月 {p}",lookupTwFundYtd:"{y} 年前 {q} 季累計",lookupTwFundEps:"每股盈餘（{ytd}）",lookupTwFundNi:"稅後淨利（{ytd}）",lookupTwFundPe:"本益比",lookupTwFundPb:"股價淨值比",lookupTwFundTimes:"{n} 倍",lookupTwFundYm:"{y} 年 {m} 月",lookupTwFundTrillion:"{n} 兆元",lookupTwFundHundredMillion:"{n} 億元",lookupTwFundTenThousand:"{n} 萬元",lookupTwFundValNote:"本益比／殖利率／淨值比以 {d} 收盤計算。",lookupTwFundSrcTwse:"證交所 OpenAPI（上市）",lookupTwFundSrcTpex:"櫃買中心 OpenAPI（上櫃）",lookupOfficialFilings:"官方財報",lookupOfficialFilingsLead:"以下連結通往官方申報與公開資訊；美股可另列近期 10-K／10-Q／8-K（公開可抓取時）。數字不編造。",lookupSourceOfficial:"官方來源",lookupSourceQuote:"行情來源",lookupSourceCompany:"公司網站",lookupSecEdgarSearch:"SEC EDGAR 公司申報查詢",lookupSecEdgarBrowse:"SEC EDGAR 公司瀏覽頁",lookupSecFormsFilter:"SEC 10-K／10-Q 等年季報篩選",lookupMopsFinancialBook:"公開資訊觀測站｜財務報告書",lookupMopsFinancialQuery:"公開資訊觀測站｜財務報告查詢頁",lookupMopsCompany:"公開資訊觀測站｜公司基本資料",lookupMopsMaterial:"公開資訊觀測站｜重大訊息",lookupTwseIsin:"證交所 ISIN／基本資料查詢",lookupTpexCompany:"櫃買中心｜公司資料",lookupYahooTwQuote:"Yahoo 奇摩股市（行情，非正式財報）",lookupCompanyWebsite:"公司官網",lookupInvestorRelations:"投資人關係／IR（公開資料）",lookupRecentFilings:"近期官方申報",lookupFilingForm:"表單",lookupFilingDate:"申報日",lookupFilingDoc:"文件",lookupCikLabel:"CIK",lookupFilingsListUnavailable:"近期申報清單暫時無法載入（網路或來源限制）。",lookupFilingsListEmpty:"目前沒有可列示的近期 10-K／10-Q／8-K。",lookupFilingsLinksStillWork:"上方官方連結仍可開啟查閱。",lookupFilingsTwNote:"台股請以公開資訊觀測站（MOPS）為官方財報來源；下方亦附行情頁供對照。",lookupFilingsCikUnavailable:"尚無法對應 SEC CIK；仍可透過上方 EDGAR 以代號查詢。",navSoxl:"SOXL",soxlTitle:"SOXL 半導體槓桿",soxlLead:"Direxion 每日半導體多頭 3 倍 ETF：最新報價、異常／事件、相關新聞，以及發行商每日公布的持股權重與估算貢獻——白話整理，非投資建議。",soxlDisclaimer:"非投資建議。SOXL 為約 3 倍日槓桿 ETF，波動與虧損風險極高；持股權重來自發行商每日持股檔（取不到時改用 SEC N-PORT 季報），貢獻度為估算。",soxlHeroLabel:"SOXL 最新報價",soxlFundFallback:"Direxion Daily Semiconductor Bull 3X Shares",soxlRegularClose:"正規收盤",soxlOvernight:"盤後／夜盤",soxlLeverageNote:"SOXL 目標約為 ICE Semiconductor Index 單日表現的 3 倍；隔夜與多日累積不可用簡單 3 倍推估。",soxlHoldingsAsOf:"持股權重截至",soxlHoldingsNotSameDay:"最新 N-PORT，非今日即時",soxlEventsTitle:"事件／異常",soxlNewsTitle:"相關新聞",soxlNewsEmpty:"暫無相關新聞",soxlNewsLead:"依日期由新到舊，共 {n} 則（多為英文原文，點卡片看全文）。",soxlNewsLatest:"最新",soxlNewsAgeToday:"資料日當天",soxlNewsAgeDays:"{n} 天前",soxlNewsOlder:"較早的新聞（再 {n} 則）",soxlHoldingsTitle:"持股與估算貢獻",soxlHoldingsLead:"權重來自美國證管會（SEC）公開的 SOXL 持股季報（N-PORT）；現金與指數交換常佔大宗，個股漲跌則抓最近一個美股交易日的收盤。",soxlHoldingsEmpty:"持股清單整理中，請稍後再看。",soxlColName:"標的",soxlColWeight:"權重",soxlColReturn:"日報酬",soxlColContrib:"估算貢獻",soxlColReasons:"白話原因",soxlContributionHint:"估算貢獻：這檔在基金裡的比重，乘上它最近一天的漲跌，約等於它把整籃股票推高或拉低多少個百分點（還沒乘 3 倍槓桿，不等於 SOXL 實際漲跌）",soxlSourceN:"來源 {n}",soxlOverallTitle:"為何漲／為何跌",soxlWhyUp:"偏多時常見原因",soxlWhyDown:"偏空時常見原因",soxlRefreshHow:"資料會隨站點更新；若畫面異常請稍後再試。",soxlLoadError:"無法載入 SOXL 桌面（{msg}）",soxlNoDailyMove:"不適用",soxlCashGroupName:"{n} 檔貨幣基金合計",soxlCashGroupList:"看 {n} 檔基金明細",soxlNoStockNews:"近期沒有新聞點名這檔；權重與漲跌的資料來源見本區開頭說明。",soxlPp:"百分點",soxlReturnAsOf:"{date} 收盤",soxlTypeOther:"其他",soxlTypeSwap:"指數交換合約",soxlTypeCash:"現金／貨幣基金",soxlTypeEquity:"個股",soxlHoldingsLeadDated:"權重：SEC 官方持股季報 N-PORT，統計到 {date}（不是今天即時持股）。漲跌：各個股最近一個美股交易日收盤（{day}）。現金與指數交換合約常佔一大塊，本身不太會漲跌。",soxlHoldingsDailyNote:"Direxion 每日持股檔，當天開盤前部位",soxlHoldingsLeadDaily:"權重：發行商 Direxion 每天公布的持股檔，交易日 {date}（當天開盤前的部位）。漲跌：同一天各個股收盤（{day}），所以「權重 × 漲跌」就是那天每檔大約貢獻多少。",soxlSrcDaily:"Direxion 每日持股檔",soxlExpoTitle:"SOXL 怎麼做到 3 倍",soxlExpoStocks:"直接買的股票（{n} 檔）",soxlExpoSwaps:"指數交換合約（{n} 筆）",soxlExpoTotal:"合計曝險",soxlExpoTimes:"約 {x} 倍淨資產",soxlExpoPlain:"基金只直接買了一部分股票，其餘靠跟銀行簽「指數漲跌照算」的交換合約補上，兩者加起來約等於基金資產的 3 倍。另有 {cash}% 放在現金／貨幣基金，用來付合約保證金與每天結算，本身不算曝險。",soxlHoldMore:"看其餘 {n} 檔（權重較小）",navTxf:"台指期",txfTitle:"台指期",txfLead:"臺灣加權現貨對臺股期貨：近月／次月報價、基差、成交與未平倉、三大法人部位、保證金與到期日——全部來自期交所／證交所公開資料，白話整理，非投資建議。",txfDisclaimer:"投資涉及風險，資訊僅供參考，非投資建議。美股與台指期分欄；數字缺欄不捏造。",txfHeroLabel:"臺股期貨近月報價",txfNearBadge:"近月",txfNextBadge:"次月",txfSettle:"結算價",txfVolume:"成交量",txfOI:"未平倉",txfSessionDate:"行情日",txfSpotLabel:"加權現貨",txfBasisLabel:"基差",txfBasisHint:"基差＝近月期貨 − 現貨；正值表示期貨相對現貨溢價。",txfMultiplierShort:"大台乘數 NT${n}／點（紙上損益＝點數差×乘數×口數）",txfExpiredNote:"{m} 契約已在 {d} 到期，期交所公告最後結算價 {p}；近月改看 {n}。",txfContractsTitle:"契約：大台／小台／微台",txfContractsLead:"一般交易時段行情。月契約最後交易日依官方「第三個星期三」規則推算，假日調整請對照期交所公告。",txfMultLabel:"契約乘數",txfPerPoint:"／點",txfMarginInitial:"原始保證金",txfMarginMaint:"維持保證金",txfColMonth:"月份",txfColLast:"最新",txfColSettle:"結算",txfColChange:"漲跌",txfColVolume:"成交量",txfColOI:"未平倉",txfColLTD:"最後交易日",txfInstTitle:"三大法人期貨部位",txfInstLead:"未平倉多空與當日淨買賣（期交所，截至 {date}）",txfInstFoot:"三大法人為彙總結果，不代表單一機構策略。",txfColParty:"身份",txfColLongOI:"多方未平倉",txfColShortOI:"空方未平倉",txfColNetOI:"淨未平倉",txfColNetVol:"淨買賣口數",txfInstSubLS:"多 {long}／空 {short}",txfInstHowTo:"怎麼看：淨未平倉＝多方未平倉減空方未平倉。正數代表手上多單較多（偏多），負數代表空單較多（偏空）；淨買賣口數只是當天一天的進出。",txfLean_long:"偏多",txfLean_short:"偏空",txfLean_flat:"持平",txfCalendarTitle:"結算／選擇權彙總",txfNextLTD:"近月最後交易日",txfNearMonth:"近月",txfNextMonth:"次月",txfLTDRule:"月契約最後交易日＝交割月份第三個星期三。",txfRecentSettle:"近期最後結算價",txfPcrTitle:"臺指選擇權 P/C",txfPcrVol:"成交量比",txfPcrOI:"未平倉比",txfExplainTitle:"白話說明",txfExplain1:"台指期（TX）是以臺灣加權股價指數為標的的指數期貨，採現金交割；小台（MTX）與微台（TMF）規格較小，方便調整部位。",txfExplain2:"基差＝期貨價 − 現貨指數。升水（正基差）表示期貨貴於現貨；貼水則相反。基差會隨到期日逼近而收斂。",txfExplain3:"未平倉（OI）是尚未平倉的契約口數，反映市場留倉規模，不是當日漲跌原因本身。",txfExplain4:"紙上損益可用：點數差 × 契約乘數 × 口數（大台每點 NT$200、小台 NT$50、微台 NT$10）。保證金以期交所公告為準。",txfSourcesTitle:"資料來源",txfLoadError:"無法載入台指期桌面（{msg}）",navPodcasts:"名人podcast",navLetters:"股東信",navManbao:"曼報 Pro",lettersTitle:"巴菲特的股東信",lettersLead:"選定年份後，在這一頁打開波克夏官方原文。旁邊是讀過後整理的投資要點，不是全文，也不是買賣建議。官方頁不允許嵌入。",lettersDisclaimer:"要點是我們的話，不是引用信的原文。1965–1976 年沒有單獨公開頁，官方索引只從 1977 年起。2025 年是 Greg Abel 的第一封信。",lettersMenuLead:"先選時期，再選年份。原文在波克夏官方網站閱讀，這裡只留要點。",lettersReadBadge:"已讀要點",lettersLinkBadge:"僅連結",lettersOpen:"官方原文",lettersReaderOpen:"閱讀官方原文",lettersReaderOpenPdf:"閱讀官方 PDF",lettersReaderNote:"波克夏不允許把信嵌進其他網站，所以這裡不放全文。按下面的按鈕，在官方頁面閱讀。",lettersReaderRegion:"官方原文",lettersOfficialHost:"原文在 berkshirehathaway.com，離開本站後由波克夏提供。",lettersYearRail:"年份",lettersMissing:"找不到這一年的官方連結。",lettersLinkOnlyNote:"這封沒有另外整理要點，請直接讀官方頁。",lettersAuthor:"作者",lettersBack:"回目錄",manbaoTitle:"曼報 Pro",manbaoLead:"付費內文不轉載。公開長文只放讀過後的短摘要；會員限定只列公開索引上的標題與連結。",manbaoDisclaimer:"不是投資建議，也不是曼報的授權轉載。Pro 正文留在官方網站。",manbaoMenuLead:"先選分類。公開長文有摘要；Pro 只有標題與官方連結。",manbaoPublicBadge:"公開摘要",manbaoPaywallBadge:"僅連結",manbaoOpen:"官方頁面",manbaoBack:"回目錄",manbaoCatPublic:"公開長文",manbaoCatDecode:"商業解碼",manbaoCatTech:"科技曼讀",manbaoCatGiants:"巨人之聲",manbaoCatClub:"曼報俱樂部",manbaoCatAbout:"入口",lettersCatEarly:"1977–1989",lettersCat90:"1990–1999",lettersCat00:"2000–2009",lettersCat10:"2010–2019",lettersCat20:"2020–2025",lettersCatSpecial:"特別信",lettersCountFmt:"{n} 封",lettersCatEarlyBlurb:"早期年報要點：保險浮存金、內在價值與複利框架。",lettersCat90Blurb:"護城河、集中持股與網路泡沫前夕的紀律。",lettersCat00Blurb:"泡沫破裂、金融海嘯與大型併購實例。",lettersCat10Blurb:"鐵路能源重資產、科技轉向與資本配置。",lettersCat20Blurb:"晚年回顧、日本商社與接班交棒（含 2025 Greg Abel）。",lettersCatSpecialBlurb:"波克夏官方索引另列的特別書信連結。",manbaoLinksCountFmt:"{n} 個連結",manbaoPostsCountFmt:"{n} 篇",manbaoCatAboutBlurb:"官方主站、公開長文索引與 Pro 訂閱入口。",manbaoCatPublicBlurb:"已完整閱讀並整理重點的公開長文短摘要。",manbaoCatDecodeBlurb:"商業模式與企業策略分析（會員限定索引）。",manbaoCatTechBlurb:"科技產業、AI 與產品趨勢（會員限定索引）。",manbaoCatGiantsBlurb:"關鍵人物與科技巨頭深度拆解（會員限定索引）。",manbaoCatClubBlurb:"會員社群與專欄整理（會員限定索引）。",podcastsTitle:"名人podcast",podcastsLead:"精選投資人／主持人公開訪談與 Podcast 框架整理：可掃讀論點、市場分欄、候選狀態標示清楚——非投資建議。",podcastsDisclaimer:"非投資建議。本區整理公開訪談與研究書庫已有資料；數字與做法標示來源，不構成個人化建議。數學閘門未通過者僅候選／觀察。",podcastsFeatured:"精選",podcastsStubBadge:"候選摘要",podcastsGodzillaHandle:"哥吉拉 · @godzilla.us",podcastsGooayeTitle:"Gooaye 股癌（謝孟恭）",podcastsGooayeLead:"台灣市場／總經／風險／散戶心理 Podcast；集數重點整理自公開 RSS 節目指引（非逐字稿、非投資建議）。",podcastsGooayeMarket:"以台股為主 · 美／台分欄",podcastsGooayeStubNote:"輕量 stub：完整條目與可計算規則在研究書庫；此處不發明集數引言。",podcastsGooayePoint1:"先管風險與部位，再談單一標的故事",podcastsGooayePoint2:"護國神山供應鏈用籃子強弱看，不單壓一檔",podcastsGooayePoint3:"美股用利率方向當風險偏好代理；台股另算",podcastsGotoResearch:"到研究書庫看完整條目",podcastsGooayeApple:"Apple Podcasts",podcastsCatMenu:"分類選單",podcastsCategories:"名人podcast分類",podcastsShowLoadFailed:"這個節目的內容沒有載入成功，請確認網路後按重試。",podcastsMenuLead:"先選分類再進入內容——不把長文全部攤在同一頁。",podcastsOpenCategory:"開啟此分類",podcastsLatestEpisode:"最新一集：{title}",podcastsLatestPost:"最新貼文：{title}",podcastsLatestMeta:"{date} 上架・共 {n} 集",podcastsLatestMetaPosts:"{date} 發表・共 {n} 篇",podcastsNewBadge:"本週新集",gooayeLibraryBadge:"集數庫",gooayeDisclaimer:"候選／觀察；數學閘關閉。標「已聽寫」者：下載公開音檔＋語音轉文字後撰寫股票重點分析。標「僅節目說明」者：僅 RSS／節目說明，未聽寫。主持人觀點、候選狀態；非投資建議。",gooayeLoading:"載入股癌集數庫…",gooayeLoadError:"無法載入集數庫（{msg}）",gooayeEpisodeCount:"共 {n} 集（公開 RSS）",gooayeAsOf:"資料截至 {date}（台北）",gooayeEmptyCount:"其中 {n} 集公開文字不足，僅列標題",gooayeSearchLabel:"搜尋集數",gooayeSearchPlaceholder:"標題、集數或關鍵字",gooayeSourceLine:"來源：",gooayeKeyPoints:"重點整理",gooayeTeaserKicker:"主持人開場短語",gooayeNotesThin:"公開節目指引幾乎只有標題／短語，無更多可整理文字。",gooayeTeaserNote:"這集公開的節目說明只有開場短語（其餘多半是業配廣告，已幫你拿掉）；我們還沒聽音檔，也不自己補內容。",gooayeListen:"收聽（SoundOn）",gooayeLoadMore:"再顯示 {n} 集（尚餘 {left}）",gooayeShowingAll:"已顯示全部 {n} 集",gooayeNoResults:"沒有符合的集數。",gooayeUntitled:"未命名集數",gooayeBadgeListened:"已聽寫",gooayeBadgeRssOnly:"僅節目說明",gooayeStockAnalysis:"股票重點分析（已聽寫）",gooayeRssTeaserToggle:"公開節目說明（RSS）",gooayeListenedAt:"聽寫於 {date}（台北）",gooayeListenedCount:"已聽寫 {n} 集",gooayeRssOnlyNote:"此集尚未聽音檔；以上僅整理公開 RSS／節目說明，非聽寫分析。",podcastsXiaojunTitle:"張小珺jùn｜商業訪談錄",podcastsXiaojunHandle:"張小珺 · 商業／科技長訪談",podcastsXiaojunLead:"以中國科技與商業人物為主的長篇訪談；集數庫來自公開 RSS 節目說明。標「已聽寫」者另附股票／產業重點（候選／觀察，非投資建議）。",podcastsXiaojunMarket:"以中國科技產業為主 · 跨市場觀察",podcastsXiaojunApple:"在 Apple Podcasts 收聽",xiaojunLibraryBadge:"集數庫",xiaojunDisclaimer:"候選／觀察；數學閘關閉。標「已聽寫」者：下載公開音檔＋語音轉文字後撰寫股票／產業重點。標「僅節目說明」者：僅 RSS／節目說明，未聽寫。主持人觀點；非投資建議。",xiaojunLoading:"載入張小珺集數庫…",xiaojunLoadError:"無法載入集數庫（{msg}）",xiaojunEpisodeCount:"共 {n} 集（公開 RSS）",xiaojunAsOf:"資料截至 {date}（台北）",xiaojunEmptyCount:"其中 {n} 集公開文字不足，僅列標題",xiaojunSearchLabel:"搜尋集數",xiaojunSearchPlaceholder:"標題、集數或關鍵字",xiaojunSourceLine:"來源：",xiaojunKeyPoints:"重點整理",xiaojunNotesThin:"公開節目指引幾乎只有標題／短語，無更多可整理文字。",xiaojunTeaserNote:"以上僅整理公開 RSS／節目說明，未聽音檔、未發明內容。",xiaojunListen:"在 Apple Podcasts 收聽",xiaojunLoadMore:"再顯示 {n} 集（尚餘 {left}）",xiaojunShowingAll:"已顯示全部 {n} 集",xiaojunNoResults:"沒有符合的集數。",xiaojunUntitled:"未命名集數",xiaojunBadgeListened:"已聽寫",xiaojunBadgeRssOnly:"僅節目說明",xiaojunStockAnalysis:"股票／產業重點分析（已聽寫）",xiaojunRssTeaserToggle:"公開節目說明（RSS）",xiaojunListenedAt:"聽寫於 {date}（台北）",xiaojunListenedCount:"已聽寫 {n} 集",xiaojunRssOnlyNote:"此集尚未聽音檔；以上僅整理公開 RSS／節目說明，非聽寫分析。",podcastsWhynottvTitle:"WhynotTV Podcast",podcastsWhynottvHandle:"Tairan He · AI／機器人長訪談",podcastsWhynottvLead:"聚焦 AI、機器人與科研創業的長篇訪談；集數庫來自公開 Anchor RSS。標「已聽寫」者另附產業重點（候選／觀察，非投資建議）。",podcastsWhynottvMarket:"AI／機器人與科研創業 · 跨市場觀察",podcastsWhynottvApple:"在 Apple Podcasts 收聽",whynottvLibraryBadge:"集數庫",whynottvDisclaimer:"候選／觀察；數學閘關閉。標「已聽寫」者：下載公開音檔＋語音轉文字後撰寫產業重點。標「僅節目說明」者：僅 RSS／節目說明，未聽寫。主持人觀點；非投資建議。",whynottvLoading:"載入 WhynotTV 集數庫…",whynottvLoadError:"無法載入集數庫（{msg}）",whynottvEpisodeCount:"共 {n} 集（公開 RSS）",whynottvAsOf:"資料截至 {date}（台北）",whynottvEmptyCount:"其中 {n} 集公開文字不足，僅列標題",whynottvSearchLabel:"搜尋集數",whynottvSearchPlaceholder:"標題、集數或關鍵字",whynottvSourceLine:"來源：",whynottvKeyPoints:"重點整理",whynottvNotesThin:"公開節目指引幾乎只有標題／短語，無更多可整理文字。",whynottvTeaserNote:"以上僅整理公開 RSS／節目說明，未聽音檔、未發明內容。",whynottvListen:"在 Apple Podcasts 收聽",whynottvLoadMore:"再顯示 {n} 集（尚餘 {left}）",whynottvShowingAll:"已顯示全部 {n} 集",whynottvNoResults:"沒有符合的集數。",whynottvUntitled:"未命名集數",whynottvBadgeListened:"已聽寫",whynottvBadgeRssOnly:"僅節目說明",whynottvStockAnalysis:"股票／產業重點分析（已聽寫）",whynottvRssTeaserToggle:"公開節目說明（RSS）",whynottvListenedAt:"聽寫於 {date}（台北）",whynottvListenedCount:"已聽寫 {n} 集",whynottvRssOnlyNote:"此集尚未聽音檔；以上僅整理公開 RSS／節目說明，非聽寫分析。",podcastsZhangJunanTitle:"張濬安",podcastsZhangJunanHandle:"et220870 · Blogspot／PTT",podcastsZhangJunanLead:"公開部落格與 PTT 發文整理：績效覆盤、交易紀律、券商／房貸實務與早期操作日誌。標「已讀分析」者已讀全文；標「僅標題」者公開正文不可得。候選／觀察，非投資建議。",podcastsZhangJunanMarket:"台股／交易實務 · 個人覆盤",zhangJunanLibraryBadge:"文章庫",zhangJunanDisclaimer:"候選／觀察；數學閘關閉。標「已讀分析」：已讀公開正文（部落格全文或 PTT 原文＋留言）後撰寫股市／資產重點。標「僅標題」：公開頁正文不可讀或已刪。作者觀點；非投資建議。不納入選股清單。",zhangJunanLoading:"載入張濬安文章庫…",zhangJunanLoadError:"無法載入文章庫（{msg}）",zhangJunanPostCount:"共 {n} 篇（公開列表）",zhangJunanAsOf:"資料截至 {date}（台北）",zhangJunanAnalyzedCount:"已讀分析 {n} 篇",zhangJunanTitleOnlyCount:"其中 {n} 篇僅標題（正文不可讀）",zhangJunanSearchLabel:"搜尋文章",zhangJunanSearchPlaceholder:"標題、看板、關鍵字",zhangJunanSourceLine:"來源：",zhangJunanKeyPoints:"重點整理",zhangJunanStockAnalysis:"股市／資產重點分析（已讀）",zhangJunanNotesThin:"公開文字不足，僅列標題與連結。",zhangJunanTitleOnlyNote:"公開頁正文已刪除或無法解析；以上不臆造內容。",zhangJunanOpenBlog:"開啟原文（部落格）",zhangJunanOpenPtt:"開啟原文（PTT）",zhangJunanLoadMore:"再顯示 {n} 篇（尚餘 {left}）",zhangJunanShowingAll:"已顯示全部 {n} 篇",zhangJunanNoResults:"沒有符合的文章。",zhangJunanUntitled:"未命名文章",zhangJunanBadgeAnalyzed:"已讀分析",zhangJunanBadgeTitleOnly:"僅標題",zhangJunanSourceBlog:"部落格",zhangJunanSourcePtt:"PTT",zhangJunanCommentSummary:"留言重點",zhangJunanFilterAll:"全部",zhangJunanFilterBlog:"部落格",zhangJunanFilterPtt:"PTT",zhangJunanFilterSeriesAll:"全部子分類",zhangJunanSourceFilters:"來源篩選",zhangJunanSeriesFilters:"子分類篩選",researchCatMenu:"分類選單",researchCategories:"研究分類",researchMenuLead:"先選類型／市場／狀態，再瀏覽該分類條目。",researchOpenCategory:"開啟此分類",researchCatBooks:"書籍",researchCatPapers:"論文",researchCatPodcasts:"Podcast",researchCatUs:"美股焦點",researchCatTw:"台股焦點",researchCatCandidate:"候選",researchCatWatch:"觀察中",researchBackMenu:"回分類選單",researchStatusFilters:"狀態",godzillaTitle:"哥吉拉",godzillaLead:"Threads 受訪者「哥吉拉」的美股框架整理：時間與健康、RSU 再配置、基本面、能力圈、稅務節奏、選擇權工具——白話卡片，非投資建議。",godzillaDisclaimer:"非投資建議。整理自公開訪談；數字與做法標示為受訪者自述，不構成個人化建議。數學閘門未通過，僅候選／觀察。",godzillaHeroLabel:"哥吉拉框架總覽",godzillaKicker:"候選框架 · 美股為主",godzillaTagline:"用健康的時間換自由；長股為核、選擇權為輔；稅務決定換倉節奏。",godzillaBadgeCandidate:"候選",godzillaBadgeWatch:"觀察中",godzillaUsFocus:"以美股為主",godzillaSelfReport:"受訪者自述",godzillaListenedBadge:"已聽寫",godzillaStockTitle:"股票重點分析（已聽寫）",godzillaStockLead:"依公開 YouTube 訪談音訊＋語音轉寫整理的受訪者觀點（候選／觀察；非投資建議）。",godzillaStock1:"時間與健康優先於再堆金錢／RSU；金錢買不回時間，退休目標會隨 RSU 累積而上修。",godzillaStock2:"美股科技薪資結構高度依賴 RSU；股價上漲會放大總報酬，也放大單一公司集中風險。",godzillaStock3:"進場時點：特斯拉较早布局自覺「可更早出場會賺更多」；Meta 約在相對低檔區間進入（受訪者自述）。",godzillaStock4:"下一波關注偏 B2C AI 應用落地；當下顯見案例如 Tesla FSD、Palantir，其餘仍在觀察。硬體／AI 資本開支仍在成長，但多數應用仍偏 B2B。",godzillaStock5:"即便看好 NVIDIA，也不主張把倉位壓在單一公司；美國 W2／稅務計算下，高薪＋集中持股需一起規劃。",godzillaStock6:"台股無資本利得稅 vs 美國稅負：流動性／進出方便是優點，稅制誘因不同，不能直接照搬美股玩法。",godzillaStockNote:"轉寫模型：faster-whisper small int8。來源影片公開可查；數字與標的均為訪談中受訪者觀點，候選／觀察。",godzillaSourceLabel:"來源",godzillaSourceCite:"Terry × 哥吉拉",godzillaYoutube:"觀看 YouTube 訪談",godzillaThesesTitle:"核心論點",godzillaThesesLead:"十條可掃讀重點；細節皆為受訪者自述。",godzillaThesis1Title:"時間與健康重於再堆 RSU",godzillaThesis1Body:"退休目標常會膨脹（例如自述從約 3,000 萬美元調到 6,000 萬，再加上住房與子女）；停下來往往是身體撐不住。用健康的 40 多歲換旅行與自由，和 50–60 歲很不一樣。",godzillaThesis2Title:"美股 RSU 改變誘因",godzillaThesis2Body:"四年歸屬、與公司利益綁在一起；對比台股現金獎金較少用來買自家股票。",godzillaThesis3Title:"歸屬當日賣出、轉到信念標的",godzillaThesis3Body:"既得 RSU 當日賣出，再配置到有信念的名字（其例：NVDA），避免薪水＋未歸屬全押同一籃。",godzillaThesis4Title:"只看基本面",godzillaThesis4Body:"看營收／EPS 趨勢；忽略華爾街目標價；新聞噪音多半有害。",godzillaThesis5Title:"能力圈：硬體／科技",godzillaThesis5Body:"能力圈在硬體與科技——NVDA 權重最高；亦提 PLTR、AVGO、TSM；很少碰科技外。指數部位現在較小，終局想像多數在指數。",godzillaThesis6Title:"稅務決定換倉節奏",godzillaThesis6Body:"高 W2 收入時資本利得稅重；離職後可多年把個股輪換成指數、把稅負控在可接受範圍；賣出 Covered Call 可緩衝下跌。",godzillaThesis7Title:"選擇權是工具",godzillaThesis7Body:"多半當卖方（Covered Call／Cash-secured Put）；少數做多買權／LEAP，僅在恐慌或價格與基本面背離時；接受權利金可能歸零；從不裸賣。",godzillaThesis8Title:"Covered Call：被指派就延後",godzillaThesis8Body:"有被指派風險就往後換月（roll out）；不要為了小權利金去履約或賣掉核心持股；不舒服就少賣合約。",godzillaThesis9Title:"進場等趨勢",godzillaThesis9Body:"等 1–2 次乾淨財報確認趨勢，即使成本墊高也接受；有閒錢就持續買好公司；不追熱門明牌。",godzillaThesis10Title:"美／台觀察分欄",godzillaThesis10Body:"美股資本利得稅→傾向抱更久；台股無資本利得＋有證交稅→周轉較高、投機文化較重（僅觀察，非操作指令）。",godzillaChecklistTitle:"作法清單",godzillaChecklistLead:"可執行的自我檢查，不是下單清單。",godzillaCheck1:"物慾低；別讓「夠了」的數字一直往上漲。",godzillaCheck2:"長股為核心；選擇權是衛星／避險／偶爾槓桿。",godzillaCheck3:"部位：不借錢；接受不了歸零，就別碰選擇權。",godzillaCheck4:"選擇權優先流動性高的大型股。",godzillaCheck5:"終局配置草圖：約 80% 寬基指數，小袖口參與產業（＋偶爾小額買權）。",godzillaCheck6:"PLTR 例子：B2B 靠前線工程師變現；若商業成長失望就減碼。",godzillaOptionsTitle:"選擇權用法",godzillaOptionsLead:"卖方為主；买方極少、僅在極端偏離時。",godzillaOpt1:"主力：Covered Call、Cash-secured Put。",godzillaOpt2:"小部位長買權／LEAP：恐慌或價格脫離基本面時。",godzillaOpt3:"權利金可全部虧完；從不裸倉。",godzillaOpt4:"被指派風險：往後換月；核心持股不為小權利金賣出。",godzillaRsuTitle:"RSU、稅務與輪換",godzillaRsuLead:"誘因、分散與離職後的稅務節奏。",godzillaRsu1:"歸屬當日賣出 RSU，再配置到信念標的（例：NVDA）。",godzillaRsu2:"在職高稅負時少動大額已實現利得；離職後多年輪換個股→指數。",godzillaRsu3:"Covered Call 作為下跌緩衝，不是賭方向。",godzillaTwTitle:"台股觀察",godzillaTwLead:"與美股框架分開；僅文化／稅制觀察。",godzillaTwBody:"美股有資本利得稅，傾向長期持有；台股無資本利得稅、有證交稅，周轉與短線文化較明顯。此頁主軸仍是美股框架，台股僅作對照，不寫進正式篩選。",godzillaGateNote:"尚未寫進正式篩選",godzillaGateDetail:"狀態：候選／strategyCandidate=watch。數學閘門關閉——未接入即時篩選器或模擬交易；僅供閱讀與對照。",jensenTitle:"黃仁勳／Jensen Huang",jensenHandle:"Stanford Entrepreneurial Thought Leaders · NVIDIA",jensenLead:"Stanford STVP／Entrepreneurial Thought Leaders 公開演講整理：視角、需求與摩爾定律、文化、現金現實、再發明——候選／觀察，非投資建議。",jensenDisclaimer:"非投資建議。整理自 Stanford Online 公開演講（約 2009；YouTube 2011 上傳）；論點來自講者自述主題，不構成個人化建議。數學閘門未通過，僅候選／觀察。",jensenHeroLabel:"黃仁勳演講重點",jensenKicker:"候選演講 · 美股科技／半導體創業",jensenTagline:"視角勝過空泛「願景」；用文化與再發明撐住長週期公司建設。",jensenUsFocus:"以美股／科技為主",jensenTalkBadge:"公開演講",jensenListenedBadge:"已聽寫",jensenStockTitle:"股票／事業重點（已聽寫）",jensenStockLead:"依公開 Stanford ETL 訪談影片音訊＋語音轉寫整理（約2009；歷史觀點，非當下財報）。候選／觀察；非投資建議。",jensenStock1:"創業敘事（1993）：押注 PC＋3D／遊戲會成大市場；VC／長輩當時不信「為了打遊戲開公司」。",jensenStock2:"競爭：消費級3D一度湧入數十～上百家；NVIDIA自述最終成僅存的電腦繪圖公司——關鍵是看懂事業本質（半導體／Moore's Law 如競爭律）與持續重塑，而非只靠執行。",jensenStock3:"可程式著色器轉型：主動吞噬自己成功的固定功能產品；第一代幾乎拖垮公司，但自認不做會死於 Moore's Law 節奏。",jensenStock4:"資源配置：競爭決定價格，CEO決定要不要接案；看關鍵資源相對市場需求與機會成本，不只會計成本。",jensenStock5:"文化：創新需容忍計算過的失敗；新創定義＝幾乎一直快倒閉。通用化 GPU（瑞士刀）有偏離利基風險，卻是延長產業壽命的路徑。",jensenStock6:"時間錨點：本場為歷史談（預現代AI訓練熱潮），勿直接外推今日資料中心財報。NVIDIA為講者公司；候選／觀察。",jensenStockNote:"轉寫：faster-whisper small int8（en）。來源 YouTube Xn1EsFe7snQ／Stanford ETL。歷史訪談觀點。",jensenMeta:"Stanford Online · STVP ETL · 約 1:03:38 · 上傳 2011-06-23",jensenSourceCite:"Jen-Hsun Huang · Stanford Online",jensenYoutube:"觀看 YouTube 演講",jensenOpenYoutube:"在 YouTube 開啟完整影片",jensenEmbedTitle:"Jen-Hsun Huang：Stanford student and Entrepreneur（Stanford Online）",jensenEcorner:"Stanford eCorner／STVP 相關剪輯",jensenHighlightsTitle:"演講重點（白話）",jensenHighlightsLead:"五條可掃讀主題；僅整理公開演講中反覆出現的論點，非逐字稿。",jensenH1Title:"視角，而非空泛「願景」",jensenH1Body:"人人都有視角。NVIDIA 早期押注：個人電腦加上便宜的 3D 會打開遊戲市場（後來也談到 Keyhole→Google Earth），當時對許多 VC 而言市場幾乎是零。",jensenH2Title:"無窮需求與摩爾定律",jensenH2Body:"新類別尚未被定價時，有時要暫時忽略顧客回饋；先 rinse-and-repeat，再在「夠好」扼殺媒介前重新發明（固定功能→可程式著色器／GeForce FX 近死經驗、CG 語言）。",jensenH3Title:"文化：敢冒算過的風險",jensenH3Body:"創新需要計算過的風險、容忍快速失敗、智識誠實、願意改道；動機是熱情與目的，而非「把公司賣掉」。",jensenH4Title:"現金與新創現實",jensenH4Body:"永遠在募資、省錢或賺錢；新創幾乎總是瀕臨倒閉。VC 更押人與夠大的市場，而非完美商業計畫。",jensenH5Title:"再發明：成功也要拆掉重建",jensenH5Body:"每一次成功終須拆解再建；黃仁勳談的是長視野公司建設，不是連續翻轉出場。",jensenTwTitle:"美／台分欄（僅脈絡）",jensenTwLead:"本條目市場主軸為美股科技／半導體公司建設；台灣僅作供應鏈脈絡，不發明台股標的。",jensenTwBody:"NVDA 作為美股半導體／運算平台公司，供應鏈與台灣晶圓製造、封測生態高度相關——此處僅作產業脈絡註記，不列台股清單，也不寫進正式篩選。",jensenGateNote:"尚未寫進正式篩選",jensenGateDetail:"狀態：候選／strategyCandidate=watch。數學閘門關閉——未接入即時篩選器或模擬交易；僅供閱讀與對照。",jensenWatchCta:"在 YouTube 觀看",jensenEmbedBlockedNote:"此演講由擁有者設定為僅能在 YouTube 觀看（無法於本站內嵌播放）。",optionsTitle:"美股選擇權",optionsLead:"以 McMillan《選擇權策略完全手冊》策略族為主：先看波動與風險形狀，再用公開 Yahoo 鏈結學習——非投資建議。",optionsDisclaimer:"非投資建議；選擇權風險高。僅供教育與公開數據篩選，不構成個人化下單建議。",optionsBookBadge:"這本書",optionsBookCite:"主要參考書",optionsBookLead:"Lawrence G. McMillan《選擇權策略完全手冊》增訂第五版：依看法與波動高低對應策略族（原創摘要，非原文）。",optionsBookFallbackTitle:"選擇權策略完全手冊（McMillan）",optionsGotoResearch:"到研究書庫看完整條目",optionsUsOnly:"僅美股",optionsQualityTitle:"標的輕量財報檢核",optionsQualityLead:"次要濾網：本益、淨值、負債、ROE、營收／獲利趨勢。趨勢＝年增率（最新一季對去年同一季；至少要 5 季公開資料；±8% 內算持平）。缺年增率就明示，不改用較近的季比；不作薦股。",optionsViewTitle:"選擇權觀點（McMillan）",optionsViewLead:"公開期權鏈：ATM 隱含波動、歷史波動、量能偏向；策略族為教育說明。",optionsMcmillanFirst:"先對齊波動高低與風險形狀，再想策略族——不是先猜漲跌再硬套。",optionsPe:"本益比",optionsPb:"股價淨值",optionsDebt:"負債／權益",optionsRoe:"ROE",optionsRevTrend:"營收趨勢",optionsEarnTrend:"獲利趨勢",optionsGate:"品質閘",optionsGatePass:"通過",optionsGateWatch:"觀察",optionsGateFail:"偏弱",optionsGateIncomplete:"待補齊",optionsDataMissing:"來源未提供",optionsTrendBasis:"{q} 季 對 {prev} 季 · {src}",optionsTrendBasisNoSrc:"{q} 季 對 {prev} 季",optionsEarnTitleBefore:"財報在到期日前",optionsEarnTitleAfter:"財報在到期日後",optionsEarnBefore:"{ticker} 預計 {date}（美東{est}）公布財報，比這組合約的到期日 {expiry} 早，所以合約會跨過財報。隱含波動裡已經含有「財報後大漲或大跌」的預期，財報一公布常會一口氣降下來（俗稱 IV crush），上面的「隱含偏低／偏高」在財報前後比較不準。",optionsEarnAfter:"{ticker} 下次財報約 {date}（美東{est}），在這組合約的到期日 {expiry} 之後，這組合約不會跨過財報。",optionsEarnEst:"，預估日",optionsEarnChip:"財報",optionsEarnChipSr:"（到期前有財報）",optionsEarnSrc:"財報日：Yahoo 財報行事曆",optionsSrcSec:"SEC 申報",optionsSrcYahoo:"Yahoo 財報",optionsSrcYahooOpRev:"Yahoo 營業收入",optionsForwardPe:"預估本益",optionsTrendUp:"成長 {pct}%",optionsTrendDown:"下滑 {pct}%",optionsTrendFlat:"持平 {pct}%",optionsAtmIv:"ATM 隱含波動",optionsHv:"歷史波動（約 1 月）",optionsIvHv:"IV／HV",optionsVolRegime:"波動狀態",optionsRegimeIvRich:"隱含偏高",optionsRegimeIvCheap:"隱含偏低",optionsRegimeIvFair:"大致均衡",optionsRegimeIvOnly:"僅有 IV",optionsCallPutVol:"買權／賣權成交量",optionsAtmStrike:"近價履約價",optionsExpiry:"到期日",optionsSkewPutHeavy:"賣權量較重",optionsSkewCallHeavy:"買權量較重",optionsSkewBalanced:"量能大致均衡",optionsEduSetups:"策略族（教育）",optionsEduSetupsLead:"依看法＋波動狀態挑選家族；綠框「較契合」表示常和目前 IV／HV 狀態一起討論（仍非建議）。",optionsSetupCoveredCall:"備兌買權（Covered Call）",optionsSetupCoveredCallBody:"已持有股票時賣出買權，換取權利金；上漲空間被履約價「蓋住」。",optionsSetupCoveredCallWarn:"最大利潤有天花板；大跌時股票虧損仍在。",optionsSetupProtectivePut:"保護性賣權（Protective Put）",optionsSetupProtectivePutBody:"持股同時買進賣權，像買保險：下跌有地板，但要付保費。",optionsSetupProtectivePutWarn:"保險成本會吃掉報酬；若波動已很貴，保費更痛。",optionsSetupVertical:"垂直價差（Vertical）",optionsSetupVerticalBody:"同到期、不同履約價的買權或賣權組合，把最大損益框在可計算區間。",optionsSetupVerticalWarn:"方向看錯仍會虧；好處是虧損有上限。",optionsSetupCalendar:"日曆／對角價差（Calendar / Diagonal）",optionsSetupCalendarBody:"不同到期的選擇權組合，常用來表達「時間流逝」或波動變化看法。",optionsSetupCalendarWarn:"對波動與時間敏感；形狀會隨市價移動改變。",optionsSetupStraddle:"跨式／勒式（Straddle / Strangle）",optionsSetupStraddleBody:"同時買（或賣）買權與賣權，押「大波動」或「波動不夠」。",optionsSetupStraddleWarn:"買方需要夠大的移動；賣方面臨兩側風險。",optionsSetupButterfly:"蝶式（Butterfly）",optionsSetupButterflyBody:"多履約價組合，押價格收斂在中間附近；利潤區通常很窄。",optionsSetupButterflyWarn:"甜蜜點很窄；錯過中間就可能接近最大虧損。",optionsSetupVolAligned:"與目前波動狀態較常一起討論",optionsSetupVolNotAligned:"與目前波動狀態較不契合（仍可學習）",optionsRiskShape:"風險形狀（白話）",optionsSetupsSummary:"{ticker} 目前波動：{regime} · {total} 個家族中 {n} 個較契合",optionsSetupFitYes:"較契合",optionsSetupFitNo:"較不契合",optionsBookMore:"本頁依據 · 點開看重點",optionsNoSetups:"暫無策略族說明",optionsPickTicker:"請選擇上方美股代碼",optionsChainBlocked:"期權鏈暫時無法取得",optionsPartialBlocker:"部分欄位不完整",optionsRefreshHow:"資料會隨站點更新；若畫面異常請稍後再試。",optionsLoadError:"無法載入選擇權快照（{msg}）",optionsEmpty:"尚無美股樣本——請先跑 fetch-us-options",optionsGlossaryTitle:"小詞典（不用公式）",optionsTermDelta:"Delta（方向敏感度）",optionsDefDelta:"價格漲跌時，選擇權大概會跟多少。數字愈靠近 1 或 −1，跟現貨愈緊。",optionsTermIv:"隱含波動 IV",optionsDefIv:"市場「現在願意付多少保費」換算成的波動預期。愈高通常選擇權愈貴。",optionsTermHv:"歷史波動 HV",optionsDefHv:"過去一段時間股價實際晃動有多大，用來和 IV 對照。",optionsTermAtm:"ATM（近價）",optionsDefAtm:"履約價最靠近現價的合約，常拿來當波動溫度計。",optionsTermSkew:"量能偏向",optionsDefSkew:"買權與賣權成交量誰比較多，粗看市場偏保險還是偏追漲。",optionsTermProb:"機率（教育）",optionsDefProb:"只談「比較可能／比較少見」的直覺，不保證結果，也不給個人化勝率。",researchLead:"書單與論文：標題 → 摘要 → 重點作法 → 是否納入策略候選",researchMathGateBanner:"正式納入策略需數學閘門通過（目前未過）— 僅候選",researchMathGate:"數學閘門",researchMathGateDefault:"尚未通過數學閘門",researchFormulas:"可程式化公式",researchTakeaways:"重點作法",researchNoTakeaways:"尚無重點作法",researchSources:"來源",researchFilters:"篩選",researchFilterAll:"全部",researchType:"類型",researchTypeBook:"書籍",researchTypePaper:"論文",researchTypePodcast:"Podcast",researchMarketBoth:"美＋台",researchStrategy:"策略候選",researchCandYes:"候選納入",researchCandNo:"不納入",researchCandWatch:"觀察中",researchStatusCandidate:"候選",researchStatusDeferred:"暫緩",researchStatusAdopted:"已納入",researchStatusRejected:"排除",researchCounts:"書籍 {books} · 論文 {papers} · Podcast {podcasts} · 顯示 {total}",researchEmpty:"此篩選條件下暫無項目",researchShowMore:"顯示更多（再 {n} 項）",researchShownOf:"已顯示 {shown} / {total} 項",researchNoFormulas:"尚無公式條目",researchLoadError:"無法載入研究庫（{msg}）",researchShelfFilters:"書架分類",researchShelfCoreInvesting:"核心投資經典",researchShelfValueInvesting:"價值型投資",researchShelfBusiness:"商業管理與商界視角",researchShelfLifePartner:"人生智慧與合夥人思想",researchShelfOptions:"選擇權／衍生品",researchShelfRecentReads:"近期閱讀與推薦書",researchShelfFiConcepts:"必看財商觀念書",researchShelfMoneyValues:"理財與金錢價值觀",researchShelfInvestingBasics:"投資理財入門",researchShelfAssetAllocation:"資產配置",researchShelfFinancials:"財報分析",researchShelfMarketAnalysis:"投資分析與戰勝市場",researchShelfEconAnalysis:"經濟分析",researchShelfPsych:"投資心理／隨機性／人性",researchShelfBiographies:"名人傳記",researchShelfAdjacent:"其他／隣接",todayPicks:"今日選股",market:"市場",hot:"熱門",marketQuotes:"市場報價",macroTitle:"美股大事",macroTzEt:"時間・美東 ET",macroAsOf:"更新",macroStale:"資料偏舊（仍顯示上次成功抓取）",macroToday:"今日",macroNext:"即將",macroPast:"已公布",macroHighImpact:"高影響",macroEmpty:"近期無高影響美股大事（或資料尚未更新）",macroLoadError:"無法載入美股大事（{msg}）",liveQuotesLive:"即時",liveQuotesStale:"報價暫緩（仍顯示上次成功）",liveQuotesStaleShort:"暫緩",liveQuotesClosed:"休市",liveQuotesClosedTitle:"台股與美股目前都不在交易時段，顯示最近收盤",liveQuotesPending:"即時報價連線中…",liveQuotesClock:"報價",macroEvent_fomcDecision:"FOMC 利率決議",macroEvent_fomcMinutes:"FOMC 會議紀要",macroEvent_cpi:"CPI 通膨",macroEvent_ppi:"PPI 生產者物價",macroEvent_pce:"PCE／核心 PCE",macroEvent_nfp:"非農就業 NFP",macroEvent_joblessClaims:"初請失業金",macroEvent_gdp:"GDP",macroEvent_retailSales:"零售銷售",macroEvent_ismMfg:"ISM 製造業",macroEvent_ismServices:"ISM 服務業",macroEvent_jolts:"JOLTS 職缺",twMacroTitle:"台股大事",twMacroTz:"時間・台北時間",twMacroEmpty:"近期無高影響台股大事（或資料尚未更新）",twMacroLoadError:"無法載入台股大事（{msg}）",twMacroEvent_cbcDecision:"央行理監事會",twMacroEvent_dgbasCpi:"CPI 消費者物價",twMacroEvent_dgbasPpi:"PPI／物價指數",twMacroEvent_dgbasUnemployment:"失業率",twMacroEvent_dgbasGdpFlash:"GDP 概估",twMacroEvent_dgbasGdp:"GDP／經濟成長",twMacroEvent_dgbasForecast:"經濟預測",twMacroEvent_moeaExportOrders:"外銷訂單",twMacroEvent_moeaIndustrialProd:"工業生產",twMacroEvent_twseHoliday:"台股休市",usStock:"美股",twStock:"台股",usList:"美股清單",twList:"台股清單",usTop:"美股 Top",twTop:"台股 Top",emptyTop:"{market} 暫無 Top 候選",topMixedNote:"Top 5 是美股、台股一起排名次（不是各選 5 檔），所以這裡的名次會跳號；第 {ranks} 名在{other}：",topMixedBtn:"看{other} →",topElsewhereLead:"今天{market}沒有進 Top 5：{n} 檔全在{other}。",topElsewhereWhy:"Top 5 是美股、台股放在一起排名，不是各選 5 檔；下面的{market}清單仍是今天過篩的股票。",topElsewhereListLabel:"今日 Top 5（{other}）",topElsewhereBtn:"看{other} Top 5",ticker:"代碼",name:"名稱",price:"價格",dayPct:"日漲跌",rs:"比大盤",priorClose:"前收",priorCloseFull:"前收漲幅",pct5d:"5 日",pct1m:"約 1 月",volRatio:"量比",ma:"均線",screening:"篩選",reason:"理由",whyPicked:"入選理由",whyExpandAll:"展開全部入選理由",whyCollapseAll:"收合全部入選理由",marqueePause:"暫停",marqueePlay:"播放",marqueePauseHint:"停止跑馬燈捲動，改成可左右滑動查看",marqueePlayHint:"恢復跑馬燈自動捲動",details:"詳情",business:"本業",risk:"風險",observe:"觀察",dataIncomplete:"資料不全",intraday:"盤中",taipeiClose:"台北收",taiex:"台灣加權 TAIEX",otc:"櫃買",spx:"S&P 500",nasdaq:"Nasdaq",sox:"SOX",usdtwd:"USD/TWD",loadError:"無法載入資料（{msg}）。請確認以靜態伺服器開啟，且 data/latest.json 存在。",langLabel:"語言",paper:"模擬",paperMissing:"尚無模擬帳本檔案。請於專案執行 npm run paper。",paperDisclaimer:"累積模擬帳戶（自 {date} 起） · 不會每日歸零 · 買進即成交 · 非真實下單",paperRules:"規則（各市場獨立帳）",paperRuleTw:"台股本金 NT$3,000,000 · 整張成交 · 休市日（含颱風停市）不買不賣，休市後要等第一個交易日收盤的新價格才重新判斷",paperRuleUs:"美股本金 US$100,000 · 可買 1 股起",paperRuleBuy:"買：當天名單裡的股票，每檔最多放帳本總值的 8%，再看現金夠不夠；台股只買整張，買不起一張就跳過 · 下單即成交",paperRuleSell:"賣：停損−3% · 停利+12%半倉 · 破SMA20且日跌>2% · 離名單虧損 · 漲停隔日−5%",paperTabTw:"台股帳 · NT$",paperTabUs:"美股帳 · US$",paperBookTw:"台股帳本（NT$）",paperBookUs:"美股帳本（US$）",principal:"本金",cash:"現金",equity:"權益（部位＋現金）",totalPnl:"總損益",totalPnlPct:"總損益 ％",weekPerf:"週績效",monthPerf:"月績效",quarterPerf:"季績效",yearPerf:"年績效",sinceInception:"成立以來",paperWinDays:"近 {n} 日",paperWinSince:"{date} 起",paperWinJoin:"、",paperWinNotYet:"尚未滿期，暫以成立以來計",noTradesToday:"本日尚無此類成交（模擬）",noPositions:"目前沒有持股",buy:"買",sell:"賣",shares:"股",qtyShares:"股數",positions:"目前部位",position:"部位",avgCost:"成本",mark:"現價",mktValue:"市值",dayPnl:"日損益",costBasis:"成本合計",weightPct:"權重 ％",posScrollHint:"左右滑動看全部欄位",markHeld:"{date} 收盤補價",markStale:"市價未更新",markNoteAllScan:"市價都來自今天的選股掃描（同一個收盤時段）。",markNoteScan:"{n} 檔用今天掃描的收盤價",markNoteHeld:"{n} 檔不在今天名單，另外補抓同一天的公開收盤價",markNoteStale:"{n} 檔今天抓不到收盤價：市價沿用上次，今天不對它買賣",markDelisted:"已下市・併入 {into}",markNoteDelisted:"{n} 檔已被併購下市（說明在下面）",delistedTitle:"{ticker} 已被併購、下市了",delistedBody:"{ticker} 被 {acquirer} 併購，{last} 是最後交易日，之後交易所停止交易。原本每 1 股換成 {cash} 現金＋{shares} 股 {into}。",delistedLedger:"生效後第一次掃描，模擬帳本會照官方條件把這檔換成現金＋{into}（見下方「公司行動」）；在那之前用 {last} 最後收盤價 {mark} 計價。",reasonMergerConversion:"併購換股",convertFill:"{qty} 股 → {cash} 現金＋{whole} 股 {into}",convertValuePer:"每股約值 {value}",convertTitle:"併購換股",histDayConvert:"併購換股 {n} 筆",caEventsTitle:"公司行動：併購換股",caEventBody:"{ticker} 被 {acquirer} 併購，{eff} 收盤後生效。模擬帳本在 {date} 把持有的 {qty} 股照官方條件換掉：每 1 股換 {cashPer} 現金＋{ratio} 股 {into}。結果拿到現金 {cash}，加上 {into} {whole} 股；剩下的零股 {frac} 股不發股票，按 {eff} {into} 收盤價 {px} 折成現金 {cil}。",caEventPnl:"換到的東西合計 {value}（每股約 {per}），原本的買進成本是 {cost}，所以實現損益 {pnl}。這筆記成「併購換股」，不是一般賣出。",caEventFollowSold:"{into} 不在選股名單上，之後照一般賣出規則處理：{date} 觸發「{rule}」，{qty} 股全部以 {price} 賣出，實現損益 {pnl}。",caEventFollowHeld:"{into} {qty} 股仍在持股中，照一般規則每天計價，觸發賣出規則就賣。",caEventRestated:"這筆是 {restatedOn} 補記的：當時帳本還沒有併購規則，一直用 {ticker} 的最後收盤價計價。{from} 起的每日帳戶總值已照同一套規則重算；這段期間其他股票的成交沒有改，換到的現金留在帳上，從下一次掃描起才會拿來買股票。",caEventPriceSrc:"價格來源：",pickExcludedNote:"掃描已排除 {n} 檔（不算進名單、前五名和策略選股）：{list}",excludedDelisted:"{ticker}（{date} 是最後交易日，被 {acquirer} 併購，已下市）",excludedStale:"{ticker}（最後成交 {date}，之後大盤交易了 {n} 天都沒有它的報價）",excludedFrozen:"{ticker}（最近 {n} 個交易日價格完全沒動、也沒有成交量）",paperRuleCorp:"被併購的股票：生效後第一次掃描，照官方條件換成現金＋收購方的整數股，零股按生效日收盤價折現；記成「併購換股」，不是賣出。換到的股票之後照一般賣出規則處理。",delistedSource:"官方來源：",pickEarnBadge:"財報",pickEarnToday:"今天公布 · 美東 {date}",pickEarnSoon:"{days} 天後公布 · 美東 {date}",pickEarnEstimate:"（Yahoo 預估日，可能變動）",pickEarnWhy:"財報前後股價常大漲大跌，近期的強勢不一定延續。",pickDelistedBadge:"已下市",pickDelistedLast:"{date} 最後收盤",pickDelistedNote:"{date} 是最後交易日：被 {acquirer} 併購（每 1 股換 {cash} 現金＋{shares} 股 {into}），{suspended} 起停止交易。這行價格與漲跌是 {date} 的舊資料、不是今天的行情，已經買不到。",listSep:"；",unrealizedPnl:"未實現損益",unrealizedPct:"未實現 ％",recentTrades:"成交（近 40）",tradeHistory:"全部成交紀錄（依交易日）",tradeHistoryHint:"共 {n} 個交易日、{total} 筆。點日期展開，可看每筆價格、成本與賺賠金額。",histDayCount:"買 {b} 筆 · 賣 {s} 筆",histDayRealized:"當天賣出實現",histNoSells:"當天沒有賣出",histOlderDays:"更早的 {n} 個交易日",histMonthDays:"{n} 個交易日",histMonthRealized:"賣出實現合計",paperSession:"{date} · 自 {inception} 累積 · 買進即成交",reasonScreenBuy:"名單新開倉",reasonAdd:"持續買進",reasonStop:"停損",reasonTakeProfit:"停利",reasonMomentumBreak:"動能轉弱",reasonOffList:"離開名單",reasonLimitUpChase:"漲停追價急殺",reasonPlainStop:"帳面虧損達 3%（含）以上，全部賣出",reasonPlainLimitUpChase:"買進時接近漲停，當天又跌 5%（含）以上，全部賣出",reasonPlainMomentumBreak:"股價沒站上 20 日均線，且當天跌超過 2%，全部賣出",reasonPlainOffList:"當天不在選股名單，且帳面虧損，全部賣出",reasonPlainTakeProfit:"帳面賺到 12%（含）以上，先賣一半（部位很小就全賣）",reasonPlainScreenBuy:"當天入選名單，新買進；每檔最多佔帳戶 8%",reasonPlainScreenBuyRisk:"當天入選名單，新買進；股數依帳戶 1% 風險計算，每檔最多佔 8%",reasonPlainAdd:"仍在名單、未滿每檔 8% 上限，再加碼",paperRuleOpt:"美股帳可模擬買／賣選擇權（單腳）；權利金來自公開期權鏈，乘數×100；到期依內含價值結算",paperRuleTxf:"台股帳可模擬台指期 TX／MTX；點數×官方乘數（TX 200／MTX 50）×口數＝損益；保證金用期交所公開初始保證金",paperDerivUsTitle:"美股選擇權（紙上）",paperDerivUsLead:"只做單一張買權（Call）或賣權（Put）；權利金只用公開報價，絕不編造。買進扣現金、賣出加現金。",paperDerivServerBook:"全站共用的模擬部位：每台裝置看到的都一樣，不是真的下單。",paperDerivTwTitle:"台指期 TX／MTX（紙上）",paperDerivTwLead:"用台指期頁的公開報價（{session} 收盤）模擬下單。做多＝看漲、做空＝看跌；損益＝點數差 × 每點金額 × 口數（新台幣）。",paperDerivFreeCash:"可用現金（本帳）",paperDerivOptMv:"選擇權市值",paperDerivMarginHold:"保證金占用",paperDerivUnderlying:"標的",paperDerivRight:"Call／Put",paperDerivStrike:"履約價",paperDerivPremium:"權利金",paperDerivCashImpact:"現金影響",paperDerivFutCode:"商品",paperDerivMonth:"契約月",paperDerivNear:"近月",paperDerivNext:"次月",paperDerivContract:"契約",paperDerivContracts:" 口",paperDerivLong:"多",paperDerivShort:"空",paperDerivMarkSrc:"標記來源",paperDerivLastDay:"最後交易日",paperDerivMarginNote:"紙上保證金：以期交所公開「初始保證金」×口數占用現金；非真實下單。",paperDerivNoOptPos:"尚無選擇權部位",paperDerivNoFutPos:"尚無台指期部位",paperDerivNoChain:"尚無可成交的公開期權鏈（需 paperChain 權利金）",paperDerivNoPremium:"此履約價沒有可用公開權利金",paperDerivNoTxf:"尚無台指期桌資料（public/data/txf-desk.json）",paperDerivNoMonth:"桌面沒有此契約月報價",paperDerivNoFutPrice:"沒有可用的公開期貨價（last／settle）",paperDerivNoMargin:"桌面缺少官方初始保證金數字",paperDerivBadRight:"請選 Call 或 Put",paperDerivBadQty:"口數／張數須為正整數",paperDerivBadSide:"買賣方向無效",paperDerivBadCode:"僅支援 TX／MTX",paperDerivBadMult:"乘數與官方規格不一致，已阻擋",paperDerivExpiryMismatch:"到期日與公開鏈不一致",paperDerivNeedCash:"現金不足（需要約 {need}）",paperDerivNeedMargin:"保證金不足（需要約 {need}）",paperDerivMathBlock:"數學守衛攔截：非有限數字，未寫入",paperDerivFail:"下單失敗",paperDerivFillOk:"已成交 @ {px}",paperDerivUserOpen:"紙上開倉",paperDerivUserClose:"紙上平倉",paperDerivExpirySettle:"到期依內含價值結算",paperDerivFutSettle:"最後交易日後依結算／最後價平倉",paperDerivStrategy_covered_call:"備兌買權",paperDerivStrategy_protective_put:"保護性賣權",paperDerivStrategy_long_call:"買進買權",paperDerivStrategy_long_put:"買進賣權",paperDerivStrategy_short_call:"賣出買權",paperDerivStrategy_short_put:"賣出賣權",stopLoss:"停損",takeProfit:"停利",paperTrade:"模擬",realizedPnl:"實現損益",sessionRealizedPnl:"本次賣出實現損益合計",costMissing:"成本資料缺失",costMissingCount:"另有 {n} 筆缺成本",realizedOpenOnly:"尚未實現（持倉中）",paperDerivFills:"衍生性成交",paperDerivPnlNote:"還沒平倉的部位，盈虧依最新報價估算，算在「未實現」；平倉或到期結算後才算進「實現損益」。",paperDerivSettleSide:"到期結算",paperDerivSettleSrcOpt:"公司官網股價（到期日收盤）",paperDerivSettleSrcTw:"期交所最後結算價公告",paperDerivSettleSrc:"來源：",paperDerivSettleMarginBack:"保證金已退回",paperDerivSettlePrice:"期交所最後結算價（點）",paperDerivSettleClose:"到期日官方收盤",paperDerivSettleEntryPremium:"買進權利金（每股）",paperDerivSettleEntry:"進場價（點）",paperDerivSettleSellN:"賣出 {n} 口",paperDerivSettleBuyN:"買進 {n} 口",paperDerivSettleShortN:"空單 {n} 口",paperDerivSettleLongN:"多單 {n} 口",paperDerivSettleTitle:"最近一次到期結算",tradeDate:"日期",periodPerf:"績效",qty:"數量",note:"說明",strategyScreen:"策略選股",strategyLead:"台／美命中分開檢視 · 公開資料命中優先",strategyLoading:"載入策略結果中…",strategyEmpty:"尚無策略資料。請執行 npm run strategies。",strategyLoadError:"無法載入策略選股（{msg}）。請確認已執行 npm run strategies。",strategyList:"策略列表",strategyCat:"策略分類",hitCount:"檔命中",hitTitle:"命中檔數",strategyDetails:"詳情 · 策略說明",conditions:"條件",results:"篩選結果",copyJson:"複製 JSON",exportCsv:"匯出此策略 CSV",exportJson:"匯出 JSON",copied:"已複製",noHitsExport:"此策略今日無命中列可匯出",incomplete:"不足",hitsTotal:"共{n}檔",twOnlyHint:"本策略僅台股",hitMarket:"命中市場",noHits:"本日無命中",dataInsufficient:"資料不足",calibTitle:"校準說明",incompleteFilters:"未檢查濾網（不算通過）：",sessionTwse:"證交所 session",ohlcvBar:"OHLCV K棒",generated:"產生",universeTw:"台股宇宙",universeUs:"美股宇宙",cat精選:"精選",cat價量:"價量",cat籌碼:"籌碼",cat財務:"財務",cat大師:"大師",cat週期:"週期",cat技術:"技術",cat基本:"基本",cat綜合:"綜合",addWatchlist:"加入自選",watchlistAdded:"已加入自選 {ticker}",watchlistExists:"{ticker} 已在自選",copyFailed:"複製失敗（請手動選取）",csvDownloaded:"已下載 CSV",csvBlocked:"下載被擋：改以資料連結開啟",backtestSoon:"回測：尚未開放",backtestHint:"回測：資料／引擎尚未開放（不提供假回測）",regimeToday:"今日市場週期（美／台分開）",psychologyPhase:"市場情緒",cycleStance:"週期姿態",liquidityBias:"資金面",temperatureScore:"市場溫度",sizeMult:"部位乘數",regimeTags:"週期標籤",dataGaps:"資料缺口",marketRegime:"市場週期",enum_euphoric:"亢奮",enum_late_optimism:"晚期樂觀",enum_mid_cycle:"中期",enum_cautious_recovery:"謹慎復甦",enum_despondent:"絕望",enum_panic:"恐慌",enum_defensive:"防守",enum_selective:"精選",enum_balanced:"均衡",enum_constructive:"偏建設",enum_aggressive:"積極",enum_stabilize_first:"先求穩",enum_risk_off:"偏防守",enum_risk_on:"偏進攻",enum_neutral:"中性",logicTitle:"選股邏輯",logicSubtitle:"先看市場，再挑個股。門檻用日常用語說明，不把流程寫成算式。",logicLead:"這頁說明每日名單怎麼來，以及模擬帳在什麼情況下買進、賣出。美股與台股各自判斷，不會併成一種全球心情。先看該市場現在偏熱還是偏冷，再決定今天挑股票有多嚴；模擬帳只在自己的帳本裡成交，不是向券商下單，也不構成投資建議。",logicNoRegime:"今天還沒有市場心情的資料，等下次掃描寫入。",logicRegimePlain:"上面是今天的判斷，美股與台股各看各的。心情與資金面用文字呈現；原始溫度分數不在這裡展開。部位倍數代表什麼，寫在第一節。",logicStep1:"先看市場",logicStep1Lead:"每天先分開看美國與台灣，決定今天的挑法有多嚴、名單大概留幾檔。這一層本身不下單。",logicStep1Caption:"表上是基本對應。部位倍數只改名單長短，以及畫面上的積極程度，不會拿去乘模擬帳的股數。恐慌後若已站回二十日均線，挑法會改得比較積極，見下面說明。",logicStep2:"再挑個股",logicStep2Lead:"下面每一條都是能不能進名單。真正的買與賣在模擬帳，而且美股、台股各過各的關。",logicStep3:"策略頁另外對照",logicStep3Lead:"這不是每日名單的複本，而是用公開欄位再對一次。缺資料就略過。",logicStep4:"決定誰排前面",logicStep4Lead:"過關之後才排序。往前或往後，不代表已經買進或賣出。",logicStep5:"理由那一句",logicStep5Lead:"名單上的說明，來自當天已核對的欄位，不是另外寫的故事。",logicStep6:"模擬帳的買與賣",logicStep6Lead:"模擬帳用來檢查流程有沒有照規則走。它不是券商委託，也不會把美股盈虧換算進台股。",logicPhaseDefensive:"約七檔",logicPhaseSelective:"約九檔",logicPhaseBalanced:"約十二檔",logicPhaseConstructive:"約十二檔",logicPhaseAggressive:"最多十四檔",logicPhaseStabilize:"約五檔",logicLblDoes:"在做什麼",logicLblWhen:"何時進出",logicLblRefuse:"不會做什麼",logicLblExample:"舉例",logicRuleMore:"看限制與舉例",logicOpenStrategies:"開啟策略頁",logicOpenPaper:"開啟模擬頁",logicFootnote:"以上說明供對照篩選規則，不是投資建議。經典方法只採用公開數字算得出來的部分，不搬運受著作權保護的原文。",logicSepTitle:"美股與台股分開",logicSepDoes:"兩個市場各看自己的指數、自己的名單，不合成一種全球心情。",logicSepWhen:"美股只跟標普比，台股只跟加權指數比。模擬的美股帳與台股帳分開記，現金不互相移轉。",logicSepRefuse:"不會因為美股很熱，就把台股改成同一種挑法，反過來也不會。",logicSepExample:"同一天可以是美股精選、台股仍均衡。兩邊名單各寫各的，不會用一邊的結果去填另一邊。",logicMoodTitle:"市場心情決定今天有多挑",logicMoodDoes:"先把該市場分成六種心情，每一種對應一種挑法，並改每天大約留幾檔。",logicMoodWhen:"亢奮用防守，約七檔，畫面上的部位倍數約平常的一半。晚期樂觀用精選，約九檔、約八成。中期用均衡，約十二檔、維持平常。謹慎復甦用偏建設，仍約十二檔，倍數約一點一倍。絕望用積極，最多十四檔，約一點三五倍。恐慌用先求穩，約五檔、約三成。若恐慌之後指數已站回二十日均線，挑法會改偏積極；若資金面同時偏緊，則只到偏建設，不會放到最積極。",logicMoodRefuse:"部位倍數不拿來計算模擬帳要買幾股。也不會把六種心情合成一個全球分數。",logicMoodExample:"價格離高點很近、市場顯得亢奮時，不會因此多挑，反而少留幾檔，只看走勢比較完整的名字。",logicRatesTitle:"利率走快時，把積極度拉回來",logicRatesDoes:"用美國十年期公債殖利率的變化，標記資金面偏緊或偏鬆。這是註記，不是另一套選股算式。",logicRatesWhen:"二十個交易日內，殖利率上升達到零點二五個百分點，資金面標成偏防守。若當時的挑法比精選更鬆，包括均衡、偏建設與積極，而且不是恐慌當下的先求穩，就改成精選。已經是防守的，維持防守。六十個交易日內，殖利率下降達到零點二五個百分點，資金面標成偏進攻。",logicRatesRefuse:"殖利率下降不會因此把挑法改成積極。市場已經亢奮時，也不會因為資金面偏鬆就把防守拿掉。台股另看美元兌台幣：二十日內上升達到百分之二，原本偏進攻的改為中性，否則標成偏防守。這條不套到美股名單。美元兌台幣走弱只作註記，不放寬挑法。",logicRatesExample:"股價看起來平平，但美國公債殖利率半個月內明顯走高，今天仍會挑得比較嚴，不會當成普通的中期行情。台股若同時碰到美元走強，資金面註記會更偏緊，美股名單不跟著改。",logicBalTitle:"均衡時，怎麼進動能名單",logicBalDoes:"市場中性時，用今天、近五天、近一個月的強弱，加上股價有沒有站上短期均線，決定能不能標成動能。二十日均線是近二十個交易日的平均價，五十日、兩百日依此類推。",logicBalWhen:"符合下面任何一項就標上。今天比該市場指數強至少零點五個百分點，或自己上漲至少百分之一點五。或者近五天漲至少百分之三。或者近一個月漲至少百分之六，而且股價在二十日均線之上。或者同時在二十日與五十日均線之上，而且近五天沒有下跌，或今天沒有輸給指數。過了這關才有資格進動能名單。模擬帳還要等它出現在該市場名單、而且不是純觀察，才可能買。",logicBalRefuse:"四項都不符合，就不標動能。這一關不賣股票，也不會用美股的強弱去讓台股過關。",logicBalExample:"一檔美股今天只小漲，但比標普多出至少半個百分點，可以進這關。一檔台股要跟加權指數比，不是跟標普比。",logicSelTitle:"精選時更看中期均線",logicSelDoes:"要少挑的時候，先要求股價站上五十日均線，再看短線有沒有力量。",logicSelWhen:"必須在五十日均線之上，而且再符合一項：今天比指數強至少零點五個百分點，或近五天漲至少百分之三，或近一個月漲至少百分之六且在二十日均線之上。",logicSelRefuse:"還在五十日均線下方的，即使今天反彈，也不進這關。",logicSelExample:"一檔台股今天反彈，但仍低於五十日均線。精選日不會因為單日上漲就放進動能名單。美股同樣先看五十日均線，只是比較的對象換成標普。",logicDefTitle:"防守時兩條均線都要在",logicDefDoes:"市場很熱時，只留短期與中期趨勢都還在、而且不是靠很小的成交量硬墊高的名字。",logicDefWhen:"必須同時站上二十日與五十日均線，而且今天比指數強至少零點八個百分點，或近五天漲至少百分之四。成交量至少要有近二十日的平常水準。若當天沒有成交量資料，這一項不擋。",logicDefRefuse:"近一個月已經漲至少百分之十二，成交量卻不到平常的八成，直接剔除。不把這種又急又薄的漲勢留在防守名單。",logicDefExample:"一檔美股一個月漲很多，今天成交卻明顯少於平常。防守日不會因為漲得多就留下它。台股用同樣的標準，成交量跟自己近二十日比，不跟美股比。",logicAggTitle:"積極時放寬，但仍要有均線或量",logicAggDoes:"可以早一點看的時候，放寬今天和近一個月的門檻，也允許價格還弱、但成交放大的情況。",logicAggWhen:"今天比指數強至少零點三個百分點，或自己上漲至少百分之一，或近五天漲至少百分之二，或近一個月漲至少百分之四且在二十日均線之上，或站在兩百日均線之上、近一個月仍下跌、成交量至少是平常的一點四倍。除此之外，還要站上兩百日或二十日均線，或成交量至少是平常的一點三倍。",logicAggRefuse:"只是弱、沒有站上這些均線、量也不夠的，不會因為姿態積極就放行。",logicAggExample:"一檔股票一個月還在跌，但已站上長期均線，成交也明顯比平常多。積極日可以把它看成有人承接，而不是直接忽略。美股、台股都用這組條件，只是各自跟自己的指數比。",logicConTitle:"偏建設比積極多一道均線",logicConDoes:"復甦初期用和積極幾乎相同的力量條件，但一定要站上二十日或兩百日均線。",logicConWhen:"力量條件與積極相同。過了之後，還必須在二十日均線或兩百日均線之上。",logicConRefuse:"沒有站上這兩條之一、只靠成交量湊過積極那一關的，偏建設不收。",logicConExample:"成交量來到平常的一點三倍，股價卻仍在二十日與兩百日均線下方。積極日有機會，偏建設日不會收。這條在美股與台股各自判斷，不會互相借用。",logicStabTitle:"先求穩，要先站回二十日均線",logicStabDoes:"恐慌之後不急著接，先看股價有沒有回到二十日均線之上，而且當天要明顯強過指數，或成交明顯放大。",logicStabWhen:"必須在二十日均線之上，並且今天比指數強至少一個百分點，或成交量至少是平常的一點五倍。",logicStabRefuse:"還在二十日均線下方的一律不進。這種日子也不使用一個月漲夠多就補標的後門。",logicStabExample:"大跌過後，一檔台股仍在二十日均線下，即使成交很大，也不放進動能名單。美股同樣要先站回自己的二十日均線。",logicVolTitle:"成交量是另一個標籤",logicVolDoes:"用今天的成交量，除以近二十個交易日的平均量，看今天有沒有比平常熱。這是標籤，不是另一筆買進。",logicVolWhen:"防守日至少要有平常的水準。積極日至少要是平常的一點一倍。其他挑法至少一點二倍。達到就多標一個量能記號。",logicVolRefuse:"沒有成交量資料就不標。不會只因為有量能記號，就在另一個市場下單，也不會因此賣出。",logicVolExample:"均衡日一檔股票比平常多出至少兩成，會標上量能；不到兩成則不標。台股的平常是它自己近二十日的量，不是美股的量。",logicBackTitle:"一個月夠強，可以補進動能",logicBackDoes:"有些股票今天不夠強，但近一個月趨勢清楚，仍補上動能標籤。",logicBackWhen:"原本沒過動能關，但近一個月漲至少百分之八，而且同時站上二十日與五十日均線。先求穩的日子不用這條。",logicBackRefuse:"一個月強、卻沒有同時站上這兩條均線的，不補。先求穩時也不補。補上之後仍只留在該市場的名單。",logicBackExample:"今天輸給加權指數，但近一個月漲超過百分之八，而且兩條均線都在股價下方。台股的均衡日仍會補上動能。美股則是跟標普比完仍沒過關時，才用同一條補。",logicRankTitle:"名單裡誰排前面",logicRankDoes:"進了名單之後，今天比指數強的程度排最前，其次是近五天，再來是近一個月。站上均線、成交明顯放大，會再往前靠。",logicRankWhen:"站上二十日均線的加分多於五十日，五十日又多於兩百日。成交量至少是平常的一點二倍會再往前；不到平常的四成會略往後。當天漲至少百分之九點五，也會往前。美股用相對標普的差距，台股用相對加權的差距。",logicRankRefuse:"這裡不公開加權算式。缺了當天漲跌，這檔不照正常方式往前排。不會把台股的強弱拿去排美股。",logicRankExample:"兩檔都在美股名單上時，今天比標普強更多的那檔，通常排在只靠一個月漲幅的前面。台股名單裡的名次只在台股之間比。",logicHotTitle:"熱但量不夠，就往後排",logicHotDoes:"防守和精選時，已經漲一段、成交卻變少的名字，排序往後，不讓它因為漲得多就排很前。",logicHotWhen:"這兩種挑法下，若同時站上二十日與五十日均線，排序略往前；少了其中一條就往後。近一個月漲至少百分之八、成交量不到平常的八成，再明顯往後。成交量不到平常的七成、當天又漲超過百分之二，也往後。",logicHotRefuse:"不會在這種日子把縮量急漲排到最前。策略頁在防守或精選時，會把這種一個月強、量卻薄的標的排除在那一包之外。每日名單仍可能看得到，只是名次往後。",logicHotExample:"精選日一檔台股一個月漲了約一成，今天的量只有平常的一半。它就算還在台股名單裡，也會被排到後面。美股用同一標準，量是跟自己比。",logicFirmTitle:"價弱但量出來，可以往前",logicFirmDoes:"積極和偏建設時，價格一個月還在跌、但長期趨勢還在、成交放大的名字，排序往前。",logicFirmWhen:"近一個月仍下跌、成交量至少是平常的一點五倍、而且站上兩百日均線，會明顯往前。當天上漲且成交量至少是平常的一點一倍，也會往前一些。低於五十日均線、但仍在兩百日均線之上，再小幅往前。",logicFirmRefuse:"不會把一個月下跌、量又沒有放大的當成承接。這條不加在防守、精選或先求穩的日子。",logicFirmExample:"積極日一檔美股一個月還小跌，但站在長期均線上，成交比平常多出一半以上。它會排在同樣弱、量卻平平的美股前面。台股只跟其他台股比這件事。",logicPanicTitle:"沒站回短期均線，就排更後",logicPanicDoes:"先求穩時，名字先整體往後排；已經站回二十日均線的再拉回一些，還沒站回的再往後。",logicPanicWhen:"站上二十日均線的，往後排的幅度比較小。沒站上的，通常排不進前面。",logicPanicRefuse:"不會因為恐慌就改去買跌最深的，也沒有越跌越優先。",logicPanicExample:"大跌之後，已回到二十日均線上的那檔，會排在仍在均線下的前面。美股、台股各自排序，不把兩邊混成一張表。",logicCountTitle:"名單大概留幾檔",logicCountDoes:"挑法會改每天公布的檔數，避免熱的時候名單太長。",logicCountWhen:"平常約十二檔。防守約七檔，精選約九檔，先求穩約五檔，積極最多十四檔。均衡與偏建設維持約十二檔。美股一份、台股一份，檔數各自計算。",logicCountRefuse:"不會為了湊滿檔數，把沒過門檻的補進去，也不會把美股空出來的名額讓給台股。",logicCountExample:"防守日即使很多股票都漲，公開的美股名單仍只留前面約七檔。台股名單另外留自己的約七檔。",logicXqTitle:"策略頁是另一份對照",logicXqDoes:"用公開的價量、籌碼、財務，以及能用公開數字計算的經典條件，另外列命中的股票。它跟每日名單同時存在，不是同一張表的複本。",logicXqWhen:"價量看均線與短線。籌碼看公開的法人張數。財務看獲利、本益比、營益率等公開欄位。週期條件則跟著當天美股、台股各自的挑法走。",logicXqRefuse:"某個欄位沒有公開資料，就跳過那個條件，不補一個看起來合理的數字，也不搬付費資料庫的內容。不會用台股的張數去填美股。",logicXqExample:"台股若缺少法人張數，籌碼那一條就略過，不會假設外資在買。美股沒有同一套張數時，也不拿台股的籌碼結果去補。",logicWhyTitle:"理由是把當天看得到的事實接起來",logicWhyDoes:"每一檔後面的理由，用當天已核對的漲跌、均線和成交量串成一句話，不是另外寫的故事。",logicWhyWhen:"一定寫當天漲跌，以及相對指數差了幾個百分點：美股對標普，台股對加權。有近五天、近一個月就寫上。成交量至少是平常的一點二倍才寫量。均線優先寫有沒有同時站上二十日與五十日，再補兩百日。排序時若有週期註記就附上，否則附上當天的挑法。",logicWhyRefuse:"不會寫資料裡沒有的目標價。量沒有明顯放大，就不寫成爆量。也不會把台股的理由寫成相對標普。",logicWhyExample:"同一天，台股的理由會寫相對加權，美股的理由會寫相對標普。兩邊不會共用一句比較。",logicBuyTitle:"模擬帳怎麼買",logicBuyDoes:"資料日更新後，先處理該賣的，再依當天名單在美股帳、台股帳各自買。成交價用當天資料裡的價格，視為立刻成交。帳從台幣三百萬與美元十萬起算，現金和持股會留下，不會每天歸零。",logicBuyWhen:"只買該市場名單裡的股票，純觀察的不買。先買當天前五名裡屬於這個市場的，再買其餘。每一筆新倉願意承擔的虧損大約是帳上權益的百分之一；假設價格往不利方向走百分之一點五，反推能買幾股。成交量達到平常的三倍時，不利方向改用百分之二點五，同樣的風險金額會買得少一些。單一個股的市值不超過權益的百分之八。已經持有、今天仍在名單、還沒到百分之八，同一天最多再加一次；當天賣過的不加回。",logicBuyRefuse:"現金不夠買一股就不買。台股買不起一整張，也就是一千股，就跳過，不改買零股。美股可以從一股開始。兩本帳不做匯率換算。畫面上的部位倍數不拿來乘股數。",logicBuyExample:"台股帳看到名單上的股票，但依上面的算法買不起一千股，就整檔跳過。美股帳同一天可以只買一股，不會套用台股的張數規則。",logicSellTitle:"模擬帳怎麼賣",logicSellDoes:"每天先檢查該帳手上的股票。先碰到的規則先賣，停損排在停利前面。賣出也用當天資料裡的價格。",logicSellWhen:"相對成本虧了百分之三或更多，全部賣掉。當初買進時當天漲至少百分之九點五，或風險說明寫了漲停，而且不是買進當天、今天又跌了百分之五或更多，全部賣掉。資料寫明股價在二十日均線之下，而且當天下跌超過百分之二，全部賣掉。今天不在該市場名單上，而且帳上還在賠，全部賣掉。獲利達到百分之十二或更多，賣掉一半。美股只剩一股，或台股一半不足一千股，就全部賣掉。台股賣出股數會取整到一千股。",logicSellRefuse:"獲利不到百分之十二，不會因為已經賺錢就賣。還在名單上、又沒碰到上面幾條，就不賣。兩條資料若沒有寫明均線或當天漲跌，動能轉弱這一條不觸發，不會用猜的。美股的賣出不拿去結算台股帳。",logicSellExample:"成本一百元、漲到一百一十二元，模擬帳賣掉一半，另一半留著。若先跌到九十七元，則是全部停損，不會先做停利。這套賣法在美股帳用美元成本，在台股帳用台幣成本，不混著算。",sma20:"SMA20",sma50:"SMA50",screenA:"A",screenB:"B",screenC:"C",chipMa20Above:"20日線上",chipMa20Below:"20日線下",chipMa50Above:"50日線上",chipMa50Below:"50日線下",chipMa20AboveTip:"股價在近 20 個交易日的平均價之上",chipMa20BelowTip:"股價在近 20 個交易日的平均價之下",chipMa50AboveTip:"股價在近 50 個交易日的平均價之上",chipMa50BelowTip:"股價在近 50 個交易日的平均價之下",chipScreenA:"強勢",chipScreenATip:"通過強勢條件：今天比大盤強、近期上漲或站上均線（門檻會依市場週期調整）",chipScreenB:"放量",chipScreenBTip:"今天成交量比近 20 日平均多（約 1.0～1.2 倍以上，依市場週期調整）",chipObserveTip:"強勢、放量都沒過，只列入觀察，模擬帳不會買",chipLegend:"標籤怎麼看：「強勢」＝比大盤強或近期上漲；「放量」＝成交量比平常多；「觀察」＝兩項都沒過，模擬帳不買；「20日線上／下」＝股價在近 20 日平均價之上或之下（50 日同理）。",condPass:"條件",condFail:"未過",condSkip:"略過",pe:"本益比",opMargin:"營益率",grossMargin:"毛利率",foreignInv:"外資",trustInv:"投信",dealerInv:"自營商",maBull:"均線多頭",rsi:"RSI",amplitude:"振幅",zhang:"張",limitUp:"漲停",momentum:"動能",metricPrice:"價格",metricDayPct:"日漲跌",metricVolRatioYday:"量比(昨)",metricVolToday:"今量(張)",metricDebt:"負債比%",metricDirector:"董監持股%",metricOpQ:"近季營益率%",metricSource:"來源",foreign1d:"外資1日(張)",trust1d:"投信1日(張)",dealer1d:"自營商1日(張)",foreign5d:"外資5日(張)",trust5d:"投信5日(張)",dealer5d:"自營5日(張)"},Pe={"zh-Hant":yn},xs={en:()=>V(()=>import("./en-BgzSp8gN.js"),[]),"zh-Hans":()=>V(()=>import("./zh-Hans-D2UYppAG.js"),[]),ja:()=>V(()=>import("./ja-DYYwPpZx.js"),[])},Oe=new Map;function bn(e){if(Pe[e])return Promise.resolve(!0);const t=xs[e];return t?(Oe.has(e)||Oe.set(e,t().then(a=>(Pe[e]={...yn,...a.default||{}},!0)).catch(a=>(Oe.delete(e),console.warn(`i18n ${e} load failed`,a),!1))),Oe.get(e)):Promise.resolve(!1)}function Cs(){return bn(z).then(e=>(!e&&z!==qe&&(z=qe),z))}function Z(e){if(e==null||e==="")return s("dataInsufficient");const t=String(e),a=`enum_${t}`,n=t.includes("_")?t.replace(/_/g," "):t;return s(a,n.replace(/\b\w/g,i=>i.toUpperCase()))}function Ls(e){const t=String(e||"").toLowerCase();return["defensive","selective","balanced","constructive","aggressive","stabilize_first"].includes(t)?t.replace(/_/g,"-"):"neutral"}function s(e,t,a){let n,i=a;t&&typeof t=="object"&&!Array.isArray(t)?i=t:typeof t=="string"&&(n=t);let l=(Pe[z]||Pe[qe])[e]??Pe[qe][e]??n??e;if(i)for(const[c,u]of Object.entries(i))l=l.replace(new RegExp(`\\{${c}\\}`,"g"),String(u));return l}function Ds(){const e=mn.map(t=>`<option value="${t.id}"${t.id===z?" selected":""}>${t.label}</option>`).join("");return`
    <label class="lang-switch" title="${s("langLabel")}">
      <span class="lang-switch-label">${s("langLabel")}</span>
      <select class="lang-select" data-lang-select aria-label="${s("langLabel")}">
        ${e}
      </select>
    </label>`}function qs(e,t){var n;const a=(n=e==null?void 0:e.querySelector)==null?void 0:n.call(e,"[data-lang-select]");a&&(a.value=z,a.addEventListener("change",async()=>{const i=a.value;!await ws(i)&&a.isConnected&&a.value===i&&(a.value=z)}))}function r(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function w(e,t){return r(s(e,t))}const ae=100,Ca=Object.freeze({TX:200,MTX:50,TMF:10});function S(e){return typeof e=="number"&&Number.isFinite(e)}function $n(e){return Number.isInteger(e)&&e>0}function Es(e,t,a){if(!S(e)||!S(t)||!(e>=0)||!(t>=0))return null;const n=String(a||"").toLowerCase();return n==="call"||n==="c"?Math.max(e-t,0):n==="put"||n==="p"?Math.max(t-e,0):null}function tt({side:e,premium:t,contracts:a,multiplier:n=ae}){if(e!=="buy"&&e!=="sell")return{ok:!1,error:"side must be buy|sell"};if(!S(t)||t<0)return{ok:!1,error:"premium must be ≥ 0 finite"};if(!$n(a))return{ok:!1,error:"contracts must be positive integer"};if(!S(n)||!(n>0))return{ok:!1,error:"multiplier must be > 0"};const i=t*n*a;return S(i)?{ok:!0,cashDelta:e==="buy"?-i:i,notional:i}:{ok:!1,error:"notional non-finite"}}function Sn({qty:e,markPremium:t,multiplier:a=ae}){if(!Number.isInteger(e)||e===0||!S(t)||t<0||!S(a)||!(a>0))return null;const n=e*t*a;return S(n)?n:null}function vt({qtySigned:e,avgPremium:t,markPremium:a,multiplier:n=ae}){if(!Number.isInteger(e)||e===0||!S(t)||t<0||!S(a)||a<0||!S(n)||!(n>0))return null;const i=(a-t)*n*e;return S(i)?i:null}function As({qtySigned:e,spot:t,strike:a,right:n,multiplier:i=ae}){const o=Es(t,a,n);if(o==null)return{ok:!1,error:"bad intrinsic inputs"};if(!Number.isInteger(e)||e===0)return{ok:!1,error:"qtySigned must be non-zero int"};if(!S(i)||!(i>0))return{ok:!1,error:"bad multiplier"};const l=e*o*i;return S(l)?{ok:!0,intrinsic:o,cashDelta:l,settlePremium:o}:{ok:!1,error:"cash non-finite"}}function kn(e){const t=String(e||"").toUpperCase();return Object.prototype.hasOwnProperty.call(Ca,t)?Ca[t]:null}function Ms({pointsDelta:e,multiplier:t,contractsSigned:a}){if(!S(e)||!S(t)||!(t>0)||!Number.isInteger(a)||a===0)return null;const n=e*t*a;return S(n)?n:null}function yt({entryPrice:e,markPrice:t,code:a,contractsSigned:n}){if(!S(e)||!S(t)||!(e>0)||!(t>0))return null;const i=kn(a);return i==null?null:Ms({pointsDelta:t-e,multiplier:i,contractsSigned:n})}function bt({contracts:e,initialMarginPerContract:t}){if(!$n(e)||!S(t)||!(t>0))return null;const a=e*t;return S(a)?a:null}function Ns({freeCash:e,contracts:t,initialMarginPerContract:a}){if(!S(e)||e<0)return{ok:!1,error:"freeCash invalid"};const n=bt({contracts:t,initialMarginPerContract:a});return n==null?{ok:!1,error:"margin hold invalid"}:e+1e-9<n?{ok:!1,error:"insufficient margin cash",hold:n}:{ok:!0,hold:n}}function La({freeCash:e,premium:t,contracts:a,multiplier:n=ae}){if(!S(e)||e<0)return{ok:!1,error:"freeCash invalid"};const i=tt({side:"buy",premium:t,contracts:a,multiplier:n});return i.ok?e+1e-9<i.notional?{ok:!1,error:"insufficient cash for premium debit",need:i.notional}:{ok:!0,debit:i.notional}:i}function Tn(e,t="payload"){const a=[],n=(i,o)=>{if(typeof i=="number"&&!Number.isFinite(i))a.push(o);else if(i&&typeof i=="object")for(const[l,c]of Object.entries(i))n(c,o?`${o}.${l}`:l)};return n(e,""),a.length?{ok:!1,error:`${t} non-finite: ${a.join(",")}`}:{ok:!0}}function wn({stockQty:e,optionRight:t,optionQtySigned:a,underlying:n}){if(!n||!Number.isInteger(a)||a===0)return null;const i=String(t||"").toLowerCase();return a<0&&(i==="call"||i==="c")?Number.isInteger(e)&&e>=Math.abs(a)*ae?"covered-call":"short-call":a>0&&(i==="put"||i==="p")&&Number.isInteger(e)&&e>0?"protective-put":a>0&&(i==="call"||i==="c")?"long-call":a>0&&(i==="put"||i==="p")?"long-put":a<0&&(i==="put"||i==="p")?"short-put":null}function js({fillPrice:e,avgCost:t,sharesSold:a}){if(!S(e)||!S(t)||!S(a)||!(a>0))return null;const n=(e-t)*a;return S(n)?n:null}function Yt(e){if(!e||typeof e!="object")return{status:"missing-cost",value:null};const t=String(e.side||"").toUpperCase();if(t==="BUY"||t==="OPEN")return{status:"open",value:null};if(S(e.realizedPnl))return{status:"ok",value:e.realizedPnl};const a=e.avgCostAtSale??e.avgCost,n=js({fillPrice:e.price??e.premium,avgCost:a,sharesSold:e.qty});return n!=null?{status:"ok",value:n}:{status:"missing-cost",value:null}}function Mt(e){let t=0,a=0,n=0;for(const i of e||[]){const o=String((i==null?void 0:i.side)||"").toUpperCase();if(o!=="SELL"&&o!=="CLOSE"&&o!=="CONVERT")continue;const l=Yt(i);l.status==="ok"?(t+=l.value,n+=1):l.status==="missing-cost"&&(a+=1)}return S(t)?{ok:!0,sum:t,missing:a,counted:n}:{ok:!1,sum:null,missing:a,counted:n}}const Rs="./data/paper-portfolio.json";function G(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function at(e,t=2){return e==null||Number.isNaN(e)?"—":`${e>0?"+":""}${e.toFixed(t)}%`}function nt(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(q(),{minimumFractionDigits:t,maximumFractionDigits:t})}function st(e){return e==="USD"?"US$":e==="TWD"?"NT$":""}function ee(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"?0:2;return`${st(t)}${nt(e,a)}`}function J(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"?0:2,n=nt(Math.abs(e),a);return n===nt(0,a)?`${st(t)}${n}`:`${e>0?"+":"−"}${st(t)}${n}`}function K(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"&&e>=100?0:2;return`${st(t)}${nt(e,a)}`}function $t(e){return{"screen-buy":s("reasonScreenBuy"),add:s("reasonAdd"),stop:s("reasonStop"),"take-profit":s("reasonTakeProfit"),"momentum-break":s("reasonMomentumBreak"),"off-list":s("reasonOffList"),"limit-up-chase":s("reasonLimitUpChase"),"merger-conversion":s("reasonMergerConversion")}[e]||e||""}const Da=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}/.test(e)?`${e.slice(5,7)}/${e.slice(8,10)}`:"";function Lt(e,t,a=""){if(!t)return`<div class="paper-win-col"><div class="win-name">${r(e)}</div><div class="paper-win"><div class="w-label">—</div><div class="w-val">—</div></div></div>`;const n=t.sinceInception?w("sinceInception",s("sinceInception")):r(S(t.days)?s("paperWinDays",{n:t.days}):t.label||""),i=t.sinceInception?t.fromDate?s("paperWinSince",{date:t.fromDate}):"":t.fromDate&&t.toDate?`${Da(t.fromDate)} → ${Da(t.toDate)}`:"";return`
    <div class="paper-win-col">
      <div class="win-name">${r(e)}</div>
      <div class="paper-win">
        <div class="w-label">${n}</div>
        <div class="w-val ${G(t.pct)}">${at(t.pct)}</div>
        ${i?`<div class="w-range">${r(i)}</div>`:""}
        ${a?`<div class="w-note">${r(a)}</div>`:""}
      </div>
    </div>`}function zs(e){const t=[[s("weekPerf"),e==null?void 0:e.week],[s("monthPerf"),e==null?void 0:e.month],[s("quarterPerf"),e==null?void 0:e.quarter],[s("yearPerf"),e==null?void 0:e.year]],a=[],n=t.filter(([,i])=>i==null?void 0:i.sinceInception);for(const[i,o]of t)o!=null&&o.sinceInception||a.push(Lt(i,o));if(n.length===1)a.push(Lt(n[0][0],n[0][1]));else if(n.length>1){const i=n.map(([o])=>o).join(s("paperWinJoin"));a.push(Lt(i,n[0][1],s("paperWinNotYet")))}return`<div class="paper-windows paper-windows--n${a.length}" style="--win-n:${a.length}">${a.join("")}</div>`}function Os(e){if(S(e==null?void 0:e.avgCostAtSale))return e.avgCostAtSale;if(S(e==null?void 0:e.avgCost))return e.avgCost;if(S(e==null?void 0:e.realizedPnl)&&S(e==null?void 0:e.price)&&S(e==null?void 0:e.qty)&&e.qty>0){const t=e.price-e.realizedPnl/e.qty;return S(t)?t:null}return null}function Pn(e,t){if(String((e==null?void 0:e.side)||"").toUpperCase()==="BUY")return{html:"—",cls:"flat",value:null,avgCost:null};const n=Yt(e),i=Os(e);return n.status==="ok"&&S(n.value)?{html:J(n.value,t),cls:G(n.value),value:n.value,avgCost:i}:n.status==="open"?{html:r(s("realizedOpenOnly")),cls:"flat",value:null,avgCost:i}:{html:r(s("costMissing")),cls:"flat",value:null,avgCost:null}}function xn(e,t){return e.length?e.map(a=>{var l;const n=Pn(a,t),i=S(n.avgCost)?`<div class="rp-cost">${r(s("avgCost"))} ${K(n.avgCost,t)}</div>`:"",o=St(a)?a.conversion:null;return`
      <tr${o?' class="trade-row--convert"':""}>
        <td><span class="ticker">${r(a.ticker)}</span></td>
        <td class="name-cell">${r(a.name||"")}</td>
        <td class="num">${(l=a.qty)==null?void 0:l.toLocaleString(q())}</td>
        <td class="num"${o?` title="${r(s("convertValuePer",{value:K(a.price,t)}))}"`:""}>${K(a.price,t)}</td>
        <td class="num ${n.cls}">${n.html}${i}</td>
        <td><span class="badge reason ${r(a.reason||"")}">${r($t(a.reason))}</span></td>
        <td class="why-cell"${a.reasonText&&jt(a)!==a.reasonText?` title="${r(a.reasonText)}"`:""}>${r(jt(a))}</td>
      </tr>`}).join(""):`<tr><td colspan="7" class="empty-cell">${r(s("noTradesToday"))}</td></tr>`}function Bs(e){return e.dayPct==null||Number.isNaN(e.dayPct)||e.mark==null||e.qty==null?null:e.mark*e.qty*e.dayPct/100}function Us(e,t){const a=((t==null?void 0:t.corporateActions)||[]).find(n=>n.ticker===e);return!a||!a.lastTradingDate||!t.asOfDate||a.lastTradingDate>=t.asOfDate?null:a}function Cn(e,t){if(!t)return null;const a=Us(e,t);if(a)return{kind:"delisted",ca:a};const n=(t.missing||[]).find(o=>o.ticker===e);if(n)return{kind:"stale",why:n.why||""};const i=(t.quotes||[]).find(o=>o.ticker===e);return i?{kind:"held",session:i.session||"",source:i.source||""}:{kind:"scan"}}function Nt(e){const t=/^\d{4}-(\d{2})-(\d{2})$/.exec(e||"");return t?`${t[1]}/${t[2]}`:e||""}function _s(e){if(!e||e.kind==="scan")return"";if(e.kind==="delisted"){const t=e.ca.acquirerTicker||e.ca.acquirer||"";return`<span class="pos-mark-src pos-mark-src--delisted">${r(s("markDelisted",{into:t}))}</span>`}return e.kind==="stale"?`<span class="pos-mark-src pos-mark-src--stale" title="${r(e.why)}">${r(s("markStale"))}</span>`:`<span class="pos-mark-src" title="${r(e.source)}">${r(s("markHeld",{date:Nt(e.session)}))}</span>`}function Hs(e,t,a,n){if(!e.length)return`<tr><td colspan="11" class="empty-cell">${r(s("noPositions"))}</td></tr>`;const o=a>0?a:e.reduce((c,u)=>c+(u.mark||0)*(u.qty||0),0),l=Object.fromEntries(["qty","mark","mktValue","dayPnl","dayPct","unrealizedPnl","unrealizedPct","costBasis","avgCost","weightPct"].map(c=>[c,r(s(c))]));return e.map(c=>{var D;const u=(c.mark||0)*(c.qty||0),d=(c.avgCost||0)*(c.qty||0),h=(c.mark-c.avgCost)*c.qty,p=c.avgCost?(c.mark-c.avgCost)/c.avgCost*100:0,f=Cn(c.ticker,n),m=(f==null?void 0:f.kind)==="delisted",y=m?null:c.dayPct,g=m?null:Bs(c),k=o>0?u/o*100:null,P=c.name?r(c.name):"",C=_s(f);return`
      <tr class="pos-row" data-lq="pos" data-lq-sym="${r(c.ticker)}"
          data-ticker="${r(c.ticker)}"
          data-lq-qty="${c.qty??""}" data-lq-avg="${c.avgCost??""}" data-lq-ccy="${r(t)}"
          data-lq-mark="${c.mark??""}" data-lq-daypct="${y??""}"${m?' data-lq-frozen="1"':""}
          tabindex="0">
        <td class="pos-sym">
          <span class="ticker">${r(c.ticker)}</span>
          ${P?`<span class="pos-name">${P}</span>`:""}
          ${C}
        </td>
        <td class="num" data-label="${l.qty}">${(D=c.qty)==null?void 0:D.toLocaleString(q())}</td>
        <td class="num" data-label="${l.mark}" data-lq-field="price">${K(c.mark,t)}</td>
        <td class="num" data-label="${l.mktValue}">${ee(u,t)}</td>
        <td class="num ${G(g)}" data-label="${l.dayPnl}">${g==null?"—":J(g,t)}</td>
        <td class="num ${G(y)}" data-label="${l.dayPct}" data-lq-field="dayPct">${y==null?"—":at(y)}</td>
        <td class="num ${G(h)}" data-label="${l.unrealizedPnl}">${J(h,t)}</td>
        <td class="num ${G(p)}" data-label="${l.unrealizedPct}">${at(p)}</td>
        <td class="num" data-label="${l.costBasis}">${ee(d,t)}</td>
        <td class="num" data-label="${l.avgCost}">${K(c.avgCost,t)}</td>
        <td class="num" data-label="${l.weightPct}">${k==null?"—":`${k.toFixed(2)}%`}</td>
      </tr>`}).join("")}function Is(e,t,a){const n=t.currency,i=s(e==="TW"?"paperBookTw":"paperBookUs"),o=ee(t.startCash,n),l=(a==null?void 0:a.totalPnl)??t.equity-t.startCash,c=(a==null?void 0:a.totalPnlPct)??(t.startCash?(t.equity-t.startCash)/t.startCash*100:0),u=(a==null?void 0:a.realizedPnl)??t.realizedPnl??0,d=(a==null?void 0:a.unrealizedPnl)??(S(l)&&S(u)?l-u:null);return`
    <article class="paper-book">
      <h3 class="paper-book-title">${r(i)}</h3>
      <p class="paper-start">${w("principal",s("principal"))} ${o}</p>
      <div class="paper-kpis">
        <div class="paper-kpi paper-kpi--equity">
          <div class="k-label">${w("position",s("equity"))}</div>
          <div class="k-val" data-lq-kpi="equity">${ee(t.equity,n)}</div>
          <div class="k-sub"><span class="k-sub-label">${r(s("cash"))}</span> <span class="k-sub-val" data-lq-kpi="cash">${ee(t.cash,n)}</span></div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${r(s("totalPnl"))}</div>
          <div class="k-val ${G(l)}" data-lq-kpi="pnl">${J(l,n)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${r(s("totalPnlPct"))}</div>
          <div class="k-val ${G(c)}" data-lq-kpi="pnlPct">${at(c)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${r(s("realizedPnl"))}</div>
          <div class="k-val ${G(u)}" data-lq-kpi="realized">${J(u,n)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${r(s("unrealizedPnl"))}</div>
          <div class="k-val ${G(d)}" data-lq-kpi="unrealized">${J(d,n)}</div>
        </div>
      </div>
      ${zs(a)}
    </article>`}const Ws={"停損：未實現報酬 ≤ −3%":"reasonPlainStop","漲停追價隔日急殺：買進時近漲停，今日日漲跌 ≤ −5%":"reasonPlainLimitUpChase","動能轉弱：未站上 SMA20 且當日跌超過 2%":"reasonPlainMomentumBreak",離開當日名單且未實現虧損:"reasonPlainOffList","停利：未實現報酬 ≥ +12%（賣一半或全數）":"reasonPlainTakeProfit","名單新開倉（單檔上限 8%）":"reasonPlainScreenBuy","名單新開倉（風險 1%、上限 8%）":"reasonPlainScreenBuyRisk","持續買進：仍在名單且未滿 8% 權益上限":"reasonPlainAdd"};function St(e){return String((e==null?void 0:e.side)||"").toUpperCase()==="CONVERT"&&(e==null?void 0:e.conversion)&&typeof e.conversion=="object"}function Fs(e,t){const a=e.conversion;return s("convertFill",{qty:(e.qty??0).toLocaleString(q()),cash:ee(a.cashTotal,t),whole:(a.wholeShares??0).toLocaleString(q()),into:a.acquirerTicker||""})}function jt(e){if(St(e)){const i=e.conversion;return s("convertFill",{qty:(e.qty??0).toLocaleString(q()),cash:ee(i.cashTotal,e.currency||(/\.(TW|TWO)$/i.test(e.ticker||"")?"TWD":"USD")),whole:(i.wholeShares??0).toLocaleString(q()),into:i.acquirerTicker||""})}const t=String((e==null?void 0:e.reasonText)||"").trim();if(!t)return"";const a=Ws[t];if(a)return s(a);const n=$t(e==null?void 0:e.reason);return n&&t.startsWith(n+"：")?t.slice(n.length+1):t}function Ln(e,t){return e.length?e.map(a=>{var h;const n=St(a),i=String(a.side||"").toUpperCase()==="SELL"||n,o=s(n?"convertTitle":i?"sell":"buy"),l=Pn(a,t),c=n?s("convertValuePer",{value:K(a.price,t)}):jt(a),u=String(a.reasonText||""),d=i&&S(l.avgCost)?`<span class="pc-cost">${r(s("avgCost"))} ${K(l.avgCost,t)}</span>`:"";return`
      <div class="list-card paper-card${n?" paper-card--convert":""}">
        <div class="pc-row">
          <span class="pc-id"><span class="ticker">${r(a.ticker)}</span><span class="pc-name">${r(a.name||"")}</span></span>
          <span class="pc-fill">${n?`${r(o)} ${r(Fs(a,t))}`:`${r(o)} ${(h=a.qty)==null?void 0:h.toLocaleString(q())} ${r(s("shares"))} <span class="pc-at">@</span> ${K(a.price,t)}`}</span>
        </div>
        <div class="pc-row pc-row--sub">
          <span class="pc-why"><span class="badge reason ${r(a.reason||"")}">${r($t(a.reason))}</span>${c?` <span class="pc-detail"${u&&u!==c?` title="${r(u)}"`:""}>${r(c)}</span>`:""}</span>
          ${i?`<span class="pc-pnl"><span class="${l.cls}"><span class="pc-lbl">${r(s("realizedPnl"))} </span>${l.html}</span>${d}</span>`:""}
        </div>
      </div>`}).join(""):`<div class="list-card empty-card">${r(s("noTradesToday"))}</div>`}function Vs(e,t){const a=(e||[]).filter(o=>String(o.side||"").toUpperCase()==="SELL");if(!a.length)return"";const n=Mt(a);if(!n.ok)return"";const i=n.missing>0?` · ${r(s("costMissingCount",{n:String(n.missing)}))}`:"";return`
    <p class="paper-realized-foot">
      ${r(s("sessionRealizedPnl"))}
      <strong class="${G(n.sum)}">${J(n.sum,t)}</strong>${i}
    </p>`}function Dt(e,t,a,{showSessionRealized:n=!1}={}){return`
    <div class="paper-table-block">
      <h4>${r(e)}</h4>
      <div class="table-wrap">
        <table class="stock-table paper-table">
          <thead>
            <tr>
              <th>${w("ticker",s("ticker"))}</th>
              <th>${r(s("name"))}</th>
              <th>${r(s("qty"))}</th>
              <th>${r(s("price"))}</th>
              <th class="num">${r(s("realizedPnl"))}</th>
              <th>${r(s("reason"))}</th>
              <th>${r(s("note"))}</th>
            </tr>
          </thead>
          <tbody>${xn(t,a)}</tbody>
        </table>
      </div>
      <div class="mobile-list">${Ln(t,a)}</div>
      ${n?Vs(t,a):""}
    </div>`}const qa=10;function Gs(e,t,a){if(!e.length)return"";const n=new Map;for(const h of e){const p=h.date||"—";n.has(p)||n.set(p,[]),n.get(p).push(h)}const i=[...n.entries()],o=([h,p],f)=>{const m=p.filter(D=>String(D.side||"").toUpperCase()==="BUY").length,y=p.filter(D=>String(D.side||"").toUpperCase()==="CONVERT").length,g=p.length-m-y,k=p.filter(D=>["SELL","CONVERT"].includes(String(D.side||"").toUpperCase())),P=k.length?Mt(k):null,C=P&&P.ok?`<span class="th-pnl ${G(P.sum)}">${r(s("histDayRealized"))} ${J(P.sum,t)}</span>`:`<span class="th-pnl flat">${r(s("histNoSells"))}</span>`;return`
      <details class="trade-day"${f===0&&h!==a?" open":""}>
        <summary>
          <span class="th-date">${r(h)}</span>
          <span class="th-count">${r(s("histDayCount",{b:String(m),s:String(g)}))}${y?` · ${r(s("histDayConvert",{n:String(y)}))}`:""}</span>
          ${C}
        </summary>
        <div class="table-wrap">
          <table class="stock-table paper-table">
            <thead>
              <tr>
                <th>${w("ticker",s("ticker"))}</th>
                <th>${r(s("name"))}</th>
                <th>${r(s("qty"))}</th>
                <th>${r(s("price"))}</th>
                <th class="num">${r(s("realizedPnl"))}</th>
                <th>${r(s("reason"))}</th>
                <th>${r(s("note"))}</th>
              </tr>
            </thead>
            <tbody>${xn(p,t)}</tbody>
          </table>
        </div>
        <div class="mobile-list">${Ln(p,t)}</div>
      </details>`},l=i.slice(0,qa),c=i.slice(qa),u=l.map(o).join("");let d="";if(c.length){const h=new Map;for(const y of c){const g=/^\d{4}-\d{2}/.test(y[0])?y[0].slice(0,7):"—";h.has(g)||h.set(g,[]),h.get(g).push(y)}const p=[...h.entries()].map(([y,g])=>{const k=g.flatMap(([,D])=>D.filter(L=>["SELL","CONVERT"].includes(String(L.side||"").toUpperCase()))),P=k.length?Mt(k):null,C=P&&P.ok?`<span class="tm-pnl ${G(P.sum)}">${r(s("histMonthRealized"))} ${J(P.sum,t)}</span>`:"";return`
        <div class="trade-month">
          <h5 class="trade-month-head">
            <span class="tm-month">${r(y)}</span>
            <span class="tm-count">${r(s("histMonthDays",{n:String(g.length)}))}</span>
            ${C}
          </h5>
          ${g.map(D=>o(D,-1)).join("")}
        </div>`}).join(""),f=c[c.length-1][0],m=c[0][0];d=`
      <details class="trade-older">
        <summary>
          <span class="to-label">${r(s("histOlderDays",{n:String(c.length)}))}</span>
          <span class="to-range">${r(f)} → ${r(m)}</span>
        </summary>
        ${p}
      </details>`}return`
    <div class="paper-table-block paper-history">
      <h4>${r(s("tradeHistory"))}</h4>
      <p class="paper-history-hint">${r(s("tradeHistoryHint",{n:String(i.length),total:String(e.length)}))}</p>
      ${u}
      ${d}
    </div>`}function Ks(e,t){if(!t||!e.length)return"";const a=e.map(d=>Cn(d.ticker,t)),n=a.filter(d=>(d==null?void 0:d.kind)==="held").length,i=a.filter(d=>(d==null?void 0:d.kind)==="stale").length,o=a.filter(d=>(d==null?void 0:d.kind)==="delisted").map(d=>d.ca),l=o.length,c=o.map(d=>Ys(d,e.find(h=>h.ticker===d.ticker))).join("");if(!n&&!i&&!l)return`<p class="pos-mark-note">${r(s("markNoteAllScan"))}</p>`;const u=[s("markNoteScan",{n:String(e.length-n-i-l)})];return n&&u.push(s("markNoteHeld",{n:String(n)})),i&&u.push(s("markNoteStale",{n:String(i)})),l&&u.push(s("markNoteDelisted",{n:String(l)})),`<p class="pos-mark-note${i?" pos-mark-note--warn":""}" role="note">${r(u.join(s("listSep")))}</p>${c}`}function Ys(e,t){const a=e.currency||"USD",n=(e.sources||[]).filter(l=>/^https:\/\//.test(l.url||"")).map(l=>`<a href="${r(l.url)}" target="_blank" rel="noopener noreferrer">${r(l.label||l.url)}</a>`).join("、"),i=s("delistedBody",{ticker:e.ticker,acquirer:e.acquirer||"",last:Nt(e.lastTradingDate),cash:K(e.cashPerShare,a),shares:String(e.sharesPerShare??""),into:e.acquirerTicker||""}),o=s("delistedLedger",{mark:K((t==null?void 0:t.mark)??e.lastClose,a),last:Nt(e.lastTradingDate),into:e.acquirerTicker||""});return`<div class="pos-ca-note" role="note">
      <p class="pos-ca-title"><strong>${r(s("delistedTitle",{ticker:e.ticker}))}</strong></p>
      <p>${r(i)}</p>
      <p>${r(o)}</p>
      ${n?`<p class="pos-ca-src">${r(s("delistedSource"))}${n}</p>`:""}
    </div>`}function Zs(e,t,a,n){const i=n?{quotes:n.quotes||[],missing:n.missing||[],corporateActions:n.corporateActions||[],asOfDate:n.asOfDate||""}:null;return`
    <div class="paper-table-block paper-pos-block">
      <div class="pos-block-head">
        <h4>${r(s("positions"))}</h4>
        <span class="pos-scroll-hint">${r(s("posScrollHint"))}</span>
      </div>
      ${Ks(e,i)}
      <div class="pos-scroll" role="region" tabindex="0" aria-label="${r(s("positions"))}">
        <table class="pos-table pos-table--cards">
          <thead>
            <tr>
              <th class="pos-sym">${w("ticker",s("ticker"))}</th>
              <th class="num">${r(s("qty"))}</th>
              <th class="num">${r(s("mark"))}</th>
              <th class="num">${r(s("mktValue"))}</th>
              <th class="num">${r(s("dayPnl"))}</th>
              <th class="num">${r(s("dayPct"))}</th>
              <th class="num">${r(s("unrealizedPnl"))}</th>
              <th class="num">${r(s("unrealizedPct"))}</th>
              <th class="num">${r(s("costBasis"))}</th>
              <th class="num">${r(s("avgCost"))}</th>
              <th class="num">${r(s("weightPct"))}</th>
            </tr>
          </thead>
          <tbody>${Hs(e,t,a,i)}</tbody>
        </table>
      </div>
    </div>`}const Ea=e=>(e||[]).filter(t=>/^https:\/\//.test((t==null?void 0:t.url)||"")).map(t=>`<a href="${r(t.url)}" target="_blank" rel="noopener noreferrer">${r(t.label||t.url)}</a>`).join("、");function Js(e,t){const a=e.trades||[],n=a.filter(St);if(!n.length)return"";const i=n.slice().reverse().map(o=>{const l=o.conversion,c={ticker:o.ticker,acquirer:l.acquirer||l.acquirerTicker},u=s("caEventBody",{ticker:o.ticker,acquirer:c.acquirer,eff:l.effectiveSession,date:o.date,qty:(o.qty??0).toLocaleString(q()),cashPer:K(l.cashPerShare,t),ratio:String(l.sharesPerShare),into:l.acquirerTicker,cash:ee(l.cashConsideration,t),whole:(l.wholeShares??0).toLocaleString(q()),frac:String(l.fractionalShares),px:K(l.acquirerPrice,t),cil:ee(l.cashInLieu,t)}),d=s("caEventPnl",{value:ee(l.considerationValue,t),per:K(o.price,t),cost:ee(l.costBasis,t),pnl:J(o.realizedPnl,t)}),h=a.filter(P=>P.ticker===l.acquirerTicker&&P.date>=o.date&&String(P.side).toUpperCase()==="SELL"),p=(e.positions||[]).find(P=>P.ticker===l.acquirerTicker),f=h.map(P=>s("caEventFollowSold",{into:l.acquirerTicker,date:P.date,rule:$t(P.reason),qty:(P.qty??0).toLocaleString(q()),price:K(P.price,t),pnl:J(P.realizedPnl,t)})).concat(p?[s("caEventFollowHeld",{into:l.acquirerTicker,qty:(p.qty??0).toLocaleString(q())})]:[]).join(" "),m=l.restatement,y=m?s("caEventRestated",{restatedOn:m.restatedOn,ticker:o.ticker,from:m.fromDate}):"",g=Ea(l.sources),k=Ea(l.priceSources);return`
      <div class="pos-ca-note paper-ca-event" role="note" data-ca-id="${r(o.corporateActionId||"")}">
        <p class="pos-ca-title"><strong>${r(o.ticker)} → ${r(l.acquirerTicker)}</strong> <span class="badge reason merger-conversion">${r(s("reasonMergerConversion"))}</span> <span class="ca-pnl ${G(o.realizedPnl)}">${J(o.realizedPnl,t)}</span></p>
        <p>${r(u)}</p>
        <p>${r(d)}</p>
        ${f?`<p>${r(f)}</p>`:""}
        ${y?`<p class="ca-restated">${r(y)}</p>`:""}
        ${g?`<p class="pos-ca-src">${r(s("delistedSource"))}${g}</p>`:""}
        ${k?`<p class="pos-ca-src">${r(s("caEventPriceSrc"))}${k}</p>`:""}
      </div>`}).join("");return`
    <div class="paper-table-block paper-ca-events">
      <h4>${r(s("caEventsTitle"))}</h4>
      ${i}
    </div>`}function Aa(e,t,a,n,i,o,l){if(!t)return"";const c=t.currency,u=[...t.trades||[]].sort((y,g)=>y.date<g.date?1:y.date>g.date?-1:0),d=u.filter(y=>y.date===n),h=d.filter(y=>y.side==="BUY"),p=d.filter(y=>y.side==="SELL"),f=d.filter(y=>y.side==="CONVERT"),m=o;return`
    <div class="paper-panel ${i?"active":""}" id="paper-panel-${e}" role="tabpanel" aria-labelledby="paper-tab-${r(e)}"
         data-lq-book="${r(e)}" data-lq-cash="${t.cash??""}"
         data-lq-start="${t.startCash??""}" data-lq-ccy="${r(c)}">
      ${Is(e,t,a)}
      <p class="paper-session-note">${r(s("paperSession",{date:n||"—",inception:m}))}</p>
      ${Dt(`${s("buy")} ${n||""}`,h,c)}
      ${Dt(`${s("sell")} ${n||""}`,p,c,{showSessionRealized:!0})}
      ${f.length?Dt(`${s("convertTitle")} ${n||""}`,f,c):""}
      ${Js(t,c)}
      ${Zs(t.positions||[],c,t.positionsValue,l)}
      ${Gs(u,c,n)}
    </div>`}function Ma(e,t,a,n){const i=((n==null?void 0:n.actions)||[]).filter(o=>o.market===t);return!e||e.date!==a?null:{quotes:(e.quotes||[]).filter(o=>o.market===t),missing:(e.missing||[]).filter(o=>o.market===t&&!i.some(l=>l.ticker===o.ticker&&l.lastTradingDate<a)),corporateActions:i,asOfDate:a}}function Xs(e){var l,c;if(!e||!e.books)return`
      <section class="section paper-section" id="paper">
        <h2 class="section-title">${w("paperTrade",s("paper"))}</h2>
        <p class="paper-missing">${r(s("paperMissing"))}</p>
      </section>`;const t=e.books.TW,a=e.books.US;let i=(e.asOf||"").slice(0,10);try{i=new Date(e.asOf).toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"})}catch{}const o=e.startDate||(t==null?void 0:t.startDate)||(a==null?void 0:a.startDate)||"2026-09-15";return`
    <section class="section paper-section" id="paper">
      <h2 class="section-title">${w("paperTrade",s("paper"))}</h2>
      <p class="paper-disclaimer" role="note">
        ${r(s("paperDisclaimer",{date:o}))}
      </p>
      <details class="paper-rules">
        <summary>${r(s("paperRules"))}</summary>
        <ul>
          <li>${r(s("paperRuleTw"))}</li>
          <li>${r(s("paperRuleUs"))}</li>
          <li>${r(s("paperRuleBuy"))}</li>
          <li>${r(s("paperRuleSell"))}</li>
          <li>${r(s("paperRuleCorp"))}</li>
          <li>${r(s("paperRuleOpt"))}</li>
          <li>${r(s("paperRuleTxf"))}</li>
        </ul>
      </details>
      <div class="tabs paper-tabs" role="tablist" aria-label="${r(s("market"))}">
        <button type="button" class="paper-tab-btn active" data-paper-tab="TW" id="paper-tab-TW" role="tab" aria-selected="true" aria-controls="paper-panel-TW">${r(s("paperTabTw"))}</button>
        <button type="button" class="paper-tab-btn" data-paper-tab="US" id="paper-tab-US" role="tab" aria-selected="false" aria-controls="paper-panel-US" tabindex="-1">${r(s("paperTabUs"))}</button>
      </div>
      ${Aa("TW",t,(l=e.metrics)==null?void 0:l.TW,i,!0,o,Ma(e.heldQuotes,"TW",i,e.corporateActions))}
      ${Aa("US",a,(c=e.metrics)==null?void 0:c.US,i,!1,o,Ma(e.heldQuotes,"US",i,e.corporateActions))}
    </section>`}function Qs(e){const t=e.querySelectorAll(".paper-tab-btn");t.forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.paperTab;t.forEach(i=>{const o=i.dataset.paperTab===n;i.classList.toggle("active",o),i.setAttribute("aria-selected",o?"true":"false")}),e.querySelectorAll(".paper-panel").forEach(i=>{i.classList.toggle("active",i.id===`paper-panel-${n}`)})})})}async function er(){const e=fetch("./data/corporate-actions.json").then(t=>t.ok?t.json():null).catch(()=>null);try{const t=await fetch(Rs);if(!t.ok)return null;const a=await t.json();try{const i=new Date(a.asOf).toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"});if(/^\d{4}-\d{2}-\d{2}$/.test(i)){const o=await fetch(`./data/paper-quotes/${i}.json`);o.ok&&(a.heldQuotes=await o.json())}}catch{}const n=await e;return n&&(a.corporateActions=n),a}catch{return null}}const Dn="jml-paper-deriv-v1",tr="./data/us-options-snapshot.json",ar="./data/txf-desk.json",nr="./data/paper-derivatives.json",Zt="2026-09-15";function fe(){return{cashAdj:0,marginHold:0,realizedPnl:0,positions:[],trades:[]}}function Te(){return{version:1,startDate:Zt,cumulative:!0,US:fe(),TW:fe()}}function sr(){try{const e=localStorage.getItem(Dn);if(!e)return Te();const t=JSON.parse(e);return!t||t.version!==1?Te():{...Te(),...t,US:{...fe(),...t.US||{}},TW:{...fe(),...t.TW||{}}}}catch{return Te()}}function Ee(e){const t=Tn({US:{cashAdj:e.US.cashAdj,marginHold:e.US.marginHold,realizedPnl:e.US.realizedPnl},TW:{cashAdj:e.TW.cashAdj,marginHold:e.TW.marginHold,realizedPnl:e.TW.realizedPnl}});return t.ok?(localStorage.setItem(Dn,JSON.stringify(e)),!0):(console.error("paper-deriv blocked save:",t.error),!1)}function H(e,t=2){if(!Number.isFinite(e))return 0;const a=10**t;return Math.round(e*a)/a}function X(){return new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"})}function B(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(q(),{minimumFractionDigits:t,maximumFractionDigits:t})}function te(e,t){return e==null||Number.isNaN(e)?"—":`${t==="USD"?"US$":t==="TWD"?"NT$":""}${B(e,t==="TWD"?0:2)}`}function oe(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"?0:2,n=t==="USD"?"US$":t==="TWD"?"NT$":"",i=B(Math.abs(e),a);return i===B(0,a)?`${n}${i}`:`${e>0?"+":"−"}${n}${i}`}function le(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function rr(e){return`${e.underlying}|${e.expiry}|${e.strike}|${e.right}`}function ir(e){return`${e.code}|${e.month}`}async function or(){try{const e=await fetch(tr);return e.ok?await e.json():null}catch{return null}}async function lr(){try{const e=await fetch(ar);if(!e.ok)return null;const t=await e.json();return(t==null?void 0:t.market)!=="TW"||!(t!=null&&t.contracts)?null:t}catch{return null}}async function cr(){try{const e=await fetch(nr);if(!e.ok)return null;const t=await e.json();if(!t||t.version!==1||t.booksSeparate!==!0)return null;const a={version:1,startDate:t.startDate||Zt,asOf:t.asOf||null,noteZh:t.noteZh||"",noteEn:t.noteEn||"",US:{...fe(),...t.US||{}},TW:{...fe(),...t.TW||{}}};return Tn({US:{cashAdj:a.US.cashAdj,marginHold:a.US.marginHold,realizedPnl:a.US.realizedPnl},TW:{cashAdj:a.TW.cashAdj,marginHold:a.TW.marginHold,realizedPnl:a.TW.realizedPnl}}).ok?a:null}catch{return null}}function dr(e){for(const t of["US","TW"])e[t].positions=(e[t].positions||[]).filter(a=>a.origin!=="server"),e[t].trades=(e[t].trades||[]).filter(a=>a.origin!=="server")}function ur(e,t){if(!t)return e;const a=Te();a.startDate=e.startDate||t.startDate||Zt,a.serverAsOf=t.asOf||null,a.noteZh=t.noteZh||"",a.noteEn=t.noteEn||"";for(const n of["US","TW"]){const i=t[n]||fe(),o=e[n],l=n==="TW"?0:2,c=(i.positions||[]).map(d=>({...d,origin:"server"})),u=(o.positions||[]).filter(d=>d.origin!=="server");a[n]={cashAdj:H((i.cashAdj||0)+(o.cashAdj||0),l),marginHold:H((i.marginHold||0)+(o.marginHold||0),l),realizedPnl:H((i.realizedPnl||0)+(o.realizedPnl||0),l),positions:[...c,...u],trades:[...(i.trades||[]).map(d=>({...d,origin:"server"})),...(o.trades||[]).filter(d=>d.origin!=="server")],summaryZh:i.summaryZh||"",summaryEn:i.summaryEn||""}}return a}function Na(e){return String(e||"").replace(/(來源|来源|Source|出典)\s*[:：]?\s*https?:\/\/\S+?(?=[。．.]?(\s|$))[。．.]?/g,"").replace(/https?:\/\/\S+/g,"").replace(/\s{2,}/g," ").trim()}function pr(e,t){const a=(e==null?void 0:e.trades)||[],n=[...a].reverse().find(g=>g.reason==="expiry-settle");if(!n)return"";const i=t==="US"?"USD":"TWD",o=n.asset==="option",l=g=>o?g.underlying===n.underlying&&g.expiry===n.expiry&&g.strike===n.strike&&String(g.right).toLowerCase()===String(n.right).toLowerCase():g.code===n.code&&g.month===n.month,c=a.find(g=>g!==n&&g.reason!=="expiry-settle"&&l(g)),u=c?String(c.side||"").toUpperCase()==="BUY":null,d=Number(n.qty)||0,h=o?`${n.underlying} ${String(n.right||"").toUpperCase()} ${n.strike} · ${n.expiry}`:`${n.code} ${n.month}${n.name?` ${n.name}`:""}`,p=u==null?"":` · ${s(o?u?"paperDerivSettleBuyN":"paperDerivSettleSellN":u?"paperDerivSettleLongN":"paperDerivSettleShortN",{n:String(d)})}`,f=[];if(f.push([s("paperDerivContract"),`${r(h)}${r(p)}`]),c){const g=o?c.premium:c.price;S(g)&&f.push([s(o?"paperDerivSettleEntryPremium":"paperDerivSettleEntry"),`${r(o?`US$${B(g,2)}`:B(g,0))} <span class="ds-sub">${r(c.date||"")}</span>`])}if(o)S(n.officialClose)&&f.push([s("paperDerivSettleClose"),r(`US$${B(n.officialClose,2)}`)]);else{const g=n.officialSettlement??n.price;S(g)&&f.push([s("paperDerivSettlePrice"),r(B(g,0))])}S(n.realizedPnl)&&f.push([s("realizedPnl"),`<strong class="${le(n.realizedPnl)}">${oe(n.realizedPnl,i)}</strong>`]),!o&&S(n.marginReleased)&&f.push([s("paperDerivSettleMarginBack"),r(te(n.marginReleased,i))]);const m=/^https:\/\//.test(n.sourceUrl||"")?n.sourceUrl:"",y=s(o?"paperDerivSettleSrcOpt":"paperDerivSettleSrcTw");return`
    <section class="deriv-settle" aria-label="${r(s("paperDerivSettleTitle"))}">
      <div class="ds-head">
        <span class="ds-title">${r(s("paperDerivSettleTitle"))}</span>
        <span class="ds-date">${r(n.date||"")}</span>
      </div>
      <dl class="ds-grid">
        ${f.map(([g,k])=>`<div class="ds-item"><dt>${r(g)}</dt><dd>${k}</dd></div>`).join("")}
      </dl>
      ${m?`<p class="ds-src">${r(s("paperDerivSettleSrc"))}<a href="${r(m)}" target="_blank" rel="noopener noreferrer">${r(y)}</a></p>`:""}
    </section>`}function ja(e,t){const a=e==null?void 0:e[t];if(!a)return"";const n=pr(a,t);if(n)return`<p class="paper-deriv-server">${r(s("paperDerivServerBook"))}</p>${n}`;const i=gt(),o=i==="en"||i==="ja"?a.summaryEn||a.summaryZh:a.summaryZh||a.summaryEn;if(!o&&!e.noteZh)return"";const l=i==="en"||i==="ja"?e.noteEn||e.noteZh:e.noteZh||e.noteEn;return`<p class="paper-deriv-server">${r(s("paperDerivServerBook"))}${o?` ${r(Na(o))}`:""}${l?` ${r(Na(l))}`:""}</p>`}function qn(e){const t=gt(),a=t==="en"||t==="ja"?e.fillSourceEn||e.fillSource:e.fillSource||e.fillSourceEn,n=e.openedAsOf||e.lastTradeAsOf||"";return`${a?`<span class="pos-name">${r(a)}</span>`:""}${n?`<span class="pos-name">asOf ${r(n)}</span>`:""}`}function En(e,t,a){var o;const n=(o=e==null?void 0:e.books)==null?void 0:o[t],i=((n==null?void 0:n.positions)||[]).find(l=>l.ticker===a);return(i==null?void 0:i.qty)||0}function rt(e,t,a){var l;const n=(l=e==null?void 0:e.books)==null?void 0:l[t],i=typeof(n==null?void 0:n.cash)=="number"?n.cash:0,o=a[t];return H(i+(o.cashAdj||0)-(o.marginHold||0),t==="TW"?0:2)}function An(e,t,a){if(!e)return null;const n=t==="put"?e.puts:e.calls;return Array.isArray(n)&&n.find(o=>o.strike===a&&S(o.premium)&&o.premium>=0)||null}function Ra(e,t){var o,l;const a=new Map(((t==null?void 0:t.tickers)||[]).map(c=>[c.ticker,c])),n=(t==null?void 0:t.asOf)||null,i=[];for(const c of e.US.positions){if(c.asset!=="option")continue;const u=a.get(c.underlying),d=(o=u==null?void 0:u.options)==null?void 0:o.paperChain,h=((l=u==null?void 0:u.options)==null?void 0:l.asOfUnderlying)??(u==null?void 0:u.price)??null;if((c.expiry&&X()>c.expiry?!0:c.expiry&&(!d||d.expiration!==c.expiry)&&X()>=c.expiry)&&S(h)){const m=As({qtySigned:c.qtySigned,spot:h,strike:c.strike,right:c.right});if(m.ok){const y=tt({side:c.qtySigned>0?"sell":"buy",premium:m.settlePremium,contracts:Math.abs(c.qtySigned)});if(y.ok){const g=vt({qtySigned:c.qtySigned,avgPremium:c.avgPremium,markPremium:m.settlePremium});e.US.cashAdj=H(e.US.cashAdj+y.cashDelta),S(g)&&(e.US.realizedPnl=H(e.US.realizedPnl+g)),e.US.trades.push({date:X(),asOf:n,market:"US",asset:"option",side:c.qtySigned>0?"SELL":"BUY",underlying:c.underlying,right:c.right,expiry:c.expiry,strike:c.strike,qty:Math.abs(c.qtySigned),premium:m.settlePremium,reason:"expiry-settle",reasonText:s("paperDerivExpirySettle"),realizedPnl:g??0});continue}}}const f=An(d,c.right,c.strike);f?(c.markPremium=f.premium,c.markAsOf=n,c.markSource="chain"):S(c.markPremium)?c.markSource=c.markSource||"stored":(c.markPremium=c.avgPremium,c.markSource="last-fill",c.markAsOf=c.lastTradeAsOf||n),S(h)&&(c.spot=h),i.push(c)}e.US.positions=i}function za(e,t){var n;if(!(t!=null&&t.contracts))return;const a=[];for(const i of e.TW.positions){if(i.asset!=="futures")continue;const o=t.contracts[i.code];if(!o){a.push(i);continue}const l=o.near&&o.near.month===i.month&&o.near||o.next&&o.next.month===i.month&&o.next||(o.listed||[]).find(p=>p.month===i.month)||null,c=l==null?void 0:l.lastTradingDay,u=(n=t.calendar)==null?void 0:n.recentSettlement,d=u&&u.deliveryMonth===i.month&&String(u.contract||"").split("/").includes(i.code)&&S(u.finalSettlementPrice)&&u.finalSettlementPrice>0?u.finalSettlementPrice:null,h=c&&X()>c&&d||S(l==null?void 0:l.settle)&&l.settle||S(l==null?void 0:l.last)&&l.last||null;if(c&&X()>c&&S(h)){const p=yt({entryPrice:i.avgPrice,markPrice:h,code:i.code,contractsSigned:i.qtySigned}),f=bt({contracts:Math.abs(i.qtySigned),initialMarginPerContract:i.initialMarginPerContract});S(p)&&(e.TW.cashAdj=H(e.TW.cashAdj+p,0),e.TW.realizedPnl=H(e.TW.realizedPnl+p,0)),S(f)&&(e.TW.marginHold=H(Math.max(0,e.TW.marginHold-f),0)),e.TW.trades.push({date:X(),asOf:t.asOf,market:"TW",asset:"futures",side:i.qtySigned>0?"SELL":"BUY",code:i.code,month:i.month,qty:Math.abs(i.qtySigned),price:h,reason:"expiry-settle",reasonText:s("paperDerivFutSettle"),realizedPnl:p??0,flagged:!d&&!S(l==null?void 0:l.settle)});continue}S(l==null?void 0:l.last)?(i.mark=l.last,i.markSource="desk-last"):S(l==null?void 0:l.settle)?(i.mark=l.settle,i.markSource="desk-settle"):(i.markSource="last-fill",S(i.mark)||(i.mark=i.avgPrice)),i.markAsOf=t.asOf,S(l==null?void 0:l.settle)&&(i.settle=l.settle),a.push(i)}e.TW.positions=a}function hr({paper:e,state:t,optSnap:a,underlying:n,right:i,strike:o,expiry:l,side:c,contracts:u}){var b;if(i!=="call"&&i!=="put")return{ok:!1,error:s("paperDerivBadRight")};if(!Number.isInteger(u)||u<=0)return{ok:!1,error:s("paperDerivBadQty")};if(c!=="buy"&&c!=="sell")return{ok:!1,error:s("paperDerivBadSide")};const d=((a==null?void 0:a.tickers)||[]).find($=>$.ticker===n),h=(b=d==null?void 0:d.options)==null?void 0:b.paperChain;if(!h||!Array.isArray(h.calls))return{ok:!1,error:s("paperDerivNoChain")};if(l&&h.expiration&&l!==h.expiration)return{ok:!1,error:s("paperDerivExpiryMismatch")};const p=h.expiration,f=An(h,i,Number(o));if(!f)return{ok:!1,error:s("paperDerivNoPremium")};const m=f.premium;if(!S(m)||m<0)return{ok:!1,error:s("paperDerivNoPremium")};const y=rt(e,"US",t),g=`${n}|${p}|${Number(o)}|${i}`;let k=t.US.positions.find($=>rr($)===g);const P=c==="buy"?u:-u;if(k&&Math.sign(k.qtySigned)!==0&&Math.sign(k.qtySigned)!==Math.sign(P)){const $=Math.min(Math.abs(k.qtySigned),u),T=tt({side:c,premium:m,contracts:$});if(!T.ok)return{ok:!1,error:T.error};if(c==="buy"){const I=La({freeCash:y,premium:m,contracts:$});if(!I.ok)return{ok:!1,error:s("paperDerivNeedCash",{need:te(I.need||T.notional,"USD")})}}const E=vt({qtySigned:k.qtySigned>0?$:-$,avgPremium:k.avgPremium,markPremium:m});t.US.cashAdj=H(t.US.cashAdj+T.cashDelta),S(E)&&(t.US.realizedPnl=H(t.US.realizedPnl+E)),k.qtySigned+=k.qtySigned>0?-$:$,k.qtySigned===0&&(t.US.positions=t.US.positions.filter(I=>I!==k),k=null),t.US.trades.push({date:X(),asOf:a==null?void 0:a.asOf,market:"US",asset:"option",side:c==="buy"?"BUY":"SELL",underlying:n,right:i,expiry:p,strike:Number(o),qty:$,premium:m,reason:"user-close",reasonText:s("paperDerivUserClose"),realizedPnl:E??0});const j=u-$;if(j<=0)return Ee(t)?{ok:!0,premium:m,closed:$}:{ok:!1,error:s("paperDerivMathBlock")};u=j}if(c==="buy"){const $=La({freeCash:rt(e,"US",t),premium:m,contracts:u});if(!$.ok)return{ok:!1,error:s("paperDerivNeedCash",{need:te($.need||m*ae*u,"USD")})}}const C=tt({side:c,premium:m,contracts:u});if(!C.ok)return{ok:!1,error:C.error};t.US.cashAdj=H(t.US.cashAdj+C.cashDelta);const D=c==="buy"?u:-u;if(!k)k={asset:"option",underlying:n,name:(d==null?void 0:d.name)||n,right:i,expiry:p,strike:Number(o),qtySigned:D,avgPremium:m,markPremium:m,markAsOf:a==null?void 0:a.asOf,markSource:"fill",lastTradeAsOf:a==null?void 0:a.asOf,openedOn:X(),currency:"USD",multiplier:ae},t.US.positions.push(k);else{const $=k.qtySigned+D,T=Math.abs(k.qtySigned),E=Math.abs(D);k.avgPremium=(k.avgPremium*T+m*E)/(T+E),k.qtySigned=$,k.markPremium=m,k.lastTradeAsOf=a==null?void 0:a.asOf}const L=En(e,"US",n),x=wn({stockQty:L,optionRight:i,optionQtySigned:k.qtySigned,underlying:n});return t.US.trades.push({date:X(),asOf:a==null?void 0:a.asOf,market:"US",asset:"option",side:c==="buy"?"BUY":"SELL",underlying:n,right:i,expiry:p,strike:Number(o),qty:u,premium:m,reason:"user-open",reasonText:x?Mn(x):s("paperDerivUserOpen"),strategy:x,realizedPnl:0}),Ee(t)?{ok:!0,premium:m,strategy:x}:{ok:!1,error:s("paperDerivMathBlock")}}function fr({paper:e,state:t,txf:a,code:n,month:i,side:o,contracts:l}){var C,D;if(n=String(n||"").toUpperCase(),n!=="TX"&&n!=="MTX")return{ok:!1,error:s("paperDerivBadCode")};if(!Number.isInteger(l)||l<=0)return{ok:!1,error:s("paperDerivBadQty")};if(o!=="buy"&&o!=="sell")return{ok:!1,error:s("paperDerivBadSide")};const c=(C=a==null?void 0:a.contracts)==null?void 0:C[n];if(!c)return{ok:!1,error:s("paperDerivNoTxf")};const u=kn(n);if(u==null||u!==c.multiplierTwdPerPoint)return{ok:!1,error:s("paperDerivBadMult")};const d=c.near&&c.near.month===i&&c.near||c.next&&c.next.month===i&&c.next||(c.listed||[]).find(L=>L.month===i);if(!d)return{ok:!1,error:s("paperDerivNoMonth")};const h=S(d.last)&&d.last||S(d.settle)&&d.settle||null;if(!S(h)||!(h>0))return{ok:!1,error:s("paperDerivNoFutPrice")};const p=typeof((D=c.margin)==null?void 0:D.initial)=="number"?c.margin.initial:null;if(!S(p)||!(p>0))return{ok:!1,error:s("paperDerivNoMargin")};const f=`${n}|${i}`;let m=t.TW.positions.find(L=>ir(L)===f);const y=o==="buy"?l:-l;if(m&&Math.sign(m.qtySigned)!==Math.sign(y)){const L=Math.min(Math.abs(m.qtySigned),l),x=m.qtySigned>0?L:-L,b=yt({entryPrice:m.avgPrice,markPrice:h,code:n,contractsSigned:x});if(!S(b))return{ok:!1,error:s("paperDerivMathBlock")};const $=bt({contracts:L,initialMarginPerContract:m.initialMarginPerContract||p});t.TW.cashAdj=H(t.TW.cashAdj+b,0),t.TW.realizedPnl=H(t.TW.realizedPnl+b,0),S($)&&(t.TW.marginHold=H(Math.max(0,t.TW.marginHold-$),0)),m.qtySigned+=m.qtySigned>0?-L:L,m.qtySigned===0?(t.TW.positions=t.TW.positions.filter(E=>E!==m),m=null):m.mark=h,t.TW.trades.push({date:X(),asOf:a.asOf,market:"TW",asset:"futures",side:o==="buy"?"BUY":"SELL",code:n,month:i,qty:L,price:h,reason:"user-close",reasonText:s("paperDerivUserClose"),realizedPnl:b});const T=l-L;if(T<=0)return Ee(t)?{ok:!0,price:h,closed:L}:{ok:!1,error:s("paperDerivMathBlock")};l=T}const g=Ns({freeCash:rt(e,"TW",t),contracts:l,initialMarginPerContract:p});if(!g.ok)return{ok:!1,error:s("paperDerivNeedMargin",{need:te(g.hold||p*l,"TWD")})};const k=g.hold;t.TW.marginHold=H(t.TW.marginHold+k,0);const P=o==="buy"?l:-l;if(!m)m={asset:"futures",code:n,name:c.nameZh||n,month:i,qtySigned:P,avgPrice:h,mark:h,markAsOf:a.asOf,markSource:"fill",openedOn:X(),currency:"TWD",multiplier:u,initialMarginPerContract:p,lastTradingDay:d.lastTradingDay||null},t.TW.positions.push(m);else{const L=Math.abs(m.qtySigned),x=Math.abs(P);m.avgPrice=(m.avgPrice*L+h*x)/(L+x),m.qtySigned+=P,m.mark=h}return t.TW.trades.push({date:X(),asOf:a.asOf,market:"TW",asset:"futures",side:o==="buy"?"BUY":"SELL",code:n,month:i,qty:l,price:h,reason:"user-open",reasonText:s("paperDerivUserOpen"),realizedPnl:0,marginHold:k}),Ee(t)?{ok:!0,price:h,marginHold:k}:{ok:!1,error:s("paperDerivMathBlock")}}function Mn(e){if(!e)return"";const t=`paperDerivStrategy_${String(e).replace(/-/g,"_")}`,a=s(t);return a===t?e:a}function mr(e,t){return e.length?e.map(a=>{const n=vt({qtySigned:a.qtySigned,avgPremium:a.avgPremium,markPremium:a.markPremium}),i=Sn({qty:a.qtySigned,markPremium:a.markPremium}),o=wn({stockQty:En(t,"US",a.underlying),optionRight:a.right,optionQtySigned:a.qtySigned,underlying:a.underlying}),l=a.qtySigned>0?s("paperDerivLong"):s("paperDerivShort");return`<tr>
        <td class="pos-sym"><span class="ticker">${r(a.underlying)}</span>
          <span class="pos-name">${r(a.right.toUpperCase())} ${r(String(a.strike))} ${r(a.expiry||"")}${a.contractSymbol?` · ${r(a.contractSymbol)}`:""}</span>
          ${o?`<span class="deriv-tag">${r(Mn(o))}</span>`:""}
          ${qn(a)}
        </td>
        <td class="num">${r(l)} ${Math.abs(a.qtySigned)}</td>
        <td class="num">${B(a.avgPremium,2)}</td>
        <td class="num">${B(a.markPremium,2)}</td>
        <td class="num">${te(i,"USD")}</td>
        <td class="num ${le(n)}">${oe(n,"USD")}</td>
        <td class="num">${r(a.markSource||"—")}</td>
        <td class="num">${r((a.markAsOf||"").slice(0,16)||"—")}</td>
        <td class="num">×${ae}</td>
      </tr>`}).join(""):`<tr><td colspan="9" class="empty-cell">${r(s("paperDerivNoOptPos"))}</td></tr>`}function gr(e){return e.length?e.map(t=>{const a=yt({entryPrice:t.avgPrice,markPrice:t.mark,code:t.code,contractsSigned:t.qtySigned}),n=t.qtySigned>0?s("paperDerivLong"):s("paperDerivShort"),i=bt({contracts:Math.abs(t.qtySigned),initialMarginPerContract:t.initialMarginPerContract});return`<tr>
        <td class="pos-sym"><span class="ticker">${r(t.code)}</span>
          <span class="pos-name">${r(t.name||"")} ${r(t.month)} · ${r(t.qtySigned>0?s("paperDerivLong"):s("paperDerivShort"))} ${Math.abs(t.qtySigned)}</span>
          ${qn(t)}
        </td>
        <td class="num">${r(n)} ${Math.abs(t.qtySigned)}${r(s("paperDerivContracts"))}</td>
        <td class="num">${B(t.avgPrice,0)}</td>
        <td class="num">${B(t.mark,0)}</td>
        <td class="num ${le(a)}">${oe(a,"TWD")}</td>
        <td class="num">${te(i,"TWD")}</td>
        <td class="num">NT$${t.multiplier}/pt</td>
        <td class="num">${r(t.markSource||"—")}</td>
        <td class="num">${r(t.lastTradingDay||"—")}</td>
      </tr>`}).join(""):`<tr><td colspan="9" class="empty-cell">${r(s("paperDerivNoFutPos"))}</td></tr>`}function vr(e){const t=((e==null?void 0:e.tickers)||[]).filter(n=>{var i,o,l;return(l=(o=(i=n==null?void 0:n.options)==null?void 0:i.paperChain)==null?void 0:o.calls)==null?void 0:l.length});if(!t.length)return`<p class="paper-deriv-missing">${r(s("paperDerivNoChain"))}</p>`;const a=t.map(n=>`<option value="${r(n.ticker)}">${r(n.ticker)} · ${r(n.name||"")}</option>`).join("");return`
    <form class="paper-deriv-form" data-deriv-form="us-opt" autocomplete="off">
      <div class="pdf-row">
        <label>${r(s("paperDerivUnderlying"))}
          <select name="underlying" required>${a}</select>
        </label>
        <label>${r(s("paperDerivRight"))}
          <select name="right"><option value="call">Call</option><option value="put">Put</option></select>
        </label>
        <label>${r(s("paperDerivStrike"))}
          <select name="strike" required></select>
        </label>
        <label>${r(s("qty"))}
          <input name="qty" type="number" min="1" step="1" value="1" required />
        </label>
      </div>
      <div class="pdf-row pdf-meta">
        <span data-field="expiry">—</span>
        <span data-field="premium">—</span>
        <span data-field="debit">—</span>
      </div>
      <div class="pdf-actions">
        <button type="submit" name="side" value="buy" class="pdf-btn buy">${r(s("buy"))}</button>
        <button type="submit" name="side" value="sell" class="pdf-btn sell">${r(s("sell"))}</button>
      </div>
      <p class="pdf-msg" data-msg hidden></p>
    </form>`}function yr(e){var a;if(!((a=e==null?void 0:e.contracts)!=null&&a.TX))return`<p class="paper-deriv-missing">${r(s("paperDerivNoTxf"))}</p>`;const t=["TX","MTX"].filter(n=>e.contracts[n]).map(n=>{const i=e.contracts[n];return`<option value="${n}">${r(n)} · ${r(i.nameZh||"")} · NT$${i.multiplierTwdPerPoint}/pt</option>`}).join("");return`
    <form class="paper-deriv-form" data-deriv-form="tw-fut" autocomplete="off">
      <div class="pdf-row">
        <label>${r(s("paperDerivFutCode"))}
          <select name="code" required>${t}</select>
        </label>
        <label>${r(s("paperDerivMonth"))}
          <select name="month" required></select>
        </label>
        <label>${r(s("qty"))}
          <input name="qty" type="number" min="1" step="1" value="1" required />
        </label>
      </div>
      <div class="pdf-row pdf-meta">
        <span data-field="price">—</span>
        <span data-field="margin">—</span>
        <span data-field="mult">—</span>
      </div>
      <div class="pdf-actions">
        <button type="submit" name="side" value="buy" class="pdf-btn buy">${r(s("paperDerivLong"))} / ${r(s("buy"))}</button>
        <button type="submit" name="side" value="sell" class="pdf-btn sell">${r(s("paperDerivShort"))} / ${r(s("sell"))}</button>
      </div>
      <p class="paper-deriv-margin-note">${r(s("paperDerivMarginNote"))}</p>
      <p class="pdf-msg" data-msg hidden></p>
    </form>`}function br(e){return String(e||"").replace(/(NT|US)\$-(?=\d)/g,"−$1$")}function $r(e,t){var d;const a=String(e.side||"").toUpperCase(),n=a==="BUY"||e.reason==="server-open"||e.reason==="user-open",i=e.asset==="option"?`${e.underlying||""} ${String(e.right||"").toUpperCase()} ${e.strike??""} ${e.expiry||""}`:`${e.code||""} ${e.month||""}`,o=e.premium!=null?e.premium:e.price;let l="—",c="flat";if(n||a==="BUY")l=r(s("realizedOpenOnly"));else{const h=Yt({...e,side:a==="SELL"||a==="CLOSE"?"SELL":e.side});h.status==="ok"&&S(h.value)?(l=oe(h.value,t),c=le(h.value)):h.status==="missing-cost"?l=r(s("costMissing")):l=r(s("realizedOpenOnly"))}const u=e.reason==="expiry-settle"?s("paperDerivSettleSide"):a==="BUY"?s("buy"):a==="SELL"?s("sell"):a;return{date:e.date||"",label:i.trim()||"—",sideTxt:u,qty:((d=e.qty)==null?void 0:d.toLocaleString(q()))??"—",pxTxt:B(o,t==="TWD"?0:2),rpHtml:l,rpCls:c,showRp:!(n||a==="BUY"),why:br(e.reasonText||e.reason||"")}}function Oa(e,t){const a=[...e||[]].sort((o,l)=>o.date<l.date?1:o.date>l.date?-1:0).slice(0,20).map(o=>$r(o,t));if(!a.length)return"";const n=a.map(o=>`<tr>
        <td>${r(o.date)}</td>
        <td>${r(o.label)}</td>
        <td>${r(o.sideTxt)}</td>
        <td class="num">${o.qty}</td>
        <td class="num">${o.pxTxt}</td>
        <td class="num ${o.rpCls}">${o.rpHtml}</td>
        <td class="why-cell">${r(o.why)}</td>
      </tr>`).join(""),i=a.map(o=>`
      <div class="list-card paper-card deriv-fill-card">
        <div class="pc-row">
          <span class="ticker">${r(o.label)}</span>
          <span class="pc-name">${r(o.date)}</span>
        </div>
        <div class="pc-row">
          <span class="pc-fill">${r(o.sideTxt)} ${o.qty}${r(s("paperDerivContracts"))} <span class="pc-at">@</span> ${o.pxTxt}</span>
          ${o.showRp?`<span class="pc-pnl"><span class="${o.rpCls}"><span class="pc-lbl">${r(s("realizedPnl"))} </span>${o.rpHtml}</span></span>`:""}
        </div>
        ${o.why?`<p class="pc-why">${r(o.why)}</p>`:""}
      </div>`).join("");return`
    <div class="paper-deriv-fills">
      <h5>${r(s("paperDerivFills"))}</h5>
      <div class="table-wrap">
        <table class="stock-table paper-table">
          <thead>
            <tr>
              <th>${r(s("tradeDate"))}</th>
              <th>${r(s("paperDerivContract"))}</th>
              <th>${r(s("buy"))}/${r(s("sell"))}</th>
              <th class="num">${r(s("qty"))}</th>
              <th class="num">${r(s("price"))}</th>
              <th class="num">${r(s("realizedPnl"))}</th>
              <th>${r(s("note"))}</th>
            </tr>
          </thead>
          <tbody>${n}</tbody>
        </table>
      </div>
      <div class="mobile-list">${i}</div>
    </div>`}function Ba(e,t,a,{optSnap:n,txf:i}){var p;if(!((p=t==null?void 0:t.books)==null?void 0:p[e]))return"";const l=a[e],c=rt(t,e,a);if(e==="US"){const f=(l.positions||[]).filter(g=>g.asset==="option");let m=0,y=0;for(const g of f){const k=Sn({qty:g.qtySigned,markPremium:g.markPremium}),P=vt({qtySigned:g.qtySigned,avgPremium:g.avgPremium,markPremium:g.markPremium});S(k)&&(m+=k),S(P)&&(y+=P)}return`
      <div class="paper-deriv" data-deriv-market="US">
        <div class="paper-deriv-head">
          <h4>${r(s("paperDerivUsTitle"))}</h4>
          <p class="paper-deriv-lead">${r(s("paperDerivUsLead"))}</p>
          ${ja(a,"US")}
        </div>
        <div class="paper-deriv-kpis">
          <div><div class="k-label">${r(s("paperDerivFreeCash"))}</div><div class="k-val">${te(c,"USD")}</div></div>
          <div><div class="k-label">${r(s("paperDerivOptMv"))}</div><div class="k-val">${te(m,"USD")}</div></div>
          <div><div class="k-label">${r(s("unrealizedPnl"))}</div><div class="k-val ${le(y)}">${oe(y,"USD")}</div></div>
          <div><div class="k-label">${r(s("realizedPnl"))}</div><div class="k-val ${le(l.realizedPnl)}">${oe(l.realizedPnl,"USD")}</div></div>
        </div>
        ${vr(n)}
        <p class="paper-deriv-open-note">${r(s("paperDerivPnlNote"))}</p>
        ${f.length?"":`<p class="deriv-empty">${r(s("paperDerivNoOptPos"))}</p>`}
        <div class="pos-scroll" role="region" tabindex="0" aria-label="${r(s("paperDerivContract"))}"${f.length?"":" hidden"}>
          <table class="pos-table deriv-table">
            <thead><tr>
              <th>${r(s("paperDerivContract"))}</th>
              <th class="num">${r(s("qty"))}</th>
              <th class="num">${r(s("avgCost"))}</th>
              <th class="num">${r(s("mark"))}</th>
              <th class="num">${r(s("mktValue"))}</th>
              <th class="num">${r(s("unrealizedPnl"))}</th>
              <th class="num">${r(s("paperDerivMarkSrc"))}</th>
              <th class="num">asOf</th>
              <th class="num">mult</th>
            </tr></thead>
            <tbody>${mr(f,t)}</tbody>
          </table>
        </div>
        ${Oa(l.trades,"USD")}
      </div>`}const u=(l.positions||[]).filter(f=>f.asset==="futures");let d=0;for(const f of u){const m=yt({entryPrice:f.avgPrice,markPrice:f.mark,code:f.code,contractsSigned:f.qtySigned});S(m)&&(d+=m)}const h=(i==null?void 0:i.sessionDate)||"—";return`
    <div class="paper-deriv" data-deriv-market="TW">
      <div class="paper-deriv-head">
        <h4>${r(s("paperDerivTwTitle"))}</h4>
        <p class="paper-deriv-lead">${r(s("paperDerivTwLead",{session:h}))}</p>
        ${ja(a,"TW")}
      </div>
      <div class="paper-deriv-kpis">
        <div><div class="k-label">${r(s("paperDerivFreeCash"))}</div><div class="k-val">${te(c,"TWD")}</div></div>
        <div><div class="k-label">${r(s("paperDerivMarginHold"))}</div><div class="k-val">${te(l.marginHold,"TWD")}</div></div>
        <div><div class="k-label">${r(s("unrealizedPnl"))}</div><div class="k-val ${le(d)}">${oe(d,"TWD")}</div></div>
        <div><div class="k-label">${r(s("realizedPnl"))}</div><div class="k-val ${le(l.realizedPnl)}">${oe(l.realizedPnl,"TWD")}</div></div>
      </div>
      ${yr(i)}
      <p class="paper-deriv-open-note">${r(s("paperDerivPnlNote"))}</p>
      ${u.length?"":`<p class="deriv-empty">${r(s("paperDerivNoFutPos"))}</p>`}
      <div class="pos-scroll" role="region" tabindex="0" aria-label="${r(s("paperDerivContract"))}"${u.length?"":" hidden"}>
        <table class="pos-table deriv-table pos-table">
          <thead><tr>
            <th>${r(s("paperDerivContract"))}</th>
            <th class="num">${r(s("qty"))}</th>
            <th class="num">${r(s("avgCost"))}</th>
            <th class="num">${r(s("mark"))}</th>
            <th class="num">${r(s("unrealizedPnl"))}</th>
            <th class="num">${r(s("paperDerivMarginHold"))}</th>
            <th class="num">mult</th>
            <th class="num">${r(s("paperDerivMarkSrc"))}</th>
            <th class="num">${r(s("paperDerivLastDay"))}</th>
          </tr></thead>
          <tbody>${gr(u)}</tbody>
        </table>
      </div>
      ${Oa(l.trades,"TWD")}
    </div>`}function Sr(e,t){var u;const a=e.underlying.value,n=e.right.value,i=((t==null?void 0:t.tickers)||[]).find(d=>d.ticker===a),o=(u=i==null?void 0:i.options)==null?void 0:u.paperChain,l=e.strike;if(l.innerHTML="",!o)return;const c=n==="put"?o.puts:o.calls;for(const d of c||[]){const h=document.createElement("option");h.value=String(d.strike),h.textContent=`${d.strike} · ${d.premium}`,h.dataset.premium=String(d.premium),l.appendChild(h)}e.querySelector('[data-field="expiry"]').textContent=`${s("optionsExpiry")}: ${o.expiration||"—"}`,Rt(e)}function Rt(e){const t=e.strike.selectedOptions[0],a=t?Number(t.dataset.premium):NaN,n=Number(e.qty.value),i=e.querySelector('[data-field="premium"]'),o=e.querySelector('[data-field="debit"]');if(!S(a)||!Number.isInteger(n)||n<=0){i.textContent="—",o.textContent="—";return}i.textContent=`${s("paperDerivPremium")}: US$${B(a,2)}`;const l=a*ae*n;o.textContent=`${s("paperDerivCashImpact")}: US$${B(l,2)} (×${ae})`}function kr(e,t){var l,c,u,d;const a=e.code.value,n=(l=t==null?void 0:t.contracts)==null?void 0:l[a],i=e.month;if(i.innerHTML="",!n)return;const o=[];(c=n.near)!=null&&c.month&&o.push({...n.near,label:`${n.near.month} (${s("paperDerivNear")})`}),(u=n.next)!=null&&u.month&&n.next.month!==((d=n.near)==null?void 0:d.month)&&o.push({...n.next,label:`${n.next.month} (${s("paperDerivNext")})`});for(const h of o){const p=document.createElement("option");p.value=h.month,p.textContent=h.label,p.dataset.last=String(h.last??""),p.dataset.settle=String(h.settle??""),i.appendChild(p)}zt(e,t)}function zt(e,t){var m,y;const a=e.code.value,n=(m=t==null?void 0:t.contracts)==null?void 0:m[a],i=e.month.selectedOptions[0],o=Number(e.qty.value),l=e.querySelector('[data-field="price"]'),c=e.querySelector('[data-field="margin"]'),u=e.querySelector('[data-field="mult"]');if(!n||!i){l.textContent=c.textContent=u.textContent="—";return}const d=Number(i.dataset.last),h=Number(i.dataset.settle),p=S(d)&&d>0?d:h;l.textContent=`${s("mark")}: ${S(p)?B(p,0):"—"}`,u.textContent=`× NT$${n.multiplierTwdPerPoint}/pt`;const f=(y=n.margin)==null?void 0:y.initial;S(f)&&Number.isInteger(o)&&o>0?c.textContent=`${s("paperDerivMarginHold")}: ${te(f*o,"TWD")}`:c.textContent="—"}function Be(e,t,a){const n=e.querySelector("[data-msg]");n&&(n.hidden=!t,n.textContent=t||"",n.classList.toggle("ok",!!a),n.classList.toggle("err",!!t&&!a))}async function Ot(e,t){if(!e||!(t!=null&&t.books))return;const[a,n,i]=await Promise.all([or(),lr(),cr()]),o=sr();dr(o),Ra(o,a),za(o,n),Ee(o);const l=i?structuredClone(i):null;l&&(Ra(l,a),za(l,n));const c=ur(o,l),u=e.querySelector("#paper-panel-US"),d=e.querySelector("#paper-panel-TW");if(u){let f=u.querySelector('[data-deriv-market="US"]');const m=Ba("US",t,c,{optSnap:a,txf:n});f?f.outerHTML=m:u.insertAdjacentHTML("beforeend",m)}if(d){let f=d.querySelector('[data-deriv-market="TW"]');const m=Ba("TW",t,c,{optSnap:a,txf:n});f?f.outerHTML=m:d.insertAdjacentHTML("beforeend",m)}const h=e.querySelector('[data-deriv-form="us-opt"]');if(h&&a){const f=()=>Sr(h,a);h.underlying.addEventListener("change",f),h.right.addEventListener("change",f),h.strike.addEventListener("change",()=>Rt(h)),h.qty.addEventListener("input",()=>Rt(h)),f(),h.addEventListener("submit",m=>{var k,P,C,D;m.preventDefault();const y=((k=m.submitter)==null?void 0:k.value)||"buy",g=hr({paper:t,state:o,optSnap:a,underlying:h.underlying.value,right:h.right.value,strike:Number(h.strike.value),expiry:(D=(C=(P=a.tickers.find(L=>L.ticker===h.underlying.value))==null?void 0:P.options)==null?void 0:C.paperChain)==null?void 0:D.expiration,side:y,contracts:Number(h.qty.value)});if(!g.ok){Be(h,g.error||s("paperDerivFail"),!1);return}Be(h,s("paperDerivFillOk",{px:B(g.premium,2)}),!0),Ot(e,t)})}const p=e.querySelector('[data-deriv-form="tw-fut"]');if(p&&n){const f=()=>kr(p,n);p.code.addEventListener("change",f),p.month.addEventListener("change",()=>zt(p,n)),p.qty.addEventListener("input",()=>zt(p,n)),f(),p.addEventListener("submit",m=>{var k;m.preventDefault();const y=((k=m.submitter)==null?void 0:k.value)||"buy",g=fr({paper:t,state:o,txf:n,code:p.code.value,month:p.month.value,side:y,contracts:Number(p.qty.value)});if(!g.ok){Be(p,g.error||s("paperDerivFail"),!1);return}Be(p,s("paperDerivFillOk",{px:B(g.price,0)}),!0),Ot(e,t)})}}const ue="([+\\-−]?\\d+(?:\\.\\d+)?)",kt=e=>String(e).replace(/^[+\-−]/,""),Nn=e=>/^[\-−]/.test(String(e)),jn=e=>Number(kt(e))===0;function Ue(e){return jn(e)?"持平":`${Nn(e)?"跌":"漲"} ${kt(e)}%`}function Ua(e){return jn(e)?"差不多":`${Nn(e)?"弱":"強"} ${kt(e)} 個百分點`}const _a={"週期偏防禦：提高雙均線／品質門檻":"大盤偏保守，今天挑得比較嚴：要站上兩條平均線、體質也要較好","週期偏熱：量能不足的高 RS 降權":"大盤偏熱：漲得比大盤多、但成交量跟不上的股票，排名往後放","週期偏熱：縮量上漲降權":"大盤偏熱：上漲但成交量變少的股票，排名往後放","週期偏積極：早段放量相對強度加權":"大盤偏積極：剛開始放量、又比大盤強的股票，排名往前放","週期偏積極：放寬進場節奏":"大盤偏積極，今天進場條件稍微放寬","週期偏積極：價弱量增（firm-hands）加權":"大盤偏積極：價格雖弱、但成交量變大（有人在承接）的股票，排名往前放"},Tr=[[new RegExp(`^日漲跌 ${ue}%（相對 S&P 約 ${ue}pp）$`),e=>`今天${Ue(e[1])}，比 S&P 500 ${Ua(e[2])}`],[new RegExp(`^日漲跌 ${ue}%，相對加權約 ${ue}pp$`),e=>`今天${Ue(e[1])}，比加權指數${Ua(e[2])}`],[new RegExp(`^五日約 ${ue}%$`),e=>`近 5 個交易日${Ue(e[1])}`],[new RegExp(`^一個月約 ${ue}%$`),e=>`近一個月${Ue(e[1])}`],[new RegExp(`^量比約 ${ue}×$`),e=>`成交量約是近 20 日平均的 ${kt(e[1])} 倍`],[/^站上雙均線$/,()=>"股價在近 20 日、近 50 日的平均價之上"],[/^站上 SMA(\d+)$/,e=>e[1]==="200"?"在近 200 日的長期平均價之上":`股價在近 ${e[1]} 日的平均價之上`],[/^週期偏積極：允許站上 SMA(\d+) 但低於 SMA(\d+)$/,e=>`大盤偏積極：股價只要回到近 ${e[1]} 日平均價之上就可以，還沒回到近 ${e[2]} 日平均價也收`],[/^市場週期姿態 ([a-z_]+)(?:（相位 ([a-z_]+)）)?$/,e=>e[2]?`市場心情「${Z(e[2])}」，今天用「${Z(e[1])}」的標準挑股`:`今天用「${Z(e[1])}」的標準挑股`]];function wr(e){const t=e.trim();if(!t)return"";if(_a[t])return _a[t];for(const[a,n]of Tr){const i=t.match(a);if(i)return n(i)}return t.replace(/SMA(\d+)/g,"近 $1 日平均價").replace(/(\d)pp/g,"$1 個百分點")}function Jt(e){return e?String(e).replace(/[。.]\s*$/,"").split("；").map(wr).filter(Boolean):[]}function Xt(e,t){const a=Jt(e);return a.length?`<ul class="why-list">${a.map(n=>`<li>${t(n)}</li>`).join("")}</ul>`:""}const Pr=[[/^接近漲停，追價風險高$/,e=>e?"今天大漲近 10%（美股沒有漲跌停），追高風險高":"今天漲到接近漲停（10% 上限），追高風險高"],[/^接近跌停$/,e=>e?"今天大跌近 10%（美股沒有漲跌停）":"今天跌到接近跌停（10% 下限）"],[/^異常放量，波動風險高$/,()=>"成交量是近 20 日平均的 5 倍以上，接下來可能大起大落"],[/^低於 SMA50 或近月偏弱$/,()=>"股價在近 50 日平均價之下，近一個月也在跌"],[/^短線已大漲後追價風險$/,()=>"近 5 個交易日已漲 12% 以上，現在追進風險較高"]];function xr(e,t){if(e==null)return[];const a=String(e).trim();if(!a||a==="—")return[];const n=String(t||"").toUpperCase()==="US";return a.replace(/[。.]\s*$/,"").split("；").map(i=>{const o=i.trim();if(!o)return"";for(const[c,u]of Pr)if(c.test(o))return u(n);const l=o.replace(/SMA(\d+)/g,"近 $1 日平均價");return n?l.replace(/漲停/g,"大漲近 10%").replace(/跌停/g,"大跌近 10%"):l}).filter(Boolean)}const Cr=14,Ha=/^\d{4}-\d{2}-\d{2}$/;function Lr(e=new Date){try{return new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York"}).format(e)}catch{return""}}function Ia(e){const[t,a,n]=e.split("-").map(Number);return Math.round(Date.UTC(t,a-1,n)/864e5)}function Dr(e,t,a=Cr){if(!e||typeof e.date!="string"||!Ha.test(e.date)||!Ha.test(t||""))return null;const n=Ia(e.date)-Ia(t);return!Number.isFinite(n)||n<0||n>a?null:{date:e.date,days:n,isEstimate:e.isEstimate===!0}}function qr(e,t){const[a,n,i]=e.split("-").map(Number);try{return new Intl.DateTimeFormat(t,{month:"numeric",day:"numeric",weekday:"short",timeZone:"UTC"}).format(new Date(Date.UTC(a,n-1,i)))}catch{return`${n}/${i}`}}const Er={euphoric:"defensive",late_optimism:"selective",mid_cycle:"balanced",cautious_recovery:"constructive",despondent:"aggressive",panic:"stabilize_first"};function Qt(e){if(!e)return`<span class="stance-badge stance-neutral">${r(s("dataInsufficient"))}</span>`;const t=Ls(e),a=Z(e);return`<span class="stance-badge stance-${t}">${r(a)}</span>`}function Wa(e,t){return`<div class="logic-metric" role="listitem">
    <span class="k">${r(e)}</span>
    <span class="v">${t}</span>
  </div>`}function it(e,t,{detailed:a=!1}={}){if(!t)return"";const n=t.incomplete?" incomplete":"",i=t.psychologyPhase,o=t.cycleStance,l=t.liquidityBias,c=i?Z(i):s("dataInsufficient"),u=l?Z(l):s("dataInsufficient"),d=Array.isArray(t.dataGaps)&&t.dataGaps.length?`<div class="regime-gaps">${r(s("dataGaps"))}: ${r(t.dataGaps.slice(0,5).join(", "))}${t.dataGaps.length>5?"…":""}</div>`:"",h="",p=a?`<div class="logic-metrics" role="list">
        ${Wa(s("psychologyPhase"),r(c))}
        ${Wa(s("liquidityBias"),r(u))}
      </div>
      <p class="logic-caption">${r(s("logicRegimePlain"))}</p>`:`<div class="regime-meta">
        <span>${r(s("psychologyPhase"))} <strong>${r(c)}</strong></span>
        <span>${r(s("liquidityBias"))} <strong>${r(u)}</strong></span>
      </div>`;return`<div class="regime-chip${a?" logic-regime-chip":""}${n}">
    <div class="regime-chip-top">
      <div class="label">${r(e)} · ${r(s("marketRegime"))}</div>
      ${Qt(o)}
    </div>
    ${p}
    ${h}
    ${d}
  </div>`}function Ar(e){return!e||!e.us&&!e.tw?`<p class="logic-muted">${r(s("logicNoRegime"))}</p>`:`<div class="regime-strip logic-regime-live" aria-label="${r(s("regimeToday"))}">
    ${it("US",e.us,{detailed:!0})}
    ${it("TW",e.tw,{detailed:!0})}
  </div>`}function Mr(e){return!e||!e.us&&!e.tw?"":`<div class="regime-strip" aria-label="${r(s("marketRegime"))}">
    ${it("US",e.us,{detailed:!1})}
    ${it("TW",e.tw,{detailed:!1})}
  </div>`}function ge(e,t,a){return`<section class="logic-step" id="logic-step-${e}">
    <header class="logic-step-head">
      <span class="logic-step-num" aria-hidden="true">${e}</span>
      <h3 class="logic-step-title">${r(t)}</h3>
    </header>
    <div class="logic-step-body">${a}</div>
  </section>`}function Nr(e){return`<div class="logic-table-wrap"><table class="logic-table">
    <tbody>
      ${e.map(([t,a])=>`<tr><th scope="row">${r(t)}</th><td>${a}</td></tr>`).join("")}
    </tbody>
  </table></div>`}function N(e){const t=(a,n)=>`<div><dt>${r(s(a))}</dt><dd>${r(s(n))}</dd></div>`;return`<article class="logic-rule">
    <h4 class="logic-rule-title">${r(s(`logic${e}Title`))}</h4>
    <dl class="logic-rule-dl">
      ${t("logicLblDoes",`logic${e}Does`)}
      ${t("logicLblWhen",`logic${e}When`)}
    </dl>
    <details class="logic-rule-more">
      <summary>${r(s("logicRuleMore"))}</summary>
      <dl class="logic-rule-dl">
        ${t("logicLblRefuse",`logic${e}Refuse`)}
        ${t("logicLblExample",`logic${e}Example`)}
      </dl>
    </details>
  </article>`}function jr(e){const t=e==null?void 0:e.marketRegime,a={defensive:"logicPhaseDefensive",selective:"logicPhaseSelective",balanced:"logicPhaseBalanced",constructive:"logicPhaseConstructive",aggressive:"logicPhaseAggressive",stabilize_first:"logicPhaseStabilize"},n=Object.entries(Er).map(([i,o])=>[Z(i),`${Qt(o)} <span class="logic-phase-note">${r(s(a[o]))}</span>`]);return`
    <header class="view-header">
      <h2 class="view-title">${r(s("logicTitle"))}</h2>
      <p class="logic-subtitle">${r(s("logicSubtitle"))}</p>
      <p class="logic-intro">${r(s("logicLead"))}</p>
    </header>

    <section class="logic-live section" aria-labelledby="logic-live-h">
      <h3 id="logic-live-h" class="section-title">${r(s("regimeToday"))}</h3>
      ${Ar(t)}
    </section>

    <div class="logic-pipeline">
      ${ge(1,s("logicStep1"),`
        <p class="logic-lead">${r(s("logicStep1Lead"))}</p>
        ${Nr(n)}
        <p class="logic-caption">${r(s("logicStep1Caption"))}</p>
        ${N("Sep")}
        ${N("Mood")}
        ${N("Rates")}
      `)}

      ${ge(2,s("logicStep2"),`
        <p class="logic-lead">${r(s("logicStep2Lead"))}</p>
        ${N("Bal")}
        ${N("Sel")}
        ${N("Def")}
        ${N("Agg")}
        ${N("Con")}
        ${N("Stab")}
        ${N("Vol")}
        ${N("Back")}
      `)}

      ${ge(3,s("logicStep3"),`
        <p class="logic-lead">${r(s("logicStep3Lead"))}</p>
        ${N("Xq")}
        <p class="logic-jump"><button type="button" class="logic-link-btn" data-jump="strategies">${r(s("logicOpenStrategies"))}</button></p>
      `)}

      ${ge(4,s("logicStep4"),`
        <p class="logic-lead">${r(s("logicStep4Lead"))}</p>
        ${N("Rank")}
        ${N("Hot")}
        ${N("Firm")}
        ${N("Panic")}
        ${N("Count")}
      `)}

      ${ge(5,s("logicStep5"),`
        <p class="logic-lead">${r(s("logicStep5Lead"))}</p>
        ${N("Why")}
      `)}

      ${ge(6,s("logicStep6"),`
        <p class="logic-lead">${r(s("logicStep6Lead"))}</p>
        ${N("Buy")}
        ${N("Sell")}
        <p class="logic-jump"><button type="button" class="logic-link-btn" data-jump="paper">${r(s("logicOpenPaper"))}</button></p>
      `)}
    </div>

    <p class="logic-footnote" role="note">${r(s("logicFootnote"))}</p>
  `}const Rn="./data/strategy-screener.json",Fa="jml-watchlist",Bt=new Set(["inst-sync","margin-up","earnings-steady","low-pe-small","peter-lynch","warren-buffett","michael-murphy","kenneth-fisher","mark-minervini","michael-price","benjamin-graham","james-oshaughnessy","ultra-short","ma-tangle-break","new-high-momentum","short-roc","day-up-5","pct5d-10","near-high","chip-main-force","chip-branch","chip-large-holders","gooaye-tw-semicon-chain","gooaye-tw-vol-breakout"]),Va=["大師","基本","籌碼","技術","綜合","週期"],ea={精選:"綜合",價量:"技術",財務:"基本",技術:"技術",基本:"基本",籌碼:"籌碼",大師:"大師",週期:"週期",綜合:"綜合"};function Rr(e){const t=ea[e]||e;return s(`cat${t}`,t)}function zr(e){try{return new Date(e).toLocaleString(q(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+s("taipei")}catch{return e||"—"}}function v(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(q(),{minimumFractionDigits:t,maximumFractionDigits:t})}function R(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function O(e){return e==null||Number.isNaN(e)?"—":`${e>0?"+":""}${e.toFixed(2)}%`}function Ga(e){const t=e.categoryGroup||e.category||"綜合";return ea[t]||t}function Or(e){let t=r(e);return t=t.replace(/本益比/g,()=>w("pe",s("pe"))),t=t.replace(/營益率/g,()=>w("opMargin",s("opMargin"))),t=t.replace(/毛利率/g,()=>w("grossMargin",s("grossMargin"))),t=t.replace(/外資/g,()=>w("foreignInv",s("foreignInv"))),t=t.replace(/投信/g,()=>w("trustInv",s("trustInv"))),t=t.replace(/自營商/g,()=>w("dealerInv",s("dealerInv"))),t=t.replace(/均線多頭/g,()=>w("maBull",s("maBull"))),t=t.replace(/RSI/g,()=>w("rsi",s("rsi"))),t=t.replace(/振幅/g,()=>w("amplitude",s("amplitude"))),t=t.replace(/(\d+)\s*張/g,(a,n)=>`${n}${w("zhang",s("zhang"))}`),t=t.replace(/＞\s*(\d+)\s*張/g,(a,n)=>`＞ ${n}${w("zhang",s("zhang"))}`),t}function Br(e){return e==="skip"?`<span class="xq-cond-st skip">${r(s("condSkip"))}</span>`:e==="fail"?`<span class="xq-cond-st fail">${r(s("condFail"))}</span>`:`<span class="xq-cond-st pass">${r(s("condPass"))}</span>`}function Ur(e){switch(e){case"ma-bull":return[{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)},{key:"sma5",label:"SMA5",fmt:t=>v(t.sma5)},{key:"sma10",label:"SMA10",fmt:t=>v(t.sma10)},{key:"sma20",label:"SMA20",fmt:t=>v(t.sma20)},{key:"sma60",label:"SMA60",fmt:t=>v(t.sma60)},{key:"volRatioYday",label:s("metricVolRatioYday"),fmt:t=>t.volRatioYday!=null?v(t.volRatioYday)+"×":"—"},{key:"volTodayZhang",label:s("metricVolToday"),fmt:t=>t.volTodayZhang!=null?v(t.volTodayZhang,1):t.volToday!=null?v(t.volToday,0):"—"}];case"peter-lynch":return[{key:"pe",label:w("pe",s("pe")),fmt:t=>v(t.pe,2),rawLabel:!0},{key:"revGrowth2yAvgPct",label:"2年營收成長均%",fmt:t=>t.revGrowth2yAvgPct!=null?v(t.revGrowth2yAvgPct,1)+"%":"—"},{key:"pretaxGrowth5yAvgPct",label:"5年稅前成長均%",fmt:t=>t.pretaxGrowth5yAvgPct!=null?v(t.pretaxGrowth5yAvgPct,1)+"%":"—"},{key:"debtRatioPct",label:s("metricDebt"),fmt:t=>t.debtRatioPct!=null?v(t.debtRatioPct,1)+"%":"—"},{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?v(t.avgVol5Zhang,1):"—"},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)}];case"chip-main-force":return[{key:"instNet1dZhang",label:"法人1日(張)",fmt:t=>v(t.instNet1dZhang,1)},{key:"instNet5dZhang",label:"法人5日(張)",fmt:t=>v(t.instNet5dZhang,1)},{key:"foreignNet5dZhang",label:s("foreign5d"),fmt:t=>v(t.foreignNet5dZhang,1)},{key:"trustNet5dZhang",label:s("trust5d"),fmt:t=>v(t.trustNet5dZhang,1)},{key:"dealerNet5dZhang",label:s("dealer5d"),fmt:t=>v(t.dealerNet5dZhang,1)}];case"chip-branch":return[{key:"foreignBuyStreakDays",label:"外資連買日",fmt:t=>t.foreignBuyStreakDays!=null?String(t.foreignBuyStreakDays):"—"},{key:"foreignNet1dZhang",label:s("foreign1d"),fmt:t=>v(t.foreignNet1dZhang,1),rawLabel:!0},{key:"foreignNet5dZhang",label:s("foreign5d"),fmt:t=>v(t.foreignNet5dZhang,1)},{key:"instNet5dZhang",label:"法人5日(張)",fmt:t=>v(t.instNet5dZhang,1)}];case"chip-large-holders":return[{key:"megaHolderPct",label:"大戶>100萬股%",fmt:t=>t.megaHolderPct!=null?v(t.megaHolderPct,1)+"%":"—"},{key:"largeHolderPct",label:"分級12–15%",fmt:t=>t.largeHolderPct!=null?v(t.largeHolderPct,1)+"%":"—"},{key:"megaHolderCount",label:">100萬股人數",fmt:t=>t.megaHolderCount!=null?v(t.megaHolderCount,0):"—"},{key:"major10pctCount",label:"逾10%大股東家數",fmt:t=>t.major10pctCount!=null?v(t.major10pctCount,0):"—"},{key:"tdccAsOf",label:"集保日",fmt:t=>t.tdccAsOf||"—"}];case"inst-sync":return[{key:"foreignNet1dZhang",label:s("foreign1d"),fmt:t=>v(t.foreignNet1dZhang,1),rawLabel:!0},{key:"trustNet1dZhang",label:s("trust1d"),fmt:t=>v(t.trustNet1dZhang,1),rawLabel:!0},{key:"dealerNet1dZhang",label:s("dealer1d"),fmt:t=>v(t.dealerNet1dZhang,1),rawLabel:!0},{key:"foreignNet5dZhang",label:s("foreign5d"),fmt:t=>v(t.foreignNet5dZhang,1)},{key:"trustNet5dZhang",label:s("trust5d"),fmt:t=>v(t.trustNet5dZhang,1)},{key:"dealerNet5dZhang",label:s("dealer5d"),fmt:t=>v(t.dealerNet5dZhang,1)}];case"ultra-short":return[{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)},{key:"rsi",label:w("rsi",s("rsi")),fmt:t=>v(t.rsi,2),rawLabel:!0},{key:"rsiPrev",label:"RSI昨",fmt:t=>v(t.rsiPrev,2)},{key:"ampPct",label:w("amplitude",s("amplitude")),fmt:t=>t.ampPct!=null?v(t.ampPct,2)+"%":"—",rawLabel:!0},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?v(t.avgVol5Zhang,1):"—"}];case"michael-price":return[{key:"pb",label:"P/B",fmt:t=>v(t.pb,2)},{key:"directorHoldPct",label:s("metricDirector"),fmt:t=>t.directorHoldPct!=null?v(t.directorHoldPct,1)+"%":"—"},{key:"debtRatioPct",label:s("metricDebt"),fmt:t=>t.debtRatioPct!=null?v(t.debtRatioPct,1)+"%":"—"},{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>v(t.avgVol5Zhang,1)}];case"michael-sivy":case"mark-minervini":return[{key:"pe",label:w("pe",s("pe")),fmt:t=>v(t.pe,2),rawLabel:!0},{key:"roe4qPct",label:"4季ROE合計%",fmt:t=>t.roe4qPct!=null?v(t.roe4qPct,1)+"%":"—"},{key:"debtRatioPct",label:s("metricDebt"),fmt:t=>t.debtRatioPct!=null?v(t.debtRatioPct,1)+"%":"—"},{key:"revGrowth3y",label:"3年營收成長%",fmt:t=>Array.isArray(t.revGrowth3y)?t.revGrowth3y.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>v(t.avgVol5Zhang,1)}];case"kenneth-fisher":return[{key:"revGrowth5yAvgPct",label:"5年營收成長均%",fmt:t=>t.revGrowth5yAvgPct!=null?v(t.revGrowth5yAvgPct,1)+"%":"—"},{key:"pretaxGrowth5yAvgPct",label:"5年稅前成長均%",fmt:t=>t.pretaxGrowth5yAvgPct!=null?v(t.pretaxGrowth5yAvgPct,1)+"%":"—"},{key:"debtRatioPct",label:s("metricDebt"),fmt:t=>t.debtRatioPct!=null?v(t.debtRatioPct,1)+"%":"—"},{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>v(t.avgVol5Zhang,1)}];case"michael-murphy":return[{key:"roe4qPct",label:"4季ROE合計%",fmt:t=>t.roe4qPct!=null?v(t.roe4qPct,1)+"%":"—"},{key:"opMargin1qPct",label:s("metricOpQ"),fmt:t=>t.opMargin1qPct!=null?v(t.opMargin1qPct,1)+"%":"—"},{key:"opMargin3y",label:"3年營益率%",fmt:t=>Array.isArray(t.opMargin3y)?t.opMargin3y.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"revGrowth3yAvgPct",label:"3年營收成長均%",fmt:t=>t.revGrowth3yAvgPct!=null?v(t.revGrowth3yAvgPct,1)+"%":"—"},{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)}];case"benjamin-graham":return[{key:"pe",label:w("pe",s("pe")),fmt:t=>v(t.pe,2),rawLabel:!0},{key:"pb",label:"P/B",fmt:t=>v(t.pb,2)},{key:"debtRatioPct",label:s("metricDebt"),fmt:t=>t.debtRatioPct!=null?v(t.debtRatioPct,1)+"%":"—"},{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>v(t.avgVol5Zhang,1)}];case"warren-buffett":return[{key:"roe4qPct",label:"4季ROE合計%",fmt:t=>t.roe4qPct!=null?v(t.roe4qPct,1)+"%":"—"},{key:"opMargin1qPct",label:s("metricOpQ"),fmt:t=>t.opMargin1qPct!=null?v(t.opMargin1qPct,1)+"%":"—"},{key:"debtRatioPct",label:s("metricDebt"),fmt:t=>t.debtRatioPct!=null?v(t.debtRatioPct,1)+"%":"—"},{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>v(t.avgVol5Zhang,1)}];case"james-oshaughnessy":return[{key:"pe",label:w("pe",s("pe")),fmt:t=>v(t.pe,2),rawLabel:!0},{key:"roe4qPct",label:"4季ROE合計%",fmt:t=>t.roe4qPct!=null?v(t.roe4qPct,1)+"%":"—"},{key:"roeGrowthPct",label:"ROE成長%",fmt:t=>t.roeGrowthPct!=null?v(t.roeGrowthPct,1)+"%":"—"},{key:"epsGrowthStreak",label:"EPS連季>10%",fmt:t=>t.epsGrowthStreak!=null?String(t.epsGrowthStreak):"—"},{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>v(t.avgVol5Zhang,1)}];case"margin-up":return[{key:"yoyPairs",label:"YoY配對",fmt:t=>Array.isArray(t.yoyPairs)?t.yoyPairs.join("；"):"—"},{key:"yoyOmPct",label:"YoY營益成長%",fmt:t=>Array.isArray(t.yoyOmPct)?t.yoyOmPct.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"yoyGmPct",label:"YoY毛利成長%",fmt:t=>Array.isArray(t.yoyGmPct)?t.yoyGmPct.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"opMargins",label:w("opMargin",s("opMargin")),fmt:t=>Array.isArray(t.opMargins)?t.opMargins.slice(-4).map(a=>a!=null?a+"%":"—").join(" → "):"—",rawLabel:!0},{key:"source",label:s("metricSource"),fmt:t=>t.source||"—"}];case"kostolany-cycle":return[{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)},{key:"pct5d",label:"5日%",fmt:t=>O(t.pct5d),cls:t=>R(t.pct5d)},{key:"pct1m",label:"1月%",fmt:t=>O(t.pct1m),cls:t=>R(t.pct1m)},{key:"volRatio",label:s("volRatio"),fmt:t=>t.volRatio!=null?v(t.volRatio)+"×":"—"},{key:"psychologyPhase",label:s("psychologyPhase"),fmt:t=>t.psychologyPhase?Z(t.psychologyPhase):"—"},{key:"cycleStance",label:s("cycleStance"),fmt:t=>t.cycleStance?Z(t.cycleStance):"—"},{key:"liquidityBias",label:s("liquidityBias"),fmt:t=>t.liquidityBias?Z(t.liquidityBias):"—"},{key:"tags",label:s("regimeTags"),fmt:t=>t.tags||"—"},{key:"sizeMult",label:s("sizeMult"),fmt:t=>t.sizeMult!=null?v(t.sizeMult,2)+"×":"—"}];case"ma-tangle-break":return[{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)},{key:"smaSpreadPct",label:"均線糾結%",fmt:t=>t.smaSpreadPct!=null?v(t.smaSpreadPct,2)+"%":"—"},{key:"volRatioYday",label:s("metricVolRatioYday"),fmt:t=>t.volRatioYday!=null?v(t.volRatioYday)+"×":"—"},{key:"sma5",label:"SMA5",fmt:t=>v(t.sma5)},{key:"sma20",label:"SMA20",fmt:t=>v(t.sma20)}];case"new-high-momentum":case"near-high":return[{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)},{key:"pct5d",label:"5日%",fmt:t=>O(t.pct5d),cls:t=>R(t.pct5d)},{key:"high20",label:"20日高",fmt:t=>v(t.high20)},{key:"distHigh20Pct",label:"距高%",fmt:t=>t.distHigh20Pct!=null?v(t.distHigh20Pct,2)+"%":"—"},{key:"volRatioYday",label:s("metricVolRatioYday"),fmt:t=>t.volRatioYday!=null?v(t.volRatioYday)+"×":"—"}];case"short-roc":return[{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)},{key:"roc10",label:"ROC10%",fmt:t=>t.roc10!=null?v(t.roc10,2)+"%":"—",cls:t=>R(t.roc10)},{key:"pct5d",label:"5日%",fmt:t=>O(t.pct5d),cls:t=>R(t.pct5d)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?v(t.avgVol5Zhang,1):"—"}];case"day-up-5":case"pct5d-10":return[{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)},{key:"pct5d",label:"5日%",fmt:t=>O(t.pct5d),cls:t=>R(t.pct5d)},{key:"volRatioYday",label:s("metricVolRatioYday"),fmt:t=>t.volRatioYday!=null?v(t.volRatioYday)+"×":"—"},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?v(t.avgVol5Zhang,1):"—"}];case"earnings-steady":return[{key:"yoyOmPct",label:"YoY營益成長%",fmt:t=>Array.isArray(t.yoyOmPct)?t.yoyOmPct.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"opMargins",label:w("opMargin",s("opMargin")),fmt:t=>Array.isArray(t.opMargins)?t.opMargins.slice(-4).map(a=>a!=null?a+"%":"—").join(" → "):"—",rawLabel:!0},{key:"source",label:s("metricSource"),fmt:t=>t.source||"—"}];case"low-pe-small":return[{key:"pe",label:w("pe",s("pe")),fmt:t=>v(t.pe,2),rawLabel:!0},{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"marketCapHint",label:"市值代理",fmt:t=>t.marketCapHint||"—"},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?v(t.avgVol5Zhang,1):"—"}];case"gooaye-tw-semicon-chain":case"gooaye-tw-vol-breakout":case"gooaye-us-risk-on":case"gooaye-us-fomo-filter":return[{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)},{key:"pct5d",label:"5日%",fmt:t=>O(t.pct5d),cls:t=>R(t.pct5d)},{key:"pct1m",label:"1月%",fmt:t=>O(t.pct1m),cls:t=>R(t.pct1m)},{key:"volRatio",label:s("metricVolRatioYday"),fmt:t=>t.volRatio!=null?v(t.volRatio)+"×":"—"},{key:"aboveSma50",label:"＞SMA50",fmt:t=>t.aboveSma50?"Y":"N"}];default:return[{key:"price",label:s("metricPrice"),fmt:t=>v(t.price)},{key:"dayPct",label:s("metricDayPct"),fmt:t=>O(t.dayPct),cls:t=>R(t.dayPct)}]}}function _r(e){const t=e.calibrationNotes;if(!t||typeof t!="object")return"";const a=Array.isArray(t.matchedXq)?t.matchedXq.map(l=>r(l)).join(" · "):"",n=Array.isArray(t.stillDiffers)?t.stillDiffers.map(l=>r(l)).join(" · "):"",i=t.unitsNote||t.units||"",o=[];return a&&o.push(`<span class="xq-cal-m">對齊 XQ：${a}</span>`),n&&o.push(`<span class="xq-cal-d">仍差異：${n}</span>`),i&&o.push(`<span class="xq-cal-u">${r(String(i))}</span>`),o.length?`<p class="xq-calibration" title="${s("calibTitle")}">${o.join("<br/>")}</p>`:""}function Hr(e){return`<ol class="xq-cond-list">${(e.conditions||[]).map((a,n)=>{const i=a.status||"pass";return`<li class="xq-cond ${i}">
        <span class="xq-cond-num">${n+1}</span>
        <span class="xq-cond-text">${Or(a.text)}</span>
        ${Br(i)}
      </li>`}).join("")}</ol>`}function ta(e,t){return!t||t==="ALL"?e||[]:(e||[]).filter(a=>{const n=String(a.market||"").toUpperCase();if(n===t)return!0;const i=String(a.ticker||"").toUpperCase().endsWith(".TW");return n?!1:t==="TW"?i:!i})}function Ir(e,t="TW"){const a=e.hits||[],n=ta(a,t),i=s(t==="US"?"usStock":"twStock");if(e.incomplete&&!a.length){const d=r(e.incompleteLabel||s("dataInsufficient")),h=(e.blockers||[]).map(p=>`<li>${r(p)}</li>`).join("");return`<div class="xq-incomplete" role="status">
      <div class="xq-incomplete-badge">${d}</div>
      <ul>${h}</ul>
    </div>`}if(!n.length)return`<div class="xq-empty"><p>${r(i)} · ${r(s("noHits"))}</p></div>`;const o=Ur(e.id),l=o.map(d=>`<th>${d.rawLabel?d.label:r(d.label)}</th>`).join(""),c=n.map(d=>{const h=d.metrics||{},p=o.map(f=>`<td class="num ${f.cls?f.cls(h):""}">${f.fmt(h)}</td>`).join("");return`<tr>
        <td><span class="ticker">${r(d.ticker)}</span></td>
        <td class="name-cell">${r(d.name||"")}${d.ohlcvBarDate?`<div class="xq-bar-date">K ${r(d.ohlcvBarDate)}</div>`:""}
          <button type="button" class="xq-btn xq-btn-sm xq-watch-inline" data-xq-watch="${r(d.ticker)}" data-xq-watch-name="${r(d.name||"")}">${r(s("addWatchlist"))}</button>
        </td>
        ${p}
      </tr>`}).join(""),u=n.map(d=>{const h=d.metrics||{},p=o.map(f=>{const m=f.cls?f.cls(h):"";return`<div class="xq-m"><span class="xq-ml">${f.rawLabel?f.label:r(f.label)}</span><span class="xq-mv ${m}">${f.fmt(h)}</span></div>`}).join("");return`<article class="xq-hit-card">
        <div class="xq-hit-head">
          <div>
            <div class="ticker">${r(d.ticker)}</div>
            <div class="name">${r(d.name||"")}</div>
            ${d.ohlcvBarDate?`<div class="xq-bar-date">K棒 ${r(d.ohlcvBarDate)}</div>`:""}
          </div>
          <div class="xq-hit-actions">
            <span class="badge market">${r(d.market||t)}</span>
            <button type="button" class="xq-btn xq-btn-sm" data-xq-watch="${r(d.ticker)}" data-xq-watch-name="${r(d.name||"")}">${r(s("addWatchlist"))}</button>
          </div>
        </div>
        <div class="xq-hit-metrics">${p}</div>
      </article>`}).join("");return`
    <div class="xq-market-block" data-market="${r(t)}">
      <h5 class="xq-market-title">${i}（${n.length}）</h5>
      <div class="table-wrap xq-table-wrap">
        <table class="stock-table xq-table">
          <thead><tr><th>代碼</th><th>名稱</th>${l}</tr></thead>
          <tbody>${c}</tbody>
        </table>
      </div>
      <div class="xq-mobile-cards">${u}</div>
    </div>`}function Wr(e,t,a="TW"){var d,h,p,f;const n=e.hits||[],o=ta(n,a).length,l=(e.unchecked||[]).map(m=>`<li class="xq-unchecked">${r(m)}</li>`).join(""),c=(e.notes||[]).map(m=>`<li>${r(m)}</li>`).join(""),u=!e.incomplete&&(e.blockers||[]).length?`<ul class="xq-blockers">${(e.blockers||[]).map(m=>`<li>${r(m)}</li>`).join("")}</ul>`:"";return`
    <div class="xq-panel" data-strategy-id="${r(e.id)}">
      <div class="xq-panel-head">
        <div>
          <h3 class="xq-strategy-name">${r(e.name)}</h3>
          <div class="xq-tags">
            ${(e.xqTags||[e.category]).map(m=>`<span class="xq-tag">${r(m)}</span>`).join("")}
          </div>
        </div>
        <div class="xq-hit-count" title="${s("hitTitle")}">
          <span class="xq-hit-num">${o}</span>
          <span class="xq-hit-label">${r(s("hitCount"))}</span>
        </div>
      </div>
      ${e.description?`<details class="fold-block"><summary>${r(s("strategyDetails"))}</summary><p class="xq-desc fold-p">${r(e.description)}</p></details>`:""}
      <div class="xq-meta-row">
        <span>${r(s("sessionTwse"))} ${r(t.sessionDate||"—")}</span>
        <span>${r(s("ohlcvBar"))} ${r(((d=e.ohlcvBarDates)==null?void 0:d[0])||t.ohlcvBarDate||"—")}</span>
        <span>${r(s("generated"))} ${zr(t.asOf)}</span>
        <span>${r(s("universeTw"))} ${((h=t.universe)==null?void 0:h.tw)??"—"}</span>
        <span>${r(s("universeUs"))} ${((p=t.universe)==null?void 0:p.us)??"—"}</span>
      </div>
      <h4 class="xq-sub">${r(s("conditions"))}</h4>
      ${Hr(e)}
      ${_r(e)}
      ${(f=e.incompleteFilters)!=null&&f.length?`<p class="xq-incomplete-filters">${r(s("incompleteFilters"))}${r(e.incompleteFilters.join("、"))}</p>`:""}
      ${l?`<ul class="xq-unchecked-list">${l}</ul>`:""}
      ${e.regimeSnapshot?`<div class="xq-regime-box" role="status">
        <div class="xq-regime-title">${r(s("regimeToday"))}</div>
        <div class="xq-regime-grid">
          ${["us","tw"].map(m=>{const y=e.regimeSnapshot[m];if(!y)return"";const g=y.psychologyPhase?Z(y.psychologyPhase):s("dataInsufficient"),k=y.cycleStance,P=y.liquidityBias?Z(y.liquidityBias):s("dataInsufficient"),C=Array.isArray(y.dataGaps)&&y.dataGaps.length?`<div class="xq-regime-gaps">${r(s("dataGaps"))}：${r(y.dataGaps.join(", "))}</div>`:"";return`<div class="xq-regime-card">
                <div class="xq-regime-mkt">${r(m.toUpperCase())}</div>
                <div class="xq-regime-stance">${Qt(k)}</div>
                <div class="xq-regime-metrics">
                  <div><span class="k">${r(s("psychologyPhase"))}</span><strong>${r(g)}</strong></div>
                  <div><span class="k">${r(s("liquidityBias"))}</span><strong>${r(P)}</strong></div>
                  <div><span class="k">${r(s("temperatureScore"))}</span><strong>${r(y.temperatureScore==null?s("dataInsufficient"):String(y.temperatureScore))}</strong></div>
                </div>
                ${C}
              </div>`}).join("")}
        </div>
      </div>`:""}
      ${c?`<ul class="xq-notes">${c}</ul>`:""}
      ${u}
      <div class="xq-toolbar">
        <h4 class="xq-sub">${r(s("results"))}</h4>
        <div class="xq-actions">
          <button type="button" class="xq-btn" data-xq-copy>${r(s("copyJson"))}</button>
          <button type="button" class="xq-btn" data-xq-csv>${r(s("exportCsv"))}</button>
          <a class="xq-btn xq-btn-link" href="${Rn}" download="strategy-screener.json">${r(s("exportJson"))}</a>
          <button type="button" class="xq-btn" disabled title="${r(s("backtestHint"))}">${r(s("backtestSoon"))}</button>
        </div>
      </div>
      ${e.twOnly||Bt.has(e.id)?`<div class="xq-market-tabs"><span class="xq-mkt-hint">${r(s("twOnlyHint"))}</span></div>`:`<div class="xq-market-tabs" role="group" aria-label="${r(s("hitMarket"))}">
        <button type="button" class="xq-mkt-btn${a==="TW"?" active":""}" data-xq-market="TW" aria-pressed="${a==="TW"}">${r(s("twStock"))}</button>
        <button type="button" class="xq-mkt-btn${a==="US"?" active":""}" data-xq-market="US" aria-pressed="${a==="US"}">${r(s("usStock"))}</button>
      </div>`}
      ${Ir(e,e.twOnly||Bt.has(e.id)?"TW":a)}
    </div>
  `}function Fr(e=!0){return`
    <section class="section xq-section" id="strategies">
      <h2 class="section-title">${w("strategyScreen",s("strategyScreen"))}</h2>
      <p class="view-lead-tight">${r(s("strategyLead"))}</p>
      <div id="xq-root" class="xq-root" aria-label="${r(s("strategyScreen"))}">
        ${e?`<p class="xq-loading">${r(s("strategyLoading"))}</p>`:""}
      </div>
    </section>
  `}async function Vr(e=Rn){const t=await fetch(e,{cache:"no-cache"});if(!t.ok)throw new Error(`strategy-screener ${t.status}`);return t.json()}function Gr(e,t){var L,x;const a=typeof e=="string"?document.querySelector(e):e;if(!a||!((L=t==null?void 0:t.strategies)!=null&&L.length)){a&&(a.innerHTML=`<div class="xq-empty"><p>${r(s("strategyEmpty"))}</p></div>`);return}const n=[...Va];for(const b of t.categoryOrder||[]){const $=ea[b]||b;n.includes($)||n.push($)}const i=new Map(n.map(b=>[b,[]]));for(const b of t.strategies){const $=Ga(b);i.has($)||(i.set($,[]),n.push($)),i.get($).push(b)}for(const[b,$]of i)!$.length&&Va.includes(b);let o=n.find(b=>(i.get(b)||[]).length)||n[0],l=((x=(i.get(o)||[])[0])==null?void 0:x.id)||t.strategies[0].id,c="TW";const u=(b,$)=>b.map(T=>{const E=(T.hits||[]).length,j=T.incomplete?" incomplete":"";return`<button type="button" class="xq-chip${T.id===$?" active":""}${j}" data-xq-id="${r(T.id)}" aria-pressed="${T.id===$}">
          <span class="xq-chip-name">${r(T.name)}</span>
          <span class="xq-chip-n">${T.incomplete?r(s("incomplete")):r(s("hitsTotal",{n:E}))}</span>
        </button>`}).join(""),d=()=>n.map(b=>{const $=i.get(b)||[];return $.length?`<button type="button" class="xq-tab${b===o?" active":""}" data-xq-tab="${r(b)}" role="tab" aria-selected="${b===o}">
          <span>${r(Rr(b))}</span>
          <span class="xq-tab-n">${$.length}</span>
        </button>`:""}).join(""),h=()=>t.strategies.map(b=>{const $=(b.hits||[]).length,T=b.id===l?" active":"",E=b.incomplete?" incomplete":"";return`<button type="button" class="xq-side-item${T}${E}" data-xq-id="${r(b.id)}">
          <span>${r(b.name)}</span>
          <span class="xq-side-n">${b.incomplete?r(s("incomplete")):r(s("hitsTotal",{n:$}))}</span>
        </button>`}).join(""),p=()=>{const b=i.get(o)||[],$=t.strategies.find(T=>T.id===l)||b[0]||t.strategies[0];l=$.id,a.innerHTML=`
      <div class="xq-layout">
        <aside class="xq-sidebar" aria-label="${r(s("strategyList"))}">
          <div class="xq-side-title">${r(s("navStrategies"))}</div>
          ${h()}
        </aside>
        <div class="xq-main">
          <div class="xq-tabs" role="tablist" aria-label="${r(s("strategyCat"))}">${d()}</div>
          <div class="xq-chips" aria-label="${r(s("strategyList"))}">
            <div class="xq-chip-row">${u(b,l)}</div>
          </div>
          <div class="xq-panel-host">${Wr($,t,c)}</div>
        </div>
      </div>
      <p class="xq-foot">${r((t.disclaimer||"").split("。")[0]+(t.disclaimer?"。":""))}</p>
      <div class="xq-toast" id="xq-toast" hidden role="status"></div>
    `},f=b=>{const $=t.strategies.find(E=>E.id===b);if(!$)return;l=b;const T=Ga($);T!==o&&(o=T),p()},m=b=>{const $=i.get(b)||[];$.length&&(o=b,$.some(T=>T.id===l)||(l=$[0].id),p())},y=(b,$=2200)=>{const T=a.querySelector("#xq-toast");T&&(T.hidden=!1,T.textContent=b,clearTimeout(y._t),y._t=setTimeout(()=>{T.hidden=!0},$))},g=async b=>{var $;try{if(($=navigator.clipboard)!=null&&$.writeText)return await navigator.clipboard.writeText(b),!0}catch{}try{const T=document.createElement("textarea");T.value=b,T.setAttribute("readonly",""),T.style.position="fixed",T.style.left="-9999px",T.style.top="0",document.body.appendChild(T),T.select();const E=document.execCommand("copy");return document.body.removeChild(T),E}catch{return!1}},k=(b,$,T)=>{const E=new Blob([$],{type:T});try{const j=document.createElement("a");return j.href=URL.createObjectURL(E),j.download=b,j.rel="noopener",document.body.appendChild(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(j.href),2e3),!0}catch{try{const j=`data:${T||"text/plain"};charset=utf-8,${encodeURIComponent($)}`,I=document.createElement("a");return I.href=j,I.download=b,document.body.appendChild(I),I.click(),I.remove(),!0}catch{return!1}}},P=()=>{try{const b=localStorage.getItem(Fa),$=b?JSON.parse(b):[];return Array.isArray($)?$:[]}catch{return[]}},C=b=>{try{localStorage.setItem(Fa,JSON.stringify(b.slice(0,200)))}catch{}},D=(b,$)=>{if(!b)return;const T=P();if(T.some(E=>E.ticker===b)){y(s("watchlistExists",{ticker:b}));return}T.unshift({ticker:b,name:$||b,addedAt:new Date().toISOString()}),C(T),y(s("watchlistAdded",{ticker:b}))};a.onclick=async b=>{var ka;const $=b.target,T=$&&typeof $.closest=="function"?$:$&&$.parentElement&&typeof $.parentElement.closest=="function"?$.parentElement:null;if(!T)return;const E=T.closest("[data-xq-tab]");if(E&&a.contains(E)){b.preventDefault(),m(E.getAttribute("data-xq-tab"));return}const j=T.closest("[data-xq-id]");if(j&&a.contains(j)){b.preventDefault(),f(j.getAttribute("data-xq-id"));return}const I=T.closest("[data-xq-market]");if(I&&a.contains(I)){b.preventDefault(),c=I.getAttribute("data-xq-market")||"TW",p();return}const $a=T.closest("[data-xq-copy]");if($a&&a.contains($a)){b.preventDefault();const xt=await g(JSON.stringify(t,null,2));y(s(xt?"copied":"copyFailed"));return}const Sa=T.closest("[data-xq-csv]");if(Sa&&a.contains(Sa)){b.preventDefault();const xt=((ka=a.querySelector(".xq-panel"))==null?void 0:ka.getAttribute("data-strategy-id"))||l,me=t.strategies.find(Ct=>Ct.id===xt);if(!me)return;const $s=ta(me.hits||[],me.twOnly||Bt.has(me.id)?"TW":c),Ta=Kr({...me,hits:$s});if(!Ta){y(s("noHitsExport"));return}const wa="\uFEFF"+Ta;if(k(`${me.id}-hits.csv`,wa,"text/csv;charset=utf-8"))y(s("csvDownloaded"));else{const Ct=`data:text/csv;charset=utf-8,${encodeURIComponent(wa)}`;y(s("csvBlocked"));try{window.open(Ct,"_blank")}catch{}}return}const ze=T.closest("[data-xq-watch]");ze&&a.contains(ze)&&(b.preventDefault(),D(ze.getAttribute("data-xq-watch"),ze.getAttribute("data-xq-watch-name")))},p()}function Kr(e){const t=e.hits||[];if(!t.length)return"";const a=[...new Set(t.flatMap(l=>Object.keys(l.metrics||{})))],n=["ticker","name","market","ohlcvBarDate",...a],i=l=>{const c=l==null?"":String(l);return/[",\n]/.test(c)?`"${c.replace(/"/g,'""')}"`:c},o=t.map(l=>{const c=l.metrics||{};return[l.ticker,l.name,l.market,l.ohlcvBarDate||"",...a.map(u=>{const d=c[u];return Array.isArray(d)?d.join("|"):d})].map(i).join(",")});return[n.join(","),...o].join(`
`)}async function Yr(e="#xq-root"){const t=()=>typeof e=="string"?document.querySelector(e):e;try{let a=t();if(a||(await new Promise(i=>requestAnimationFrame(i)),a=t()),!a)return console.warn("initStrategies: #xq-root missing"),{ok:!1,error:new Error("xq-root missing")};const n=await Vr();return a=t(),a?(Gr(a,n),{ok:!0,data:n}):{ok:!1,error:new Error("xq-root gone after fetch")}}catch(a){const n=t();return n&&(n.innerHTML=`<div class="xq-empty"><p>${r(s("strategyLoadError",{msg:a.message}))}</p></div>`),{ok:!1,error:a}}}function Zr(){return`
    <section class="section lookup-section" aria-label="${r(s("lookupTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${r(s("lookupTitle"))}</h2>
        <p class="view-lead">${r(s("lookupLead"))}</p>
      </header>
      <p class="lk-disclaimer lk-disclaimer-top" role="note">${r(s("lookupDisclaimer"))}</p>
      <div class="lk-market-tabs" role="tablist" aria-label="${r(s("market"))}">
        <button type="button" class="lk-tab is-active" data-lk-market="US" role="tab" aria-selected="true">${r(s("usStock"))}</button>
        <button type="button" class="lk-tab" data-lk-market="TW" role="tab" aria-selected="false">${r(s("twStock"))}</button>
      </div>
      <form class="lk-form" data-lk-form>
        <label class="lk-label" for="lk-input">${r(s("lookupInputLabel"))}</label>
        <div class="lk-row">
          <input id="lk-input" class="lk-input" name="symbol" type="text" autocomplete="off" spellcheck="false"
            placeholder="${r(s("lookupPlaceholderUs"))}" data-lk-input />
          <button type="submit" class="lk-submit">${r(s("lookupSearch"))}</button>
        </div>
        <p class="lk-hint" data-lk-hint>${r(s("lookupHintUs"))}</p>
      </form>
      <div id="lk-root" class="lk-root" aria-live="polite">
        <p class="lk-muted">${r(s("lookupIdle"))}</p>
      </div>
    </section>`}function Jr(){return`
    <section class="section options-section" aria-label="${r(s("optionsTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${r(s("optionsTitle"))}</h2>
        <p class="view-lead">${r(s("optionsLead"))}</p>
      </header>
      <p class="uo-disclaimer uo-disclaimer-top" role="note">${r(s("optionsDisclaimer"))}</p>
      <div id="uo-root" class="uo-root">
        <p class="uo-loading">${r(s("loading"))}</p>
      </div>
    </section>`}function Xr(){return`
    <section class="section earnings-section" aria-label="${r(s("earningsTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${r(s("earningsTitle"))}</h2>
        <p class="view-lead">${r(s("earningsLead"))}</p>
      </header>
      <p class="er-disclaimer er-disclaimer-top" role="note">${r(s("earningsDisclaimer"))}</p>
      <div id="er-root" class="er-root">
        <p class="er-loading">${r(s("loading"))}</p>
      </div>
    </section>`}function Qr(){return`
    <section class="section soxl-section" aria-label="${r(s("soxlTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${r(s("soxlTitle"))}</h2>
        <p class="view-lead">${r(s("soxlLead"))}</p>
      </header>
      <p class="sx-disclaimer sx-disclaimer-top" role="note">${r(s("soxlDisclaimer"))}</p>
      <div id="sx-root" class="sx-root">
        <p class="sx-loading">${r(s("loading"))}</p>
      </div>
    </section>`}function ei(){return`
    <section class="section txf-section" aria-label="${r(s("txfTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${r(s("txfTitle"))}</h2>
        <p class="view-lead">${r(s("txfLead"))}</p>
      </header>
      <p class="txf-disclaimer txf-disclaimer-top" role="note">${r(s("txfDisclaimer"))}</p>
      <div id="txf-root" class="txf-root">
        <p class="txf-loading">${r(s("loading"))}</p>
      </div>
    </section>`}const zn="./data/research-library.json",On="./covers/placeholder-book.svg",Bn="./covers/placeholder-paper.svg",Un="./covers/placeholder-podcast.svg",ti={candidate:"rl-status-candidate",deferred:"rl-status-deferred",adopted:"rl-status-adopted",rejected:"rl-status-rejected"},ai={yes:"rl-cand-yes",no:"rl-cand-no",watch:"rl-cand-watch"};function ni(e){return{candidate:s("researchStatusCandidate"),deferred:s("researchStatusDeferred"),adopted:s("researchStatusAdopted"),rejected:s("researchStatusRejected")}[e]||e}function si(e){return{yes:s("researchCandYes"),no:s("researchCandNo"),watch:s("researchCandWatch")}[e]||e}function ri(e){return e==="US"?s("usStock"):e==="TW"?s("twStock"):e==="BOTH"?s("researchMarketBoth"):e}function _n(e){return s(e==="paper"?"researchTypePaper":e==="podcast"?"researchTypePodcast":"researchTypeBook")}function Ze(e,t={}){var i;if(!e)return s("researchShelfAdjacent");const a=(i=t==null?void 0:t.shelfLabels)==null?void 0:i[e];if(a&&typeof a=="object")return Tt(a,e);const n={core_investing:"researchShelfCoreInvesting",value_investing:"researchShelfValueInvesting",business_management:"researchShelfBusiness",life_partner_wisdom:"researchShelfLifePartner",options:"researchShelfOptions",recent_reads:"researchShelfRecentReads",fi_concepts:"researchShelfFiConcepts",money_values:"researchShelfMoneyValues",investing_basics:"researchShelfInvestingBasics",asset_allocation:"researchShelfAssetAllocation",financials:"researchShelfFinancials",market_analysis:"researchShelfMarketAnalysis",econ_analysis:"researchShelfEconAnalysis",psych_randomness:"researchShelfPsych",biographies:"researchShelfBiographies",adjacent:"researchShelfAdjacent"}[e];return n?s(n):e}function ii(e={}){return(Array.isArray(e.shelves)?e.shelves:null)||["core_investing","value_investing","business_management","life_partner_wisdom","options","recent_reads","fi_concepts","money_values","investing_basics","asset_allocation","financials","market_analysis","econ_analysis","psych_randomness","biographies","adjacent"]}function Tt(e,t){if(!e||typeof e!="object")return t;const a=gt();return e[a]||e.en||e["zh-Hant"]||t}function Hn(e){return Tt(e.titleLocalized,e.title)||""}function oi(e){return Tt(e.summaryLocalized,e.summary)||""}function li(e,t){return e.coverUrl?e.coverUrl:e.cover?e.cover:e.type==="paper"?(t==null?void 0:t.defaultCoverPaper)||Bn:e.type==="podcast"?(t==null?void 0:t.defaultCoverPodcast)||Un:(t==null?void 0:t.defaultCoverBook)||On}function ci(e,t){return e.coverFallback?e.coverFallback:e.type==="paper"?(t==null?void 0:t.defaultCoverPaper)||Bn:e.type==="podcast"?(t==null?void 0:t.defaultCoverPodcast)||Un:(t==null?void 0:t.defaultCoverBook)||On}function di(e){const t=e==null?void 0:e.plainTakeawaysLocalized;if(t&&typeof t=="object"){const a=gt(),n=t[a]||t["zh-Hant"]||t.en;if(Array.isArray(n)&&n.length)return n}return Array.isArray(e==null?void 0:e.plainTakeaways)&&e.plainTakeaways.length?e.plainTakeaways:[]}function ui(e){const t=di(e);return t.length?`<div class="rl-block">
    <h4 class="rl-h">${r(s("researchTakeaways"))}</h4>
    <ul class="rl-takeaways">${t.map(a=>`<li>${r(a)}</li>`).join("")}</ul>
  </div>`:""}function pi(e){if(!Array.isArray(e)||!e.length)return"";const t=e.filter(n=>/^https?:\/\//i.test(String(n)));if(!t.length)return"";const a=t.map(n=>`<a href="${r(n)}" target="_blank" rel="noopener noreferrer">${r(n)}</a>`).join(" · ");return`<div class="rl-sources"><span class="rl-k">${r(s("researchSources"))}</span> ${a}</div>`}function hi(e,t){const a=li(e,t),n=ci(e,t),i=Hn(e)||_n(e.type);return`
    <div class="rl-cover-wrap">
      <img
        class="rl-cover"
        src="${r(a)}"
        alt="${r(i)}"
        loading="lazy"
        decoding="async"
        data-rl-fallback="${r(n)}"
      />
    </div>`}function In(e){e.querySelectorAll("img.rl-cover[data-rl-fallback]").forEach(t=>{t.addEventListener("error",()=>{const a=t.dataset.rlFallback;a&&t.getAttribute("src")!==a?t.setAttribute("src",a):t.classList.add("is-broken")})})}function Wn(e,t={}){const a=e.status||"candidate",n=e.strategyCandidate||"watch",i=e.year!=null?String(e.year):"—",o=(e.authors||[]).join(", ")||"—";return`
    <article class="rl-card" data-rl-id="${r(e.id)}" data-rl-market="${r(e.market)}" data-rl-type="${r(e.type)}" data-rl-shelf="${r(e.shelf||"adjacent")}">
      ${hi(e,t)}
      <div class="rl-card-body">
        <header class="rl-card-head">
          <div class="rl-badges">
            <span class="rl-badge rl-type">${r(_n(e.type))}</span>
            <span class="rl-badge rl-shelf">${r(Ze(e.shelf,t))}</span>
            <span class="rl-badge rl-market">${r(ri(e.market))}</span>
            <span class="rl-badge ${ti[a]||""}">${r(ni(a))}</span>
            <span class="rl-badge ${ai[n]||""}" title="${r(s("researchStrategy"))}">${r(si(n))}</span>
          </div>
          <h3 class="rl-title">${r(Hn(e))}</h3>
          <p class="rl-meta">${r(o)} · ${r(i)}</p>
        </header>
        <p class="rl-summary">${r(oi(e))}</p>
        ${ui(e)}
        ${pi(e.sources)}
      </div>
    </article>`}const Ae=12;let fi=0;const ot=new Map;function mi(e,t,a,n){return`<div class="rl-more" data-rl-more-wrap="${e}">
    <p class="rl-more-count" aria-live="polite">${r(s("researchShownOf",{shown:a,total:n}))}</p>
    <button type="button" class="rl-more-btn" data-rl-more="${e}">${r(s("researchShowMore",{n:Math.min(t,Ae)}))}</button>
  </div>`}function Se(e,t){if(!e.length)return`<div class="rl-grid"><p class="rl-empty">${r(s("researchEmpty"))}</p></div>`;const a=e.slice(0,Ae),n=a.map(o=>Wn(o,t)).join("");if(e.length<=Ae)return`<div class="rl-grid">${n}</div>`;const i=`rlb${++fi}`;return ot.set(i,{list:e,meta:t,shown:a.length}),`<div class="rl-grid" data-rl-batch="${i}">${n}</div>${mi(i,e.length-a.length,a.length,e.length)}`}function gi(e){e.querySelectorAll("[data-rl-more]").forEach(t=>{t.addEventListener("click",()=>{var p;const a=t.dataset.rlMore,n=ot.get(a),i=e.querySelector(`[data-rl-batch="${a}"]`),o=e.querySelector(`[data-rl-more-wrap="${a}"]`);if(!n||!i||!o)return;const l=n.list.slice(n.shown,n.shown+Ae),c=document.createElement("div");c.innerHTML=l.map(f=>Wn(f,n.meta)).join("");const u=[...c.children];u.forEach(f=>{i.appendChild(f),In(f)}),n.shown+=l.length;const d=n.list.length-n.shown,h=(p=u[0])==null?void 0:p.querySelector(".rl-title");h&&(h.setAttribute("tabindex","-1"),h.focus({preventScroll:!0})),d<=0?(o.remove(),ot.delete(a)):(o.querySelector(".rl-more-count").textContent=s("researchShownOf",{shown:n.shown,total:n.list.length}),t.textContent=s("researchShowMore",{n:Math.min(d,Ae)}))})})}function vi(e=!0){return`
    <section class="section research-section" aria-labelledby="research-heading">
      <header class="view-header view-header-tight">
        <h2 class="view-title" id="research-heading">${r(s("researchTitle"))}</h2>
        <p class="view-lead view-lead-tight">${r(s("researchLead"))}</p>
      </header>
      <p class="rl-banner" role="note">${r(s("researchMathGateBanner"))}</p>
      <div id="rl-root" class="rl-root" data-placeholder="${e?"1":"0"}">
        <p class="rl-loading">${r(s("loading"))}</p>
      </div>
    </section>`}function Je(e,{market:t,type:a,shelf:n,status:i,candidate:o}){return e.filter(l=>a&&a!=="all"&&l.type!==a||n&&n!=="all"&&(l.shelf||"adjacent")!==n||i&&i!=="all"&&(l.status||"candidate")!==i||o&&o!=="all"&&(l.strategyCandidate||"watch")!==o?!1:!t||t==="all"?!0:t==="US"?l.market==="US"||l.market==="BOTH":t==="TW"?l.market==="TW"||l.market==="BOTH":!0)}function yi(e){var a,n,i;const t=(a=e==null?void 0:e.meta)==null?void 0:a.mathGateLocalized;return t&&typeof t=="object"?Tt(t,(n=e==null?void 0:e.meta)==null?void 0:n.mathGate)||s("researchMathGateBanner"):((i=e==null?void 0:e.meta)==null?void 0:i.mathGate)||s("researchMathGateBanner")}const wt=[{id:"book",titleKey:"researchCatBooks",type:"book"},{id:"paper",titleKey:"researchCatPapers",type:"paper"},{id:"podcast",titleKey:"researchCatPodcasts",type:"podcast"},{id:"us",titleKey:"researchCatUs",market:"US"},{id:"tw",titleKey:"researchCatTw",market:"TW"},{id:"candidate",titleKey:"researchCatCandidate",status:"candidate"},{id:"watch",titleKey:"researchCatWatch",candidate:"watch"}],Ka={menu:"menu",all:"menu",index:"menu",book:"book",books:"book",paper:"paper",papers:"paper",podcast:"podcast",podcasts:"podcast",us:"us",tw:"tw",candidate:"candidate",watch:"watch",watching:"watch"};let Ut=null,_t=null,se={category:"menu",market:"all",type:"all",shelf:"all",status:"all",candidate:"all"};function aa(e){if(e==null||e==="")return"menu";const a=String(e).trim().toLowerCase();return Ka[a]?Ka[a]:wt.some(n=>n.id===a)?a:"menu"}function na(e,t){const a=wt.find(n=>n.id===t);return e.category=a?t:"menu",e.market="all",e.type="all",e.shelf="all",e.status="all",e.candidate="all",a&&(a.type&&(e.type=a.type),a.market&&(e.market=a.market),a.status&&(e.status=a.status),a.candidate&&(e.candidate=a.candidate)),e}function bi(e,t){return Je(e,{market:t.market||"all",type:t.type||"all",shelf:"all",status:t.status||"all",candidate:t.candidate||"all"}).length}function $i(e){return!e||e.category==="menu"?"#research":e.shelf&&e.shelf!=="all"?`#research/shelf/${encodeURIComponent(e.shelf)}`:`#research/${e.category}`}function Fn(e){const t=$i(e);location.hash!==t&&history.replaceState(null,"",t)}function Ya(e){return[{id:"menu",label:s("researchCatMenu")},...wt.map(a=>({id:a.id,label:s(a.titleKey)}))].map(a=>`<button type="button" class="rl-tab${a.id===e.category?" is-active":""}" data-rl-cat="${r(a.id)}" role="tab" aria-selected="${a.id===e.category}">${r(a.label)}</button>`).join("")}function Si(e){const t=wt.map(a=>{const n=bi(e,a);return`
      <button type="button" class="rl-menu-card" data-rl-cat="${r(a.id)}">
        <h3 class="rl-menu-title">${r(s(a.titleKey))}</h3>
        <p class="rl-menu-count">${n}</p>
        <span class="rl-menu-cta">${r(s("researchOpenCategory"))}</span>
      </button>`}).join("");return`
    <div class="rl-menu" role="group" aria-label="${r(s("researchCategories"))}">
      <p class="rl-menu-lead">${r(s("researchMenuLead"))}</p>
      <div class="rl-menu-grid">${t}</div>
    </div>`}function ye(e,t,a,{syncUrl:n=!0}={}){const i=Array.isArray(t==null?void 0:t.items)?t.items:[],o=(t==null?void 0:t.meta)||{},l=ii(o);if(n&&Fn(a),a.category==="menu"){e.innerHTML=`
      <div class="rl-tabs-wrap">
        <div class="rl-tabs" role="tablist" aria-label="${r(s("researchCategories"))}">
          ${Ya(a)}
        </div>
      </div>
      ${Si(i)}`,Za(e,t,a);return}ot.clear();const c=Je(i,a),u=c.filter(x=>x.type==="book"),d=c.filter(x=>x.type==="paper"),h=c.filter(x=>x.type==="podcast"),p=o.mathGate?`<p class="rl-meta-line">${r(yi(t))}</p>`:"",f=[`<button type="button" class="rl-filter rl-shelf-chip${a.shelf==="all"?" is-active":""}" data-rl-shelf="all">${r(s("researchFilterAll"))}</button>`,...l.map(x=>{const b=Je(i,{...a,shelf:x}).length;return b?`<button type="button" class="rl-filter rl-shelf-chip${a.shelf===x?" is-active":""}" data-rl-shelf="${r(x)}">${r(Ze(x,o))} <span class="rl-chip-count">${b}</span></button>`:""})].join(""),m=[["all",s("researchFilterAll")],["candidate",s("researchStatusCandidate")],["deferred",s("researchStatusDeferred")],["adopted",s("researchStatusAdopted")],["rejected",s("researchStatusRejected")]].map(([x,b])=>{const $=Je(i,{...a,status:x==="all"?"all":x}).length;return x!=="all"&&!i.some(T=>(T.status||"candidate")===x)?"":`<button type="button" class="rl-filter${a.status===x?" is-active":""}" data-rl-status="${x}">${r(b)}${x==="all"?"":` <span class="rl-chip-count">${$}</span>`}</button>`}).join("");function y(x){if(!x.length)return`<p class="rl-empty">${r(s("researchEmpty"))}</p>`;if(a.shelf&&a.shelf!=="all")return Se(x,o);const b=l.filter($=>x.some(T=>(T.shelf||"adjacent")===$));return b.length?b.map($=>{const T=x.filter(E=>(E.shelf||"adjacent")===$);return`<section class="rl-shelf-group" data-shelf="${r($)}" aria-label="${r(Ze($,o))}">
          <h4 class="rl-shelf-title">${r(Ze($,o))} <span class="rl-list-count">(${T.length})</span></h4>
          ${Se(T,o)}
        </section>`}).join(""):Se(x,o)}const g=a.type==="all"||a.type==="book",k=a.type==="all"||a.type==="paper",P=a.type==="all"||a.type==="podcast",C=[];g&&C.push(`<section class="rl-list" aria-label="${r(s("researchTypeBook"))}">
        <h3 class="rl-list-title">${r(s("researchTypeBook"))} <span class="rl-list-count">(${u.length})</span></h3>
        ${y(u)}
      </section>`),k&&C.push(`<section class="rl-list" aria-label="${r(s("researchTypePaper"))}">
        <h3 class="rl-list-title">${r(s("researchTypePaper"))} <span class="rl-list-count">(${d.length})</span></h3>
        ${Se(d,o)}
      </section>`),P&&C.push(`<section class="rl-list" aria-label="${r(s("researchTypePodcast"))}">
        <h3 class="rl-list-title">${r(s("researchTypePodcast"))} <span class="rl-list-count">(${h.length})</span></h3>
        ${Se(h,o)}
      </section>`);const D=a.category==="us"||a.category==="tw"?"":`<div class="rl-filter-group" role="group" aria-label="${r(s("market"))}">
        <button type="button" class="rl-filter${a.market==="all"?" is-active":""}" data-rl-market="all">${r(s("researchFilterAll"))}</button>
        <button type="button" class="rl-filter${a.market==="US"?" is-active":""}" data-rl-market="US">${r(s("usStock"))}</button>
        <button type="button" class="rl-filter${a.market==="TW"?" is-active":""}" data-rl-market="TW">${r(s("twStock"))}</button>
      </div>`,L=a.category==="candidate"||a.category==="watch"?"":`<div class="rl-filter-group" role="group" aria-label="${r(s("researchStatusFilters"))}">
        ${m}
      </div>`;e.innerHTML=`
    <div class="rl-tabs-wrap">
      <div class="rl-tabs" role="tablist" aria-label="${r(s("researchCategories"))}">
        ${Ya(a)}
      </div>
    </div>
    <div class="rl-toolbar" role="toolbar" aria-label="${r(s("researchFilters"))}">
      ${D}
      ${L}
    </div>
    <div class="rl-shelf-scroll" role="group" aria-label="${r(s("researchShelfFilters"))}">
      ${f}
    </div>
    ${p}
    <p class="rl-counts">${r(s("researchCounts",{books:u.length,papers:d.length,podcasts:h.length,total:c.length}))}</p>
    <div class="rl-lists">
      ${C.join("")}
    </div>`,In(e),gi(e),Za(e,t,a)}function Za(e,t,a){e.querySelectorAll("[data-rl-cat]").forEach(n=>{n.addEventListener("click",()=>{na(a,n.dataset.rlCat),ye(e,t,a,{syncUrl:!0})})}),e.querySelectorAll("[data-rl-market]").forEach(n=>{n.addEventListener("click",()=>{a.market=n.dataset.rlMarket,ye(e,t,a,{syncUrl:!1})})}),e.querySelectorAll("[data-rl-status]").forEach(n=>{n.addEventListener("click",()=>{a.status=n.dataset.rlStatus,ye(e,t,a,{syncUrl:!1})})}),e.querySelectorAll("[data-rl-shelf]").forEach(n=>{n.addEventListener("click",()=>{a.shelf=n.dataset.rlShelf,Fn(a),ye(e,t,a,{syncUrl:!1})})})}async function ki(e=zn){const t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function Ti(e,{syncUrl:t=!0,shelf:a=null}={}){return!Ut||!_t?{ok:!1,reason:"not-ready"}:(na(se,aa(e)),a&&(se.shelf=a),ye(Ut,_t,se,{syncUrl:t}),{ok:!0,category:se.category,state:{...se}})}async function wi(e="#rl-root",t=zn,a={}){const n=typeof e=="string"?document.querySelector(e):e;if(!n)return{ok:!1,reason:"missing-root"};Ut=n;try{const i=await ki(t);return _t=i,se={category:"menu",market:"all",type:"all",shelf:"all",status:"all",candidate:"all"},na(se,aa(a.category??"menu")),a.shelf&&(se.shelf=a.shelf),ye(n,i,se,{syncUrl:a.syncUrl!==!1}),{ok:!0,data:i}}catch(i){return n.innerHTML=`<p class="rl-error">${r(s("researchLoadError",{msg:i.message}))}</p>`,{ok:!1,error:i}}}const Pi="https://r.jina.ai/",sa="",xi=new Set(["query1.finance.yahoo.com","query2.finance.yahoo.com","mis.twse.com.tw"]),Ci=6e3,Li=1e4;function Di(e,t=sa){if(!t)return null;let a;try{const n=new URL(e);if(n.protocol!=="https:")return null;a=n.hostname}catch{return null}return xi.has(a)?`${String(t).replace(/\/+$/,"")}/?url=${encodeURIComponent(e)}`:null}function qi(e,{backupBase:t=sa,primaryTimeoutMs:a=18e3}={}){const n=Di(e,t),i=[{via:"jina",url:`${Pi}${e}`,timeoutMs:n?Math.min(a,Ci):a}];return n&&i.push({via:"backup",url:n,timeoutMs:Li}),i}async function Ei(e,{fetchText:t,parse:a,backupBase:n=sa,primaryTimeoutMs:i=18e3,onError:o,only:l}={}){const c=[];for(const u of qi(e,{backupBase:n,primaryTimeoutMs:i}))if(!(l&&!l.includes(u.via)))try{const d=await t(u.url,{timeoutMs:u.timeoutMs}),h=a(d);if(h)return{ok:!0,data:h,via:u.via,errors:c};c.push(`${u.via}: parse`)}catch(d){o&&o(d,u),c.push(`${u.via}: ${(d==null?void 0:d.message)||d}`)}return{ok:!1,data:null,via:null,errors:c}}const Ai=["https://query2.finance.yahoo.com","https://query1.finance.yahoo.com"],Mi="https://mis.twse.com.tw/stock/api/getStockInfo.jsp?json=1&delay=0&ex_ch=",Ni={tw:"^TWII",spx:"^GSPC",nasdaq:"^IXIC",sox:"^SOX",usdTwd:"USDTWD=X"},ji={tw:"tse_t00.tw",otc:"otc_o00.tw"},Ri=14,zi=2e4,Vn=5*6e4;let Xe=null,Ja=!1,lt=new Map,he=null,be=!1,je=!1,M=null;function Xa(e){if(!e)return null;const t=String(e).trim();if(t.startsWith("{")||t.startsWith("["))try{return JSON.parse(t)}catch{}const a=t.match(/Markdown Content:\s*(\{[\s\S]*|\[[\s\S]*)/i),n=a?a[1].trim():t,i=n.search(/[\{\[]/);if(i<0)return null;const o=n.slice(i);for(let l=o.length;l>2;l--){try{return JSON.parse(o.slice(0,l))}catch{}const c=Math.max(o.lastIndexOf("}",l-2),o.lastIndexOf("]",l-2));if(c<8)break;l=c+2}return null}async function Qa(e,{timeoutMs:t=14e3}={}){const a=typeof AbortController<"u"?new AbortController:null,n=a?setTimeout(()=>a.abort(),t):null;try{const i=await fetch(e,{signal:a==null?void 0:a.signal,headers:{Accept:"application/json,text/plain,*/*"},cache:"no-store"});if(!i.ok)throw new Error(`HTTP ${i.status}`);return await i.text()}finally{n&&clearTimeout(n)}}async function Gn(e){const t=[];try{const n=await Qa(e,{timeoutMs:1e4}),i=Xa(n);if(i)return{ok:!0,data:i,via:"direct"};t.push("direct: non-json")}catch(n){t.push(`direct: ${n.message||n}`)}const a=await Ei(e,{fetchText:Qa,parse:Xa,primaryTimeoutMs:2e4});return a.ok?{ok:!0,data:a.data,via:a.via}:(t.push(...a.errors),{ok:!1,data:null,via:null,error:t.slice(0,3).join(" · ")})}function Oi(e){return typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(e):String(e).replace(/\\/g,"\\\\").replace(/"/g,'\\"')}function Bi(e,t){const a=[];for(let n=0;n<e.length;n+=t)a.push(e.slice(n,n+t));return a}function ce(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function Y(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(q(),{minimumFractionDigits:t,maximumFractionDigits:t})}function de(e,t=2){return e==null||Number.isNaN(e)?"—":`${e>0?"+":""}${Number(e).toFixed(t)}%`}function en(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"&&e>=100?0:2;return`${t==="USD"?"$":t==="TWD"?"NT$":""}${Y(e,a)}`}function Kn(e,t){return e==null||Number.isNaN(e)?"—":`${t==="USD"?"US$":t==="TWD"?"NT$":""}${Y(e,t==="TWD"?0:2)}`}function Ht(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"?0:2,n=t==="USD"?"US$":t==="TWD"?"NT$":"",i=Y(Math.abs(e),a);return i===Y(0,a)?`${n}${i}`:`${e>0?"+":"−"}${n}${i}`}function Ui(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"&&e>=100?0:2;return`${t==="USD"?"US$":t==="TWD"?"NT$":""}${Y(e,a)}`}function Yn(e=new Date){const t=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).formatToParts(e),a=n=>{var i;return(i=t.find(o=>o.type===n))==null?void 0:i.value};return{ymd:`${a("year")}-${a("month")}-${a("day")}`,weekday:a("weekday"),hour:Number(a("hour")),minute:Number(a("minute"))}}function _i(e=Yn()){return!["Sat","Sun"].includes(e.weekday)}function ra(e=new Date){const t=Yn(e),a=t.hour*60+t.minute,n=_i(t),i=n&&a>=540&&a<=815,o=n&&(a>=1260||a<=315),l=t.weekday==="Sat"&&a<=315,c=t.weekday==="Sun"&&a>=1260;return{twOpen:i,usOpen:o||l||c,weekday:n,parts:t}}function Hi(){const{twOpen:e,usOpen:t}=ra();return e||t?zi:Vn}function Ii(e){try{return new Date(e).toLocaleString(q(),{timeZone:"Asia/Taipei",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+s("taipei")}catch{return"—"}}function Zn(e){const t=String(e||"").trim().toUpperCase();return t?/^\d{4}\.(TW|TWO)$/.test(t)?t:/^\d{4}$/.test(t)?`${t}.TW`:t.replace(/\./g,"-"):null}function Wi(e){const t=String(e||"").toUpperCase(),a=t.match(/^(\d{4})\.(TW|TWO)$/)||t.match(/^(\d{4})$/);if(!a)return null;const n=a[1];return/\.TWO$/.test(t)?`otc_${n}.tw`:`tse_${n}.tw`}function Fi(e,t){!e||(t==null?void 0:t.price)==null||Number.isNaN(t.price)||lt.set(e,{...t})}function Vi(e){var n,i;const t=(n=e==null?void 0:e.spark)==null?void 0:n.result;if(!Array.isArray(t))return[];const a=[];for(const o of t){const l=o==null?void 0:o.symbol,c=((i=((o==null?void 0:o.response)||[{}])[0])==null?void 0:i.meta)||{},u=c.regularMarketPrice;if(u==null||Number.isNaN(Number(u)))continue;const d=c.chartPreviousClose??c.previousClose??null;let h=null,p=null;d!=null&&d!==0&&(p=Number(u)-Number(d),h=p/Number(d)*100);const f=typeof c.regularMarketTime=="number"?c.regularMarketTime*(c.regularMarketTime<1e12?1e3:1):null;a.push({symbol:l,price:Number(u),prev:d!=null?Number(d):null,change:p,changePct:h,currency:c.currency||null,asOfMs:f,source:"yahoo-spark"})}return a}async function Gi(e){const t=[...new Set(e.filter(Boolean))];if(!t.length)return{ok:!0,quotes:[],via:null};const a=[];let n=null,i=!1,o=null;for(const l of Bi(t,Ri)){const c=`/v7/finance/spark?symbols=${encodeURIComponent(l.join(","))}&range=1d&interval=5m`;let u=null;for(const d of Ai){const h=await Gn(`${d}${c}`);if(h.ok){u=h;break}o=h.error}u!=null&&u.ok&&(i=!0,n=u.via,a.push(...Vi(u.data)))}return{ok:i,quotes:a,via:n,error:i?null:o}}function qt(e){if(e==null||e===""||e==="-"||e==="—"||e==="null")return null;const t=Number(String(e).replace(/,/g,""));return Number.isFinite(t)?t:null}function Ki(e){const t=e==null?void 0:e.msgArray;if(!Array.isArray(t))return[];const a=[];for(const n of t){const i=n==null?void 0:n.c;if(!i)continue;const o=qt(n.z),l=qt(n.y);if(o==null)continue;let c=null,u=null;l!=null&&l!==0&&(u=o-l,c=u/l*100);const d=n.ex==="otc"?"otc":"tse";let h;i==="t00"?h="__MIS_TWII":i==="o00"?h="__MIS_OTC":h=`${i}.${d==="otc"?"TWO":"TW"}`;const p=qt(n.tlong),f=p==null?null:p<1e12?p*1e3:p;a.push({symbol:h,price:o,prev:l,change:u,changePct:c,currency:"TWD",asOfMs:f,source:"twse-mis",misCode:i,misEx:d,misField:"z"})}return a}async function Yi(e){const t=[...new Set(e.filter(Boolean))];if(!t.length)return{ok:!0,quotes:[],via:null};const a=`${Mi}${t.join("|")}`,n=await Gn(a);return n.ok?{ok:!0,quotes:Ki(n.data),via:n.via}:{ok:!1,quotes:[],via:null,error:n.error}}function Zi(e){const t=new Set(Object.values(Ni));t.add("SOXL");const a=new Set(Object.values(ji));return e.querySelectorAll("[data-lq-sym]").forEach(n=>{if(n.hasAttribute("data-lq-frozen"))return;const i=n.getAttribute("data-lq-sym"),o=Zn(i);o&&t.add(o);const l=Wi(i);l&&a.add(l)}),{yahoo:[...t],mis:[...a]}}function ct(e,t){if(!e)return;e.classList.remove("up","down","flat","lk-up","lk-down","lk-flat","sx-up","sx-down","sx-flat");const a=ce(t);e.classList.add(a)}function Ji(e){e&&(e.classList.remove("lq-flash"),e.offsetWidth,e.classList.add("lq-flash"),window.setTimeout(()=>{e.classList.remove("lq-flash")},700))}function A(e,t,{flash:a=!1}={}){e&&e.textContent!==t&&(e.textContent=t,a&&Ji(e))}function Xi(e=Date.now()){try{return new Date(e).toLocaleTimeString("en-GB",{timeZone:"Asia/Taipei",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return"—"}}const Qi=new Set(["spx","nasdaq","sox","dji"]);function ve(e,t,a,n){const i=e.querySelectorAll(`[data-lq-key="${t}"]`);if(!i.length||!a||a.price==null)return;const o=t==="usdTwd"?3:2;i.forEach(l=>{l.classList.remove("incomplete");const c=l.querySelector("[data-lq-field='value'], .value");let u=l.querySelector("[data-lq-field='dayPct'], .pct");if(t==="usdTwd"){const h=n&&n.taipeiClose!=null&&Number.isFinite(Number(n.taipeiClose));if(c&&(h?A(c,Y(n.taipeiClose,o),{flash:!1}):A(c,Y(a.price,o),{flash:!0})),u){const p=h?Y(n.taipeiClose,3):"—";u.className="pct flat",u.style.fontSize="0.7rem";const f=n!=null&&n.taipeiDate?` ${n.taipeiDate}`:"";u.textContent=`${s("taipeiClose")}${f} ${p} · Yahoo ${Y(a.price,3)}`}return}if(t==="otc"){const h=l.getAttribute("data-lq-tpex-close"),p=h!=null&&h!==""?Number(h):null,f=Number.isFinite(p),m=a.misField==="z"&&a.price!=null,y=ra().twOpen;if(f&&!(y&&m)){c&&A(c,Y(p,2),{flash:!1});const g=l.querySelector("[data-lq-field='date']"),k=l.getAttribute("data-lq-tpex-date")||"";g&&k&&(g.textContent=k);const P=l.getAttribute("data-lq-tpex-pct"),C=P!=null&&P!==""?Number(P):null;u&&Number.isFinite(C)&&(u.className=`pct ${ce(C)}`,u.setAttribute("data-lq-field","dayPct"),A(u,de(C),{flash:!1}));return}}A(c,Y(a.price,o),{flash:!0});const d=l.querySelector("[data-lq-field='date']");if(d&&a.asOfMs)try{const h=Qi.has(t)?"America/New_York":"Asia/Taipei",p=new Date(a.asOfMs).toLocaleDateString("en-US",{timeZone:h,month:"2-digit",day:"2-digit"});d.textContent=p}catch{}a.changePct!=null&&(u||(u=document.createElement("div"),u.className="pct",u.setAttribute("data-lq-field","dayPct"),l.appendChild(u)),u.className=`pct ${ce(a.changePct)}`,u.setAttribute("data-lq-field","dayPct"),A(u,de(a.changePct),{flash:!0}))})}function eo(e,t,a){if(!a||a.price==null)return;const n=a.currency||(/\.(TW|TWO)$/i.test(t)?"TWD":"USD");e.querySelectorAll(`[data-lq-sym="${Oi(t)}"]`).forEach(o=>{const l=o.getAttribute("data-lq");if(l==="soxl")return;if(l==="pos"){to(o,a,n);return}const c=o.querySelectorAll("[data-lq-field='price']"),u=o.querySelectorAll("[data-lq-field='dayPct']");if(c.length||u.length){c.forEach(p=>A(p,en(a.price,n),{flash:!0})),u.forEach(p=>{ct(p,a.changePct),A(p,de(a.changePct),{flash:!0})});return}const d=o.querySelector(".price"),h=o.querySelector(".day-pct");d&&A(d,en(a.price,n),{flash:!0}),h&&(ct(h,a.changePct),A(h,de(a.changePct),{flash:!0}))})}function to(e,t,a){const n=Number(e.getAttribute("data-lq-qty")),i=Number(e.getAttribute("data-lq-avg")),o=e.getAttribute("data-lq-ccy")||a,l=t.price,c=t.changePct,u=e.querySelectorAll("td");if(!(u.length<10)){if(A(u[2],Ui(l,o),{flash:!0}),Number.isFinite(n)){const d=l*n;A(u[3],Kn(d,o));const h=c!=null&&Number.isFinite(c)?l*n*c/100:null;if(u[4].className=`num ${ce(h)}`,A(u[4],h==null?"—":Ht(h,o)),Number.isFinite(i)){const p=(l-i)*n,f=i?(l-i)/i*100:0;u[6].className=`num ${ce(p)}`,A(u[6],Ht(p,o)),u[7].className=`num ${ce(f)}`,A(u[7],de(f))}}u[5].className=`num ${ce(c)}`,A(u[5],de(c),{flash:!0}),e.setAttribute("data-lq-mark",String(l)),c!=null&&e.setAttribute("data-lq-daypct",String(c))}}function ao(e){e.querySelectorAll("[data-lq-book]").forEach(t=>{const a=t.getAttribute("data-lq-book"),n=Number(t.getAttribute("data-lq-cash")),i=Number(t.getAttribute("data-lq-start")),o=t.getAttribute("data-lq-ccy")||(a==="TW"?"TWD":"USD");if(!Number.isFinite(n))return;let l=0;t.querySelectorAll(".pos-row[data-lq-sym]").forEach(y=>{const g=Number(y.getAttribute("data-lq-qty")),k=Number(y.getAttribute("data-lq-mark"));Number.isFinite(g)&&Number.isFinite(k)&&(l+=g*k)});const c=l;t.querySelectorAll(".pos-row[data-lq-sym]").forEach(y=>{const g=Number(y.getAttribute("data-lq-qty")),k=Number(y.getAttribute("data-lq-mark")),P=y.querySelectorAll("td");if(P.length>=11&&Number.isFinite(g)&&Number.isFinite(k)&&c>0){const C=k*g/c*100;A(P[10],`${C.toFixed(2)}%`)}});const u=n+l,d=Number.isFinite(i)?u-i:null,h=Number.isFinite(i)&&i!==0?(u-i)/i*100:null,p=t.querySelector("[data-lq-kpi='equity']"),f=t.querySelector("[data-lq-kpi='pnl']"),m=t.querySelector("[data-lq-kpi='pnlPct']");p&&A(p,Kn(u,o)),f&&d!=null&&(ct(f,d),A(f,Ht(d,o))),m&&h!=null&&(ct(m,h),A(m,de(h)))})}function no(e,t){if(!t||t.price==null)return;const a=e.querySelector("#sx-root .sx-price"),n=e.querySelector("#sx-root .sx-chg"),i=e.querySelector("#sx-root .sx-chgp"),o=e.querySelector("#sx-root .sx-price-row"),l=e.querySelector("#sx-root .sx-session");if(a&&A(a,`$${Y(t.price,2)}`,{flash:!0}),n)if(t.change==null||Number.isNaN(t.change))A(n,"—");else{const c=t.change>0?"+":"";A(n,`${c}${Y(t.change,2)}`)}if(i&&A(i,de(t.changePct),{flash:!0}),o){o.classList.remove("sx-up","sx-down","sx-flat");const c=ce(t.changePct??t.change);o.classList.add(c==="up"?"sx-up":c==="down"?"sx-down":"sx-flat")}if(l){const c=Ii(t.asOfMs||Date.now());A(l,`live · ${s("dataAsOf")} ${c}`)}}function so(e,t){const a=Zn(t);if(a&&e.has(a))return e.get(a);if(a&&a.endsWith(".TW")){const n=a.replace(/\.TW$/,".TWO");if(e.has(n))return e.get(n)}if(a&&a.endsWith(".TWO")){const n=a.replace(/\.TWO$/,".TW");if(e.has(n))return e.get(n)}return null}function dt(e,{ok:t,stale:a}){const n=e.querySelector("#lq-live-suffix");if(!n)return;const i=he?Xi(he):"",{twOpen:o,usOpen:l}=ra();if(!o&&!l){n.hidden=!1,n.dataset.state="closed",n.title=s("liveQuotesClosedTitle"),n.textContent=` · ${s("liveQuotesClosed")}`;return}t&&!a&&i?(n.hidden=!1,n.dataset.state="live",n.removeAttribute("title"),n.textContent=` · ${s("liveQuotesLive")} ${i}`):he?(n.hidden=!1,n.dataset.state="stale",n.title=s("liveQuotesStale"),n.textContent=i?` · ${s("liveQuotesStaleShort")} ${i}`:` · ${s("liveQuotesStaleShort")}`):t?(n.hidden=!0,n.dataset.state="pending",n.removeAttribute("title"),n.textContent=""):(n.hidden=!1,n.dataset.state="stale",n.title=s("liveQuotesStale"),n.textContent=` · ${s("liveQuotesStaleShort")}`)}function Jn(...e){const t=new Map(lt);for(const a of e)for(const n of a)!(n!=null&&n.symbol)||n.price==null||(Fi(n.symbol,n),t.set(n.symbol,lt.get(n.symbol)));if(t.has("__MIS_TWII")){const a=t.get("__MIS_TWII");t.set("^TWII",a)}return t}async function ia(){if(!M||document.visibilityState==="hidden")return;const{yahoo:e,mis:t}=Zi(M),[a,n]=await Promise.all([Gi(e),Yi(t)]),i=Jn(a.quotes||[],n.quotes||[]),o=a.ok||n.ok;o?(he=Date.now(),be=!0):be=!1,Xn(i,o)}function Xn(e,t){if(!M)return;const a=e.get("__MIS_TWII")||e.get("^TWII"),n=e.get("__MIS_OTC");ve(M,"tw",a),ve(M,"otc",n),ve(M,"spx",e.get("^GSPC")),ve(M,"nasdaq",e.get("^IXIC")),ve(M,"sox",e.get("^SOX"));const i=e.get("USDTWD=X"),o=M.querySelector("[data-lq-key='usdTwd']"),l=o==null?void 0:o.getAttribute("data-lq-taipei-close"),c=l!=null&&l!==""?Number(l):null;ve(M,"usdTwd",i,{taipeiClose:Number.isFinite(c)?c:null,taipeiDate:(o==null?void 0:o.getAttribute("data-lq-taipei-date"))||""});const u=new Set;M.querySelectorAll("[data-lq-sym]").forEach(h=>{if(h.hasAttribute("data-lq-frozen"))return;const p=h.getAttribute("data-lq-sym");if(!p||u.has(p))return;u.add(p);const f=so(e,p);f&&eo(M,p,f)}),no(M,e.get("SOXL")),ao(M);const d=he?Date.now()-he:1/0;dt(M,{ok:t,stale:!t||d>Vn})}function oa(){Xe&&(clearTimeout(Xe),Xe=null)}function la(){if(oa(),!je)return;const e=Hi();Xe=window.setTimeout(async()=>{try{await ia()}catch{be=!1,M&&dt(M,{ok:!1,stale:!0})}la()},e)}function ro(){if(je){if(document.visibilityState==="hidden"){oa();return}ia().finally(()=>la())}}async function io(e){if(Qn(),M=e,!M)return{ok:!1};je=!0,Ja||(document.addEventListener("visibilitychange",ro),Ja=!0),dt(M,{ok:!1,stale:!1});try{await ia()}catch{be=!1,dt(M,{ok:!1,stale:!0})}return la(),{ok:be,lastSuccessAt:he}}function oo(){return!je||!M||lt.size===0?!1:(Xn(Jn(),be),!0)}function Qn(){je=!1,oa(),M=null}const lo=new Set(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]);function ut(e){return[...e.querySelectorAll('[role="tab"]')].filter(t=>t.closest('[role="tablist"]')===e&&!t.disabled&&t.getAttribute("aria-disabled")!=="true"&&!t.hidden)}function ca(e){const t=ut(e);if(!t.length)return;let a=t.find(n=>n.getAttribute("aria-selected")==="true");a||(a=t[0]);for(const n of t){const i=n===a?"0":"-1";n.getAttribute("tabindex")!==i&&n.setAttribute("tabindex",i)}}function tn(e){(e||document).querySelectorAll('[role="tablist"]').forEach(ca)}function co(e,t,a,n=!1){if(!a)return null;const i=n?"ArrowUp":"ArrowLeft",o=n?"ArrowDown":"ArrowRight";return e==="Home"?0:e==="End"?a-1:e===i?(t-1+a)%a:e===o?(t+1)%a:null}function It(e){return`${e.className}|${e.getAttribute("aria-label")||""}`}function uo(e,t,a,n){var o;(((o=n.requestAnimationFrame)==null?void 0:o.bind(n))||(l=>n.setTimeout(l,16)))(()=>{let l=e.isConnected?ut(e)[a]:null;if(!l){const c=[...n.document.querySelectorAll('[role="tablist"]')].find(u=>It(u)===t&&u.getClientRects().length!==0)||[...n.document.querySelectorAll('[role="tablist"]')].find(u=>It(u)===t);l=c?ut(c)[a]:null,c&&ca(c)}l&&n.document.activeElement!==l&&l.focus({preventScroll:!1})})}let an=!1;function po(e=typeof window<"u"?window:null){if(!e||an)return;an=!0;const t=e.document;if(t.addEventListener("keydown",a=>{var p,f;if(!lo.has(a.key)||a.altKey||a.ctrlKey||a.metaKey)return;const n=(f=(p=a.target)==null?void 0:p.closest)==null?void 0:f.call(p,'[role="tab"]'),i=n==null?void 0:n.closest('[role="tablist"]');if(!n||!i)return;const o=ut(i),l=o.indexOf(n);if(l<0)return;const c=i.getAttribute("aria-orientation")==="vertical",u=co(a.key,l,o.length,c);if(u==null)return;a.preventDefault();const d=o[u],h=It(i);d.focus(),d.getAttribute("aria-selected")!=="true"&&d.click(),ca(i),uo(i,h,u,e)}),tn(t),typeof e.MutationObserver=="function"&&t.body){let a=!1;const n=()=>{a=!1,tn(t)};new e.MutationObserver(()=>{a||(a=!0,(e.requestAnimationFrame||(o=>e.setTimeout(o,16)))(n))}).observe(t.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected"]})}}const nn="./data/us-macro-calendar.json",ho=900*1e3,fo=2160*60*1e3;function mo(e=new Date){try{const t=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Taipei",weekday:"short"}).format(e);return t==="Sat"||t==="Sun"}catch{return!1}}let _e=null;function go(e){const t=e!=null&&e.eventKey?`macroEvent_${e.eventKey}`:null;if(t){const a=s(t,"");if(a&&a!==t)return a}return(e==null?void 0:e.shortName)||(e==null?void 0:e.eventName)||"—"}function vo(e,t){const a=new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(e),n=i=>{var o;return(o=a.find(l=>l.type===i))==null?void 0:o.value};return`${n("year")}-${n("month")}-${n("day")}`}function yo(e,t){try{const a=new Date(e),n=a.toLocaleDateString(q(),{timeZone:t,month:"numeric",day:"numeric",weekday:"short"}),i=a.toLocaleTimeString(q(),{timeZone:t,hour:"2-digit",minute:"2-digit",hour12:!1});return{datePart:n,timePart:i}}catch{return{datePart:"—",timePart:""}}}function bo(e){try{return new Date(e).toLocaleString(q(),{timeZone:"Asia/Taipei",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return e||"—"}}function $o(e,t){let a=null;for(const n of e)if(n.dayEt>=t){a=n.id;break}return a}function So(e,{todayEt:t,nextId:a,timeZone:n}){const i=r(go(e)),{datePart:o,timePart:l}=yo(e.scheduledAt,n),c=e.dayEt===t,u=e.id===a,d=e.dayEt<t,h=["macro-chip",e.highImpact||e.importance==="high"?"macro-chip--high":"",c?"macro-chip--today":"",u&&!c?"macro-chip--next":"",d?"macro-chip--past":""].filter(Boolean).join(" "),p=[];c?p.push(`<span class="macro-chip-tag">${r(s("macroToday"))}</span>`):u?p.push(`<span class="macro-chip-tag macro-chip-tag--next">${r(s("macroNext"))}</span>`):d&&p.push(`<span class="macro-chip-tag macro-chip-tag--past">${r(s("macroPast"))}</span>`),(e.highImpact||e.importance==="high")&&p.push(`<span class="macro-chip-tag macro-chip-tag--high">${r(s("macroHighImpact"))}</span>`);const f=[e.eventName,e.periodLabel,`${e.dayEt} ${l} ET`,e.officialUrl?"↗ official":null].filter(Boolean).join(" · "),y=`
      <span class="macro-chip-when">${l?`${r(o)} ${r(l)}`:r(o)}</span>
      <span class="macro-chip-name">${i}</span>
      ${p.length?`<span class="macro-chip-tags">${p.join("")}</span>`:""}`,g=typeof e.officialUrl=="string"&&/^https?:\/\//i.test(e.officialUrl)?e.officialUrl:null;return g?`
    <a class="${h}" href="${r(g)}" target="_blank" rel="noopener noreferrer"
       title="${r(f)}" data-event-id="${r(e.id)}">${y}
    </a>`:`
    <span class="${h}" title="${r(f)}" data-event-id="${r(e.id)}">${y}
    </span>`}function ko(e){const t=e.querySelector(".index-marquee");if(!t||t.dataset.marqueeBound==="1")return;t.dataset.marqueeBound="1";const a=()=>t.classList.add("is-paused"),n=()=>t.classList.remove("is-paused");t.addEventListener("pointerdown",a),t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointerleave",n),t.addEventListener("touchstart",a,{passive:!0}),t.addEventListener("touchend",n,{passive:!0}),t.addEventListener("touchcancel",n,{passive:!0})}function To(e,t){if(!e)return;const a=(t==null?void 0:t.timezone)||"America/New_York",n=vo(new Date,a),i=Array.isArray(t==null?void 0:t.events)?t.events:[],o=$o(i,n),l=(t==null?void 0:t.asOf)||null,c=l?Date.now()-Date.parse(l):NaN,u=!!(t!=null&&t.stale)||!Number.isNaN(c)&&c>fo&&!mo(),d=[s("macroTzEt")];l&&d.push(`${s("macroAsOf")} ${bo(l)}`);const h=r(u?[...d,s("macroStale")].join(" · "):d.join(" · "));let p=d.map(g=>`<span class="macro-meta-line">${r(g)}</span>`).join("");if(u&&(p+=`<span class="macro-meta-line macro-meta-stale">${r(s("macroStale"))}</span>`),!i.length){e.innerHTML=`
      <div class="macro-strip" role="region" aria-label="${r(s("macroTitle"))}">
        <div class="macro-strip-side">
          <span class="macro-strip-label">${r(s("macroTitle"))}</span>
          <span class="macro-strip-meta" title="${h}">${p}</span>
        </div>
        <p class="macro-strip-empty">${r(s("macroEmpty"))}</p>
      </div>`;return}const f=i.map(g=>So(g,{todayEt:n,nextId:o,timeZone:a})),m=`<div class="index-marquee-group">${f.join("")}</div>`,y=`<div class="index-marquee-group index-marquee-group--clone" aria-hidden="true" inert>${f.join("").replace(/<a /g,'<a tabindex="-1" ')}</div>`;e.innerHTML=`
    <div class="macro-strip" role="region" aria-label="${r(s("macroTitle"))}">
      <div class="macro-strip-side">
        <span class="macro-strip-label">${r(s("macroTitle"))}</span>
        <span class="macro-strip-meta" title="${h}">${p}</span>
      </div>
      <div class="index-strip index-strip--marquee macro-strip-marquee">
        <div class="index-marquee" tabindex="0">
          <div class="index-marquee-track">
            ${m}
            ${y}
          </div>
        </div>
      </div>
    </div>`,ko(e)}function wo(){return'<div id="us-macro-strip" class="us-macro-strip-host" aria-live="polite"></div>'}async function Po(e=!1){const t=e?`${nn}?t=${Date.now()}`:nn,a=await fetch(t,{cache:e?"no-store":"default"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}async function xo(e="#us-macro-strip"){const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1};const a=async i=>{try{const o=await Po(i);return To(t,o),{ok:!0,data:o}}catch(o){return t.innerHTML=`
        <div class="macro-strip macro-strip--error" role="status">
          <div class="macro-strip-side">
            <span class="macro-strip-label">${r(s("macroTitle"))}</span>
          </div>
          <p class="macro-strip-empty">${r(s("macroLoadError",{msg:o.message||String(o)}))}</p>
        </div>`,{ok:!1,error:o}}},n=await a(!1);return _e&&(window.clearInterval(_e),_e=null),_e=window.setInterval(()=>{a(!0)},ho),n}const sn="./data/tw-macro-calendar.json",Co=900*1e3,Lo=2160*60*1e3;function Do(e=new Date){try{const t=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Taipei",weekday:"short"}).format(e);return t==="Sat"||t==="Sun"}catch{return!1}}let He=null;function qo(e){const t=e!=null&&e.eventKey?`twMacroEvent_${e.eventKey}`:null;if(t){const a=s(t,"");if(a&&a!==t)return a}return(e==null?void 0:e.shortName)||(e==null?void 0:e.eventName)||"—"}function Eo(e,t){const a=new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(e),n=i=>{var o;return(o=a.find(l=>l.type===i))==null?void 0:o.value};return`${n("year")}-${n("month")}-${n("day")}`}function Ao(e,t){try{const a=new Date(e),n=a.toLocaleDateString(q(),{timeZone:t,month:"numeric",day:"numeric",weekday:"short"}),i=a.toLocaleTimeString(q(),{timeZone:t,hour:"2-digit",minute:"2-digit",hour12:!1});return{datePart:n,timePart:i}}catch{return{datePart:"—",timePart:""}}}function Mo(e){try{return new Date(e).toLocaleString(q(),{timeZone:"Asia/Taipei",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return e||"—"}}function No(e,t){let a=null;for(const n of e)if(n.dayTw>=t){a=n.id;break}return a}function jo(e,{todayTw:t,nextId:a,timeZone:n}){const i=r(qo(e)),{datePart:o,timePart:l}=Ao(e.scheduledAt,n),c=e.dayTw===t,u=e.id===a,d=e.dayTw<t,h=["macro-chip",e.highImpact||e.importance==="high"?"macro-chip--high":"",c?"macro-chip--today":"",u&&!c?"macro-chip--next":"",d?"macro-chip--past":""].filter(Boolean).join(" "),p=[];c?p.push(`<span class="macro-chip-tag">${r(s("macroToday"))}</span>`):u?p.push(`<span class="macro-chip-tag macro-chip-tag--next">${r(s("macroNext"))}</span>`):d&&p.push(`<span class="macro-chip-tag macro-chip-tag--past">${r(s("macroPast"))}</span>`),(e.highImpact||e.importance==="high")&&p.push(`<span class="macro-chip-tag macro-chip-tag--high">${r(s("macroHighImpact"))}</span>`);const f=[e.eventName,e.periodLabel,`${e.dayTw} ${l} 台北`,e.officialUrl?"↗ official":null].filter(Boolean).join(" · "),y=`
      <span class="macro-chip-when">${l?`${r(o)} ${r(l)}`:r(o)}</span>
      <span class="macro-chip-name">${i}</span>
      ${p.length?`<span class="macro-chip-tags">${p.join("")}</span>`:""}`,g=typeof e.officialUrl=="string"&&/^https?:\/\//i.test(e.officialUrl)?e.officialUrl:null;return g?`
    <a class="${h}" href="${r(g)}" target="_blank" rel="noopener noreferrer"
       title="${r(f)}" data-event-id="${r(e.id)}">${y}
    </a>`:`
    <span class="${h}" title="${r(f)}" data-event-id="${r(e.id)}">${y}
    </span>`}function Ro(e){const t=e.querySelector(".index-marquee");if(!t||t.dataset.marqueeBound==="1")return;t.dataset.marqueeBound="1";const a=()=>t.classList.add("is-paused"),n=()=>t.classList.remove("is-paused");t.addEventListener("pointerdown",a),t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointerleave",n),t.addEventListener("touchstart",a,{passive:!0}),t.addEventListener("touchend",n,{passive:!0}),t.addEventListener("touchcancel",n,{passive:!0})}function zo(e,t){if(!e)return;const a=(t==null?void 0:t.timezone)||"Asia/Taipei",n=Eo(new Date,a),i=Array.isArray(t==null?void 0:t.events)?t.events:[],o=No(i,n),l=(t==null?void 0:t.asOf)||null,c=l?Date.now()-Date.parse(l):NaN,u=!!(t!=null&&t.stale)||!Number.isNaN(c)&&c>Lo&&!Do(),d=[s("twMacroTz")];l&&d.push(`${s("macroAsOf")} ${Mo(l)}`);const h=r(u?[...d,s("macroStale")].join(" · "):d.join(" · "));let p=d.map(g=>`<span class="macro-meta-line">${r(g)}</span>`).join("");if(u&&(p+=`<span class="macro-meta-line macro-meta-stale">${r(s("macroStale"))}</span>`),!i.length){e.innerHTML=`
      <div class="macro-strip" role="region" aria-label="${r(s("twMacroTitle"))}">
        <div class="macro-strip-side">
          <span class="macro-strip-label">${r(s("twMacroTitle"))}</span>
          <span class="macro-strip-meta" title="${h}">${p}</span>
        </div>
        <p class="macro-strip-empty">${r(s("twMacroEmpty"))}</p>
      </div>`;return}const f=i.map(g=>jo(g,{todayTw:n,nextId:o,timeZone:a})),m=`<div class="index-marquee-group">${f.join("")}</div>`,y=`<div class="index-marquee-group index-marquee-group--clone" aria-hidden="true" inert>${f.join("").replace(/<a /g,'<a tabindex="-1" ')}</div>`;e.innerHTML=`
    <div class="macro-strip" role="region" aria-label="${r(s("twMacroTitle"))}">
      <div class="macro-strip-side">
        <span class="macro-strip-label">${r(s("twMacroTitle"))}</span>
        <span class="macro-strip-meta" title="${h}">${p}</span>
      </div>
      <div class="index-strip index-strip--marquee macro-strip-marquee">
        <div class="index-marquee" tabindex="0">
          <div class="index-marquee-track">
            ${m}
            ${y}
          </div>
        </div>
      </div>
    </div>`,Ro(e)}function Oo(){return'<div id="tw-macro-strip" class="tw-macro-strip-host" aria-live="polite"></div>'}async function Bo(e=!1){const t=e?`${sn}?t=${Date.now()}`:sn,a=await fetch(t,{cache:e?"no-store":"default"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}async function Uo(e="#tw-macro-strip"){const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1};const a=async i=>{try{const o=await Bo(i);return zo(t,o),{ok:!0,data:o}}catch(o){return t.innerHTML=`
        <div class="macro-strip macro-strip--error" role="status">
          <div class="macro-strip-side">
            <span class="macro-strip-label">${r(s("twMacroTitle"))}</span>
          </div>
          <p class="macro-strip-empty">${r(s("twMacroLoadError",{msg:o.message||String(o)}))}</p>
        </div>`,{ok:!1,error:o}}},n=await a(!1);return He&&(window.clearInterval(He),He=null),He=window.setInterval(()=>{a(!0)},Co),n}const es={godzilla:()=>V(()=>import("./godzilla-7ZPbYcQt.js"),__vite__mapDeps([0,1])).then(e=>({init:e.initGodzilla,root:"#gz-root"})),jensen:()=>V(()=>import("./jensen-DvEYYCqL.js"),__vite__mapDeps([2,3])).then(e=>({init:e.initJensen,root:"#jh-root"})),gooaye:()=>V(()=>import("./gooaye-CR34k_50.js"),__vite__mapDeps([4,5])).then(e=>({html:e.gooayeDetailHtml,init:e.initGooaye,root:"#gy-root"})),xiaojun:()=>V(()=>import("./xiaojun-JH5WJqwK.js"),__vite__mapDeps([6,7])).then(e=>({html:e.xiaojunDetailHtml,init:e.initXiaojun,root:"#xj-root"})),whynottv:()=>V(()=>import("./whynottv-DUWFZODV.js"),__vite__mapDeps([8,9])).then(e=>({html:e.whynottvDetailHtml,init:e.initWhynottv,root:"#wn-root"})),"zhang-junan":()=>V(()=>import("./zhang-junan-1ZGYzalo.js"),__vite__mapDeps([10,11])).then(e=>({html:e.zhangJunanDetailHtml,init:e.initZhangJunan,root:"#zj-root"}))},ts={gooaye:"gooayeLoading",xiaojun:"xiaojunLoading",whynottv:"whynottvLoading","zhang-junan":"zhangJunanLoading"},Ie=new Map;function _o(e){const t=es[e];return t?(Ie.has(e)||Ie.set(e,t().catch(a=>{throw Ie.delete(e),a})),Ie.get(e)):Promise.resolve(null)}function da(e){return`<p class="pc-show-loading" role="status">${r(s(ts[e]||"loading"))}</p>`}function Ho(e,t,a){_o(t).then(n=>{!n||Me!==t||!a.isConnected||(n.html&&(a.innerHTML=n.html()),n.init(n.root))}).catch(n=>{var l;if(console.warn(`podcast show ${t} load failed`,n),Me!==t||!a.isConnected)return;const i=Io(t),o=i&&a.querySelector(i)||a;o.innerHTML=`
        <div class="pc-show-error" role="alert">
          <p>${r(s("podcastsShowLoadFailed"))}</p>
          <button type="button" class="pc-show-retry">${r(s("lookupRetry"))}</button>
        </div>`,(l=o.querySelector(".pc-show-retry"))==null||l.addEventListener("click",()=>{Pt(e,t,{syncUrl:!1})})})}function Io(e){return e==="godzilla"?"#gz-root":e==="jensen"?"#jh-root":null}const ua=[{id:"godzilla",titleKey:"godzillaTitle",handleKey:"podcastsGodzillaHandle",blurbKey:"godzillaLead",marketKey:"godzillaUsFocus",market:"US",featured:!0},{id:"jensen",titleKey:"jensenTitle",handleKey:"jensenHandle",blurbKey:"jensenLead",marketKey:"jensenUsFocus",market:"US",featured:!0},{id:"gooaye",titleKey:"podcastsGooayeTitle",handleKey:null,blurbKey:"podcastsGooayeLead",marketKey:"podcastsGooayeMarket",market:"TW",featured:!1},{id:"xiaojun",titleKey:"podcastsXiaojunTitle",handleKey:"podcastsXiaojunHandle",blurbKey:"podcastsXiaojunLead",marketKey:"podcastsXiaojunMarket",market:"CN",featured:!1},{id:"whynottv",titleKey:"podcastsWhynottvTitle",handleKey:"podcastsWhynottvHandle",blurbKey:"podcastsWhynottvLead",marketKey:"podcastsWhynottvMarket",market:"CN",featured:!1},{id:"zhang-junan",titleKey:"podcastsZhangJunanTitle",handleKey:"podcastsZhangJunanHandle",blurbKey:"podcastsZhangJunanLead",marketKey:"podcastsZhangJunanMarket",market:"TW",featured:!1}],We={godzilla:"godzilla","godzilla-playbook":"godzilla",playbook:"godzilla",哥吉拉:"godzilla",哥吉拉心法:"godzilla",jensen:"jensen",huang:"jensen","jensen-huang":"jensen",nvidia:"jensen","jen-hsun":"jensen",etl:"jensen",黃仁勳:"jensen",黄仁勋:"jensen",gooaye:"gooaye",股癌:"gooaye",xiaojun:"xiaojun",張小珺:"xiaojun",张小珺:"xiaojun",whynottv:"whynottv",whynot:"whynottv",WhynotTV:"whynottv","zhang-junan":"zhang-junan",zhangjunan:"zhang-junan",張濬安:"zhang-junan",张浚安:"zhang-junan",menu:"menu",all:"menu",index:"menu","":"menu"},Wo=new Set(["gooaye","xiaojun","whynottv","zhang-junan"]),Fo="./data/podcast-latest.json",Vo=7;let Fe=null;function Go(){return Fe||(Fe=fetch(Fo,{cache:"no-cache"}).then(e=>e.ok?e.json():null).catch(()=>null).then(e=>(e||(Fe=null),e))),Fe}function Ko(e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e||"");return t?`${t[1]}/${t[2]}/${t[3]}`:""}function Yo(e){const t=Date.parse(`${e}T00:00:00+08:00`);if(!Number.isFinite(t))return!1;const a=(Date.now()-t)/864e5;return a>=-1&&a<=Vo}async function Zo(e){const t=await Go(),a=t==null?void 0:t.shows;a&&e.querySelectorAll("[data-pc-latest]").forEach(n=>{const i=a[n.dataset.pcLatest],o=Ko(i==null?void 0:i.latestDate);if(!i||!i.latestTitle||!o||!Number.isFinite(i.count))return;const l=i.kind==="posts",c=!l&&Yo(i.latestDate);n.innerHTML=`
      <p class="pc-menu-latest-title">${c?`<span class="pc-menu-new">${r(s("podcastsNewBadge"))}</span>`:""}${r(s(l?"podcastsLatestPost":"podcastsLatestEpisode",{title:i.latestTitle}))}</p>
      <p class="pc-menu-latest-meta">${r(s(l?"podcastsLatestMetaPosts":"podcastsLatestMeta",{date:o,n:String(i.count)}))}</p>`,n.hidden=!1})}let Me="menu",Wt=null;function pa(e){if(e==null||e==="")return"menu";const t=String(e).trim(),a=t.toLowerCase();return We[a]?We[a]:We[t]?We[t]:ua.some(n=>n.id===a)?a:"menu"}function Jo(){return`
    <article class="pc-card pc-card-featured" id="podcast-godzilla" data-podcast="godzilla">
      <header class="pc-card-head">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-featured">${r(s("podcastsFeatured"))}</span>
          <span class="pc-card-badge pc-badge-us">${r(s("godzillaUsFocus"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${r(s("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${r(s("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${r(s("godzillaTitle"))}</h3>
        <p class="pc-card-handle">${r(s("podcastsGodzillaHandle"))}</p>
        <p class="pc-card-blurb">${r(s("godzillaLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="gz-disclaimer" role="note">${r(s("godzillaDisclaimer"))}</p>
        <div id="gz-root" class="gz-root">${da("godzilla")}</div>
      </div>
    </article>`}function Xo(){return`
    <article class="pc-card pc-card-featured pc-card-jensen" id="podcast-jensen" data-podcast="jensen">
      <header class="pc-card-head pc-card-head-jensen">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-featured">${r(s("podcastsFeatured"))}</span>
          <span class="pc-card-badge pc-badge-us">${r(s("jensenUsFocus"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${r(s("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${r(s("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${r(s("jensenTitle"))}</h3>
        <p class="pc-card-handle">${r(s("jensenHandle"))}</p>
        <p class="pc-card-blurb">${r(s("jensenLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="jh-disclaimer" role="note">${r(s("jensenDisclaimer"))}</p>
        <div id="jh-root" class="jh-root">${da("jensen")}</div>
      </div>
    </article>`}function Qo(){return ua.map(e=>{const t=e.market==="TW"?"pc-badge-tw":e.market==="CN"?"pc-badge-cn":"pc-badge-us",a=e.featured?`<span class="pc-card-badge pc-badge-featured">${r(s("podcastsFeatured"))}</span>`:e.id==="gooaye"||e.id==="xiaojun"||e.id==="whynottv"||e.id==="zhang-junan"?`<span class="pc-card-badge pc-badge-library">${r(s(e.id==="gooaye"?"gooayeLibraryBadge":e.id==="xiaojun"?"xiaojunLibraryBadge":e.id==="whynottv"?"whynottvLibraryBadge":"zhangJunanLibraryBadge"))}</span>`:`<span class="pc-card-badge pc-badge-stub">${r(s("podcastsStubBadge"))}</span>`,n=e.handleKey?`<p class="pc-menu-handle">${r(s(e.handleKey))}</p>`:"";return`
      <button type="button" class="pc-menu-card" data-pc-cat="${r(e.id)}">
        <div class="pc-menu-badges">
          ${a}
          <span class="pc-card-badge ${t}">${r(s(e.marketKey))}</span>
          <span class="pc-card-badge pc-badge-candidate">${r(s("godzillaBadgeCandidate"))}</span>
        </div>
        <h3 class="pc-menu-title">${r(s(e.titleKey))}</h3>
        ${n}
        <p class="pc-menu-blurb">${r(s(e.blurbKey))}</p>
        ${Wo.has(e.id)?`<div class="pc-menu-latest" data-pc-latest="${r(e.id)}" hidden></div>`:""}
        <span class="pc-menu-cta">${r(s("podcastsOpenCategory"))}</span>
      </button>`}).join("")}function el(e){return[{id:"menu",label:s("podcastsCatMenu")},...ua.map(a=>({id:a.id,label:s(a.titleKey)}))].map(a=>`<button type="button" class="pc-tab${a.id===e?" is-active":""}" data-pc-cat="${r(a.id)}" id="pc-tab-${r(a.id)}" role="tab" aria-selected="${a.id===e}" aria-controls="pc-panel" tabindex="${a.id===e?0:-1}">${r(a.label)}</button>`).join("")}function tl(e){return e==="godzilla"?Jo():e==="jensen"?Xo():ts[e]?da(e):`
    <div class="pc-menu" role="group" aria-label="${r(s("podcastsCatMenu"))}">
      <p class="pc-menu-lead">${r(s("podcastsMenuLead"))}</p>
      <div class="pc-menu-grid">${Qo()}</div>
    </div>`}function al(e){return!e||e==="menu"?"#podcasts":`#podcasts/${e}`}function nl(e){const t=al(e);location.hash!==t&&history.replaceState(null,"",t)}function Pt(e,t,{syncUrl:a=!0}={}){const n=pa(t);Me=n,a&&nl(n),e.innerHTML=`
    <div class="pc-tabs-wrap">
      <div class="pc-tabs" role="tablist" aria-label="${r(s("podcastsCategories"))}">
        ${el(n)}
      </div>
    </div>
    <div class="pc-panel" id="pc-panel" role="tabpanel" aria-labelledby="pc-tab-${r(n)}" data-pc-panel="${r(n)}">
      ${tl(n)}
    </div>`,e.querySelectorAll("[data-pc-cat]").forEach(o=>{o.addEventListener("click",()=>{Pt(e,o.dataset.pcCat,{syncUrl:!0})})}),n==="menu"&&Zo(e);const i=e.querySelector(".pc-panel");i&&es[n]&&Ho(e,n,i)}function sl(){return`
    <section class="section podcasts-section" aria-label="${r(s("podcastsTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${r(s("podcastsTitle"))}</h2>
        <p class="view-lead">${r(s("podcastsLead"))}</p>
      </header>
      <p class="pc-disclaimer" role="note">${r(s("podcastsDisclaimer"))}</p>
      <div id="pc-root" class="pc-root"></div>
    </section>`}function rl(e,{syncUrl:t=!0}={}){return Wt?(Pt(Wt,e,{syncUrl:t}),{ok:!0,category:Me}):{ok:!1,reason:"missing-root"}}function il(e="#pc-root",t={}){const n=(typeof e=="string"?document.querySelector(e):e)||document.querySelector("#pc-root");if(!n)return{ok:!1,reason:"missing-root"};Wt=n;const i=pa(t.category??"menu");return Pt(n,i,{syncUrl:t.syncUrl!==!1}),{ok:!0,category:Me}}const ol="./data/berkshire-letters.json",as=[{id:"early",labelKey:"lettersCatEarly",blurbKey:"lettersCatEarlyBlurb"},{id:"nineties",labelKey:"lettersCat90",blurbKey:"lettersCat90Blurb"},{id:"twothousands",labelKey:"lettersCat00",blurbKey:"lettersCat00Blurb"},{id:"tens",labelKey:"lettersCat10",blurbKey:"lettersCat10Blurb"},{id:"recent",labelKey:"lettersCat20",blurbKey:"lettersCat20Blurb"},{id:"special",labelKey:"lettersCatSpecial",blurbKey:"lettersCatSpecialBlurb"}],rn={menu:"menu",early:"early",1977:"early",nineties:"nineties","1990s":"nineties",twothousands:"twothousands","2000s":"twothousands",tens:"tens","2010s":"tens",recent:"recent","2020s":"recent",special:"special"};let W=null,ne="menu",ie=null,xe=null;function Ft(e){if(e==null||e==="")return"menu";const a=String(e).trim().toLowerCase();if(rn[a])return rn[a];if(/^\d{4}$/.test(a)){const n=Number(a);if(n>=1977&&n<=1989)return"early";if(n>=1990&&n<=1999)return"nineties";if(n>=2e3&&n<=2009)return"twothousands";if(n>=2010&&n<=2019)return"tens";if(n>=2020&&n<=2025)return"recent"}return"menu"}function ll(e,t){return t==="special"?"#letters/special":t&&/^\d{4}$/.test(String(t))?`#letters/${t}`:!e||e==="menu"?"#letters":`#letters/${e}`}function ns(e){return((W==null?void 0:W.letters)||[]).filter(t=>t.category===e)}function cl(e){const a=ns(e).filter(n=>n.access!=="link-only").reduce((n,i)=>!n||i.year>n.year?i:n,null);return a?String(a.year):null}function dl(e){if(e==="special")return((W==null?void 0:W.letters)||[]).find(a=>a.access==="link-only")||null;if(e==null||!/^\d{4}$/.test(String(e)))return null;const t=Number(e);return((W==null?void 0:W.letters)||[]).find(a=>a.year===t&&a.access!=="link-only")||null}function pt(e,{syncUrl:t=!0,year:a}={}){const n=e==null||e===""?"menu":String(e).trim(),i=/^\d{4}$/.test(n)?n:null,o=n.toLowerCase()==="special",l=a!=null&&a!==""?String(a):i;if(l==="special"||o&&!i&&l==null?(ne="special",ie="special"):l&&/^\d{4}$/.test(l)?(ne=Ft(l),ie=l):(ne=Ft(n),ne==="menu"?ie=null:ne==="special"?ie="special":ie=cl(ne)),t){const c=ll(ne,ie);location.hash!==c&&history.replaceState(null,"",c)}gl()}function ul(e){return e.title?e.title:String(e.year)}function pl(e){const t=e.filter(n=>n.access!=="link-only");if(t.length<2)return"";const a=t.slice().sort((n,i)=>i.year-n.year).map(n=>{const i=String(n.year)===String(ie);return`<button type="button" class="lt-year-chip${i?" is-on":""}" data-letter-year="${n.year}" aria-pressed="${i?"true":"false"}">${n.year}</button>`}).join("");return`
    <div class="lt-year-rail" role="group" aria-label="${r(s("lettersYearRail"))}">
      ${a}
    </div>`}function hl(e){if(!e)return`<p class="lt-note">${r(s("lettersMissing"))}</p>`;const t=e.access==="read",a=s(t?"lettersReadBadge":"lettersLinkBadge"),n=t?"pc-badge-featured":"pc-badge-stub",i=t?`<ul class="lt-points">${e.bullets.map(u=>`<li>${r(u)}</li>`).join("")}</ul>`:`<p class="lt-linkonly">${r(s("lettersLinkOnlyNote"))}</p>`,o=String(e.url||"").toLowerCase().endsWith(".pdf"),l=s(o?"lettersReaderOpenPdf":"lettersReaderOpen");return`
    <article class="lt-reader" id="${e.access==="link-only"?`letter-${e.year}-special`:`letter-${e.year}`}">
      <header class="lt-reader-head">
        <span class="pc-card-badge ${n}">${r(a)}</span>
        <h3 class="lt-reader-title">${r(ul(e))}</h3>
        <p class="lt-reader-by">${r(s("lettersAuthor"))}：${r(e.author)}</p>
      </header>
      ${i}
      <div class="lt-reader-stage" role="region" aria-label="${r(s("lettersReaderRegion"))}">
        <p class="lt-reader-note">${r(s("lettersReaderNote"))}</p>
        <a class="lt-reader-open" href="${r(e.url)}" target="_blank" rel="noopener noreferrer">${r(l)}</a>
        <p class="lt-reader-src">${r(s("lettersOfficialHost"))}</p>
      </div>
    </article>`}function fl(){const e={};for(const a of(W==null?void 0:W.letters)||[])e[a.category]=(e[a.category]||0)+1;const t=as.map(a=>{const n=e[a.id]||0,i=s("lettersCountFmt").replace("{n}",String(n));return`
      <button type="button" class="pc-menu-card lt-menu-card" data-letter-cat="${a.id}">
        <span class="lt-menu-head">
          <span class="pc-menu-title">${r(s(a.labelKey))}</span>
          <span class="lt-menu-count">${r(i)}</span>
        </span>
        <span class="pc-menu-blurb">${r(s(a.blurbKey))}</span>
        <span class="pc-menu-cta">${r(s("researchOpenCategory"))}</span>
      </button>`}).join("");return`
    <div class="pc-menu" role="group">
      <p class="pc-menu-lead">${r(s("lettersMenuLead"))}</p>
      <div class="pc-menu-grid">${t}</div>
    </div>`}function ml(){const e=ns(ne),t=as.find(n=>n.id===ne),a=dl(ie);return`
    <button type="button" class="lt-back" data-letter-cat="menu">${r(s("lettersBack"))}</button>
    <h3 class="lt-cat-title">${r(s((t==null?void 0:t.labelKey)||"lettersTitle"))}</h3>
    ${pl(e)}
    ${hl(a)}`}function gl(){const e=xe==null?void 0:xe.querySelector("#lt-host");!e||!W||(e.innerHTML=ne==="menu"?fl():ml(),e.querySelectorAll("[data-letter-cat]").forEach(t=>{t.addEventListener("click",()=>pt(t.dataset.letterCat))}),e.querySelectorAll("[data-letter-year]").forEach(t=>{t.addEventListener("click",()=>pt(t.dataset.letterYear))}))}function vl(){return`
    <section class="section letters-section" aria-label="${r(s("lettersTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${r(s("lettersTitle"))}</h2>
        <p class="view-lead">${r(s("lettersLead"))}</p>
      </header>
      <p class="pc-disclaimer" role="note">${r(s("lettersDisclaimer"))}</p>
      <div id="lt-root"><div id="lt-host"></div></div>
    </section>`}async function yl(e,{category:t="menu",year:a,syncUrl:n=!1}={}){if(xe=document.querySelector(e),!!xe){if(!W){const i=await fetch(ol);if(!i.ok)throw new Error(`letters HTTP ${i.status}`);W=await i.json()}pt(t,{syncUrl:n,year:a})}}const bl="./data/manbao.json",ss=[{id:"about",labelKey:"manbaoCatAbout",blurbKey:"manbaoCatAboutBlurb",countKey:"manbaoLinksCountFmt"},{id:"public",labelKey:"manbaoCatPublic",blurbKey:"manbaoCatPublicBlurb",countKey:"manbaoPostsCountFmt"},{id:"decode",labelKey:"manbaoCatDecode",blurbKey:"manbaoCatDecodeBlurb",countKey:"manbaoPostsCountFmt"},{id:"tech",labelKey:"manbaoCatTech",blurbKey:"manbaoCatTechBlurb",countKey:"manbaoPostsCountFmt"},{id:"giants",labelKey:"manbaoCatGiants",blurbKey:"manbaoCatGiantsBlurb",countKey:"manbaoPostsCountFmt"},{id:"club",labelKey:"manbaoCatClub",blurbKey:"manbaoCatClubBlurb",countKey:"manbaoPostsCountFmt"}];function rs(e){return e?[[e.officialSite,"manny-li.com"],[e.essayIndex,"essay"],[e.proHome,"pro.manny-li.com"],[e.proJoin,"join"],[e.proPosts,"posts"]].filter(([t])=>!!t):[]}const on={menu:"menu",about:"about",public:"public",essay:"public",decode:"decode",tech:"tech",giants:"giants",club:"club"};let U=null,re="menu",Ce=null;function ha(e){if(e==null||e==="")return"menu";const a=String(e).trim().toLowerCase();return on[a]?on[a]:"menu"}function is(e){return!e||e==="menu"?"#manbao":`#manbao/${e}`}function os(e,{syncUrl:t=!0}={}){if(re=ha(e),t){const a=is(re);location.hash!==a&&history.replaceState(null,"",a)}ls()}function $l(){var a;const e={about:rs(U).length,public:((a=U==null?void 0:U.essays)==null?void 0:a.length)||0};for(const n of(U==null?void 0:U.posts)||[])e[n.category]=(e[n.category]||0)+1;const t=ss.map(n=>{const i=e[n.id]||0,o=s(n.countKey).replace("{n}",String(i));return`
      <button type="button" class="pc-menu-card lt-menu-card" data-manbao-cat="${n.id}">
        <span class="lt-menu-head">
          <span class="pc-menu-title">${r(s(n.labelKey))}</span>
          <span class="lt-menu-count">${r(o)}</span>
        </span>
        <span class="pc-menu-blurb">${r(s(n.blurbKey))}</span>
        <span class="pc-menu-cta">${r(s("researchOpenCategory"))}</span>
      </button>`}).join("");return`
    <div class="pc-menu" role="group">
      <p class="pc-menu-lead">${r(s("manbaoMenuLead"))}</p>
      <p class="lt-note">${r((U==null?void 0:U.indexNote)||"")}</p>
      <div class="pc-menu-grid">${t}</div>
    </div>`}function Sl(){const e=rs(U);return`
    <button type="button" class="lt-back" data-manbao-cat="menu">${r(s("manbaoBack"))}</button>
    <h3 class="lt-cat-title">${r(s("manbaoCatAbout"))}</h3>
    <div class="pc-list">
      ${e.map(([t,a])=>`
        <article class="pc-card">
          <header class="pc-card-head">
            <h3 class="pc-card-title">${r(a)}</h3>
          </header>
          <div class="lt-body">
            <a class="lt-official" href="${r(t)}" target="_blank" rel="noopener noreferrer">${r(s("manbaoOpen"))}</a>
          </div>
        </article>`).join("")}
    </div>`}function kl(){const e=U.essays||[];return`
    <button type="button" class="lt-back" data-manbao-cat="menu">${r(s("manbaoBack"))}</button>
    <h3 class="lt-cat-title">${r(s("manbaoCatPublic"))}</h3>
    <div class="pc-list">
      ${e.map(t=>`
        <article class="pc-card">
          <header class="pc-card-head">
            <div class="pc-card-identity">
              <span class="pc-card-badge pc-badge-featured">${r(s("manbaoPublicBadge"))}</span>
            </div>
            <h3 class="pc-card-title">${r(t.title)}</h3>
            <p class="pc-card-handle">${r(t.date)}</p>
          </header>
          <div class="lt-body">
            <ul class="lt-points">${t.summary.map(a=>`<li>${r(a)}</li>`).join("")}</ul>
            <a class="lt-official" href="${r(t.url)}" target="_blank" rel="noopener noreferrer">${r(s("manbaoOpen"))}</a>
          </div>
        </article>`).join("")}
    </div>`}function Tl(){const e=ss.find(o=>o.id===re),t=(U.posts||[]).filter(o=>o.category===re),a=new Map;for(const o of t){const l=(o.date||"").slice(0,4)||"—";a.has(l)||a.set(l,[]),a.get(l).push(o)}const i=[...a.keys()].map(o=>{const l=a.get(o).map(c=>`
        <li class="lt-pro-row">
          <a href="${r(c.url)}" target="_blank" rel="noopener noreferrer">${r(c.title)}</a>
          <span class="lt-pro-meta">${r(c.date)} · ${r(s("manbaoPaywallBadge"))}</span>
        </li>`).join("");return`<section class="lt-year"><h4>${r(o)}</h4><ul class="lt-pro-list">${l}</ul></section>`}).join("");return`
    <button type="button" class="lt-back" data-manbao-cat="menu">${r(s("manbaoBack"))}</button>
    <h3 class="lt-cat-title">${r(s((e==null?void 0:e.labelKey)||"manbaoTitle"))}</h3>
    <p class="lt-note">${r(s("manbaoPaywallBadge"))} · ${t.length}</p>
    ${i}`}function ls(){const e=Ce==null?void 0:Ce.querySelector("#mb-host");if(!e||!U)return;let t=$l();re==="about"?t=Sl():re==="public"?t=kl():re!=="menu"&&(t=Tl()),e.innerHTML=t,e.querySelectorAll("[data-manbao-cat]").forEach(a=>{a.addEventListener("click",()=>os(a.dataset.manbaoCat))})}function wl(){return`
    <section class="section manbao-section" aria-label="${r(s("manbaoTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${r(s("manbaoTitle"))}</h2>
        <p class="view-lead">${r(s("manbaoLead"))}</p>
      </header>
      <p class="pc-disclaimer" role="note">${r(s("manbaoDisclaimer"))}</p>
      <div id="mb-root"><div id="mb-host"></div></div>
    </section>`}async function Pl(e,{category:t="menu",syncUrl:a=!1}={}){if(Ce=document.querySelector(e),!!Ce){if(!U){const n=await fetch(bl);if(!n.ok)throw new Error(`manbao HTTP ${n.status}`);U=await n.json()}if(re=ha(t),a){const n=is(re);location.hash!==n&&history.replaceState(null,"",n)}ls()}}function xl(e){return String(e).replace(/[，,；;]?\s*以\s*asOf\s*為準。?$/,"").replace(/[，,；;]\s*$/,"").replace(/([^。])$/,"$1。")}const Cl="./data/latest.json",Ll="./data/usd-twd-taipei.json",Dl="./data/tw-index-closes.json",ql="./data/us-picks-earnings.json";function F(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function _(e,t=2){return e==null||Number.isNaN(e)?"—":`${e>0?"+":""}${e.toFixed(t)}%`}function Q(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(q(),{minimumFractionDigits:t,maximumFractionDigits:t})}function Re(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"&&e>=100?0:2;return`${t==="USD"?"$":t==="TWD"?"NT$":""}${Q(e,a)}`}function El(e){try{return new Date(e).toLocaleString(q(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})+s("taipei")}catch{return e}}function pe(e,t,a){const n=r(a);return`<span class="badge ${e}" title="${n}" aria-label="${n}">${r(t)}</span>`}function fa(e){const t=e.aboveSma20?pe("sma-on",`${s("chipMa20Above")}↑`,s("chipMa20AboveTip")):pe("sma-off",`${s("chipMa20Below")}↓`,s("chipMa20BelowTip")),a=e.aboveSma50?pe("sma-on",`${s("chipMa50Above")}↑`,s("chipMa50AboveTip")):pe("sma-off",`${s("chipMa50Below")}↓`,s("chipMa50BelowTip"));return t+a}function ma(e){return e!=null&&e.length?e.map(t=>{const a=String(t);return a==="A"?pe("screen",s("chipScreenA"),s("chipScreenATip")):a==="B"?pe("screen",s("chipScreenB"),s("chipScreenBTip")):a==="C"?`<span class="badge screen">${w("screenC","C")}</span>`:a==="observe"?pe("screen observe",s("observe"),s("chipObserveTip")):`<span class="badge screen">${r(a)}</span>`}).join(""):""}function Al(){return`<p class="chip-legend">${r(s("chipLegend"))}</p>`}const ln={tw:"https://www.twse.com.tw/zh/indices/taiex/mi-5min-indices.html",otc:"https://www.tpex.org.tw/zh-tw/mainboard/trading/info/daily-indices.html",spx:"https://www.spglobal.com/spdji/en/indices/equity/sp-500/",nasdaq:"https://www.nasdaq.com/market-activity/index/comp",sox:"https://www.nasdaq.com/market-activity/index/sox",usdTwd:"https://www.cbc.gov.tw/tw/lp-645-1.html"};function Ml(e){var i,o,l,c,u;const t=[],a=(d,h,p)=>{if(!p)return;const f=p.incomplete,m=p.value!=null?Q(p.value,2):"—",y=p.date&&/^\d{4}-\d{2}-\d{2}$/.test(p.date)?`<span class="asof-tag" data-lq-field="date">${p.date.slice(5,7)}/${p.date.slice(8,10)}</span>`:"",g=p.dayPct!=null?`<div data-lq-field="dayPct" class="pct ${F(p.dayPct)}">${_(p.dayPct)}</div>`:"",k=p.session==="intraday"?` · ${w("intraday",s("intraday"))}`:"",P=ln[d],C=[p.name||d,p.date?`${s("dataAsOf")} ${p.date}${p.stale?"（上次成功值）":""}`:null,p.source||null,"official ↗"].filter(Boolean).join(" · "),D=P?`title="${r(C)}"`:"",L=d==="otc"&&p.value!=null?` data-lq-tpex-close="${r(String(p.value))}" data-lq-tpex-date="${p.date&&/^\d{4}-\d{2}-\d{2}$/.test(p.date)?`${p.date.slice(5,7)}/${p.date.slice(8,10)}`:""}" data-lq-tpex-pct="${p.dayPct!=null?r(String(p.dayPct)):""}"`:"",x=`
        <div class="label">${h}${k}${y}</div>
        <div class="value" data-lq-field="value">${m}</div>
        ${g}`;P?t.push(`
      <a class="index-chip ${f&&p.value==null?"incomplete":""}" data-lq="index" data-lq-key="${r(d)}"${L} href="${r(P)}"
         target="_blank" rel="noopener noreferrer" ${D}>${x}
      </a>`):t.push(`
      <div class="index-chip ${f?"incomplete":""}" data-lq="index" data-lq-key="${r(d)}"${L}>${x}
      </div>`)};if(a("tw",w("taiex",((i=e.tw)==null?void 0:i.name)||s("taiex")),e.tw),a("otc",w("otc",((o=e.otc)==null?void 0:o.name)||s("otc")),e.otc),a("spx",w("spx",((l=e.spx)==null?void 0:l.name)||s("spx")),e.spx),a("nasdaq",w("nasdaq",((c=e.nasdaq)==null?void 0:c.name)||s("nasdaq")),e.nasdaq),a("sox",w("sox",((u=e.sox)==null?void 0:u.name)||s("sox")),e.sox),e.usdTwd){const d=e.usdTwd,h=d.taipeiClose??d.yahoo,p=ln.usdTwd,f=/^\d{4}-\d{2}-\d{2}$/.test(d.taipeiCloseDate||"")?`${d.taipeiCloseDate.slice(5,7)}/${d.taipeiCloseDate.slice(8,10)}`:"",m=["USD/TWD",d.taipeiClose!=null?`${s("taipeiClose")}${f?` ${f}`:""} ${Q(d.taipeiClose,3)}（主數字）`:`${s("taipeiClose")} —`,d.yahoo!=null?`Yahoo ${Q(d.yahoo,3)}（副標）`:null,"CBC / 台北外匯 official ↗"].filter(Boolean).join(" · ");t.push(`
      <a class="index-chip" data-lq="index" data-lq-key="usdTwd"
         data-lq-taipei-close="${d.taipeiClose!=null?r(String(d.taipeiClose)):""}"
         data-lq-taipei-date="${r(f)}"
         href="${r(p)}" target="_blank" rel="noopener noreferrer"
         title="${r(m)}">
        <div class="label">${w("usdtwd",s("usdtwd"))}</div>
        <div class="value" data-lq-field="value">${Q(h,3)}</div>
        <div class="pct flat" data-lq-field="dayPct" style="font-size:0.7rem">
          ${r(s("taipeiClose"))}${f?` ${r(f)}`:""} ${d.taipeiClose!=null?Q(d.taipeiClose,3):"—"}
          · Yahoo ${d.yahoo!=null?Q(d.yahoo,3):"—"}
        </div>
      </a>
    `)}return t.length?`
    <div class="index-strip index-strip--marquee">
      <div class="index-marquee" tabindex="0">
        <div class="index-marquee-track">
          ${`<div class="index-marquee-group">${t.join("")}</div>`}
          <div class="index-marquee-group index-marquee-group--clone" aria-hidden="true" inert>${t.join("").replace(/<a /g,'<a tabindex="-1" ')}</div>
        </div>
      </div>
    </div>`:'<div class="index-strip index-strip--marquee"></div>'}function Nl(e,t){const a=e.market==="TW"?w("twStock",s("twStock")):e.market==="US"?w("usStock",s("usStock")):r(e.market||""),n=e.rsVsIndexPp!=null?`<div class="metric"><div class="m-label">${w("rs","RS")}</div><div class="m-val ${F(e.rsVsIndexPp)}">${_(e.rsVsIndexPp)}</div></div>`:e.priorClosePct!=null?`<div class="metric"><div class="m-label">${w("priorClose",s("priorCloseFull"))}</div><div class="m-val ${F(e.priorClosePct)}">${_(e.priorClosePct)}</div></div>`:`<div class="metric"><div class="m-label">${w("rs","RS")}</div><div class="m-val">—</div></div>`,i=cs(e);return`
    <article class="pick-card" data-lq="pick" data-lq-sym="${r(e.ticker)}">
      <div class="rank">TOP ${t}</div>
      <div class="head">
        <div class="ticker-block">
          <div class="ticker">${r(e.ticker)}</div>
          <div class="name">${r(e.name||"")}</div>
        </div>
        <div class="price-block">
          <div class="price" data-lq-field="price">${Re(e.price,e.currency)}</div>
          <div class="day-pct ${F(e.dayPct)}" data-lq-field="dayPct">${_(e.dayPct)}</div>
        </div>
      </div>
      <div class="flags">
        <span class="badge market">${a}</span>
        ${ma(e.screens)}
        ${fa(e)}
      </div>
      <div class="metrics">
        ${n}
        <div class="metric"><div class="m-label">${w("pct5d",s("pct5d"))}</div><div class="m-val ${F(e.pct5d)}">${_(e.pct5d)}</div></div>
        <div class="metric"><div class="m-label">${w("pct1m",s("pct1m"))}</div><div class="m-val ${F(e.pct1m)}">${_(e.pct1m)}</div></div>
        <div class="metric"><div class="m-label">${w("volRatio",s("volRatio"))}</div><div class="m-val">${e.volRatio!=null?Q(e.volRatio,2)+"×":"—"}</div></div>
      </div>
      ${ga(e,"pick-earn--card")}
      ${e.business||e.why||i?`<details class="fold-block card-fold"><summary>${r(s("details"))}</summary>
        ${e.business?`<p class="card-text"><strong>${r(s("business"))}</strong>　${r(e.business)}</p>`:""}
        ${e.why?`<div class="card-text"><strong>${r(s("reason"))}</strong>${Xt(e.why,r)}</div>`:""}
        ${i?`<p class="card-text risk"><strong>${r(s("risk"))}</strong>　${i}</p>`:""}
      </details>`:""}
    </article>
  `}function jl(e,t){let a=r(e);return String(t||"").toUpperCase()!=="US"&&(a=a.replace(/漲停/g,w("limitUp",s("limitUp")))),a=a.replace(/動能/g,w("momentum",s("momentum"))),a}function cs(e){const t=Le(e),a=xr(e==null?void 0:e.risk,t);return a.length?a.map(n=>jl(n,t)).join("；"):""}let ds=new Map;function Rl(e){const t=new Map,a=e&&e.market==="US"&&e.tickers&&typeof e.tickers=="object"?e.tickers:{};for(const[n,i]of Object.entries(a))i&&t.set(String(n).toUpperCase(),i);ds=t}function ga(e,t){if(Le(e)!=="US"||$e(e))return"";const a=Dr(ds.get(String((e==null?void 0:e.ticker)||"").toUpperCase()),Lr());if(!a)return"";const n=qr(a.date,q()),i=a.days===0?s("pickEarnToday",{date:n}):s("pickEarnSoon",{date:n,days:String(a.days)});return`<p class="pick-earn ${t}" role="note"><span class="badge pick-earn-badge">${r(s("pickEarnBadge"))}</span> <span class="pick-earn-when">${r(i)}${a.isEstimate?r(s("pickEarnEstimate")):""}</span><span class="pick-earn-why">${r(s("pickEarnWhy"))}</span></p>`}async function zl(){try{const e=await fetch(ql);return e.ok?await e.json():null}catch{return null}}function us(e,t){const a=cs(e);return a?`<p class="${t}">${r(s("risk"))}：${a}</p>`:""}let va=new Map;function Ol(e){try{return new Date(e).toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"})}catch{return""}}function Bl(e,t){var i;const a=Ol(t),n=new Map;for(const o of((i=e==null?void 0:e.corporateActions)==null?void 0:i.actions)||[]){const l=o.suspendedFrom||o.lastTradingDate;o!=null&&o.ticker&&l&&a&&a>=l&&n.set(String(o.ticker).toUpperCase(),o)}return n}function $e(e){return va.get(String((e==null?void 0:e.ticker)||"").toUpperCase())||null}function ps(e){return[...e.filter(t=>!$e(t)),...e.filter(t=>$e(t))]}function hs(e,t,a){const n=t.currency||e.currency||"USD",i=s("pickDelistedNote",{date:t.lastTradingDate||"",acquirer:t.acquirer||"",into:t.acquirerTicker||"",cash:Re(t.cashPerShare,n),shares:t.sharesPerShare!=null?Q(t.sharesPerShare,4):"—",suspended:t.suspendedFrom||""}),o=(t.sources||[]).filter(l=>/^https:\/\//.test((l==null?void 0:l.url)||"")).map(l=>`<a href="${r(l.url)}" target="_blank" rel="noopener noreferrer">${r(l.label||l.url)}</a>`).join("、");return`<p class="${a}" role="note"><span class="badge pick-delisted-badge">${r(s("pickDelistedBadge"))}</span> ${r(i)}${o?`<span class="pick-delisted-src">${r(s("delistedSource"))}${o}</span>`:""}</p>`}function cn(e,t){var o;const a=(((o=e==null?void 0:e.excludedFromScan)==null?void 0:o.items)||[]).filter(l=>l&&l.market===t);if(!a.length)return"";const n=a.map(l=>{if(l.status==="delisted"){const c=va.get(String(l.ticker||"").toUpperCase());return s("excludedDelisted",{ticker:l.ticker,date:l.lastTradingDate||l.lastBarDate||"",acquirer:(c==null?void 0:c.acquirer)||(c==null?void 0:c.acquirerTicker)||"—"})}return l.status==="stale"?s("excludedStale",{ticker:l.ticker,date:l.lastBarDate||"",n:String(l.sessionsBehind??"")}):s("excludedFrozen",{ticker:l.ticker,n:String(l.frozenSessions??l.sessionsBehind??"")})}).join(s("listSep")),i=a.flatMap(l=>l.sources||[]).filter(l=>/^https:\/\//.test((l==null?void 0:l.url)||"")).map(l=>`<a href="${r(l.url)}" target="_blank" rel="noopener noreferrer">${r(l.label||l.url)}</a>`).join("、");return`<p class="pick-excluded-note" role="note">${r(s("pickExcludedNote",{n:String(a.length),list:n}))}${i?` <span class="pick-delisted-src">${r(s("delistedSource"))}${i}</span>`:""}</p>`}function fs(e,t){return`<span class="pick-delisted-price">${Re(e.price,e.currency)}</span><span class="pick-delisted-last">${r(s("pickDelistedLast",{date:t.lastTradingDate||""}))}</span>`}function Ul(e,t){if(!e.why)return"";const a=Jt(e.why).length;return a?`<details class="fold-block card-fold why-fold ${t}"><summary>${r(s("whyPicked"))}<span class="lc-why-count">${a}</span></summary>${Xt(e.why,r)}</details>`:""}function dn(e){return e.some(t=>t.why&&!$e(t))?`<button type="button" class="why-all-btn" data-why-all aria-expanded="false">${r(s("whyExpandAll"))}</button>`:""}function _l(e){e.querySelectorAll("[data-why-all]").forEach(t=>{const a=t.closest(".section");if(!a)return;const n=()=>[...a.querySelectorAll("details.why-fold")],i=()=>{const o=n(),l=o.length>0&&o.every(c=>c.open);t.setAttribute("aria-expanded",l?"true":"false"),t.textContent=s(l?"whyCollapseAll":"whyExpandAll")};t.addEventListener("click",()=>{const o=t.getAttribute("aria-expanded")!=="true";for(const l of n())l.open=o;i()}),a.addEventListener("toggle",i,!0)})}function un(e){return ps(e).map(t=>{const a=$e(t);if(a)return`
      <tr class="pick-row--delisted">
        <td><span class="ticker">${r(t.ticker)}</span></td>
        <td class="name-cell">${r(t.name||"")}</td>
        <td class="num">${fs(t,a)}</td>
        <td class="num">—</td>
        <td colspan="7">${hs(t,a,"pick-delisted-note")}</td>
      </tr>`;const n=t.rsVsIndexPp??t.priorClosePct,i=t.rsVsIndexPp!=null?_(t.rsVsIndexPp):t.priorClosePct!=null?_(t.priorClosePct):"—";return`
      <tr data-lq="pick" data-lq-sym="${r(t.ticker)}">
        <td><span class="ticker">${r(t.ticker)}</span></td>
        <td class="name-cell">${r(t.name||"")}</td>
        <td class="num" data-lq-field="price">${Re(t.price,t.currency)}</td>
        <td class="num ${F(t.dayPct)}" data-lq-field="dayPct">${_(t.dayPct)}</td>
        <td class="num ${F(n)}">${i}</td>
        <td class="num ${F(t.pct5d)}">${_(t.pct5d)}</td>
        <td class="num ${F(t.pct1m)}">${_(t.pct1m)}</td>
        <td class="num">${t.volRatio!=null?Q(t.volRatio,2)+"×":"—"}</td>
        <td>${fa(t)}</td>
        <td>${ma(t.screens)}</td>
        <td class="why-cell">${Ul(t,"why-fold--table")}${us(t,"why-risk")}${ga(t,"pick-earn--table")}</td>
      </tr>`}).join("")}function pn(e){return ps(e).map(t=>{const a=$e(t);if(a)return`
      <div class="list-card list-card--delisted">
        <div class="lc-head">
          <div>
            <span class="ticker lc-ticker">${r(t.ticker)}</span>
            <span class="lc-name">${r(t.name||"")}</span>
          </div>
          <div class="lc-price">${fs(t,a)}</div>
        </div>
        ${hs(t,a,"pick-delisted-note")}
      </div>`;const n=t.rsVsIndexPp!=null?`<span class="${F(t.rsVsIndexPp)}">${w("rs","RS")} ${_(t.rsVsIndexPp)}</span>`:t.priorClosePct!=null?`<span class="${F(t.priorClosePct)}">${w("priorClose",s("priorClose"))} ${_(t.priorClosePct)}</span>`:"";return`
      <div class="list-card" data-lq="pick" data-lq-sym="${r(t.ticker)}">
        <div class="lc-head">
          <div>
            <span class="ticker" style="font-family:var(--mono);font-weight:600">${r(t.ticker)}</span>
            <span style="color:var(--text-muted);font-size:0.85rem;margin-left:0.35rem">${r(t.name||"")}</span>
          </div>
          <div style="text-align:right">
            <div style="font-family:var(--mono)" data-lq-field="price">${Re(t.price,t.currency)}</div>
            <div class="${F(t.dayPct)}" data-lq-field="dayPct" style="font-family:var(--mono);font-weight:600">${_(t.dayPct)}</div>
          </div>
        </div>
        <div class="lc-metrics">
          ${n}
          <span class="${F(t.pct5d)}">${w("pct5d","5d")} ${_(t.pct5d)}</span>
          <span class="${F(t.pct1m)}">${w("pct1m","1m")} ${_(t.pct1m)}</span>
          <span>${w("volRatio",s("volRatio"))} ${t.volRatio!=null?Q(t.volRatio,2)+"×":"—"}</span>
        </div>
        <div class="flags" style="margin-bottom:0.4rem">${fa(t)}${ma(t.screens)}</div>
        ${us(t,"lc-why lc-risk")}
        ${ga(t,"pick-earn--list")}
        ${t.why?`<details class="fold-block card-fold lc-why-fold why-fold"><summary>${r(s("whyPicked"))}<span class="lc-why-count">${Jt(t.why).length}</span></summary><div class="lc-why">${Xt(t.why,r)}</div></details>`:""}
      </div>`}).join("")}function Hl(){return`
    <tr>
      <th scope="col">${w("ticker",s("ticker"))}</th>
      <th scope="col">${r(s("name"))}</th>
      <th class="num" scope="col">${r(s("price"))}</th>
      <th class="num" scope="col">${w("dayPct",s("dayPct"))}</th>
      <th class="num" scope="col">${w("rs","RS")}／${w("priorClose",s("priorClose"))}</th>
      <th class="num" scope="col">${w("pct5d",s("pct5d"))}</th>
      <th class="num" scope="col">${w("pct1m",s("pct1m"))}</th>
      <th class="num" scope="col">${w("volRatio",s("volRatio"))}</th>
      <th scope="col">${r(s("ma"))}</th>
      <th scope="col">${w("screening",s("screening"))}</th>
      <th scope="col">${r(s("reason"))}</th>
    </tr>`}function Le(e){return e?e.market==="TW"||e.market==="US"?e.market:String(e.ticker||"").toUpperCase().endsWith(".TW")?"TW":"US":"US"}function hn(e,t){const a=s(t==="US"?"usStock":"twStock"),n=e.filter(d=>Le(d)===t);if(!n.length){const d=t==="US"?"TW":"US",h=e.filter(m=>Le(m)===d);if(!h.length)return`<div class="empty-state">${r(s("emptyTop",{market:a}))}</div>`;const p=s(d==="US"?"usStock":"twStock"),f=h.map(m=>`<li><span class="top-elsewhere-rank">${e.indexOf(m)+1}</span>${r(String(m.ticker||"").replace(/\.TW(O)?$/i,""))}<span class="top-elsewhere-name">${r(m.name||"")}</span></li>`).join("");return`
      <div class="empty-state top-elsewhere" role="note">
        <p class="top-elsewhere-lead">${r(s("topElsewhereLead",{market:a,other:p,n:h.length}))}</p>
        <p class="top-elsewhere-why">${r(s("topElsewhereWhy",{market:a}))}</p>
        <ol class="top-elsewhere-list" aria-label="${r(s("topElsewhereListLabel",{other:p}))}">${f}</ol>
        <button type="button" class="top-elsewhere-btn" data-tab-jump="${d.toLowerCase()}">${r(s("topElsewhereBtn",{other:p}))}</button>
      </div>`}const i=t==="US"?"TW":"US",o=e.filter(d=>Le(d)===i);let l="";if(o.length){const d=s(i==="US"?"usStock":"twStock"),h=o.map(f=>e.indexOf(f)+1).join("、"),p=o.map(f=>`<span class="top-mixed-pick"><span class="top-elsewhere-rank">${e.indexOf(f)+1}</span>${r(String(f.ticker||"").replace(/\.TW(O)?$/i,""))}${f.name?` <span class="top-elsewhere-name">${r(f.name)}</span>`:""}</span>`).join("");l=`
      <div class="top-mixed-note" role="note">
        <p class="top-mixed-text">${r(s("topMixedNote",{ranks:h,other:d}))}</p>
        <div class="top-mixed-row">${p}<button type="button" class="top-mixed-btn" data-tab-jump="${i.toLowerCase()}">${r(s("topMixedBtn",{other:d}))}</button></div>
      </div>`}const c=n.length+1;return`<div class="top5-block${l&&c<=4?` top5-block--mixed top5-block--tiles-${c}`:""}">${l}<div class="top5-grid">${n.map(d=>Nl(d,e.indexOf(d)+1)).join("")}</div></div>`}function ya(){return[{id:"today",label:s("navToday"),hash:"today"},{id:"logic",label:s("navLogic"),hash:"logic"},{id:"research",label:s("navResearch"),hash:"research"},{id:"strategies",label:s("navStrategies"),hash:"strategies"},{id:"options",label:s("navOptions"),hash:"options"},{id:"earnings",label:s("navEarnings"),hash:"earnings"},{id:"lookup",label:s("navLookup"),hash:"lookup"},{id:"soxl",label:s("navSoxl"),hash:"soxl"},{id:"txf",label:s("navTxf"),hash:"txf"},{id:"podcasts",label:s("navPodcasts"),hash:"podcasts"},{id:"letters",label:s("navLetters"),hash:"letters"},{id:"manbao",label:s("navManbao"),hash:"manbao"},{id:"paper",label:s("navPaper"),hash:"paper"}]}const Il=["today","strategies","paper","research"],ms=["logic","options","earnings","lookup","soxl","txf","podcasts","letters","manbao"],Ne={today:"today",logic:"logic",research:"research",strategies:"strategies",options:"options",earnings:"earnings",lookup:"lookup",quote:"lookup",soxl:"soxl",txf:"txf","futures-tw":"txf",台指期:"txf",臺指期:"txf","tx-futures":"txf",podcasts:"podcasts",podcast:"podcasts",名人podcast:"podcasts","celebrity-podcasts":"podcasts",godzilla:"podcasts",jensen:"podcasts",xiaojun:"podcasts",whynottv:"podcasts","zhang-junan":"podcasts",zhangjunan:"podcasts",張濬安:"podcasts",whynot:"podcasts",huang:"podcasts","jensen-huang":"podcasts",黃仁勳:"podcasts",nvidia:"podcasts",letters:"letters",berkshire:"letters",buffett:"letters",股東信:"letters",股东信:"letters",巴菲特:"letters",manbao:"manbao","mann-pro":"manbao",曼報:"manbao",曼报:"manbao",曼報pro:"manbao",曼報Pro:"manbao",paper:"paper",social:"today",danmaku:"today","social-digest":"today",giscus:"today",help:"logic",glossary:"logic",bookshelf:"research",library:"research",研究:"research","us-options":"options",選擇權:"options",美股選擇權:"options",mcmillan:"options",讀財報:"earnings",reports:"earnings","us-earnings":"earnings",財報:"earnings",查股:"lookup",個股:"lookup","stock-lookup":"lookup","us-quote":"lookup","tw-quote":"lookup","soxl-desk":"soxl",semiconductor:"soxl",半導體:"soxl",三倍半導體:"soxl",台指期貨:"txf",臺股期貨:"txf",哥吉拉:"podcasts",哥吉拉心法:"podcasts","godzilla-playbook":"podcasts",playbook:"podcasts",黃仁勳:"podcasts","jen-hsun":"podcasts",etl:"podcasts",method:"logic",邏輯:"logic"},Vt={today:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2zm12 8H5v10h14V10zm-2-5H7v2h10V5z"/></svg>',logic:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 2h2v2h-2v-2zm3 0h2v2h-2v-2zm-3 3h2v2h-2v-2zm3 0h2v2h-2v-2zm3-3h2v5h-2v-5z"/></svg>',research:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5zM8 12h8v1.5H8V12zm0 3.5h8V17H8v-1.5zm0 3.5h5V20.5H8V19z"/></svg>',strategies:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 19h16v2H4v-2zm2.5-3.5 4-4 3 3L21 6.5 19.5 5l-6 7.5-3-3L4 14.5l2.5 1z"/></svg>',options:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 12a8 8 0 1 1 16 0H4zm8-6a6 6 0 0 0-5.65 4h11.3A6 6 0 0 0 12 6zm0 12a6 6 0 0 0 5.65-4H6.35A6 6 0 0 0 12 18z"/></svg>',earnings:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2 4v2h10V7H7zm0 4v2h10v-2H7zm0 4v2h6v-2H7z"/></svg>',lookup:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 3a7 7 0 0 1 5.47 11.34l4.1 4.09-1.42 1.42-4.09-4.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>',soxl:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 17.25 9.5 9l3.5 4.5L17 8l4 9.25H3zM5 19h14v2H5v-2z"/></svg>',txf:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 18h16v2H4v-2zm1.5-3.5 3.2-4.2 2.8 3.3L16 8l4 6.5H5.5zM7 4h2v2H7V4zm4 0h2v2h-2V4zm4 0h2v2h-2V4z"/></svg>',podcasts:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 0 0-9 9v7a2 2 0 0 0 2 2h3v-8H7v-1a5 5 0 0 1 10 0v1h-1v8h3a2 2 0 0 0 2-2v-7a9 9 0 0 0-9-9zm-4 11v5H5v-5h3zm11 5h-3v-5h3v5zM12 7a3 3 0 0 0-3 3v1h6v-1a3 3 0 0 0-3-3z"/></svg>',letters:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm8 8.2L5.2 6.5 4 7.9l8 6.2 8-6.2-1.2-1.4L12 12.2z"/></svg>',manbao:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h11l4 4v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm10 1.5V8h3.5L15 4.5zM7 11h10v1.6H7V11zm0 3.4h10v1.6H7v-1.6zM7 18h6v1.6H7V18z"/></svg>',paper:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 14.93V17h-2v-.07A8.01 8.01 0 0 1 5.07 13H7v-2H5.07A8.01 8.01 0 0 1 11 5.07V7h2V5.07A8.01 8.01 0 0 1 18.93 11H17v2h1.93A8.01 8.01 0 0 1 13 16.93z"/></svg>',more:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 10h4v4H5v-4zm5 0h4v4h-4v-4zm5 0h4v4h-4v-4z"/></svg>'},Ve={godzilla:"godzilla","godzilla-playbook":"godzilla",playbook:"godzilla",哥吉拉:"godzilla",哥吉拉心法:"godzilla",jensen:"jensen",huang:"jensen","jensen-huang":"jensen",nvidia:"jensen","jen-hsun":"jensen",etl:"jensen",黃仁勳:"jensen",黄仁勋:"jensen",gooaye:"gooaye",股癌:"gooaye",xiaojun:"xiaojun",張小珺:"xiaojun",张小珺:"xiaojun",whynottv:"whynottv",whynot:"whynottv",WhynotTV:"whynottv","zhang-junan":"zhang-junan",zhangjunan:"zhang-junan",張濬安:"zhang-junan",张浚安:"zhang-junan"};function ht(){const a=(location.hash||"").replace(/^#/,"").split(/[/?&]/).filter(Boolean).map(d=>{try{return decodeURIComponent(d)}catch{return d}}),n=a[0]||"",i=n.toLowerCase();if(Ve[i]||Ve[n])return{view:"podcasts",sub:Ve[i]||Ve[n],parts:a.slice(1)};const o=Ne[i]||Ne[n]||"today",l=a.slice(1);let c=l[0]||null;o==="podcasts"&&c&&(c=pa(c));let u=null;if(o==="letters"){const d=l.find(f=>/^\d{4}$/.test(f)),h=l.some(f=>String(f).toLowerCase()==="special");h?u="special":d&&(u=d);const p=h?"special":d||c;p&&(c=Ft(p))}if(o==="manbao"&&c&&(c=ha(c)),o==="research"&&c){if(c.toLowerCase()==="shelf"&&l[1])return{view:o,sub:"menu",shelf:l[1],parts:l};c=aa(c)}return{view:o,sub:c,parts:l,shelf:null,letterYear:u}}function Wl(){return ht().view}function gs(e,t){const a=Vt[e.id]||"";return`
      <button type="button"
        class="nav-item"
        data-nav="${e.id}"
        data-variant="${t}"
        aria-label="${r(e.label)}"
        aria-current="false">
        <span class="nav-icon">${a}</span>
        <span class="nav-label">${r(e.label)}</span>
      </button>`}function Fl(e){return ya().map(t=>gs(t,e)).join("")}function Vl(){const e=Object.fromEntries(ya().map(i=>[i.id,i])),t=Il.map(i=>gs(e[i],"mobile")).join(""),a=`
      <button type="button"
        class="nav-item nav-more-btn"
        data-nav-more
        data-variant="mobile"
        aria-label="${r(s("navMore"))}"
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-controls="nav-more-sheet"
        aria-current="false">
        <span class="nav-icon">${Vt.more}</span>
        <span class="nav-label">${r(s("navMore"))}</span>
      </button>`,n=ms.map(i=>{const o=e[i],l=Vt[i]||"";return`
        <button type="button"
          class="nav-more-item"
          data-nav="${o.id}"
          aria-label="${r(o.label)}"
          aria-current="false">
          <span class="nav-icon">${l}</span>
          <span class="nav-label">${r(o.label)}</span>
        </button>`}).join("");return`
    <nav class="nav-bottom" aria-label="${r(s("navMain"))}">
      ${t}
      ${a}
    </nav>
    <div id="nav-more-sheet" class="nav-more-sheet" hidden>
      <button type="button" class="nav-more-backdrop" data-more-close aria-label="${r(s("navMoreClose"))}"></button>
      <div class="nav-more-panel" role="dialog" aria-modal="true" aria-label="${r(s("navMore"))}">
        <div class="nav-more-grabber" aria-hidden="true"></div>
        <div class="nav-more-head">
          <h2 class="nav-more-title">${r(s("navMore"))}</h2>
          <button type="button" class="nav-more-close" data-more-close aria-label="${r(s("navMoreClose"))}">×</button>
        </div>
        <div class="nav-more-list">
          ${n}
        </div>
      </div>
    </div>`}function Gl(e,t){const a=e.top5||[],n=e.us||[],i=e.tw||[],o=r(s("disclaimer")),l=Hl(),c="/just-math-and-luck/logo.svg?v=5";return va=Bl(t,e.asOf),`
    <a class="skip-link" href="#main-content">${r(s("skipToContent"))}</a>
    <header class="site-chrome">
      <div class="chrome-row">
        <div class="chrome-brand">
          <img class="brand-mark" src="${c}" width="40" height="40" alt="每日數學選股" decoding="async" />
          <div class="brand-text">
            <h1>${r(s("siteTitle"))}</h1>
            <p class="brand-meta"><span id="brand-asof">${r(s("dataAsOf"))} ${El(e.asOf)}</span><span id="lq-live-suffix" class="lq-live-suffix" hidden aria-live="polite"></span></p>
          </div>
        </div>
        <div class="chrome-actions">
          ${Ds()}
          <nav class="nav-desktop" aria-label="${r(s("navMain"))}">
            ${Fl("desktop")}
          </nav>
        </div>
      </div>
      <p class="disclaimer-line" role="note">${o}</p>
      <div class="market-strip-wrap" aria-label="${r(s("marketQuotes"))}">
        <div class="market-strip-side">
          <span class="market-strip-label">${r(s("hot"))}</span>
          ${ac()}
        </div>
        ${Ml(e.indices||{})}
      </div>
      ${wo()}
      ${Oo()}
    </header>

    <main class="view-host" id="main-content" tabindex="-1">
      <div class="view" id="view-today" data-view="today" hidden>
        <span id="today" class="view-anchor" tabindex="-1"></span>
        <header class="view-header view-header-tight">
          <h2 class="view-title">${r(s("todayPicks"))}</h2>
          ${e.timezoneNote?`<p class="tz-note" role="note">${r(xl(e.timezoneNote))}</p>`:""}
        </header>
        ${Mr(e.marketRegime)}
        <div class="tabs market-tabs" role="tablist" aria-label="${r(s("market"))}">
          <button type="button" class="tab-btn active" data-tab="us" id="tab-us" role="tab" aria-selected="true" aria-controls="panel-us">${w("usStock",s("usStock"))}（${n.length}）</button>
          <button type="button" class="tab-btn" data-tab="tw" id="tab-tw" role="tab" aria-selected="false" aria-controls="panel-tw" tabindex="-1">${w("twStock",s("twStock"))}（${i.length}）</button>
        </div>
        ${Al()}
        <div class="panel active" id="panel-us" role="tabpanel" aria-labelledby="tab-us">
          <section class="section">
            <h2 class="section-title">${r(s("usTop"))}</h2>
            ${hn(a,"US")}
          </section>
          <section class="section">
            <div class="section-head-row"><h2 class="section-title">${r(s("usList"))}</h2>${dn(n)}</div>
            <div class="table-wrap table-wrap--picks" role="region" tabindex="0" aria-label="${r(s("usList"))}">
              <table class="stock-table pick-table">
                <thead>${l}</thead>
                <tbody>${un(n)}</tbody>
              </table>
            </div>
            <div class="mobile-list">${pn(n)}</div>
            ${cn(e,"US")}
          </section>
        </div>
        <div class="panel" id="panel-tw" role="tabpanel" aria-labelledby="tab-tw">
          <section class="section">
            <h2 class="section-title">${r(s("twTop"))}</h2>
            ${hn(a,"TW")}
          </section>
          <section class="section">
            <div class="section-head-row"><h2 class="section-title">${r(s("twList"))}</h2>${dn(i)}</div>
            <div class="table-wrap table-wrap--picks" role="region" tabindex="0" aria-label="${r(s("twList"))}">
              <table class="stock-table pick-table">
                <thead>${l}</thead>
                <tbody>${un(i)}</tbody>
              </table>
            </div>
            <div class="mobile-list">${pn(i)}</div>
            ${cn(e,"TW")}
          </section>
        </div>
      </div>
      <div class="view" id="view-logic" data-view="logic" hidden>
        <span id="logic" class="view-anchor" tabindex="-1"></span>
        ${jr(e)}
      </div>

      <div class="view" id="view-research" data-view="research" hidden>
        <span id="research" class="view-anchor" tabindex="-1"></span>
        ${vi()}
      </div>

      <div class="view" id="view-strategies" data-view="strategies" hidden>
        <span id="strategies" class="view-anchor" tabindex="-1"></span>
        ${Fr()}
      </div>

      <div class="view" id="view-options" data-view="options" hidden>
        <span id="options" class="view-anchor" tabindex="-1"></span>
        ${Jr()}
      </div>

      <div class="view" id="view-earnings" data-view="earnings" hidden>
        <span id="earnings" class="view-anchor" tabindex="-1"></span>
        ${Xr()}
      </div>

      <div class="view" id="view-lookup" data-view="lookup" hidden>
        <span id="lookup" class="view-anchor" tabindex="-1"></span>
        <span id="quote" class="view-anchor" tabindex="-1"></span>
        ${Zr()}
      </div>

      <div class="view" id="view-soxl" data-view="soxl" hidden>
        <span id="soxl" class="view-anchor" tabindex="-1"></span>
        ${Qr()}
      </div>

      <div class="view" id="view-txf" data-view="txf" hidden>
        <span id="txf" class="view-anchor" tabindex="-1"></span>
        <span id="futures-tw" class="view-anchor" tabindex="-1"></span>
        ${ei()}
      </div>

      <div class="view" id="view-podcasts" data-view="podcasts" hidden>
        <span id="podcasts" class="view-anchor" tabindex="-1"></span>
        <span id="godzilla" class="view-anchor" tabindex="-1"></span>
        <span id="jensen" class="view-anchor" tabindex="-1"></span>
        <span id="xiaojun" class="view-anchor" tabindex="-1"></span>
        <span id="whynottv" class="view-anchor" tabindex="-1"></span>
        <span id="zhang-junan" class="view-anchor" tabindex="-1"></span>
        ${sl()}
      </div>

      <div class="view" id="view-letters" data-view="letters" hidden>
        <span id="letters" class="view-anchor" tabindex="-1"></span>
        ${vl()}
      </div>

      <div class="view" id="view-manbao" data-view="manbao" hidden>
        <span id="manbao" class="view-anchor" tabindex="-1"></span>
        ${wl()}
      </div>

      <div class="view" id="view-paper" data-view="paper" hidden>
        <span id="paper" class="view-anchor" tabindex="-1"></span>
        ${Xs(t)}
      </div>
    </main>

    ${Vl()}

    <footer class="site-footer">${r(s("footer"))}</footer>
  `}let ke=null;function Kl(){try{return typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Qe(e,t){const a=e.querySelector("#nav-more-sheet"),n=e.querySelector("[data-nav-more]");if(!a||!n)return;if(ke&&(clearTimeout(ke),ke=null),t){a.hidden=!1,requestAnimationFrame(()=>{requestAnimationFrame(()=>{a.hidden||a.classList.add("is-open")})}),n.setAttribute("aria-expanded","true"),document.body.classList.add("nav-more-open");return}const i=a.classList.contains("is-open")||!a.hidden;if(a.classList.remove("is-open"),n.setAttribute("aria-expanded","false"),document.body.classList.remove("nav-more-open"),!i||Kl()){a.hidden=!0;return}ke=setTimeout(()=>{a.hidden=!0,ke=null},340)}function Yl(e,t){const a=ms.includes(t);e.querySelectorAll(".nav-item[data-nav]").forEach(i=>{const o=i.dataset.nav===t;i.classList.toggle("is-active",o),i.setAttribute("aria-current",o?"page":"false")});const n=e.querySelector("[data-nav-more]");n&&(n.classList.toggle("is-active",a),n.setAttribute("aria-current",a?"true":"false")),e.querySelectorAll(".nav-more-item").forEach(i=>{const o=i.dataset.nav===t;i.classList.toggle("is-active",o),i.setAttribute("aria-current",o?"page":"false")})}function Zl(e){const t=s("siteTitle"),a=ya().find(n=>n.id===e);document.title=a!=null&&a.label?`${a.label} · ${t}`:t}function Jl(e){var a;const t=(a=e==null?void 0:e.querySelector)==null?void 0:a.call(e,"#main-content");if(t)try{t.focus({preventScroll:!0})}catch{t.focus()}}function et(e,t,{updateHash:a=!0,scrollTop:n=!0}={}){const i=Ne[t]||"today";if(e.querySelectorAll(".view").forEach(o=>{const l=o.dataset.view===i;o.hidden=!l,o.classList.toggle("is-active",l)}),Yl(e,i),Qe(e,!1),Zl(i),a){const o=`#${i}`;location.hash!==o&&history.replaceState(null,"",o)}return n&&(window.scrollTo(0,0),Jl(e)),i}let Ge=null,Ke=null,Ye=null;function Xl(e){const t=(o,l)=>{const c=et(e,o,l);return mt(c),c};e.querySelectorAll(".nav-item[data-nav], .nav-more-item[data-nav]").forEach(o=>{o.addEventListener("click",()=>t(o.dataset.nav))}),Ye&&e.removeEventListener("click",Ye),Ye=o=>{var c,u;const l=(u=(c=o.target)==null?void 0:c.closest)==null?void 0:u.call(c,"[data-jump]");l&&e.contains(l)&&t(l.dataset.jump)},e.addEventListener("click",Ye);const a=e.querySelector("[data-nav-more]");a&&a.addEventListener("click",()=>{const o=a.getAttribute("aria-expanded")==="true";Qe(e,!o)}),e.querySelectorAll("[data-more-close]").forEach(o=>{o.addEventListener("click",()=>Qe(e,!1))}),Ke&&window.removeEventListener("keydown",Ke),Ke=o=>{o.key==="Escape"&&Qe(e,!1)},window.addEventListener("keydown",Ke),Ge&&window.removeEventListener("hashchange",Ge),Ge=()=>{const o=ht(),l=et(e,o.view,{updateHash:!1});mt(l,o).then(()=>Ql(o))},window.addEventListener("hashchange",Ge);const n=ht(),i=!!(n.sub||n.shelf);return et(e,n.view,{updateHash:!i,scrollTop:!1}),{go:t}}function Ql(e){e&&(e.view==="podcasts"&&rl(e.sub||"menu",{syncUrl:!1}),e.view==="research"&&Ti(e.sub||"menu",{syncUrl:!1,shelf:e.shelf||null}),e.view==="letters"&&pt(e.sub||"menu",{syncUrl:!1,year:e.letterYear}),e.view==="manbao"&&os(e.sub||"menu",{syncUrl:!1}))}const vs="jml-marquee-static";function ba(){try{return localStorage.getItem(vs)==="1"}catch{return!1}}function Gt(e){document.documentElement.classList.toggle("marquee-static",!!e)}const ec='<svg class="marquee-toggle-icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><rect x="3.5" y="3" width="3" height="10" rx="1"/><rect x="9.5" y="3" width="3" height="10" rx="1"/></svg>',tc='<svg class="marquee-toggle-icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M4.5 2.8v10.4a.6.6 0 0 0 .92.5l8.1-5.2a.6.6 0 0 0 0-1L5.42 2.3a.6.6 0 0 0-.92.5z"/></svg>';function ys(e){return`${e?tc:ec}<span class="marquee-toggle-text">${r(s(e?"marqueePlay":"marqueePause"))}</span>`}function ac(){const e=ba();return`<button type="button" class="marquee-toggle" data-marquee-toggle
    title="${r(s(e?"marqueePlayHint":"marqueePauseHint"))}">${ys(e)}</button>`}function nc(e){Gt(ba());const t=e.querySelector("[data-marquee-toggle]");!t||t.dataset.bound==="1"||(t.dataset.bound="1",t.addEventListener("click",()=>{const a=!document.documentElement.classList.contains("marquee-static");try{localStorage.setItem(vs,a?"1":"0")}catch{}Gt(a),t.innerHTML=ys(a),t.title=s(a?"marqueePlayHint":"marqueePauseHint"),a&&document.querySelectorAll(".index-marquee").forEach(n=>{n.scrollLeft=0})}))}Gt(ba());function sc(e){const t=e.querySelector(".index-marquee");if(!t||t.dataset.marqueeBound==="1")return;t.dataset.marqueeBound="1";const a=()=>t.classList.add("is-paused"),n=()=>t.classList.remove("is-paused");t.addEventListener("pointerdown",a),t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointerleave",n),t.addEventListener("touchstart",a,{passive:!0}),t.addEventListener("touchend",n,{passive:!0}),t.addEventListener("touchcancel",n,{passive:!0})}function rc(e){const t=e.querySelectorAll(".tab-btn"),a=n=>{t.forEach(i=>{const o=i.dataset.tab===n;i.classList.toggle("active",o),i.setAttribute("aria-selected",o?"true":"false")}),e.querySelectorAll(".panel").forEach(i=>{i.classList.toggle("active",i.id===`panel-${n}`)})};t.forEach(n=>{n.addEventListener("click",()=>a(n.dataset.tab))}),e.querySelectorAll("[data-tab-jump]").forEach(n=>{n.addEventListener("click",()=>{var l;const i=n.dataset.tabJump;a(i);const o=e.querySelector(`.tab-btn[data-tab="${i}"]`);if(o){o.focus({preventScroll:!0});const c=(l=window.matchMedia)==null?void 0:l.call(window,"(prefers-reduced-motion: reduce)").matches;o.scrollIntoView({block:"nearest",behavior:c?"auto":"smooth"})}})})}let De=null,ft=null;async function bs(e){const t=De,a=ft,n=Wl();e.innerHTML=Gl(t,a),we=new Map,document.title=s("siteTitle"),At(),Xl(e);const i=ht(),o=!!(i.sub||i.shelf);et(e,n,{updateHash:!o,scrollTop:!1}),rc(e),po(),_l(e),sc(e),nc(e),Qs(e),qs(e);const l=Promise.allSettled([xo("#us-macro-strip"),Uo("#tw-macro-strip")]);await mt(i.view,i),io(e),oc();for(const c of await l)c.status==="rejected"&&console.warn("strip init failed",c.reason)}let we=new Map;const ic={strategies:()=>Yr("#xq-root"),research:e=>wi("#rl-root",void 0,{category:e.view==="research"&&e.sub||"menu",shelf:e.view==="research"?e.shelf:null,syncUrl:!1}),options:()=>V(()=>import("./options-CVjwek-1.js"),[]).then(e=>e.initOptions("#uo-root")),earnings:()=>V(()=>import("./earnings-kH9yVYsF.js"),__vite__mapDeps([12,13])).then(e=>e.initEarnings("#er-root")),lookup:()=>V(()=>import("./lookup-2cP9VD5T.js"),__vite__mapDeps([14,13])).then(e=>e.initLookup("#lk-root")),soxl:()=>V(()=>import("./soxl-DPpPlK7t.js"),[]).then(e=>e.initSoxl("#sx-root")),txf:()=>V(()=>import("./txf-BYN27wr5.js"),[]).then(e=>e.initTxf("#txf-root")),podcasts:e=>il("#pc-root",{category:e.view==="podcasts"&&e.sub||"menu",syncUrl:!1}),letters:e=>yl("#lt-root",{category:e.view==="letters"&&e.sub||"menu",year:e.view==="letters"?e.letterYear:void 0,syncUrl:!1}),manbao:e=>Pl("#mb-root",{category:e.view==="manbao"&&e.sub||"menu",syncUrl:!1}),paper:()=>{const e=document.getElementById("app");return e&&ft?Ot(e,ft):null}};function mt(e,t=null){const a=Ne[e]||e,n=ic[a];if(!n)return Promise.resolve(!1);if(we.has(a))return we.get(a);const i=t&&(Ne[t.view]||t.view)===a?t:{view:a},o=Promise.resolve().then(()=>n(i)).then(()=>(oo(),!0)).catch(l=>(console.warn(`section ${a} init failed`,l),we.delete(a),!1));return we.set(a,o),o}function oc(){const e=()=>{for(const t of["strategies","earnings","txf","soxl"])mt(t)};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:4e3}):window.setTimeout(e,2500)}async function lc(){const e=document.getElementById("app");!e||!De||(Qn(),await bs(e))}async function cc(){try{const e=await fetch(Ll);return e.ok?await e.json():null}catch{return null}}function dc(e,t){var o,l,c;const a=(o=e==null?void 0:e.indices)==null?void 0:o.usdTwd,n=(l=t==null?void 0:t.latest)==null?void 0:l.close,i=(c=t==null?void 0:t.latest)==null?void 0:c.date;return!a||a.taipeiClose!=null||!Number.isFinite(n)||n<20||n>50||!/^\d{4}-\d{2}-\d{2}$/.test(i||"")||(a.taipeiClose=n,a.taipeiCloseDate=i),e}async function uc(){try{const e=await fetch(Dl);return e.ok?await e.json():null}catch{return null}}const pc={tw:[1e3,2e5],otc:[20,2e3]};function hc(e,t){const a=e==null?void 0:e.indices;if(!a)return e;const n=/^\d{4}-\d{2}-\d{2}$/.test(e.usCloseDate||"")?e.usCloseDate:null;for(const o of["spx","nasdaq","sox"]){const l=a[o];l&&!l.date&&n&&l.value!=null&&l.session!=="intraday"&&(l.date=n)}const i=/^\d{4}-\d{2}-\d{2}$/.test(e.twCloseDate||"")?e.twCloseDate:null;for(const o of["tw","otc"]){const l=a[o];l&&!l.date&&i&&l.value!=null&&(l.date=i);const c=t==null?void 0:t[o];if(!c||!/^\d{4}-\d{2}-\d{2}$/.test(c.date||""))continue;const[u,d]=pc[o];if(!Number.isFinite(c.value)||c.value<u||c.value>d||c.dayPct!=null&&!(Number.isFinite(c.dayPct)&&Math.abs(c.dayPct)<=11))continue;const h=(l==null?void 0:l.date)||i;h&&c.date<=h||(a[o]={name:(l==null?void 0:l.name)||c.name,date:c.date,value:c.value,dayAbs:c.dayAbs??null,dayPct:c.dayPct??null,source:c.source,sourceUrl:c.sourceUrl,...c.stale?{stale:!0}:{}})}return e}async function Kt(){const e=document.getElementById("app"),t=Cs();At();const a=document.getElementById("loading");a&&(a.textContent=s("loading"));try{const n=cc(),i=uc(),o=er(),l=zl(),c=await fetch(Cl);if(!c.ok)throw new Error(`HTTP ${c.status}`);De=await c.json(),dc(De,await n),hc(De,await i),ft=await o,Rl(await l),await t,At(),await bs(e),Kt._langHooked||(Kt._langHooked=!0,Ps(()=>{lc()}))}catch(n){e.innerHTML=`<div class="error">${r(s("loadError",{msg:n.message}))}</div>`}}function fc(){if(!("serviceWorker"in navigator))return;const e="/just-math-and-luck/",t=`${e}sw.js`,a="jml-sw-controller-reload";navigator.serviceWorker.addEventListener("controllerchange",()=>{try{if(sessionStorage.getItem(a)==="1"){sessionStorage.removeItem(a);return}sessionStorage.setItem(a,"1")}catch{}window.location.reload()}),window.addEventListener("load",()=>{navigator.serviceWorker.register(t,{scope:e}).catch(()=>{})})}const fn="jml-pwa-hint-dismissed";function mc(){try{if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0)return!0}catch{}return!1}function gc(){return/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")}function vc(){var i;if(mc()||!gc())return;try{if(localStorage.getItem(fn)==="1")return}catch{return}if(document.getElementById("pwa-install-hint"))return;const e=document.createElement("div");e.id="pwa-install-hint",e.className="pwa-install-hint",e.setAttribute("role","status");const a=/iPhone|iPad|iPod/i.test(navigator.userAgent||"")?"可「分享 → 加入主畫面」離線開啟":"可加入主畫面，離線也能開";e.innerHTML=`<span class="pwa-install-hint__text">${a}</span><button type="button" class="pwa-install-hint__close" aria-label="關閉">×</button>`,document.body.appendChild(e);const n=()=>{e.remove();try{localStorage.setItem(fn,"1")}catch{}};(i=e.querySelector(".pwa-install-hint__close"))==null||i.addEventListener("click",n),window.setTimeout(()=>{e.isConnected&&e.classList.add("pwa-install-hint--fade")},8e3),window.setTimeout(()=>{e.isConnected&&n()},12e3)}fc();Kt();window.setTimeout(()=>{try{vc()}catch{}},2500);export{Xr as a,Zr as b,Qr as c,ei as d,r as e,Ei as f,gt as g,q as n,Jr as r,s as t};
