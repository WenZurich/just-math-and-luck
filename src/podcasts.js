/**
 * 名人podcast — category menu hub (not one flat undifferentiated page).
 * Taxonomy by host/show; US/TW labeled. Math gate CLOSED — candidate/watch.
 */
import { escapeHtml } from "./glossary.js";
import { t } from "./i18n.js";

/**
 * Load speed: each show (哥吉拉 / 黃仁勳 / 股癌 / 張小珺 / WhynotTV / 張濬安) is its own
 * JS+CSS chunk, fetched the first time that show's tab opens. The 名人podcast menu,
 * tabs and featured card shells stay in this module, so 今日 and every other page no
 * longer download/parse ~50KB of show code and ~40KB of show CSS they never use.
 * Each loader resolves to { html?: () => string, init: (selector) => any, root }.
 */
const SHOW_LOADERS = {
  godzilla: () => import("./godzilla.js").then((m) => ({ init: m.initGodzilla, root: "#gz-root" })),
  jensen: () => import("./jensen.js").then((m) => ({ init: m.initJensen, root: "#jh-root" })),
  gooaye: () =>
    import("./gooaye.js").then((m) => ({ html: m.gooayeDetailHtml, init: m.initGooaye, root: "#gy-root" })),
  xiaojun: () =>
    import("./xiaojun.js").then((m) => ({ html: m.xiaojunDetailHtml, init: m.initXiaojun, root: "#xj-root" })),
  whynottv: () =>
    import("./whynottv.js").then((m) => ({ html: m.whynottvDetailHtml, init: m.initWhynottv, root: "#wn-root" })),
  "zhang-junan": () =>
    import("./zhang-junan.js").then((m) => ({
      html: m.zhangJunanDetailHtml,
      init: m.initZhangJunan,
      root: "#zj-root",
    })),
};
/** Loading line shown while a library show's chunk downloads (same copy the show uses for its data). */
const SHOW_LOADING_KEY = {
  gooaye: "gooayeLoading",
  xiaojun: "xiaojunLoading",
  whynottv: "whynottvLoading",
  "zhang-junan": "zhangJunanLoading",
};
const showLoads = new Map();

function loadShow(catId) {
  const load = SHOW_LOADERS[catId];
  if (!load) return Promise.resolve(null);
  if (!showLoads.has(catId)) {
    showLoads.set(
      catId,
      load().catch((err) => {
        showLoads.delete(catId); // allow retry (e.g. back online)
        throw err;
      })
    );
  }
  return showLoads.get(catId);
}

function showLoadingHtml(catId) {
  return `<p class="pc-show-loading" role="status">${escapeHtml(t(SHOW_LOADING_KEY[catId] || "loading"))}</p>`;
}

/** Fetch the show chunk, then paint/init it — only if the user is still on that tab. */
function mountShow(root, cat, panel) {
  loadShow(cat)
    .then((show) => {
      if (!show || activeCategory !== cat || !panel.isConnected) return;
      if (show.html) panel.innerHTML = show.html();
      show.init(show.root);
    })
    .catch((err) => {
      console.warn(`podcast show ${cat} load failed`, err);
      if (activeCategory !== cat || !panel.isConnected) return;
      const sel = showRootFor(cat);
      const slot = (sel && panel.querySelector(sel)) || panel;
      slot.innerHTML = `
        <div class="pc-show-error" role="alert">
          <p>${escapeHtml(t("podcastsShowLoadFailed"))}</p>
          <button type="button" class="pc-show-retry">${escapeHtml(t("lookupRetry"))}</button>
        </div>`;
      slot.querySelector(".pc-show-retry")?.addEventListener("click", () => {
        paintPodcasts(root, cat, { syncUrl: false });
      });
    });
}

/** Featured cards keep their header while the chunk loads; only their body slot shows the error. */
function showRootFor(cat) {
  return cat === "godzilla" ? "#gz-root" : cat === "jensen" ? "#jh-root" : null;
}

