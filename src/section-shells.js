/**
 * Section shells (load speed, 2026-10-31; expanded to all 11 lazy routes, 2026-12-20).
 * The static header/disclaimer/root markup for every non-今日 route lives here so main.js can
 * paint every view's shell from the entry bundle, while heavy logic modules + route CSS load
 * as separate chunks on first visit.
 * Markup is moved verbatim; each module re-exports its render function for tests/back-compat.
 */
import { term, escapeHtml } from "./glossary.js";
import { t } from "./i18n.js";

export function renderLookupSection() {
  return `
    <section class="section lookup-section" aria-label="${escapeHtml(t("lookupTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${escapeHtml(t("lookupTitle"))}</h2>
        <p class="view-lead">${escapeHtml(t("lookupLead"))}</p>
      </header>
      <p class="lk-disclaimer lk-disclaimer-top" role="note">${escapeHtml(t("lookupDisclaimer"))}</p>
      <div class="lk-market-tabs" role="tablist" aria-label="${escapeHtml(t("market"))}">
        <button type="button" class="lk-tab is-active" data-lk-market="US" role="tab" aria-selected="true">${escapeHtml(t("usStock"))}</button>
        <button type="button" class="lk-tab" data-lk-market="TW" role="tab" aria-selected="false">${escapeHtml(t("twStock"))}</button>
      </div>
      <form class="lk-form" data-lk-form>
        <label class="lk-label" for="lk-input">${escapeHtml(t("lookupInputLabel"))}</label>
        <div class="lk-row">
          <input id="lk-input" class="lk-input" name="symbol" type="text" autocomplete="off" spellcheck="false"
            placeholder="${escapeHtml(t("lookupPlaceholderUs"))}" data-lk-input />
          <button type="submit" class="lk-submit">${escapeHtml(t("lookupSearch"))}</button>
        </div>
        <p class="lk-hint" data-lk-hint>${escapeHtml(t("lookupHintUs"))}</p>
      </form>
      <div id="lk-root" class="lk-root" aria-live="polite">
        <p class="lk-muted">${escapeHtml(t("lookupIdle"))}</p>
      </div>
    </section>`;
}

export function renderOptionsSection() {
  return `
    <section class="section options-section" aria-label="${escapeHtml(t("optionsTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${escapeHtml(t("optionsTitle"))}</h2>
        <p class="view-lead">${escapeHtml(t("optionsLead"))}</p>
      </header>
      <p class="uo-disclaimer uo-disclaimer-top" role="note">${escapeHtml(t("optionsDisclaimer"))}</p>
      <div id="uo-root" class="uo-root">
        <p class="uo-loading">${escapeHtml(t("loading"))}</p>
      </div>
    </section>`;
}

export function renderEarningsSection() {
  return `
    <section class="section earnings-section" aria-label="${escapeHtml(t("earningsTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${escapeHtml(t("earningsTitle"))}</h2>
        <p class="view-lead">${escapeHtml(t("earningsLead"))}</p>
      </header>
      <p class="er-disclaimer er-disclaimer-top" role="note">${escapeHtml(t("earningsDisclaimer"))}</p>
      <div id="er-root" class="er-root">
        <p class="er-loading">${escapeHtml(t("loading"))}</p>
      </div>
    </section>`;
}

export function renderSoxlSection() {
  return `
    <section class="section soxl-section" aria-label="${escapeHtml(t("soxlTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${escapeHtml(t("soxlTitle"))}</h2>
        <p class="view-lead">${escapeHtml(t("soxlLead"))}</p>
      </header>
      <p class="sx-disclaimer sx-disclaimer-top" role="note">${escapeHtml(t("soxlDisclaimer"))}</p>
      <div id="sx-root" class="sx-root">
        <p class="sx-loading">${escapeHtml(t("loading"))}</p>
      </div>
    </section>`;
}

export function renderTxfSection() {
  return `
    <section class="section txf-section" aria-label="${escapeHtml(t("txfTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${escapeHtml(t("txfTitle"))}</h2>
        <p class="view-lead">${escapeHtml(t("txfLead"))}</p>
      </header>
      <p class="txf-disclaimer txf-disclaimer-top" role="note">${escapeHtml(t("txfDisclaimer"))}</p>
      <div id="txf-root" class="txf-root">
        <p class="txf-loading">${escapeHtml(t("loading"))}</p>
      </div>
    </section>`;
}

export function renderStrategiesSection(placeholder = true) {
  return `
    <section class="section xq-section" id="strategies">
      <h2 class="section-title">${term("strategyScreen", t("strategyScreen"))}</h2>
      <p class="view-lead-tight">${escapeHtml(t("strategyLead"))}</p>
      <div id="xq-root" class="xq-root" aria-label="${escapeHtml(t("strategyScreen"))}">
        ${
          placeholder
            ? `<p class="xq-loading">${escapeHtml(t("strategyLoading"))}</p>`
            : ""
        }
      </div>
    </section>
  `;
}

export function renderResearchSection(placeholder = true) {
  return `
    <section class="section research-section" aria-labelledby="research-heading">
      <header class="view-header view-header-tight">
        <h2 class="view-title" id="research-heading">${escapeHtml(t("researchTitle"))}</h2>
        <p class="view-lead view-lead-tight">${escapeHtml(t("researchLead"))}</p>
      </header>
      <p class="rl-banner" role="note">${escapeHtml(t("researchMathGateBanner"))}</p>
      <div id="rl-root" class="rl-root" data-placeholder="${placeholder ? "1" : "0"}">
        <p class="rl-loading">${escapeHtml(t("loading"))}</p>
      </div>
    </section>`;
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

export function renderLettersSection() {
  return `
    <section class="section letters-section" aria-label="${escapeHtml(t("lettersTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${escapeHtml(t("lettersTitle"))}</h2>
        <p class="view-lead">${escapeHtml(t("lettersLead"))}</p>
      </header>
      <p class="pc-disclaimer" role="note">${escapeHtml(t("lettersDisclaimer"))}</p>
      <div id="lt-root"><div id="lt-host"></div></div>
    </section>`;
}

export function renderManbaoSection() {
  return `
    <section class="section manbao-section" aria-label="${escapeHtml(t("manbaoTitle"))}">
      <header class="view-header">
        <h2 class="view-title">${escapeHtml(t("manbaoTitle"))}</h2>
        <p class="view-lead">${escapeHtml(t("manbaoLead"))}</p>
      </header>
      <p class="pc-disclaimer" role="note">${escapeHtml(t("manbaoDisclaimer"))}</p>
      <div id="mb-root"><div id="mb-host"></div></div>
    </section>`;
}

export function renderPaperShell() {
  return `
    <section class="section paper-section">
      <h2 class="section-title">${term("paperTrade", t("paper"))}</h2>
      <p class="paper-loading">${escapeHtml(t("loading"))}</p>
    </section>`;
}
