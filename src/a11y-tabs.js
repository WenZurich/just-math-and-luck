/**
 * Keyboard + screen-reader support for every role="tablist" on the site (WAI-ARIA Authoring Practices "Tabs").
 *
 * Before 2026-12-09 the site's 7 tab rows (今日 美股/台股, 模擬 台股/美股, 研究 categories, 名人podcast shows,
 * 選擇權 tickers, 查股 market, 策略 categories) announced themselves as tabs but behaved like plain buttons:
 * ←/→ did nothing and every tab was its own Tab-key stop (8 stops to get past 研究's category row).
 *
 * This module adds, without touching any page's own click logic:
 *   - roving tabindex: only the selected tab is in the Tab order (tabindex=0), the rest are tabindex=-1;
 *   - ←/→ (wrap), Home/End move to the neighbouring tab and activate it (same as a click), focus follows;
 *     ↑/↓ also work for vertical rows (aria-orientation="vertical").
 * Pages that re-render their whole tab row on click (研究 / 名人podcast / 選擇權 / 策略) keep focus: the new row's tab
 * at the same index gets focus after the repaint.
 */

const KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"]);

function visibleTabs(list) {
  return [...list.querySelectorAll('[role="tab"]')].filter(
    (t) => t.closest('[role="tablist"]') === list && !t.disabled && t.getAttribute("aria-disabled") !== "true" && !t.hidden,
  );
}

/** Apply roving tabindex to one tablist (selected tab = 0, others = -1; none selected → first = 0). */
export function syncTablist(list) {
  const tabs = visibleTabs(list);
  if (!tabs.length) return;
  let sel = tabs.find((t) => t.getAttribute("aria-selected") === "true");
  if (!sel) sel = tabs[0];
  for (const t of tabs) {
    const want = t === sel ? "0" : "-1";
    if (t.getAttribute("tabindex") !== want) t.setAttribute("tabindex", want);
  }
}

export function syncAllTablists(root) {
  (root || document).querySelectorAll('[role="tablist"]').forEach(syncTablist);
}

/** Index of `target` given the key; null when the key is not a tab-move key for this list. */
export function nextTabIndex(key, current, count, vertical = false) {
  if (!count) return null;
  const prev = vertical ? "ArrowUp" : "ArrowLeft";
  const next = vertical ? "ArrowDown" : "ArrowRight";
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  if (key === prev) return (current - 1 + count) % count;
  if (key === next) return (current + 1) % count;
  return null;
}

function listSignature(list) {
  return `${list.className}|${list.getAttribute("aria-label") || ""}`;
}

function focusAfterRepaint(list, sig, index, win) {
  const raf = win.requestAnimationFrame?.bind(win) || ((fn) => win.setTimeout(fn, 16));
  raf(() => {
    let target = list.isConnected ? visibleTabs(list)[index] : null;
    if (!target) {
      const again = [...win.document.querySelectorAll('[role="tablist"]')].find(
        (l) => listSignature(l) === sig && l.getClientRects().length !== 0,
      ) || [...win.document.querySelectorAll('[role="tablist"]')].find((l) => listSignature(l) === sig);
      target = again ? visibleTabs(again)[index] : null;
      if (again) syncTablist(again);
    }
    if (target && win.document.activeElement !== target) target.focus({ preventScroll: false });
  });
}

let installed = false;

/** Install once: document-level keydown delegation + MutationObserver that keeps roving tabindex in sync. */
export function initTablistA11y(win = typeof window !== "undefined" ? window : null) {
  if (!win || installed) return;
  installed = true;
  const doc = win.document;

  doc.addEventListener("keydown", (ev) => {
    if (!KEYS.has(ev.key) || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const tab = ev.target?.closest?.('[role="tab"]');
    const list = tab?.closest('[role="tablist"]');
    if (!tab || !list) return;
    const tabs = visibleTabs(list);
    const cur = tabs.indexOf(tab);
    if (cur < 0) return;
    const vertical = list.getAttribute("aria-orientation") === "vertical";
    const idx = nextTabIndex(ev.key, cur, tabs.length, vertical);
    if (idx == null) return;
    ev.preventDefault();
    const target = tabs[idx];
    const sig = listSignature(list);
    target.focus();
    if (target.getAttribute("aria-selected") !== "true") target.click();
    syncTablist(list);
    focusAfterRepaint(list, sig, idx, win);
  });

  syncAllTablists(doc);
  if (typeof win.MutationObserver === "function" && doc.body) {
    let queued = false;
    const flush = () => {
      queued = false;
      syncAllTablists(doc);
    };
    const mo = new win.MutationObserver(() => {
      if (queued) return;
      queued = true;
      (win.requestAnimationFrame || ((fn) => win.setTimeout(fn, 16)))(flush);
    });
    mo.observe(doc.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-selected"] });
  }
}