/** Host/show categories from current content only. */
export const PODCAST_CATEGORIES = [
  {
    id: "godzilla",
    titleKey: "godzillaTitle",
    handleKey: "podcastsGodzillaHandle",
    blurbKey: "godzillaLead",
    marketKey: "godzillaUsFocus",
    market: "US",
    featured: true,
  },
  {
    id: "jensen",
    titleKey: "jensenTitle",
    handleKey: "jensenHandle",
    blurbKey: "jensenLead",
    marketKey: "jensenUsFocus",
    market: "US",
    featured: true,
  },
  {
    id: "gooaye",
    titleKey: "podcastsGooayeTitle",
    handleKey: null,
    blurbKey: "podcastsGooayeLead",
    marketKey: "podcastsGooayeMarket",
    market: "TW",
    featured: false,
  },
  {
    id: "xiaojun",
    titleKey: "podcastsXiaojunTitle",
    handleKey: "podcastsXiaojunHandle",
    blurbKey: "podcastsXiaojunLead",
    marketKey: "podcastsXiaojunMarket",
    market: "CN",
    featured: false,
  },
  {
    id: "whynottv",
    titleKey: "podcastsWhynottvTitle",
    handleKey: "podcastsWhynottvHandle",
    blurbKey: "podcastsWhynottvLead",
    marketKey: "podcastsWhynottvMarket",
    market: "CN",
    featured: false,
  },
  {
    id: "zhang-junan",
    titleKey: "podcastsZhangJunanTitle",
    handleKey: "podcastsZhangJunanHandle",
    blurbKey: "podcastsZhangJunanLead",
    marketKey: "podcastsZhangJunanMarket",
    market: "TW",
    featured: false,
  },
];

const CAT_ALIASES = {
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
  menu: "menu",
  all: "menu",
  index: "menu",
  "": "menu",
};

/** Shows whose menu card gets a "最新一集・日期・總集數" line from podcast-latest.json. */
const LATEST_IDS = new Set(["gooaye", "xiaojun", "whynottv", "zhang-junan"]);
const LATEST_URL = "./data/podcast-latest.json";
const NEW_WINDOW_DAYS = 7;
let latestPromise = null;

function loadLatest() {
  if (!latestPromise) {
    latestPromise = fetch(LATEST_URL, { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((j) => {
        if (!j) latestPromise = null;
        return j;
      });
  }
  return latestPromise;
}

function fmtLatestDate(ymd) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || "");
  return m ? `${m[1]}/${m[2]}/${m[3]}` : "";
}

function isRecent(ymd) {
  const tms = Date.parse(`${ymd}T00:00:00+08:00`);
  if (!Number.isFinite(tms)) return false;
  const ageDays = (Date.now() - tms) / 86_400_000;
  return ageDays >= -1 && ageDays <= NEW_WINDOW_DAYS;
}

/** Fill the menu cards' latest-episode lines; silently leaves them hidden if the summary is missing. */
async function hydrateLatest(root) {
  const j = await loadLatest();
  const shows = j?.shows;
  if (!shows) return;
  root.querySelectorAll("[data-pc-latest]").forEach((el) => {
    const s = shows[el.dataset.pcLatest];
    const date = fmtLatestDate(s?.latestDate);
    if (!s || !s.latestTitle || !date || !Number.isFinite(s.count)) return;
    const posts = s.kind === "posts";
    const fresh = !posts && isRecent(s.latestDate);
    el.innerHTML = `
      <p class="pc-menu-latest-title">${fresh ? `<span class="pc-menu-new">${escapeHtml(t("podcastsNewBadge"))}</span>` : ""}${escapeHtml(
        t(posts ? "podcastsLatestPost" : "podcastsLatestEpisode", { title: s.latestTitle })
      )}</p>
      <p class="pc-menu-latest-meta">${escapeHtml(
        t(posts ? "podcastsLatestMetaPosts" : "podcastsLatestMeta", { date, n: String(s.count) })
      )}</p>`;
    el.hidden = false;
  });
}

let activeCategory = "menu";
let podcastRootEl = null;

export function normalizePodcastCategory(raw) {
  if (raw == null || raw === "") return "menu";
  const s = String(raw).trim();
  const lower = s.toLowerCase();
  if (CAT_ALIASES[lower]) return CAT_ALIASES[lower];
  if (CAT_ALIASES[s]) return CAT_ALIASES[s];
  if (PODCAST_CATEGORIES.some((c) => c.id === lower)) return lower;
  return "menu";
}

