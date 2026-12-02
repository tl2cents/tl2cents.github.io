/* Lazy local xterm loader and top-right zsh dropdown wiring. No network or storage. */
(() => {
  "use strict";
  function createLazyTerminal({ panel, host, status, engine, load, readStyle, requestFrame, onThemeChange }) {
    let modulePromise = null, resolvedModule = null, controller = null, creating = null;
    const visible = () => !panel.hidden && host.clientWidth > 0 && host.clientHeight > 0;
    function fetchModule() {
      if (resolvedModule) return Promise.resolve(resolvedModule);
      if (!modulePromise) {
        try {
          modulePromise = Promise.resolve(load()).then(renderer => {
            resolvedModule = renderer;
            return renderer;
          }).catch(err => {
            modulePromise = null;
            throw err;
          });
        } catch (err) {
          modulePromise = null;
          return Promise.reject(err);
        }
      }
      return modulePromise;
    }
    async function ensure() {
      if (!visible()) return null;
      if (controller) return controller;
      if (creating) return creating;
      if (!resolvedModule) {
        status.hidden = false; status.textContent = "Loading terminal…";
      }
      creating = (async () => {
        try {
          const renderer = resolvedModule || await fetchModule();
          if (!visible()) { status.hidden = true; return null; }
          controller = renderer.create({ host, status, engine, readStyle, visible, requestFrame, onThemeChange });
          status.hidden = true; status.textContent = "";
          return controller;
        } catch (_) {
          modulePromise = null;
          resolvedModule = null;
          status.textContent = "Terminal could not load. Reopen to retry.";
          status.hidden = false;
          return null;
        } finally { creating = null; }
      })();
      return creating;
    }
    return {
      preload() { return fetchModule().catch(() => null); },
      async focus() { const current = await ensure(); if (visible()) current?.focus(); },
      refresh() { if (controller) controller.refresh(); },
      setPreset(preset) { if (controller?.setPreset) controller.setPreset(preset); },
      get initialized() { return !!controller; }
    };
  }
  if (typeof module === "object" && module.exports) module.exports = { createLazyTerminal };
  if (typeof document === "undefined") return;
  const host = document.getElementById("cli-terminal"), status = document.getElementById("cli-status");
  if (!host || !status || !window.TangTerminalEngine) return;
  const panel = host.closest("[data-window]");
  const dropdown = document.getElementById("cli-shell-dropdown");
  const trigger = document.getElementById("cli-shell-trigger");
  const menu = document.getElementById("cli-shell-menu");
  const activeLabel = document.getElementById("cli-theme-active-label");
  const THEME_LABELS = Object.freeze({
    aura: "aura",
    robbyrussell: "robbyrussell",
    agnoster: "agnoster",
    ys: "ys",
    pure: "pure",
    cloud: "cloud"
  });

  function normalizeTheme(raw) {
    if (raw === "ios") return "aura";
    return Object.hasOwn(THEME_LABELS, raw) ? raw : "";
  }

  function setMenuOpen(open, restoreTriggerFocus = false) {
    if (!trigger || !menu) return;
    menu.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    dropdown?.classList.toggle("is-open", open);
    if (open) {
      const checked = menu.querySelector('[aria-checked="true"]') || menu.querySelector("[data-cli-theme-choice]");
      checked?.focus?.({ preventScroll: true });
    } else if (restoreTriggerFocus) {
      trigger.focus?.({ preventScroll: true });
    }
  }

  function syncThemeUI(rawTheme, emit = false) {
    const nextTheme = normalizeTheme(rawTheme);
    if (!nextTheme) return;
    if (panel?.dataset) panel.dataset.cliTheme = nextTheme;
    if (host.dataset) host.dataset.cliTheme = nextTheme;
    if (activeLabel) activeLabel.textContent = THEME_LABELS[nextTheme];
    panel?.querySelectorAll("[data-cli-theme-choice]").forEach(btn => {
      const active = btn.dataset.cliThemeChoice === nextTheme;
      btn.setAttribute("aria-checked", String(active));
      btn.classList.toggle("is-active", active);
    });
    if (emit) {
      window.dispatchEvent(new CustomEvent("tang:cli-theme-changed", { detail: { theme: nextTheme } }));
    }
  }

  // The only module target is a fixed local asset derived from this trusted
  // script URL. No command, file content or external source can choose it.
  const bundleURL = new URL("terminal-renderer.bundle.mjs", document.currentScript.src);
  bundleURL.search = new URL(document.currentScript.src).search;
  const loader = createLazyTerminal({
    panel, host, status, engine: window.TangTerminalEngine,
    load: () => import(bundleURL.href),
    readStyle: () => getComputedStyle(host),
    requestFrame: callback => requestAnimationFrame(callback),
    onThemeChange: next => syncThemeUI(next, true)
  });

  if (trigger && menu) {
    trigger.addEventListener("click", event => {
      event.stopPropagation();
      setMenuOpen(menu.hidden);
    });
    document.addEventListener("pointerdown", event => {
      if (!menu.hidden && !dropdown?.contains(event.target)) {
        setMenuOpen(false);
      }
    });
    document.addEventListener("keydown", event => {
      if (menu.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setMenuOpen(false, true);
        return;
      }
      if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        const items = [...menu.querySelectorAll("[data-cli-theme-choice]")];
        if (!items.length) return;
        const idx = items.indexOf(document.activeElement);
        const nextIdx = event.key === "Home"
          ? 0
          : event.key === "End"
            ? items.length - 1
            : idx < 0
              ? 0
              : (idx + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items[nextIdx]?.focus?.({ preventScroll: true });
      } else if (event.key === "Tab") {
        setMenuOpen(false);
      }
    }, true);
  }

  panel?.querySelectorAll("[data-cli-theme-choice]").forEach(btn => {
    btn.addEventListener("click", event => {
      event.stopPropagation();
      const next = normalizeTheme(btn.dataset.cliThemeChoice);
      if (!next) return;
      syncThemeUI(next, true);
      loader.setPreset(next);
      setMenuOpen(false);
      loader.focus();
    });
  });

  window.addEventListener("tang:cli-theme-restore", event => {
    const restored = normalizeTheme(event.detail?.theme);
    if (restored) {
      syncThemeUI(restored, false);
      loader.setPreset(restored);
    }
  });

  new MutationObserver(() => {
    if (panel.hidden) setMenuOpen(false);
    else loader.focus();
  }).observe(panel, { attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(() => loader.refresh()).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  new ResizeObserver(() => { if (!panel.hidden) loader.initialized ? loader.refresh() : loader.focus(); }).observe(host);
  document.fonts?.ready.then(() => loader.refresh());
  window.TangTerminal = Object.freeze({
    preload: () => loader.preload(),
    focus: () => loader.focus(),
    setTheme: next => {
      const normalized = normalizeTheme(next);
      if (!normalized) return;
      syncThemeUI(normalized, true);
      loader.setPreset(normalized);
    }
  });
  if (!panel.hidden) loader.focus();
})();
