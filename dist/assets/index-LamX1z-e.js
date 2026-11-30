(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function a(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=a(r);fetch(r.href,o)}})();const Ms="modulepreload",Ns=function(e){return"/just-math-and-luck/"+e},Ia={},re=function(t,a,i){let r=Promise.resolve();if(a&&a.length>0){let l=function(d){return Promise.all(d.map(p=>Promise.resolve(p).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),u=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=l(a.map(d=>{if(d=Ns(d),d in Ia)return;Ia[d]=!0;const p=d.endsWith(".css"),h=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${h}`))return;const g=document.createElement("link");if(g.rel=p?"stylesheet":Ms,p||(g.as="script"),g.crossOrigin="",g.href=d,u&&g.setAttribute("nonce",u),document.head.appendChild(g),p)return new Promise((f,v)=>{g.addEventListener("load",f),g.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return r.then(l=>{for(const c of l||[])c.status==="rejected"&&o(c.reason);return t().catch(o)})},zn=[{id:"zh-Hant",label:"繁體中文",short:"繁"},{id:"en",label:"English",short:"EN"},{id:"zh-Hans",label:"简体中文",short:"简"},{id:"ja",label:"日本語",short:"日"}],qn=zn.map(e=>e.id),Dn="site-lang",He="zh-Hant",Xt=new Set;function Rs(){try{const t=localStorage.getItem(Dn);if(t&&qn.includes(t))return t}catch{}const e=typeof navigator<"u"&&navigator.language||"";return/^zh[-_]?(CN|Hans|SG)/i.test(e)?"zh-Hans":/^zh/i.test(e)?"zh-Hant":/^ja/i.test(e)?"ja":/^en/i.test(e)?"en":He}let O=Rs();function Ot(){return O}let Wa=0;async function Os(e){if(!qn.includes(e))return!1;const t=++Wa;if(e===O||!await Mn(e)||t!==Wa||e===O)return!1;O=e;try{localStorage.setItem(Dn,e)}catch{}return typeof document<"u"&&(document.documentElement.lang=e==="zh-Hant"?"zh-Hant":e==="zh-Hans"?"zh-Hans":e),Xt.forEach(a=>{try{a(e)}catch{}}),!0}function Bs(e){return Xt.add(e),()=>Xt.delete(e)}function A(){return O==="en"?"en-US":O==="ja"?"ja-JP":O==="zh-Hans"?"zh-CN":"zh-TW"}function Qt(){typeof document>"u"||(document.documentElement.lang=O==="zh-Hant"?"zh-Hant":O==="zh-Hans"?"zh-Hans":O)}const En={siteTitle:"每日數學選股",loading:"載入中…",disclaimer:"投資涉及風險，資訊僅供參考，非投資建議",footer:"投資涉及風險，資訊僅供參考，非投資建議",dataAsOf:"資料",taipei:"（台北）",navMain:"主要導覽",skipToContent:"跳到主要內容",navToday:"今日",navStrategies:"策略",navPaper:"模擬",navMore:"更多",navMoreClose:"關閉",navLogic:"邏輯",researchTitle:"研究",navResearch:"研究",navOptions:"選擇權",navEarnings:"讀財報",earningsTitle:"讀財報",earningsLead:"美股 Magnificent 7 與高關注財報摘要：公司在做什麼、關鍵數字、下一步看什麼——白話、每日更新，非投資建議。",earningsDisclaimer:"非投資建議。數字來自公開 Yahoo Finance；缺欄略過不顯示，不構成個人化投資建議。",earningsUsFocus:"以美股為主",earningsTwStub:"台股財報稍後開放（規劃中）",earningsSelectionTitle:"關注名單規則：",earningsSelectionFallback:"除了 Mag7，再挑未來 14 天內要公布財報、市值最大的美國大公司；也納入 Yahoo 當日成交最熱、近期剛公布或即將公布的股票。名單不滿時，用 45 天內的重要財報補上，最多 14 家。",earningsLatestDate:"最近財報",earningsReportedOn:"{date} 已公布",earningsResultTitle:"這次財報結果",earningsReportedHead:"{date} 已公布（{q} 那一季）。",earningsReportedEps:"每股盈餘（EPS）{a} 美元",earningsBeat:"，市場原本預估 {e}，高於預估 {p}%。",earningsMiss:"，市場原本預估 {e}，低於預估 {p}%。",earningsInline:"，與市場預估 {e} 相同。",earningsGaapNote:"這兩個數字都是調整後的算法（扣掉一次性或非現金項目），用同一套標準比；照會計準則算是 {g} 美元。",earningsNoSameBasis:"。這個數字含一次性收益或費用，市場預估沒有含，兩者不能直接比，所以不標高於或低於預估。",earningsNextUnknown:"下一次財報日期公司尚未公布。",earningsReportedPending:"{date} 已公布；這次的數字資料源還沒更新，明天再看。",earningsInDays:"還有 {n} 天",earningsToday:"今天公布",earningsWatchUpcoming:"{date} 公布，還有 {n} 天。重點看營收和每股盈餘（EPS）有沒有達到市場預估。",earningsWatchToday:"今天（美東時間）公布。重點看營收和每股盈餘（EPS）有沒有達到市場預估。",earningsWatchConsensus:"市場預估這次 EPS 約 {e} 美元。",earningsWatchTrend:"最近一年營收成長 {rev}、獲利成長 {eps}（Yahoo）。",earningsMag7Title:"Magnificent 7",earningsMag7Lead:"AAPL、MSFT、NVDA、AMZN、GOOGL／GOOG、META、TSLA——上次財報與下次日期（已知時）。",earningsMag7Badge:"Mag7",earningsHotTitle:"高關注／熱門財報",earningsHotLead:"依上方規則挑選；標籤說明為何入選。",earningsHotEmpty:"目前視窗內暫無符合條件的標的",earningsWhatItDoes:"這家公司在做什麼",earningsSchedTitle:"財報時程",earningsSchedLead:"依公布日期（美東時間）排好；點代號直接跳到那家公司。",earningsSchedDone:"已公布",earningsWhatToWatch:"下一步看什麼",earningsNextDate:"下次財報",earningsLastEps:"上次 EPS",earningsRevYoy:"營收年增",earningsEpsYoy:"獲利年增",earningsPe:"本益比",earningsForwardPe:"預估本益",earningsEstimate:"預估",earningsDataMissing:"資料不足",earningsTagPrimary:"14 日內・大型",earningsTagActives:"熱門成交・14 日內",earningsTagRecent:"近日已公布",earningsTagFallback:"45 日行事曆亮點",earningsTagOther:"關注",earningsPartialBlocker:"部分資料受阻",earningsRefreshHow:"資料會隨站點更新；若畫面異常請稍後再試。",earningsLoadError:"無法載入財報摘要（{msg}）",earningsEmpty:"財報摘要整理中，請稍後再看。",navLookup:"查股",lookupTitle:"查股／個股",lookupLead:"輸入美股或台股代碼，查看公司簡介、即時報價、財報重點與官方財報連結——白話整理；行情來自 Yahoo，官方申報連至 SEC／公開資訊觀測站。非投資建議。",lookupDisclaimer:"非投資建議。行情數字來自公開 Yahoo Finance；官方財報連結連至 SEC EDGAR／公開資訊觀測站。缺欄不顯示、不編造。即時抓取可能受網路或來源限制。",lookupInputLabel:"股票代碼",lookupPlaceholderUs:"例如 AAPL",lookupPlaceholderTw:"例如 2330 或 2330.TW",lookupHintUs:"美股：輸入代號如 AAPL、MSFT、NVDA",lookupHintTw:"台股：四碼代號如 2330（自動加 .TW；上櫃可試 .TWO）",lookupSearch:"查詢",lookupIdle:"輸入代碼後按查詢，即可查看報價與財報摘要。",lookupLoading:"正在向 Yahoo Finance 抓取…",lookupEmptyInput:"請輸入股票代碼",lookupInvalid:"代碼格式無法辨識。美股如 AAPL；台股如 2330 或 2330.TW",lookupNotFound:"找不到此代碼的報價。請確認市場分頁（美股／台股）與代碼是否正確。",lookupUnreachTitle:"即時報價暫時連不上——不是代碼打錯",lookupUnreachBody:"本站透過公開轉接服務向 Yahoo 讀取行情，現在對方拒絕連線或逾時（常見於轉接服務限流或網路壅塞）。請等一兩分鐘再按「重試」。下面先列出本站已整理好的官方資料與連結，不放任何猜的數字。",lookupRetry:"重試",lookupOfflineTag:"未含即時報價",lookupOfflineUnknown:"本站資料裡還沒有這檔；連線恢復後按「重試」就能確認代碼。",lookupOfflineDigestAsOf:"以上是本站 {at}（台北）整理的公開財報日程，不是即時資料。",lookupBizSrcDigest:"本站 {at}（台北）整理的 Yahoo 公開公司簡介",lookupEstSuffix:"（預估）",lookupOfflineFilingsNote:"近期 10-K／10-Q／8-K 清單要連上 SEC 才列得出來，暫時無法載入。",lookupError:"查詢失敗（{msg}）",lookupBizSourceLabel:"來源：",lookupBizSrcMops:"公開資訊觀測站・公司基本資料（主要經營業務）",lookupBizSrcTwOpenApi:"證交所／櫃買中心 OpenAPI 公司基本資料",lookupBizSrcSec:"SEC EDGAR 公司登記資料",lookupBizTwBasics:"{n}（{f}），{mk}公司，產業類別：{ind}。",lookupBizUsSic:"SEC 登記行業：{desc}（SIC {sic}）{ex}",lookupBizOfficialOnly:"公司簡介暫時抓不到，請看官方資料：",lookupBusiness:"公司在做什麼",lookupQuoteStats:"報價與關鍵數據",lookupFinancials:"財務摘要",lookupEarnings:"財報重點",lookupPrevClose:"前收",lookupVolume:"成交量",lookupDayRange:"今日區間",lookup52w:"52 週高低",lookupMarketCap:"市值",lookupEps:"每股盈餘",lookupBeta:"Beta",lookupDivYield:"殖利率",lookupRevenue:"營收",lookupGrossMargin:"毛利率",lookupProfitMargin:"淨利率",lookupEpsConsensus:"預估 EPS",lookupEpsSurprise:"EPS 驚喜",lookupSources:"來源",lookupPartial:"部分進階欄位暫無法取得（已顯示可得數字，未編造）。",lookupOfficialFilings:"官方財報",lookupOfficialFilingsLead:"以下連結通往官方申報與公開資訊；美股可另列近期 10-K／10-Q／8-K（公開可抓取時）。數字不編造。",lookupSourceOfficial:"官方來源",lookupSourceQuote:"行情來源",lookupSourceCompany:"公司網站",lookupSecEdgarSearch:"SEC EDGAR 公司申報查詢",lookupSecEdgarBrowse:"SEC EDGAR 公司瀏覽頁",lookupSecFormsFilter:"SEC 10-K／10-Q 等年季報篩選",lookupMopsFinancialBook:"公開資訊觀測站｜財務報告書",lookupMopsFinancialQuery:"公開資訊觀測站｜財務報告查詢頁",lookupMopsCompany:"公開資訊觀測站｜公司基本資料",lookupMopsMaterial:"公開資訊觀測站｜重大訊息",lookupTwseIsin:"證交所 ISIN／基本資料查詢",lookupTpexCompany:"櫃買中心｜公司資料",lookupYahooTwQuote:"Yahoo 奇摩股市（行情，非正式財報）",lookupCompanyWebsite:"公司官網",lookupInvestorRelations:"投資人關係／IR（公開資料）",lookupRecentFilings:"近期官方申報",lookupFilingForm:"表單",lookupFilingDate:"申報日",lookupFilingDoc:"文件",lookupCikLabel:"CIK",lookupFilingsListUnavailable:"近期申報清單暫時無法載入（網路或來源限制）。",lookupFilingsListEmpty:"目前沒有可列示的近期 10-K／10-Q／8-K。",lookupFilingsLinksStillWork:"上方官方連結仍可開啟查閱。",lookupFilingsTwNote:"台股請以公開資訊觀測站（MOPS）為官方財報來源；下方亦附行情頁供對照。",lookupFilingsCikUnavailable:"尚無法對應 SEC CIK；仍可透過上方 EDGAR 以代號查詢。",navSoxl:"SOXL",soxlTitle:"SOXL 半導體槓桿",soxlLead:"Direxion 每日半導體多頭 3 倍 ETF：最新報價、異常／事件、相關新聞，以及 SEC N-PORT 持股權重與估算貢獻——白話整理，非投資建議。",soxlDisclaimer:"非投資建議。SOXL 為約 3 倍日槓桿 ETF，波動與虧損風險極高；持股權重來自 SEC N-PORT（非當日），貢獻度為估算。",soxlHeroLabel:"SOXL 最新報價",soxlFundFallback:"Direxion Daily Semiconductor Bull 3X Shares",soxlRegularClose:"正規收盤",soxlOvernight:"盤後／夜盤",soxlLeverageNote:"SOXL 目標約為 ICE Semiconductor Index 單日表現的 3 倍；隔夜與多日累積不可用簡單 3 倍推估。",soxlHoldingsAsOf:"持股權重截至",soxlHoldingsNotSameDay:"最新 N-PORT，非今日即時",soxlEventsTitle:"事件／異常",soxlNewsTitle:"相關新聞",soxlNewsEmpty:"暫無相關新聞",soxlNewsLead:"依日期由新到舊，共 {n} 則（多為英文原文，點卡片看全文）。",soxlNewsLatest:"最新",soxlNewsAgeToday:"資料日當天",soxlNewsAgeDays:"{n} 天前",soxlNewsOlder:"較早的新聞（再 {n} 則）",soxlHoldingsTitle:"持股與估算貢獻",soxlHoldingsLead:"權重來自美國證管會（SEC）公開的 SOXL 持股季報（N-PORT）；現金與指數交換常佔大宗，個股漲跌則抓最近一個美股交易日的收盤。",soxlHoldingsEmpty:"持股清單整理中，請稍後再看。",soxlColName:"標的",soxlColWeight:"權重",soxlColReturn:"日報酬",soxlColContrib:"估算貢獻",soxlColReasons:"白話原因",soxlContributionHint:"估算貢獻：這檔在基金裡的比重，乘上它最近一天的漲跌，約等於它把整籃股票推高或拉低多少個百分點（還沒乘 3 倍槓桿，不等於 SOXL 實際漲跌）",soxlSourceN:"來源 {n}",soxlOverallTitle:"為何漲／為何跌",soxlWhyUp:"偏多時常見原因",soxlWhyDown:"偏空時常見原因",soxlRefreshHow:"資料會隨站點更新；若畫面異常請稍後再試。",soxlLoadError:"無法載入 SOXL 桌面（{msg}）",soxlNoDailyMove:"不適用",soxlPp:"百分點",soxlReturnAsOf:"{date} 收盤",soxlTypeOther:"其他",soxlTypeSwap:"指數交換合約",soxlTypeCash:"現金／貨幣基金",soxlTypeEquity:"個股",soxlHoldingsLeadDated:"權重：SEC 官方持股季報 N-PORT，統計到 {date}（不是今天即時持股）。漲跌：各個股最近一個美股交易日收盤（{day}）。現金與指數交換合約常佔一大塊，本身不太會漲跌。",navTxf:"台指期",txfTitle:"台指期",txfLead:"臺灣加權現貨對臺股期貨：近月／次月報價、基差、成交與未平倉、三大法人部位、保證金與到期日——全部來自期交所／證交所公開資料，白話整理，非投資建議。",txfDisclaimer:"投資涉及風險，資訊僅供參考，非投資建議。美股與台指期分欄；數字缺欄不捏造。",txfHeroLabel:"臺股期貨近月報價",txfNearBadge:"近月",txfNextBadge:"次月",txfSettle:"結算價",txfVolume:"成交量",txfOI:"未平倉",txfSessionDate:"行情日",txfSpotLabel:"加權現貨",txfBasisLabel:"基差",txfBasisHint:"基差＝近月期貨 − 現貨；正值表示期貨相對現貨溢價。",txfMultiplierShort:"大台乘數 NT${n}／點（紙上損益＝點數差×乘數×口數）",txfExpiredNote:"{m} 契約已在 {d} 到期，期交所公告最後結算價 {p}；近月改看 {n}。",txfContractsTitle:"契約：大台／小台／微台",txfContractsLead:"一般交易時段行情。月契約最後交易日依官方「第三個星期三」規則推算，假日調整請對照期交所公告。",txfMultLabel:"契約乘數",txfPerPoint:"／點",txfMarginInitial:"原始保證金",txfMarginMaint:"維持保證金",txfColMonth:"月份",txfColLast:"最新",txfColSettle:"結算",txfColChange:"漲跌",txfColVolume:"成交量",txfColOI:"未平倉",txfColLTD:"最後交易日",txfInstTitle:"三大法人期貨部位",txfInstLead:"未平倉多空與當日淨買賣（期交所，截至 {date}）",txfInstFoot:"三大法人為彙總結果，不代表單一機構策略。",txfColParty:"身份",txfColLongOI:"多方未平倉",txfColShortOI:"空方未平倉",txfColNetOI:"淨未平倉",txfColNetVol:"淨買賣口數",txfCalendarTitle:"結算／選擇權彙總",txfNextLTD:"近月最後交易日",txfNearMonth:"近月",txfNextMonth:"次月",txfLTDRule:"月契約最後交易日＝交割月份第三個星期三。",txfRecentSettle:"近期最後結算價",txfPcrTitle:"臺指選擇權 P/C",txfPcrVol:"成交量比",txfPcrOI:"未平倉比",txfExplainTitle:"白話說明",txfExplain1:"台指期（TX）是以臺灣加權股價指數為標的的指數期貨，採現金交割；小台（MTX）與微台（TMF）規格較小，方便調整部位。",txfExplain2:"基差＝期貨價 − 現貨指數。升水（正基差）表示期貨貴於現貨；貼水則相反。基差會隨到期日逼近而收斂。",txfExplain3:"未平倉（OI）是尚未平倉的契約口數，反映市場留倉規模，不是當日漲跌原因本身。",txfExplain4:"紙上損益可用：點數差 × 契約乘數 × 口數（大台每點 NT$200、小台 NT$50、微台 NT$10）。保證金以期交所公告為準。",txfSourcesTitle:"資料來源",txfLoadError:"無法載入台指期桌面（{msg}）",navPodcasts:"名人podcast",navLetters:"股東信",navManbao:"曼報 Pro",lettersTitle:"巴菲特的股東信",lettersLead:"選定年份後，在這一頁打開波克夏官方原文。旁邊是讀過後整理的投資要點，不是全文，也不是買賣建議。官方頁不允許嵌入。",lettersDisclaimer:"要點是我們的話，不是引用信的原文。1965–1976 年沒有單獨公開頁，官方索引只從 1977 年起。2025 年是 Greg Abel 的第一封信。",lettersMenuLead:"先選時期，再選年份。原文在波克夏官方網站閱讀，這裡只留要點。",lettersReadBadge:"已讀要點",lettersLinkBadge:"僅連結",lettersOpen:"官方原文",lettersReaderOpen:"閱讀官方原文",lettersReaderOpenPdf:"閱讀官方 PDF",lettersReaderNote:"波克夏不允許把信嵌進其他網站，所以這裡不放全文。按下面的按鈕，在官方頁面閱讀。",lettersReaderRegion:"官方原文",lettersOfficialHost:"原文在 berkshirehathaway.com，離開本站後由波克夏提供。",lettersYearRail:"年份",lettersMissing:"找不到這一年的官方連結。",lettersLinkOnlyNote:"這封沒有另外整理要點，請直接讀官方頁。",lettersAuthor:"作者",lettersBack:"回目錄",manbaoTitle:"曼報 Pro",manbaoLead:"付費內文不轉載。公開長文只放讀過後的短摘要；會員限定只列公開索引上的標題與連結。",manbaoDisclaimer:"不是投資建議，也不是曼報的授權轉載。Pro 正文留在官方網站。",manbaoMenuLead:"先選分類。公開長文有摘要；Pro 只有標題與官方連結。",manbaoPublicBadge:"公開摘要",manbaoPaywallBadge:"僅連結",manbaoOpen:"官方頁面",manbaoBack:"回目錄",manbaoCatPublic:"公開長文",manbaoCatDecode:"商業解碼",manbaoCatTech:"科技曼讀",manbaoCatGiants:"巨人之聲",manbaoCatClub:"曼報俱樂部",manbaoCatAbout:"入口",lettersCatEarly:"1977–1989",lettersCat90:"1990–1999",lettersCat00:"2000–2009",lettersCat10:"2010–2019",lettersCat20:"2020–2025",lettersCatSpecial:"特別信",podcastsTitle:"名人podcast",podcastsLead:"精選投資人／主持人公開訪談與 Podcast 框架整理：可掃讀論點、市場分欄、候選狀態標示清楚——非投資建議。",podcastsDisclaimer:"非投資建議。本區整理公開訪談與研究書庫已有資料；數字與做法標示來源，不構成個人化建議。數學閘門未通過者僅候選／觀察。",podcastsFeatured:"精選",podcastsStubBadge:"候選摘要",podcastsGodzillaHandle:"哥吉拉 · @godzilla.us",podcastsGooayeTitle:"Gooaye 股癌（謝孟恭）",podcastsGooayeLead:"台灣市場／總經／風險／散戶心理 Podcast；集數重點整理自公開 RSS 節目指引（非逐字稿、非投資建議）。",podcastsGooayeMarket:"以台股為主 · 美／台分欄",podcastsGooayeStubNote:"輕量 stub：完整條目與可計算規則在研究書庫；此處不發明集數引言。",podcastsGooayePoint1:"先管風險與部位，再談單一標的故事",podcastsGooayePoint2:"護國神山供應鏈用籃子強弱看，不單壓一檔",podcastsGooayePoint3:"美股用利率方向當風險偏好代理；台股另算",podcastsGotoResearch:"到研究書庫看完整條目",podcastsGooayeApple:"Apple Podcasts",podcastsCatMenu:"分類選單",podcastsCategories:"名人podcast分類",podcastsMenuLead:"先選分類再進入內容——不把長文全部攤在同一頁。",podcastsOpenCategory:"開啟此分類",podcastsLatestEpisode:"最新一集：{title}",podcastsLatestPost:"最新貼文：{title}",podcastsLatestMeta:"{date} 上架・共 {n} 集",podcastsLatestMetaPosts:"{date} 發表・共 {n} 篇",podcastsNewBadge:"本週新集",gooayeLibraryBadge:"集數庫",gooayeDisclaimer:"候選／觀察；數學閘關閉。標「已聽寫」者：下載公開音檔＋語音轉文字後撰寫股票重點分析。標「僅節目說明」者：僅 RSS／節目說明，未聽寫。主持人觀點、候選狀態；非投資建議。",gooayeLoading:"載入股癌集數庫…",gooayeLoadError:"無法載入集數庫（{msg}）",gooayeEpisodeCount:"共 {n} 集（公開 RSS）",gooayeAsOf:"資料截至 {date}（台北）",gooayeEmptyCount:"其中 {n} 集公開文字不足，僅列標題",gooayeSearchLabel:"搜尋集數",gooayeSearchPlaceholder:"標題、集數或關鍵字",gooayeSourceLine:"來源：",gooayeKeyPoints:"重點整理",gooayeTeaserKicker:"主持人開場短語",gooayeNotesThin:"公開節目指引幾乎只有標題／短語，無更多可整理文字。",gooayeTeaserNote:"這集公開的節目說明只有開場短語（其餘多半是業配廣告，已幫你拿掉）；我們還沒聽音檔，也不自己補內容。",gooayeListen:"收聽（SoundOn）",gooayeLoadMore:"再顯示 {n} 集（尚餘 {left}）",gooayeShowingAll:"已顯示全部 {n} 集",gooayeNoResults:"沒有符合的集數。",gooayeUntitled:"未命名集數",gooayeBadgeListened:"已聽寫",gooayeBadgeRssOnly:"僅節目說明",gooayeStockAnalysis:"股票重點分析（已聽寫）",gooayeRssTeaserToggle:"公開節目說明（RSS）",gooayeListenedAt:"聽寫於 {date}（台北）",gooayeListenedCount:"已聽寫 {n} 集",gooayeRssOnlyNote:"此集尚未聽音檔；以上僅整理公開 RSS／節目說明，非聽寫分析。",podcastsXiaojunTitle:"張小珺jùn｜商業訪談錄",podcastsXiaojunHandle:"張小珺 · 商業／科技長訪談",podcastsXiaojunLead:"以中國科技與商業人物為主的長篇訪談；集數庫來自公開 RSS 節目說明。標「已聽寫」者另附股票／產業重點（候選／觀察，非投資建議）。",podcastsXiaojunMarket:"以中國科技產業為主 · 跨市場觀察",podcastsXiaojunApple:"在 Apple Podcasts 收聽",xiaojunLibraryBadge:"集數庫",xiaojunDisclaimer:"候選／觀察；數學閘關閉。標「已聽寫」者：下載公開音檔＋語音轉文字後撰寫股票／產業重點。標「僅節目說明」者：僅 RSS／節目說明，未聽寫。主持人觀點；非投資建議。",xiaojunLoading:"載入張小珺集數庫…",xiaojunLoadError:"無法載入集數庫（{msg}）",xiaojunEpisodeCount:"共 {n} 集（公開 RSS）",xiaojunAsOf:"資料截至 {date}（台北）",xiaojunEmptyCount:"其中 {n} 集公開文字不足，僅列標題",xiaojunSearchLabel:"搜尋集數",xiaojunSearchPlaceholder:"標題、集數或關鍵字",xiaojunSourceLine:"來源：",xiaojunKeyPoints:"重點整理",xiaojunNotesThin:"公開節目指引幾乎只有標題／短語，無更多可整理文字。",xiaojunTeaserNote:"以上僅整理公開 RSS／節目說明，未聽音檔、未發明內容。",xiaojunListen:"在 Apple Podcasts 收聽",xiaojunLoadMore:"再顯示 {n} 集（尚餘 {left}）",xiaojunShowingAll:"已顯示全部 {n} 集",xiaojunNoResults:"沒有符合的集數。",xiaojunUntitled:"未命名集數",xiaojunBadgeListened:"已聽寫",xiaojunBadgeRssOnly:"僅節目說明",xiaojunStockAnalysis:"股票／產業重點分析（已聽寫）",xiaojunRssTeaserToggle:"公開節目說明（RSS）",xiaojunListenedAt:"聽寫於 {date}（台北）",xiaojunListenedCount:"已聽寫 {n} 集",xiaojunRssOnlyNote:"此集尚未聽音檔；以上僅整理公開 RSS／節目說明，非聽寫分析。",podcastsWhynottvTitle:"WhynotTV Podcast",podcastsWhynottvHandle:"Tairan He · AI／機器人長訪談",podcastsWhynottvLead:"聚焦 AI、機器人與科研創業的長篇訪談；集數庫來自公開 Anchor RSS。標「已聽寫」者另附產業重點（候選／觀察，非投資建議）。",podcastsWhynottvMarket:"AI／機器人與科研創業 · 跨市場觀察",podcastsWhynottvApple:"在 Apple Podcasts 收聽",whynottvLibraryBadge:"集數庫",whynottvDisclaimer:"候選／觀察；數學閘關閉。標「已聽寫」者：下載公開音檔＋語音轉文字後撰寫產業重點。標「僅節目說明」者：僅 RSS／節目說明，未聽寫。主持人觀點；非投資建議。",whynottvLoading:"載入 WhynotTV 集數庫…",whynottvLoadError:"無法載入集數庫（{msg}）",whynottvEpisodeCount:"共 {n} 集（公開 RSS）",whynottvAsOf:"資料截至 {date}（台北）",whynottvEmptyCount:"其中 {n} 集公開文字不足，僅列標題",whynottvSearchLabel:"搜尋集數",whynottvSearchPlaceholder:"標題、集數或關鍵字",whynottvSourceLine:"來源：",whynottvKeyPoints:"重點整理",whynottvNotesThin:"公開節目指引幾乎只有標題／短語，無更多可整理文字。",whynottvTeaserNote:"以上僅整理公開 RSS／節目說明，未聽音檔、未發明內容。",whynottvListen:"在 Apple Podcasts 收聽",whynottvLoadMore:"再顯示 {n} 集（尚餘 {left}）",whynottvShowingAll:"已顯示全部 {n} 集",whynottvNoResults:"沒有符合的集數。",whynottvUntitled:"未命名集數",whynottvBadgeListened:"已聽寫",whynottvBadgeRssOnly:"僅節目說明",whynottvStockAnalysis:"股票／產業重點分析（已聽寫）",whynottvRssTeaserToggle:"公開節目說明（RSS）",whynottvListenedAt:"聽寫於 {date}（台北）",whynottvListenedCount:"已聽寫 {n} 集",whynottvRssOnlyNote:"此集尚未聽音檔；以上僅整理公開 RSS／節目說明，非聽寫分析。",podcastsZhangJunanTitle:"張濬安",podcastsZhangJunanHandle:"et220870 · Blogspot／PTT",podcastsZhangJunanLead:"公開部落格與 PTT 發文整理：績效覆盤、交易紀律、券商／房貸實務與早期操作日誌。標「已讀分析」者已讀全文；標「僅標題」者公開正文不可得。候選／觀察，非投資建議。",podcastsZhangJunanMarket:"台股／交易實務 · 個人覆盤",zhangJunanLibraryBadge:"文章庫",zhangJunanDisclaimer:"候選／觀察；數學閘關閉。標「已讀分析」：已讀公開正文（部落格全文或 PTT 原文＋留言）後撰寫股市／資產重點。標「僅標題」：公開頁正文不可讀或已刪。作者觀點；非投資建議。不納入選股清單。",zhangJunanLoading:"載入張濬安文章庫…",zhangJunanLoadError:"無法載入文章庫（{msg}）",zhangJunanPostCount:"共 {n} 篇（公開列表）",zhangJunanAsOf:"資料截至 {date}（台北）",zhangJunanAnalyzedCount:"已讀分析 {n} 篇",zhangJunanTitleOnlyCount:"其中 {n} 篇僅標題（正文不可讀）",zhangJunanSearchLabel:"搜尋文章",zhangJunanSearchPlaceholder:"標題、看板、關鍵字",zhangJunanSourceLine:"來源：",zhangJunanKeyPoints:"重點整理",zhangJunanStockAnalysis:"股市／資產重點分析（已讀）",zhangJunanNotesThin:"公開文字不足，僅列標題與連結。",zhangJunanTitleOnlyNote:"公開頁正文已刪除或無法解析；以上不臆造內容。",zhangJunanOpenBlog:"開啟原文（部落格）",zhangJunanOpenPtt:"開啟原文（PTT）",zhangJunanLoadMore:"再顯示 {n} 篇（尚餘 {left}）",zhangJunanShowingAll:"已顯示全部 {n} 篇",zhangJunanNoResults:"沒有符合的文章。",zhangJunanUntitled:"未命名文章",zhangJunanBadgeAnalyzed:"已讀分析",zhangJunanBadgeTitleOnly:"僅標題",zhangJunanSourceBlog:"部落格",zhangJunanSourcePtt:"PTT",zhangJunanCommentSummary:"留言重點",zhangJunanFilterAll:"全部",zhangJunanFilterBlog:"部落格",zhangJunanFilterPtt:"PTT",zhangJunanFilterSeriesAll:"全部子分類",zhangJunanSourceFilters:"來源篩選",zhangJunanSeriesFilters:"子分類篩選",researchCatMenu:"分類選單",researchCategories:"研究分類",researchMenuLead:"先選類型／市場／狀態，再瀏覽該分類條目。",researchOpenCategory:"開啟此分類",researchCatBooks:"書籍",researchCatPapers:"論文",researchCatPodcasts:"Podcast",researchCatUs:"美股焦點",researchCatTw:"台股焦點",researchCatCandidate:"候選",researchCatWatch:"觀察中",researchBackMenu:"回分類選單",researchStatusFilters:"狀態",godzillaTitle:"哥吉拉",godzillaLead:"Threads 受訪者「哥吉拉」的美股框架整理：時間與健康、RSU 再配置、基本面、能力圈、稅務節奏、選擇權工具——白話卡片，非投資建議。",godzillaDisclaimer:"非投資建議。整理自公開訪談；數字與做法標示為受訪者自述，不構成個人化建議。數學閘門未通過，僅候選／觀察。",godzillaHeroLabel:"哥吉拉框架總覽",godzillaKicker:"候選框架 · 美股為主",godzillaTagline:"用健康的時間換自由；長股為核、選擇權為輔；稅務決定換倉節奏。",godzillaBadgeCandidate:"候選",godzillaBadgeWatch:"觀察中",godzillaUsFocus:"以美股為主",godzillaSelfReport:"受訪者自述",godzillaListenedBadge:"已聽寫",godzillaStockTitle:"股票重點分析（已聽寫）",godzillaStockLead:"依公開 YouTube 訪談音訊＋語音轉寫整理的受訪者觀點（候選／觀察；非投資建議）。",godzillaStock1:"時間與健康優先於再堆金錢／RSU；金錢買不回時間，退休目標會隨 RSU 累積而上修。",godzillaStock2:"美股科技薪資結構高度依賴 RSU；股價上漲會放大總報酬，也放大單一公司集中風險。",godzillaStock3:"進場時點：特斯拉较早布局自覺「可更早出場會賺更多」；Meta 約在相對低檔區間進入（受訪者自述）。",godzillaStock4:"下一波關注偏 B2C AI 應用落地；當下顯見案例如 Tesla FSD、Palantir，其餘仍在觀察。硬體／AI 資本開支仍在成長，但多數應用仍偏 B2B。",godzillaStock5:"即便看好 NVIDIA，也不主張把倉位壓在單一公司；美國 W2／稅務計算下，高薪＋集中持股需一起規劃。",godzillaStock6:"台股無資本利得稅 vs 美國稅負：流動性／進出方便是優點，稅制誘因不同，不能直接照搬美股玩法。",godzillaStockNote:"轉寫模型：faster-whisper small int8。來源影片公開可查；數字與標的均為訪談中受訪者觀點，候選／觀察。",godzillaSourceLabel:"來源",godzillaSourceCite:"Terry × 哥吉拉",godzillaYoutube:"觀看 YouTube 訪談",godzillaThesesTitle:"核心論點",godzillaThesesLead:"十條可掃讀重點；細節皆為受訪者自述。",godzillaThesis1Title:"時間與健康重於再堆 RSU",godzillaThesis1Body:"退休目標常會膨脹（例如自述從約 3,000 萬美元調到 6,000 萬，再加上住房與子女）；停下來往往是身體撐不住。用健康的 40 多歲換旅行與自由，和 50–60 歲很不一樣。",godzillaThesis2Title:"美股 RSU 改變誘因",godzillaThesis2Body:"四年歸屬、與公司利益綁在一起；對比台股現金獎金較少用來買自家股票。",godzillaThesis3Title:"歸屬當日賣出、轉到信念標的",godzillaThesis3Body:"既得 RSU 當日賣出，再配置到有信念的名字（其例：NVDA），避免薪水＋未歸屬全押同一籃。",godzillaThesis4Title:"只看基本面",godzillaThesis4Body:"看營收／EPS 趨勢；忽略華爾街目標價；新聞噪音多半有害。",godzillaThesis5Title:"能力圈：硬體／科技",godzillaThesis5Body:"能力圈在硬體與科技——NVDA 權重最高；亦提 PLTR、AVGO、TSM；很少碰科技外。指數部位現在較小，終局想像多數在指數。",godzillaThesis6Title:"稅務決定換倉節奏",godzillaThesis6Body:"高 W2 收入時資本利得稅重；離職後可多年把個股輪換成指數、把稅負控在可接受範圍；賣出 Covered Call 可緩衝下跌。",godzillaThesis7Title:"選擇權是工具",godzillaThesis7Body:"多半當卖方（Covered Call／Cash-secured Put）；少數做多買權／LEAP，僅在恐慌或價格與基本面背離時；接受權利金可能歸零；從不裸賣。",godzillaThesis8Title:"Covered Call：被指派就延後",godzillaThesis8Body:"有被指派風險就往後換月（roll out）；不要為了小權利金去履約或賣掉核心持股；不舒服就少賣合約。",godzillaThesis9Title:"進場等趨勢",godzillaThesis9Body:"等 1–2 次乾淨財報確認趨勢，即使成本墊高也接受；有閒錢就持續買好公司；不追熱門明牌。",godzillaThesis10Title:"美／台觀察分欄",godzillaThesis10Body:"美股資本利得稅→傾向抱更久；台股無資本利得＋有證交稅→周轉較高、投機文化較重（僅觀察，非操作指令）。",godzillaChecklistTitle:"作法清單",godzillaChecklistLead:"可執行的自我檢查，不是下單清單。",godzillaCheck1:"物慾低；別讓「夠了」的數字一直往上漲。",godzillaCheck2:"長股為核心；選擇權是衛星／避險／偶爾槓桿。",godzillaCheck3:"部位：不借錢；接受不了歸零，就別碰選擇權。",godzillaCheck4:"選擇權優先流動性高的大型股。",godzillaCheck5:"終局配置草圖：約 80% 寬基指數，小袖口參與產業（＋偶爾小額買權）。",godzillaCheck6:"PLTR 例子：B2B 靠前線工程師變現；若商業成長失望就減碼。",godzillaOptionsTitle:"選擇權用法",godzillaOptionsLead:"卖方為主；买方極少、僅在極端偏離時。",godzillaOpt1:"主力：Covered Call、Cash-secured Put。",godzillaOpt2:"小部位長買權／LEAP：恐慌或價格脫離基本面時。",godzillaOpt3:"權利金可全部虧完；從不裸倉。",godzillaOpt4:"被指派風險：往後換月；核心持股不為小權利金賣出。",godzillaRsuTitle:"RSU、稅務與輪換",godzillaRsuLead:"誘因、分散與離職後的稅務節奏。",godzillaRsu1:"歸屬當日賣出 RSU，再配置到信念標的（例：NVDA）。",godzillaRsu2:"在職高稅負時少動大額已實現利得；離職後多年輪換個股→指數。",godzillaRsu3:"Covered Call 作為下跌緩衝，不是賭方向。",godzillaTwTitle:"台股觀察",godzillaTwLead:"與美股框架分開；僅文化／稅制觀察。",godzillaTwBody:"美股有資本利得稅，傾向長期持有；台股無資本利得稅、有證交稅，周轉與短線文化較明顯。此頁主軸仍是美股框架，台股僅作對照，不寫進正式篩選。",godzillaGateNote:"尚未寫進正式篩選",godzillaGateDetail:"狀態：候選／strategyCandidate=watch。數學閘門關閉——未接入即時篩選器或模擬交易；僅供閱讀與對照。",jensenTitle:"黃仁勳／Jensen Huang",jensenHandle:"Stanford Entrepreneurial Thought Leaders · NVIDIA",jensenLead:"Stanford STVP／Entrepreneurial Thought Leaders 公開演講整理：視角、需求與摩爾定律、文化、現金現實、再發明——候選／觀察，非投資建議。",jensenDisclaimer:"非投資建議。整理自 Stanford Online 公開演講（約 2009；YouTube 2011 上傳）；論點來自講者自述主題，不構成個人化建議。數學閘門未通過，僅候選／觀察。",jensenHeroLabel:"黃仁勳演講重點",jensenKicker:"候選演講 · 美股科技／半導體創業",jensenTagline:"視角勝過空泛「願景」；用文化與再發明撐住長週期公司建設。",jensenUsFocus:"以美股／科技為主",jensenTalkBadge:"公開演講",jensenListenedBadge:"已聽寫",jensenStockTitle:"股票／事業重點（已聽寫）",jensenStockLead:"依公開 Stanford ETL 訪談影片音訊＋語音轉寫整理（約2009；歷史觀點，非當下財報）。候選／觀察；非投資建議。",jensenStock1:"創業敘事（1993）：押注 PC＋3D／遊戲會成大市場；VC／長輩當時不信「為了打遊戲開公司」。",jensenStock2:"競爭：消費級3D一度湧入數十～上百家；NVIDIA自述最終成僅存的電腦繪圖公司——關鍵是看懂事業本質（半導體／Moore's Law 如競爭律）與持續重塑，而非只靠執行。",jensenStock3:"可程式著色器轉型：主動吞噬自己成功的固定功能產品；第一代幾乎拖垮公司，但自認不做會死於 Moore's Law 節奏。",jensenStock4:"資源配置：競爭決定價格，CEO決定要不要接案；看關鍵資源相對市場需求與機會成本，不只會計成本。",jensenStock5:"文化：創新需容忍計算過的失敗；新創定義＝幾乎一直快倒閉。通用化 GPU（瑞士刀）有偏離利基風險，卻是延長產業壽命的路徑。",jensenStock6:"時間錨點：本場為歷史談（預現代AI訓練熱潮），勿直接外推今日資料中心財報。NVIDIA為講者公司；候選／觀察。",jensenStockNote:"轉寫：faster-whisper small int8（en）。來源 YouTube Xn1EsFe7snQ／Stanford ETL。歷史訪談觀點。",jensenMeta:"Stanford Online · STVP ETL · 約 1:03:38 · 上傳 2011-06-23",jensenSourceCite:"Jen-Hsun Huang · Stanford Online",jensenYoutube:"觀看 YouTube 演講",jensenOpenYoutube:"在 YouTube 開啟完整影片",jensenEmbedTitle:"Jen-Hsun Huang：Stanford student and Entrepreneur（Stanford Online）",jensenEcorner:"Stanford eCorner／STVP 相關剪輯",jensenHighlightsTitle:"演講重點（白話）",jensenHighlightsLead:"五條可掃讀主題；僅整理公開演講中反覆出現的論點，非逐字稿。",jensenH1Title:"視角，而非空泛「願景」",jensenH1Body:"人人都有視角。NVIDIA 早期押注：個人電腦加上便宜的 3D 會打開遊戲市場（後來也談到 Keyhole→Google Earth），當時對許多 VC 而言市場幾乎是零。",jensenH2Title:"無窮需求與摩爾定律",jensenH2Body:"新類別尚未被定價時，有時要暫時忽略顧客回饋；先 rinse-and-repeat，再在「夠好」扼殺媒介前重新發明（固定功能→可程式著色器／GeForce FX 近死經驗、CG 語言）。",jensenH3Title:"文化：敢冒算過的風險",jensenH3Body:"創新需要計算過的風險、容忍快速失敗、智識誠實、願意改道；動機是熱情與目的，而非「把公司賣掉」。",jensenH4Title:"現金與新創現實",jensenH4Body:"永遠在募資、省錢或賺錢；新創幾乎總是瀕臨倒閉。VC 更押人與夠大的市場，而非完美商業計畫。",jensenH5Title:"再發明：成功也要拆掉重建",jensenH5Body:"每一次成功終須拆解再建；黃仁勳談的是長視野公司建設，不是連續翻轉出場。",jensenTwTitle:"美／台分欄（僅脈絡）",jensenTwLead:"本條目市場主軸為美股科技／半導體公司建設；台灣僅作供應鏈脈絡，不發明台股標的。",jensenTwBody:"NVDA 作為美股半導體／運算平台公司，供應鏈與台灣晶圓製造、封測生態高度相關——此處僅作產業脈絡註記，不列台股清單，也不寫進正式篩選。",jensenGateNote:"尚未寫進正式篩選",jensenGateDetail:"狀態：候選／strategyCandidate=watch。數學閘門關閉——未接入即時篩選器或模擬交易；僅供閱讀與對照。",jensenWatchCta:"在 YouTube 觀看",jensenEmbedBlockedNote:"此演講由擁有者設定為僅能在 YouTube 觀看（無法於本站內嵌播放）。",optionsTitle:"美股選擇權",optionsLead:"以 McMillan《選擇權策略完全手冊》策略族為主：先看波動與風險形狀，再用公開 Yahoo 鏈結學習——非投資建議。",optionsDisclaimer:"非投資建議；選擇權風險高。僅供教育與公開數據篩選，不構成個人化下單建議。",optionsBookBadge:"這本書",optionsBookCite:"主要參考書",optionsBookLead:"Lawrence G. McMillan《選擇權策略完全手冊》增訂第五版：依看法與波動高低對應策略族（原創摘要，非原文）。",optionsBookFallbackTitle:"選擇權策略完全手冊（McMillan）",optionsGotoResearch:"到研究書庫看完整條目",optionsUsOnly:"僅美股",optionsQualityTitle:"標的輕量財報檢核",optionsQualityLead:"次要濾網：本益、淨值、負債、ROE、營收／獲利趨勢。趨勢＝年增率（最新一季對去年同一季；至少要 5 季公開資料；±8% 內算持平）。缺年增率就明示，不改用較近的季比；不作薦股。",optionsViewTitle:"選擇權觀點（McMillan）",optionsViewLead:"公開期權鏈：ATM 隱含波動、歷史波動、量能偏向；策略族為教育說明。",optionsMcmillanFirst:"先對齊波動高低與風險形狀，再想策略族——不是先猜漲跌再硬套。",optionsPe:"本益比",optionsPb:"股價淨值",optionsDebt:"負債／權益",optionsRoe:"ROE",optionsRevTrend:"營收趨勢",optionsEarnTrend:"獲利趨勢",optionsGate:"品質閘",optionsGatePass:"通過",optionsGateWatch:"觀察",optionsGateFail:"偏弱",optionsGateIncomplete:"資料不足",optionsDataMissing:"資料不足",optionsForwardPe:"預估本益",optionsTrendUp:"成長 {pct}%",optionsTrendDown:"下滑 {pct}%",optionsTrendFlat:"持平 {pct}%",optionsAtmIv:"ATM 隱含波動",optionsHv:"歷史波動（約 1 月）",optionsIvHv:"IV／HV",optionsVolRegime:"波動狀態",optionsRegimeIvRich:"隱含偏高",optionsRegimeIvCheap:"隱含偏低",optionsRegimeIvFair:"大致均衡",optionsRegimeIvOnly:"僅有 IV",optionsCallPutVol:"買權／賣權成交量",optionsAtmStrike:"近價履約價",optionsExpiry:"到期日",optionsSkewPutHeavy:"賣權量較重",optionsSkewCallHeavy:"買權量較重",optionsSkewBalanced:"量能大致均衡",optionsEduSetups:"策略族（教育）",optionsEduSetupsLead:"依看法＋波動狀態挑選家族；綠框「較契合」表示常和目前 IV／HV 狀態一起討論（仍非建議）。",optionsSetupCoveredCall:"備兌買權（Covered Call）",optionsSetupCoveredCallBody:"已持有股票時賣出買權，換取權利金；上漲空間被履約價「蓋住」。",optionsSetupCoveredCallWarn:"最大利潤有天花板；大跌時股票虧損仍在。",optionsSetupProtectivePut:"保護性賣權（Protective Put）",optionsSetupProtectivePutBody:"持股同時買進賣權，像買保險：下跌有地板，但要付保費。",optionsSetupProtectivePutWarn:"保險成本會吃掉報酬；若波動已很貴，保費更痛。",optionsSetupVertical:"垂直價差（Vertical）",optionsSetupVerticalBody:"同到期、不同履約價的買權或賣權組合，把最大損益框在可計算區間。",optionsSetupVerticalWarn:"方向看錯仍會虧；好處是虧損有上限。",optionsSetupCalendar:"日曆／對角價差（Calendar / Diagonal）",optionsSetupCalendarBody:"不同到期的選擇權組合，常用來表達「時間流逝」或波動變化看法。",optionsSetupCalendarWarn:"對波動與時間敏感；形狀會隨市價移動改變。",optionsSetupStraddle:"跨式／勒式（Straddle / Strangle）",optionsSetupStraddleBody:"同時買（或賣）買權與賣權，押「大波動」或「波動不夠」。",optionsSetupStraddleWarn:"買方需要夠大的移動；賣方面臨兩側風險。",optionsSetupButterfly:"蝶式（Butterfly）",optionsSetupButterflyBody:"多履約價組合，押價格收斂在中間附近；利潤區通常很窄。",optionsSetupButterflyWarn:"甜蜜點很窄；錯過中間就可能接近最大虧損。",optionsSetupVolAligned:"與目前波動狀態較常一起討論",optionsSetupVolNotAligned:"與目前波動狀態較不契合（仍可學習）",optionsRiskShape:"風險形狀（白話）",optionsSetupsSummary:"{ticker} 目前波動：{regime} · {total} 個家族中 {n} 個較契合",optionsSetupFitYes:"較契合",optionsSetupFitNo:"較不契合",optionsBookMore:"本頁依據 · 點開看重點",optionsNoSetups:"暫無策略族說明",optionsPickTicker:"請選擇上方美股代碼",optionsChainBlocked:"期權鏈暫時無法取得",optionsPartialBlocker:"部分欄位不完整",optionsRefreshHow:"資料會隨站點更新；若畫面異常請稍後再試。",optionsLoadError:"無法載入選擇權快照（{msg}）",optionsEmpty:"尚無美股樣本——請先跑 fetch-us-options",optionsGlossaryTitle:"小詞典（不用公式）",optionsTermDelta:"Delta（方向敏感度）",optionsDefDelta:"價格漲跌時，選擇權大概會跟多少。數字愈靠近 1 或 −1，跟現貨愈緊。",optionsTermIv:"隱含波動 IV",optionsDefIv:"市場「現在願意付多少保費」換算成的波動預期。愈高通常選擇權愈貴。",optionsTermHv:"歷史波動 HV",optionsDefHv:"過去一段時間股價實際晃動有多大，用來和 IV 對照。",optionsTermAtm:"ATM（近價）",optionsDefAtm:"履約價最靠近現價的合約，常拿來當波動溫度計。",optionsTermSkew:"量能偏向",optionsDefSkew:"買權與賣權成交量誰比較多，粗看市場偏保險還是偏追漲。",optionsTermProb:"機率（教育）",optionsDefProb:"只談「比較可能／比較少見」的直覺，不保證結果，也不給個人化勝率。",researchLead:"書單與論文：標題 → 摘要 → 重點作法 → 是否納入策略候選",researchMathGateBanner:"正式納入策略需數學閘門通過（目前未過）— 僅候選",researchMathGate:"數學閘門",researchMathGateDefault:"尚未通過數學閘門",researchFormulas:"可程式化公式",researchTakeaways:"重點作法",researchNoTakeaways:"尚無重點作法",researchSources:"來源",researchFilters:"篩選",researchFilterAll:"全部",researchType:"類型",researchTypeBook:"書籍",researchTypePaper:"論文",researchTypePodcast:"Podcast",researchMarketBoth:"美＋台",researchStrategy:"策略候選",researchCandYes:"候選納入",researchCandNo:"不納入",researchCandWatch:"觀察中",researchStatusCandidate:"候選",researchStatusDeferred:"暫緩",researchStatusAdopted:"已納入",researchStatusRejected:"排除",researchCounts:"書籍 {books} · 論文 {papers} · Podcast {podcasts} · 顯示 {total}",researchEmpty:"此篩選條件下暫無項目",researchShowMore:"顯示更多（再 {n} 項）",researchShownOf:"已顯示 {shown} / {total} 項",researchNoFormulas:"尚無公式條目",researchLoadError:"無法載入研究庫（{msg}）",researchShelfFilters:"書架分類",researchShelfCoreInvesting:"核心投資經典",researchShelfValueInvesting:"價值型投資",researchShelfBusiness:"商業管理與商界視角",researchShelfLifePartner:"人生智慧與合夥人思想",researchShelfOptions:"選擇權／衍生品",researchShelfRecentReads:"近期閱讀與推薦書",researchShelfFiConcepts:"必看財商觀念書",researchShelfMoneyValues:"理財與金錢價值觀",researchShelfInvestingBasics:"投資理財入門",researchShelfAssetAllocation:"資產配置",researchShelfFinancials:"財報分析",researchShelfMarketAnalysis:"投資分析與戰勝市場",researchShelfEconAnalysis:"經濟分析",researchShelfPsych:"投資心理／隨機性／人性",researchShelfBiographies:"名人傳記",researchShelfAdjacent:"其他／隣接",todayPicks:"今日選股",market:"市場",hot:"熱門",marketQuotes:"市場報價",macroTitle:"美股大事",macroTzEt:"時間・美東 ET",macroAsOf:"更新",macroStale:"資料偏舊（仍顯示上次成功抓取）",macroToday:"今日",macroNext:"即將",macroPast:"已公布",macroHighImpact:"高影響",macroEmpty:"近期無高影響美股大事（或資料尚未更新）",macroLoadError:"無法載入美股大事（{msg}）",liveQuotesLive:"即時",liveQuotesStale:"報價暫緩（仍顯示上次成功）",liveQuotesStaleShort:"暫緩",liveQuotesClosed:"休市",liveQuotesClosedTitle:"台股與美股目前都不在交易時段，顯示最近收盤",liveQuotesPending:"即時報價連線中…",liveQuotesClock:"報價",macroEvent_fomcDecision:"FOMC 利率決議",macroEvent_fomcMinutes:"FOMC 會議紀要",macroEvent_cpi:"CPI 通膨",macroEvent_ppi:"PPI 生產者物價",macroEvent_pce:"PCE／核心 PCE",macroEvent_nfp:"非農就業 NFP",macroEvent_joblessClaims:"初請失業金",macroEvent_gdp:"GDP",macroEvent_retailSales:"零售銷售",macroEvent_ismMfg:"ISM 製造業",macroEvent_ismServices:"ISM 服務業",macroEvent_jolts:"JOLTS 職缺",twMacroTitle:"台股大事",twMacroTz:"時間・台北時間",twMacroEmpty:"近期無高影響台股大事（或資料尚未更新）",twMacroLoadError:"無法載入台股大事（{msg}）",twMacroEvent_cbcDecision:"央行理監事會",twMacroEvent_dgbasCpi:"CPI 消費者物價",twMacroEvent_dgbasPpi:"PPI／物價指數",twMacroEvent_dgbasUnemployment:"失業率",twMacroEvent_dgbasGdpFlash:"GDP 概估",twMacroEvent_dgbasGdp:"GDP／經濟成長",twMacroEvent_dgbasForecast:"經濟預測",twMacroEvent_moeaExportOrders:"外銷訂單",twMacroEvent_moeaIndustrialProd:"工業生產",twMacroEvent_twseHoliday:"台股休市",usStock:"美股",twStock:"台股",usList:"美股清單",twList:"台股清單",usTop:"美股 Top",twTop:"台股 Top",emptyTop:"{market} 暫無 Top 候選",topMixedNote:"Top 5 是美股、台股一起排名次（不是各選 5 檔），所以這裡的名次會跳號；第 {ranks} 名在{other}：",topMixedBtn:"看{other} →",topElsewhereLead:"今天{market}沒有進 Top 5：{n} 檔全在{other}。",topElsewhereWhy:"Top 5 是美股、台股放在一起排名，不是各選 5 檔；下面的{market}清單仍是今天過篩的股票。",topElsewhereListLabel:"今日 Top 5（{other}）",topElsewhereBtn:"看{other} Top 5",ticker:"代碼",name:"名稱",price:"價格",dayPct:"日漲跌",rs:"比大盤",priorClose:"前收",priorCloseFull:"前收漲幅",pct5d:"5 日",pct1m:"約 1 月",volRatio:"量比",ma:"均線",screening:"篩選",reason:"理由",whyPicked:"入選理由",whyExpandAll:"展開全部入選理由",whyCollapseAll:"收合全部入選理由",marqueePause:"暫停",marqueePlay:"播放",marqueePauseHint:"停止跑馬燈捲動，改成可左右滑動查看",marqueePlayHint:"恢復跑馬燈自動捲動",details:"詳情",business:"本業",risk:"風險",observe:"觀察",dataIncomplete:"資料不全",intraday:"盤中",taipeiClose:"台北收",taiex:"台灣加權 TAIEX",otc:"櫃買",spx:"S&P 500",nasdaq:"Nasdaq",sox:"SOX",usdtwd:"USD/TWD",loadError:"無法載入資料（{msg}）。請確認以靜態伺服器開啟，且 data/latest.json 存在。",langLabel:"語言",paper:"模擬",paperMissing:"尚無模擬帳本檔案。請於專案執行 npm run paper。",paperDisclaimer:"累積模擬帳戶（自 {date} 起） · 不會每日歸零 · 買進即成交 · 非真實下單",paperRules:"規則（各市場獨立帳）",paperRuleTw:"台股本金 NT$3,000,000 · 整張成交 · 休市日（含颱風停市）不買不賣，休市後要等第一個交易日收盤的新價格才重新判斷",paperRuleUs:"美股本金 US$100,000 · 可買 1 股起",paperRuleBuy:"買：當天名單裡的股票，每檔最多放帳本總值的 8%，再看現金夠不夠；台股只買整張，買不起一張就跳過 · 下單即成交",paperRuleSell:"賣：停損−3% · 停利+12%半倉 · 破SMA20且日跌>2% · 離名單虧損 · 漲停隔日−5%",paperTabTw:"台股帳 · NT$",paperTabUs:"美股帳 · US$",paperBookTw:"台股帳本（NT$）",paperBookUs:"美股帳本（US$）",principal:"本金",cash:"現金",equity:"權益（部位＋現金）",totalPnl:"總損益",totalPnlPct:"總損益 ％",weekPerf:"週績效",monthPerf:"月績效",quarterPerf:"季績效",yearPerf:"年績效",sinceInception:"成立以來",paperWinDays:"近 {n} 日",paperWinSince:"{date} 起",paperWinJoin:"、",paperWinNotYet:"尚未滿期，暫以成立以來計",noTradesToday:"本日尚無此類成交（模擬）",noPositions:"目前沒有持股",buy:"買",sell:"賣",shares:"股",qtyShares:"股數",positions:"目前部位",position:"部位",avgCost:"成本",mark:"現價",mktValue:"市值",dayPnl:"日損益",costBasis:"成本合計",weightPct:"權重 ％",posScrollHint:"左右滑動看全部欄位",markHeld:"{date} 收盤補價",markStale:"市價未更新",markNoteAllScan:"市價都來自今天的選股掃描（同一個收盤時段）。",markNoteScan:"{n} 檔用今天掃描的收盤價",markNoteHeld:"{n} 檔不在今天名單，另外補抓同一天的公開收盤價",markNoteStale:"{n} 檔今天抓不到收盤價：市價沿用上次，今天不對它買賣",markDelisted:"已下市・併入 {into}",markNoteDelisted:"{n} 檔已被併購下市（說明在下面）",delistedTitle:"{ticker} 已被併購、下市了",delistedBody:"{ticker} 被 {acquirer} 併購，{last} 是最後交易日，之後交易所停止交易。原本每 1 股換成 {cash} 現金＋{shares} 股 {into}。",delistedLedger:"生效後第一次掃描，模擬帳本會照官方條件把這檔換成現金＋{into}（見下方「公司行動」）；在那之前用 {last} 最後收盤價 {mark} 計價。",reasonMergerConversion:"併購換股",convertFill:"{qty} 股 → {cash} 現金＋{whole} 股 {into}",convertValuePer:"每股約值 {value}",convertTitle:"併購換股",histDayConvert:"併購換股 {n} 筆",caEventsTitle:"公司行動：併購換股",caEventBody:"{ticker} 被 {acquirer} 併購，{eff} 收盤後生效。模擬帳本在 {date} 把持有的 {qty} 股照官方條件換掉：每 1 股換 {cashPer} 現金＋{ratio} 股 {into}。結果拿到現金 {cash}，加上 {into} {whole} 股；剩下的零股 {frac} 股不發股票，按 {eff} {into} 收盤價 {px} 折成現金 {cil}。",caEventPnl:"換到的東西合計 {value}（每股約 {per}），原本的買進成本是 {cost}，所以實現損益 {pnl}。這筆記成「併購換股」，不是一般賣出。",caEventFollowSold:"{into} 不在選股名單上，之後照一般賣出規則處理：{date} 觸發「{rule}」，{qty} 股全部以 {price} 賣出，實現損益 {pnl}。",caEventFollowHeld:"{into} {qty} 股仍在持股中，照一般規則每天計價，觸發賣出規則就賣。",caEventRestated:"這筆是 {restatedOn} 補記的：當時帳本還沒有併購規則，一直用 {ticker} 的最後收盤價計價。{from} 起的每日帳戶總值已照同一套規則重算；這段期間其他股票的成交沒有改，換到的現金留在帳上，從下一次掃描起才會拿來買股票。",caEventPriceSrc:"價格來源：",pickExcludedNote:"掃描已排除 {n} 檔（不算進名單、前五名和策略選股）：{list}",excludedDelisted:"{ticker}（{date} 是最後交易日，被 {acquirer} 併購，已下市）",excludedStale:"{ticker}（最後成交 {date}，之後大盤交易了 {n} 天都沒有它的報價）",excludedFrozen:"{ticker}（最近 {n} 個交易日價格完全沒動、也沒有成交量）",paperRuleCorp:"被併購的股票：生效後第一次掃描，照官方條件換成現金＋收購方的整數股，零股按生效日收盤價折現；記成「併購換股」，不是賣出。換到的股票之後照一般賣出規則處理。",delistedSource:"官方來源：",pickDelistedBadge:"已下市",pickDelistedLast:"{date} 最後收盤",pickDelistedNote:"{date} 是最後交易日：被 {acquirer} 併購（每 1 股換 {cash} 現金＋{shares} 股 {into}），{suspended} 起停止交易。這行價格與漲跌是 {date} 的舊資料、不是今天的行情，已經買不到。",listSep:"；",unrealizedPnl:"未實現損益",unrealizedPct:"未實現 ％",recentTrades:"成交（近 40）",tradeHistory:"全部成交紀錄（依交易日）",tradeHistoryHint:"共 {n} 個交易日、{total} 筆。點日期展開，可看每筆價格、成本與賺賠金額。",histDayCount:"買 {b} 筆 · 賣 {s} 筆",histDayRealized:"當天賣出實現",histNoSells:"當天沒有賣出",paperSession:"{date} · 自 {inception} 累積 · 買進即成交",reasonScreenBuy:"名單新開倉",reasonAdd:"持續買進",reasonStop:"停損",reasonTakeProfit:"停利",reasonMomentumBreak:"動能轉弱",reasonOffList:"離開名單",reasonLimitUpChase:"漲停追價急殺",reasonPlainStop:"帳面虧損達 3%（含）以上，全部賣出",reasonPlainLimitUpChase:"買進時接近漲停，當天又跌 5%（含）以上，全部賣出",reasonPlainMomentumBreak:"股價沒站上 20 日均線，且當天跌超過 2%，全部賣出",reasonPlainOffList:"當天不在選股名單，且帳面虧損，全部賣出",reasonPlainTakeProfit:"帳面賺到 12%（含）以上，先賣一半（部位很小就全賣）",reasonPlainScreenBuy:"當天入選名單，新買進；每檔最多佔帳戶 8%",reasonPlainScreenBuyRisk:"當天入選名單，新買進；股數依帳戶 1% 風險計算，每檔最多佔 8%",reasonPlainAdd:"仍在名單、未滿每檔 8% 上限，再加碼",paperRuleOpt:"美股帳可模擬買／賣選擇權（單腳）；權利金來自公開期權鏈，乘數×100；到期依內含價值結算",paperRuleTxf:"台股帳可模擬台指期 TX／MTX；點數×官方乘數（TX 200／MTX 50）×口數＝損益；保證金用期交所公開初始保證金",paperDerivUsTitle:"美股選擇權（紙上）",paperDerivUsLead:"單腳買／賣 Call／Put。權利金＝當日公開鏈；絕不捏造。現金借記／貸記更新本帳。",paperDerivServerBook:"全站模擬部位（每台裝置都看得到，不是手機暫存）。",paperDerivTwTitle:"台指期 TX／MTX（紙上）",paperDerivTwLead:"價格來自台指期桌（session {session}）。多／空口數；損益＝點數差×乘數×口數（TWD）。",paperDerivFreeCash:"可用現金（本帳）",paperDerivOptMv:"選擇權市值",paperDerivMarginHold:"保證金占用",paperDerivUnderlying:"標的",paperDerivRight:"Call／Put",paperDerivStrike:"履約價",paperDerivPremium:"權利金",paperDerivCashImpact:"現金影響",paperDerivFutCode:"商品",paperDerivMonth:"契約月",paperDerivNear:"近月",paperDerivNext:"次月",paperDerivContract:"契約",paperDerivContracts:" 口",paperDerivLong:"多",paperDerivShort:"空",paperDerivMarkSrc:"標記來源",paperDerivLastDay:"最後交易日",paperDerivMarginNote:"紙上保證金：以期交所公開「初始保證金」×口數占用現金；非真實下單。",paperDerivNoOptPos:"尚無選擇權部位",paperDerivNoFutPos:"尚無台指期部位",paperDerivNoChain:"尚無可成交的公開期權鏈（需 paperChain 權利金）",paperDerivNoPremium:"此履約價沒有可用公開權利金",paperDerivNoTxf:"尚無台指期桌資料（public/data/txf-desk.json）",paperDerivNoMonth:"桌面沒有此契約月報價",paperDerivNoFutPrice:"沒有可用的公開期貨價（last／settle）",paperDerivNoMargin:"桌面缺少官方初始保證金數字",paperDerivBadRight:"請選 Call 或 Put",paperDerivBadQty:"口數／張數須為正整數",paperDerivBadSide:"買賣方向無效",paperDerivBadCode:"僅支援 TX／MTX",paperDerivBadMult:"乘數與官方規格不一致，已阻擋",paperDerivExpiryMismatch:"到期日與公開鏈不一致",paperDerivNeedCash:"現金不足（需要約 {need}）",paperDerivNeedMargin:"保證金不足（需要約 {need}）",paperDerivMathBlock:"數學守衛攔截：非有限數字，未寫入",paperDerivFail:"下單失敗",paperDerivFillOk:"已成交 @ {px}",paperDerivUserOpen:"紙上開倉",paperDerivUserClose:"紙上平倉",paperDerivExpirySettle:"到期依內含價值結算",paperDerivFutSettle:"最後交易日後依結算／最後價平倉",paperDerivStrategy_covered_call:"備兌買權",paperDerivStrategy_protective_put:"保護性賣權",paperDerivStrategy_long_call:"買進買權",paperDerivStrategy_long_put:"買進賣權",paperDerivStrategy_short_call:"賣出買權",paperDerivStrategy_short_put:"賣出賣權",stopLoss:"停損",takeProfit:"停利",paperTrade:"模擬",realizedPnl:"實現損益",sessionRealizedPnl:"本次賣出實現損益合計",costMissing:"成本資料缺失",costMissingCount:"另有 {n} 筆缺成本",realizedOpenOnly:"尚未實現（持倉中）",paperDerivFills:"衍生性成交",tradeDate:"日期",periodPerf:"績效",qty:"數量",note:"說明",strategyScreen:"策略選股",strategyLead:"台／美命中分開檢視 · 公開資料命中優先",strategyLoading:"載入策略結果中…",strategyEmpty:"尚無策略資料。請執行 npm run strategies。",strategyLoadError:"無法載入策略選股（{msg}）。請確認已執行 npm run strategies。",strategyList:"策略列表",strategyCat:"策略分類",hitCount:"檔命中",hitTitle:"命中檔數",strategyDetails:"詳情 · 策略說明",conditions:"條件",results:"篩選結果",copyJson:"複製 JSON",exportCsv:"匯出此策略 CSV",exportJson:"匯出 JSON",copied:"已複製",noHitsExport:"此策略今日無命中列可匯出",incomplete:"不足",hitsTotal:"共{n}檔",twOnlyHint:"本策略僅台股",hitMarket:"命中市場",noHits:"本日無命中",dataInsufficient:"資料不足",calibTitle:"校準說明",incompleteFilters:"未檢查濾網（不算通過）：",sessionTwse:"證交所 session",ohlcvBar:"OHLCV K棒",generated:"產生",universeTw:"台股宇宙",universeUs:"美股宇宙",cat精選:"精選",cat價量:"價量",cat籌碼:"籌碼",cat財務:"財務",cat大師:"大師",cat週期:"週期",cat技術:"技術",cat基本:"基本",cat綜合:"綜合",addWatchlist:"加入自選",watchlistAdded:"已加入自選 {ticker}",watchlistExists:"{ticker} 已在自選",copyFailed:"複製失敗（請手動選取）",csvDownloaded:"已下載 CSV",csvBlocked:"下載被擋：改以資料連結開啟",backtestSoon:"回測：尚未開放",backtestHint:"回測：資料／引擎尚未開放（不提供假回測）",regimeToday:"今日市場週期（美／台分開）",psychologyPhase:"市場情緒",cycleStance:"週期姿態",liquidityBias:"資金面",temperatureScore:"市場溫度",sizeMult:"部位乘數",regimeTags:"週期標籤",dataGaps:"資料缺口",marketRegime:"市場週期",enum_euphoric:"亢奮",enum_late_optimism:"晚期樂觀",enum_mid_cycle:"中期",enum_cautious_recovery:"謹慎復甦",enum_despondent:"絕望",enum_panic:"恐慌",enum_defensive:"防守",enum_selective:"精選",enum_balanced:"均衡",enum_constructive:"偏建設",enum_aggressive:"積極",enum_stabilize_first:"先求穩",enum_risk_off:"偏防守",enum_risk_on:"偏進攻",enum_neutral:"中性",logicTitle:"選股邏輯",logicSubtitle:"先看市場，再挑個股。門檻用日常用語說明，不把流程寫成算式。",logicLead:"這頁說明每日名單怎麼來，以及模擬帳在什麼情況下買進、賣出。美股與台股各自判斷，不會併成一種全球心情。先看該市場現在偏熱還是偏冷，再決定今天挑股票有多嚴；模擬帳只在自己的帳本裡成交，不是向券商下單，也不構成投資建議。",logicNoRegime:"今天還沒有市場心情的資料，等下次掃描寫入。",logicRegimePlain:"上面是今天的判斷，美股與台股各看各的。心情與資金面用文字呈現；原始溫度分數不在這裡展開。部位倍數代表什麼，寫在第一節。",logicStep1:"先看市場",logicStep1Lead:"每天先分開看美國與台灣，決定今天的挑法有多嚴、名單大概留幾檔。這一層本身不下單。",logicStep1Caption:"表上是基本對應。部位倍數只改名單長短，以及畫面上的積極程度，不會拿去乘模擬帳的股數。恐慌後若已站回二十日均線，挑法會改得比較積極，見下面說明。",logicStep2:"再挑個股",logicStep2Lead:"下面每一條都是能不能進名單。真正的買與賣在模擬帳，而且美股、台股各過各的關。",logicStep3:"策略頁另外對照",logicStep3Lead:"這不是每日名單的複本，而是用公開欄位再對一次。缺資料就略過。",logicStep4:"決定誰排前面",logicStep4Lead:"過關之後才排序。往前或往後，不代表已經買進或賣出。",logicStep5:"理由那一句",logicStep5Lead:"名單上的說明，來自當天已核對的欄位，不是另外寫的故事。",logicStep6:"模擬帳的買與賣",logicStep6Lead:"模擬帳用來檢查流程有沒有照規則走。它不是券商委託，也不會把美股盈虧換算進台股。",logicPhaseDefensive:"約七檔",logicPhaseSelective:"約九檔",logicPhaseBalanced:"約十二檔",logicPhaseConstructive:"約十二檔",logicPhaseAggressive:"最多十四檔",logicPhaseStabilize:"約五檔",logicLblDoes:"在做什麼",logicLblWhen:"何時進出",logicLblRefuse:"不會做什麼",logicLblExample:"舉例",logicOpenStrategies:"開啟策略頁",logicOpenPaper:"開啟模擬頁",logicFootnote:"以上說明供對照篩選規則，不是投資建議。經典方法只採用公開數字算得出來的部分，不搬運受著作權保護的原文。",logicSepTitle:"美股與台股分開",logicSepDoes:"兩個市場各看自己的指數、自己的名單，不合成一種全球心情。",logicSepWhen:"美股只跟標普比，台股只跟加權指數比。模擬的美股帳與台股帳分開記，現金不互相移轉。",logicSepRefuse:"不會因為美股很熱，就把台股改成同一種挑法，反過來也不會。",logicSepExample:"同一天可以是美股精選、台股仍均衡。兩邊名單各寫各的，不會用一邊的結果去填另一邊。",logicMoodTitle:"市場心情決定今天有多挑",logicMoodDoes:"先把該市場分成六種心情，每一種對應一種挑法，並改每天大約留幾檔。",logicMoodWhen:"亢奮用防守，約七檔，畫面上的部位倍數約平常的一半。晚期樂觀用精選，約九檔、約八成。中期用均衡，約十二檔、維持平常。謹慎復甦用偏建設，仍約十二檔，倍數約一點一倍。絕望用積極，最多十四檔，約一點三五倍。恐慌用先求穩，約五檔、約三成。若恐慌之後指數已站回二十日均線，挑法會改偏積極；若資金面同時偏緊，則只到偏建設，不會放到最積極。",logicMoodRefuse:"部位倍數不拿來計算模擬帳要買幾股。也不會把六種心情合成一個全球分數。",logicMoodExample:"價格離高點很近、市場顯得亢奮時，不會因此多挑，反而少留幾檔，只看走勢比較完整的名字。",logicRatesTitle:"利率走快時，把積極度拉回來",logicRatesDoes:"用美國十年期公債殖利率的變化，標記資金面偏緊或偏鬆。這是註記，不是另一套選股算式。",logicRatesWhen:"二十個交易日內，殖利率上升達到零點二五個百分點，資金面標成偏防守。若當時的挑法比精選更鬆，包括均衡、偏建設與積極，而且不是恐慌當下的先求穩，就改成精選。已經是防守的，維持防守。六十個交易日內，殖利率下降達到零點二五個百分點，資金面標成偏進攻。",logicRatesRefuse:"殖利率下降不會因此把挑法改成積極。市場已經亢奮時，也不會因為資金面偏鬆就把防守拿掉。台股另看美元兌台幣：二十日內上升達到百分之二，原本偏進攻的改為中性，否則標成偏防守。這條不套到美股名單。美元兌台幣走弱只作註記，不放寬挑法。",logicRatesExample:"股價看起來平平，但美國公債殖利率半個月內明顯走高，今天仍會挑得比較嚴，不會當成普通的中期行情。台股若同時碰到美元走強，資金面註記會更偏緊，美股名單不跟著改。",logicBalTitle:"均衡時，怎麼進動能名單",logicBalDoes:"市場中性時，用今天、近五天、近一個月的強弱，加上股價有沒有站上短期均線，決定能不能標成動能。二十日均線是近二十個交易日的平均價，五十日、兩百日依此類推。",logicBalWhen:"符合下面任何一項就標上。今天比該市場指數強至少零點五個百分點，或自己上漲至少百分之一點五。或者近五天漲至少百分之三。或者近一個月漲至少百分之六，而且股價在二十日均線之上。或者同時在二十日與五十日均線之上，而且近五天沒有下跌，或今天沒有輸給指數。過了這關才有資格進動能名單。模擬帳還要等它出現在該市場名單、而且不是純觀察，才可能買。",logicBalRefuse:"四項都不符合，就不標動能。這一關不賣股票，也不會用美股的強弱去讓台股過關。",logicBalExample:"一檔美股今天只小漲，但比標普多出至少半個百分點，可以進這關。一檔台股要跟加權指數比，不是跟標普比。",logicSelTitle:"精選時更看中期均線",logicSelDoes:"要少挑的時候，先要求股價站上五十日均線，再看短線有沒有力量。",logicSelWhen:"必須在五十日均線之上，而且再符合一項：今天比指數強至少零點五個百分點，或近五天漲至少百分之三，或近一個月漲至少百分之六且在二十日均線之上。",logicSelRefuse:"還在五十日均線下方的，即使今天反彈，也不進這關。",logicSelExample:"一檔台股今天反彈，但仍低於五十日均線。精選日不會因為單日上漲就放進動能名單。美股同樣先看五十日均線，只是比較的對象換成標普。",logicDefTitle:"防守時兩條均線都要在",logicDefDoes:"市場很熱時，只留短期與中期趨勢都還在、而且不是靠很小的成交量硬墊高的名字。",logicDefWhen:"必須同時站上二十日與五十日均線，而且今天比指數強至少零點八個百分點，或近五天漲至少百分之四。成交量至少要有近二十日的平常水準。若當天沒有成交量資料，這一項不擋。",logicDefRefuse:"近一個月已經漲至少百分之十二，成交量卻不到平常的八成，直接剔除。不把這種又急又薄的漲勢留在防守名單。",logicDefExample:"一檔美股一個月漲很多，今天成交卻明顯少於平常。防守日不會因為漲得多就留下它。台股用同樣的標準，成交量跟自己近二十日比，不跟美股比。",logicAggTitle:"積極時放寬，但仍要有均線或量",logicAggDoes:"可以早一點看的時候，放寬今天和近一個月的門檻，也允許價格還弱、但成交放大的情況。",logicAggWhen:"今天比指數強至少零點三個百分點，或自己上漲至少百分之一，或近五天漲至少百分之二，或近一個月漲至少百分之四且在二十日均線之上，或站在兩百日均線之上、近一個月仍下跌、成交量至少是平常的一點四倍。除此之外，還要站上兩百日或二十日均線，或成交量至少是平常的一點三倍。",logicAggRefuse:"只是弱、沒有站上這些均線、量也不夠的，不會因為姿態積極就放行。",logicAggExample:"一檔股票一個月還在跌，但已站上長期均線，成交也明顯比平常多。積極日可以把它看成有人承接，而不是直接忽略。美股、台股都用這組條件，只是各自跟自己的指數比。",logicConTitle:"偏建設比積極多一道均線",logicConDoes:"復甦初期用和積極幾乎相同的力量條件，但一定要站上二十日或兩百日均線。",logicConWhen:"力量條件與積極相同。過了之後，還必須在二十日均線或兩百日均線之上。",logicConRefuse:"沒有站上這兩條之一、只靠成交量湊過積極那一關的，偏建設不收。",logicConExample:"成交量來到平常的一點三倍，股價卻仍在二十日與兩百日均線下方。積極日有機會，偏建設日不會收。這條在美股與台股各自判斷，不會互相借用。",logicStabTitle:"先求穩，要先站回二十日均線",logicStabDoes:"恐慌之後不急著接，先看股價有沒有回到二十日均線之上，而且當天要明顯強過指數，或成交明顯放大。",logicStabWhen:"必須在二十日均線之上，並且今天比指數強至少一個百分點，或成交量至少是平常的一點五倍。",logicStabRefuse:"還在二十日均線下方的一律不進。這種日子也不使用一個月漲夠多就補標的後門。",logicStabExample:"大跌過後，一檔台股仍在二十日均線下，即使成交很大，也不放進動能名單。美股同樣要先站回自己的二十日均線。",logicVolTitle:"成交量是另一個標籤",logicVolDoes:"用今天的成交量，除以近二十個交易日的平均量，看今天有沒有比平常熱。這是標籤，不是另一筆買進。",logicVolWhen:"防守日至少要有平常的水準。積極日至少要是平常的一點一倍。其他挑法至少一點二倍。達到就多標一個量能記號。",logicVolRefuse:"沒有成交量資料就不標。不會只因為有量能記號，就在另一個市場下單，也不會因此賣出。",logicVolExample:"均衡日一檔股票比平常多出至少兩成，會標上量能；不到兩成則不標。台股的平常是它自己近二十日的量，不是美股的量。",logicBackTitle:"一個月夠強，可以補進動能",logicBackDoes:"有些股票今天不夠強，但近一個月趨勢清楚，仍補上動能標籤。",logicBackWhen:"原本沒過動能關，但近一個月漲至少百分之八，而且同時站上二十日與五十日均線。先求穩的日子不用這條。",logicBackRefuse:"一個月強、卻沒有同時站上這兩條均線的，不補。先求穩時也不補。補上之後仍只留在該市場的名單。",logicBackExample:"今天輸給加權指數，但近一個月漲超過百分之八，而且兩條均線都在股價下方。台股的均衡日仍會補上動能。美股則是跟標普比完仍沒過關時，才用同一條補。",logicRankTitle:"名單裡誰排前面",logicRankDoes:"進了名單之後，今天比指數強的程度排最前，其次是近五天，再來是近一個月。站上均線、成交明顯放大，會再往前靠。",logicRankWhen:"站上二十日均線的加分多於五十日，五十日又多於兩百日。成交量至少是平常的一點二倍會再往前；不到平常的四成會略往後。當天漲至少百分之九點五，也會往前。美股用相對標普的差距，台股用相對加權的差距。",logicRankRefuse:"這裡不公開加權算式。缺了當天漲跌，這檔不照正常方式往前排。不會把台股的強弱拿去排美股。",logicRankExample:"兩檔都在美股名單上時，今天比標普強更多的那檔，通常排在只靠一個月漲幅的前面。台股名單裡的名次只在台股之間比。",logicHotTitle:"熱但量不夠，就往後排",logicHotDoes:"防守和精選時，已經漲一段、成交卻變少的名字，排序往後，不讓它因為漲得多就排很前。",logicHotWhen:"這兩種挑法下，若同時站上二十日與五十日均線，排序略往前；少了其中一條就往後。近一個月漲至少百分之八、成交量不到平常的八成，再明顯往後。成交量不到平常的七成、當天又漲超過百分之二，也往後。",logicHotRefuse:"不會在這種日子把縮量急漲排到最前。策略頁在防守或精選時，會把這種一個月強、量卻薄的標的排除在那一包之外。每日名單仍可能看得到，只是名次往後。",logicHotExample:"精選日一檔台股一個月漲了約一成，今天的量只有平常的一半。它就算還在台股名單裡，也會被排到後面。美股用同一標準，量是跟自己比。",logicFirmTitle:"價弱但量出來，可以往前",logicFirmDoes:"積極和偏建設時，價格一個月還在跌、但長期趨勢還在、成交放大的名字，排序往前。",logicFirmWhen:"近一個月仍下跌、成交量至少是平常的一點五倍、而且站上兩百日均線，會明顯往前。當天上漲且成交量至少是平常的一點一倍，也會往前一些。低於五十日均線、但仍在兩百日均線之上，再小幅往前。",logicFirmRefuse:"不會把一個月下跌、量又沒有放大的當成承接。這條不加在防守、精選或先求穩的日子。",logicFirmExample:"積極日一檔美股一個月還小跌，但站在長期均線上，成交比平常多出一半以上。它會排在同樣弱、量卻平平的美股前面。台股只跟其他台股比這件事。",logicPanicTitle:"沒站回短期均線，就排更後",logicPanicDoes:"先求穩時，名字先整體往後排；已經站回二十日均線的再拉回一些，還沒站回的再往後。",logicPanicWhen:"站上二十日均線的，往後排的幅度比較小。沒站上的，通常排不進前面。",logicPanicRefuse:"不會因為恐慌就改去買跌最深的，也沒有越跌越優先。",logicPanicExample:"大跌之後，已回到二十日均線上的那檔，會排在仍在均線下的前面。美股、台股各自排序，不把兩邊混成一張表。",logicCountTitle:"名單大概留幾檔",logicCountDoes:"挑法會改每天公布的檔數，避免熱的時候名單太長。",logicCountWhen:"平常約十二檔。防守約七檔，精選約九檔，先求穩約五檔，積極最多十四檔。均衡與偏建設維持約十二檔。美股一份、台股一份，檔數各自計算。",logicCountRefuse:"不會為了湊滿檔數，把沒過門檻的補進去，也不會把美股空出來的名額讓給台股。",logicCountExample:"防守日即使很多股票都漲，公開的美股名單仍只留前面約七檔。台股名單另外留自己的約七檔。",logicXqTitle:"策略頁是另一份對照",logicXqDoes:"用公開的價量、籌碼、財務，以及能用公開數字計算的經典條件，另外列命中的股票。它跟每日名單同時存在，不是同一張表的複本。",logicXqWhen:"價量看均線與短線。籌碼看公開的法人張數。財務看獲利、本益比、營益率等公開欄位。週期條件則跟著當天美股、台股各自的挑法走。",logicXqRefuse:"某個欄位沒有公開資料，就跳過那個條件，不補一個看起來合理的數字，也不搬付費資料庫的內容。不會用台股的張數去填美股。",logicXqExample:"台股若缺少法人張數，籌碼那一條就略過，不會假設外資在買。美股沒有同一套張數時，也不拿台股的籌碼結果去補。",logicWhyTitle:"理由是把當天看得到的事實接起來",logicWhyDoes:"每一檔後面的理由，用當天已核對的漲跌、均線和成交量串成一句話，不是另外寫的故事。",logicWhyWhen:"一定寫當天漲跌，以及相對指數差了幾個百分點：美股對標普，台股對加權。有近五天、近一個月就寫上。成交量至少是平常的一點二倍才寫量。均線優先寫有沒有同時站上二十日與五十日，再補兩百日。排序時若有週期註記就附上，否則附上當天的挑法。",logicWhyRefuse:"不會寫資料裡沒有的目標價。量沒有明顯放大，就不寫成爆量。也不會把台股的理由寫成相對標普。",logicWhyExample:"同一天，台股的理由會寫相對加權，美股的理由會寫相對標普。兩邊不會共用一句比較。",logicBuyTitle:"模擬帳怎麼買",logicBuyDoes:"資料日更新後，先處理該賣的，再依當天名單在美股帳、台股帳各自買。成交價用當天資料裡的價格，視為立刻成交。帳從台幣三百萬與美元十萬起算，現金和持股會留下，不會每天歸零。",logicBuyWhen:"只買該市場名單裡的股票，純觀察的不買。先買當天前五名裡屬於這個市場的，再買其餘。每一筆新倉願意承擔的虧損大約是帳上權益的百分之一；假設價格往不利方向走百分之一點五，反推能買幾股。成交量達到平常的三倍時，不利方向改用百分之二點五，同樣的風險金額會買得少一些。單一個股的市值不超過權益的百分之八。已經持有、今天仍在名單、還沒到百分之八，同一天最多再加一次；當天賣過的不加回。",logicBuyRefuse:"現金不夠買一股就不買。台股買不起一整張，也就是一千股，就跳過，不改買零股。美股可以從一股開始。兩本帳不做匯率換算。畫面上的部位倍數不拿來乘股數。",logicBuyExample:"台股帳看到名單上的股票，但依上面的算法買不起一千股，就整檔跳過。美股帳同一天可以只買一股，不會套用台股的張數規則。",logicSellTitle:"模擬帳怎麼賣",logicSellDoes:"每天先檢查該帳手上的股票。先碰到的規則先賣，停損排在停利前面。賣出也用當天資料裡的價格。",logicSellWhen:"相對成本虧了百分之三或更多，全部賣掉。當初買進時當天漲至少百分之九點五，或風險說明寫了漲停，而且不是買進當天、今天又跌了百分之五或更多，全部賣掉。資料寫明股價在二十日均線之下，而且當天下跌超過百分之二，全部賣掉。今天不在該市場名單上，而且帳上還在賠，全部賣掉。獲利達到百分之十二或更多，賣掉一半。美股只剩一股，或台股一半不足一千股，就全部賣掉。台股賣出股數會取整到一千股。",logicSellRefuse:"獲利不到百分之十二，不會因為已經賺錢就賣。還在名單上、又沒碰到上面幾條，就不賣。兩條資料若沒有寫明均線或當天漲跌，動能轉弱這一條不觸發，不會用猜的。美股的賣出不拿去結算台股帳。",logicSellExample:"成本一百元、漲到一百一十二元，模擬帳賣掉一半，另一半留著。若先跌到九十七元，則是全部停損，不會先做停利。這套賣法在美股帳用美元成本，在台股帳用台幣成本，不混著算。",sma20:"SMA20",sma50:"SMA50",screenA:"A",screenB:"B",screenC:"C",chipMa20Above:"20日線上",chipMa20Below:"20日線下",chipMa50Above:"50日線上",chipMa50Below:"50日線下",chipMa20AboveTip:"股價在近 20 個交易日的平均價之上",chipMa20BelowTip:"股價在近 20 個交易日的平均價之下",chipMa50AboveTip:"股價在近 50 個交易日的平均價之上",chipMa50BelowTip:"股價在近 50 個交易日的平均價之下",chipScreenA:"強勢",chipScreenATip:"通過強勢條件：今天比大盤強、近期上漲或站上均線（門檻會依市場週期調整）",chipScreenB:"放量",chipScreenBTip:"今天成交量比近 20 日平均多（約 1.0～1.2 倍以上，依市場週期調整）",chipObserveTip:"強勢、放量都沒過，只列入觀察，模擬帳不會買",chipLegend:"標籤怎麼看：「強勢」＝比大盤強或近期上漲；「放量」＝成交量比平常多；「觀察」＝兩項都沒過，模擬帳不買；「20日線上／下」＝股價在近 20 日平均價之上或之下（50 日同理）。",condPass:"條件",condFail:"未過",condSkip:"略過",pe:"本益比",opMargin:"營益率",grossMargin:"毛利率",foreignInv:"外資",trustInv:"投信",dealerInv:"自營商",maBull:"均線多頭",rsi:"RSI",amplitude:"振幅",zhang:"張",limitUp:"漲停",momentum:"動能",metricPrice:"價格",metricDayPct:"日漲跌",metricVolRatioYday:"量比(昨)",metricVolToday:"今量(張)",metricDebt:"負債比%",metricDirector:"董監持股%",metricOpQ:"近季營益率%",metricSource:"來源",foreign1d:"外資1日(張)",trust1d:"投信1日(張)",dealer1d:"自營商1日(張)",foreign5d:"外資5日(張)",trust5d:"投信5日(張)",dealer5d:"自營5日(張)"},De={"zh-Hant":En},Hs={en:()=>re(()=>import("./en-BLKbyhEW.js"),[]),"zh-Hans":()=>re(()=>import("./zh-Hans-DQaV9EyX.js"),[]),ja:()=>re(()=>import("./ja-Bv7PRG0M.js"),[])},Ye=new Map;function Mn(e){if(De[e])return Promise.resolve(!0);const t=Hs[e];return t?(Ye.has(e)||Ye.set(e,t().then(a=>(De[e]={...En,...a.default||{}},!0)).catch(a=>(Ye.delete(e),console.warn(`i18n ${e} load failed`,a),!1))),Ye.get(e)):Promise.resolve(!1)}function Us(){return Mn(O).then(e=>(!e&&O!==He&&(O=He),O))}function J(e){if(e==null||e==="")return n("dataInsufficient");const t=String(e),a=`enum_${t}`,i=t.includes("_")?t.replace(/_/g," "):t;return n(a,i.replace(/\b\w/g,r=>r.toUpperCase()))}function _s(e){const t=String(e||"").toLowerCase();return["defensive","selective","balanced","constructive","aggressive","stabilize_first"].includes(t)?t.replace(/_/g,"-"):"neutral"}function n(e,t,a){let i,r=a;t&&typeof t=="object"&&!Array.isArray(t)?r=t:typeof t=="string"&&(i=t);let l=(De[O]||De[He])[e]??De[He][e]??i??e;if(r)for(const[c,u]of Object.entries(r))l=l.replace(new RegExp(`\\{${c}\\}`,"g"),String(u));return l}function Is(){const e=zn.map(t=>`<option value="${t.id}"${t.id===O?" selected":""}>${t.label}</option>`).join("");return`
    <label class="lang-switch" title="${n("langLabel")}">
      <span class="lang-switch-label">${n("langLabel")}</span>
      <select class="lang-select" data-lang-select aria-label="${n("langLabel")}">
        ${e}
      </select>
    </label>`}function Ws(e,t){var i;const a=(i=e==null?void 0:e.querySelector)==null?void 0:i.call(e,"[data-lang-select]");a&&(a.value=O,a.addEventListener("change",async()=>{const r=a.value;!await Os(r)&&a.isConnected&&a.value===r&&(a.value=O)}))}function s(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function T(e,t){return s(n(e,t))}const ee=100,Fa=Object.freeze({TX:200,MTX:50,TMF:10});function k(e){return typeof e=="number"&&Number.isFinite(e)}function Nn(e){return Number.isInteger(e)&&e>0}function Fs(e,t,a){if(!k(e)||!k(t)||!(e>=0)||!(t>=0))return null;const i=String(a||"").toLowerCase();return i==="call"||i==="c"?Math.max(e-t,0):i==="put"||i==="p"?Math.max(t-e,0):null}function vt({side:e,premium:t,contracts:a,multiplier:i=ee}){if(e!=="buy"&&e!=="sell")return{ok:!1,error:"side must be buy|sell"};if(!k(t)||t<0)return{ok:!1,error:"premium must be ≥ 0 finite"};if(!Nn(a))return{ok:!1,error:"contracts must be positive integer"};if(!k(i)||!(i>0))return{ok:!1,error:"multiplier must be > 0"};const r=t*i*a;return k(r)?{ok:!0,cashDelta:e==="buy"?-r:r,notional:r}:{ok:!1,error:"notional non-finite"}}function Rn({qty:e,markPremium:t,multiplier:a=ee}){if(!Number.isInteger(e)||e===0||!k(t)||t<0||!k(a)||!(a>0))return null;const i=e*t*a;return k(i)?i:null}function Bt({qtySigned:e,avgPremium:t,markPremium:a,multiplier:i=ee}){if(!Number.isInteger(e)||e===0||!k(t)||t<0||!k(a)||a<0||!k(i)||!(i>0))return null;const r=(a-t)*i*e;return k(r)?r:null}function Vs({qtySigned:e,spot:t,strike:a,right:i,multiplier:r=ee}){const o=Fs(t,a,i);if(o==null)return{ok:!1,error:"bad intrinsic inputs"};if(!Number.isInteger(e)||e===0)return{ok:!1,error:"qtySigned must be non-zero int"};if(!k(r)||!(r>0))return{ok:!1,error:"bad multiplier"};const l=e*o*r;return k(l)?{ok:!0,intrinsic:o,cashDelta:l,settlePremium:o}:{ok:!1,error:"cash non-finite"}}function On(e){const t=String(e||"").toUpperCase();return Object.prototype.hasOwnProperty.call(Fa,t)?Fa[t]:null}function Gs({pointsDelta:e,multiplier:t,contractsSigned:a}){if(!k(e)||!k(t)||!(t>0)||!Number.isInteger(a)||a===0)return null;const i=e*t*a;return k(i)?i:null}function Ht({entryPrice:e,markPrice:t,code:a,contractsSigned:i}){if(!k(e)||!k(t)||!(e>0)||!(t>0))return null;const r=On(a);return r==null?null:Gs({pointsDelta:t-e,multiplier:r,contractsSigned:i})}function Ut({contracts:e,initialMarginPerContract:t}){if(!Nn(e)||!k(t)||!(t>0))return null;const a=e*t;return k(a)?a:null}function Ys({freeCash:e,contracts:t,initialMarginPerContract:a}){if(!k(e)||e<0)return{ok:!1,error:"freeCash invalid"};const i=Ut({contracts:t,initialMarginPerContract:a});return i==null?{ok:!1,error:"margin hold invalid"}:e+1e-9<i?{ok:!1,error:"insufficient margin cash",hold:i}:{ok:!0,hold:i}}function Va({freeCash:e,premium:t,contracts:a,multiplier:i=ee}){if(!k(e)||e<0)return{ok:!1,error:"freeCash invalid"};const r=vt({side:"buy",premium:t,contracts:a,multiplier:i});return r.ok?e+1e-9<r.notional?{ok:!1,error:"insufficient cash for premium debit",need:r.notional}:{ok:!0,debit:r.notional}:r}function Bn(e,t="payload"){const a=[],i=(r,o)=>{if(typeof r=="number"&&!Number.isFinite(r))a.push(o);else if(r&&typeof r=="object")for(const[l,c]of Object.entries(r))i(c,o?`${o}.${l}`:l)};return i(e,""),a.length?{ok:!1,error:`${t} non-finite: ${a.join(",")}`}:{ok:!0}}function Hn({stockQty:e,optionRight:t,optionQtySigned:a,underlying:i}){if(!i||!Number.isInteger(a)||a===0)return null;const r=String(t||"").toLowerCase();return a<0&&(r==="call"||r==="c")?Number.isInteger(e)&&e>=Math.abs(a)*ee?"covered-call":"short-call":a>0&&(r==="put"||r==="p")&&Number.isInteger(e)&&e>0?"protective-put":a>0&&(r==="call"||r==="c")?"long-call":a>0&&(r==="put"||r==="p")?"long-put":a<0&&(r==="put"||r==="p")?"short-put":null}function Js({fillPrice:e,avgCost:t,sharesSold:a}){if(!k(e)||!k(t)||!k(a)||!(a>0))return null;const i=(e-t)*a;return k(i)?i:null}function ga(e){if(!e||typeof e!="object")return{status:"missing-cost",value:null};const t=String(e.side||"").toUpperCase();if(t==="BUY"||t==="OPEN")return{status:"open",value:null};if(k(e.realizedPnl))return{status:"ok",value:e.realizedPnl};const a=e.avgCostAtSale??e.avgCost,i=Js({fillPrice:e.price??e.premium,avgCost:a,sharesSold:e.qty});return i!=null?{status:"ok",value:i}:{status:"missing-cost",value:null}}function Un(e){let t=0,a=0,i=0;for(const r of e||[]){const o=String((r==null?void 0:r.side)||"").toUpperCase();if(o!=="SELL"&&o!=="CLOSE"&&o!=="CONVERT")continue;const l=ga(r);l.status==="ok"?(t+=l.value,i+=1):l.status==="missing-cost"&&(a+=1)}return k(t)?{ok:!0,sum:t,missing:a,counted:i}:{ok:!1,sum:null,missing:a,counted:i}}const Zs="./data/paper-portfolio.json";function Y(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function $t(e,t=2){return e==null||Number.isNaN(e)?"—":`${e>0?"+":""}${e.toFixed(t)}%`}function bt(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(A(),{minimumFractionDigits:t,maximumFractionDigits:t})}function kt(e){return e==="USD"?"US$":e==="TWD"?"NT$":""}function X(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"?0:2;return`${kt(t)}${bt(e,a)}`}function Q(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"?0:2,i=bt(Math.abs(e),a);return i===bt(0,a)?`${kt(t)}${i}`:`${e>0?"+":"−"}${kt(t)}${i}`}function V(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"&&e>=100?0:2;return`${kt(t)}${bt(e,a)}`}function _t(e){return{"screen-buy":n("reasonScreenBuy"),add:n("reasonAdd"),stop:n("reasonStop"),"take-profit":n("reasonTakeProfit"),"momentum-break":n("reasonMomentumBreak"),"off-list":n("reasonOffList"),"limit-up-chase":n("reasonLimitUpChase"),"merger-conversion":n("reasonMergerConversion")}[e]||e||""}const Ga=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}/.test(e)?`${e.slice(5,7)}/${e.slice(8,10)}`:"";function Jt(e,t,a=""){if(!t)return`<div class="paper-win-col"><div class="win-name">${s(e)}</div><div class="paper-win"><div class="w-label">—</div><div class="w-val">—</div></div></div>`;const i=t.sinceInception?T("sinceInception",n("sinceInception")):s(k(t.days)?n("paperWinDays",{n:t.days}):t.label||""),r=t.sinceInception?t.fromDate?n("paperWinSince",{date:t.fromDate}):"":t.fromDate&&t.toDate?`${Ga(t.fromDate)} → ${Ga(t.toDate)}`:"";return`
    <div class="paper-win-col">
      <div class="win-name">${s(e)}</div>
      <div class="paper-win">
        <div class="w-label">${i}</div>
        <div class="w-val ${Y(t.pct)}">${$t(t.pct)}</div>
        ${r?`<div class="w-range">${s(r)}</div>`:""}
        ${a?`<div class="w-note">${s(a)}</div>`:""}
      </div>
    </div>`}function Ks(e){const t=[[n("weekPerf"),e==null?void 0:e.week],[n("monthPerf"),e==null?void 0:e.month],[n("quarterPerf"),e==null?void 0:e.quarter],[n("yearPerf"),e==null?void 0:e.year]],a=[],i=t.filter(([,r])=>r==null?void 0:r.sinceInception);for(const[r,o]of t)o!=null&&o.sinceInception||a.push(Jt(r,o));if(i.length===1)a.push(Jt(i[0][0],i[0][1]));else if(i.length>1){const r=i.map(([o])=>o).join(n("paperWinJoin"));a.push(Jt(r,i[0][1],n("paperWinNotYet")))}return`<div class="paper-windows paper-windows--n${a.length}" style="--win-n:${a.length}">${a.join("")}</div>`}function Xs(e){if(k(e==null?void 0:e.avgCostAtSale))return e.avgCostAtSale;if(k(e==null?void 0:e.avgCost))return e.avgCost;if(k(e==null?void 0:e.realizedPnl)&&k(e==null?void 0:e.price)&&k(e==null?void 0:e.qty)&&e.qty>0){const t=e.price-e.realizedPnl/e.qty;return k(t)?t:null}return null}function _n(e,t){if(String((e==null?void 0:e.side)||"").toUpperCase()==="BUY")return{html:"—",cls:"flat",value:null,avgCost:null};const i=ga(e),r=Xs(e);return i.status==="ok"&&k(i.value)?{html:Q(i.value,t),cls:Y(i.value),value:i.value,avgCost:r}:i.status==="open"?{html:s(n("realizedOpenOnly")),cls:"flat",value:null,avgCost:r}:{html:s(n("costMissing")),cls:"flat",value:null,avgCost:null}}function In(e,t){return e.length?e.map(a=>{var l;const i=_n(a,t),r=k(i.avgCost)?`<div class="rp-cost">${s(n("avgCost"))} ${V(i.avgCost,t)}</div>`:"",o=It(a)?a.conversion:null;return`
      <tr${o?' class="trade-row--convert"':""}>
        <td><span class="ticker">${s(a.ticker)}</span></td>
        <td class="name-cell">${s(a.name||"")}</td>
        <td class="num">${(l=a.qty)==null?void 0:l.toLocaleString(A())}</td>
        <td class="num"${o?` title="${s(n("convertValuePer",{value:V(a.price,t)}))}"`:""}>${V(a.price,t)}</td>
        <td class="num ${i.cls}">${i.html}${r}</td>
        <td><span class="badge reason ${s(a.reason||"")}">${s(_t(a.reason))}</span></td>
        <td class="why-cell"${a.reasonText&&ta(a)!==a.reasonText?` title="${s(a.reasonText)}"`:""}>${s(ta(a))}</td>
      </tr>`}).join(""):`<tr><td colspan="7" class="empty-cell">${s(n("noTradesToday"))}</td></tr>`}function Qs(e){return e.dayPct==null||Number.isNaN(e.dayPct)||e.mark==null||e.qty==null?null:e.mark*e.qty*e.dayPct/100}function ei(e,t){const a=((t==null?void 0:t.corporateActions)||[]).find(i=>i.ticker===e);return!a||!a.lastTradingDate||!t.asOfDate||a.lastTradingDate>=t.asOfDate?null:a}function Wn(e,t){if(!t)return null;const a=ei(e,t);if(a)return{kind:"delisted",ca:a};const i=(t.missing||[]).find(o=>o.ticker===e);if(i)return{kind:"stale",why:i.why||""};const r=(t.quotes||[]).find(o=>o.ticker===e);return r?{kind:"held",session:r.session||"",source:r.source||""}:{kind:"scan"}}function ea(e){const t=/^\d{4}-(\d{2})-(\d{2})$/.exec(e||"");return t?`${t[1]}/${t[2]}`:e||""}function ti(e){if(!e||e.kind==="scan")return"";if(e.kind==="delisted"){const t=e.ca.acquirerTicker||e.ca.acquirer||"";return`<span class="pos-mark-src pos-mark-src--delisted">${s(n("markDelisted",{into:t}))}</span>`}return e.kind==="stale"?`<span class="pos-mark-src pos-mark-src--stale" title="${s(e.why)}">${s(n("markStale"))}</span>`:`<span class="pos-mark-src" title="${s(e.source)}">${s(n("markHeld",{date:ea(e.session)}))}</span>`}function ai(e,t,a,i){if(!e.length)return`<tr><td colspan="11" class="empty-cell">${s(n("noPositions"))}</td></tr>`;const o=a>0?a:e.reduce((c,u)=>c+(u.mark||0)*(u.qty||0),0),l=Object.fromEntries(["qty","mark","mktValue","dayPnl","dayPct","unrealizedPnl","unrealizedPct","costBasis","avgCost","weightPct"].map(c=>[c,s(n(c))]));return e.map(c=>{var M;const u=(c.mark||0)*(c.qty||0),d=(c.avgCost||0)*(c.qty||0),p=(c.mark-c.avgCost)*c.qty,h=c.avgCost?(c.mark-c.avgCost)/c.avgCost*100:0,g=Wn(c.ticker,i),f=(g==null?void 0:g.kind)==="delisted",v=f?null:c.dayPct,y=f?null:Qs(c),w=o>0?u/o*100:null,P=c.name?s(c.name):"",L=ti(g);return`
      <tr class="pos-row" data-lq="pos" data-lq-sym="${s(c.ticker)}"
          data-ticker="${s(c.ticker)}"
          data-lq-qty="${c.qty??""}" data-lq-avg="${c.avgCost??""}" data-lq-ccy="${s(t)}"
          data-lq-mark="${c.mark??""}" data-lq-daypct="${v??""}"${f?' data-lq-frozen="1"':""}
          tabindex="0">
        <td class="pos-sym">
          <span class="ticker">${s(c.ticker)}</span>
          ${P?`<span class="pos-name">${P}</span>`:""}
          ${L}
        </td>
        <td class="num" data-label="${l.qty}">${(M=c.qty)==null?void 0:M.toLocaleString(A())}</td>
        <td class="num" data-label="${l.mark}" data-lq-field="price">${V(c.mark,t)}</td>
        <td class="num" data-label="${l.mktValue}">${X(u,t)}</td>
        <td class="num ${Y(y)}" data-label="${l.dayPnl}">${y==null?"—":Q(y,t)}</td>
        <td class="num ${Y(v)}" data-label="${l.dayPct}" data-lq-field="dayPct">${v==null?"—":$t(v)}</td>
        <td class="num ${Y(p)}" data-label="${l.unrealizedPnl}">${Q(p,t)}</td>
        <td class="num ${Y(h)}" data-label="${l.unrealizedPct}">${$t(h)}</td>
        <td class="num" data-label="${l.costBasis}">${X(d,t)}</td>
        <td class="num" data-label="${l.avgCost}">${V(c.avgCost,t)}</td>
        <td class="num" data-label="${l.weightPct}">${w==null?"—":`${w.toFixed(2)}%`}</td>
      </tr>`}).join("")}function ni(e,t,a){const i=t.currency,r=n(e==="TW"?"paperBookTw":"paperBookUs"),o=X(t.startCash,i),l=(a==null?void 0:a.totalPnl)??t.equity-t.startCash,c=(a==null?void 0:a.totalPnlPct)??(t.startCash?(t.equity-t.startCash)/t.startCash*100:0),u=(a==null?void 0:a.realizedPnl)??t.realizedPnl??0,d=(a==null?void 0:a.unrealizedPnl)??(k(l)&&k(u)?l-u:null);return`
    <article class="paper-book">
      <h3 class="paper-book-title">${s(r)}</h3>
      <p class="paper-start">${T("principal",n("principal"))} ${o}</p>
      <div class="paper-kpis">
        <div class="paper-kpi paper-kpi--equity">
          <div class="k-label">${T("position",n("equity"))}</div>
          <div class="k-val" data-lq-kpi="equity">${X(t.equity,i)}</div>
          <div class="k-sub"><span class="k-sub-label">${s(n("cash"))}</span> <span class="k-sub-val" data-lq-kpi="cash">${X(t.cash,i)}</span></div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${s(n("totalPnl"))}</div>
          <div class="k-val ${Y(l)}" data-lq-kpi="pnl">${Q(l,i)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${s(n("totalPnlPct"))}</div>
          <div class="k-val ${Y(c)}" data-lq-kpi="pnlPct">${$t(c)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${s(n("realizedPnl"))}</div>
          <div class="k-val ${Y(u)}" data-lq-kpi="realized">${Q(u,i)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${s(n("unrealizedPnl"))}</div>
          <div class="k-val ${Y(d)}" data-lq-kpi="unrealized">${Q(d,i)}</div>
        </div>
      </div>
      ${Ks(a)}
    </article>`}const si={"停損：未實現報酬 ≤ −3%":"reasonPlainStop","漲停追價隔日急殺：買進時近漲停，今日日漲跌 ≤ −5%":"reasonPlainLimitUpChase","動能轉弱：未站上 SMA20 且當日跌超過 2%":"reasonPlainMomentumBreak",離開當日名單且未實現虧損:"reasonPlainOffList","停利：未實現報酬 ≥ +12%（賣一半或全數）":"reasonPlainTakeProfit","名單新開倉（單檔上限 8%）":"reasonPlainScreenBuy","名單新開倉（風險 1%、上限 8%）":"reasonPlainScreenBuyRisk","持續買進：仍在名單且未滿 8% 權益上限":"reasonPlainAdd"};function It(e){return String((e==null?void 0:e.side)||"").toUpperCase()==="CONVERT"&&(e==null?void 0:e.conversion)&&typeof e.conversion=="object"}function ii(e,t){const a=e.conversion;return n("convertFill",{qty:(e.qty??0).toLocaleString(A()),cash:X(a.cashTotal,t),whole:(a.wholeShares??0).toLocaleString(A()),into:a.acquirerTicker||""})}function ta(e){if(It(e)){const r=e.conversion;return n("convertFill",{qty:(e.qty??0).toLocaleString(A()),cash:X(r.cashTotal,e.currency||(/\.(TW|TWO)$/i.test(e.ticker||"")?"TWD":"USD")),whole:(r.wholeShares??0).toLocaleString(A()),into:r.acquirerTicker||""})}const t=String((e==null?void 0:e.reasonText)||"").trim();if(!t)return"";const a=si[t];if(a)return n(a);const i=_t(e==null?void 0:e.reason);return i&&t.startsWith(i+"：")?t.slice(i.length+1):t}function Fn(e,t){return e.length?e.map(a=>{var p;const i=It(a),r=String(a.side||"").toUpperCase()==="SELL"||i,o=n(i?"convertTitle":r?"sell":"buy"),l=_n(a,t),c=i?n("convertValuePer",{value:V(a.price,t)}):ta(a),u=String(a.reasonText||""),d=r&&k(l.avgCost)?`<span class="pc-cost">${s(n("avgCost"))} ${V(l.avgCost,t)}</span>`:"";return`
      <div class="list-card paper-card${i?" paper-card--convert":""}">
        <div class="pc-row">
          <span class="pc-id"><span class="ticker">${s(a.ticker)}</span><span class="pc-name">${s(a.name||"")}</span></span>
          <span class="pc-fill">${i?`${s(o)} ${s(ii(a,t))}`:`${s(o)} ${(p=a.qty)==null?void 0:p.toLocaleString(A())} ${s(n("shares"))} <span class="pc-at">@</span> ${V(a.price,t)}`}</span>
        </div>
        <div class="pc-row pc-row--sub">
          <span class="pc-why"><span class="badge reason ${s(a.reason||"")}">${s(_t(a.reason))}</span>${c?` <span class="pc-detail"${u&&u!==c?` title="${s(u)}"`:""}>${s(c)}</span>`:""}</span>
          ${r?`<span class="pc-pnl"><span class="${l.cls}"><span class="pc-lbl">${s(n("realizedPnl"))} </span>${l.html}</span>${d}</span>`:""}
        </div>
      </div>`}).join(""):`<div class="list-card empty-card">${s(n("noTradesToday"))}</div>`}function ri(e,t){const a=(e||[]).filter(o=>String(o.side||"").toUpperCase()==="SELL");if(!a.length)return"";const i=Un(a);if(!i.ok)return"";const r=i.missing>0?` · ${s(n("costMissingCount",{n:String(i.missing)}))}`:"";return`
    <p class="paper-realized-foot">
      ${s(n("sessionRealizedPnl"))}
      <strong class="${Y(i.sum)}">${Q(i.sum,t)}</strong>${r}
    </p>`}function Zt(e,t,a,{showSessionRealized:i=!1}={}){return`
    <div class="paper-table-block">
      <h4>${s(e)}</h4>
      <div class="table-wrap">
        <table class="stock-table paper-table">
          <thead>
            <tr>
              <th>${T("ticker",n("ticker"))}</th>
              <th>${s(n("name"))}</th>
              <th>${s(n("qty"))}</th>
              <th>${s(n("price"))}</th>
              <th class="num">${s(n("realizedPnl"))}</th>
              <th>${s(n("reason"))}</th>
              <th>${s(n("note"))}</th>
            </tr>
          </thead>
          <tbody>${In(t,a)}</tbody>
        </table>
      </div>
      <div class="mobile-list">${Fn(t,a)}</div>
      ${i?ri(t,a):""}
    </div>`}function li(e,t,a){if(!e.length)return"";const i=new Map;for(const l of e){const c=l.date||"—";i.has(c)||i.set(c,[]),i.get(c).push(l)}const r=[...i.entries()],o=r.map(([l,c],u)=>{const d=c.filter(y=>String(y.side||"").toUpperCase()==="BUY").length,p=c.filter(y=>String(y.side||"").toUpperCase()==="CONVERT").length,h=c.length-d-p,g=c.filter(y=>["SELL","CONVERT"].includes(String(y.side||"").toUpperCase())),f=g.length?Un(g):null,v=f&&f.ok?`<span class="th-pnl ${Y(f.sum)}">${s(n("histDayRealized"))} ${Q(f.sum,t)}</span>`:`<span class="th-pnl flat">${s(n("histNoSells"))}</span>`;return`
      <details class="trade-day"${u===0&&l!==a?" open":""}>
        <summary>
          <span class="th-date">${s(l)}</span>
          <span class="th-count">${s(n("histDayCount",{b:String(d),s:String(h)}))}${p?` · ${s(n("histDayConvert",{n:String(p)}))}`:""}</span>
          ${v}
        </summary>
        <div class="table-wrap">
          <table class="stock-table paper-table">
            <thead>
              <tr>
                <th>${T("ticker",n("ticker"))}</th>
                <th>${s(n("name"))}</th>
                <th>${s(n("qty"))}</th>
                <th>${s(n("price"))}</th>
                <th class="num">${s(n("realizedPnl"))}</th>
                <th>${s(n("reason"))}</th>
                <th>${s(n("note"))}</th>
              </tr>
            </thead>
            <tbody>${In(c,t)}</tbody>
          </table>
        </div>
        <div class="mobile-list">${Fn(c,t)}</div>
      </details>`}).join("");return`
    <div class="paper-table-block paper-history">
      <h4>${s(n("tradeHistory"))}</h4>
      <p class="paper-history-hint">${s(n("tradeHistoryHint",{n:String(r.length),total:String(e.length)}))}</p>
      ${o}
    </div>`}function oi(e,t){if(!t||!e.length)return"";const a=e.map(d=>Wn(d.ticker,t)),i=a.filter(d=>(d==null?void 0:d.kind)==="held").length,r=a.filter(d=>(d==null?void 0:d.kind)==="stale").length,o=a.filter(d=>(d==null?void 0:d.kind)==="delisted").map(d=>d.ca),l=o.length,c=o.map(d=>ci(d,e.find(p=>p.ticker===d.ticker))).join("");if(!i&&!r&&!l)return`<p class="pos-mark-note">${s(n("markNoteAllScan"))}</p>`;const u=[n("markNoteScan",{n:String(e.length-i-r-l)})];return i&&u.push(n("markNoteHeld",{n:String(i)})),r&&u.push(n("markNoteStale",{n:String(r)})),l&&u.push(n("markNoteDelisted",{n:String(l)})),`<p class="pos-mark-note${r?" pos-mark-note--warn":""}" role="note">${s(u.join(n("listSep")))}</p>${c}`}function ci(e,t){const a=e.currency||"USD",i=(e.sources||[]).filter(l=>/^https:\/\//.test(l.url||"")).map(l=>`<a href="${s(l.url)}" target="_blank" rel="noopener noreferrer">${s(l.label||l.url)}</a>`).join("、"),r=n("delistedBody",{ticker:e.ticker,acquirer:e.acquirer||"",last:ea(e.lastTradingDate),cash:V(e.cashPerShare,a),shares:String(e.sharesPerShare??""),into:e.acquirerTicker||""}),o=n("delistedLedger",{mark:V((t==null?void 0:t.mark)??e.lastClose,a),last:ea(e.lastTradingDate),into:e.acquirerTicker||""});return`<div class="pos-ca-note" role="note">
      <p class="pos-ca-title"><strong>${s(n("delistedTitle",{ticker:e.ticker}))}</strong></p>
      <p>${s(r)}</p>
      <p>${s(o)}</p>
      ${i?`<p class="pos-ca-src">${s(n("delistedSource"))}${i}</p>`:""}
    </div>`}function di(e,t,a,i){const r=i?{quotes:i.quotes||[],missing:i.missing||[],corporateActions:i.corporateActions||[],asOfDate:i.asOfDate||""}:null;return`
    <div class="paper-table-block paper-pos-block">
      <div class="pos-block-head">
        <h4>${s(n("positions"))}</h4>
        <span class="pos-scroll-hint">${s(n("posScrollHint"))}</span>
      </div>
      ${oi(e,r)}
      <div class="pos-scroll" role="region" tabindex="0" aria-label="${s(n("positions"))}">
        <table class="pos-table pos-table--cards">
          <thead>
            <tr>
              <th class="pos-sym">${T("ticker",n("ticker"))}</th>
              <th class="num">${s(n("qty"))}</th>
              <th class="num">${s(n("mark"))}</th>
              <th class="num">${s(n("mktValue"))}</th>
              <th class="num">${s(n("dayPnl"))}</th>
              <th class="num">${s(n("dayPct"))}</th>
              <th class="num">${s(n("unrealizedPnl"))}</th>
              <th class="num">${s(n("unrealizedPct"))}</th>
              <th class="num">${s(n("costBasis"))}</th>
              <th class="num">${s(n("avgCost"))}</th>
              <th class="num">${s(n("weightPct"))}</th>
            </tr>
          </thead>
          <tbody>${ai(e,t,a,r)}</tbody>
        </table>
      </div>
    </div>`}const Ya=e=>(e||[]).filter(t=>/^https:\/\//.test((t==null?void 0:t.url)||"")).map(t=>`<a href="${s(t.url)}" target="_blank" rel="noopener noreferrer">${s(t.label||t.url)}</a>`).join("、");function ui(e,t){const a=e.trades||[],i=a.filter(It);if(!i.length)return"";const r=i.slice().reverse().map(o=>{const l=o.conversion,c={ticker:o.ticker,acquirer:l.acquirer||l.acquirerTicker},u=n("caEventBody",{ticker:o.ticker,acquirer:c.acquirer,eff:l.effectiveSession,date:o.date,qty:(o.qty??0).toLocaleString(A()),cashPer:V(l.cashPerShare,t),ratio:String(l.sharesPerShare),into:l.acquirerTicker,cash:X(l.cashConsideration,t),whole:(l.wholeShares??0).toLocaleString(A()),frac:String(l.fractionalShares),px:V(l.acquirerPrice,t),cil:X(l.cashInLieu,t)}),d=n("caEventPnl",{value:X(l.considerationValue,t),per:V(o.price,t),cost:X(l.costBasis,t),pnl:Q(o.realizedPnl,t)}),p=a.filter(P=>P.ticker===l.acquirerTicker&&P.date>=o.date&&String(P.side).toUpperCase()==="SELL"),h=(e.positions||[]).find(P=>P.ticker===l.acquirerTicker),g=p.map(P=>n("caEventFollowSold",{into:l.acquirerTicker,date:P.date,rule:_t(P.reason),qty:(P.qty??0).toLocaleString(A()),price:V(P.price,t),pnl:Q(P.realizedPnl,t)})).concat(h?[n("caEventFollowHeld",{into:l.acquirerTicker,qty:(h.qty??0).toLocaleString(A())})]:[]).join(" "),f=l.restatement,v=f?n("caEventRestated",{restatedOn:f.restatedOn,ticker:o.ticker,from:f.fromDate}):"",y=Ya(l.sources),w=Ya(l.priceSources);return`
      <div class="pos-ca-note paper-ca-event" role="note" data-ca-id="${s(o.corporateActionId||"")}">
        <p class="pos-ca-title"><strong>${s(o.ticker)} → ${s(l.acquirerTicker)}</strong> <span class="badge reason merger-conversion">${s(n("reasonMergerConversion"))}</span> <span class="ca-pnl ${Y(o.realizedPnl)}">${Q(o.realizedPnl,t)}</span></p>
        <p>${s(u)}</p>
        <p>${s(d)}</p>
        ${g?`<p>${s(g)}</p>`:""}
        ${v?`<p class="ca-restated">${s(v)}</p>`:""}
        ${y?`<p class="pos-ca-src">${s(n("delistedSource"))}${y}</p>`:""}
        ${w?`<p class="pos-ca-src">${s(n("caEventPriceSrc"))}${w}</p>`:""}
      </div>`}).join("");return`
    <div class="paper-table-block paper-ca-events">
      <h4>${s(n("caEventsTitle"))}</h4>
      ${r}
    </div>`}function Ja(e,t,a,i,r,o,l){if(!t)return"";const c=t.currency,u=[...t.trades||[]].sort((v,y)=>v.date<y.date?1:v.date>y.date?-1:0),d=u.filter(v=>v.date===i),p=d.filter(v=>v.side==="BUY"),h=d.filter(v=>v.side==="SELL"),g=d.filter(v=>v.side==="CONVERT"),f=o;return`
    <div class="paper-panel ${r?"active":""}" id="paper-panel-${e}" role="tabpanel"
         data-lq-book="${s(e)}" data-lq-cash="${t.cash??""}"
         data-lq-start="${t.startCash??""}" data-lq-ccy="${s(c)}">
      ${ni(e,t,a)}
      <p class="paper-session-note">${s(n("paperSession",{date:i||"—",inception:f}))}</p>
      ${Zt(`${n("buy")} ${i||""}`,p,c)}
      ${Zt(`${n("sell")} ${i||""}`,h,c,{showSessionRealized:!0})}
      ${g.length?Zt(`${n("convertTitle")} ${i||""}`,g,c):""}
      ${ui(t,c)}
      ${di(t.positions||[],c,t.positionsValue,l)}
      ${li(u,c,i)}
    </div>`}function Za(e,t,a,i){const r=((i==null?void 0:i.actions)||[]).filter(o=>o.market===t);return!e||e.date!==a?null:{quotes:(e.quotes||[]).filter(o=>o.market===t),missing:(e.missing||[]).filter(o=>o.market===t&&!r.some(l=>l.ticker===o.ticker&&l.lastTradingDate<a)),corporateActions:r,asOfDate:a}}function pi(e){var l,c;if(!e||!e.books)return`
      <section class="section paper-section" id="paper">
        <h2 class="section-title">${T("paperTrade",n("paper"))}</h2>
        <p class="paper-missing">${s(n("paperMissing"))}</p>
      </section>`;const t=e.books.TW,a=e.books.US;let r=(e.asOf||"").slice(0,10);try{r=new Date(e.asOf).toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"})}catch{}const o=e.startDate||(t==null?void 0:t.startDate)||(a==null?void 0:a.startDate)||"2026-09-15";return`
    <section class="section paper-section" id="paper">
      <h2 class="section-title">${T("paperTrade",n("paper"))}</h2>
      <p class="paper-disclaimer" role="note">
        ${s(n("paperDisclaimer",{date:o}))}
      </p>
      <details class="paper-rules">
        <summary>${s(n("paperRules"))}</summary>
        <ul>
          <li>${s(n("paperRuleTw"))}</li>
          <li>${s(n("paperRuleUs"))}</li>
          <li>${s(n("paperRuleBuy"))}</li>
          <li>${s(n("paperRuleSell"))}</li>
          <li>${s(n("paperRuleCorp"))}</li>
          <li>${s(n("paperRuleOpt"))}</li>
          <li>${s(n("paperRuleTxf"))}</li>
        </ul>
      </details>
      <div class="tabs paper-tabs" role="tablist">
        <button type="button" class="paper-tab-btn active" data-paper-tab="TW" role="tab" aria-selected="true">${s(n("paperTabTw"))}</button>
        <button type="button" class="paper-tab-btn" data-paper-tab="US" role="tab" aria-selected="false">${s(n("paperTabUs"))}</button>
      </div>
      ${Ja("TW",t,(l=e.metrics)==null?void 0:l.TW,r,!0,o,Za(e.heldQuotes,"TW",r,e.corporateActions))}
      ${Ja("US",a,(c=e.metrics)==null?void 0:c.US,r,!1,o,Za(e.heldQuotes,"US",r,e.corporateActions))}
    </section>`}function hi(e){const t=e.querySelectorAll(".paper-tab-btn");t.forEach(a=>{a.addEventListener("click",()=>{const i=a.dataset.paperTab;t.forEach(r=>{const o=r.dataset.paperTab===i;r.classList.toggle("active",o),r.setAttribute("aria-selected",o?"true":"false")}),e.querySelectorAll(".paper-panel").forEach(r=>{r.classList.toggle("active",r.id===`paper-panel-${i}`)})})})}async function gi(){const e=fetch("./data/corporate-actions.json").then(t=>t.ok?t.json():null).catch(()=>null);try{const t=await fetch(Zs);if(!t.ok)return null;const a=await t.json();try{const r=new Date(a.asOf).toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"});if(/^\d{4}-\d{2}-\d{2}$/.test(r)){const o=await fetch(`./data/paper-quotes/${r}.json`);o.ok&&(a.heldQuotes=await o.json())}}catch{}const i=await e;return i&&(a.corporateActions=i),a}catch{return null}}const Vn="jml-paper-deriv-v1",fi="./data/us-options-snapshot.json",mi="./data/txf-desk.json",yi="./data/paper-derivatives.json",fa="2026-09-15";function me(){return{cashAdj:0,marginHold:0,realizedPnl:0,positions:[],trades:[]}}function Ae(){return{version:1,startDate:fa,cumulative:!0,US:me(),TW:me()}}function vi(){try{const e=localStorage.getItem(Vn);if(!e)return Ae();const t=JSON.parse(e);return!t||t.version!==1?Ae():{...Ae(),...t,US:{...me(),...t.US||{}},TW:{...me(),...t.TW||{}}}}catch{return Ae()}}function Ue(e){const t=Bn({US:{cashAdj:e.US.cashAdj,marginHold:e.US.marginHold,realizedPnl:e.US.realizedPnl},TW:{cashAdj:e.TW.cashAdj,marginHold:e.TW.marginHold,realizedPnl:e.TW.realizedPnl}});return t.ok?(localStorage.setItem(Vn,JSON.stringify(e)),!0):(console.error("paper-deriv blocked save:",t.error),!1)}function _(e,t=2){if(!Number.isFinite(e))return 0;const a=10**t;return Math.round(e*a)/a}function Z(){return new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"})}function te(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(A(),{minimumFractionDigits:t,maximumFractionDigits:t})}function H(e,t){return e==null||Number.isNaN(e)?"—":`${t==="USD"?"US$":t==="TWD"?"NT$":""}${te(e,t==="TWD"?0:2)}`}function ue(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function $i(e){return`${e.underlying}|${e.expiry}|${e.strike}|${e.right}`}function bi(e){return`${e.code}|${e.month}`}async function ki(){try{const e=await fetch(fi);return e.ok?await e.json():null}catch{return null}}async function Si(){try{const e=await fetch(mi);if(!e.ok)return null;const t=await e.json();return(t==null?void 0:t.market)!=="TW"||!(t!=null&&t.contracts)?null:t}catch{return null}}async function Ti(){try{const e=await fetch(yi);if(!e.ok)return null;const t=await e.json();if(!t||t.version!==1||t.booksSeparate!==!0)return null;const a={version:1,startDate:t.startDate||fa,asOf:t.asOf||null,noteZh:t.noteZh||"",noteEn:t.noteEn||"",US:{...me(),...t.US||{}},TW:{...me(),...t.TW||{}}};return Bn({US:{cashAdj:a.US.cashAdj,marginHold:a.US.marginHold,realizedPnl:a.US.realizedPnl},TW:{cashAdj:a.TW.cashAdj,marginHold:a.TW.marginHold,realizedPnl:a.TW.realizedPnl}}).ok?a:null}catch{return null}}function wi(e){for(const t of["US","TW"])e[t].positions=(e[t].positions||[]).filter(a=>a.origin!=="server"),e[t].trades=(e[t].trades||[]).filter(a=>a.origin!=="server")}function Pi(e,t){if(!t)return e;const a=Ae();a.startDate=e.startDate||t.startDate||fa,a.serverAsOf=t.asOf||null,a.noteZh=t.noteZh||"",a.noteEn=t.noteEn||"";for(const i of["US","TW"]){const r=t[i]||me(),o=e[i],l=i==="TW"?0:2,c=(r.positions||[]).map(d=>({...d,origin:"server"})),u=(o.positions||[]).filter(d=>d.origin!=="server");a[i]={cashAdj:_((r.cashAdj||0)+(o.cashAdj||0),l),marginHold:_((r.marginHold||0)+(o.marginHold||0),l),realizedPnl:_((r.realizedPnl||0)+(o.realizedPnl||0),l),positions:[...c,...u],trades:[...(r.trades||[]).map(d=>({...d,origin:"server"})),...(o.trades||[]).filter(d=>d.origin!=="server")],summaryZh:r.summaryZh||"",summaryEn:r.summaryEn||""}}return a}function Ka(e,t){const a=e==null?void 0:e[t];if(!a)return"";const i=Ot(),r=i==="en"||i==="ja"?a.summaryEn||a.summaryZh:a.summaryZh||a.summaryEn;if(!r&&!e.noteZh)return"";const o=i==="en"||i==="ja"?e.noteEn||e.noteZh:e.noteZh||e.noteEn;return`<p class="paper-deriv-server">${s(n("paperDerivServerBook"))}${r?` ${s(r)}`:""}${o?` ${s(o)}`:""}</p>`}function Gn(e){const t=Ot(),a=t==="en"||t==="ja"?e.fillSourceEn||e.fillSource:e.fillSource||e.fillSourceEn,i=e.openedAsOf||e.lastTradeAsOf||"";return`${a?`<span class="pos-name">${s(a)}</span>`:""}${i?`<span class="pos-name">asOf ${s(i)}</span>`:""}`}function Yn(e,t,a){var o;const i=(o=e==null?void 0:e.books)==null?void 0:o[t],r=((i==null?void 0:i.positions)||[]).find(l=>l.ticker===a);return(r==null?void 0:r.qty)||0}function St(e,t,a){var l;const i=(l=e==null?void 0:e.books)==null?void 0:l[t],r=typeof(i==null?void 0:i.cash)=="number"?i.cash:0,o=a[t];return _(r+(o.cashAdj||0)-(o.marginHold||0),t==="TW"?0:2)}function Jn(e,t,a){if(!e)return null;const i=t==="put"?e.puts:e.calls;return Array.isArray(i)&&i.find(o=>o.strike===a&&k(o.premium)&&o.premium>=0)||null}function Xa(e,t){var o,l;const a=new Map(((t==null?void 0:t.tickers)||[]).map(c=>[c.ticker,c])),i=(t==null?void 0:t.asOf)||null,r=[];for(const c of e.US.positions){if(c.asset!=="option")continue;const u=a.get(c.underlying),d=(o=u==null?void 0:u.options)==null?void 0:o.paperChain,p=((l=u==null?void 0:u.options)==null?void 0:l.asOfUnderlying)??(u==null?void 0:u.price)??null;if((c.expiry&&Z()>c.expiry?!0:c.expiry&&(!d||d.expiration!==c.expiry)&&Z()>=c.expiry)&&k(p)){const f=Vs({qtySigned:c.qtySigned,spot:p,strike:c.strike,right:c.right});if(f.ok){const v=vt({side:c.qtySigned>0?"sell":"buy",premium:f.settlePremium,contracts:Math.abs(c.qtySigned)});if(v.ok){const y=Bt({qtySigned:c.qtySigned,avgPremium:c.avgPremium,markPremium:f.settlePremium});e.US.cashAdj=_(e.US.cashAdj+v.cashDelta),k(y)&&(e.US.realizedPnl=_(e.US.realizedPnl+y)),e.US.trades.push({date:Z(),asOf:i,market:"US",asset:"option",side:c.qtySigned>0?"SELL":"BUY",underlying:c.underlying,right:c.right,expiry:c.expiry,strike:c.strike,qty:Math.abs(c.qtySigned),premium:f.settlePremium,reason:"expiry-settle",reasonText:n("paperDerivExpirySettle"),realizedPnl:y??0});continue}}}const g=Jn(d,c.right,c.strike);g?(c.markPremium=g.premium,c.markAsOf=i,c.markSource="chain"):k(c.markPremium)?c.markSource=c.markSource||"stored":(c.markPremium=c.avgPremium,c.markSource="last-fill",c.markAsOf=c.lastTradeAsOf||i),k(p)&&(c.spot=p),r.push(c)}e.US.positions=r}function Qa(e,t){var i;if(!(t!=null&&t.contracts))return;const a=[];for(const r of e.TW.positions){if(r.asset!=="futures")continue;const o=t.contracts[r.code];if(!o){a.push(r);continue}const l=o.near&&o.near.month===r.month&&o.near||o.next&&o.next.month===r.month&&o.next||(o.listed||[]).find(h=>h.month===r.month)||null,c=l==null?void 0:l.lastTradingDay,u=(i=t.calendar)==null?void 0:i.recentSettlement,d=u&&u.deliveryMonth===r.month&&String(u.contract||"").split("/").includes(r.code)&&k(u.finalSettlementPrice)&&u.finalSettlementPrice>0?u.finalSettlementPrice:null,p=c&&Z()>c&&d||k(l==null?void 0:l.settle)&&l.settle||k(l==null?void 0:l.last)&&l.last||null;if(c&&Z()>c&&k(p)){const h=Ht({entryPrice:r.avgPrice,markPrice:p,code:r.code,contractsSigned:r.qtySigned}),g=Ut({contracts:Math.abs(r.qtySigned),initialMarginPerContract:r.initialMarginPerContract});k(h)&&(e.TW.cashAdj=_(e.TW.cashAdj+h,0),e.TW.realizedPnl=_(e.TW.realizedPnl+h,0)),k(g)&&(e.TW.marginHold=_(Math.max(0,e.TW.marginHold-g),0)),e.TW.trades.push({date:Z(),asOf:t.asOf,market:"TW",asset:"futures",side:r.qtySigned>0?"SELL":"BUY",code:r.code,month:r.month,qty:Math.abs(r.qtySigned),price:p,reason:"expiry-settle",reasonText:n("paperDerivFutSettle"),realizedPnl:h??0,flagged:!d&&!k(l==null?void 0:l.settle)});continue}k(l==null?void 0:l.last)?(r.mark=l.last,r.markSource="desk-last"):k(l==null?void 0:l.settle)?(r.mark=l.settle,r.markSource="desk-settle"):(r.markSource="last-fill",k(r.mark)||(r.mark=r.avgPrice)),r.markAsOf=t.asOf,k(l==null?void 0:l.settle)&&(r.settle=l.settle),a.push(r)}e.TW.positions=a}function xi({paper:e,state:t,optSnap:a,underlying:i,right:r,strike:o,expiry:l,side:c,contracts:u}){var $;if(r!=="call"&&r!=="put")return{ok:!1,error:n("paperDerivBadRight")};if(!Number.isInteger(u)||u<=0)return{ok:!1,error:n("paperDerivBadQty")};if(c!=="buy"&&c!=="sell")return{ok:!1,error:n("paperDerivBadSide")};const d=((a==null?void 0:a.tickers)||[]).find(b=>b.ticker===i),p=($=d==null?void 0:d.options)==null?void 0:$.paperChain;if(!p||!Array.isArray(p.calls))return{ok:!1,error:n("paperDerivNoChain")};if(l&&p.expiration&&l!==p.expiration)return{ok:!1,error:n("paperDerivExpiryMismatch")};const h=p.expiration,g=Jn(p,r,Number(o));if(!g)return{ok:!1,error:n("paperDerivNoPremium")};const f=g.premium;if(!k(f)||f<0)return{ok:!1,error:n("paperDerivNoPremium")};const v=St(e,"US",t),y=`${i}|${h}|${Number(o)}|${r}`;let w=t.US.positions.find(b=>$i(b)===y);const P=c==="buy"?u:-u;if(w&&Math.sign(w.qtySigned)!==0&&Math.sign(w.qtySigned)!==Math.sign(P)){const b=Math.min(Math.abs(w.qtySigned),u),S=vt({side:c,premium:f,contracts:b});if(!S.ok)return{ok:!1,error:S.error};if(c==="buy"){const I=Va({freeCash:v,premium:f,contracts:b});if(!I.ok)return{ok:!1,error:n("paperDerivNeedCash",{need:H(I.need||S.notional,"USD")})}}const j=Bt({qtySigned:w.qtySigned>0?b:-b,avgPremium:w.avgPremium,markPremium:f});t.US.cashAdj=_(t.US.cashAdj+S.cashDelta),k(j)&&(t.US.realizedPnl=_(t.US.realizedPnl+j)),w.qtySigned+=w.qtySigned>0?-b:b,w.qtySigned===0&&(t.US.positions=t.US.positions.filter(I=>I!==w),w=null),t.US.trades.push({date:Z(),asOf:a==null?void 0:a.asOf,market:"US",asset:"option",side:c==="buy"?"BUY":"SELL",underlying:i,right:r,expiry:h,strike:Number(o),qty:b,premium:f,reason:"user-close",reasonText:n("paperDerivUserClose"),realizedPnl:j??0});const N=u-b;if(N<=0)return Ue(t)?{ok:!0,premium:f,closed:b}:{ok:!1,error:n("paperDerivMathBlock")};u=N}if(c==="buy"){const b=Va({freeCash:St(e,"US",t),premium:f,contracts:u});if(!b.ok)return{ok:!1,error:n("paperDerivNeedCash",{need:H(b.need||f*ee*u,"USD")})}}const L=vt({side:c,premium:f,contracts:u});if(!L.ok)return{ok:!1,error:L.error};t.US.cashAdj=_(t.US.cashAdj+L.cashDelta);const M=c==="buy"?u:-u;if(!w)w={asset:"option",underlying:i,name:(d==null?void 0:d.name)||i,right:r,expiry:h,strike:Number(o),qtySigned:M,avgPremium:f,markPremium:f,markAsOf:a==null?void 0:a.asOf,markSource:"fill",lastTradeAsOf:a==null?void 0:a.asOf,openedOn:Z(),currency:"USD",multiplier:ee},t.US.positions.push(w);else{const b=w.qtySigned+M,S=Math.abs(w.qtySigned),j=Math.abs(M);w.avgPremium=(w.avgPremium*S+f*j)/(S+j),w.qtySigned=b,w.markPremium=f,w.lastTradeAsOf=a==null?void 0:a.asOf}const C=Yn(e,"US",i),x=Hn({stockQty:C,optionRight:r,optionQtySigned:w.qtySigned,underlying:i});return t.US.trades.push({date:Z(),asOf:a==null?void 0:a.asOf,market:"US",asset:"option",side:c==="buy"?"BUY":"SELL",underlying:i,right:r,expiry:h,strike:Number(o),qty:u,premium:f,reason:"user-open",reasonText:x?Zn(x):n("paperDerivUserOpen"),strategy:x,realizedPnl:0}),Ue(t)?{ok:!0,premium:f,strategy:x}:{ok:!1,error:n("paperDerivMathBlock")}}function Li({paper:e,state:t,txf:a,code:i,month:r,side:o,contracts:l}){var L,M;if(i=String(i||"").toUpperCase(),i!=="TX"&&i!=="MTX")return{ok:!1,error:n("paperDerivBadCode")};if(!Number.isInteger(l)||l<=0)return{ok:!1,error:n("paperDerivBadQty")};if(o!=="buy"&&o!=="sell")return{ok:!1,error:n("paperDerivBadSide")};const c=(L=a==null?void 0:a.contracts)==null?void 0:L[i];if(!c)return{ok:!1,error:n("paperDerivNoTxf")};const u=On(i);if(u==null||u!==c.multiplierTwdPerPoint)return{ok:!1,error:n("paperDerivBadMult")};const d=c.near&&c.near.month===r&&c.near||c.next&&c.next.month===r&&c.next||(c.listed||[]).find(C=>C.month===r);if(!d)return{ok:!1,error:n("paperDerivNoMonth")};const p=k(d.last)&&d.last||k(d.settle)&&d.settle||null;if(!k(p)||!(p>0))return{ok:!1,error:n("paperDerivNoFutPrice")};const h=typeof((M=c.margin)==null?void 0:M.initial)=="number"?c.margin.initial:null;if(!k(h)||!(h>0))return{ok:!1,error:n("paperDerivNoMargin")};const g=`${i}|${r}`;let f=t.TW.positions.find(C=>bi(C)===g);const v=o==="buy"?l:-l;if(f&&Math.sign(f.qtySigned)!==Math.sign(v)){const C=Math.min(Math.abs(f.qtySigned),l),x=f.qtySigned>0?C:-C,$=Ht({entryPrice:f.avgPrice,markPrice:p,code:i,contractsSigned:x});if(!k($))return{ok:!1,error:n("paperDerivMathBlock")};const b=Ut({contracts:C,initialMarginPerContract:f.initialMarginPerContract||h});t.TW.cashAdj=_(t.TW.cashAdj+$,0),t.TW.realizedPnl=_(t.TW.realizedPnl+$,0),k(b)&&(t.TW.marginHold=_(Math.max(0,t.TW.marginHold-b),0)),f.qtySigned+=f.qtySigned>0?-C:C,f.qtySigned===0?(t.TW.positions=t.TW.positions.filter(j=>j!==f),f=null):f.mark=p,t.TW.trades.push({date:Z(),asOf:a.asOf,market:"TW",asset:"futures",side:o==="buy"?"BUY":"SELL",code:i,month:r,qty:C,price:p,reason:"user-close",reasonText:n("paperDerivUserClose"),realizedPnl:$});const S=l-C;if(S<=0)return Ue(t)?{ok:!0,price:p,closed:C}:{ok:!1,error:n("paperDerivMathBlock")};l=S}const y=Ys({freeCash:St(e,"TW",t),contracts:l,initialMarginPerContract:h});if(!y.ok)return{ok:!1,error:n("paperDerivNeedMargin",{need:H(y.hold||h*l,"TWD")})};const w=y.hold;t.TW.marginHold=_(t.TW.marginHold+w,0);const P=o==="buy"?l:-l;if(!f)f={asset:"futures",code:i,name:c.nameZh||i,month:r,qtySigned:P,avgPrice:p,mark:p,markAsOf:a.asOf,markSource:"fill",openedOn:Z(),currency:"TWD",multiplier:u,initialMarginPerContract:h,lastTradingDay:d.lastTradingDay||null},t.TW.positions.push(f);else{const C=Math.abs(f.qtySigned),x=Math.abs(P);f.avgPrice=(f.avgPrice*C+p*x)/(C+x),f.qtySigned+=P,f.mark=p}return t.TW.trades.push({date:Z(),asOf:a.asOf,market:"TW",asset:"futures",side:o==="buy"?"BUY":"SELL",code:i,month:r,qty:l,price:p,reason:"user-open",reasonText:n("paperDerivUserOpen"),realizedPnl:0,marginHold:w}),Ue(t)?{ok:!0,price:p,marginHold:w}:{ok:!1,error:n("paperDerivMathBlock")}}function Zn(e){if(!e)return"";const t=`paperDerivStrategy_${String(e).replace(/-/g,"_")}`,a=n(t);return a===t?e:a}function Ci(e,t){return e.length?e.map(a=>{const i=Bt({qtySigned:a.qtySigned,avgPremium:a.avgPremium,markPremium:a.markPremium}),r=Rn({qty:a.qtySigned,markPremium:a.markPremium}),o=Hn({stockQty:Yn(t,"US",a.underlying),optionRight:a.right,optionQtySigned:a.qtySigned,underlying:a.underlying}),l=a.qtySigned>0?n("paperDerivLong"):n("paperDerivShort");return`<tr>
        <td class="pos-sym"><span class="ticker">${s(a.underlying)}</span>
          <span class="pos-name">${s(a.right.toUpperCase())} ${s(String(a.strike))} ${s(a.expiry||"")}${a.contractSymbol?` · ${s(a.contractSymbol)}`:""}</span>
          ${o?`<span class="deriv-tag">${s(Zn(o))}</span>`:""}
          ${Gn(a)}
        </td>
        <td class="num">${s(l)} ${Math.abs(a.qtySigned)}</td>
        <td class="num">${te(a.avgPremium,2)}</td>
        <td class="num">${te(a.markPremium,2)}</td>
        <td class="num">${H(r,"USD")}</td>
        <td class="num ${ue(i)}">${H(i,"USD")}</td>
        <td class="num">${s(a.markSource||"—")}</td>
        <td class="num">${s((a.markAsOf||"").slice(0,16)||"—")}</td>
        <td class="num">×${ee}</td>
      </tr>`}).join(""):`<tr><td colspan="9" class="empty-cell">${s(n("paperDerivNoOptPos"))}</td></tr>`}function ji(e){return e.length?e.map(t=>{const a=Ht({entryPrice:t.avgPrice,markPrice:t.mark,code:t.code,contractsSigned:t.qtySigned}),i=t.qtySigned>0?n("paperDerivLong"):n("paperDerivShort"),r=Ut({contracts:Math.abs(t.qtySigned),initialMarginPerContract:t.initialMarginPerContract});return`<tr>
        <td class="pos-sym"><span class="ticker">${s(t.code)}</span>
          <span class="pos-name">${s(t.name||"")} ${s(t.month)} · ${s(t.qtySigned>0?n("paperDerivLong"):n("paperDerivShort"))} ${Math.abs(t.qtySigned)}</span>
          ${Gn(t)}
        </td>
        <td class="num">${s(i)} ${Math.abs(t.qtySigned)}${s(n("paperDerivContracts"))}</td>
        <td class="num">${te(t.avgPrice,0)}</td>
        <td class="num">${te(t.mark,0)}</td>
        <td class="num ${ue(a)}">${H(a,"TWD")}</td>
        <td class="num">${H(r,"TWD")}</td>
        <td class="num">NT$${t.multiplier}/pt</td>
        <td class="num">${s(t.markSource||"—")}</td>
        <td class="num">${s(t.lastTradingDay||"—")}</td>
      </tr>`}).join(""):`<tr><td colspan="9" class="empty-cell">${s(n("paperDerivNoFutPos"))}</td></tr>`}function Ai(e){const t=((e==null?void 0:e.tickers)||[]).filter(i=>{var r,o,l;return(l=(o=(r=i==null?void 0:i.options)==null?void 0:r.paperChain)==null?void 0:o.calls)==null?void 0:l.length});if(!t.length)return`<p class="paper-deriv-missing">${s(n("paperDerivNoChain"))}</p>`;const a=t.map(i=>`<option value="${s(i.ticker)}">${s(i.ticker)} · ${s(i.name||"")}</option>`).join("");return`
    <form class="paper-deriv-form" data-deriv-form="us-opt" autocomplete="off">
      <div class="pdf-row">
        <label>${s(n("paperDerivUnderlying"))}
          <select name="underlying" required>${a}</select>
        </label>
        <label>${s(n("paperDerivRight"))}
          <select name="right"><option value="call">Call</option><option value="put">Put</option></select>
        </label>
        <label>${s(n("paperDerivStrike"))}
          <select name="strike" required></select>
        </label>
        <label>${s(n("qty"))}
          <input name="qty" type="number" min="1" step="1" value="1" required />
        </label>
      </div>
      <div class="pdf-row pdf-meta">
        <span data-field="expiry">—</span>
        <span data-field="premium">—</span>
        <span data-field="debit">—</span>
      </div>
      <div class="pdf-actions">
        <button type="submit" name="side" value="buy" class="pdf-btn buy">${s(n("buy"))}</button>
        <button type="submit" name="side" value="sell" class="pdf-btn sell">${s(n("sell"))}</button>
      </div>
      <p class="pdf-msg" data-msg hidden></p>
    </form>`}function zi(e){var a;if(!((a=e==null?void 0:e.contracts)!=null&&a.TX))return`<p class="paper-deriv-missing">${s(n("paperDerivNoTxf"))}</p>`;const t=["TX","MTX"].filter(i=>e.contracts[i]).map(i=>{const r=e.contracts[i];return`<option value="${i}">${s(i)} · ${s(r.nameZh||"")} · NT$${r.multiplierTwdPerPoint}/pt</option>`}).join("");return`
    <form class="paper-deriv-form" data-deriv-form="tw-fut" autocomplete="off">
      <div class="pdf-row">
        <label>${s(n("paperDerivFutCode"))}
          <select name="code" required>${t}</select>
        </label>
        <label>${s(n("paperDerivMonth"))}
          <select name="month" required></select>
        </label>
        <label>${s(n("qty"))}
          <input name="qty" type="number" min="1" step="1" value="1" required />
        </label>
      </div>
      <div class="pdf-row pdf-meta">
        <span data-field="price">—</span>
        <span data-field="margin">—</span>
        <span data-field="mult">—</span>
      </div>
      <div class="pdf-actions">
        <button type="submit" name="side" value="buy" class="pdf-btn buy">${s(n("paperDerivLong"))} / ${s(n("buy"))}</button>
        <button type="submit" name="side" value="sell" class="pdf-btn sell">${s(n("paperDerivShort"))} / ${s(n("sell"))}</button>
      </div>
      <p class="paper-deriv-margin-note">${s(n("paperDerivMarginNote"))}</p>
      <p class="pdf-msg" data-msg hidden></p>
    </form>`}function en(e,t){const a=[...e||[]].sort((r,o)=>r.date<o.date?1:r.date>o.date?-1:0).slice(0,20);if(!a.length)return"";const i=a.map(r=>{var h;const o=String(r.side||"").toUpperCase(),l=o==="BUY"||r.reason==="server-open"||r.reason==="user-open",c=r.asset==="option"?`${r.underlying||""} ${String(r.right||"").toUpperCase()} ${r.strike??""} ${r.expiry||""}`:`${r.code||""} ${r.month||""}`,u=r.premium!=null?r.premium:r.price;let d="—",p="flat";if(l||o==="BUY")d=s(n("realizedOpenOnly"));else{const g=ga({...r,side:o==="SELL"||o==="CLOSE"?"SELL":r.side});g.status==="ok"&&k(g.value)?(d=H(g.value,t),p=ue(g.value)):g.status==="missing-cost"?d=s(n("costMissing")):d=s(n("realizedOpenOnly"))}return`<tr>
        <td>${s(r.date||"")}</td>
        <td>${s(c.trim()||"—")}</td>
        <td>${s(o==="BUY"?n("buy"):o==="SELL"?n("sell"):o)}</td>
        <td class="num">${((h=r.qty)==null?void 0:h.toLocaleString(A()))??"—"}</td>
        <td class="num">${te(u,t==="TWD"?0:2)}</td>
        <td class="num ${p}">${d}</td>
        <td class="why-cell">${s(r.reasonText||r.reason||"")}</td>
      </tr>`}).join("");return`
    <div class="paper-deriv-fills">
      <h5>${s(n("paperDerivFills"))}</h5>
      <p class="paper-deriv-open-note">${s(n("realizedOpenOnly"))} ≠ ${s(n("realizedPnl"))}</p>
      <div class="table-wrap">
        <table class="stock-table paper-table">
          <thead>
            <tr>
              <th>${s(n("tradeDate"))}</th>
              <th>${s(n("paperDerivContract"))}</th>
              <th>${s(n("buy"))}/${s(n("sell"))}</th>
              <th class="num">${s(n("qty"))}</th>
              <th class="num">${s(n("price"))}</th>
              <th class="num">${s(n("realizedPnl"))}</th>
              <th>${s(n("note"))}</th>
            </tr>
          </thead>
          <tbody>${i}</tbody>
        </table>
      </div>
    </div>`}function tn(e,t,a,{optSnap:i,txf:r}){var h;if(!((h=t==null?void 0:t.books)==null?void 0:h[e]))return"";const l=a[e],c=St(t,e,a);if(e==="US"){const g=(l.positions||[]).filter(y=>y.asset==="option");let f=0,v=0;for(const y of g){const w=Rn({qty:y.qtySigned,markPremium:y.markPremium}),P=Bt({qtySigned:y.qtySigned,avgPremium:y.avgPremium,markPremium:y.markPremium});k(w)&&(f+=w),k(P)&&(v+=P)}return`
      <div class="paper-deriv" data-deriv-market="US">
        <div class="paper-deriv-head">
          <h4>${s(n("paperDerivUsTitle"))}</h4>
          <p class="paper-deriv-lead">${s(n("paperDerivUsLead"))}</p>
          ${Ka(a,"US")}
        </div>
        <div class="paper-deriv-kpis">
          <div><div class="k-label">${s(n("paperDerivFreeCash"))}</div><div class="k-val">${H(c,"USD")}</div></div>
          <div><div class="k-label">${s(n("paperDerivOptMv"))}</div><div class="k-val">${H(f,"USD")}</div></div>
          <div><div class="k-label">${s(n("unrealizedPnl"))}</div><div class="k-val ${ue(v)}">${H(v,"USD")}</div></div>
          <div><div class="k-label">${s(n("realizedPnl"))}</div><div class="k-val ${ue(l.realizedPnl)}">${H(l.realizedPnl,"USD")}</div></div>
        </div>
        ${Ai(i)}
        <p class="paper-deriv-open-note">${s(n("unrealizedPnl"))} · ${s(n("realizedOpenOnly"))}</p>
        <div class="pos-scroll" role="region" tabindex="0" aria-label="${s(n("paperDerivContract"))}">
          <table class="pos-table deriv-table">
            <thead><tr>
              <th>${s(n("paperDerivContract"))}</th>
              <th class="num">${s(n("qty"))}</th>
              <th class="num">${s(n("avgCost"))}</th>
              <th class="num">${s(n("mark"))}</th>
              <th class="num">${s(n("mktValue"))}</th>
              <th class="num">${s(n("unrealizedPnl"))}</th>
              <th class="num">${s(n("paperDerivMarkSrc"))}</th>
              <th class="num">asOf</th>
              <th class="num">mult</th>
            </tr></thead>
            <tbody>${Ci(g,t)}</tbody>
          </table>
        </div>
        ${en(l.trades,"USD")}
      </div>`}const u=(l.positions||[]).filter(g=>g.asset==="futures");let d=0;for(const g of u){const f=Ht({entryPrice:g.avgPrice,markPrice:g.mark,code:g.code,contractsSigned:g.qtySigned});k(f)&&(d+=f)}const p=(r==null?void 0:r.sessionDate)||"—";return`
    <div class="paper-deriv" data-deriv-market="TW">
      <div class="paper-deriv-head">
        <h4>${s(n("paperDerivTwTitle"))}</h4>
        <p class="paper-deriv-lead">${s(n("paperDerivTwLead",{session:p}))}</p>
        ${Ka(a,"TW")}
      </div>
      <div class="paper-deriv-kpis">
        <div><div class="k-label">${s(n("paperDerivFreeCash"))}</div><div class="k-val">${H(c,"TWD")}</div></div>
        <div><div class="k-label">${s(n("paperDerivMarginHold"))}</div><div class="k-val">${H(l.marginHold,"TWD")}</div></div>
        <div><div class="k-label">${s(n("unrealizedPnl"))}</div><div class="k-val ${ue(d)}">${H(d,"TWD")}</div></div>
        <div><div class="k-label">${s(n("realizedPnl"))}</div><div class="k-val ${ue(l.realizedPnl)}">${H(l.realizedPnl,"TWD")}</div></div>
      </div>
      ${zi(r)}
      <p class="paper-deriv-open-note">${s(n("unrealizedPnl"))} · ${s(n("realizedOpenOnly"))}</p>
      <div class="pos-scroll" role="region" tabindex="0" aria-label="${s(n("paperDerivContract"))}">
        <table class="pos-table deriv-table pos-table">
          <thead><tr>
            <th>${s(n("paperDerivContract"))}</th>
            <th class="num">${s(n("qty"))}</th>
            <th class="num">${s(n("avgCost"))}</th>
            <th class="num">${s(n("mark"))}</th>
            <th class="num">${s(n("unrealizedPnl"))}</th>
            <th class="num">${s(n("paperDerivMarginHold"))}</th>
            <th class="num">mult</th>
            <th class="num">${s(n("paperDerivMarkSrc"))}</th>
            <th class="num">${s(n("paperDerivLastDay"))}</th>
          </tr></thead>
          <tbody>${ji(u)}</tbody>
        </table>
      </div>
      ${en(l.trades,"TWD")}
    </div>`}function qi(e,t){var u;const a=e.underlying.value,i=e.right.value,r=((t==null?void 0:t.tickers)||[]).find(d=>d.ticker===a),o=(u=r==null?void 0:r.options)==null?void 0:u.paperChain,l=e.strike;if(l.innerHTML="",!o)return;const c=i==="put"?o.puts:o.calls;for(const d of c||[]){const p=document.createElement("option");p.value=String(d.strike),p.textContent=`${d.strike} · ${d.premium}`,p.dataset.premium=String(d.premium),l.appendChild(p)}e.querySelector('[data-field="expiry"]').textContent=`${n("optionsExpiry")}: ${o.expiration||"—"}`,aa(e)}function aa(e){const t=e.strike.selectedOptions[0],a=t?Number(t.dataset.premium):NaN,i=Number(e.qty.value),r=e.querySelector('[data-field="premium"]'),o=e.querySelector('[data-field="debit"]');if(!k(a)||!Number.isInteger(i)||i<=0){r.textContent="—",o.textContent="—";return}r.textContent=`${n("paperDerivPremium")}: US$${te(a,2)}`;const l=a*ee*i;o.textContent=`${n("paperDerivCashImpact")}: US$${te(l,2)} (×${ee})`}function Di(e,t){var l,c,u,d;const a=e.code.value,i=(l=t==null?void 0:t.contracts)==null?void 0:l[a],r=e.month;if(r.innerHTML="",!i)return;const o=[];(c=i.near)!=null&&c.month&&o.push({...i.near,label:`${i.near.month} (${n("paperDerivNear")})`}),(u=i.next)!=null&&u.month&&i.next.month!==((d=i.near)==null?void 0:d.month)&&o.push({...i.next,label:`${i.next.month} (${n("paperDerivNext")})`});for(const p of o){const h=document.createElement("option");h.value=p.month,h.textContent=p.label,h.dataset.last=String(p.last??""),h.dataset.settle=String(p.settle??""),r.appendChild(h)}na(e,t)}function na(e,t){var f,v;const a=e.code.value,i=(f=t==null?void 0:t.contracts)==null?void 0:f[a],r=e.month.selectedOptions[0],o=Number(e.qty.value),l=e.querySelector('[data-field="price"]'),c=e.querySelector('[data-field="margin"]'),u=e.querySelector('[data-field="mult"]');if(!i||!r){l.textContent=c.textContent=u.textContent="—";return}const d=Number(r.dataset.last),p=Number(r.dataset.settle),h=k(d)&&d>0?d:p;l.textContent=`${n("mark")}: ${k(h)?te(h,0):"—"}`,u.textContent=`× NT$${i.multiplierTwdPerPoint}/pt`;const g=(v=i.margin)==null?void 0:v.initial;k(g)&&Number.isInteger(o)&&o>0?c.textContent=`${n("paperDerivMarginHold")}: ${H(g*o,"TWD")}`:c.textContent="—"}function Je(e,t,a){const i=e.querySelector("[data-msg]");i&&(i.hidden=!t,i.textContent=t||"",i.classList.toggle("ok",!!a),i.classList.toggle("err",!!t&&!a))}async function sa(e,t){if(!e||!(t!=null&&t.books))return;const[a,i,r]=await Promise.all([ki(),Si(),Ti()]),o=vi();wi(o),Xa(o,a),Qa(o,i),Ue(o);const l=r?structuredClone(r):null;l&&(Xa(l,a),Qa(l,i));const c=Pi(o,l),u=e.querySelector("#paper-panel-US"),d=e.querySelector("#paper-panel-TW");if(u){let g=u.querySelector('[data-deriv-market="US"]');const f=tn("US",t,c,{optSnap:a,txf:i});g?g.outerHTML=f:u.insertAdjacentHTML("beforeend",f)}if(d){let g=d.querySelector('[data-deriv-market="TW"]');const f=tn("TW",t,c,{optSnap:a,txf:i});g?g.outerHTML=f:d.insertAdjacentHTML("beforeend",f)}const p=e.querySelector('[data-deriv-form="us-opt"]');if(p&&a){const g=()=>qi(p,a);p.underlying.addEventListener("change",g),p.right.addEventListener("change",g),p.strike.addEventListener("change",()=>aa(p)),p.qty.addEventListener("input",()=>aa(p)),g(),p.addEventListener("submit",f=>{var w,P,L,M;f.preventDefault();const v=((w=f.submitter)==null?void 0:w.value)||"buy",y=xi({paper:t,state:o,optSnap:a,underlying:p.underlying.value,right:p.right.value,strike:Number(p.strike.value),expiry:(M=(L=(P=a.tickers.find(C=>C.ticker===p.underlying.value))==null?void 0:P.options)==null?void 0:L.paperChain)==null?void 0:M.expiration,side:v,contracts:Number(p.qty.value)});if(!y.ok){Je(p,y.error||n("paperDerivFail"),!1);return}Je(p,n("paperDerivFillOk",{px:te(y.premium,2)}),!0),sa(e,t)})}const h=e.querySelector('[data-deriv-form="tw-fut"]');if(h&&i){const g=()=>Di(h,i);h.code.addEventListener("change",g),h.month.addEventListener("change",()=>na(h,i)),h.qty.addEventListener("input",()=>na(h,i)),g(),h.addEventListener("submit",f=>{var w;f.preventDefault();const v=((w=f.submitter)==null?void 0:w.value)||"buy",y=Li({paper:t,state:o,txf:i,code:h.code.value,month:h.month.value,side:v,contracts:Number(h.qty.value)});if(!y.ok){Je(h,y.error||n("paperDerivFail"),!1);return}Je(h,n("paperDerivFillOk",{px:te(y.price,0)}),!0),sa(e,t)})}}const ce="([+\\-−]?\\d+(?:\\.\\d+)?)",Wt=e=>String(e).replace(/^[+\-−]/,""),Kn=e=>/^[\-−]/.test(String(e)),Xn=e=>Number(Wt(e))===0;function Ze(e){return Xn(e)?"持平":`${Kn(e)?"跌":"漲"} ${Wt(e)}%`}function an(e){return Xn(e)?"差不多":`${Kn(e)?"弱":"強"} ${Wt(e)} 個百分點`}const nn={"週期偏防禦：提高雙均線／品質門檻":"大盤偏保守，今天挑得比較嚴：要站上兩條平均線、體質也要較好","週期偏熱：量能不足的高 RS 降權":"大盤偏熱：漲得比大盤多、但成交量跟不上的股票，排名往後放","週期偏熱：縮量上漲降權":"大盤偏熱：上漲但成交量變少的股票，排名往後放","週期偏積極：早段放量相對強度加權":"大盤偏積極：剛開始放量、又比大盤強的股票，排名往前放","週期偏積極：放寬進場節奏":"大盤偏積極，今天進場條件稍微放寬","週期偏積極：價弱量增（firm-hands）加權":"大盤偏積極：價格雖弱、但成交量變大（有人在承接）的股票，排名往前放"},Ei=[[new RegExp(`^日漲跌 ${ce}%（相對 S&P 約 ${ce}pp）$`),e=>`今天${Ze(e[1])}，比 S&P 500 ${an(e[2])}`],[new RegExp(`^日漲跌 ${ce}%，相對加權約 ${ce}pp$`),e=>`今天${Ze(e[1])}，比加權指數${an(e[2])}`],[new RegExp(`^五日約 ${ce}%$`),e=>`近 5 個交易日${Ze(e[1])}`],[new RegExp(`^一個月約 ${ce}%$`),e=>`近一個月${Ze(e[1])}`],[new RegExp(`^量比約 ${ce}×$`),e=>`成交量約是近 20 日平均的 ${Wt(e[1])} 倍`],[/^站上雙均線$/,()=>"股價在近 20 日、近 50 日的平均價之上"],[/^站上 SMA(\d+)$/,e=>e[1]==="200"?"在近 200 日的長期平均價之上":`股價在近 ${e[1]} 日的平均價之上`],[/^週期偏積極：允許站上 SMA(\d+) 但低於 SMA(\d+)$/,e=>`大盤偏積極：股價只要回到近 ${e[1]} 日平均價之上就可以，還沒回到近 ${e[2]} 日平均價也收`],[/^市場週期姿態 ([a-z_]+)(?:（相位 ([a-z_]+)）)?$/,e=>e[2]?`市場心情「${J(e[2])}」，今天用「${J(e[1])}」的標準挑股`:`今天用「${J(e[1])}」的標準挑股`]];function Mi(e){const t=e.trim();if(!t)return"";if(nn[t])return nn[t];for(const[a,i]of Ei){const r=t.match(a);if(r)return i(r)}return t.replace(/SMA(\d+)/g,"近 $1 日平均價").replace(/(\d)pp/g,"$1 個百分點")}function ma(e){return e?String(e).replace(/[。.]\s*$/,"").split("；").map(Mi).filter(Boolean):[]}function ya(e,t){const a=ma(e);return a.length?`<ul class="why-list">${a.map(i=>`<li>${t(i)}</li>`).join("")}</ul>`:""}const Ni=[[/^接近漲停，追價風險高$/,e=>e?"今天大漲近 10%（美股沒有漲跌停），追高風險高":"今天漲到接近漲停（10% 上限），追高風險高"],[/^接近跌停$/,e=>e?"今天大跌近 10%（美股沒有漲跌停）":"今天跌到接近跌停（10% 下限）"],[/^異常放量，波動風險高$/,()=>"成交量是近 20 日平均的 5 倍以上，接下來可能大起大落"],[/^低於 SMA50 或近月偏弱$/,()=>"股價在近 50 日平均價之下，近一個月也在跌"],[/^短線已大漲後追價風險$/,()=>"近 5 個交易日已漲 12% 以上，現在追進風險較高"]];function Ri(e,t){if(e==null)return[];const a=String(e).trim();if(!a||a==="—")return[];const i=String(t||"").toUpperCase()==="US";return a.replace(/[。.]\s*$/,"").split("；").map(r=>{const o=r.trim();if(!o)return"";for(const[c,u]of Ni)if(c.test(o))return u(i);const l=o.replace(/SMA(\d+)/g,"近 $1 日平均價");return i?l.replace(/漲停/g,"大漲近 10%").replace(/跌停/g,"大跌近 10%"):l}).filter(Boolean)}const Oi={euphoric:"defensive",late_optimism:"selective",mid_cycle:"balanced",cautious_recovery:"constructive",despondent:"aggressive",panic:"stabilize_first"};function va(e){if(!e)return`<span class="stance-badge stance-neutral">${s(n("dataInsufficient"))}</span>`;const t=_s(e),a=J(e);return`<span class="stance-badge stance-${t}">${s(a)}</span>`}function sn(e,t){return`<div class="logic-metric" role="listitem">
    <span class="k">${s(e)}</span>
    <span class="v">${t}</span>
  </div>`}function Tt(e,t,{detailed:a=!1}={}){if(!t)return"";const i=t.incomplete?" incomplete":"",r=t.psychologyPhase,o=t.cycleStance,l=t.liquidityBias,c=r?J(r):n("dataInsufficient"),u=l?J(l):n("dataInsufficient"),d=Array.isArray(t.dataGaps)&&t.dataGaps.length?`<div class="regime-gaps">${s(n("dataGaps"))}: ${s(t.dataGaps.slice(0,5).join(", "))}${t.dataGaps.length>5?"…":""}</div>`:"",p="",h=a?`<div class="logic-metrics" role="list">
        ${sn(n("psychologyPhase"),s(c))}
        ${sn(n("liquidityBias"),s(u))}
      </div>
      <p class="logic-caption">${s(n("logicRegimePlain"))}</p>`:`<div class="regime-meta">
        <span>${s(n("psychologyPhase"))} <strong>${s(c)}</strong></span>
        <span>${s(n("liquidityBias"))} <strong>${s(u)}</strong></span>
      </div>`;return`<div class="regime-chip${a?" logic-regime-chip":""}${i}">
    <div class="regime-chip-top">
      <div class="label">${s(e)} · ${s(n("marketRegime"))}</div>
      ${va(o)}
    </div>
    ${h}
    ${p}
    ${d}
  </div>`}function Bi(e){return!e||!e.us&&!e.tw?`<p class="logic-muted">${s(n("logicNoRegime"))}</p>`:`<div class="regime-strip logic-regime-live" aria-label="${s(n("regimeToday"))}">
    ${Tt("US",e.us,{detailed:!0})}
    ${Tt("TW",e.tw,{detailed:!0})}
  </div>`}function Hi(e){return!e||!e.us&&!e.tw?"":`<div class="regime-strip" aria-label="${s(n("marketRegime"))}">
    ${Tt("US",e.us,{detailed:!1})}
    ${Tt("TW",e.tw,{detailed:!1})}
  </div>`}function ve(e,t,a){return`<section class="logic-step" id="logic-step-${e}">
    <header class="logic-step-head">
      <span class="logic-step-num" aria-hidden="true">${e}</span>
      <h3 class="logic-step-title">${s(t)}</h3>
    </header>
    <div class="logic-step-body">${a}</div>
  </section>`}function Ui(e){return`<div class="logic-table-wrap"><table class="logic-table">
    <tbody>
      ${e.map(([t,a])=>`<tr><th scope="row">${s(t)}</th><td>${a}</td></tr>`).join("")}
    </tbody>
  </table></div>`}function D(e){const t=(a,i)=>`<div><dt>${s(n(a))}</dt><dd>${s(n(i))}</dd></div>`;return`<article class="logic-rule">
    <h4 class="logic-rule-title">${s(n(`logic${e}Title`))}</h4>
    <dl class="logic-rule-dl">
      ${t("logicLblDoes",`logic${e}Does`)}
      ${t("logicLblWhen",`logic${e}When`)}
      ${t("logicLblRefuse",`logic${e}Refuse`)}
      ${t("logicLblExample",`logic${e}Example`)}
    </dl>
  </article>`}function _i(e){const t=e==null?void 0:e.marketRegime,a={defensive:"logicPhaseDefensive",selective:"logicPhaseSelective",balanced:"logicPhaseBalanced",constructive:"logicPhaseConstructive",aggressive:"logicPhaseAggressive",stabilize_first:"logicPhaseStabilize"},i=Object.entries(Oi).map(([r,o])=>[J(r),`${va(o)} <span class="logic-phase-note">${s(n(a[o]))}</span>`]);return`
    <header class="view-header">
      <h2 class="view-title">${s(n("logicTitle"))}</h2>
      <p class="logic-subtitle">${s(n("logicSubtitle"))}</p>
      <p class="logic-intro">${s(n("logicLead"))}</p>
    </header>

    <section class="logic-live section" aria-labelledby="logic-live-h">
      <h3 id="logic-live-h" class="section-title">${s(n("regimeToday"))}</h3>
      ${Bi(t)}
    </section>

    <div class="logic-pipeline">
      ${ve(1,n("logicStep1"),`
        <p class="logic-lead">${s(n("logicStep1Lead"))}</p>
        ${Ui(i)}
        <p class="logic-caption">${s(n("logicStep1Caption"))}</p>
        ${D("Sep")}
        ${D("Mood")}
        ${D("Rates")}
      `)}

      ${ve(2,n("logicStep2"),`
        <p class="logic-lead">${s(n("logicStep2Lead"))}</p>
        ${D("Bal")}
        ${D("Sel")}
        ${D("Def")}
        ${D("Agg")}
        ${D("Con")}
        ${D("Stab")}
        ${D("Vol")}
        ${D("Back")}
      `)}

      ${ve(3,n("logicStep3"),`
        <p class="logic-lead">${s(n("logicStep3Lead"))}</p>
        ${D("Xq")}
        <p class="logic-jump"><button type="button" class="logic-link-btn" data-jump="strategies">${s(n("logicOpenStrategies"))}</button></p>
      `)}

      ${ve(4,n("logicStep4"),`
        <p class="logic-lead">${s(n("logicStep4Lead"))}</p>
        ${D("Rank")}
        ${D("Hot")}
        ${D("Firm")}
        ${D("Panic")}
        ${D("Count")}
      `)}

      ${ve(5,n("logicStep5"),`
        <p class="logic-lead">${s(n("logicStep5Lead"))}</p>
        ${D("Why")}
      `)}

      ${ve(6,n("logicStep6"),`
        <p class="logic-lead">${s(n("logicStep6Lead"))}</p>
        ${D("Buy")}
        ${D("Sell")}
        <p class="logic-jump"><button type="button" class="logic-link-btn" data-jump="paper">${s(n("logicOpenPaper"))}</button></p>
      `)}
    </div>

    <p class="logic-footnote" role="note">${s(n("logicFootnote"))}</p>
  `}const Qn="./data/strategy-screener.json",rn="jml-watchlist",ia=new Set(["inst-sync","margin-up","earnings-steady","low-pe-small","peter-lynch","warren-buffett","michael-murphy","kenneth-fisher","mark-minervini","michael-price","benjamin-graham","james-oshaughnessy","ultra-short","ma-tangle-break","new-high-momentum","short-roc","day-up-5","pct5d-10","near-high","chip-main-force","chip-branch","chip-large-holders","gooaye-tw-semicon-chain","gooaye-tw-vol-breakout"]),ln=["大師","基本","籌碼","技術","綜合","週期"],$a={精選:"綜合",價量:"技術",財務:"基本",技術:"技術",基本:"基本",籌碼:"籌碼",大師:"大師",週期:"週期",綜合:"綜合"};function Ii(e){const t=$a[e]||e;return n(`cat${t}`,t)}function Wi(e){try{return new Date(e).toLocaleString(A(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+n("taipei")}catch{return e||"—"}}function m(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(A(),{minimumFractionDigits:t,maximumFractionDigits:t})}function R(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function B(e){return e==null||Number.isNaN(e)?"—":`${e>0?"+":""}${e.toFixed(2)}%`}function on(e){const t=e.categoryGroup||e.category||"綜合";return $a[t]||t}function Fi(e){let t=s(e);return t=t.replace(/本益比/g,()=>T("pe",n("pe"))),t=t.replace(/營益率/g,()=>T("opMargin",n("opMargin"))),t=t.replace(/毛利率/g,()=>T("grossMargin",n("grossMargin"))),t=t.replace(/外資/g,()=>T("foreignInv",n("foreignInv"))),t=t.replace(/投信/g,()=>T("trustInv",n("trustInv"))),t=t.replace(/自營商/g,()=>T("dealerInv",n("dealerInv"))),t=t.replace(/均線多頭/g,()=>T("maBull",n("maBull"))),t=t.replace(/RSI/g,()=>T("rsi",n("rsi"))),t=t.replace(/振幅/g,()=>T("amplitude",n("amplitude"))),t=t.replace(/(\d+)\s*張/g,(a,i)=>`${i}${T("zhang",n("zhang"))}`),t=t.replace(/＞\s*(\d+)\s*張/g,(a,i)=>`＞ ${i}${T("zhang",n("zhang"))}`),t}function Vi(e){return e==="skip"?`<span class="xq-cond-st skip">${s(n("condSkip"))}</span>`:e==="fail"?`<span class="xq-cond-st fail">${s(n("condFail"))}</span>`:`<span class="xq-cond-st pass">${s(n("condPass"))}</span>`}function Gi(e){switch(e){case"ma-bull":return[{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)},{key:"sma5",label:"SMA5",fmt:t=>m(t.sma5)},{key:"sma10",label:"SMA10",fmt:t=>m(t.sma10)},{key:"sma20",label:"SMA20",fmt:t=>m(t.sma20)},{key:"sma60",label:"SMA60",fmt:t=>m(t.sma60)},{key:"volRatioYday",label:n("metricVolRatioYday"),fmt:t=>t.volRatioYday!=null?m(t.volRatioYday)+"×":"—"},{key:"volTodayZhang",label:n("metricVolToday"),fmt:t=>t.volTodayZhang!=null?m(t.volTodayZhang,1):t.volToday!=null?m(t.volToday,0):"—"}];case"peter-lynch":return[{key:"pe",label:T("pe",n("pe")),fmt:t=>m(t.pe,2),rawLabel:!0},{key:"revGrowth2yAvgPct",label:"2年營收成長均%",fmt:t=>t.revGrowth2yAvgPct!=null?m(t.revGrowth2yAvgPct,1)+"%":"—"},{key:"pretaxGrowth5yAvgPct",label:"5年稅前成長均%",fmt:t=>t.pretaxGrowth5yAvgPct!=null?m(t.pretaxGrowth5yAvgPct,1)+"%":"—"},{key:"debtRatioPct",label:n("metricDebt"),fmt:t=>t.debtRatioPct!=null?m(t.debtRatioPct,1)+"%":"—"},{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?m(t.avgVol5Zhang,1):"—"},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)}];case"chip-main-force":return[{key:"instNet1dZhang",label:"法人1日(張)",fmt:t=>m(t.instNet1dZhang,1)},{key:"instNet5dZhang",label:"法人5日(張)",fmt:t=>m(t.instNet5dZhang,1)},{key:"foreignNet5dZhang",label:n("foreign5d"),fmt:t=>m(t.foreignNet5dZhang,1)},{key:"trustNet5dZhang",label:n("trust5d"),fmt:t=>m(t.trustNet5dZhang,1)},{key:"dealerNet5dZhang",label:n("dealer5d"),fmt:t=>m(t.dealerNet5dZhang,1)}];case"chip-branch":return[{key:"foreignBuyStreakDays",label:"外資連買日",fmt:t=>t.foreignBuyStreakDays!=null?String(t.foreignBuyStreakDays):"—"},{key:"foreignNet1dZhang",label:n("foreign1d"),fmt:t=>m(t.foreignNet1dZhang,1),rawLabel:!0},{key:"foreignNet5dZhang",label:n("foreign5d"),fmt:t=>m(t.foreignNet5dZhang,1)},{key:"instNet5dZhang",label:"法人5日(張)",fmt:t=>m(t.instNet5dZhang,1)}];case"chip-large-holders":return[{key:"megaHolderPct",label:"大戶>100萬股%",fmt:t=>t.megaHolderPct!=null?m(t.megaHolderPct,1)+"%":"—"},{key:"largeHolderPct",label:"分級12–15%",fmt:t=>t.largeHolderPct!=null?m(t.largeHolderPct,1)+"%":"—"},{key:"megaHolderCount",label:">100萬股人數",fmt:t=>t.megaHolderCount!=null?m(t.megaHolderCount,0):"—"},{key:"major10pctCount",label:"逾10%大股東家數",fmt:t=>t.major10pctCount!=null?m(t.major10pctCount,0):"—"},{key:"tdccAsOf",label:"集保日",fmt:t=>t.tdccAsOf||"—"}];case"inst-sync":return[{key:"foreignNet1dZhang",label:n("foreign1d"),fmt:t=>m(t.foreignNet1dZhang,1),rawLabel:!0},{key:"trustNet1dZhang",label:n("trust1d"),fmt:t=>m(t.trustNet1dZhang,1),rawLabel:!0},{key:"dealerNet1dZhang",label:n("dealer1d"),fmt:t=>m(t.dealerNet1dZhang,1),rawLabel:!0},{key:"foreignNet5dZhang",label:n("foreign5d"),fmt:t=>m(t.foreignNet5dZhang,1)},{key:"trustNet5dZhang",label:n("trust5d"),fmt:t=>m(t.trustNet5dZhang,1)},{key:"dealerNet5dZhang",label:n("dealer5d"),fmt:t=>m(t.dealerNet5dZhang,1)}];case"ultra-short":return[{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)},{key:"rsi",label:T("rsi",n("rsi")),fmt:t=>m(t.rsi,2),rawLabel:!0},{key:"rsiPrev",label:"RSI昨",fmt:t=>m(t.rsiPrev,2)},{key:"ampPct",label:T("amplitude",n("amplitude")),fmt:t=>t.ampPct!=null?m(t.ampPct,2)+"%":"—",rawLabel:!0},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?m(t.avgVol5Zhang,1):"—"}];case"michael-price":return[{key:"pb",label:"P/B",fmt:t=>m(t.pb,2)},{key:"directorHoldPct",label:n("metricDirector"),fmt:t=>t.directorHoldPct!=null?m(t.directorHoldPct,1)+"%":"—"},{key:"debtRatioPct",label:n("metricDebt"),fmt:t=>t.debtRatioPct!=null?m(t.debtRatioPct,1)+"%":"—"},{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>m(t.avgVol5Zhang,1)}];case"michael-sivy":case"mark-minervini":return[{key:"pe",label:T("pe",n("pe")),fmt:t=>m(t.pe,2),rawLabel:!0},{key:"roe4qPct",label:"4季ROE合計%",fmt:t=>t.roe4qPct!=null?m(t.roe4qPct,1)+"%":"—"},{key:"debtRatioPct",label:n("metricDebt"),fmt:t=>t.debtRatioPct!=null?m(t.debtRatioPct,1)+"%":"—"},{key:"revGrowth3y",label:"3年營收成長%",fmt:t=>Array.isArray(t.revGrowth3y)?t.revGrowth3y.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>m(t.avgVol5Zhang,1)}];case"kenneth-fisher":return[{key:"revGrowth5yAvgPct",label:"5年營收成長均%",fmt:t=>t.revGrowth5yAvgPct!=null?m(t.revGrowth5yAvgPct,1)+"%":"—"},{key:"pretaxGrowth5yAvgPct",label:"5年稅前成長均%",fmt:t=>t.pretaxGrowth5yAvgPct!=null?m(t.pretaxGrowth5yAvgPct,1)+"%":"—"},{key:"debtRatioPct",label:n("metricDebt"),fmt:t=>t.debtRatioPct!=null?m(t.debtRatioPct,1)+"%":"—"},{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>m(t.avgVol5Zhang,1)}];case"michael-murphy":return[{key:"roe4qPct",label:"4季ROE合計%",fmt:t=>t.roe4qPct!=null?m(t.roe4qPct,1)+"%":"—"},{key:"opMargin1qPct",label:n("metricOpQ"),fmt:t=>t.opMargin1qPct!=null?m(t.opMargin1qPct,1)+"%":"—"},{key:"opMargin3y",label:"3年營益率%",fmt:t=>Array.isArray(t.opMargin3y)?t.opMargin3y.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"revGrowth3yAvgPct",label:"3年營收成長均%",fmt:t=>t.revGrowth3yAvgPct!=null?m(t.revGrowth3yAvgPct,1)+"%":"—"},{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)}];case"benjamin-graham":return[{key:"pe",label:T("pe",n("pe")),fmt:t=>m(t.pe,2),rawLabel:!0},{key:"pb",label:"P/B",fmt:t=>m(t.pb,2)},{key:"debtRatioPct",label:n("metricDebt"),fmt:t=>t.debtRatioPct!=null?m(t.debtRatioPct,1)+"%":"—"},{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>m(t.avgVol5Zhang,1)}];case"warren-buffett":return[{key:"roe4qPct",label:"4季ROE合計%",fmt:t=>t.roe4qPct!=null?m(t.roe4qPct,1)+"%":"—"},{key:"opMargin1qPct",label:n("metricOpQ"),fmt:t=>t.opMargin1qPct!=null?m(t.opMargin1qPct,1)+"%":"—"},{key:"debtRatioPct",label:n("metricDebt"),fmt:t=>t.debtRatioPct!=null?m(t.debtRatioPct,1)+"%":"—"},{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>m(t.avgVol5Zhang,1)}];case"james-oshaughnessy":return[{key:"pe",label:T("pe",n("pe")),fmt:t=>m(t.pe,2),rawLabel:!0},{key:"roe4qPct",label:"4季ROE合計%",fmt:t=>t.roe4qPct!=null?m(t.roe4qPct,1)+"%":"—"},{key:"roeGrowthPct",label:"ROE成長%",fmt:t=>t.roeGrowthPct!=null?m(t.roeGrowthPct,1)+"%":"—"},{key:"epsGrowthStreak",label:"EPS連季>10%",fmt:t=>t.epsGrowthStreak!=null?String(t.epsGrowthStreak):"—"},{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>m(t.avgVol5Zhang,1)}];case"margin-up":return[{key:"yoyPairs",label:"YoY配對",fmt:t=>Array.isArray(t.yoyPairs)?t.yoyPairs.join("；"):"—"},{key:"yoyOmPct",label:"YoY營益成長%",fmt:t=>Array.isArray(t.yoyOmPct)?t.yoyOmPct.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"yoyGmPct",label:"YoY毛利成長%",fmt:t=>Array.isArray(t.yoyGmPct)?t.yoyGmPct.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"opMargins",label:T("opMargin",n("opMargin")),fmt:t=>Array.isArray(t.opMargins)?t.opMargins.slice(-4).map(a=>a!=null?a+"%":"—").join(" → "):"—",rawLabel:!0},{key:"source",label:n("metricSource"),fmt:t=>t.source||"—"}];case"kostolany-cycle":return[{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)},{key:"pct5d",label:"5日%",fmt:t=>B(t.pct5d),cls:t=>R(t.pct5d)},{key:"pct1m",label:"1月%",fmt:t=>B(t.pct1m),cls:t=>R(t.pct1m)},{key:"volRatio",label:n("volRatio"),fmt:t=>t.volRatio!=null?m(t.volRatio)+"×":"—"},{key:"psychologyPhase",label:n("psychologyPhase"),fmt:t=>t.psychologyPhase?J(t.psychologyPhase):"—"},{key:"cycleStance",label:n("cycleStance"),fmt:t=>t.cycleStance?J(t.cycleStance):"—"},{key:"liquidityBias",label:n("liquidityBias"),fmt:t=>t.liquidityBias?J(t.liquidityBias):"—"},{key:"tags",label:n("regimeTags"),fmt:t=>t.tags||"—"},{key:"sizeMult",label:n("sizeMult"),fmt:t=>t.sizeMult!=null?m(t.sizeMult,2)+"×":"—"}];case"ma-tangle-break":return[{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)},{key:"smaSpreadPct",label:"均線糾結%",fmt:t=>t.smaSpreadPct!=null?m(t.smaSpreadPct,2)+"%":"—"},{key:"volRatioYday",label:n("metricVolRatioYday"),fmt:t=>t.volRatioYday!=null?m(t.volRatioYday)+"×":"—"},{key:"sma5",label:"SMA5",fmt:t=>m(t.sma5)},{key:"sma20",label:"SMA20",fmt:t=>m(t.sma20)}];case"new-high-momentum":case"near-high":return[{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)},{key:"pct5d",label:"5日%",fmt:t=>B(t.pct5d),cls:t=>R(t.pct5d)},{key:"high20",label:"20日高",fmt:t=>m(t.high20)},{key:"distHigh20Pct",label:"距高%",fmt:t=>t.distHigh20Pct!=null?m(t.distHigh20Pct,2)+"%":"—"},{key:"volRatioYday",label:n("metricVolRatioYday"),fmt:t=>t.volRatioYday!=null?m(t.volRatioYday)+"×":"—"}];case"short-roc":return[{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)},{key:"roc10",label:"ROC10%",fmt:t=>t.roc10!=null?m(t.roc10,2)+"%":"—",cls:t=>R(t.roc10)},{key:"pct5d",label:"5日%",fmt:t=>B(t.pct5d),cls:t=>R(t.pct5d)},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?m(t.avgVol5Zhang,1):"—"}];case"day-up-5":case"pct5d-10":return[{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)},{key:"pct5d",label:"5日%",fmt:t=>B(t.pct5d),cls:t=>R(t.pct5d)},{key:"volRatioYday",label:n("metricVolRatioYday"),fmt:t=>t.volRatioYday!=null?m(t.volRatioYday)+"×":"—"},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?m(t.avgVol5Zhang,1):"—"}];case"earnings-steady":return[{key:"yoyOmPct",label:"YoY營益成長%",fmt:t=>Array.isArray(t.yoyOmPct)?t.yoyOmPct.map(a=>a!=null?a+"%":"—").join(" → "):"—"},{key:"opMargins",label:T("opMargin",n("opMargin")),fmt:t=>Array.isArray(t.opMargins)?t.opMargins.slice(-4).map(a=>a!=null?a+"%":"—").join(" → "):"—",rawLabel:!0},{key:"source",label:n("metricSource"),fmt:t=>t.source||"—"}];case"low-pe-small":return[{key:"pe",label:T("pe",n("pe")),fmt:t=>m(t.pe,2),rawLabel:!0},{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"marketCapHint",label:"市值代理",fmt:t=>t.marketCapHint||"—"},{key:"avgVol5Zhang",label:"5日均量(張)",fmt:t=>t.avgVol5Zhang!=null?m(t.avgVol5Zhang,1):"—"}];case"gooaye-tw-semicon-chain":case"gooaye-tw-vol-breakout":case"gooaye-us-risk-on":case"gooaye-us-fomo-filter":return[{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)},{key:"pct5d",label:"5日%",fmt:t=>B(t.pct5d),cls:t=>R(t.pct5d)},{key:"pct1m",label:"1月%",fmt:t=>B(t.pct1m),cls:t=>R(t.pct1m)},{key:"volRatio",label:n("metricVolRatioYday"),fmt:t=>t.volRatio!=null?m(t.volRatio)+"×":"—"},{key:"aboveSma50",label:"＞SMA50",fmt:t=>t.aboveSma50?"Y":"N"}];default:return[{key:"price",label:n("metricPrice"),fmt:t=>m(t.price)},{key:"dayPct",label:n("metricDayPct"),fmt:t=>B(t.dayPct),cls:t=>R(t.dayPct)}]}}function Yi(e){const t=e.calibrationNotes;if(!t||typeof t!="object")return"";const a=Array.isArray(t.matchedXq)?t.matchedXq.map(l=>s(l)).join(" · "):"",i=Array.isArray(t.stillDiffers)?t.stillDiffers.map(l=>s(l)).join(" · "):"",r=t.unitsNote||t.units||"",o=[];return a&&o.push(`<span class="xq-cal-m">對齊 XQ：${a}</span>`),i&&o.push(`<span class="xq-cal-d">仍差異：${i}</span>`),r&&o.push(`<span class="xq-cal-u">${s(String(r))}</span>`),o.length?`<p class="xq-calibration" title="${n("calibTitle")}">${o.join("<br/>")}</p>`:""}function Ji(e){return`<ol class="xq-cond-list">${(e.conditions||[]).map((a,i)=>{const r=a.status||"pass";return`<li class="xq-cond ${r}">
        <span class="xq-cond-num">${i+1}</span>
        <span class="xq-cond-text">${Fi(a.text)}</span>
        ${Vi(r)}
      </li>`}).join("")}</ol>`}function ba(e,t){return!t||t==="ALL"?e||[]:(e||[]).filter(a=>{const i=String(a.market||"").toUpperCase();if(i===t)return!0;const r=String(a.ticker||"").toUpperCase().endsWith(".TW");return i?!1:t==="TW"?r:!r})}function Zi(e,t="TW"){const a=e.hits||[],i=ba(a,t),r=n(t==="US"?"usStock":"twStock");if(e.incomplete&&!a.length){const d=s(e.incompleteLabel||n("dataInsufficient")),p=(e.blockers||[]).map(h=>`<li>${s(h)}</li>`).join("");return`<div class="xq-incomplete" role="status">
      <div class="xq-incomplete-badge">${d}</div>
      <ul>${p}</ul>
    </div>`}if(!i.length)return`<div class="xq-empty"><p>${s(r)} · ${s(n("noHits"))}</p></div>`;const o=Gi(e.id),l=o.map(d=>`<th>${d.rawLabel?d.label:s(d.label)}</th>`).join(""),c=i.map(d=>{const p=d.metrics||{},h=o.map(g=>`<td class="num ${g.cls?g.cls(p):""}">${g.fmt(p)}</td>`).join("");return`<tr>
        <td><span class="ticker">${s(d.ticker)}</span></td>
        <td class="name-cell">${s(d.name||"")}${d.ohlcvBarDate?`<div class="xq-bar-date">K ${s(d.ohlcvBarDate)}</div>`:""}
          <button type="button" class="xq-btn xq-btn-sm xq-watch-inline" data-xq-watch="${s(d.ticker)}" data-xq-watch-name="${s(d.name||"")}">${s(n("addWatchlist"))}</button>
        </td>
        ${h}
      </tr>`}).join(""),u=i.map(d=>{const p=d.metrics||{},h=o.map(g=>{const f=g.cls?g.cls(p):"";return`<div class="xq-m"><span class="xq-ml">${g.rawLabel?g.label:s(g.label)}</span><span class="xq-mv ${f}">${g.fmt(p)}</span></div>`}).join("");return`<article class="xq-hit-card">
        <div class="xq-hit-head">
          <div>
            <div class="ticker">${s(d.ticker)}</div>
            <div class="name">${s(d.name||"")}</div>
            ${d.ohlcvBarDate?`<div class="xq-bar-date">K棒 ${s(d.ohlcvBarDate)}</div>`:""}
          </div>
          <div class="xq-hit-actions">
            <span class="badge market">${s(d.market||t)}</span>
            <button type="button" class="xq-btn xq-btn-sm" data-xq-watch="${s(d.ticker)}" data-xq-watch-name="${s(d.name||"")}">${s(n("addWatchlist"))}</button>
          </div>
        </div>
        <div class="xq-hit-metrics">${h}</div>
      </article>`}).join("");return`
    <div class="xq-market-block" data-market="${s(t)}">
      <h5 class="xq-market-title">${r}（${i.length}）</h5>
      <div class="table-wrap xq-table-wrap">
        <table class="stock-table xq-table">
          <thead><tr><th>代碼</th><th>名稱</th>${l}</tr></thead>
          <tbody>${c}</tbody>
        </table>
      </div>
      <div class="xq-mobile-cards">${u}</div>
    </div>`}function Ki(e,t,a="TW"){var d,p,h,g;const i=e.hits||[],o=ba(i,a).length,l=(e.unchecked||[]).map(f=>`<li class="xq-unchecked">${s(f)}</li>`).join(""),c=(e.notes||[]).map(f=>`<li>${s(f)}</li>`).join(""),u=!e.incomplete&&(e.blockers||[]).length?`<ul class="xq-blockers">${(e.blockers||[]).map(f=>`<li>${s(f)}</li>`).join("")}</ul>`:"";return`
    <div class="xq-panel" data-strategy-id="${s(e.id)}">
      <div class="xq-panel-head">
        <div>
          <h3 class="xq-strategy-name">${s(e.name)}</h3>
          <div class="xq-tags">
            ${(e.xqTags||[e.category]).map(f=>`<span class="xq-tag">${s(f)}</span>`).join("")}
          </div>
        </div>
        <div class="xq-hit-count" title="${n("hitTitle")}">
          <span class="xq-hit-num">${o}</span>
          <span class="xq-hit-label">${s(n("hitCount"))}</span>
        </div>
      </div>
      ${e.description?`<details class="fold-block"><summary>${s(n("strategyDetails"))}</summary><p class="xq-desc fold-p">${s(e.description)}</p></details>`:""}
      <div class="xq-meta-row">
        <span>${s(n("sessionTwse"))} ${s(t.sessionDate||"—")}</span>
        <span>${s(n("ohlcvBar"))} ${s(((d=e.ohlcvBarDates)==null?void 0:d[0])||t.ohlcvBarDate||"—")}</span>
        <span>${s(n("generated"))} ${Wi(t.asOf)}</span>
        <span>${s(n("universeTw"))} ${((p=t.universe)==null?void 0:p.tw)??"—"}</span>
        <span>${s(n("universeUs"))} ${((h=t.universe)==null?void 0:h.us)??"—"}</span>
      </div>
      <h4 class="xq-sub">${s(n("conditions"))}</h4>
      ${Ji(e)}
      ${Yi(e)}
      ${(g=e.incompleteFilters)!=null&&g.length?`<p class="xq-incomplete-filters">${s(n("incompleteFilters"))}${s(e.incompleteFilters.join("、"))}</p>`:""}
      ${l?`<ul class="xq-unchecked-list">${l}</ul>`:""}
      ${e.regimeSnapshot?`<div class="xq-regime-box" role="status">
        <div class="xq-regime-title">${s(n("regimeToday"))}</div>
        <div class="xq-regime-grid">
          ${["us","tw"].map(f=>{const v=e.regimeSnapshot[f];if(!v)return"";const y=v.psychologyPhase?J(v.psychologyPhase):n("dataInsufficient"),w=v.cycleStance,P=v.liquidityBias?J(v.liquidityBias):n("dataInsufficient"),L=Array.isArray(v.dataGaps)&&v.dataGaps.length?`<div class="xq-regime-gaps">${s(n("dataGaps"))}：${s(v.dataGaps.join(", "))}</div>`:"";return`<div class="xq-regime-card">
                <div class="xq-regime-mkt">${s(f.toUpperCase())}</div>
                <div class="xq-regime-stance">${va(w)}</div>
                <div class="xq-regime-metrics">
                  <div><span class="k">${s(n("psychologyPhase"))}</span><strong>${s(y)}</strong></div>
                  <div><span class="k">${s(n("liquidityBias"))}</span><strong>${s(P)}</strong></div>
                  <div><span class="k">${s(n("temperatureScore"))}</span><strong>${s(v.temperatureScore==null?n("dataInsufficient"):String(v.temperatureScore))}</strong></div>
                </div>
                ${L}
              </div>`}).join("")}
        </div>
      </div>`:""}
      ${c?`<ul class="xq-notes">${c}</ul>`:""}
      ${u}
      <div class="xq-toolbar">
        <h4 class="xq-sub">${s(n("results"))}</h4>
        <div class="xq-actions">
          <button type="button" class="xq-btn" data-xq-copy>${s(n("copyJson"))}</button>
          <button type="button" class="xq-btn" data-xq-csv>${s(n("exportCsv"))}</button>
          <a class="xq-btn xq-btn-link" href="${Qn}" download="strategy-screener.json">${s(n("exportJson"))}</a>
          <button type="button" class="xq-btn" disabled title="${s(n("backtestHint"))}">${s(n("backtestSoon"))}</button>
        </div>
      </div>
      ${e.twOnly||ia.has(e.id)?`<div class="xq-market-tabs"><span class="xq-mkt-hint">${s(n("twOnlyHint"))}</span></div>`:`<div class="xq-market-tabs" role="tablist" aria-label="${s(n("hitMarket"))}">
        <button type="button" class="xq-mkt-btn${a==="TW"?" active":""}" data-xq-market="TW" aria-pressed="${a==="TW"}">${s(n("twStock"))}</button>
        <button type="button" class="xq-mkt-btn${a==="US"?" active":""}" data-xq-market="US" aria-pressed="${a==="US"}">${s(n("usStock"))}</button>
      </div>`}
      ${Zi(e,e.twOnly||ia.has(e.id)?"TW":a)}
    </div>
  `}function Xi(e=!0){return`
    <section class="section xq-section" id="strategies">
      <h2 class="section-title">${T("strategyScreen",n("strategyScreen"))}</h2>
      <p class="view-lead-tight">${s(n("strategyLead"))}</p>
      <div id="xq-root" class="xq-root" aria-label="${s(n("strategyScreen"))}">
        ${e?`<p class="xq-loading">${s(n("strategyLoading"))}</p>`:""}
      </div>
    </section>
  `}async function Qi(e=Qn){const t=await fetch(e,{cache:"no-cache"});if(!t.ok)throw new Error(`strategy-screener ${t.status}`);return t.json()}function er(e,t){var C,x;const a=typeof e=="string"?document.querySelector(e):e;if(!a||!((C=t==null?void 0:t.strategies)!=null&&C.length)){a&&(a.innerHTML=`<div class="xq-empty"><p>${s(n("strategyEmpty"))}</p></div>`);return}const i=[...ln];for(const $ of t.categoryOrder||[]){const b=$a[$]||$;i.includes(b)||i.push(b)}const r=new Map(i.map($=>[$,[]]));for(const $ of t.strategies){const b=on($);r.has(b)||(r.set(b,[]),i.push(b)),r.get(b).push($)}for(const[$,b]of r)!b.length&&ln.includes($);let o=i.find($=>(r.get($)||[]).length)||i[0],l=((x=(r.get(o)||[])[0])==null?void 0:x.id)||t.strategies[0].id,c="TW";const u=($,b)=>$.map(S=>{const j=(S.hits||[]).length,N=S.incomplete?" incomplete":"";return`<button type="button" class="xq-chip${S.id===b?" active":""}${N}" data-xq-id="${s(S.id)}" aria-pressed="${S.id===b}">
          <span class="xq-chip-name">${s(S.name)}</span>
          <span class="xq-chip-n">${S.incomplete?s(n("incomplete")):s(n("hitsTotal",{n:j}))}</span>
        </button>`}).join(""),d=()=>i.map($=>{const b=r.get($)||[];return b.length?`<button type="button" class="xq-tab${$===o?" active":""}" data-xq-tab="${s($)}" role="tab" aria-selected="${$===o}">
          <span>${s(Ii($))}</span>
          <span class="xq-tab-n">${b.length}</span>
        </button>`:""}).join(""),p=()=>t.strategies.map($=>{const b=($.hits||[]).length,S=$.id===l?" active":"",j=$.incomplete?" incomplete":"";return`<button type="button" class="xq-side-item${S}${j}" data-xq-id="${s($.id)}">
          <span>${s($.name)}</span>
          <span class="xq-side-n">${$.incomplete?s(n("incomplete")):s(n("hitsTotal",{n:b}))}</span>
        </button>`}).join(""),h=()=>{const $=r.get(o)||[],b=t.strategies.find(S=>S.id===l)||$[0]||t.strategies[0];l=b.id,a.innerHTML=`
      <div class="xq-layout">
        <aside class="xq-sidebar" aria-label="${s(n("strategyList"))}">
          <div class="xq-side-title">${s(n("navStrategies"))}</div>
          ${p()}
        </aside>
        <div class="xq-main">
          <div class="xq-tabs" role="tablist" aria-label="${s(n("strategyCat"))}">${d()}</div>
          <div class="xq-chips" aria-label="${s(n("strategyList"))}">
            <div class="xq-chip-row">${u($,l)}</div>
          </div>
          <div class="xq-panel-host">${Ki(b,t,c)}</div>
        </div>
      </div>
      <p class="xq-foot">${s((t.disclaimer||"").split("。")[0]+(t.disclaimer?"。":""))}</p>
      <div class="xq-toast" id="xq-toast" hidden role="status"></div>
    `},g=$=>{const b=t.strategies.find(j=>j.id===$);if(!b)return;l=$;const S=on(b);S!==o&&(o=S),h()},f=$=>{const b=r.get($)||[];b.length&&(o=$,b.some(S=>S.id===l)||(l=b[0].id),h())},v=($,b=2200)=>{const S=a.querySelector("#xq-toast");S&&(S.hidden=!1,S.textContent=$,clearTimeout(v._t),v._t=setTimeout(()=>{S.hidden=!0},b))},y=async $=>{var b;try{if((b=navigator.clipboard)!=null&&b.writeText)return await navigator.clipboard.writeText($),!0}catch{}try{const S=document.createElement("textarea");S.value=$,S.setAttribute("readonly",""),S.style.position="fixed",S.style.left="-9999px",S.style.top="0",document.body.appendChild(S),S.select();const j=document.execCommand("copy");return document.body.removeChild(S),j}catch{return!1}},w=($,b,S)=>{const j=new Blob([b],{type:S});try{const N=document.createElement("a");return N.href=URL.createObjectURL(j),N.download=$,N.rel="noopener",document.body.appendChild(N),N.click(),N.remove(),setTimeout(()=>URL.revokeObjectURL(N.href),2e3),!0}catch{try{const N=`data:${S||"text/plain"};charset=utf-8,${encodeURIComponent(b)}`,I=document.createElement("a");return I.href=N,I.download=$,document.body.appendChild(I),I.click(),I.remove(),!0}catch{return!1}}},P=()=>{try{const $=localStorage.getItem(rn),b=$?JSON.parse($):[];return Array.isArray(b)?b:[]}catch{return[]}},L=$=>{try{localStorage.setItem(rn,JSON.stringify($.slice(0,200)))}catch{}},M=($,b)=>{if(!$)return;const S=P();if(S.some(j=>j.ticker===$)){v(n("watchlistExists",{ticker:$}));return}S.unshift({ticker:$,name:b||$,addedAt:new Date().toISOString()}),L(S),v(n("watchlistAdded",{ticker:$}))};a.onclick=async $=>{var Ha;const b=$.target,S=b&&typeof b.closest=="function"?b:b&&b.parentElement&&typeof b.parentElement.closest=="function"?b.parentElement:null;if(!S)return;const j=S.closest("[data-xq-tab]");if(j&&a.contains(j)){$.preventDefault(),f(j.getAttribute("data-xq-tab"));return}const N=S.closest("[data-xq-id]");if(N&&a.contains(N)){$.preventDefault(),g(N.getAttribute("data-xq-id"));return}const I=S.closest("[data-xq-market]");if(I&&a.contains(I)){$.preventDefault(),c=I.getAttribute("data-xq-market")||"TW",h();return}const Oa=S.closest("[data-xq-copy]");if(Oa&&a.contains(Oa)){$.preventDefault();const Gt=await y(JSON.stringify(t,null,2));v(n(Gt?"copied":"copyFailed"));return}const Ba=S.closest("[data-xq-csv]");if(Ba&&a.contains(Ba)){$.preventDefault();const Gt=((Ha=a.querySelector(".xq-panel"))==null?void 0:Ha.getAttribute("data-strategy-id"))||l,ye=t.strategies.find(Yt=>Yt.id===Gt);if(!ye)return;const Es=ba(ye.hits||[],ye.twOnly||ia.has(ye.id)?"TW":c),Ua=tr({...ye,hits:Es});if(!Ua){v(n("noHitsExport"));return}const _a="\uFEFF"+Ua;if(w(`${ye.id}-hits.csv`,_a,"text/csv;charset=utf-8"))v(n("csvDownloaded"));else{const Yt=`data:text/csv;charset=utf-8,${encodeURIComponent(_a)}`;v(n("csvBlocked"));try{window.open(Yt,"_blank")}catch{}}return}const Ge=S.closest("[data-xq-watch]");Ge&&a.contains(Ge)&&($.preventDefault(),M(Ge.getAttribute("data-xq-watch"),Ge.getAttribute("data-xq-watch-name")))},h()}function tr(e){const t=e.hits||[];if(!t.length)return"";const a=[...new Set(t.flatMap(l=>Object.keys(l.metrics||{})))],i=["ticker","name","market","ohlcvBarDate",...a],r=l=>{const c=l==null?"":String(l);return/[",\n]/.test(c)?`"${c.replace(/"/g,'""')}"`:c},o=t.map(l=>{const c=l.metrics||{};return[l.ticker,l.name,l.market,l.ohlcvBarDate||"",...a.map(u=>{const d=c[u];return Array.isArray(d)?d.join("|"):d})].map(r).join(",")});return[i.join(","),...o].join(`
`)}async function ar(e="#xq-root"){const t=()=>typeof e=="string"?document.querySelector(e):e;try{let a=t();if(a||(await new Promise(r=>requestAnimationFrame(r)),a=t()),!a)return console.warn("initStrategies: #xq-root missing"),{ok:!1,error:new Error("xq-root missing")};const i=await Qi();return a=t(),a?(er(a,i),{ok:!0,data:i}):{ok:!1,error:new Error("xq-root gone after fetch")}}catch(a){const i=t();return i&&(i.innerHTML=`<div class="xq-empty"><p>${s(n("strategyLoadError",{msg:a.message}))}</p></div>`),{ok:!1,error:a}}}function nr(){return`
    <section class="section lookup-section" aria-label="${s(n("lookupTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${s(n("lookupTitle"))}</h2>
        <p class="view-lead">${s(n("lookupLead"))}</p>
      </header>
      <p class="lk-disclaimer lk-disclaimer-top" role="note">${s(n("lookupDisclaimer"))}</p>
      <div class="lk-market-tabs" role="tablist" aria-label="${s(n("market"))}">
        <button type="button" class="lk-tab is-active" data-lk-market="US" role="tab" aria-selected="true">${s(n("usStock"))}</button>
        <button type="button" class="lk-tab" data-lk-market="TW" role="tab" aria-selected="false">${s(n("twStock"))}</button>
      </div>
      <form class="lk-form" data-lk-form>
        <label class="lk-label" for="lk-input">${s(n("lookupInputLabel"))}</label>
        <div class="lk-row">
          <input id="lk-input" class="lk-input" name="symbol" type="text" autocomplete="off" spellcheck="false"
            placeholder="${s(n("lookupPlaceholderUs"))}" data-lk-input />
          <button type="submit" class="lk-submit">${s(n("lookupSearch"))}</button>
        </div>
        <p class="lk-hint" data-lk-hint>${s(n("lookupHintUs"))}</p>
      </form>
      <div id="lk-root" class="lk-root" aria-live="polite">
        <p class="lk-muted">${s(n("lookupIdle"))}</p>
      </div>
    </section>`}function sr(){return`
    <section class="section options-section" aria-label="${s(n("optionsTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${s(n("optionsTitle"))}</h2>
        <p class="view-lead">${s(n("optionsLead"))}</p>
      </header>
      <p class="uo-disclaimer uo-disclaimer-top" role="note">${s(n("optionsDisclaimer"))}</p>
      <div id="uo-root" class="uo-root">
        <p class="uo-loading">${s(n("loading"))}</p>
      </div>
    </section>`}function ir(){return`
    <section class="section earnings-section" aria-label="${s(n("earningsTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${s(n("earningsTitle"))}</h2>
        <p class="view-lead">${s(n("earningsLead"))}</p>
      </header>
      <p class="er-disclaimer er-disclaimer-top" role="note">${s(n("earningsDisclaimer"))}</p>
      <div id="er-root" class="er-root">
        <p class="er-loading">${s(n("loading"))}</p>
      </div>
    </section>`}function rr(){return`
    <section class="section soxl-section" aria-label="${s(n("soxlTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${s(n("soxlTitle"))}</h2>
        <p class="view-lead">${s(n("soxlLead"))}</p>
      </header>
      <p class="sx-disclaimer sx-disclaimer-top" role="note">${s(n("soxlDisclaimer"))}</p>
      <div id="sx-root" class="sx-root">
        <p class="sx-loading">${s(n("loading"))}</p>
      </div>
    </section>`}function lr(){return`
    <section class="section txf-section" aria-label="${s(n("txfTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${s(n("txfTitle"))}</h2>
        <p class="view-lead">${s(n("txfLead"))}</p>
      </header>
      <p class="txf-disclaimer txf-disclaimer-top" role="note">${s(n("txfDisclaimer"))}</p>
      <div id="txf-root" class="txf-root">
        <p class="txf-loading">${s(n("loading"))}</p>
      </div>
    </section>`}const es="./data/research-library.json",ts="./covers/placeholder-book.svg",as="./covers/placeholder-paper.svg",ns="./covers/placeholder-podcast.svg",or={candidate:"rl-status-candidate",deferred:"rl-status-deferred",adopted:"rl-status-adopted",rejected:"rl-status-rejected"},cr={yes:"rl-cand-yes",no:"rl-cand-no",watch:"rl-cand-watch"};function dr(e){return{candidate:n("researchStatusCandidate"),deferred:n("researchStatusDeferred"),adopted:n("researchStatusAdopted"),rejected:n("researchStatusRejected")}[e]||e}function ur(e){return{yes:n("researchCandYes"),no:n("researchCandNo"),watch:n("researchCandWatch")}[e]||e}function pr(e){return e==="US"?n("usStock"):e==="TW"?n("twStock"):e==="BOTH"?n("researchMarketBoth"):e}function ss(e){return n(e==="paper"?"researchTypePaper":e==="podcast"?"researchTypePodcast":"researchTypeBook")}function ct(e,t={}){var r;if(!e)return n("researchShelfAdjacent");const a=(r=t==null?void 0:t.shelfLabels)==null?void 0:r[e];if(a&&typeof a=="object")return Ft(a,e);const i={core_investing:"researchShelfCoreInvesting",value_investing:"researchShelfValueInvesting",business_management:"researchShelfBusiness",life_partner_wisdom:"researchShelfLifePartner",options:"researchShelfOptions",recent_reads:"researchShelfRecentReads",fi_concepts:"researchShelfFiConcepts",money_values:"researchShelfMoneyValues",investing_basics:"researchShelfInvestingBasics",asset_allocation:"researchShelfAssetAllocation",financials:"researchShelfFinancials",market_analysis:"researchShelfMarketAnalysis",econ_analysis:"researchShelfEconAnalysis",psych_randomness:"researchShelfPsych",biographies:"researchShelfBiographies",adjacent:"researchShelfAdjacent"}[e];return i?n(i):e}function hr(e={}){return(Array.isArray(e.shelves)?e.shelves:null)||["core_investing","value_investing","business_management","life_partner_wisdom","options","recent_reads","fi_concepts","money_values","investing_basics","asset_allocation","financials","market_analysis","econ_analysis","psych_randomness","biographies","adjacent"]}function Ft(e,t){if(!e||typeof e!="object")return t;const a=Ot();return e[a]||e.en||e["zh-Hant"]||t}function is(e){return Ft(e.titleLocalized,e.title)||""}function gr(e){return Ft(e.summaryLocalized,e.summary)||""}function fr(e,t){return e.coverUrl?e.coverUrl:e.cover?e.cover:e.type==="paper"?(t==null?void 0:t.defaultCoverPaper)||as:e.type==="podcast"?(t==null?void 0:t.defaultCoverPodcast)||ns:(t==null?void 0:t.defaultCoverBook)||ts}function mr(e,t){return e.coverFallback?e.coverFallback:e.type==="paper"?(t==null?void 0:t.defaultCoverPaper)||as:e.type==="podcast"?(t==null?void 0:t.defaultCoverPodcast)||ns:(t==null?void 0:t.defaultCoverBook)||ts}function yr(e){const t=e==null?void 0:e.plainTakeawaysLocalized;if(t&&typeof t=="object"){const a=Ot(),i=t[a]||t["zh-Hant"]||t.en;if(Array.isArray(i)&&i.length)return i}return Array.isArray(e==null?void 0:e.plainTakeaways)&&e.plainTakeaways.length?e.plainTakeaways:[]}function vr(e){const t=yr(e);return t.length?`<div class="rl-block">
    <h4 class="rl-h">${s(n("researchTakeaways"))}</h4>
    <ul class="rl-takeaways">${t.map(a=>`<li>${s(a)}</li>`).join("")}</ul>
  </div>`:""}function $r(e){if(!Array.isArray(e)||!e.length)return"";const t=e.filter(i=>/^https?:\/\//i.test(String(i)));if(!t.length)return"";const a=t.map(i=>`<a href="${s(i)}" target="_blank" rel="noopener noreferrer">${s(i)}</a>`).join(" · ");return`<div class="rl-sources"><span class="rl-k">${s(n("researchSources"))}</span> ${a}</div>`}function br(e,t){const a=fr(e,t),i=mr(e,t),r=is(e)||ss(e.type);return`
    <div class="rl-cover-wrap">
      <img
        class="rl-cover"
        src="${s(a)}"
        alt="${s(r)}"
        loading="lazy"
        decoding="async"
        data-rl-fallback="${s(i)}"
      />
    </div>`}function rs(e){e.querySelectorAll("img.rl-cover[data-rl-fallback]").forEach(t=>{t.addEventListener("error",()=>{const a=t.dataset.rlFallback;a&&t.getAttribute("src")!==a?t.setAttribute("src",a):t.classList.add("is-broken")})})}function ls(e,t={}){const a=e.status||"candidate",i=e.strategyCandidate||"watch",r=e.year!=null?String(e.year):"—",o=(e.authors||[]).join(", ")||"—";return`
    <article class="rl-card" data-rl-id="${s(e.id)}" data-rl-market="${s(e.market)}" data-rl-type="${s(e.type)}" data-rl-shelf="${s(e.shelf||"adjacent")}">
      ${br(e,t)}
      <div class="rl-card-body">
        <header class="rl-card-head">
          <div class="rl-badges">
            <span class="rl-badge rl-type">${s(ss(e.type))}</span>
            <span class="rl-badge rl-shelf">${s(ct(e.shelf,t))}</span>
            <span class="rl-badge rl-market">${s(pr(e.market))}</span>
            <span class="rl-badge ${or[a]||""}">${s(dr(a))}</span>
            <span class="rl-badge ${cr[i]||""}" title="${s(n("researchStrategy"))}">${s(ur(i))}</span>
          </div>
          <h3 class="rl-title">${s(is(e))}</h3>
          <p class="rl-meta">${s(o)} · ${s(r)}</p>
        </header>
        <p class="rl-summary">${s(gr(e))}</p>
        ${vr(e)}
        ${$r(e.sources)}
      </div>
    </article>`}const _e=12;let kr=0;const wt=new Map;function Sr(e,t,a,i){return`<div class="rl-more" data-rl-more-wrap="${e}">
    <p class="rl-more-count" aria-live="polite">${s(n("researchShownOf",{shown:a,total:i}))}</p>
    <button type="button" class="rl-more-btn" data-rl-more="${e}">${s(n("researchShowMore",{n:Math.min(t,_e)}))}</button>
  </div>`}function we(e,t){if(!e.length)return`<div class="rl-grid"><p class="rl-empty">${s(n("researchEmpty"))}</p></div>`;const a=e.slice(0,_e),i=a.map(o=>ls(o,t)).join("");if(e.length<=_e)return`<div class="rl-grid">${i}</div>`;const r=`rlb${++kr}`;return wt.set(r,{list:e,meta:t,shown:a.length}),`<div class="rl-grid" data-rl-batch="${r}">${i}</div>${Sr(r,e.length-a.length,a.length,e.length)}`}function Tr(e){e.querySelectorAll("[data-rl-more]").forEach(t=>{t.addEventListener("click",()=>{var h;const a=t.dataset.rlMore,i=wt.get(a),r=e.querySelector(`[data-rl-batch="${a}"]`),o=e.querySelector(`[data-rl-more-wrap="${a}"]`);if(!i||!r||!o)return;const l=i.list.slice(i.shown,i.shown+_e),c=document.createElement("div");c.innerHTML=l.map(g=>ls(g,i.meta)).join("");const u=[...c.children];u.forEach(g=>{r.appendChild(g),rs(g)}),i.shown+=l.length;const d=i.list.length-i.shown,p=(h=u[0])==null?void 0:h.querySelector(".rl-title");p&&(p.setAttribute("tabindex","-1"),p.focus({preventScroll:!0})),d<=0?(o.remove(),wt.delete(a)):(o.querySelector(".rl-more-count").textContent=n("researchShownOf",{shown:i.shown,total:i.list.length}),t.textContent=n("researchShowMore",{n:Math.min(d,_e)}))})})}function wr(e=!0){return`
    <section class="section research-section" aria-labelledby="research-heading">
      <header class="view-header view-header-tight">
        <h2 class="view-title" id="research-heading">${s(n("researchTitle"))}</h2>
        <p class="view-lead view-lead-tight">${s(n("researchLead"))}</p>
      </header>
      <p class="rl-banner" role="note">${s(n("researchMathGateBanner"))}</p>
      <div id="rl-root" class="rl-root" data-placeholder="${e?"1":"0"}">
        <p class="rl-loading">${s(n("loading"))}</p>
      </div>
    </section>`}function dt(e,{market:t,type:a,shelf:i,status:r,candidate:o}){return e.filter(l=>a&&a!=="all"&&l.type!==a||i&&i!=="all"&&(l.shelf||"adjacent")!==i||r&&r!=="all"&&(l.status||"candidate")!==r||o&&o!=="all"&&(l.strategyCandidate||"watch")!==o?!1:!t||t==="all"?!0:t==="US"?l.market==="US"||l.market==="BOTH":t==="TW"?l.market==="TW"||l.market==="BOTH":!0)}function Pr(e){var a,i,r;const t=(a=e==null?void 0:e.meta)==null?void 0:a.mathGateLocalized;return t&&typeof t=="object"?Ft(t,(i=e==null?void 0:e.meta)==null?void 0:i.mathGate)||n("researchMathGateBanner"):((r=e==null?void 0:e.meta)==null?void 0:r.mathGate)||n("researchMathGateBanner")}const Vt=[{id:"book",titleKey:"researchCatBooks",type:"book"},{id:"paper",titleKey:"researchCatPapers",type:"paper"},{id:"podcast",titleKey:"researchCatPodcasts",type:"podcast"},{id:"us",titleKey:"researchCatUs",market:"US"},{id:"tw",titleKey:"researchCatTw",market:"TW"},{id:"candidate",titleKey:"researchCatCandidate",status:"candidate"},{id:"watch",titleKey:"researchCatWatch",candidate:"watch"}],cn={menu:"menu",all:"menu",index:"menu",book:"book",books:"book",paper:"paper",papers:"paper",podcast:"podcast",podcasts:"podcast",us:"us",tw:"tw",candidate:"candidate",watch:"watch",watching:"watch"};let ra=null,la=null,ne={category:"menu",market:"all",type:"all",shelf:"all",status:"all",candidate:"all"};function ka(e){if(e==null||e==="")return"menu";const a=String(e).trim().toLowerCase();return cn[a]?cn[a]:Vt.some(i=>i.id===a)?a:"menu"}function Sa(e,t){const a=Vt.find(i=>i.id===t);return e.category=a?t:"menu",e.market="all",e.type="all",e.shelf="all",e.status="all",e.candidate="all",a&&(a.type&&(e.type=a.type),a.market&&(e.market=a.market),a.status&&(e.status=a.status),a.candidate&&(e.candidate=a.candidate)),e}function xr(e,t){return dt(e,{market:t.market||"all",type:t.type||"all",shelf:"all",status:t.status||"all",candidate:t.candidate||"all"}).length}function Lr(e){return!e||e.category==="menu"?"#research":e.shelf&&e.shelf!=="all"?`#research/shelf/${encodeURIComponent(e.shelf)}`:`#research/${e.category}`}function os(e){const t=Lr(e);location.hash!==t&&history.replaceState(null,"",t)}function dn(e){return[{id:"menu",label:n("researchCatMenu")},...Vt.map(a=>({id:a.id,label:n(a.titleKey)}))].map(a=>`<button type="button" class="rl-tab${a.id===e.category?" is-active":""}" data-rl-cat="${s(a.id)}" role="tab" aria-selected="${a.id===e.category}">${s(a.label)}</button>`).join("")}function Cr(e){const t=Vt.map(a=>{const i=xr(e,a);return`
      <button type="button" class="rl-menu-card" data-rl-cat="${s(a.id)}">
        <h3 class="rl-menu-title">${s(n(a.titleKey))}</h3>
        <p class="rl-menu-count">${i}</p>
        <span class="rl-menu-cta">${s(n("researchOpenCategory"))}</span>
      </button>`}).join("");return`
    <div class="rl-menu" role="group" aria-label="${s(n("researchCategories"))}">
      <p class="rl-menu-lead">${s(n("researchMenuLead"))}</p>
      <div class="rl-menu-grid">${t}</div>
    </div>`}function ke(e,t,a,{syncUrl:i=!0}={}){const r=Array.isArray(t==null?void 0:t.items)?t.items:[],o=(t==null?void 0:t.meta)||{},l=hr(o);if(i&&os(a),a.category==="menu"){e.innerHTML=`
      <div class="rl-tabs-wrap">
        <div class="rl-tabs" role="tablist" aria-label="${s(n("researchCategories"))}">
          ${dn(a)}
        </div>
      </div>
      ${Cr(r)}`,un(e,t,a);return}wt.clear();const c=dt(r,a),u=c.filter(x=>x.type==="book"),d=c.filter(x=>x.type==="paper"),p=c.filter(x=>x.type==="podcast"),h=o.mathGate?`<p class="rl-meta-line">${s(Pr(t))}</p>`:"",g=[`<button type="button" class="rl-filter rl-shelf-chip${a.shelf==="all"?" is-active":""}" data-rl-shelf="all">${s(n("researchFilterAll"))}</button>`,...l.map(x=>{const $=dt(r,{...a,shelf:x}).length;return $?`<button type="button" class="rl-filter rl-shelf-chip${a.shelf===x?" is-active":""}" data-rl-shelf="${s(x)}">${s(ct(x,o))} <span class="rl-chip-count">${$}</span></button>`:""})].join(""),f=[["all",n("researchFilterAll")],["candidate",n("researchStatusCandidate")],["deferred",n("researchStatusDeferred")],["adopted",n("researchStatusAdopted")],["rejected",n("researchStatusRejected")]].map(([x,$])=>{const b=dt(r,{...a,status:x==="all"?"all":x}).length;return x!=="all"&&!r.some(S=>(S.status||"candidate")===x)?"":`<button type="button" class="rl-filter${a.status===x?" is-active":""}" data-rl-status="${x}">${s($)}${x==="all"?"":` <span class="rl-chip-count">${b}</span>`}</button>`}).join("");function v(x){if(!x.length)return`<p class="rl-empty">${s(n("researchEmpty"))}</p>`;if(a.shelf&&a.shelf!=="all")return we(x,o);const $=l.filter(b=>x.some(S=>(S.shelf||"adjacent")===b));return $.length?$.map(b=>{const S=x.filter(j=>(j.shelf||"adjacent")===b);return`<section class="rl-shelf-group" data-shelf="${s(b)}" aria-label="${s(ct(b,o))}">
          <h4 class="rl-shelf-title">${s(ct(b,o))} <span class="rl-list-count">(${S.length})</span></h4>
          ${we(S,o)}
        </section>`}).join(""):we(x,o)}const y=a.type==="all"||a.type==="book",w=a.type==="all"||a.type==="paper",P=a.type==="all"||a.type==="podcast",L=[];y&&L.push(`<section class="rl-list" aria-label="${s(n("researchTypeBook"))}">
        <h3 class="rl-list-title">${s(n("researchTypeBook"))} <span class="rl-list-count">(${u.length})</span></h3>
        ${v(u)}
      </section>`),w&&L.push(`<section class="rl-list" aria-label="${s(n("researchTypePaper"))}">
        <h3 class="rl-list-title">${s(n("researchTypePaper"))} <span class="rl-list-count">(${d.length})</span></h3>
        ${we(d,o)}
      </section>`),P&&L.push(`<section class="rl-list" aria-label="${s(n("researchTypePodcast"))}">
        <h3 class="rl-list-title">${s(n("researchTypePodcast"))} <span class="rl-list-count">(${p.length})</span></h3>
        ${we(p,o)}
      </section>`);const M=a.category==="us"||a.category==="tw"?"":`<div class="rl-filter-group" role="group" aria-label="${s(n("market"))}">
        <button type="button" class="rl-filter${a.market==="all"?" is-active":""}" data-rl-market="all">${s(n("researchFilterAll"))}</button>
        <button type="button" class="rl-filter${a.market==="US"?" is-active":""}" data-rl-market="US">${s(n("usStock"))}</button>
        <button type="button" class="rl-filter${a.market==="TW"?" is-active":""}" data-rl-market="TW">${s(n("twStock"))}</button>
      </div>`,C=a.category==="candidate"||a.category==="watch"?"":`<div class="rl-filter-group" role="group" aria-label="${s(n("researchStatusFilters"))}">
        ${f}
      </div>`;e.innerHTML=`
    <div class="rl-tabs-wrap">
      <div class="rl-tabs" role="tablist" aria-label="${s(n("researchCategories"))}">
        ${dn(a)}
      </div>
    </div>
    <div class="rl-toolbar" role="toolbar" aria-label="${s(n("researchFilters"))}">
      ${M}
      ${C}
    </div>
    <div class="rl-shelf-scroll" role="group" aria-label="${s(n("researchShelfFilters"))}">
      ${g}
    </div>
    ${h}
    <p class="rl-counts">${s(n("researchCounts",{books:u.length,papers:d.length,podcasts:p.length,total:c.length}))}</p>
    <div class="rl-lists">
      ${L.join("")}
    </div>`,rs(e),Tr(e),un(e,t,a)}function un(e,t,a){e.querySelectorAll("[data-rl-cat]").forEach(i=>{i.addEventListener("click",()=>{Sa(a,i.dataset.rlCat),ke(e,t,a,{syncUrl:!0})})}),e.querySelectorAll("[data-rl-market]").forEach(i=>{i.addEventListener("click",()=>{a.market=i.dataset.rlMarket,ke(e,t,a,{syncUrl:!1})})}),e.querySelectorAll("[data-rl-status]").forEach(i=>{i.addEventListener("click",()=>{a.status=i.dataset.rlStatus,ke(e,t,a,{syncUrl:!1})})}),e.querySelectorAll("[data-rl-shelf]").forEach(i=>{i.addEventListener("click",()=>{a.shelf=i.dataset.rlShelf,os(a),ke(e,t,a,{syncUrl:!1})})})}async function jr(e=es){const t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function Ar(e,{syncUrl:t=!0,shelf:a=null}={}){return!ra||!la?{ok:!1,reason:"not-ready"}:(Sa(ne,ka(e)),a&&(ne.shelf=a),ke(ra,la,ne,{syncUrl:t}),{ok:!0,category:ne.category,state:{...ne}})}async function zr(e="#rl-root",t=es,a={}){const i=typeof e=="string"?document.querySelector(e):e;if(!i)return{ok:!1,reason:"missing-root"};ra=i;try{const r=await jr(t);return la=r,ne={category:"menu",market:"all",type:"all",shelf:"all",status:"all",candidate:"all"},Sa(ne,ka(a.category??"menu")),a.shelf&&(ne.shelf=a.shelf),ke(i,r,ne,{syncUrl:a.syncUrl!==!1}),{ok:!0,data:r}}catch(r){return i.innerHTML=`<p class="rl-error">${s(n("researchLoadError",{msg:r.message}))}</p>`,{ok:!1,error:r}}}const qr="https://r.jina.ai/",Ta="",Dr=new Set(["query1.finance.yahoo.com","query2.finance.yahoo.com","mis.twse.com.tw"]),Er=6e3,Mr=1e4;function Nr(e,t=Ta){if(!t)return null;let a;try{const i=new URL(e);if(i.protocol!=="https:")return null;a=i.hostname}catch{return null}return Dr.has(a)?`${String(t).replace(/\/+$/,"")}/?url=${encodeURIComponent(e)}`:null}function Rr(e,{backupBase:t=Ta,primaryTimeoutMs:a=18e3}={}){const i=Nr(e,t),r=[{via:"jina",url:`${qr}${e}`,timeoutMs:i?Math.min(a,Er):a}];return i&&r.push({via:"backup",url:i,timeoutMs:Mr}),r}async function Or(e,{fetchText:t,parse:a,backupBase:i=Ta,primaryTimeoutMs:r=18e3,onError:o,only:l}={}){const c=[];for(const u of Rr(e,{backupBase:i,primaryTimeoutMs:r}))if(!(l&&!l.includes(u.via)))try{const d=await t(u.url,{timeoutMs:u.timeoutMs}),p=a(d);if(p)return{ok:!0,data:p,via:u.via,errors:c};c.push(`${u.via}: parse`)}catch(d){o&&o(d,u),c.push(`${u.via}: ${(d==null?void 0:d.message)||d}`)}return{ok:!1,data:null,via:null,errors:c}}const Br=["https://query2.finance.yahoo.com","https://query1.finance.yahoo.com"],Hr="https://mis.twse.com.tw/stock/api/getStockInfo.jsp?json=1&delay=0&ex_ch=",Ur={tw:"^TWII",spx:"^GSPC",nasdaq:"^IXIC",sox:"^SOX",usdTwd:"USDTWD=X"},_r={tw:"tse_t00.tw",otc:"otc_o00.tw"},Ir=14,Wr=2e4,cs=5*6e4;let ut=null,pn=!1,Pt=new Map,fe=null,Te=!1,Fe=!1,q=null;function hn(e){if(!e)return null;const t=String(e).trim();if(t.startsWith("{")||t.startsWith("["))try{return JSON.parse(t)}catch{}const a=t.match(/Markdown Content:\s*(\{[\s\S]*|\[[\s\S]*)/i),i=a?a[1].trim():t,r=i.search(/[\{\[]/);if(r<0)return null;const o=i.slice(r);for(let l=o.length;l>2;l--){try{return JSON.parse(o.slice(0,l))}catch{}const c=Math.max(o.lastIndexOf("}",l-2),o.lastIndexOf("]",l-2));if(c<8)break;l=c+2}return null}async function gn(e,{timeoutMs:t=14e3}={}){const a=typeof AbortController<"u"?new AbortController:null,i=a?setTimeout(()=>a.abort(),t):null;try{const r=await fetch(e,{signal:a==null?void 0:a.signal,headers:{Accept:"application/json,text/plain,*/*"},cache:"no-store"});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.text()}finally{i&&clearTimeout(i)}}async function ds(e){const t=[];try{const i=await gn(e,{timeoutMs:1e4}),r=hn(i);if(r)return{ok:!0,data:r,via:"direct"};t.push("direct: non-json")}catch(i){t.push(`direct: ${i.message||i}`)}const a=await Or(e,{fetchText:gn,parse:hn,primaryTimeoutMs:2e4});return a.ok?{ok:!0,data:a.data,via:a.via}:(t.push(...a.errors),{ok:!1,data:null,via:null,error:t.slice(0,3).join(" · ")})}function Fr(e){return typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(e):String(e).replace(/\\/g,"\\\\").replace(/"/g,'\\"')}function Vr(e,t){const a=[];for(let i=0;i<e.length;i+=t)a.push(e.slice(i,i+t));return a}function le(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function G(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(A(),{minimumFractionDigits:t,maximumFractionDigits:t})}function oe(e,t=2){return e==null||Number.isNaN(e)?"—":`${e>0?"+":""}${Number(e).toFixed(t)}%`}function fn(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"&&e>=100?0:2;return`${t==="USD"?"$":t==="TWD"?"NT$":""}${G(e,a)}`}function us(e,t){return e==null||Number.isNaN(e)?"—":`${t==="USD"?"US$":t==="TWD"?"NT$":""}${G(e,t==="TWD"?0:2)}`}function oa(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"?0:2,i=t==="USD"?"US$":t==="TWD"?"NT$":"",r=G(Math.abs(e),a);return r===G(0,a)?`${i}${r}`:`${e>0?"+":"−"}${i}${r}`}function Gr(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"&&e>=100?0:2;return`${t==="USD"?"US$":t==="TWD"?"NT$":""}${G(e,a)}`}function ps(e=new Date){const t=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).formatToParts(e),a=i=>{var r;return(r=t.find(o=>o.type===i))==null?void 0:r.value};return{ymd:`${a("year")}-${a("month")}-${a("day")}`,weekday:a("weekday"),hour:Number(a("hour")),minute:Number(a("minute"))}}function Yr(e=ps()){return!["Sat","Sun"].includes(e.weekday)}function wa(e=new Date){const t=ps(e),a=t.hour*60+t.minute,i=Yr(t),r=i&&a>=540&&a<=815,o=i&&(a>=1260||a<=315),l=t.weekday==="Sat"&&a<=315,c=t.weekday==="Sun"&&a>=1260;return{twOpen:r,usOpen:o||l||c,weekday:i,parts:t}}function Jr(){const{twOpen:e,usOpen:t}=wa();return e||t?Wr:cs}function Zr(e){try{return new Date(e).toLocaleString(A(),{timeZone:"Asia/Taipei",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+n("taipei")}catch{return"—"}}function hs(e){const t=String(e||"").trim().toUpperCase();return t?/^\d{4}\.(TW|TWO)$/.test(t)?t:/^\d{4}$/.test(t)?`${t}.TW`:t.replace(/\./g,"-"):null}function Kr(e){const t=String(e||"").toUpperCase(),a=t.match(/^(\d{4})\.(TW|TWO)$/)||t.match(/^(\d{4})$/);if(!a)return null;const i=a[1];return/\.TWO$/.test(t)?`otc_${i}.tw`:`tse_${i}.tw`}function Xr(e,t){!e||(t==null?void 0:t.price)==null||Number.isNaN(t.price)||Pt.set(e,{...t})}function Qr(e){var i,r;const t=(i=e==null?void 0:e.spark)==null?void 0:i.result;if(!Array.isArray(t))return[];const a=[];for(const o of t){const l=o==null?void 0:o.symbol,c=((r=((o==null?void 0:o.response)||[{}])[0])==null?void 0:r.meta)||{},u=c.regularMarketPrice;if(u==null||Number.isNaN(Number(u)))continue;const d=c.chartPreviousClose??c.previousClose??null;let p=null,h=null;d!=null&&d!==0&&(h=Number(u)-Number(d),p=h/Number(d)*100);const g=typeof c.regularMarketTime=="number"?c.regularMarketTime*(c.regularMarketTime<1e12?1e3:1):null;a.push({symbol:l,price:Number(u),prev:d!=null?Number(d):null,change:h,changePct:p,currency:c.currency||null,asOfMs:g,source:"yahoo-spark"})}return a}async function el(e){const t=[...new Set(e.filter(Boolean))];if(!t.length)return{ok:!0,quotes:[],via:null};const a=[];let i=null,r=!1,o=null;for(const l of Vr(t,Ir)){const c=`/v7/finance/spark?symbols=${encodeURIComponent(l.join(","))}&range=1d&interval=5m`;let u=null;for(const d of Br){const p=await ds(`${d}${c}`);if(p.ok){u=p;break}o=p.error}u!=null&&u.ok&&(r=!0,i=u.via,a.push(...Qr(u.data)))}return{ok:r,quotes:a,via:i,error:r?null:o}}function Kt(e){if(e==null||e===""||e==="-"||e==="—"||e==="null")return null;const t=Number(String(e).replace(/,/g,""));return Number.isFinite(t)?t:null}function tl(e){const t=e==null?void 0:e.msgArray;if(!Array.isArray(t))return[];const a=[];for(const i of t){const r=i==null?void 0:i.c;if(!r)continue;const o=Kt(i.z),l=Kt(i.y);if(o==null)continue;let c=null,u=null;l!=null&&l!==0&&(u=o-l,c=u/l*100);const d=i.ex==="otc"?"otc":"tse";let p;r==="t00"?p="__MIS_TWII":r==="o00"?p="__MIS_OTC":p=`${r}.${d==="otc"?"TWO":"TW"}`;const h=Kt(i.tlong),g=h==null?null:h<1e12?h*1e3:h;a.push({symbol:p,price:o,prev:l,change:u,changePct:c,currency:"TWD",asOfMs:g,source:"twse-mis",misCode:r,misEx:d,misField:"z"})}return a}async function al(e){const t=[...new Set(e.filter(Boolean))];if(!t.length)return{ok:!0,quotes:[],via:null};const a=`${Hr}${t.join("|")}`,i=await ds(a);return i.ok?{ok:!0,quotes:tl(i.data),via:i.via}:{ok:!1,quotes:[],via:null,error:i.error}}function nl(e){const t=new Set(Object.values(Ur));t.add("SOXL");const a=new Set(Object.values(_r));return e.querySelectorAll("[data-lq-sym]").forEach(i=>{if(i.hasAttribute("data-lq-frozen"))return;const r=i.getAttribute("data-lq-sym"),o=hs(r);o&&t.add(o);const l=Kr(r);l&&a.add(l)}),{yahoo:[...t],mis:[...a]}}function xt(e,t){if(!e)return;e.classList.remove("up","down","flat","lk-up","lk-down","lk-flat","sx-up","sx-down","sx-flat");const a=le(t);e.classList.add(a)}function sl(e){e&&(e.classList.remove("lq-flash"),e.offsetWidth,e.classList.add("lq-flash"),window.setTimeout(()=>{e.classList.remove("lq-flash")},700))}function z(e,t,{flash:a=!1}={}){e&&e.textContent!==t&&(e.textContent=t,a&&sl(e))}function il(e=Date.now()){try{return new Date(e).toLocaleTimeString("en-GB",{timeZone:"Asia/Taipei",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return"—"}}const rl=new Set(["spx","nasdaq","sox","dji"]);function $e(e,t,a,i){const r=e.querySelectorAll(`[data-lq-key="${t}"]`);if(!r.length||!a||a.price==null)return;const o=t==="usdTwd"?3:2;r.forEach(l=>{l.classList.remove("incomplete");const c=l.querySelector("[data-lq-field='value'], .value");let u=l.querySelector("[data-lq-field='dayPct'], .pct");if(t==="usdTwd"){const p=i&&i.taipeiClose!=null&&Number.isFinite(Number(i.taipeiClose));if(c&&(p?z(c,G(i.taipeiClose,o),{flash:!1}):z(c,G(a.price,o),{flash:!0})),u){const h=p?G(i.taipeiClose,3):"—";u.className="pct flat",u.style.fontSize="0.7rem";const g=i!=null&&i.taipeiDate?` ${i.taipeiDate}`:"";u.textContent=`${n("taipeiClose")}${g} ${h} · Yahoo ${G(a.price,3)}`}return}if(t==="otc"){const p=l.getAttribute("data-lq-tpex-close"),h=p!=null&&p!==""?Number(p):null,g=Number.isFinite(h),f=a.misField==="z"&&a.price!=null,v=wa().twOpen;if(g&&!(v&&f)){c&&z(c,G(h,2),{flash:!1});const y=l.querySelector("[data-lq-field='date']"),w=l.getAttribute("data-lq-tpex-date")||"";y&&w&&(y.textContent=w);const P=l.getAttribute("data-lq-tpex-pct"),L=P!=null&&P!==""?Number(P):null;u&&Number.isFinite(L)&&(u.className=`pct ${le(L)}`,u.setAttribute("data-lq-field","dayPct"),z(u,oe(L),{flash:!1}));return}}z(c,G(a.price,o),{flash:!0});const d=l.querySelector("[data-lq-field='date']");if(d&&a.asOfMs)try{const p=rl.has(t)?"America/New_York":"Asia/Taipei",h=new Date(a.asOfMs).toLocaleDateString("en-US",{timeZone:p,month:"2-digit",day:"2-digit"});d.textContent=h}catch{}a.changePct!=null&&(u||(u=document.createElement("div"),u.className="pct",u.setAttribute("data-lq-field","dayPct"),l.appendChild(u)),u.className=`pct ${le(a.changePct)}`,u.setAttribute("data-lq-field","dayPct"),z(u,oe(a.changePct),{flash:!0}))})}function ll(e,t,a){if(!a||a.price==null)return;const i=a.currency||(/\.(TW|TWO)$/i.test(t)?"TWD":"USD");e.querySelectorAll(`[data-lq-sym="${Fr(t)}"]`).forEach(o=>{const l=o.getAttribute("data-lq");if(l==="soxl")return;if(l==="pos"){ol(o,a,i);return}const c=o.querySelectorAll("[data-lq-field='price']"),u=o.querySelectorAll("[data-lq-field='dayPct']");if(c.length||u.length){c.forEach(h=>z(h,fn(a.price,i),{flash:!0})),u.forEach(h=>{xt(h,a.changePct),z(h,oe(a.changePct),{flash:!0})});return}const d=o.querySelector(".price"),p=o.querySelector(".day-pct");d&&z(d,fn(a.price,i),{flash:!0}),p&&(xt(p,a.changePct),z(p,oe(a.changePct),{flash:!0}))})}function ol(e,t,a){const i=Number(e.getAttribute("data-lq-qty")),r=Number(e.getAttribute("data-lq-avg")),o=e.getAttribute("data-lq-ccy")||a,l=t.price,c=t.changePct,u=e.querySelectorAll("td");if(!(u.length<10)){if(z(u[2],Gr(l,o),{flash:!0}),Number.isFinite(i)){const d=l*i;z(u[3],us(d,o));const p=c!=null&&Number.isFinite(c)?l*i*c/100:null;if(u[4].className=`num ${le(p)}`,z(u[4],p==null?"—":oa(p,o)),Number.isFinite(r)){const h=(l-r)*i,g=r?(l-r)/r*100:0;u[6].className=`num ${le(h)}`,z(u[6],oa(h,o)),u[7].className=`num ${le(g)}`,z(u[7],oe(g))}}u[5].className=`num ${le(c)}`,z(u[5],oe(c),{flash:!0}),e.setAttribute("data-lq-mark",String(l)),c!=null&&e.setAttribute("data-lq-daypct",String(c))}}function cl(e){e.querySelectorAll("[data-lq-book]").forEach(t=>{const a=t.getAttribute("data-lq-book"),i=Number(t.getAttribute("data-lq-cash")),r=Number(t.getAttribute("data-lq-start")),o=t.getAttribute("data-lq-ccy")||(a==="TW"?"TWD":"USD");if(!Number.isFinite(i))return;let l=0;t.querySelectorAll(".pos-row[data-lq-sym]").forEach(v=>{const y=Number(v.getAttribute("data-lq-qty")),w=Number(v.getAttribute("data-lq-mark"));Number.isFinite(y)&&Number.isFinite(w)&&(l+=y*w)});const c=l;t.querySelectorAll(".pos-row[data-lq-sym]").forEach(v=>{const y=Number(v.getAttribute("data-lq-qty")),w=Number(v.getAttribute("data-lq-mark")),P=v.querySelectorAll("td");if(P.length>=11&&Number.isFinite(y)&&Number.isFinite(w)&&c>0){const L=w*y/c*100;z(P[10],`${L.toFixed(2)}%`)}});const u=i+l,d=Number.isFinite(r)?u-r:null,p=Number.isFinite(r)&&r!==0?(u-r)/r*100:null,h=t.querySelector("[data-lq-kpi='equity']"),g=t.querySelector("[data-lq-kpi='pnl']"),f=t.querySelector("[data-lq-kpi='pnlPct']");h&&z(h,us(u,o)),g&&d!=null&&(xt(g,d),z(g,oa(d,o))),f&&p!=null&&(xt(f,p),z(f,oe(p)))})}function dl(e,t){if(!t||t.price==null)return;const a=e.querySelector("#sx-root .sx-price"),i=e.querySelector("#sx-root .sx-chg"),r=e.querySelector("#sx-root .sx-chgp"),o=e.querySelector("#sx-root .sx-price-row"),l=e.querySelector("#sx-root .sx-session");if(a&&z(a,`$${G(t.price,2)}`,{flash:!0}),i)if(t.change==null||Number.isNaN(t.change))z(i,"—");else{const c=t.change>0?"+":"";z(i,`${c}${G(t.change,2)}`)}if(r&&z(r,oe(t.changePct),{flash:!0}),o){o.classList.remove("sx-up","sx-down","sx-flat");const c=le(t.changePct??t.change);o.classList.add(c==="up"?"sx-up":c==="down"?"sx-down":"sx-flat")}if(l){const c=Zr(t.asOfMs||Date.now());z(l,`live · ${n("dataAsOf")} ${c}`)}}function ul(e,t){const a=hs(t);if(a&&e.has(a))return e.get(a);if(a&&a.endsWith(".TW")){const i=a.replace(/\.TW$/,".TWO");if(e.has(i))return e.get(i)}if(a&&a.endsWith(".TWO")){const i=a.replace(/\.TWO$/,".TW");if(e.has(i))return e.get(i)}return null}function Lt(e,{ok:t,stale:a}){const i=e.querySelector("#lq-live-suffix");if(!i)return;const r=fe?il(fe):"",{twOpen:o,usOpen:l}=wa();if(!o&&!l){i.hidden=!1,i.dataset.state="closed",i.title=n("liveQuotesClosedTitle"),i.textContent=` · ${n("liveQuotesClosed")}`;return}t&&!a&&r?(i.hidden=!1,i.dataset.state="live",i.removeAttribute("title"),i.textContent=` · ${n("liveQuotesLive")} ${r}`):fe?(i.hidden=!1,i.dataset.state="stale",i.title=n("liveQuotesStale"),i.textContent=r?` · ${n("liveQuotesStaleShort")} ${r}`:` · ${n("liveQuotesStaleShort")}`):t?(i.hidden=!0,i.dataset.state="pending",i.removeAttribute("title"),i.textContent=""):(i.hidden=!1,i.dataset.state="stale",i.title=n("liveQuotesStale"),i.textContent=` · ${n("liveQuotesStaleShort")}`)}function gs(...e){const t=new Map(Pt);for(const a of e)for(const i of a)!(i!=null&&i.symbol)||i.price==null||(Xr(i.symbol,i),t.set(i.symbol,Pt.get(i.symbol)));if(t.has("__MIS_TWII")){const a=t.get("__MIS_TWII");t.set("^TWII",a)}return t}async function Pa(){if(!q||document.visibilityState==="hidden")return;const{yahoo:e,mis:t}=nl(q),[a,i]=await Promise.all([el(e),al(t)]),r=gs(a.quotes||[],i.quotes||[]),o=a.ok||i.ok;o?(fe=Date.now(),Te=!0):Te=!1,fs(r,o)}function fs(e,t){if(!q)return;const a=e.get("__MIS_TWII")||e.get("^TWII"),i=e.get("__MIS_OTC");$e(q,"tw",a),$e(q,"otc",i),$e(q,"spx",e.get("^GSPC")),$e(q,"nasdaq",e.get("^IXIC")),$e(q,"sox",e.get("^SOX"));const r=e.get("USDTWD=X"),o=q.querySelector("[data-lq-key='usdTwd']"),l=o==null?void 0:o.getAttribute("data-lq-taipei-close"),c=l!=null&&l!==""?Number(l):null;$e(q,"usdTwd",r,{taipeiClose:Number.isFinite(c)?c:null,taipeiDate:(o==null?void 0:o.getAttribute("data-lq-taipei-date"))||""});const u=new Set;q.querySelectorAll("[data-lq-sym]").forEach(p=>{if(p.hasAttribute("data-lq-frozen"))return;const h=p.getAttribute("data-lq-sym");if(!h||u.has(h))return;u.add(h);const g=ul(e,h);g&&ll(q,h,g)}),dl(q,e.get("SOXL")),cl(q);const d=fe?Date.now()-fe:1/0;Lt(q,{ok:t,stale:!t||d>cs})}function xa(){ut&&(clearTimeout(ut),ut=null)}function La(){if(xa(),!Fe)return;const e=Jr();ut=window.setTimeout(async()=>{try{await Pa()}catch{Te=!1,q&&Lt(q,{ok:!1,stale:!0})}La()},e)}function pl(){if(Fe){if(document.visibilityState==="hidden"){xa();return}Pa().finally(()=>La())}}async function hl(e){if(ms(),q=e,!q)return{ok:!1};Fe=!0,pn||(document.addEventListener("visibilitychange",pl),pn=!0),Lt(q,{ok:!1,stale:!1});try{await Pa()}catch{Te=!1,Lt(q,{ok:!1,stale:!0})}return La(),{ok:Te,lastSuccessAt:fe}}function gl(){return!Fe||!q||Pt.size===0?!1:(fs(gs(),Te),!0)}function ms(){Fe=!1,xa(),q=null}const mn="./data/us-macro-calendar.json",fl=900*1e3,ml=2160*60*1e3;function yl(e=new Date){try{const t=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Taipei",weekday:"short"}).format(e);return t==="Sat"||t==="Sun"}catch{return!1}}let Ke=null;function vl(e){const t=e!=null&&e.eventKey?`macroEvent_${e.eventKey}`:null;if(t){const a=n(t,"");if(a&&a!==t)return a}return(e==null?void 0:e.shortName)||(e==null?void 0:e.eventName)||"—"}function $l(e,t){const a=new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(e),i=r=>{var o;return(o=a.find(l=>l.type===r))==null?void 0:o.value};return`${i("year")}-${i("month")}-${i("day")}`}function bl(e,t){try{const a=new Date(e),i=a.toLocaleDateString(A(),{timeZone:t,month:"numeric",day:"numeric",weekday:"short"}),r=a.toLocaleTimeString(A(),{timeZone:t,hour:"2-digit",minute:"2-digit",hour12:!1});return{datePart:i,timePart:r}}catch{return{datePart:"—",timePart:""}}}function kl(e){try{return new Date(e).toLocaleString(A(),{timeZone:"Asia/Taipei",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return e||"—"}}function Sl(e,t){let a=null;for(const i of e)if(i.dayEt>=t){a=i.id;break}return a}function Tl(e,{todayEt:t,nextId:a,timeZone:i}){const r=s(vl(e)),{datePart:o,timePart:l}=bl(e.scheduledAt,i),c=e.dayEt===t,u=e.id===a,d=e.dayEt<t,p=["macro-chip",e.highImpact||e.importance==="high"?"macro-chip--high":"",c?"macro-chip--today":"",u&&!c?"macro-chip--next":"",d?"macro-chip--past":""].filter(Boolean).join(" "),h=[];c?h.push(`<span class="macro-chip-tag">${s(n("macroToday"))}</span>`):u?h.push(`<span class="macro-chip-tag macro-chip-tag--next">${s(n("macroNext"))}</span>`):d&&h.push(`<span class="macro-chip-tag macro-chip-tag--past">${s(n("macroPast"))}</span>`),(e.highImpact||e.importance==="high")&&h.push(`<span class="macro-chip-tag macro-chip-tag--high">${s(n("macroHighImpact"))}</span>`);const g=[e.eventName,e.periodLabel,`${e.dayEt} ${l} ET`,e.officialUrl?"↗ official":null].filter(Boolean).join(" · "),v=`
      <span class="macro-chip-when">${l?`${s(o)} ${s(l)}`:s(o)}</span>
      <span class="macro-chip-name">${r}</span>
      ${h.length?`<span class="macro-chip-tags">${h.join("")}</span>`:""}`,y=typeof e.officialUrl=="string"&&/^https?:\/\//i.test(e.officialUrl)?e.officialUrl:null;return y?`
    <a class="${p}" href="${s(y)}" target="_blank" rel="noopener noreferrer"
       title="${s(g)}" data-event-id="${s(e.id)}">${v}
    </a>`:`
    <span class="${p}" title="${s(g)}" data-event-id="${s(e.id)}">${v}
    </span>`}function wl(e){const t=e.querySelector(".index-marquee");if(!t||t.dataset.marqueeBound==="1")return;t.dataset.marqueeBound="1";const a=()=>t.classList.add("is-paused"),i=()=>t.classList.remove("is-paused");t.addEventListener("pointerdown",a),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("pointerleave",i),t.addEventListener("touchstart",a,{passive:!0}),t.addEventListener("touchend",i,{passive:!0}),t.addEventListener("touchcancel",i,{passive:!0})}function Pl(e,t){if(!e)return;const a=(t==null?void 0:t.timezone)||"America/New_York",i=$l(new Date,a),r=Array.isArray(t==null?void 0:t.events)?t.events:[],o=Sl(r,i),l=(t==null?void 0:t.asOf)||null,c=l?Date.now()-Date.parse(l):NaN,u=!!(t!=null&&t.stale)||!Number.isNaN(c)&&c>ml&&!yl(),d=[n("macroTzEt")];l&&d.push(`${n("macroAsOf")} ${kl(l)}`);const p=s(u?[...d,n("macroStale")].join(" · "):d.join(" · "));let h=d.map(y=>`<span class="macro-meta-line">${s(y)}</span>`).join("");if(u&&(h+=`<span class="macro-meta-line macro-meta-stale">${s(n("macroStale"))}</span>`),!r.length){e.innerHTML=`
      <div class="macro-strip" role="region" aria-label="${s(n("macroTitle"))}">
        <div class="macro-strip-side">
          <span class="macro-strip-label">${s(n("macroTitle"))}</span>
          <span class="macro-strip-meta" title="${p}">${h}</span>
        </div>
        <p class="macro-strip-empty">${s(n("macroEmpty"))}</p>
      </div>`;return}const g=r.map(y=>Tl(y,{todayEt:i,nextId:o,timeZone:a})),f=`<div class="index-marquee-group">${g.join("")}</div>`,v=`<div class="index-marquee-group index-marquee-group--clone" aria-hidden="true" inert>${g.join("").replace(/<a /g,'<a tabindex="-1" ')}</div>`;e.innerHTML=`
    <div class="macro-strip" role="region" aria-label="${s(n("macroTitle"))}">
      <div class="macro-strip-side">
        <span class="macro-strip-label">${s(n("macroTitle"))}</span>
        <span class="macro-strip-meta" title="${p}">${h}</span>
      </div>
      <div class="index-strip index-strip--marquee macro-strip-marquee">
        <div class="index-marquee" tabindex="0">
          <div class="index-marquee-track">
            ${f}
            ${v}
          </div>
        </div>
      </div>
    </div>`,wl(e)}function xl(){return'<div id="us-macro-strip" class="us-macro-strip-host" aria-live="polite"></div>'}async function Ll(e=!1){const t=e?`${mn}?t=${Date.now()}`:mn,a=await fetch(t,{cache:e?"no-store":"default"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}async function Cl(e="#us-macro-strip"){const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1};const a=async r=>{try{const o=await Ll(r);return Pl(t,o),{ok:!0,data:o}}catch(o){return t.innerHTML=`
        <div class="macro-strip macro-strip--error" role="status">
          <div class="macro-strip-side">
            <span class="macro-strip-label">${s(n("macroTitle"))}</span>
          </div>
          <p class="macro-strip-empty">${s(n("macroLoadError",{msg:o.message||String(o)}))}</p>
        </div>`,{ok:!1,error:o}}},i=await a(!1);return Ke&&(window.clearInterval(Ke),Ke=null),Ke=window.setInterval(()=>{a(!0)},fl),i}const yn="./data/tw-macro-calendar.json",jl=900*1e3,Al=2160*60*1e3;function zl(e=new Date){try{const t=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Taipei",weekday:"short"}).format(e);return t==="Sat"||t==="Sun"}catch{return!1}}let Xe=null;function ql(e){const t=e!=null&&e.eventKey?`twMacroEvent_${e.eventKey}`:null;if(t){const a=n(t,"");if(a&&a!==t)return a}return(e==null?void 0:e.shortName)||(e==null?void 0:e.eventName)||"—"}function Dl(e,t){const a=new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(e),i=r=>{var o;return(o=a.find(l=>l.type===r))==null?void 0:o.value};return`${i("year")}-${i("month")}-${i("day")}`}function El(e,t){try{const a=new Date(e),i=a.toLocaleDateString(A(),{timeZone:t,month:"numeric",day:"numeric",weekday:"short"}),r=a.toLocaleTimeString(A(),{timeZone:t,hour:"2-digit",minute:"2-digit",hour12:!1});return{datePart:i,timePart:r}}catch{return{datePart:"—",timePart:""}}}function Ml(e){try{return new Date(e).toLocaleString(A(),{timeZone:"Asia/Taipei",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return e||"—"}}function Nl(e,t){let a=null;for(const i of e)if(i.dayTw>=t){a=i.id;break}return a}function Rl(e,{todayTw:t,nextId:a,timeZone:i}){const r=s(ql(e)),{datePart:o,timePart:l}=El(e.scheduledAt,i),c=e.dayTw===t,u=e.id===a,d=e.dayTw<t,p=["macro-chip",e.highImpact||e.importance==="high"?"macro-chip--high":"",c?"macro-chip--today":"",u&&!c?"macro-chip--next":"",d?"macro-chip--past":""].filter(Boolean).join(" "),h=[];c?h.push(`<span class="macro-chip-tag">${s(n("macroToday"))}</span>`):u?h.push(`<span class="macro-chip-tag macro-chip-tag--next">${s(n("macroNext"))}</span>`):d&&h.push(`<span class="macro-chip-tag macro-chip-tag--past">${s(n("macroPast"))}</span>`),(e.highImpact||e.importance==="high")&&h.push(`<span class="macro-chip-tag macro-chip-tag--high">${s(n("macroHighImpact"))}</span>`);const g=[e.eventName,e.periodLabel,`${e.dayTw} ${l} 台北`,e.officialUrl?"↗ official":null].filter(Boolean).join(" · "),v=`
      <span class="macro-chip-when">${l?`${s(o)} ${s(l)}`:s(o)}</span>
      <span class="macro-chip-name">${r}</span>
      ${h.length?`<span class="macro-chip-tags">${h.join("")}</span>`:""}`,y=typeof e.officialUrl=="string"&&/^https?:\/\//i.test(e.officialUrl)?e.officialUrl:null;return y?`
    <a class="${p}" href="${s(y)}" target="_blank" rel="noopener noreferrer"
       title="${s(g)}" data-event-id="${s(e.id)}">${v}
    </a>`:`
    <span class="${p}" title="${s(g)}" data-event-id="${s(e.id)}">${v}
    </span>`}function Ol(e){const t=e.querySelector(".index-marquee");if(!t||t.dataset.marqueeBound==="1")return;t.dataset.marqueeBound="1";const a=()=>t.classList.add("is-paused"),i=()=>t.classList.remove("is-paused");t.addEventListener("pointerdown",a),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("pointerleave",i),t.addEventListener("touchstart",a,{passive:!0}),t.addEventListener("touchend",i,{passive:!0}),t.addEventListener("touchcancel",i,{passive:!0})}function Bl(e,t){if(!e)return;const a=(t==null?void 0:t.timezone)||"Asia/Taipei",i=Dl(new Date,a),r=Array.isArray(t==null?void 0:t.events)?t.events:[],o=Nl(r,i),l=(t==null?void 0:t.asOf)||null,c=l?Date.now()-Date.parse(l):NaN,u=!!(t!=null&&t.stale)||!Number.isNaN(c)&&c>Al&&!zl(),d=[n("twMacroTz")];l&&d.push(`${n("macroAsOf")} ${Ml(l)}`);const p=s(u?[...d,n("macroStale")].join(" · "):d.join(" · "));let h=d.map(y=>`<span class="macro-meta-line">${s(y)}</span>`).join("");if(u&&(h+=`<span class="macro-meta-line macro-meta-stale">${s(n("macroStale"))}</span>`),!r.length){e.innerHTML=`
      <div class="macro-strip" role="region" aria-label="${s(n("twMacroTitle"))}">
        <div class="macro-strip-side">
          <span class="macro-strip-label">${s(n("twMacroTitle"))}</span>
          <span class="macro-strip-meta" title="${p}">${h}</span>
        </div>
        <p class="macro-strip-empty">${s(n("twMacroEmpty"))}</p>
      </div>`;return}const g=r.map(y=>Rl(y,{todayTw:i,nextId:o,timeZone:a})),f=`<div class="index-marquee-group">${g.join("")}</div>`,v=`<div class="index-marquee-group index-marquee-group--clone" aria-hidden="true" inert>${g.join("").replace(/<a /g,'<a tabindex="-1" ')}</div>`;e.innerHTML=`
    <div class="macro-strip" role="region" aria-label="${s(n("twMacroTitle"))}">
      <div class="macro-strip-side">
        <span class="macro-strip-label">${s(n("twMacroTitle"))}</span>
        <span class="macro-strip-meta" title="${p}">${h}</span>
      </div>
      <div class="index-strip index-strip--marquee macro-strip-marquee">
        <div class="index-marquee" tabindex="0">
          <div class="index-marquee-track">
            ${f}
            ${v}
          </div>
        </div>
      </div>
    </div>`,Ol(e)}function Hl(){return'<div id="tw-macro-strip" class="tw-macro-strip-host" aria-live="polite"></div>'}async function Ul(e=!1){const t=e?`${yn}?t=${Date.now()}`:yn,a=await fetch(t,{cache:e?"no-store":"default"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}async function _l(e="#tw-macro-strip"){const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1};const a=async r=>{try{const o=await Ul(r);return Bl(t,o),{ok:!0,data:o}}catch(o){return t.innerHTML=`
        <div class="macro-strip macro-strip--error" role="status">
          <div class="macro-strip-side">
            <span class="macro-strip-label">${s(n("twMacroTitle"))}</span>
          </div>
          <p class="macro-strip-empty">${s(n("twMacroLoadError",{msg:o.message||String(o)}))}</p>
        </div>`,{ok:!1,error:o}}},i=await a(!1);return Xe&&(window.clearInterval(Xe),Xe=null),Xe=window.setInterval(()=>{a(!0)},jl),i}const Il="https://www.youtube.com/watch?v=7n-e5pe6z4U",Wl=[1,2,3,4,5,6,7,8,9,10],Fl=[1,2,3,4,5,6],Vl=[1,2,3,4],Gl=[1,2,3];function Yl(){return`
    <div class="gz-badges" role="list">
      <span class="gz-badge gz-badge-candidate" role="listitem">${s(n("godzillaBadgeCandidate"))}</span>
      <span class="gz-badge gz-badge-watch" role="listitem">${s(n("godzillaBadgeWatch"))}</span>
      <span class="gz-badge gz-badge-us" role="listitem">${s(n("godzillaUsFocus"))}</span>
      <span class="gz-badge gz-badge-self" role="listitem">${s(n("godzillaSelfReport"))}</span>
      <span class="gz-badge gz-badge-listened" role="listitem">${s(n("godzillaListenedBadge"))}</span>
    </div>`}function Jl(){return Wl.map(e=>{const t=n(`godzillaThesis${e}Title`),a=n(`godzillaThesis${e}Body`);return`
      <article class="gz-card" data-thesis="${e}">
        <div class="gz-card-num" aria-hidden="true">${e}</div>
        <div class="gz-card-body">
          <h3 class="gz-card-title">${s(t)}</h3>
          <p class="gz-card-text">${s(a)}</p>
        </div>
      </article>`}).join("")}function Zl(){return`
    <ul class="gz-check-list">
      ${Fl.map(e=>`<li class="gz-check-item">
          <span class="gz-check-mark" aria-hidden="true">✓</span>
          <span>${s(n(`godzillaCheck${e}`))}</span>
        </li>`).join("")}
    </ul>`}function Kl(){return`
    <ul class="gz-bullet-list">
      ${Vl.map(e=>`<li>${s(n(`godzillaOpt${e}`))}</li>`).join("")}
    </ul>`}function Xl(){return`
    <ul class="gz-bullet-list">
      ${Gl.map(e=>`<li>${s(n(`godzillaRsu${e}`))}</li>`).join("")}
    </ul>`}function Ql(e){e.innerHTML=`
    <section class="gz-hero" aria-label="${s(n("godzillaHeroLabel"))}">
      <div class="gz-hero-main">
        <h3 class="gz-hero-kicker">${s(n("godzillaKicker"))}</h3>
        <p class="gz-hero-tagline">${s(n("godzillaTagline"))}</p>
        ${Yl()}
        <p class="gz-source">
          <span class="gz-source-label">${s(n("godzillaSourceLabel"))}</span>
          <a class="gz-yt" href="${Il}" target="_blank" rel="noopener noreferrer">${s(n("godzillaYoutube"))}</a>
          <span class="gz-source-cite">· ${s(n("godzillaSourceCite"))}</span>
        </p>
      </div>
    </section>


    <section class="gz-panel gz-listened" aria-label="${s(n("godzillaStockTitle"))}">
      <h3 class="gz-h3">${s(n("godzillaStockTitle"))}</h3>
      <p class="gz-panel-lead">${s(n("godzillaStockLead"))}</p>
      <ul class="gz-bullet-list gz-stock-list">
        ${[1,2,3,4,5,6].map(t=>`<li>${s(n(`godzillaStock${t}`))}</li>`).join("")}
      </ul>
      <p class="gz-source-note">${s(n("godzillaStockNote"))}</p>
    </section>

    <section class="gz-panel" aria-label="${s(n("godzillaThesesTitle"))}">
      <h3 class="gz-h3">${s(n("godzillaThesesTitle"))}</h3>
      <p class="gz-panel-lead">${s(n("godzillaThesesLead"))}</p>
      <div class="gz-thesis-grid">
        ${Jl()}
      </div>
    </section>

    <section class="gz-panel" aria-label="${s(n("godzillaChecklistTitle"))}">
      <h3 class="gz-h3">${s(n("godzillaChecklistTitle"))}</h3>
      <p class="gz-panel-lead">${s(n("godzillaChecklistLead"))}</p>
      ${Zl()}
    </section>

    <div class="gz-two-col">
      <section class="gz-panel" aria-label="${s(n("godzillaOptionsTitle"))}">
        <h3 class="gz-h3">${s(n("godzillaOptionsTitle"))}</h3>
        <p class="gz-panel-lead">${s(n("godzillaOptionsLead"))}</p>
        ${Kl()}
      </section>
      <section class="gz-panel" aria-label="${s(n("godzillaRsuTitle"))}">
        <h3 class="gz-h3">${s(n("godzillaRsuTitle"))}</h3>
        <p class="gz-panel-lead">${s(n("godzillaRsuLead"))}</p>
        ${Xl()}
      </section>
    </div>

    <section class="gz-panel gz-tw" aria-label="${s(n("godzillaTwTitle"))}">
      <h3 class="gz-h3">${s(n("godzillaTwTitle"))}</h3>
      <p class="gz-panel-lead">${s(n("godzillaTwLead"))}</p>
      <p class="gz-tw-body">${s(n("godzillaTwBody"))}</p>
    </section>

    <aside class="gz-gate" role="note">
      <strong class="gz-gate-title">${s(n("godzillaGateNote"))}</strong>
      <p class="gz-gate-detail">${s(n("godzillaGateDetail"))}</p>
    </aside>
  `}function eo(e="#gz-root"){const t=typeof e=="string"?document.querySelector(e):e;return t?(Ql(t),{ok:!0}):{ok:!1}}const ze={id:"Xn1EsFe7snQ",watchUrl:"https://www.youtube.com/watch?v=Xn1EsFe7snQ",thumbUrl:"https://i.ytimg.com/vi/Xn1EsFe7snQ/hqdefault.jpg"},to="https://ecorner.stanford.edu",ao=[1,2,3,4,5];function no(){return`
    <div class="jh-badges" role="list">
      <span class="jh-badge jh-badge-candidate" role="listitem">${s(n("godzillaBadgeCandidate"))}</span>
      <span class="jh-badge jh-badge-watch" role="listitem">${s(n("godzillaBadgeWatch"))}</span>
      <span class="jh-badge jh-badge-us" role="listitem">${s(n("jensenUsFocus"))}</span>
      <span class="jh-badge jh-badge-talk" role="listitem">${s(n("jensenTalkBadge"))}</span>
      <span class="jh-badge jh-badge-listened" role="listitem">${s(n("jensenListenedBadge"))}</span>
    </div>`}function so(){return ao.map(e=>{const t=n(`jensenH${e}Title`),a=n(`jensenH${e}Body`);return`
      <article class="jh-card" data-highlight="${e}">
        <div class="jh-card-num" aria-hidden="true">${e}</div>
        <div class="jh-card-body">
          <h4 class="jh-card-title">${s(t)}</h4>
          <p class="jh-card-text">${s(a)}</p>
        </div>
      </article>`}).join("")}function io(){const e=n("jensenEmbedTitle");return`
    <div class="jh-yt-card" data-yt-id="${s(ze.id)}" data-embed-allowed="false">
      <a class="jh-yt-card-media" href="${ze.watchUrl}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
        <img
          class="jh-yt-card-thumb"
          src="${ze.thumbUrl}"
          alt=""
          width="480"
          height="360"
          loading="lazy"
          decoding="async"
        />
        <span class="jh-yt-card-play" aria-hidden="true"></span>
      </a>
      <div class="jh-yt-card-body">
        <p class="jh-yt-card-kicker">${s(n("jensenYoutube"))}</p>
        <h4 class="jh-yt-card-title">${s(e)}</h4>
        <p class="jh-yt-card-note">${s(n("jensenEmbedBlockedNote"))}</p>
        <a
          class="jh-yt-card-cta"
          href="${ze.watchUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >${s(n("jensenWatchCta"))}</a>
      </div>
    </div>`}function ro(){return io()}function lo(e){e.innerHTML=`
    <section class="jh-hero" aria-label="${s(n("jensenHeroLabel"))}">
      <div class="jh-hero-main">
        <h3 class="jh-hero-kicker">${s(n("jensenKicker"))}</h3>
        <p class="jh-hero-tagline">${s(n("jensenTagline"))}</p>
        ${no()}
        <p class="jh-meta">${s(n("jensenMeta"))}</p>
        <p class="jh-source">
          <span class="jh-source-label">${s(n("godzillaSourceLabel"))}</span>
          <a class="jh-yt" href="${ze.watchUrl}" target="_blank" rel="noopener noreferrer">${s(n("jensenYoutube"))}</a>
          <span class="jh-source-cite">· ${s(n("jensenSourceCite"))}</span>
        </p>
        <p class="jh-source jh-source-alt">
          <a class="jh-yt" href="${to}" target="_blank" rel="noopener noreferrer">${s(n("jensenEcorner"))}</a>
        </p>
      </div>
    </section>

    ${ro()}


    <section class="jh-panel jh-listened" aria-label="${s(n("jensenStockTitle"))}">
      <h3 class="jh-h3">${s(n("jensenStockTitle"))}</h3>
      <p class="jh-panel-lead">${s(n("jensenStockLead"))}</p>
      <ul class="jh-bullet-list jh-stock-list">
        ${[1,2,3,4,5,6].map(t=>`<li>${s(n(`jensenStock${t}`))}</li>`).join("")}
      </ul>
      <p class="jh-source-note">${s(n("jensenStockNote"))}</p>
    </section>

    <section class="jh-panel" aria-label="${s(n("jensenHighlightsTitle"))}">
      <h3 class="jh-h3">${s(n("jensenHighlightsTitle"))}</h3>
      <p class="jh-panel-lead">${s(n("jensenHighlightsLead"))}</p>
      <div class="jh-highlight-grid">
        ${so()}
      </div>
    </section>

    <section class="jh-panel jh-tw" aria-label="${s(n("jensenTwTitle"))}">
      <h3 class="jh-h3">${s(n("jensenTwTitle"))}</h3>
      <p class="jh-panel-lead">${s(n("jensenTwLead"))}</p>
      <p class="jh-tw-body">${s(n("jensenTwBody"))}</p>
    </section>

    <aside class="jh-gate" role="note">
      <strong class="jh-gate-title">${s(n("jensenGateNote"))}</strong>
      <p class="jh-gate-detail">${s(n("jensenGateDetail"))}</p>
    </aside>
  `}function oo(e="#jh-root"){const t=typeof e=="string"?document.querySelector(e):e;return t?(lo(t),{ok:!0}):{ok:!1}}const co="./data/gooaye-episodes.json",Ee=25,uo="#research/podcast",vn="https://podcasts.apple.com/tw/podcast/gooaye-%E8%82%A1%E7%99%8C/id1500839292";let Qe=null,Pe=null,pt=Ee,Ct="";async function po(){return Qe||Pe||(Pe=(async()=>{const e=await fetch(co,{cache:"no-cache"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return Qe=await e.json(),Qe})().catch(e=>{throw Pe=null,e}),Pe)}function ho(e){if(!e)return"";try{const t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{timeZone:"Asia/Taipei",year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(t)}catch{return e}}function go(e){return(e==null?void 0:e.notesQuality)==="listened"&&Array.isArray(e.stockAnalysis)&&e.stockAnalysis.length>0}function fo(e){const t=(e==null?void 0:e.episodes)||[],a=Ct.trim().toLowerCase();return a?t.filter(i=>[i.title,i.subtitle,i.ep!=null?`ep${i.ep}`:"",i.ep!=null?String(i.ep):"",...i.stockAnalysis||[],...i.keyPoints||[],...i.rssTeaser||[]].filter(Boolean).join(`
`).toLowerCase().includes(a)):t}function mo(e){const t=go(e),a=e.ep!=null?`<span class="gy-ep-num">EP${s(String(e.ep))}</span>`:"",i=e.pubDateTw?`<time class="gy-ep-date" datetime="${s(e.pubDateIso||e.pubDateTw)}">${s(e.pubDateTw)}</time>`:"",r=t?`<span class="gy-ep-badge gy-ep-badge-listened">${s(n("gooayeBadgeListened"))}</span>`:`<span class="gy-ep-badge gy-ep-badge-rss">${s(n("gooayeBadgeRssOnly"))}</span>`,o=e.title||(e.ep!=null?`EP${e.ep}`:n("gooayeUntitled"));let l="";if(t){const u=(e.stockAnalysis||[]).filter(Boolean);l+=`<p class="gy-ep-kicker gy-ep-kicker-stock">${s(n("gooayeStockAnalysis"))}</p>`,l+=`<ul class="gy-ep-points gy-ep-stock">${u.map(p=>`<li>${s(p)}</li>`).join("")}</ul>`;const d=(e.rssTeaser||e.keyPoints||[]).filter(Boolean);if(d.length&&(l+=`<details class="gy-ep-rss-details"><summary>${s(n("gooayeRssTeaserToggle"))}</summary>`,l+=`<ul class="gy-ep-points gy-ep-rss">${d.map(p=>`<li>${s(p)}</li>`).join("")}</ul></details>`),e.listenedAt||e.transcriptSource){const p=[];e.listenedAt&&p.push(n("gooayeListenedAt",{date:String(e.listenedAt).slice(0,16).replace("T"," ")})),e.transcriptSource&&p.push(String(e.transcriptSource)),l+=`<p class="gy-ep-source-note">${s(p.join(" · "))}</p>`}}else{const u=(e.keyPoints||[]).filter(Boolean),d=e.notesQuality==="teaser"&&u.length>0&&u.length<=2;l+=`<p class="gy-ep-kicker">${s(n(d?"gooayeTeaserKicker":"gooayeKeyPoints"))}</p>`,u.length?l+=`<ul class="gy-ep-points">${u.map(h=>`<li>${s(h)}</li>`).join("")}</ul>`:l+=`<p class="gy-ep-empty">${s(n("gooayeNotesThin"))}</p>`;const p=e.notesQuality==="teaser"||e.notesQuality==="title-only"||!u.length?`<p class="gy-ep-source-note">${s(n("gooayeTeaserNote"))}</p>`:`<p class="gy-ep-source-note">${s(n("gooayeRssOnlyNote"))}</p>`;l+=p}const c=e.link?`<a class="gy-ep-link" href="${s(e.link)}" target="_blank" rel="noopener noreferrer">${s(n("gooayeListen"))}</a>`:"";return`
    <article class="gy-ep${t?" gy-ep-listened":" gy-ep-rss-only"}" data-ep="${s(String(e.ep??""))}" data-quality="${s(t?"listened":"rss-only")}">
      <header class="gy-ep-head">
        <div class="gy-ep-meta">${a}${r}${i}</div>
        <h4 class="gy-ep-title">${s(o)}</h4>
      </header>
      <div class="gy-ep-body">
        ${l}
        <div class="gy-ep-actions">${c}</div>
      </div>
    </article>`}function jt(e,t,{error:a}={}){var h;if(a){e.innerHTML=`
      <div class="gy-error" role="alert">
        <p>${s(n("gooayeLoadError",{msg:String(a.message||a)}))}</p>
        <a class="pc-link pc-link-ext" href="${vn}" target="_blank" rel="noopener noreferrer">${s(n("podcastsGooayeApple"))}</a>
      </div>`;return}const i=fo(t),r=(t.episodes||[]).length,o=i.slice(0,pt),l=Math.max(0,i.length-o.length),c=ho(t.asOf),u=t.counts||{};e.innerHTML=`
    <div class="gy-toolbar">
      <div class="gy-toolbar-stats" aria-live="polite">
        <span class="gy-stat">${s(n("gooayeEpisodeCount",{n:String(r)}))}</span>
        ${u.listened?`<span class="gy-stat gy-stat-listened">${s(n("gooayeListenedCount",{n:String(u.listened)}))}</span>`:""}
        ${c?`<span class="gy-asof">${s(n("gooayeAsOf",{date:c}))}</span>`:""}
        ${u.notesEmpty?`<span class="gy-stat-muted">${s(n("gooayeEmptyCount",{n:String(u.notesEmpty)}))}</span>`:""}
      </div>
      <label class="gy-search">
        <span class="gy-search-label">${s(n("gooayeSearchLabel"))}</span>
        <input type="search" class="gy-search-input" data-gy-search
          placeholder="${s(n("gooayeSearchPlaceholder"))}"
          value="${s(Ct)}" autocomplete="off" />
      </label>
    </div>

    <p class="gy-source-line">
      ${s(n("gooayeSourceLine"))}
      <a class="pc-link pc-link-ext" href="${s(((h=t.show)==null?void 0:h.feedUrl)||"")}" target="_blank" rel="noopener noreferrer">SoundOn RSS</a>
      ·
      <a class="pc-link pc-link-ext" href="${vn}" target="_blank" rel="noopener noreferrer">${s(n("podcastsGooayeApple"))}</a>
      ·
      <a class="pc-link" href="${uo}">${s(n("podcastsGotoResearch"))}</a>
    </p>

    <div class="gy-list">
      ${o.length?o.map(mo).join(""):`<p class="gy-empty">${s(n("gooayeNoResults"))}</p>`}
    </div>

    <div class="gy-pager">
      ${l>0?`<button type="button" class="gy-load-more" data-gy-more>
              ${s(n("gooayeLoadMore",{n:String(Math.min(Ee,l)),left:String(l)}))}
            </button>`:i.length?`<p class="gy-pager-done">${s(n("gooayeShowingAll",{n:String(i.length)}))}</p>`:""}
    </div>`;const d=e.querySelector("[data-gy-search]");if(d){let g=null;d.addEventListener("input",()=>{clearTimeout(g),g=setTimeout(()=>{Ct=d.value||"",pt=Ee,jt(e,t)},180)})}const p=e.querySelector("[data-gy-more]");p&&p.addEventListener("click",()=>{pt+=Ee,jt(e,t)})}function yo(){return`
    <article class="pc-card pc-card-gooaye" id="podcast-gooaye" data-podcast="gooaye">
      <header class="pc-card-head pc-card-head-gooaye">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-library">${s(n("gooayeLibraryBadge"))}</span>
          <span class="pc-card-badge pc-badge-tw">${s(n("podcastsGooayeMarket"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${s(n("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${s(n("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${s(n("podcastsGooayeTitle"))}</h3>
        <p class="pc-card-blurb">${s(n("podcastsGooayeLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="gy-disclaimer" role="note">${s(n("gooayeDisclaimer"))}</p>
        <div id="gy-root" class="gy-root" aria-busy="true">
          <p class="gy-loading">${s(n("gooayeLoading"))}</p>
        </div>
      </div>
    </article>`}function vo(){return yo()}async function $o(e="#gy-root"){var a;const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1,reason:"missing-root"};pt=Ee,Ct="";try{const i=await po();return t.setAttribute("aria-busy","false"),jt(t,i),{ok:!0,count:((a=i.episodes)==null?void 0:a.length)||0}}catch(i){return t.setAttribute("aria-busy","false"),jt(t,null,{error:i}),{ok:!1,reason:String((i==null?void 0:i.message)||i)}}}const bo="./data/xiaojun-episodes.json",Me=25,ko="#research/podcast",$n="https://podcasts.apple.com/tw/podcast/%E5%BC%A0%E5%B0%8F%E7%8F%BAj%C3%B9n-%E5%95%86%E4%B8%9A%E8%AE%BF%E8%B0%88%E5%BD%95/id1634356920";let et=null,xe=null,ht=Me,At="";async function So(){return et||xe||(xe=(async()=>{const e=await fetch(bo,{cache:"no-cache"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return et=await e.json(),et})().catch(e=>{throw xe=null,e}),xe)}function To(e){if(!e)return"";try{const t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{timeZone:"Asia/Taipei",year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(t)}catch{return e}}function wo(e){return(e==null?void 0:e.notesQuality)==="listened"&&Array.isArray(e.stockAnalysis)&&e.stockAnalysis.length>0}function Po(e){const t=(e==null?void 0:e.episodes)||[],a=At.trim().toLowerCase();return a?t.filter(i=>[i.title,i.subtitle,i.ep!=null?`ep${i.ep}`:"",i.ep!=null?String(i.ep):"",...i.stockAnalysis||[],...i.keyPoints||[],...i.rssTeaser||[]].filter(Boolean).join(`
`).toLowerCase().includes(a)):t}function xo(e){const t=wo(e),a=e.ep!=null?`<span class="xj-ep-num">EP${s(String(e.ep))}</span>`:"",i=e.pubDateTw?`<time class="xj-ep-date" datetime="${s(e.pubDateIso||e.pubDateTw)}">${s(e.pubDateTw)}</time>`:"",r=t?`<span class="xj-ep-badge xj-ep-badge-listened">${s(n("xiaojunBadgeListened"))}</span>`:`<span class="xj-ep-badge xj-ep-badge-rss">${s(n("xiaojunBadgeRssOnly"))}</span>`,o=e.title||(e.ep!=null?`EP${e.ep}`:n("xiaojunUntitled"));let l="";if(t){const u=(e.stockAnalysis||[]).filter(Boolean);l+=`<p class="xj-ep-kicker xj-ep-kicker-stock">${s(n("xiaojunStockAnalysis"))}</p>`,l+=`<ul class="xj-ep-points xj-ep-stock">${u.map(p=>`<li>${s(p)}</li>`).join("")}</ul>`;const d=(e.rssTeaser||e.keyPoints||[]).filter(Boolean);if(d.length&&(l+=`<details class="xj-ep-rss-details"><summary>${s(n("xiaojunRssTeaserToggle"))}</summary>`,l+=`<ul class="xj-ep-points xj-ep-rss">${d.map(p=>`<li>${s(p)}</li>`).join("")}</ul></details>`),e.listenedAt||e.transcriptSource){const p=[];e.listenedAt&&p.push(n("xiaojunListenedAt",{date:String(e.listenedAt).slice(0,16).replace("T"," ")})),e.transcriptSource&&p.push(String(e.transcriptSource)),l+=`<p class="xj-ep-source-note">${s(p.join(" · "))}</p>`}}else{const u=(e.keyPoints||[]).filter(Boolean);l+=`<p class="xj-ep-kicker">${s(n("xiaojunKeyPoints"))}</p>`,u.length?l+=`<ul class="xj-ep-points">${u.map(p=>`<li>${s(p)}</li>`).join("")}</ul>`:l+=`<p class="xj-ep-empty">${s(n("xiaojunNotesThin"))}</p>`;const d=e.notesQuality==="teaser"||e.notesQuality==="title-only"||!u.length?`<p class="xj-ep-source-note">${s(n("xiaojunTeaserNote"))}</p>`:`<p class="xj-ep-source-note">${s(n("xiaojunRssOnlyNote"))}</p>`;l+=d}const c=e.link?`<a class="xj-ep-link" href="${s(e.link)}" target="_blank" rel="noopener noreferrer">${s(n("xiaojunListen"))}</a>`:"";return`
    <article class="xj-ep${t?" xj-ep-listened":" xj-ep-rss-only"}" data-ep="${s(String(e.ep??""))}" data-quality="${s(t?"listened":"rss-only")}">
      <header class="xj-ep-head">
        <div class="xj-ep-meta">${a}${r}${i}</div>
        <h4 class="xj-ep-title">${s(o)}</h4>
      </header>
      <div class="xj-ep-body">
        ${l}
        <div class="xj-ep-actions">${c}</div>
      </div>
    </article>`}function zt(e,t,{error:a}={}){var h;if(a){e.innerHTML=`
      <div class="xj-error" role="alert">
        <p>${s(n("xiaojunLoadError",{msg:String(a.message||a)}))}</p>
        <a class="pc-link pc-link-ext" href="${$n}" target="_blank" rel="noopener noreferrer">${s(n("podcastsXiaojunApple"))}</a>
      </div>`;return}const i=Po(t),r=(t.episodes||[]).length,o=i.slice(0,ht),l=Math.max(0,i.length-o.length),c=To(t.asOf),u=t.counts||{};e.innerHTML=`
    <div class="xj-toolbar">
      <div class="xj-toolbar-stats" aria-live="polite">
        <span class="xj-stat">${s(n("xiaojunEpisodeCount",{n:String(r)}))}</span>
        ${u.listened?`<span class="xj-stat xj-stat-listened">${s(n("xiaojunListenedCount",{n:String(u.listened)}))}</span>`:""}
        ${c?`<span class="xj-asof">${s(n("xiaojunAsOf",{date:c}))}</span>`:""}
        ${u.notesEmpty?`<span class="xj-stat-muted">${s(n("xiaojunEmptyCount",{n:String(u.notesEmpty)}))}</span>`:""}
      </div>
      <label class="xj-search">
        <span class="xj-search-label">${s(n("xiaojunSearchLabel"))}</span>
        <input type="search" class="xj-search-input" data-xj-search
          placeholder="${s(n("xiaojunSearchPlaceholder"))}"
          value="${s(At)}" autocomplete="off" />
      </label>
    </div>

    <p class="xj-source-line">
      ${s(n("xiaojunSourceLine"))}
      <a class="pc-link pc-link-ext" href="${s(((h=t.show)==null?void 0:h.feedUrl)||"")}" target="_blank" rel="noopener noreferrer">SoundOn RSS</a>
      ·
      <a class="pc-link pc-link-ext" href="${$n}" target="_blank" rel="noopener noreferrer">${s(n("podcastsXiaojunApple"))}</a>
      ·
      <a class="pc-link" href="${ko}">${s(n("podcastsGotoResearch"))}</a>
    </p>

    <div class="xj-list">
      ${o.length?o.map(xo).join(""):`<p class="xj-empty">${s(n("xiaojunNoResults"))}</p>`}
    </div>

    <div class="xj-pager">
      ${l>0?`<button type="button" class="xj-load-more" data-xj-more>
              ${s(n("xiaojunLoadMore",{n:String(Math.min(Me,l)),left:String(l)}))}
            </button>`:i.length?`<p class="xj-pager-done">${s(n("xiaojunShowingAll",{n:String(i.length)}))}</p>`:""}
    </div>`;const d=e.querySelector("[data-xj-search]");if(d){let g=null;d.addEventListener("input",()=>{clearTimeout(g),g=setTimeout(()=>{At=d.value||"",ht=Me,zt(e,t)},180)})}const p=e.querySelector("[data-xj-more]");p&&p.addEventListener("click",()=>{ht+=Me,zt(e,t)})}function Lo(){return`
    <article class="pc-card pc-card-xiaojun" id="podcast-xiaojun" data-podcast="xiaojun">
      <header class="pc-card-head pc-card-head-xiaojun">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-library">${s(n("xiaojunLibraryBadge"))}</span>
          <span class="pc-card-badge pc-badge-cn">${s(n("podcastsXiaojunMarket"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${s(n("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${s(n("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${s(n("podcastsXiaojunTitle"))}</h3>
        <p class="pc-card-blurb">${s(n("podcastsXiaojunLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="xj-disclaimer" role="note">${s(n("xiaojunDisclaimer"))}</p>
        <div id="xj-root" class="xj-root" aria-busy="true">
          <p class="xj-loading">${s(n("xiaojunLoading"))}</p>
        </div>
      </div>
    </article>`}function Co(){return Lo()}async function jo(e="#xj-root"){var a;const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1,reason:"missing-root"};ht=Me,At="";try{const i=await So();return t.setAttribute("aria-busy","false"),zt(t,i),{ok:!0,count:((a=i.episodes)==null?void 0:a.length)||0}}catch(i){return t.setAttribute("aria-busy","false"),zt(t,null,{error:i}),{ok:!1,reason:String((i==null?void 0:i.message)||i)}}}const Ao="./data/whynottv-episodes.json",Ne=25,zo="#research/podcast",bn="https://podcasts.apple.com/tw/podcast/whynottv-podcast/id1824936911";let tt=null,Le=null,gt=Ne,qt="";async function qo(){return tt||Le||(Le=(async()=>{const e=await fetch(Ao,{cache:"no-cache"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return tt=await e.json(),tt})().catch(e=>{throw Le=null,e}),Le)}function Do(e){if(!e)return"";try{const t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{timeZone:"Asia/Taipei",year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(t)}catch{return e}}function Eo(e){return(e==null?void 0:e.notesQuality)==="listened"&&Array.isArray(e.stockAnalysis)&&e.stockAnalysis.length>0}function Mo(e){const t=(e==null?void 0:e.episodes)||[],a=qt.trim().toLowerCase();return a?t.filter(i=>[i.title,i.subtitle,i.ep!=null?`ep${i.ep}`:"",i.ep!=null?String(i.ep):"",...i.stockAnalysis||[],...i.keyPoints||[],...i.rssTeaser||[]].filter(Boolean).join(`
`).toLowerCase().includes(a)):t}function No(e){const t=Eo(e),a=e.ep!=null?`<span class="wn-ep-num">EP${s(String(e.ep))}</span>`:"",i=e.pubDateTw?`<time class="wn-ep-date" datetime="${s(e.pubDateIso||e.pubDateTw)}">${s(e.pubDateTw)}</time>`:"",r=t?`<span class="wn-ep-badge wn-ep-badge-listened">${s(n("whynottvBadgeListened"))}</span>`:`<span class="wn-ep-badge wn-ep-badge-rss">${s(n("whynottvBadgeRssOnly"))}</span>`,o=e.title||(e.ep!=null?`EP${e.ep}`:n("whynottvUntitled"));let l="";if(t){const u=(e.stockAnalysis||[]).filter(Boolean);l+=`<p class="wn-ep-kicker wn-ep-kicker-stock">${s(n("whynottvStockAnalysis"))}</p>`,l+=`<ul class="wn-ep-points wn-ep-stock">${u.map(p=>`<li>${s(p)}</li>`).join("")}</ul>`;const d=(e.rssTeaser||e.keyPoints||[]).filter(Boolean);if(d.length&&(l+=`<details class="wn-ep-rss-details"><summary>${s(n("whynottvRssTeaserToggle"))}</summary>`,l+=`<ul class="wn-ep-points wn-ep-rss">${d.map(p=>`<li>${s(p)}</li>`).join("")}</ul></details>`),e.listenedAt||e.transcriptSource){const p=[];e.listenedAt&&p.push(n("whynottvListenedAt",{date:String(e.listenedAt).slice(0,16).replace("T"," ")})),e.transcriptSource&&p.push(String(e.transcriptSource)),l+=`<p class="wn-ep-source-note">${s(p.join(" · "))}</p>`}}else{const u=(e.keyPoints||[]).filter(Boolean);l+=`<p class="wn-ep-kicker">${s(n("whynottvKeyPoints"))}</p>`,u.length?l+=`<ul class="wn-ep-points">${u.map(p=>`<li>${s(p)}</li>`).join("")}</ul>`:l+=`<p class="wn-ep-empty">${s(n("whynottvNotesThin"))}</p>`;const d=e.notesQuality==="teaser"||e.notesQuality==="title-only"||!u.length?`<p class="wn-ep-source-note">${s(n("whynottvTeaserNote"))}</p>`:`<p class="wn-ep-source-note">${s(n("whynottvRssOnlyNote"))}</p>`;l+=d}const c=e.link?`<a class="wn-ep-link" href="${s(e.link)}" target="_blank" rel="noopener noreferrer">${s(n("whynottvListen"))}</a>`:"";return`
    <article class="wn-ep${t?" wn-ep-listened":" wn-ep-rss-only"}" data-ep="${s(String(e.ep??""))}" data-quality="${s(t?"listened":"rss-only")}">
      <header class="wn-ep-head">
        <div class="wn-ep-meta">${a}${r}${i}</div>
        <h4 class="wn-ep-title">${s(o)}</h4>
      </header>
      <div class="wn-ep-body">
        ${l}
        <div class="wn-ep-actions">${c}</div>
      </div>
    </article>`}function Dt(e,t,{error:a}={}){var h;if(a){e.innerHTML=`
      <div class="wn-error" role="alert">
        <p>${s(n("whynottvLoadError",{msg:String(a.message||a)}))}</p>
        <a class="pc-link pc-link-ext" href="${bn}" target="_blank" rel="noopener noreferrer">${s(n("podcastsWhynottvApple"))}</a>
      </div>`;return}const i=Mo(t),r=(t.episodes||[]).length,o=i.slice(0,gt),l=Math.max(0,i.length-o.length),c=Do(t.asOf),u=t.counts||{};e.innerHTML=`
    <div class="wn-toolbar">
      <div class="wn-toolbar-stats" aria-live="polite">
        <span class="wn-stat">${s(n("whynottvEpisodeCount",{n:String(r)}))}</span>
        ${u.listened?`<span class="wn-stat wn-stat-listened">${s(n("whynottvListenedCount",{n:String(u.listened)}))}</span>`:""}
        ${c?`<span class="wn-asof">${s(n("whynottvAsOf",{date:c}))}</span>`:""}
        ${u.notesEmpty?`<span class="wn-stat-muted">${s(n("whynottvEmptyCount",{n:String(u.notesEmpty)}))}</span>`:""}
      </div>
      <label class="wn-search">
        <span class="wn-search-label">${s(n("whynottvSearchLabel"))}</span>
        <input type="search" class="wn-search-input" data-wn-search
          placeholder="${s(n("whynottvSearchPlaceholder"))}"
          value="${s(qt)}" autocomplete="off" />
      </label>
    </div>

    <p class="wn-source-line">
      ${s(n("whynottvSourceLine"))}
      <a class="pc-link pc-link-ext" href="${s(((h=t.show)==null?void 0:h.feedUrl)||"")}" target="_blank" rel="noopener noreferrer">SoundOn RSS</a>
      ·
      <a class="pc-link pc-link-ext" href="${bn}" target="_blank" rel="noopener noreferrer">${s(n("podcastsWhynottvApple"))}</a>
      ·
      <a class="pc-link" href="${zo}">${s(n("podcastsGotoResearch"))}</a>
    </p>

    <div class="wn-list">
      ${o.length?o.map(No).join(""):`<p class="wn-empty">${s(n("whynottvNoResults"))}</p>`}
    </div>

    <div class="wn-pager">
      ${l>0?`<button type="button" class="wn-load-more" data-wn-more>
              ${s(n("whynottvLoadMore",{n:String(Math.min(Ne,l)),left:String(l)}))}
            </button>`:i.length?`<p class="wn-pager-done">${s(n("whynottvShowingAll",{n:String(i.length)}))}</p>`:""}
    </div>`;const d=e.querySelector("[data-wn-search]");if(d){let g=null;d.addEventListener("input",()=>{clearTimeout(g),g=setTimeout(()=>{qt=d.value||"",gt=Ne,Dt(e,t)},180)})}const p=e.querySelector("[data-wn-more]");p&&p.addEventListener("click",()=>{gt+=Ne,Dt(e,t)})}function Ro(){return`
    <article class="pc-card pc-card-whynottv" id="podcast-whynottv" data-podcast="whynottv">
      <header class="pc-card-head pc-card-head-whynottv">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-library">${s(n("whynottvLibraryBadge"))}</span>
          <span class="pc-card-badge pc-badge-cn">${s(n("podcastsWhynottvMarket"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${s(n("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${s(n("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${s(n("podcastsWhynottvTitle"))}</h3>
        <p class="pc-card-blurb">${s(n("podcastsWhynottvLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="wn-disclaimer" role="note">${s(n("whynottvDisclaimer"))}</p>
        <div id="wn-root" class="wn-root" aria-busy="true">
          <p class="wn-loading">${s(n("whynottvLoading"))}</p>
        </div>
      </div>
    </article>`}function Oo(){return Ro()}async function Bo(e="#wn-root"){var a;const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1,reason:"missing-root"};gt=Ne,qt="";try{const i=await qo();return t.setAttribute("aria-busy","false"),Dt(t,i),{ok:!0,count:((a=i.episodes)==null?void 0:a.length)||0}}catch(i){return t.setAttribute("aria-busy","false"),Dt(t,null,{error:i}),{ok:!1,reason:String((i==null?void 0:i.message)||i)}}}const Ho="./data/zhang-junan-posts.json",de=25,kn="https://et220870.blogspot.com/",Uo="https://www.pttweb.cc/user/et220870";let at=null,Ce=null,be=de,Et="",pe="all",he="all";async function _o(){return at||Ce||(Ce=(async()=>{const e=await fetch(Ho,{cache:"no-cache"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return at=await e.json(),at})().catch(e=>{throw Ce=null,e}),Ce)}function Io(e){if(!e)return"";try{const t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{timeZone:"Asia/Taipei",year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(t)}catch{return e}}function Wo(e){if(!e)return"";try{const t=new Date(e);return Number.isNaN(t.getTime())?String(e).slice(0,10):new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(t)}catch{return String(e).slice(0,10)}}function Fo(e){return(e==null?void 0:e.analysisQuality)==="analyzed"&&Array.isArray(e.analysis)&&e.analysis.length>0}function Vo(e,t){const a=new Set;for(const i of e)t!=="all"&&i.source!==t||i.series&&a.add(i.series);return["all",...[...a].sort((i,r)=>i.localeCompare(r,"zh-Hant"))]}function Go(e){const t=(e==null?void 0:e.posts)||[],a=Et.trim().toLowerCase();return t.filter(i=>pe!=="all"&&i.source!==pe||he!=="all"&&i.series!==he?!1:a?[i.title,i.series,i.board,i.source,...i.analysis||[],i.commentSummary||""].filter(Boolean).join(`
`).toLowerCase().includes(a):!0)}function Yo(e){const t=Fo(e),a=Wo(e.publishedAt),i=a?`<time class="zj-ep-date" datetime="${s(e.publishedAt||a)}">${s(a)}</time>`:"",r=t?`<span class="zj-ep-badge zj-ep-badge-analyzed">${s(n("zhangJunanBadgeAnalyzed"))}</span>`:`<span class="zj-ep-badge zj-ep-badge-title">${s(n("zhangJunanBadgeTitleOnly"))}</span>`,o=e.source==="blog"?`<span class="zj-ep-badge">${s(n("zhangJunanSourceBlog"))}</span>`:`<span class="zj-ep-badge">${s(n("zhangJunanSourcePtt"))}</span>`,l=e.source==="ptt"&&e.board?`<span class="zj-ep-board">[${s(e.board)}]</span>`:"",c=e.series?`<span class="zj-ep-badge">${s(e.series)}</span>`:"";let u="";u+=`<p class="zj-ep-kicker zj-ep-kicker-stock">${s(n(t?"zhangJunanStockAnalysis":"zhangJunanKeyPoints"))}</p>`;const d=(e.analysis||[]).filter(Boolean);d.length?u+=`<ul class="zj-ep-points${t?" zj-ep-stock":""}">${d.map(g=>`<li>${s(g)}</li>`).join("")}</ul>`:u+=`<p class="zj-ep-empty">${s(n("zhangJunanNotesThin"))}</p>`,t||(u+=`<p class="zj-ep-source-note">${s(n("zhangJunanTitleOnlyNote"))}</p>`),e.commentSummary&&(u+=`<div class="zj-ep-comments"><div class="zj-ep-comments-label">${s(n("zhangJunanCommentSummary"))}</div><div>${s(e.commentSummary)}</div></div>`);const p=e.source==="blog"?n("zhangJunanOpenBlog"):n("zhangJunanOpenPtt"),h=e.url?`<a class="zj-ep-link" href="${s(e.url)}" target="_blank" rel="noopener noreferrer">${s(p)}</a>`:"";return`
    <article class="zj-ep${t?" zj-ep-listened":" zj-ep-rss-only"}" data-id="${s(e.id)}" data-quality="${s(t?"analyzed":"title-only")}">
      <header class="zj-ep-head">
        <div class="zj-ep-meta">${o}${c}${r}${i}</div>
        <h4 class="zj-ep-title">${l}${s(e.title||n("zhangJunanUntitled"))}</h4>
      </header>
      <div class="zj-ep-body">
        ${u}
        <div class="zj-ep-actions">${h}</div>
      </div>
    </article>`}function Se(e,t,{error:a}={}){var v;if(a){e.innerHTML=`
      <div class="zj-error" role="alert">
        <p>${s(n("zhangJunanLoadError",{msg:String(a.message||a)}))}</p>
        <a class="pc-link pc-link-ext" href="${kn}" target="_blank" rel="noopener noreferrer">${s(n("zhangJunanOpenBlog"))}</a>
      </div>`;return}const i=Go(t),r=(t.posts||[]).length,o=i.slice(0,be),l=Math.max(0,i.length-o.length),c=Io(t.asOf),u=t.counts||{},d=Vo(t.posts||[],pe),p=[{id:"all",label:n("zhangJunanFilterAll")},{id:"blog",label:n("zhangJunanFilterBlog")},{id:"ptt",label:n("zhangJunanFilterPtt")}].map(y=>`<button type="button" class="zj-subtab${pe===y.id?" is-active":""}" aria-pressed="${pe===y.id}" data-zj-source="${y.id}">${s(y.label)}</button>`).join(""),h=d.map(y=>{const w=y==="all"?n("zhangJunanFilterSeriesAll"):y;return`<button type="button" class="zj-series-tab${he===y?" is-active":""}" aria-pressed="${he===y}" data-zj-series="${s(y)}">${s(w)}</button>`}).join("");e.innerHTML=`
    <div class="zj-toolbar">
      <div class="zj-toolbar-stats" aria-live="polite">
        <span class="zj-stat">${s(n("zhangJunanPostCount",{n:String(r)}))}</span>
        ${u.analyzed?`<span class="zj-stat zj-stat-listened">${s(n("zhangJunanAnalyzedCount",{n:String(u.analyzed)}))}</span>`:""}
        ${u.titleOnly?`<span class="zj-stat-muted">${s(n("zhangJunanTitleOnlyCount",{n:String(u.titleOnly)}))}</span>`:""}
        ${c?`<span class="zj-asof">${s(n("zhangJunanAsOf",{date:c}))}</span>`:""}
      </div>
      <label class="zj-search">
        <span class="zj-search-label">${s(n("zhangJunanSearchLabel"))}</span>
        <input type="search" class="zj-search-input" data-zj-search
          placeholder="${s(n("zhangJunanSearchPlaceholder"))}"
          value="${s(Et)}" autocomplete="off" />
      </label>
    </div>

    <div class="zj-subtabs" role="group" aria-label="${s(n("zhangJunanSourceFilters"))}">${p}</div>
    <div class="zj-series-tabs" role="group" aria-label="${s(n("zhangJunanSeriesFilters"))}">${h}</div>

    <p class="zj-source-line">
      ${s(n("zhangJunanSourceLine"))}
      <a class="pc-link pc-link-ext" href="${kn}" target="_blank" rel="noopener noreferrer">Blogspot</a>
      ·
      <a class="pc-link pc-link-ext" href="${Uo}" target="_blank" rel="noopener noreferrer">PTT ${s(((v=t.person)==null?void 0:v.pttId)||"et220870")}</a>
    </p>

    <div class="zj-list">
      ${o.length?o.map(Yo).join(""):`<p class="zj-empty">${s(n("zhangJunanNoResults"))}</p>`}
    </div>

    <div class="zj-pager">
      ${l>0?`<button type="button" class="zj-load-more" data-zj-more>
              ${s(n("zhangJunanLoadMore",{n:String(Math.min(de,l)),left:String(l)}))}
            </button>`:i.length?`<p class="zj-pager-done">${s(n("zhangJunanShowingAll",{n:String(i.length)}))}</p>`:""}
    </div>`;const g=e.querySelector("[data-zj-search]");if(g){let y=null;g.addEventListener("input",()=>{clearTimeout(y),y=setTimeout(()=>{Et=g.value||"",be=de,Se(e,t)},180)})}e.querySelectorAll("[data-zj-source]").forEach(y=>{y.addEventListener("click",()=>{pe=y.getAttribute("data-zj-source")||"all",he="all",be=de,Se(e,t)})}),e.querySelectorAll("[data-zj-series]").forEach(y=>{y.addEventListener("click",()=>{he=y.getAttribute("data-zj-series")||"all",be=de,Se(e,t)})});const f=e.querySelector("[data-zj-more]");f&&f.addEventListener("click",()=>{be+=de,Se(e,t)})}function Jo(){return`
    <article class="pc-card pc-card-zhang-junan" id="podcast-zhang-junan" data-podcast="zhang-junan">
      <header class="pc-card-head pc-card-head-zhang-junan">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-library">${s(n("zhangJunanLibraryBadge"))}</span>
          <span class="pc-card-badge pc-badge-tw">${s(n("podcastsZhangJunanMarket"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${s(n("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${s(n("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${s(n("podcastsZhangJunanTitle"))}</h3>
        <p class="pc-card-blurb">${s(n("podcastsZhangJunanLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="zj-disclaimer" role="note">${s(n("zhangJunanDisclaimer"))}</p>
        <div id="zj-root" class="zj-root" aria-busy="true">
          <p class="zj-loading">${s(n("zhangJunanLoading"))}</p>
        </div>
      </div>
    </article>`}function Zo(){return Jo()}async function Ko(e="#zj-root"){var a;const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1,reason:"missing-root"};be=de,Et="",pe="all",he="all";try{const i=await _o();return t.setAttribute("aria-busy","false"),Se(t,i),{ok:!0,count:((a=i.posts)==null?void 0:a.length)||0}}catch(i){return t.setAttribute("aria-busy","false"),Se(t,null,{error:i}),{ok:!1,reason:String((i==null?void 0:i.message)||i)}}}const Ca=[{id:"godzilla",titleKey:"godzillaTitle",handleKey:"podcastsGodzillaHandle",blurbKey:"godzillaLead",marketKey:"godzillaUsFocus",market:"US",featured:!0},{id:"jensen",titleKey:"jensenTitle",handleKey:"jensenHandle",blurbKey:"jensenLead",marketKey:"jensenUsFocus",market:"US",featured:!0},{id:"gooaye",titleKey:"podcastsGooayeTitle",handleKey:null,blurbKey:"podcastsGooayeLead",marketKey:"podcastsGooayeMarket",market:"TW",featured:!1},{id:"xiaojun",titleKey:"podcastsXiaojunTitle",handleKey:"podcastsXiaojunHandle",blurbKey:"podcastsXiaojunLead",marketKey:"podcastsXiaojunMarket",market:"CN",featured:!1},{id:"whynottv",titleKey:"podcastsWhynottvTitle",handleKey:"podcastsWhynottvHandle",blurbKey:"podcastsWhynottvLead",marketKey:"podcastsWhynottvMarket",market:"CN",featured:!1},{id:"zhang-junan",titleKey:"podcastsZhangJunanTitle",handleKey:"podcastsZhangJunanHandle",blurbKey:"podcastsZhangJunanLead",marketKey:"podcastsZhangJunanMarket",market:"TW",featured:!1}],nt={godzilla:"godzilla","godzilla-playbook":"godzilla",playbook:"godzilla",哥吉拉:"godzilla",哥吉拉心法:"godzilla",jensen:"jensen",huang:"jensen","jensen-huang":"jensen",nvidia:"jensen","jen-hsun":"jensen",etl:"jensen",黃仁勳:"jensen",黄仁勋:"jensen",gooaye:"gooaye",股癌:"gooaye",xiaojun:"xiaojun",張小珺:"xiaojun",张小珺:"xiaojun",whynottv:"whynottv",whynot:"whynottv",WhynotTV:"whynottv","zhang-junan":"zhang-junan",zhangjunan:"zhang-junan",張濬安:"zhang-junan",张浚安:"zhang-junan",menu:"menu",all:"menu",index:"menu","":"menu"},Xo=new Set(["gooaye","xiaojun","whynottv","zhang-junan"]),Qo="./data/podcast-latest.json",ec=7;let st=null;function tc(){return st||(st=fetch(Qo,{cache:"no-cache"}).then(e=>e.ok?e.json():null).catch(()=>null).then(e=>(e||(st=null),e))),st}function ac(e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e||"");return t?`${t[1]}/${t[2]}/${t[3]}`:""}function nc(e){const t=Date.parse(`${e}T00:00:00+08:00`);if(!Number.isFinite(t))return!1;const a=(Date.now()-t)/864e5;return a>=-1&&a<=ec}async function sc(e){const t=await tc(),a=t==null?void 0:t.shows;a&&e.querySelectorAll("[data-pc-latest]").forEach(i=>{const r=a[i.dataset.pcLatest],o=ac(r==null?void 0:r.latestDate);if(!r||!r.latestTitle||!o||!Number.isFinite(r.count))return;const l=r.kind==="posts",c=!l&&nc(r.latestDate);i.innerHTML=`
      <p class="pc-menu-latest-title">${c?`<span class="pc-menu-new">${s(n("podcastsNewBadge"))}</span>`:""}${s(n(l?"podcastsLatestPost":"podcastsLatestEpisode",{title:r.latestTitle}))}</p>
      <p class="pc-menu-latest-meta">${s(n(l?"podcastsLatestMetaPosts":"podcastsLatestMeta",{date:o,n:String(r.count)}))}</p>`,i.hidden=!1})}let ja="menu",ca=null;function Aa(e){if(e==null||e==="")return"menu";const t=String(e).trim(),a=t.toLowerCase();return nt[a]?nt[a]:nt[t]?nt[t]:Ca.some(i=>i.id===a)?a:"menu"}function ic(){return`
    <article class="pc-card pc-card-featured" id="podcast-godzilla" data-podcast="godzilla">
      <header class="pc-card-head">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-featured">${s(n("podcastsFeatured"))}</span>
          <span class="pc-card-badge pc-badge-us">${s(n("godzillaUsFocus"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${s(n("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${s(n("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${s(n("godzillaTitle"))}</h3>
        <p class="pc-card-handle">${s(n("podcastsGodzillaHandle"))}</p>
        <p class="pc-card-blurb">${s(n("godzillaLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="gz-disclaimer" role="note">${s(n("godzillaDisclaimer"))}</p>
        <div id="gz-root" class="gz-root"></div>
      </div>
    </article>`}function rc(){return`
    <article class="pc-card pc-card-featured pc-card-jensen" id="podcast-jensen" data-podcast="jensen">
      <header class="pc-card-head pc-card-head-jensen">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-featured">${s(n("podcastsFeatured"))}</span>
          <span class="pc-card-badge pc-badge-us">${s(n("jensenUsFocus"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${s(n("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${s(n("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${s(n("jensenTitle"))}</h3>
        <p class="pc-card-handle">${s(n("jensenHandle"))}</p>
        <p class="pc-card-blurb">${s(n("jensenLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="jh-disclaimer" role="note">${s(n("jensenDisclaimer"))}</p>
        <div id="jh-root" class="jh-root"></div>
      </div>
    </article>`}function lc(){return Ca.map(e=>{const t=e.market==="TW"?"pc-badge-tw":e.market==="CN"?"pc-badge-cn":"pc-badge-us",a=e.featured?`<span class="pc-card-badge pc-badge-featured">${s(n("podcastsFeatured"))}</span>`:e.id==="gooaye"||e.id==="xiaojun"||e.id==="whynottv"||e.id==="zhang-junan"?`<span class="pc-card-badge pc-badge-library">${s(n(e.id==="gooaye"?"gooayeLibraryBadge":e.id==="xiaojun"?"xiaojunLibraryBadge":e.id==="whynottv"?"whynottvLibraryBadge":"zhangJunanLibraryBadge"))}</span>`:`<span class="pc-card-badge pc-badge-stub">${s(n("podcastsStubBadge"))}</span>`,i=e.handleKey?`<p class="pc-menu-handle">${s(n(e.handleKey))}</p>`:"";return`
      <button type="button" class="pc-menu-card" data-pc-cat="${s(e.id)}">
        <div class="pc-menu-badges">
          ${a}
          <span class="pc-card-badge ${t}">${s(n(e.marketKey))}</span>
          <span class="pc-card-badge pc-badge-candidate">${s(n("godzillaBadgeCandidate"))}</span>
        </div>
        <h3 class="pc-menu-title">${s(n(e.titleKey))}</h3>
        ${i}
        <p class="pc-menu-blurb">${s(n(e.blurbKey))}</p>
        ${Xo.has(e.id)?`<div class="pc-menu-latest" data-pc-latest="${s(e.id)}" hidden></div>`:""}
        <span class="pc-menu-cta">${s(n("podcastsOpenCategory"))}</span>
      </button>`}).join("")}function oc(e){return[{id:"menu",label:n("podcastsCatMenu")},...Ca.map(a=>({id:a.id,label:n(a.titleKey)}))].map(a=>`<button type="button" class="pc-tab${a.id===e?" is-active":""}" data-pc-cat="${s(a.id)}" role="tab" aria-selected="${a.id===e}">${s(a.label)}</button>`).join("")}function cc(e){return e==="godzilla"?ic():e==="jensen"?rc():e==="gooaye"?vo():e==="xiaojun"?Co():e==="whynottv"?Oo():e==="zhang-junan"?Zo():`
    <div class="pc-menu" role="group" aria-label="${s(n("podcastsCatMenu"))}">
      <p class="pc-menu-lead">${s(n("podcastsMenuLead"))}</p>
      <div class="pc-menu-grid">${lc()}</div>
    </div>`}function dc(e){return!e||e==="menu"?"#podcasts":`#podcasts/${e}`}function uc(e){const t=dc(e);location.hash!==t&&history.replaceState(null,"",t)}function za(e,t,{syncUrl:a=!0}={}){const i=Aa(t);ja=i,a&&uc(i),e.innerHTML=`
    <div class="pc-tabs-wrap">
      <div class="pc-tabs" role="tablist" aria-label="${s(n("podcastsCategories"))}">
        ${oc(i)}
      </div>
    </div>
    <div class="pc-panel" role="tabpanel" data-pc-panel="${s(i)}">
      ${cc(i)}
    </div>`,e.querySelectorAll("[data-pc-cat]").forEach(r=>{r.addEventListener("click",()=>{za(e,r.dataset.pcCat,{syncUrl:!0})})}),i==="menu"&&sc(e),i==="godzilla"&&eo("#gz-root"),i==="jensen"&&oo("#jh-root"),i==="gooaye"&&$o("#gy-root"),i==="xiaojun"&&jo("#xj-root"),i==="whynottv"&&Bo("#wn-root"),i==="zhang-junan"&&Ko("#zj-root")}function pc(){return`
    <section class="section podcasts-section" aria-label="${s(n("podcastsTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${s(n("podcastsTitle"))}</h2>
        <p class="view-lead">${s(n("podcastsLead"))}</p>
      </header>
      <p class="pc-disclaimer" role="note">${s(n("podcastsDisclaimer"))}</p>
      <div id="pc-root" class="pc-root"></div>
    </section>`}function hc(e,{syncUrl:t=!0}={}){return ca?(za(ca,e,{syncUrl:t}),{ok:!0,category:ja}):{ok:!1,reason:"missing-root"}}function gc(e="#pc-root",t={}){const i=(typeof e=="string"?document.querySelector(e):e)||document.querySelector("#pc-root");if(!i)return{ok:!1,reason:"missing-root"};ca=i;const r=Aa(t.category??"menu");return za(i,r,{syncUrl:t.syncUrl!==!1}),{ok:!0,category:ja}}const fc="./data/berkshire-letters.json",ys=[{id:"early",labelKey:"lettersCatEarly"},{id:"nineties",labelKey:"lettersCat90"},{id:"twothousands",labelKey:"lettersCat00"},{id:"tens",labelKey:"lettersCat10"},{id:"recent",labelKey:"lettersCat20"},{id:"special",labelKey:"lettersCatSpecial"}],Sn={menu:"menu",early:"early",1977:"early",nineties:"nineties","1990s":"nineties",twothousands:"twothousands","2000s":"twothousands",tens:"tens","2010s":"tens",recent:"recent","2020s":"recent",special:"special"};let W=null,ae="menu",ie=null,Re=null;function da(e){if(e==null||e==="")return"menu";const a=String(e).trim().toLowerCase();if(Sn[a])return Sn[a];if(/^\d{4}$/.test(a)){const i=Number(a);if(i>=1977&&i<=1989)return"early";if(i>=1990&&i<=1999)return"nineties";if(i>=2e3&&i<=2009)return"twothousands";if(i>=2010&&i<=2019)return"tens";if(i>=2020&&i<=2025)return"recent"}return"menu"}function mc(e,t){return t==="special"?"#letters/special":t&&/^\d{4}$/.test(String(t))?`#letters/${t}`:!e||e==="menu"?"#letters":`#letters/${e}`}function vs(e){return((W==null?void 0:W.letters)||[]).filter(t=>t.category===e)}function yc(e){const a=vs(e).filter(i=>i.access!=="link-only").reduce((i,r)=>!i||r.year>i.year?r:i,null);return a?String(a.year):null}function vc(e){if(e==="special")return((W==null?void 0:W.letters)||[]).find(a=>a.access==="link-only")||null;if(e==null||!/^\d{4}$/.test(String(e)))return null;const t=Number(e);return((W==null?void 0:W.letters)||[]).find(a=>a.year===t&&a.access!=="link-only")||null}function Mt(e,{syncUrl:t=!0,year:a}={}){const i=e==null||e===""?"menu":String(e).trim(),r=/^\d{4}$/.test(i)?i:null,o=i.toLowerCase()==="special",l=a!=null&&a!==""?String(a):r;if(l==="special"||o&&!r&&l==null?(ae="special",ie="special"):l&&/^\d{4}$/.test(l)?(ae=da(l),ie=l):(ae=da(i),ae==="menu"?ie=null:ae==="special"?ie="special":ie=yc(ae)),t){const c=mc(ae,ie);location.hash!==c&&history.replaceState(null,"",c)}wc()}function $c(e){return e.title?e.title:String(e.year)}function bc(e){const t=e.filter(i=>i.access!=="link-only");if(t.length<2)return"";const a=t.slice().sort((i,r)=>r.year-i.year).map(i=>{const r=String(i.year)===String(ie);return`<button type="button" class="lt-year-chip${r?" is-on":""}" data-letter-year="${i.year}" aria-pressed="${r?"true":"false"}">${i.year}</button>`}).join("");return`
    <div class="lt-year-rail" role="group" aria-label="${s(n("lettersYearRail"))}">
      ${a}
    </div>`}function kc(e){if(!e)return`<p class="lt-note">${s(n("lettersMissing"))}</p>`;const t=e.access==="read",a=n(t?"lettersReadBadge":"lettersLinkBadge"),i=t?"pc-badge-featured":"pc-badge-stub",r=t?`<ul class="lt-points">${e.bullets.map(u=>`<li>${s(u)}</li>`).join("")}</ul>`:`<p class="lt-linkonly">${s(n("lettersLinkOnlyNote"))}</p>`,o=String(e.url||"").toLowerCase().endsWith(".pdf"),l=n(o?"lettersReaderOpenPdf":"lettersReaderOpen");return`
    <article class="lt-reader" id="${e.access==="link-only"?`letter-${e.year}-special`:`letter-${e.year}`}">
      <header class="lt-reader-head">
        <span class="pc-card-badge ${i}">${s(a)}</span>
        <h3 class="lt-reader-title">${s($c(e))}</h3>
        <p class="lt-reader-by">${s(n("lettersAuthor"))}：${s(e.author)}</p>
      </header>
      ${r}
      <div class="lt-reader-stage" role="region" aria-label="${s(n("lettersReaderRegion"))}">
        <p class="lt-reader-note">${s(n("lettersReaderNote"))}</p>
        <a class="lt-reader-open" href="${s(e.url)}" target="_blank" rel="noopener noreferrer">${s(l)}</a>
        <p class="lt-reader-src">${s(n("lettersOfficialHost"))}</p>
      </div>
    </article>`}function Sc(){const e={};for(const a of(W==null?void 0:W.letters)||[])e[a.category]=(e[a.category]||0)+1;const t=ys.map(a=>{const i=e[a.id]||0;return`
      <button type="button" class="pc-menu-card" data-letter-cat="${a.id}">
        <span class="pc-menu-title">${s(n(a.labelKey))}</span>
        <span class="pc-menu-blurb">${i}</span>
        <span class="pc-menu-cta">${s(n("lettersOpen"))}</span>
      </button>`}).join("");return`
    <div class="pc-menu" role="group">
      <p class="pc-menu-lead">${s(n("lettersMenuLead"))}</p>
      <div class="pc-menu-grid">${t}</div>
    </div>`}function Tc(){const e=vs(ae),t=ys.find(i=>i.id===ae),a=vc(ie);return`
    <button type="button" class="lt-back" data-letter-cat="menu">${s(n("lettersBack"))}</button>
    <h3 class="lt-cat-title">${s(n((t==null?void 0:t.labelKey)||"lettersTitle"))}</h3>
    ${bc(e)}
    ${kc(a)}`}function wc(){const e=Re==null?void 0:Re.querySelector("#lt-host");!e||!W||(e.innerHTML=ae==="menu"?Sc():Tc(),e.querySelectorAll("[data-letter-cat]").forEach(t=>{t.addEventListener("click",()=>Mt(t.dataset.letterCat))}),e.querySelectorAll("[data-letter-year]").forEach(t=>{t.addEventListener("click",()=>Mt(t.dataset.letterYear))}))}function Pc(){return`
    <section class="section letters-section" aria-label="${s(n("lettersTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${s(n("lettersTitle"))}</h2>
        <p class="view-lead">${s(n("lettersLead"))}</p>
      </header>
      <p class="pc-disclaimer" role="note">${s(n("lettersDisclaimer"))}</p>
      <div id="lt-root"><div id="lt-host"></div></div>
    </section>`}async function xc(e,{category:t="menu",year:a,syncUrl:i=!1}={}){if(Re=document.querySelector(e),!!Re){if(!W){const r=await fetch(fc);if(!r.ok)throw new Error(`letters HTTP ${r.status}`);W=await r.json()}Mt(t,{syncUrl:i,year:a})}}const Lc="./data/manbao.json",$s=[{id:"about",labelKey:"manbaoCatAbout"},{id:"public",labelKey:"manbaoCatPublic"},{id:"decode",labelKey:"manbaoCatDecode"},{id:"tech",labelKey:"manbaoCatTech"},{id:"giants",labelKey:"manbaoCatGiants"},{id:"club",labelKey:"manbaoCatClub"}],Tn={menu:"menu",about:"about",public:"public",essay:"public",decode:"decode",tech:"tech",giants:"giants",club:"club"};let E=null,se="menu",Oe=null;function qa(e){if(e==null||e==="")return"menu";const a=String(e).trim().toLowerCase();return Tn[a]?Tn[a]:"menu"}function bs(e){return!e||e==="menu"?"#manbao":`#manbao/${e}`}function ks(e,{syncUrl:t=!0}={}){if(se=qa(e),t){const a=bs(se);location.hash!==a&&history.replaceState(null,"",a)}Ss()}function Cc(){var a;const e={about:4,public:((a=E==null?void 0:E.essays)==null?void 0:a.length)||0};for(const i of(E==null?void 0:E.posts)||[])e[i.category]=(e[i.category]||0)+1;const t=$s.map(i=>{const r=e[i.id]||0;return`
      <button type="button" class="pc-menu-card" data-manbao-cat="${i.id}">
        <span class="pc-menu-title">${s(n(i.labelKey))}</span>
        <span class="pc-menu-blurb">${r}</span>
        <span class="pc-menu-cta">${s(n("manbaoOpen"))}</span>
      </button>`}).join("");return`
    <div class="pc-menu" role="group">
      <p class="pc-menu-lead">${s(n("manbaoMenuLead"))}</p>
      <p class="lt-note">${s((E==null?void 0:E.indexNote)||"")}</p>
      <div class="pc-menu-grid">${t}</div>
    </div>`}function jc(){const e=[[E.officialSite,"manny-li.com"],[E.essayIndex,"essay"],[E.proHome,"pro.manny-li.com"],[E.proJoin,"join"],[E.proPosts,"posts"]];return`
    <button type="button" class="lt-back" data-manbao-cat="menu">${s(n("manbaoBack"))}</button>
    <h3 class="lt-cat-title">${s(n("manbaoCatAbout"))}</h3>
    <div class="pc-list">
      ${e.map(([t,a])=>`
        <article class="pc-card">
          <header class="pc-card-head">
            <h3 class="pc-card-title">${s(a)}</h3>
          </header>
          <div class="lt-body">
            <a class="lt-official" href="${s(t)}" target="_blank" rel="noopener noreferrer">${s(n("manbaoOpen"))}</a>
          </div>
        </article>`).join("")}
    </div>`}function Ac(){const e=E.essays||[];return`
    <button type="button" class="lt-back" data-manbao-cat="menu">${s(n("manbaoBack"))}</button>
    <h3 class="lt-cat-title">${s(n("manbaoCatPublic"))}</h3>
    <div class="pc-list">
      ${e.map(t=>`
        <article class="pc-card">
          <header class="pc-card-head">
            <div class="pc-card-identity">
              <span class="pc-card-badge pc-badge-featured">${s(n("manbaoPublicBadge"))}</span>
            </div>
            <h3 class="pc-card-title">${s(t.title)}</h3>
            <p class="pc-card-handle">${s(t.date)}</p>
          </header>
          <div class="lt-body">
            <ul class="lt-points">${t.summary.map(a=>`<li>${s(a)}</li>`).join("")}</ul>
            <a class="lt-official" href="${s(t.url)}" target="_blank" rel="noopener noreferrer">${s(n("manbaoOpen"))}</a>
          </div>
        </article>`).join("")}
    </div>`}function zc(){const e=$s.find(o=>o.id===se),t=(E.posts||[]).filter(o=>o.category===se),a=new Map;for(const o of t){const l=(o.date||"").slice(0,4)||"—";a.has(l)||a.set(l,[]),a.get(l).push(o)}const r=[...a.keys()].map(o=>{const l=a.get(o).map(c=>`
        <li class="lt-pro-row">
          <a href="${s(c.url)}" target="_blank" rel="noopener noreferrer">${s(c.title)}</a>
          <span class="lt-pro-meta">${s(c.date)} · ${s(n("manbaoPaywallBadge"))}</span>
        </li>`).join("");return`<section class="lt-year"><h4>${s(o)}</h4><ul class="lt-pro-list">${l}</ul></section>`}).join("");return`
    <button type="button" class="lt-back" data-manbao-cat="menu">${s(n("manbaoBack"))}</button>
    <h3 class="lt-cat-title">${s(n((e==null?void 0:e.labelKey)||"manbaoTitle"))}</h3>
    <p class="lt-note">${s(n("manbaoPaywallBadge"))} · ${t.length}</p>
    ${r}`}function Ss(){const e=Oe==null?void 0:Oe.querySelector("#mb-host");if(!e||!E)return;let t=Cc();se==="about"?t=jc():se==="public"?t=Ac():se!=="menu"&&(t=zc()),e.innerHTML=t,e.querySelectorAll("[data-manbao-cat]").forEach(a=>{a.addEventListener("click",()=>ks(a.dataset.manbaoCat))})}function qc(){return`
    <section class="section manbao-section" aria-label="${s(n("manbaoTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${s(n("manbaoTitle"))}</h2>
        <p class="view-lead">${s(n("manbaoLead"))}</p>
      </header>
      <p class="pc-disclaimer" role="note">${s(n("manbaoDisclaimer"))}</p>
      <div id="mb-root"><div id="mb-host"></div></div>
    </section>`}async function Dc(e,{category:t="menu",syncUrl:a=!1}={}){if(Oe=document.querySelector(e),!!Oe){if(!E){const i=await fetch(Lc);if(!i.ok)throw new Error(`manbao HTTP ${i.status}`);E=await i.json()}if(se=qa(t),a){const i=bs(se);location.hash!==i&&history.replaceState(null,"",i)}Ss()}}function Ec(e){return String(e).replace(/[，,；;]?\s*以\s*asOf\s*為準。?$/,"").replace(/[，,；;]\s*$/,"").replace(/([^。])$/,"$1。")}const Mc="./data/latest.json",Nc="./data/usd-twd-taipei.json",Rc="./data/tw-index-closes.json";function F(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function U(e,t=2){return e==null||Number.isNaN(e)?"—":`${e>0?"+":""}${e.toFixed(t)}%`}function K(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(A(),{minimumFractionDigits:t,maximumFractionDigits:t})}function Ve(e,t){if(e==null||Number.isNaN(e))return"—";const a=t==="TWD"&&e>=100?0:2;return`${t==="USD"?"$":t==="TWD"?"NT$":""}${K(e,a)}`}function Oc(e){try{return new Date(e).toLocaleString(A(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})+n("taipei")}catch{return e}}function ge(e,t,a){const i=s(a);return`<span class="badge ${e}" title="${i}" aria-label="${i}">${s(t)}</span>`}function Da(e){const t=e.aboveSma20?ge("sma-on",`${n("chipMa20Above")}↑`,n("chipMa20AboveTip")):ge("sma-off",`${n("chipMa20Below")}↓`,n("chipMa20BelowTip")),a=e.aboveSma50?ge("sma-on",`${n("chipMa50Above")}↑`,n("chipMa50AboveTip")):ge("sma-off",`${n("chipMa50Below")}↓`,n("chipMa50BelowTip"));return t+a}function Ea(e){return e!=null&&e.length?e.map(t=>{const a=String(t);return a==="A"?ge("screen",n("chipScreenA"),n("chipScreenATip")):a==="B"?ge("screen",n("chipScreenB"),n("chipScreenBTip")):a==="C"?`<span class="badge screen">${T("screenC","C")}</span>`:a==="observe"?ge("screen observe",n("observe"),n("chipObserveTip")):`<span class="badge screen">${s(a)}</span>`}).join(""):""}function Bc(){return`<p class="chip-legend">${s(n("chipLegend"))}</p>`}const wn={tw:"https://www.twse.com.tw/zh/indices/taiex/mi-5min-indices.html",otc:"https://www.tpex.org.tw/zh-tw/mainboard/trading/info/daily-indices.html",spx:"https://www.spglobal.com/spdji/en/indices/equity/sp-500/",nasdaq:"https://www.nasdaq.com/market-activity/index/comp",sox:"https://www.nasdaq.com/market-activity/index/sox",usdTwd:"https://www.cbc.gov.tw/tw/lp-645-1.html"};function Hc(e){var r,o,l,c,u;const t=[],a=(d,p,h)=>{if(!h)return;const g=h.incomplete,f=h.value!=null?K(h.value,2):"—",v=h.date&&/^\d{4}-\d{2}-\d{2}$/.test(h.date)?`<span class="asof-tag" data-lq-field="date">${h.date.slice(5,7)}/${h.date.slice(8,10)}</span>`:"",y=h.dayPct!=null?`<div data-lq-field="dayPct" class="pct ${F(h.dayPct)}">${U(h.dayPct)}</div>`:"",w=h.session==="intraday"?` · ${T("intraday",n("intraday"))}`:"",P=wn[d],L=[h.name||d,h.date?`${n("dataAsOf")} ${h.date}${h.stale?"（上次成功值）":""}`:null,h.source||null,"official ↗"].filter(Boolean).join(" · "),M=P?`title="${s(L)}"`:"",C=d==="otc"&&h.value!=null?` data-lq-tpex-close="${s(String(h.value))}" data-lq-tpex-date="${h.date&&/^\d{4}-\d{2}-\d{2}$/.test(h.date)?`${h.date.slice(5,7)}/${h.date.slice(8,10)}`:""}" data-lq-tpex-pct="${h.dayPct!=null?s(String(h.dayPct)):""}"`:"",x=`
        <div class="label">${p}${w}${v}</div>
        <div class="value" data-lq-field="value">${f}</div>
        ${y}`;P?t.push(`
      <a class="index-chip ${g&&h.value==null?"incomplete":""}" data-lq="index" data-lq-key="${s(d)}"${C} href="${s(P)}"
         target="_blank" rel="noopener noreferrer" ${M}>${x}
      </a>`):t.push(`
      <div class="index-chip ${g?"incomplete":""}" data-lq="index" data-lq-key="${s(d)}"${C}>${x}
      </div>`)};if(a("tw",T("taiex",((r=e.tw)==null?void 0:r.name)||n("taiex")),e.tw),a("otc",T("otc",((o=e.otc)==null?void 0:o.name)||n("otc")),e.otc),a("spx",T("spx",((l=e.spx)==null?void 0:l.name)||n("spx")),e.spx),a("nasdaq",T("nasdaq",((c=e.nasdaq)==null?void 0:c.name)||n("nasdaq")),e.nasdaq),a("sox",T("sox",((u=e.sox)==null?void 0:u.name)||n("sox")),e.sox),e.usdTwd){const d=e.usdTwd,p=d.taipeiClose??d.yahoo,h=wn.usdTwd,g=/^\d{4}-\d{2}-\d{2}$/.test(d.taipeiCloseDate||"")?`${d.taipeiCloseDate.slice(5,7)}/${d.taipeiCloseDate.slice(8,10)}`:"",f=["USD/TWD",d.taipeiClose!=null?`${n("taipeiClose")}${g?` ${g}`:""} ${K(d.taipeiClose,3)}（主數字）`:`${n("taipeiClose")} —`,d.yahoo!=null?`Yahoo ${K(d.yahoo,3)}（副標）`:null,"CBC / 台北外匯 official ↗"].filter(Boolean).join(" · ");t.push(`
      <a class="index-chip" data-lq="index" data-lq-key="usdTwd"
         data-lq-taipei-close="${d.taipeiClose!=null?s(String(d.taipeiClose)):""}"
         data-lq-taipei-date="${s(g)}"
         href="${s(h)}" target="_blank" rel="noopener noreferrer"
         title="${s(f)}">
        <div class="label">${T("usdtwd",n("usdtwd"))}</div>
        <div class="value" data-lq-field="value">${K(p,3)}</div>
        <div class="pct flat" data-lq-field="dayPct" style="font-size:0.7rem">
          ${s(n("taipeiClose"))}${g?` ${s(g)}`:""} ${d.taipeiClose!=null?K(d.taipeiClose,3):"—"}
          · Yahoo ${d.yahoo!=null?K(d.yahoo,3):"—"}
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
    </div>`:'<div class="index-strip index-strip--marquee"></div>'}function Uc(e,t){const a=e.market==="TW"?T("twStock",n("twStock")):e.market==="US"?T("usStock",n("usStock")):s(e.market||""),i=e.rsVsIndexPp!=null?`<div class="metric"><div class="m-label">${T("rs","RS")}</div><div class="m-val ${F(e.rsVsIndexPp)}">${U(e.rsVsIndexPp)}</div></div>`:e.priorClosePct!=null?`<div class="metric"><div class="m-label">${T("priorClose",n("priorCloseFull"))}</div><div class="m-val ${F(e.priorClosePct)}">${U(e.priorClosePct)}</div></div>`:`<div class="metric"><div class="m-label">${T("rs","RS")}</div><div class="m-val">—</div></div>`,r=Ts(e);return`
    <article class="pick-card" data-lq="pick" data-lq-sym="${s(e.ticker)}">
      <div class="rank">TOP ${t}</div>
      <div class="head">
        <div class="ticker-block">
          <div class="ticker">${s(e.ticker)}</div>
          <div class="name">${s(e.name||"")}</div>
        </div>
        <div class="price-block">
          <div class="price" data-lq-field="price">${Ve(e.price,e.currency)}</div>
          <div class="day-pct ${F(e.dayPct)}" data-lq-field="dayPct">${U(e.dayPct)}</div>
        </div>
      </div>
      <div class="flags">
        <span class="badge market">${a}</span>
        ${Ea(e.screens)}
        ${Da(e)}
      </div>
      <div class="metrics">
        ${i}
        <div class="metric"><div class="m-label">${T("pct5d",n("pct5d"))}</div><div class="m-val ${F(e.pct5d)}">${U(e.pct5d)}</div></div>
        <div class="metric"><div class="m-label">${T("pct1m",n("pct1m"))}</div><div class="m-val ${F(e.pct1m)}">${U(e.pct1m)}</div></div>
        <div class="metric"><div class="m-label">${T("volRatio",n("volRatio"))}</div><div class="m-val">${e.volRatio!=null?K(e.volRatio,2)+"×":"—"}</div></div>
      </div>
      ${e.business||e.why||r?`<details class="fold-block card-fold"><summary>${s(n("details"))}</summary>
        ${e.business?`<p class="card-text"><strong>${s(n("business"))}</strong>　${s(e.business)}</p>`:""}
        ${e.why?`<div class="card-text"><strong>${s(n("reason"))}</strong>${ya(e.why,s)}</div>`:""}
        ${r?`<p class="card-text risk"><strong>${s(n("risk"))}</strong>　${r}</p>`:""}
      </details>`:""}
    </article>
  `}function _c(e,t){let a=s(e);return String(t||"").toUpperCase()!=="US"&&(a=a.replace(/漲停/g,T("limitUp",n("limitUp")))),a=a.replace(/動能/g,T("momentum",n("momentum"))),a}function Ts(e){const t=ft(e),a=Ri(e==null?void 0:e.risk,t);return a.length?a.map(i=>_c(i,t)).join("；"):""}function ws(e,t){const a=Ts(e);return a?`<p class="${t}">${s(n("risk"))}：${a}</p>`:""}let Ma=new Map;function Ic(e){try{return new Date(e).toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"})}catch{return""}}function Wc(e,t){var r;const a=Ic(t),i=new Map;for(const o of((r=e==null?void 0:e.corporateActions)==null?void 0:r.actions)||[]){const l=o.suspendedFrom||o.lastTradingDate;o!=null&&o.ticker&&l&&a&&a>=l&&i.set(String(o.ticker).toUpperCase(),o)}return i}function Ie(e){return Ma.get(String((e==null?void 0:e.ticker)||"").toUpperCase())||null}function Ps(e){return[...e.filter(t=>!Ie(t)),...e.filter(t=>Ie(t))]}function xs(e,t,a){const i=t.currency||e.currency||"USD",r=n("pickDelistedNote",{date:t.lastTradingDate||"",acquirer:t.acquirer||"",into:t.acquirerTicker||"",cash:Ve(t.cashPerShare,i),shares:t.sharesPerShare!=null?K(t.sharesPerShare,4):"—",suspended:t.suspendedFrom||""}),o=(t.sources||[]).filter(l=>/^https:\/\//.test((l==null?void 0:l.url)||"")).map(l=>`<a href="${s(l.url)}" target="_blank" rel="noopener noreferrer">${s(l.label||l.url)}</a>`).join("、");return`<p class="${a}" role="note"><span class="badge pick-delisted-badge">${s(n("pickDelistedBadge"))}</span> ${s(r)}${o?`<span class="pick-delisted-src">${s(n("delistedSource"))}${o}</span>`:""}</p>`}function Pn(e,t){var o;const a=(((o=e==null?void 0:e.excludedFromScan)==null?void 0:o.items)||[]).filter(l=>l&&l.market===t);if(!a.length)return"";const i=a.map(l=>{if(l.status==="delisted"){const c=Ma.get(String(l.ticker||"").toUpperCase());return n("excludedDelisted",{ticker:l.ticker,date:l.lastTradingDate||l.lastBarDate||"",acquirer:(c==null?void 0:c.acquirer)||(c==null?void 0:c.acquirerTicker)||"—"})}return l.status==="stale"?n("excludedStale",{ticker:l.ticker,date:l.lastBarDate||"",n:String(l.sessionsBehind??"")}):n("excludedFrozen",{ticker:l.ticker,n:String(l.frozenSessions??l.sessionsBehind??"")})}).join(n("listSep")),r=a.flatMap(l=>l.sources||[]).filter(l=>/^https:\/\//.test((l==null?void 0:l.url)||"")).map(l=>`<a href="${s(l.url)}" target="_blank" rel="noopener noreferrer">${s(l.label||l.url)}</a>`).join("、");return`<p class="pick-excluded-note" role="note">${s(n("pickExcludedNote",{n:String(a.length),list:i}))}${r?` <span class="pick-delisted-src">${s(n("delistedSource"))}${r}</span>`:""}</p>`}function Ls(e,t){return`<span class="pick-delisted-price">${Ve(e.price,e.currency)}</span><span class="pick-delisted-last">${s(n("pickDelistedLast",{date:t.lastTradingDate||""}))}</span>`}function Fc(e,t){if(!e.why)return"";const a=ma(e.why).length;return a?`<details class="fold-block card-fold why-fold ${t}"><summary>${s(n("whyPicked"))}<span class="lc-why-count">${a}</span></summary>${ya(e.why,s)}</details>`:""}function xn(e){return e.some(t=>t.why&&!Ie(t))?`<button type="button" class="why-all-btn" data-why-all aria-expanded="false">${s(n("whyExpandAll"))}</button>`:""}function Vc(e){e.querySelectorAll("[data-why-all]").forEach(t=>{const a=t.closest(".section");if(!a)return;const i=()=>[...a.querySelectorAll("details.why-fold")],r=()=>{const o=i(),l=o.length>0&&o.every(c=>c.open);t.setAttribute("aria-expanded",l?"true":"false"),t.textContent=n(l?"whyCollapseAll":"whyExpandAll")};t.addEventListener("click",()=>{const o=t.getAttribute("aria-expanded")!=="true";for(const l of i())l.open=o;r()}),a.addEventListener("toggle",r,!0)})}function Ln(e){return Ps(e).map(t=>{const a=Ie(t);if(a)return`
      <tr class="pick-row--delisted">
        <td><span class="ticker">${s(t.ticker)}</span></td>
        <td class="name-cell">${s(t.name||"")}</td>
        <td class="num">${Ls(t,a)}</td>
        <td class="num">—</td>
        <td colspan="7">${xs(t,a,"pick-delisted-note")}</td>
      </tr>`;const i=t.rsVsIndexPp??t.priorClosePct,r=t.rsVsIndexPp!=null?U(t.rsVsIndexPp):t.priorClosePct!=null?U(t.priorClosePct):"—";return`
      <tr data-lq="pick" data-lq-sym="${s(t.ticker)}">
        <td><span class="ticker">${s(t.ticker)}</span></td>
        <td class="name-cell">${s(t.name||"")}</td>
        <td class="num" data-lq-field="price">${Ve(t.price,t.currency)}</td>
        <td class="num ${F(t.dayPct)}" data-lq-field="dayPct">${U(t.dayPct)}</td>
        <td class="num ${F(i)}">${r}</td>
        <td class="num ${F(t.pct5d)}">${U(t.pct5d)}</td>
        <td class="num ${F(t.pct1m)}">${U(t.pct1m)}</td>
        <td class="num">${t.volRatio!=null?K(t.volRatio,2)+"×":"—"}</td>
        <td>${Da(t)}</td>
        <td>${Ea(t.screens)}</td>
        <td class="why-cell">${Fc(t,"why-fold--table")}${ws(t,"why-risk")}</td>
      </tr>`}).join("")}function Cn(e){return Ps(e).map(t=>{const a=Ie(t);if(a)return`
      <div class="list-card list-card--delisted">
        <div class="lc-head">
          <div>
            <span class="ticker lc-ticker">${s(t.ticker)}</span>
            <span class="lc-name">${s(t.name||"")}</span>
          </div>
          <div class="lc-price">${Ls(t,a)}</div>
        </div>
        ${xs(t,a,"pick-delisted-note")}
      </div>`;const i=t.rsVsIndexPp!=null?`<span class="${F(t.rsVsIndexPp)}">${T("rs","RS")} ${U(t.rsVsIndexPp)}</span>`:t.priorClosePct!=null?`<span class="${F(t.priorClosePct)}">${T("priorClose",n("priorClose"))} ${U(t.priorClosePct)}</span>`:"";return`
      <div class="list-card" data-lq="pick" data-lq-sym="${s(t.ticker)}">
        <div class="lc-head">
          <div>
            <span class="ticker" style="font-family:var(--mono);font-weight:600">${s(t.ticker)}</span>
            <span style="color:var(--text-muted);font-size:0.85rem;margin-left:0.35rem">${s(t.name||"")}</span>
          </div>
          <div style="text-align:right">
            <div style="font-family:var(--mono)" data-lq-field="price">${Ve(t.price,t.currency)}</div>
            <div class="${F(t.dayPct)}" data-lq-field="dayPct" style="font-family:var(--mono);font-weight:600">${U(t.dayPct)}</div>
          </div>
        </div>
        <div class="lc-metrics">
          ${i}
          <span class="${F(t.pct5d)}">${T("pct5d","5d")} ${U(t.pct5d)}</span>
          <span class="${F(t.pct1m)}">${T("pct1m","1m")} ${U(t.pct1m)}</span>
          <span>${T("volRatio",n("volRatio"))} ${t.volRatio!=null?K(t.volRatio,2)+"×":"—"}</span>
        </div>
        <div class="flags" style="margin-bottom:0.4rem">${Da(t)}${Ea(t.screens)}</div>
        ${ws(t,"lc-why lc-risk")}
        ${t.why?`<details class="fold-block card-fold lc-why-fold why-fold"><summary>${s(n("whyPicked"))}<span class="lc-why-count">${ma(t.why).length}</span></summary><div class="lc-why">${ya(t.why,s)}</div></details>`:""}
      </div>`}).join("")}function Gc(){return`
    <tr>
      <th scope="col">${T("ticker",n("ticker"))}</th>
      <th scope="col">${s(n("name"))}</th>
      <th class="num" scope="col">${s(n("price"))}</th>
      <th class="num" scope="col">${T("dayPct",n("dayPct"))}</th>
      <th class="num" scope="col">${T("rs","RS")}／${T("priorClose",n("priorClose"))}</th>
      <th class="num" scope="col">${T("pct5d",n("pct5d"))}</th>
      <th class="num" scope="col">${T("pct1m",n("pct1m"))}</th>
      <th class="num" scope="col">${T("volRatio",n("volRatio"))}</th>
      <th scope="col">${s(n("ma"))}</th>
      <th scope="col">${T("screening",n("screening"))}</th>
      <th scope="col">${s(n("reason"))}</th>
    </tr>`}function ft(e){return e?e.market==="TW"||e.market==="US"?e.market:String(e.ticker||"").toUpperCase().endsWith(".TW")?"TW":"US":"US"}function jn(e,t){const a=n(t==="US"?"usStock":"twStock"),i=e.filter(c=>ft(c)===t);if(!i.length){const c=t==="US"?"TW":"US",u=e.filter(h=>ft(h)===c);if(!u.length)return`<div class="empty-state">${s(n("emptyTop",{market:a}))}</div>`;const d=n(c==="US"?"usStock":"twStock"),p=u.map(h=>`<li><span class="top-elsewhere-rank">${e.indexOf(h)+1}</span>${s(String(h.ticker||"").replace(/\.TW(O)?$/i,""))}<span class="top-elsewhere-name">${s(h.name||"")}</span></li>`).join("");return`
      <div class="empty-state top-elsewhere" role="note">
        <p class="top-elsewhere-lead">${s(n("topElsewhereLead",{market:a,other:d,n:u.length}))}</p>
        <p class="top-elsewhere-why">${s(n("topElsewhereWhy",{market:a}))}</p>
        <ol class="top-elsewhere-list" aria-label="${s(n("topElsewhereListLabel",{other:d}))}">${p}</ol>
        <button type="button" class="top-elsewhere-btn" data-tab-jump="${c.toLowerCase()}">${s(n("topElsewhereBtn",{other:d}))}</button>
      </div>`}const r=t==="US"?"TW":"US",o=e.filter(c=>ft(c)===r);let l="";if(o.length){const c=n(r==="US"?"usStock":"twStock"),u=o.map(p=>e.indexOf(p)+1).join("、"),d=o.map(p=>`<span class="top-mixed-pick"><span class="top-elsewhere-rank">${e.indexOf(p)+1}</span>${s(String(p.ticker||"").replace(/\.TW(O)?$/i,""))}${p.name?` <span class="top-elsewhere-name">${s(p.name)}</span>`:""}</span>`).join("");l=`
      <div class="top-mixed-note" role="note">
        <p class="top-mixed-text">${s(n("topMixedNote",{ranks:u,other:c}))}</p>
        <div class="top-mixed-row">${d}<button type="button" class="top-mixed-btn" data-tab-jump="${r.toLowerCase()}">${s(n("topMixedBtn",{other:c}))}</button></div>
      </div>`}return`${l}<div class="top5-grid">${i.map(c=>Uc(c,e.indexOf(c)+1)).join("")}</div>`}function Na(){return[{id:"today",label:n("navToday"),hash:"today"},{id:"logic",label:n("navLogic"),hash:"logic"},{id:"research",label:n("navResearch"),hash:"research"},{id:"strategies",label:n("navStrategies"),hash:"strategies"},{id:"options",label:n("navOptions"),hash:"options"},{id:"earnings",label:n("navEarnings"),hash:"earnings"},{id:"lookup",label:n("navLookup"),hash:"lookup"},{id:"soxl",label:n("navSoxl"),hash:"soxl"},{id:"txf",label:n("navTxf"),hash:"txf"},{id:"podcasts",label:n("navPodcasts"),hash:"podcasts"},{id:"letters",label:n("navLetters"),hash:"letters"},{id:"manbao",label:n("navManbao"),hash:"manbao"},{id:"paper",label:n("navPaper"),hash:"paper"}]}const Yc=["today","strategies","paper","research"],Cs=["logic","options","earnings","lookup","soxl","txf","podcasts","letters","manbao"],We={today:"today",logic:"logic",research:"research",strategies:"strategies",options:"options",earnings:"earnings",lookup:"lookup",quote:"lookup",soxl:"soxl",txf:"txf","futures-tw":"txf",台指期:"txf",臺指期:"txf","tx-futures":"txf",podcasts:"podcasts",podcast:"podcasts",名人podcast:"podcasts","celebrity-podcasts":"podcasts",godzilla:"podcasts",jensen:"podcasts",xiaojun:"podcasts",whynottv:"podcasts","zhang-junan":"podcasts",zhangjunan:"podcasts",張濬安:"podcasts",whynot:"podcasts",huang:"podcasts","jensen-huang":"podcasts",黃仁勳:"podcasts",nvidia:"podcasts",letters:"letters",berkshire:"letters",buffett:"letters",股東信:"letters",股东信:"letters",巴菲特:"letters",manbao:"manbao","mann-pro":"manbao",曼報:"manbao",曼报:"manbao",曼報pro:"manbao",曼報Pro:"manbao",paper:"paper",social:"today",danmaku:"today","social-digest":"today",giscus:"today",help:"logic",glossary:"logic",bookshelf:"research",library:"research",研究:"research","us-options":"options",選擇權:"options",美股選擇權:"options",mcmillan:"options",讀財報:"earnings",reports:"earnings","us-earnings":"earnings",財報:"earnings",查股:"lookup",個股:"lookup","stock-lookup":"lookup","us-quote":"lookup","tw-quote":"lookup","soxl-desk":"soxl",semiconductor:"soxl",半導體:"soxl",三倍半導體:"soxl",台指期貨:"txf",臺股期貨:"txf",哥吉拉:"podcasts",哥吉拉心法:"podcasts","godzilla-playbook":"podcasts",playbook:"podcasts",黃仁勳:"podcasts","jen-hsun":"podcasts",etl:"podcasts",method:"logic",邏輯:"logic"},ua={today:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2zm12 8H5v10h14V10zm-2-5H7v2h10V5z"/></svg>',logic:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 2h2v2h-2v-2zm3 0h2v2h-2v-2zm-3 3h2v2h-2v-2zm3 0h2v2h-2v-2zm3-3h2v5h-2v-5z"/></svg>',research:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5zM8 12h8v1.5H8V12zm0 3.5h8V17H8v-1.5zm0 3.5h5V20.5H8V19z"/></svg>',strategies:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 19h16v2H4v-2zm2.5-3.5 4-4 3 3L21 6.5 19.5 5l-6 7.5-3-3L4 14.5l2.5 1z"/></svg>',options:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 12a8 8 0 1 1 16 0H4zm8-6a6 6 0 0 0-5.65 4h11.3A6 6 0 0 0 12 6zm0 12a6 6 0 0 0 5.65-4H6.35A6 6 0 0 0 12 18z"/></svg>',earnings:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2 4v2h10V7H7zm0 4v2h10v-2H7zm0 4v2h6v-2H7z"/></svg>',lookup:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 3a7 7 0 0 1 5.47 11.34l4.1 4.09-1.42 1.42-4.09-4.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>',soxl:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 17.25 9.5 9l3.5 4.5L17 8l4 9.25H3zM5 19h14v2H5v-2z"/></svg>',txf:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 18h16v2H4v-2zm1.5-3.5 3.2-4.2 2.8 3.3L16 8l4 6.5H5.5zM7 4h2v2H7V4zm4 0h2v2h-2V4zm4 0h2v2h-2V4z"/></svg>',podcasts:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 0 0-9 9v7a2 2 0 0 0 2 2h3v-8H7v-1a5 5 0 0 1 10 0v1h-1v8h3a2 2 0 0 0 2-2v-7a9 9 0 0 0-9-9zm-4 11v5H5v-5h3zm11 5h-3v-5h3v5zM12 7a3 3 0 0 0-3 3v1h6v-1a3 3 0 0 0-3-3z"/></svg>',letters:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm8 8.2L5.2 6.5 4 7.9l8 6.2 8-6.2-1.2-1.4L12 12.2z"/></svg>',manbao:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h11l4 4v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm10 1.5V8h3.5L15 4.5zM7 11h10v1.6H7V11zm0 3.4h10v1.6H7v-1.6zM7 18h6v1.6H7V18z"/></svg>',paper:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 14.93V17h-2v-.07A8.01 8.01 0 0 1 5.07 13H7v-2H5.07A8.01 8.01 0 0 1 11 5.07V7h2V5.07A8.01 8.01 0 0 1 18.93 11H17v2h1.93A8.01 8.01 0 0 1 13 16.93z"/></svg>',more:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 10h4v4H5v-4zm5 0h4v4h-4v-4zm5 0h4v4h-4v-4z"/></svg>'},it={godzilla:"godzilla","godzilla-playbook":"godzilla",playbook:"godzilla",哥吉拉:"godzilla",哥吉拉心法:"godzilla",jensen:"jensen",huang:"jensen","jensen-huang":"jensen",nvidia:"jensen","jen-hsun":"jensen",etl:"jensen",黃仁勳:"jensen",黄仁勋:"jensen",gooaye:"gooaye",股癌:"gooaye",xiaojun:"xiaojun",張小珺:"xiaojun",张小珺:"xiaojun",whynottv:"whynottv",whynot:"whynottv",WhynotTV:"whynottv","zhang-junan":"zhang-junan",zhangjunan:"zhang-junan",張濬安:"zhang-junan",张浚安:"zhang-junan"};function Nt(){const a=(location.hash||"").replace(/^#/,"").split(/[/?&]/).filter(Boolean).map(d=>{try{return decodeURIComponent(d)}catch{return d}}),i=a[0]||"",r=i.toLowerCase();if(it[r]||it[i])return{view:"podcasts",sub:it[r]||it[i],parts:a.slice(1)};const o=We[r]||We[i]||"today",l=a.slice(1);let c=l[0]||null;o==="podcasts"&&c&&(c=Aa(c));let u=null;if(o==="letters"){const d=l.find(g=>/^\d{4}$/.test(g)),p=l.some(g=>String(g).toLowerCase()==="special");p?u="special":d&&(u=d);const h=p?"special":d||c;h&&(c=da(h))}if(o==="manbao"&&c&&(c=qa(c)),o==="research"&&c){if(c.toLowerCase()==="shelf"&&l[1])return{view:o,sub:"menu",shelf:l[1],parts:l};c=ka(c)}return{view:o,sub:c,parts:l,shelf:null,letterYear:u}}function Jc(){return Nt().view}function js(e,t){const a=ua[e.id]||"";return`
      <button type="button"
        class="nav-item"
        data-nav="${e.id}"
        data-variant="${t}"
        aria-label="${s(e.label)}"
        aria-current="false">
        <span class="nav-icon">${a}</span>
        <span class="nav-label">${s(e.label)}</span>
      </button>`}function Zc(e){return Na().map(t=>js(t,e)).join("")}function Kc(){const e=Object.fromEntries(Na().map(r=>[r.id,r])),t=Yc.map(r=>js(e[r],"mobile")).join(""),a=`
      <button type="button"
        class="nav-item nav-more-btn"
        data-nav-more
        data-variant="mobile"
        aria-label="${s(n("navMore"))}"
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-controls="nav-more-sheet"
        aria-current="false">
        <span class="nav-icon">${ua.more}</span>
        <span class="nav-label">${s(n("navMore"))}</span>
      </button>`,i=Cs.map(r=>{const o=e[r],l=ua[r]||"";return`
        <button type="button"
          class="nav-more-item"
          data-nav="${o.id}"
          aria-label="${s(o.label)}"
          aria-current="false">
          <span class="nav-icon">${l}</span>
          <span class="nav-label">${s(o.label)}</span>
        </button>`}).join("");return`
    <nav class="nav-bottom" aria-label="${s(n("navMain"))}">
      ${t}
      ${a}
    </nav>
    <div id="nav-more-sheet" class="nav-more-sheet" hidden>
      <button type="button" class="nav-more-backdrop" data-more-close aria-label="${s(n("navMoreClose"))}"></button>
      <div class="nav-more-panel" role="dialog" aria-modal="true" aria-label="${s(n("navMore"))}">
        <div class="nav-more-grabber" aria-hidden="true"></div>
        <div class="nav-more-head">
          <h2 class="nav-more-title">${s(n("navMore"))}</h2>
          <button type="button" class="nav-more-close" data-more-close aria-label="${s(n("navMoreClose"))}">×</button>
        </div>
        <div class="nav-more-list">
          ${i}
        </div>
      </div>
    </div>`}function Xc(e,t){const a=e.top5||[],i=e.us||[],r=e.tw||[],o=s(n("disclaimer")),l=Gc(),c="/just-math-and-luck/logo.svg?v=5";return Ma=Wc(t,e.asOf),`
    <a class="skip-link" href="#main-content">${s(n("skipToContent"))}</a>
    <header class="site-chrome">
      <div class="chrome-row">
        <div class="chrome-brand">
          <img class="brand-mark" src="${c}" width="40" height="40" alt="每日數學選股" decoding="async" />
          <div class="brand-text">
            <h1>${s(n("siteTitle"))}</h1>
            <p class="brand-meta"><span id="brand-asof">${s(n("dataAsOf"))} ${Oc(e.asOf)}</span><span id="lq-live-suffix" class="lq-live-suffix" hidden aria-live="polite"></span></p>
          </div>
        </div>
        <div class="chrome-actions">
          ${Is()}
          <nav class="nav-desktop" aria-label="${s(n("navMain"))}">
            ${Zc("desktop")}
          </nav>
        </div>
      </div>
      <p class="disclaimer-line" role="note">${o}</p>
      <div class="market-strip-wrap" aria-label="${s(n("marketQuotes"))}">
        <div class="market-strip-side">
          <span class="market-strip-label">${s(n("hot"))}</span>
          ${ld()}
        </div>
        ${Hc(e.indices||{})}
      </div>
      ${xl()}
      ${Hl()}
    </header>

    <main class="view-host" id="main-content" tabindex="-1">
      <div class="view" id="view-today" data-view="today" hidden>
        <span id="today" class="view-anchor" tabindex="-1"></span>
        <header class="view-header view-header-tight">
          <h2 class="view-title">${s(n("todayPicks"))}</h2>
          ${e.timezoneNote?`<p class="tz-note" role="note">${s(Ec(e.timezoneNote))}</p>`:""}
        </header>
        ${Hi(e.marketRegime)}
        <div class="tabs market-tabs" role="tablist" aria-label="${s(n("market"))}">
          <button type="button" class="tab-btn active" data-tab="us" role="tab" aria-selected="true">${T("usStock",n("usStock"))}（${i.length}）</button>
          <button type="button" class="tab-btn" data-tab="tw" role="tab" aria-selected="false">${T("twStock",n("twStock"))}（${r.length}）</button>
        </div>
        ${Bc()}
        <div class="panel active" id="panel-us" role="tabpanel">
          <section class="section">
            <h2 class="section-title">${s(n("usTop"))}</h2>
            ${jn(a,"US")}
          </section>
          <section class="section">
            <div class="section-head-row"><h2 class="section-title">${s(n("usList"))}</h2>${xn(i)}</div>
            <div class="table-wrap table-wrap--picks" role="region" tabindex="0" aria-label="${s(n("usList"))}">
              <table class="stock-table pick-table">
                <thead>${l}</thead>
                <tbody>${Ln(i)}</tbody>
              </table>
            </div>
            <div class="mobile-list">${Cn(i)}</div>
            ${Pn(e,"US")}
          </section>
        </div>
        <div class="panel" id="panel-tw" role="tabpanel">
          <section class="section">
            <h2 class="section-title">${s(n("twTop"))}</h2>
            ${jn(a,"TW")}
          </section>
          <section class="section">
            <div class="section-head-row"><h2 class="section-title">${s(n("twList"))}</h2>${xn(r)}</div>
            <div class="table-wrap table-wrap--picks" role="region" tabindex="0" aria-label="${s(n("twList"))}">
              <table class="stock-table pick-table">
                <thead>${l}</thead>
                <tbody>${Ln(r)}</tbody>
              </table>
            </div>
            <div class="mobile-list">${Cn(r)}</div>
            ${Pn(e,"TW")}
          </section>
        </div>
      </div>
      <div class="view" id="view-logic" data-view="logic" hidden>
        <span id="logic" class="view-anchor" tabindex="-1"></span>
        ${_i(e)}
      </div>

      <div class="view" id="view-research" data-view="research" hidden>
        <span id="research" class="view-anchor" tabindex="-1"></span>
        ${wr()}
      </div>

      <div class="view" id="view-strategies" data-view="strategies" hidden>
        <span id="strategies" class="view-anchor" tabindex="-1"></span>
        ${Xi()}
      </div>

      <div class="view" id="view-options" data-view="options" hidden>
        <span id="options" class="view-anchor" tabindex="-1"></span>
        ${sr()}
      </div>

      <div class="view" id="view-earnings" data-view="earnings" hidden>
        <span id="earnings" class="view-anchor" tabindex="-1"></span>
        ${ir()}
      </div>

      <div class="view" id="view-lookup" data-view="lookup" hidden>
        <span id="lookup" class="view-anchor" tabindex="-1"></span>
        <span id="quote" class="view-anchor" tabindex="-1"></span>
        ${nr()}
      </div>

      <div class="view" id="view-soxl" data-view="soxl" hidden>
        <span id="soxl" class="view-anchor" tabindex="-1"></span>
        ${rr()}
      </div>

      <div class="view" id="view-txf" data-view="txf" hidden>
        <span id="txf" class="view-anchor" tabindex="-1"></span>
        <span id="futures-tw" class="view-anchor" tabindex="-1"></span>
        ${lr()}
      </div>

      <div class="view" id="view-podcasts" data-view="podcasts" hidden>
        <span id="podcasts" class="view-anchor" tabindex="-1"></span>
        <span id="godzilla" class="view-anchor" tabindex="-1"></span>
        <span id="jensen" class="view-anchor" tabindex="-1"></span>
        <span id="xiaojun" class="view-anchor" tabindex="-1"></span>
        <span id="whynottv" class="view-anchor" tabindex="-1"></span>
        <span id="zhang-junan" class="view-anchor" tabindex="-1"></span>
        ${pc()}
      </div>

      <div class="view" id="view-letters" data-view="letters" hidden>
        <span id="letters" class="view-anchor" tabindex="-1"></span>
        ${Pc()}
      </div>

      <div class="view" id="view-manbao" data-view="manbao" hidden>
        <span id="manbao" class="view-anchor" tabindex="-1"></span>
        ${qc()}
      </div>

      <div class="view" id="view-paper" data-view="paper" hidden>
        <span id="paper" class="view-anchor" tabindex="-1"></span>
        ${pi(t)}
      </div>
    </main>

    ${Kc()}

    <footer class="site-footer">${s(n("footer"))}</footer>
  `}let je=null;function Qc(){try{return typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function mt(e,t){const a=e.querySelector("#nav-more-sheet"),i=e.querySelector("[data-nav-more]");if(!a||!i)return;if(je&&(clearTimeout(je),je=null),t){a.hidden=!1,requestAnimationFrame(()=>{requestAnimationFrame(()=>{a.hidden||a.classList.add("is-open")})}),i.setAttribute("aria-expanded","true"),document.body.classList.add("nav-more-open");return}const r=a.classList.contains("is-open")||!a.hidden;if(a.classList.remove("is-open"),i.setAttribute("aria-expanded","false"),document.body.classList.remove("nav-more-open"),!r||Qc()){a.hidden=!0;return}je=setTimeout(()=>{a.hidden=!0,je=null},340)}function ed(e,t){const a=Cs.includes(t);e.querySelectorAll(".nav-item[data-nav]").forEach(r=>{const o=r.dataset.nav===t;r.classList.toggle("is-active",o),r.setAttribute("aria-current",o?"page":"false")});const i=e.querySelector("[data-nav-more]");i&&(i.classList.toggle("is-active",a),i.setAttribute("aria-current",a?"true":"false")),e.querySelectorAll(".nav-more-item").forEach(r=>{const o=r.dataset.nav===t;r.classList.toggle("is-active",o),r.setAttribute("aria-current",o?"page":"false")})}function td(e){const t=n("siteTitle"),a=Na().find(i=>i.id===e);document.title=a!=null&&a.label?`${a.label} · ${t}`:t}function ad(e){var a;const t=(a=e==null?void 0:e.querySelector)==null?void 0:a.call(e,"#main-content");if(t)try{t.focus({preventScroll:!0})}catch{t.focus()}}function yt(e,t,{updateHash:a=!0,scrollTop:i=!0}={}){const r=We[t]||"today";if(e.querySelectorAll(".view").forEach(o=>{const l=o.dataset.view===r;o.hidden=!l,o.classList.toggle("is-active",l)}),ed(e,r),mt(e,!1),td(r),a){const o=`#${r}`;location.hash!==o&&history.replaceState(null,"",o)}return i&&(window.scrollTo(0,0),ad(e)),r}let rt=null,lt=null,ot=null;function nd(e){const t=(o,l)=>{const c=yt(e,o,l);return Rt(c),c};e.querySelectorAll(".nav-item[data-nav], .nav-more-item[data-nav]").forEach(o=>{o.addEventListener("click",()=>t(o.dataset.nav))}),ot&&e.removeEventListener("click",ot),ot=o=>{var c,u;const l=(u=(c=o.target)==null?void 0:c.closest)==null?void 0:u.call(c,"[data-jump]");l&&e.contains(l)&&t(l.dataset.jump)},e.addEventListener("click",ot);const a=e.querySelector("[data-nav-more]");a&&a.addEventListener("click",()=>{const o=a.getAttribute("aria-expanded")==="true";mt(e,!o)}),e.querySelectorAll("[data-more-close]").forEach(o=>{o.addEventListener("click",()=>mt(e,!1))}),lt&&window.removeEventListener("keydown",lt),lt=o=>{o.key==="Escape"&&mt(e,!1)},window.addEventListener("keydown",lt),rt&&window.removeEventListener("hashchange",rt),rt=()=>{const o=Nt(),l=yt(e,o.view,{updateHash:!1});Rt(l,o).then(()=>sd(o))},window.addEventListener("hashchange",rt);const i=Nt(),r=!!(i.sub||i.shelf);return yt(e,i.view,{updateHash:!r,scrollTop:!1}),{go:t}}function sd(e){e&&(e.view==="podcasts"&&hc(e.sub||"menu",{syncUrl:!1}),e.view==="research"&&Ar(e.sub||"menu",{syncUrl:!1,shelf:e.shelf||null}),e.view==="letters"&&Mt(e.sub||"menu",{syncUrl:!1,year:e.letterYear}),e.view==="manbao"&&ks(e.sub||"menu",{syncUrl:!1}))}const As="jml-marquee-static";function Ra(){try{return localStorage.getItem(As)==="1"}catch{return!1}}function pa(e){document.documentElement.classList.toggle("marquee-static",!!e)}const id='<svg class="marquee-toggle-icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><rect x="3.5" y="3" width="3" height="10" rx="1"/><rect x="9.5" y="3" width="3" height="10" rx="1"/></svg>',rd='<svg class="marquee-toggle-icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M4.5 2.8v10.4a.6.6 0 0 0 .92.5l8.1-5.2a.6.6 0 0 0 0-1L5.42 2.3a.6.6 0 0 0-.92.5z"/></svg>';function zs(e){return`${e?rd:id}<span class="marquee-toggle-text">${s(n(e?"marqueePlay":"marqueePause"))}</span>`}function ld(){const e=Ra();return`<button type="button" class="marquee-toggle" data-marquee-toggle
    title="${s(n(e?"marqueePlayHint":"marqueePauseHint"))}">${zs(e)}</button>`}function od(e){pa(Ra());const t=e.querySelector("[data-marquee-toggle]");!t||t.dataset.bound==="1"||(t.dataset.bound="1",t.addEventListener("click",()=>{const a=!document.documentElement.classList.contains("marquee-static");try{localStorage.setItem(As,a?"1":"0")}catch{}pa(a),t.innerHTML=zs(a),t.title=n(a?"marqueePlayHint":"marqueePauseHint"),a&&document.querySelectorAll(".index-marquee").forEach(i=>{i.scrollLeft=0})}))}pa(Ra());function cd(e){const t=e.querySelector(".index-marquee");if(!t||t.dataset.marqueeBound==="1")return;t.dataset.marqueeBound="1";const a=()=>t.classList.add("is-paused"),i=()=>t.classList.remove("is-paused");t.addEventListener("pointerdown",a),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("pointerleave",i),t.addEventListener("touchstart",a,{passive:!0}),t.addEventListener("touchend",i,{passive:!0}),t.addEventListener("touchcancel",i,{passive:!0})}function dd(e){const t=e.querySelectorAll(".tab-btn"),a=i=>{t.forEach(r=>{const o=r.dataset.tab===i;r.classList.toggle("active",o),r.setAttribute("aria-selected",o?"true":"false")}),e.querySelectorAll(".panel").forEach(r=>{r.classList.toggle("active",r.id===`panel-${i}`)})};t.forEach(i=>{i.addEventListener("click",()=>a(i.dataset.tab))}),e.querySelectorAll("[data-tab-jump]").forEach(i=>{i.addEventListener("click",()=>{var l;const r=i.dataset.tabJump;a(r);const o=e.querySelector(`.tab-btn[data-tab="${r}"]`);if(o){o.focus({preventScroll:!0});const c=(l=window.matchMedia)==null?void 0:l.call(window,"(prefers-reduced-motion: reduce)").matches;o.scrollIntoView({block:"nearest",behavior:c?"auto":"smooth"})}})})}let Be=null,qs=null;async function Ds(e){const t=Be,a=qs,i=Jc();e.innerHTML=Xc(t,a),qe=new Map,document.title=n("siteTitle"),Qt(),nd(e);const r=Nt(),o=!!(r.sub||r.shelf);yt(e,i,{updateHash:!o,scrollTop:!1}),dd(e),Vc(e),cd(e),od(e),hi(e);const l=await Promise.allSettled([Cl("#us-macro-strip"),_l("#tw-macro-strip"),a?sa(e,a):null]);for(const c of l)c.status==="rejected"&&console.warn("strip init failed",c.reason);Ws(e),await Rt(r.view,r),hl(e),pd()}let qe=new Map;const ud={strategies:()=>ar("#xq-root"),research:e=>zr("#rl-root",void 0,{category:e.view==="research"&&e.sub||"menu",shelf:e.view==="research"?e.shelf:null,syncUrl:!1}),options:()=>re(()=>import("./options-DsYwF4Vg.js"),[]).then(e=>e.initOptions("#uo-root")),earnings:()=>re(()=>import("./earnings-BNtFCjxx.js"),[]).then(e=>e.initEarnings("#er-root")),lookup:()=>re(()=>import("./lookup-C17wLrU_.js"),[]).then(e=>e.initLookup("#lk-root")),soxl:()=>re(()=>import("./soxl-CqcX17_U.js"),[]).then(e=>e.initSoxl("#sx-root")),txf:()=>re(()=>import("./txf-8_r-XSz0.js"),[]).then(e=>e.initTxf("#txf-root")),podcasts:e=>gc("#pc-root",{category:e.view==="podcasts"&&e.sub||"menu",syncUrl:!1}),letters:e=>xc("#lt-root",{category:e.view==="letters"&&e.sub||"menu",year:e.view==="letters"?e.letterYear:void 0,syncUrl:!1}),manbao:e=>Dc("#mb-root",{category:e.view==="manbao"&&e.sub||"menu",syncUrl:!1})};function Rt(e,t=null){const a=We[e]||e,i=ud[a];if(!i)return Promise.resolve(!1);if(qe.has(a))return qe.get(a);const r=t&&(We[t.view]||t.view)===a?t:{view:a},o=Promise.resolve().then(()=>i(r)).then(()=>(gl(),!0)).catch(l=>(console.warn(`section ${a} init failed`,l),qe.delete(a),!1));return qe.set(a,o),o}function pd(){const e=()=>{for(const t of["strategies","earnings","txf","soxl"])Rt(t)};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:4e3}):window.setTimeout(e,2500)}async function hd(){const e=document.getElementById("app");!e||!Be||(ms(),await Ds(e))}async function gd(){try{const e=await fetch(Nc);return e.ok?await e.json():null}catch{return null}}function fd(e,t){var o,l,c;const a=(o=e==null?void 0:e.indices)==null?void 0:o.usdTwd,i=(l=t==null?void 0:t.latest)==null?void 0:l.close,r=(c=t==null?void 0:t.latest)==null?void 0:c.date;return!a||a.taipeiClose!=null||!Number.isFinite(i)||i<20||i>50||!/^\d{4}-\d{2}-\d{2}$/.test(r||"")||(a.taipeiClose=i,a.taipeiCloseDate=r),e}async function md(){try{const e=await fetch(Rc);return e.ok?await e.json():null}catch{return null}}const yd={tw:[1e3,2e5],otc:[20,2e3]};function vd(e,t){const a=e==null?void 0:e.indices;if(!a)return e;const i=/^\d{4}-\d{2}-\d{2}$/.test(e.usCloseDate||"")?e.usCloseDate:null;for(const o of["spx","nasdaq","sox"]){const l=a[o];l&&!l.date&&i&&l.value!=null&&l.session!=="intraday"&&(l.date=i)}const r=/^\d{4}-\d{2}-\d{2}$/.test(e.twCloseDate||"")?e.twCloseDate:null;for(const o of["tw","otc"]){const l=a[o];l&&!l.date&&r&&l.value!=null&&(l.date=r);const c=t==null?void 0:t[o];if(!c||!/^\d{4}-\d{2}-\d{2}$/.test(c.date||""))continue;const[u,d]=yd[o];if(!Number.isFinite(c.value)||c.value<u||c.value>d||c.dayPct!=null&&!(Number.isFinite(c.dayPct)&&Math.abs(c.dayPct)<=11))continue;const p=(l==null?void 0:l.date)||r;p&&c.date<=p||(a[o]={name:(l==null?void 0:l.name)||c.name,date:c.date,value:c.value,dayAbs:c.dayAbs??null,dayPct:c.dayPct??null,source:c.source,sourceUrl:c.sourceUrl,...c.stale?{stale:!0}:{}})}return e}async function ha(){const e=document.getElementById("app"),t=Us();Qt();const a=document.getElementById("loading");a&&(a.textContent=n("loading"));try{const i=gd(),r=md(),o=gi(),l=await fetch(Mc);if(!l.ok)throw new Error(`HTTP ${l.status}`);Be=await l.json(),fd(Be,await i),vd(Be,await r),qs=await o,await t,Qt(),await Ds(e),ha._langHooked||(ha._langHooked=!0,Bs(()=>{hd()}))}catch(i){e.innerHTML=`<div class="error">${s(n("loadError",{msg:i.message}))}</div>`}}function $d(){if(!("serviceWorker"in navigator))return;const e="/just-math-and-luck/",t=`${e}sw.js`,a="jml-sw-controller-reload";navigator.serviceWorker.addEventListener("controllerchange",()=>{try{if(sessionStorage.getItem(a)==="1"){sessionStorage.removeItem(a);return}sessionStorage.setItem(a,"1")}catch{}window.location.reload()}),window.addEventListener("load",()=>{navigator.serviceWorker.register(t,{scope:e}).catch(()=>{})})}const An="jml-pwa-hint-dismissed";function bd(){try{if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0)return!0}catch{}return!1}function kd(){return/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")}function Sd(){var r;if(bd()||!kd())return;try{if(localStorage.getItem(An)==="1")return}catch{return}if(document.getElementById("pwa-install-hint"))return;const e=document.createElement("div");e.id="pwa-install-hint",e.className="pwa-install-hint",e.setAttribute("role","status");const a=/iPhone|iPad|iPod/i.test(navigator.userAgent||"")?"可「分享 → 加入主畫面」離線開啟":"可加入主畫面，離線也能開";e.innerHTML=`<span class="pwa-install-hint__text">${a}</span><button type="button" class="pwa-install-hint__close" aria-label="關閉">×</button>`,document.body.appendChild(e);const i=()=>{e.remove();try{localStorage.setItem(An,"1")}catch{}};(r=e.querySelector(".pwa-install-hint__close"))==null||r.addEventListener("click",i),window.setTimeout(()=>{e.isConnected&&e.classList.add("pwa-install-hint--fade")},8e3),window.setTimeout(()=>{e.isConnected&&i()},12e3)}$d();ha();window.setTimeout(()=>{try{Sd()}catch{}},2500);export{ir as a,nr as b,rr as c,lr as d,s as e,Or as f,Ot as g,A as n,sr as r,n as t};