function featuredGodzillaCard() {
  return `
    <article class="pc-card pc-card-featured" id="podcast-godzilla" data-podcast="godzilla">
      <header class="pc-card-head">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-featured">${escapeHtml(t("podcastsFeatured"))}</span>
          <span class="pc-card-badge pc-badge-us">${escapeHtml(t("godzillaUsFocus"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${escapeHtml(t("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${escapeHtml(t("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${escapeHtml(t("godzillaTitle"))}</h3>
        <p class="pc-card-handle">${escapeHtml(t("podcastsGodzillaHandle"))}</p>
        <p class="pc-card-blurb">${escapeHtml(t("godzillaLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="gz-disclaimer" role="note">${escapeHtml(t("godzillaDisclaimer"))}</p>
        <div id="gz-root" class="gz-root">${showLoadingHtml("godzilla")}</div>
      </div>
    </article>`;
}

function featuredJensenCard() {
  return `
    <article class="pc-card pc-card-featured pc-card-jensen" id="podcast-jensen" data-podcast="jensen">
      <header class="pc-card-head pc-card-head-jensen">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-featured">${escapeHtml(t("podcastsFeatured"))}</span>
          <span class="pc-card-badge pc-badge-us">${escapeHtml(t("jensenUsFocus"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${escapeHtml(t("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${escapeHtml(t("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${escapeHtml(t("jensenTitle"))}</h3>
        <p class="pc-card-handle">${escapeHtml(t("jensenHandle"))}</p>
        <p class="pc-card-blurb">${escapeHtml(t("jensenLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="jh-disclaimer" role="note">${escapeHtml(t("jensenDisclaimer"))}</p>
        <div id="jh-root" class="jh-root">${showLoadingHtml("jensen")}</div>
      </div>
    </article>`;
}


function categoryMenuCards() {
  return PODCAST_CATEGORIES.map((c) => {
    const mktClass = c.market === "TW" ? "pc-badge-tw" : c.market === "CN" ? "pc-badge-cn" : "pc-badge-us";
    const feat = c.featured
      ? `<span class="pc-card-badge pc-badge-featured">${escapeHtml(t("podcastsFeatured"))}</span>`
      : c.id === "gooaye" || c.id === "xiaojun" || c.id === "whynottv" || c.id === "zhang-junan"
        ? `<span class="pc-card-badge pc-badge-library">${escapeHtml(t(c.id === "gooaye" ? "gooayeLibraryBadge" : c.id === "xiaojun" ? "xiaojunLibraryBadge" : c.id === "whynottv" ? "whynottvLibraryBadge" : "zhangJunanLibraryBadge"))}</span>`
        : `<span class="pc-card-badge pc-badge-stub">${escapeHtml(t("podcastsStubBadge"))}</span>`;
    const handle = c.handleKey
      ? `<p class="pc-menu-handle">${escapeHtml(t(c.handleKey))}</p>`
      : "";
    return `
      <button type="button" class="pc-menu-card" data-pc-cat="${escapeHtml(c.id)}">
        <div class="pc-menu-badges">
          ${feat}
          <span class="pc-card-badge ${mktClass}">${escapeHtml(t(c.marketKey))}</span>
          <span class="pc-card-badge pc-badge-candidate">${escapeHtml(t("godzillaBadgeCandidate"))}</span>
        </div>
        <h3 class="pc-menu-title">${escapeHtml(t(c.titleKey))}</h3>
        ${handle}
        <p class="pc-menu-blurb">${escapeHtml(t(c.blurbKey))}</p>
        ${LATEST_IDS.has(c.id) ? `<div class="pc-menu-latest" data-pc-latest="${escapeHtml(c.id)}" hidden></div>` : ""}
        <span class="pc-menu-cta">${escapeHtml(t("podcastsOpenCategory"))}</span>
      </button>`;
  }).join("");
}

