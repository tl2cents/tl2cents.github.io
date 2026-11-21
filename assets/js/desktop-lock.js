/* A session-only puzzle gate for the desktop UI. It does not protect data or public pages. */
(() => {
  "use strict";
  const gate = document.getElementById("desktop-lock-gate");
  if (!gate) return;
  const LOCK_KEY = "tang-desktop-locked-v1";
  const SESSION_KEY = "tang-desktop-unlocked-v1";
  const root = document.documentElement;
  const copy = {
    en: { gateTitle: "Lili Tang", hint: "Use all nine dots. Give every line a different slope.", forgot: "Forgot password?", academic: "Academic", blog: "Blog", loadError: "The puzzle could not load. Reload the page or use the links below." },
    zh: { gateTitle: "唐雳雳", hint: "连接全部九个点，让每条线的斜率都不同。", forgot: "忘记密码？", academic: "学术主页", blog: "博客", loadError: "图案锁未能加载。请刷新页面，或使用下方链接。" }
  };
  const localeAPI = () => window.TangDesktopWorld || window.TangWorld;
  let language = localeAPI()?.getLanguage?.() || window.TangDesktop?.getLanguage?.() || "en";
  if (!["zh", "en"].includes(language)) language = "en";
  let locked = root.dataset.desktopLocked !== "false", lastFocus = null;
  const preservedInert = new Map();
  const gateHost = gate.querySelector('[data-pattern-lock="gate"]');
  const gatePattern = window.TangLockPattern?.create(gateHost, { mode: "gate", language, onSolved: points => submitPattern(points) });
  if (!gatePattern) gate.querySelector(".desktop-lock-load-error").hidden = false;

  const dateEl = document.getElementById("desktop-lock-date");
  const timeEl = document.getElementById("desktop-lock-time");
  function renderClock() {
    if (!dateEl || !timeEl) return;
    const now = new Date();
    const locale = language === "zh" ? "zh-CN" : "en-US";
    try {
      dateEl.textContent = new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric" }).format(now);
      timeEl.textContent = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hour12: false }).format(now);
    } catch (_) {
      timeEl.textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    }
  }

  function renderLanguage(next = language) {
    if (!["zh", "en"].includes(next)) return;
    language = next;
    document.querySelectorAll("[data-lock-copy]").forEach(element => {
      if (copy[language][element.dataset.lockCopy]) element.textContent = copy[language][element.dataset.lockCopy];
      element.lang = language;
    });
    gate.lang = language;
    const switcher = gate.querySelector("[data-lock-language]");
    switcher.textContent = language === "en" ? "中文" : "EN";
    switcher.setAttribute("aria-label", language === "en" ? "中文: switch to Chinese" : "EN：切换为英文");
    gate.querySelector("nav").setAttribute("aria-label", language === "en" ? "Other pages" : "其他页面");
    gatePattern?.setLanguage(language); renderTheme(); renderClock();
  }
  function renderTheme() {
    const dark = root.dataset.theme === "dark", button = gate.querySelector("[data-lock-theme]");
    button.setAttribute("aria-label", language === "zh" ? dark ? "使用浅色外观" : "使用深色外观" : dark ? "Use light appearance" : "Use dark appearance");
    button.querySelector("use").setAttribute("href", dark ? "#icon-sun" : "#icon-moon");
  }
  function closeHint() {
    gate.querySelector("[data-lock-forgot]").setAttribute("aria-expanded", "false");
    gate.querySelector("#desktop-lock-hint").hidden = true;
  }
  function inertDesktop(value) {
    const surfaces = [document.getElementById("desktop"), document.querySelector(".taskbar"), document.querySelector(".start-control")].filter(Boolean);
    for (const surface of surfaces) {
      if (value) { if (!preservedInert.has(surface)) preservedInert.set(surface, surface.inert); surface.inert = true; }
      else if (preservedInert.has(surface)) { surface.inert = preservedInert.get(surface); preservedInert.delete(surface); }
    }
  }
  function fitGate() {
    const viewport = window.visualViewport;
    root.style.setProperty("--lock-top", (viewport?.offsetTop || 0) + "px");
    root.style.setProperty("--lock-bottom", Math.max(0, innerHeight - (viewport?.offsetTop || 0) - (viewport?.height || innerHeight)) + "px");
  }
  function applyLockedState() {
    root.dataset.desktopLocked = String(locked); gate.hidden = !locked; inertDesktop(locked); fitGate();
    dispatchEvent(new CustomEvent("tang:desktop-lock-changed", { detail: { locked } }));
  }
  function unlockSession() {
    locked = false;
    try { sessionStorage.removeItem(LOCK_KEY); sessionStorage.setItem(SESSION_KEY, "1"); } catch (_) { /* Session-memory fallback. */ }
    applyLockedState();
    if (lastFocus?.isConnected && lastFocus.getClientRects().length) lastFocus.focus({ preventScroll: true });
    else document.querySelector(".scene-app")?.focus({ preventScroll: true });
    return true;
  }
  function submitPattern(points) {
    if (!window.TangLockPattern?.validatePattern(points).won) return false;
    return unlockSession();
  }
  function relock() {
    if (!locked) lastFocus = document.activeElement;
    locked = true;
    try { sessionStorage.setItem(LOCK_KEY, "1"); sessionStorage.removeItem(SESSION_KEY); } catch (_) { /* Session-memory fallback. */ }
    const settings = document.getElementById("start-menu");
    if (settings) settings.hidden = true;
    document.getElementById("start-button")?.setAttribute("aria-expanded", "false");
    closeHint(); gatePattern?.reset(); applyLockedState(); gatePattern?.focus();
  }
  function focusables() {
    return [...gate.querySelectorAll('a[href],button:not(:disabled),summary,[tabindex="0"]')].filter(element => element.getClientRects().length && !element.closest("[hidden]"));
  }
  document.addEventListener("keydown", event => {
    if (!locked) return;
    if (event.key === "Escape") { event.preventDefault(); event.stopImmediatePropagation(); closeHint(); return; }
    if (event.key !== "Tab") return;
    const nodes = focusables(), first = nodes[0], last = nodes.at(-1);
    if (event.shiftKey && (document.activeElement === first || !gate.contains(document.activeElement))) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !gate.contains(document.activeElement))) { event.preventDefault(); first?.focus(); }
  }, true);
  document.addEventListener("focusin", event => { if (locked && !gate.contains(event.target)) (gatePattern ? gatePattern.focus() : focusables()[0]?.focus()); }, true);
  document.addEventListener("click", event => {
    if (locked && !gate.contains(event.target) && event.target.closest?.("[data-open],[data-close],[data-minimize]")) { event.preventDefault(); event.stopImmediatePropagation(); gatePattern?.focus(); }
  }, true);
  gate.querySelector("[data-lock-language]").addEventListener("click", () => {
    const next = language === "en" ? "zh" : "en";
    if (localeAPI()?.setLanguage) localeAPI().setLanguage(next);
    else document.getElementById("world-language-toggle")?.click();
    renderLanguage(next);
  });
  gate.querySelector("[data-lock-forgot]").addEventListener("click", event => {
    const open = event.currentTarget.getAttribute("aria-expanded") !== "true";
    event.currentTarget.setAttribute("aria-expanded", String(open));
    gate.querySelector("#desktop-lock-hint").hidden = !open;
  });
  gate.querySelector("[data-lock-theme]").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const setting = document.querySelector(`.scene-theme-options [data-theme-choice="${next}"]`);
    if (setting) setting.click();
    else { root.dataset.theme = next; root.dataset.themePreference = next; try { localStorage.setItem("tang-scene-theme", next); } catch (_) {} }
    renderTheme();
  });
  document.querySelectorAll("[data-desktop-relock]").forEach(button => button.addEventListener("click", relock));
  window.addEventListener("tang:world-language-changed", event => renderLanguage(event.detail?.language));
  window.addEventListener("tang:theme-changed", renderTheme);
  window.addEventListener("resize", fitGate);
  window.visualViewport?.addEventListener("resize", fitGate);
  if (dateEl && timeEl && typeof setInterval === "function") {
    const clockTimer = setInterval(renderClock, 15000);
    clockTimer?.unref?.();
  }
  window.TangDesktopLock = { isLocked: () => locked, relock, lock: relock, unlock: unlockSession, submitPattern, getGatePoints: () => gatePattern?.getPoints() || [] };
  renderLanguage(); applyLockedState();
  if (locked) requestAnimationFrame(() => gatePattern ? gatePattern.focus() : focusables()[0]?.focus());
})();
