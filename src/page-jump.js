import { getLang } from "./i18n.js";

const TEXT = {
  "zh-Hant": { open: "本頁目錄", title: "跳到這一頁的段落", close: "關閉", top: "回到頁面最上方", current: "目前位置" },
  en: { open: "On this page", title: "Jump to a section", close: "Close", top: "Back to top", current: "Current" },
  "zh-Hans": { open: "本页目录", title: "跳到这一页的段落", close: "关闭", top: "回到页面最上方", current: "当前位置" },
  ja: { open: "目次", title: "このページの項目へ移動", close: "閉じる", top: "ページの先頭へ", current: "現在位置" },
};

let initialized = false;
let refresh = () => {};
let closeDirectory = () => {};

function visible(el) {
  if (!el || !el.isConnected || el.closest("[hidden], [inert], [aria-hidden='true']")) return false;
  const closed = el.closest("details:not([open])");
  if (closed && !el.closest("summary")) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden";
}

function activeView() {
  return document.querySelector("#main-content .view:not([hidden])");
}

function labelOf(el) {
  return (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
}

function sections() {
  const view = activeView();
  if (!view) return [];
  let heads = [...view.querySelectorAll("h2, h3")].filter(visible);
  // Paper account and some other pages group their main content under h4 headings.
  if (heads.length < 4 || view.dataset.view === "paper" || view.dataset.view === "txf") {
    heads = [...view.querySelectorAll("h2, h3, h4")].filter(visible);
  }
  if (view.dataset.view === "earnings") {
    heads = [...view.querySelectorAll("h2, h3, .er-card")].filter(visible);
  }
  const seen = new Set();
  const out = [];
  let parent = "";
  for (const el of heads) {
    const earningsCard = el.matches(".er-card");
    let label = earningsCard
      ? [...el.querySelectorAll(".er-ticker, .er-name")].map(labelOf).filter(Boolean).join(" · ")
      : labelOf(el);
    if (!label) continue;
    if (el.tagName === "H3") parent = label;
    if (el.tagName === "H4" && /^(TX|MTX|TMF)$/.test(label) && parent) label = parent + " · " + label;
    if (seen.has(label)) continue;
    seen.add(label);
    out.push({ el, label, level: earningsCard ? "H4" : el.tagName });
  }
  return out;
}

export function refreshPageJump() {
  closeDirectory();
  refresh();
}

export function initPageJump() {
  if (initialized) {
    closeDirectory();
    refresh();
    return;
  }
  initialized = true;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "page-jump-toggle";
  toggle.hidden = true;
  toggle.setAttribute("aria-haspopup", "dialog");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "page-jump-dialog");

  const dialog = document.createElement("dialog");
  dialog.id = "page-jump-dialog";
  dialog.className = "page-jump-dialog";
  dialog.setAttribute("aria-labelledby", "page-jump-title");
  document.body.append(toggle, dialog);

  let raf = 0;
  let openedView = null;

  function close(restore = true) {
    if (!dialog.open) return;
    dialog.close();
    toggle.setAttribute("aria-expanded", "false");
    if (restore && !toggle.hidden) toggle.focus({ preventScroll: true });
  }
  closeDirectory = () => close(false);

  refresh = () => {
    const text = TEXT[getLang()] || TEXT["zh-Hant"];
    if (toggle.textContent !== "☰ " + text.open) toggle.textContent = "☰ " + text.open;
    if (toggle.getAttribute("aria-label") !== text.open) toggle.setAttribute("aria-label", text.open);
    const view = activeView();
    const long = document.documentElement.scrollHeight > window.innerHeight * 1.8;
    const moreOpen = document.body.classList.contains("nav-more-open");
    const editing = document.activeElement?.matches?.("input:not([type='button']), textarea, select");
    const heads = view && long ? view.querySelectorAll("h2, h3, h4") : [];
    const show = Boolean(view && long && window.scrollY > 160 && !moreOpen && !editing && heads.length > 1);
    // Keep the toggle available while its dialog is open so focus can return to it.
    if (!dialog.open) toggle.hidden = !show;
    else if (view !== openedView) close(false);
    const nav = document.querySelector(".nav-bottom");
    const navHeight = nav && nav.getBoundingClientRect().height > 0 ? nav.getBoundingClientRect().height : 0;
    toggle.style.bottom = Math.round(navHeight + 12) + "px";
  };

  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      refresh();
    });
  }

  function focusTarget(el) {
    if (!el) return;
    if (!el.hasAttribute("tabindex")) {
      el.setAttribute("tabindex", "-1");
      el.classList.add("page-jump-target");
      el.addEventListener("blur", () => {
        el.removeAttribute("tabindex");
        el.classList.remove("page-jump-target");
      }, { once: true });
    }
    el.focus({ preventScroll: true });
  }

  toggle.addEventListener("click", () => {
    const text = TEXT[getLang()] || TEXT["zh-Hant"];
    const list = sections();
    openedView = activeView();
    dialog.replaceChildren();

    const head = document.createElement("div");
    head.className = "page-jump-head";
    const title = document.createElement("h2");
    title.id = "page-jump-title";
    title.textContent = text.title;
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "page-jump-close";
    closeBtn.textContent = text.close;
    closeBtn.addEventListener("click", () => close());
    head.append(title, closeBtn);

    const ul = document.createElement("ul");
    ul.className = "page-jump-list";
    let current = -1;
    let currentTop = -Infinity;
    list.forEach((item, i) => {
      const top = item.el.getBoundingClientRect().top;
      if (top <= 100 && top >= currentTop) {
        current = i;
        currentTop = top;
      }
    });

    list.forEach((item, i) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "page-jump-item" + (item.level === "H4" ? " page-jump-item--sub" : "");
      const name = document.createElement("span");
      name.textContent = item.label;
      b.append(name);
      if (i === current) {
        b.setAttribute("aria-current", "location");
        const mark = document.createElement("small");
        mark.textContent = text.current;
        b.append(mark);
      }
      b.addEventListener("click", () => {
        close(false);
        if (!item.el.isConnected || activeView() !== openedView) {
          refresh();
          return;
        }
        const move = (offset) => window.scrollTo({
          top: Math.max(0, window.scrollY + item.el.getBoundingClientRect().top - offset),
          behavior: "instant",
        });
        move(16);
        // Reserve space only if the header actually remains over the target.
        const header = document.querySelector(".site-chrome");
        if (header) {
          const hr = header.getBoundingClientRect();
          if (hr.bottom > 0 && item.el.getBoundingClientRect().top < hr.bottom + 8) {
            move(hr.bottom + 16);
          }
        }
        focusTarget(item.el);
        refresh();
      });
      li.append(b);
      ul.append(li);
    });

    const top = document.createElement("button");
    top.type = "button";
    top.className = "page-jump-top";
    top.textContent = "↑ " + text.top;
    top.addEventListener("click", () => {
      close(false);
      window.scrollTo({ top: 0, behavior: "instant" });
      focusTarget(document.querySelector("#main-content"));
      refresh();
    });

    dialog.append(head, ul, top);
    dialog.showModal();
    toggle.setAttribute("aria-expanded", "true");
    const selected = ul.querySelector('[aria-current="location"]');
    closeBtn.focus({ preventScroll: true });
    if (selected) {
      ul.scrollTop = Math.max(0, selected.getBoundingClientRect().top - ul.getBoundingClientRect().top + ul.scrollTop - ul.clientHeight / 2);
    }
  });

  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });
  dialog.addEventListener("close", () => {
    if (!dialog.open) toggle.setAttribute("aria-expanded", "false");
  });
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("hashchange", () => {
    close(false);
    schedule();
  });
  document.addEventListener("focusin", schedule);
  document.addEventListener("focusout", schedule);
  new MutationObserver(() => {
    if (document.body.classList.contains("nav-more-open")) close(false);
    schedule();
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  refresh();
}