function tabsHtml(active) {
  const items = [
    { id: "menu", label: t("podcastsCatMenu") },
    ...PODCAST_CATEGORIES.map((c) => ({ id: c.id, label: t(c.titleKey) })),
  ];
  return items
    .map((it) => {
      const on = it.id === active ? " is-active" : "";
      return `<button type="button" class="pc-tab${on}" data-pc-cat="${escapeHtml(it.id)}" id="pc-tab-${escapeHtml(it.id)}" role="tab" aria-selected="${it.id === active}" aria-controls="pc-panel" tabindex="${it.id === active ? 0 : -1}">${escapeHtml(it.label)}</button>`;
    })
    .join("");
}

function detailHtml(catId) {
  if (catId === "godzilla") return featuredGodzillaCard();
  if (catId === "jensen") return featuredJensenCard();
  // Library shows: their own shell (gooayeDetailHtml / xiaojunDetailHtml / whynottvDetailHtml /
  // zhangJunanDetailHtml) arrives with the show chunk; until then a one-line loading status.
  if (SHOW_LOADING_KEY[catId]) return showLoadingHtml(catId);
  return `
    <div class="pc-menu" role="group" aria-label="${escapeHtml(t("podcastsCatMenu"))}">
      <p class="pc-menu-lead">${escapeHtml(t("podcastsMenuLead"))}</p>
      <div class="pc-menu-grid">${categoryMenuCards()}</div>
    </div>`;
}

function hashForCategory(catId) {
  if (!catId || catId === "menu") return "#podcasts";
  return `#podcasts/${catId}`;
}

function syncHash(catId) {
  const next = hashForCategory(catId);
  if (location.hash !== next) {
    history.replaceState(null, "", next);
  }
}

function paintPodcasts(root, catId, { syncUrl = true } = {}) {
  const cat = normalizePodcastCategory(catId);
  activeCategory = cat;
  if (syncUrl) syncHash(cat);

  root.innerHTML = `
    <div class="pc-tabs-wrap">
      <div class="pc-tabs" role="tablist" aria-label="${escapeHtml(t("podcastsCategories"))}">
        ${tabsHtml(cat)}
      </div>
    </div>
    <div class="pc-panel" id="pc-panel" role="tabpanel" aria-labelledby="pc-tab-${escapeHtml(cat)}" data-pc-panel="${escapeHtml(cat)}">
      ${detailHtml(cat)}
    </div>`;

  root.querySelectorAll("[data-pc-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      paintPodcasts(root, btn.dataset.pcCat, { syncUrl: true });
    });
  });

  if (cat === "menu") hydrateLatest(root);
  // initGodzilla / initJensen / initGooaye / initXiaojun / initWhynottv / initZhangJunan run from the lazy show chunk.
  const panel = root.querySelector(".pc-panel");
  if (panel && SHOW_LOADERS[cat]) mountShow(root, cat, panel);
}

export function renderPodcastsSection() {
  return `
    <section class="section podcasts-section" aria-label="${escapeHtml(t("podcastsTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${escapeHtml(t("podcastsTitle"))}</h2>
        <p class="view-lead">${escapeHtml(t("podcastsLead"))}</p>
      </header>
      <p class="pc-disclaimer" role="note">${escapeHtml(t("podcastsDisclaimer"))}</p>
      <div id="pc-root" class="pc-root"></div>
    </section>`;
}

export function setPodcastCategory(raw, { syncUrl = true } = {}) {
  if (!podcastRootEl) return { ok: false, reason: "missing-root" };
  paintPodcasts(podcastRootEl, raw, { syncUrl });
  return { ok: true, category: activeCategory };
}

export function getPodcastCategory() {
  return activeCategory;
}

export function initPodcasts(selector = "#pc-root", opts = {}) {
  const root =
    typeof selector === "string" ? document.querySelector(selector) : selector;
  const el = root || document.querySelector("#pc-root");
  if (!el) return { ok: false, reason: "missing-root" };
  podcastRootEl = el;
  const initial = normalizePodcastCategory(opts.category ?? "menu");
  paintPodcasts(el, initial, { syncUrl: opts.syncUrl !== false });
  return { ok: true, category: activeCategory };
}
