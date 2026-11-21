/* Page-scoped, browser-only desktop window manager. */
(() => {
  "use strict";
  const desktop = document.getElementById("desktop");
  if (!desktop) return;
  const windows = new Map([...document.querySelectorAll("[data-window]")].map(el => [el.dataset.window, el]));
  const taskList = document.getElementById("task-list");
  const startButton = document.getElementById("start-button");
  const startMenu = document.getElementById("start-menu");
  const announcement = document.getElementById("desktop-announcement");
  const mobileQuery = window.matchMedia("(max-width: 760px)");
  const tasks = new Map();
  let activeWindow = null;
  const restoredFrames = new Map();
  const defaultFolderLabels = {
    welcome: { en: "Read Me", zh: "Read Me" },
    research: { en: "Research", zh: "研究" },
    personal: { en: "About Me", zh: "个人" },
    workbench: { en: "Terminal", zh: "终端" },
    world: { en: "Wallpapers", zh: "壁纸" },
    blogs: { en: "Blogs", zh: "博客" },
    projects: { en: "Projects", zh: "项目" },
    photography: { en: "Photography", zh: "摄影" },
    "ai-gallery": { en: "AI Gallery", zh: "AI 相册" },
    "user-folder": { en: "Folder", zh: "文件夹" },
    "user-file": { en: "File", zh: "文件" }
  };
  const folderLabels = { ...defaultFolderLabels };
  try {
    const raw = document.getElementById("desktop-app-labels")?.textContent?.trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        for (const [id, val] of Object.entries(parsed)) {
          if (val && typeof val === "object" && (val.en || val.zh)) {
            folderLabels[id] = {
              en: String(val.en || defaultFolderLabels[id]?.en || id),
              zh: String(val.zh || defaultFolderLabels[id]?.zh || val.en || id)
            };
          }
        }
      }
    }
  } catch (_) {}
  let desktopLanguage = "en";
  try {
    const saved = [localStorage.getItem("tang-os-world-language"), localStorage.getItem("tang-os-poem-language")].find(value => value === "zh" || value === "en");
    if (saved) desktopLanguage = saved;
  } catch (_) { /* English is the fresh-visit default without optional storage. */ }
  const names = {};
  const local = (zh, en) => desktopLanguage === "zh" ? zh : en;
  function localizeFolderNames(language = desktopLanguage) {
    if (language !== "zh" && language !== "en") return;
    desktopLanguage = language;
    startMenu.setAttribute("aria-label", local("桌面设置", "Desktop settings"));
    Object.entries(folderLabels).forEach(([id, label]) => { names[id] = label[language]; });
    document.querySelectorAll("[data-desktop-name]").forEach(element => {
      if (!folderLabels[element.dataset.desktopName]) return;
      element.textContent = names[element.dataset.desktopName];
      element.lang = language;
    });
    tasks.forEach((button, id) => {
      if (!button.matches(".scene-app")) button.textContent = names[id];
      button.lang = language;
      button.setAttribute("aria-label", local("显示或最小化" + names[id], "Show or minimize " + names[id]));
    });
    document.querySelectorAll("[data-close],[data-minimize],[data-maximize]").forEach(button => {
      const id = button.dataset.close || button.dataset.minimize || button.dataset.maximize;
      if (!names[id]) return;
      const zoomed = windows.get(id)?.classList.contains("is-maximized");
      button.setAttribute("aria-label", button.hasAttribute("data-close") ? local("关闭" + names[id], "Close " + names[id]) : button.hasAttribute("data-minimize") ? local("最小化" + names[id], "Minimize " + names[id]) : zoomed ? local("还原" + names[id], "Restore " + names[id]) : local("放大" + names[id], "Maximize " + names[id]));
    });
    updateActiveApp();
  }
  localizeFolderNames();
  window.addEventListener("tang:world-language-changed", event => localizeFolderNames(event.detail?.language));
  const lastTriggers = new Map();
  let dragging = null;
  const announce = message => { announcement.textContent = message; };

  function updateActiveApp() {
    const label = document.getElementById("menubar-active-app");
    if (label) label.textContent = names[activeWindow] || local("桌面", "Desktop");
    if (typeof CustomEvent === "function" && typeof window.dispatchEvent === "function") {
      window.dispatchEvent(new CustomEvent("tang:active-window-changed", { detail: { id: activeWindow, title: names[activeWindow] || local("桌面", "Desktop") } }));
    }
  }

  function closePortalMenu() {
    const portalMenu = document.getElementById("dock-portal-menu");
    const portalButton = document.getElementById("dock-portal-button");
    if (portalMenu) portalMenu.hidden = true;
    portalButton?.setAttribute("aria-expanded", "false");
    portalButton?.classList.remove("is-open");
  }

  function setStart(open) {
    if (open) closePortalMenu();
    startMenu.hidden = !open;
    startButton.setAttribute("aria-expanded", String(open));
    if (open) startMenu.querySelector("button")?.focus({ preventScroll: true });
  }

  function focusWindow(id, moveFocus = false) {
    const el = windows.get(id);
    if (!el || el.hidden) return;
    activeWindow = id;
    updateActiveApp();
    windows.forEach((win, key) => win.classList.toggle("is-active", key === id));
    tasks.forEach((task, key) => {
      task.classList.toggle("is-active", key === id);
      task.setAttribute("aria-pressed", String(key === id));
    });
    document.querySelectorAll(".scene-app[data-open]").forEach(button => button.classList.toggle("is-active", button.dataset.open === id));
    const stack = [...windows.values()].filter(win => win !== el && !win.hidden).sort((a, b) => Number(a.style.zIndex) - Number(b.style.zIndex));
    stack.forEach((win, index) => { win.style.zIndex = String(index + 3); });
    el.style.zIndex = String(stack.length + 3);
    if (moveFocus) el.querySelector("[data-close]").focus({ preventScroll: true });
  }

  const DESKTOP_FOLDER_WINDOWS = new Set(["user-folder", "blogs", "projects", "photography", "ai-gallery"]);
  function makeTask(id) {
    if (DESKTOP_FOLDER_WINDOWS.has(id)) return;
    const launcher = document.querySelector(`.scene-app[data-open="${id}"]`);
    if (launcher) {
      tasks.set(id, launcher);
      launcher.classList.add("is-open");
      launcher.setAttribute("aria-expanded", "true");
      return;
    }
    if (!taskList) return;
    const button = document.createElement("button");
    button.className = "task-button";
    button.textContent = names[id];
    button.lang = desktopLanguage;
    button.setAttribute("aria-label", local("显示或最小化" + names[id], "Show or minimize " + names[id]));
    button.setAttribute("aria-controls", `window-${id}`);
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const el = windows.get(id);
      if (!el.hidden && activeWindow === id) minimizeWindow(id);
      else openWindow(id, button);
    });
    tasks.set(id, button);
    taskList.append(button);
  }

  function windowBounds() {
    const area = desktop.getBoundingClientRect();
    const viewport = window.visualViewport;
    const viewportTop = viewport?.offsetTop || 0;
    const viewportBottom = viewportTop + (viewport?.height || innerHeight);
    const dock = document.querySelector(".taskbar")?.getBoundingClientRect();
    const header = document.querySelector(".desktop-menubar")?.getBoundingClientRect();
    const top = Math.max(area.top + 12, viewportTop + 8);
    const bottom = Math.min(area.bottom - 12, viewportBottom - 8, dock && dock.height ? dock.top - 12 : Infinity);
    // The fixed mobile panel follows actual chrome and the visual viewport,
    // including safe-area changes and an on-screen keyboard.
    document.documentElement.style.setProperty("--shell-panel-top", `${Math.max(header?.bottom || area.top, viewportTop) + 8}px`);
    document.documentElement.style.setProperty("--shell-panel-bottom", `${Math.max(8, innerHeight - bottom)}px`);
    return { area, left: 12, right: area.width - 12, top: top - area.top, bottom: Math.max(top, bottom) - area.top };
  }

  function positionWindow(el, requestedLeft, requestedTop, bounds = windowBounds()) {
    if (mobileQuery.matches) { el.style.maxHeight = ""; return; }
    const rect = el.getBoundingClientRect();
    const chromeHeight = [...el.children].filter(child => !child.classList.contains("window-content"))
      .reduce((height, child) => height + child.getBoundingClientRect().height, 0);
    const readableHeight = Math.min(bounds.bottom - bounds.top, chromeHeight + 120);
    const left = Math.min(Math.max(bounds.left, requestedLeft), Math.max(bounds.left, bounds.right - rect.width));
    const top = Math.min(Math.max(bounds.top, requestedTop), Math.max(bounds.top, bounds.bottom - readableHeight));
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    el.style.maxHeight = `${Math.max(0, bounds.bottom - top)}px`;
  }

  function fitWindow(el, bounds = windowBounds()) {
    const zoom = el.querySelector("[data-maximize]");
    if (zoom) zoom.disabled = mobileQuery.matches;
    if (el.classList.contains("is-maximized")) {
      if (mobileQuery.matches) restoreWindow(el);
      else {
        el.style.left = `${bounds.left}px`;
        el.style.top = `${bounds.top}px`;
        el.style.width = `${Math.max(0, bounds.right - bounds.left)}px`;
        el.style.height = `${Math.max(0, bounds.bottom - bounds.top)}px`;
        el.style.maxWidth = "none";
        el.style.maxHeight = `${Math.max(0, bounds.bottom - bounds.top)}px`;
        return;
      }
    }
    const rect = el.getBoundingClientRect();
    positionWindow(el, rect.left - bounds.area.left, rect.top - bounds.area.top, bounds);
  }

  function restoreWindow(el) {
    const frame = restoredFrames.get(el.dataset.window);
    if (frame) Object.entries(frame).forEach(([key, value]) => { el.style[key] = value; });
    restoredFrames.delete(el.dataset.window);
    el.classList.remove("is-maximized");
    el.querySelector("[data-maximize]")?.setAttribute("aria-pressed", "false");
    localizeFolderNames();
  }

  function toggleMaximize(id) {
    const el = windows.get(id);
    if (!el || el.hidden || mobileQuery.matches || document.documentElement.dataset.desktopLocked === "true") return;
    if (el.classList.contains("is-maximized")) restoreWindow(el);
    else {
      restoredFrames.set(id, Object.fromEntries(["left", "top", "width", "height", "maxWidth", "maxHeight"].map(key => [key, el.style[key] || ""])));
      el.classList.add("is-maximized");
      el.querySelector("[data-maximize]")?.setAttribute("aria-pressed", "true");
      localizeFolderNames();
    }
    fitWindow(el);
    focusWindow(id);
  }

  function openWindow(id, trigger, moveFocus = true) {
    if (document.documentElement.dataset.desktopLocked === 'true' || window.TangDesktopLock?.isLocked()) return;
    const el = windows.get(id);
    if (!el) return;
    if (trigger) lastTriggers.set(id, trigger);
    const wasHidden = el.hidden;
    el.hidden = false;
    el.classList.remove("is-opening");
    fitWindow(el);
    if (!tasks.has(id)) makeTask(id);
    tasks.get(id)?.classList.remove("is-minimized");
    tasks.get(id)?.setAttribute("aria-expanded", "true");
    setStart(false);
    closePortalMenu();
    focusWindow(id, moveFocus);
    if (id === "workbench" && moveFocus) window.TangTerminal?.focus();
    if (wasHidden) {
      el.classList.add("is-opening");
      setTimeout(() => el.classList.remove("is-opening"), 220);
    }
    announce(local(`已打开${names[id]}。`, `${names[id]} opened.`));
  }

  function nextActive() {
    const visible = [...windows].filter(([, win]) => !win.hidden).sort((a, b) => Number(b[1].style.zIndex) - Number(a[1].style.zIndex));
    activeWindow = null;
    windows.forEach(win => win.classList.remove("is-active"));
    tasks.forEach(task => { task.classList.remove("is-active"); task.setAttribute("aria-pressed", "false"); });
    document.querySelectorAll(".scene-app[data-open]").forEach(button => button.classList.remove("is-active"));
    if (visible.length) focusWindow(visible[0][0]);
    else updateActiveApp();
  }

  function minimizeWindow(id) {
    const el = windows.get(id);
    if (!el) return;
    el.hidden = true;
    tasks.get(id)?.classList.add("is-minimized");
    tasks.get(id)?.classList.remove("is-active");
    tasks.get(id)?.setAttribute("aria-pressed", "false");
    tasks.get(id)?.setAttribute("aria-expanded", "false");
    nextActive();
    tasks.get(id)?.focus({ preventScroll: true });
    announce(local(`${names[id]}已最小化，可从底部恢复。`, `${names[id]} minimized. Restore it from the dock.`));
  }

  function closeWindow(id) {
    const el = windows.get(id);
    if (!el) return;
    el.hidden = true;
    const task = tasks.get(id);
    if (task?.matches(".scene-app")) {
      task.classList.remove("is-open", "is-active", "is-minimized");
      task.setAttribute("aria-expanded", "false");
      task.setAttribute("aria-pressed", "false");
    } else task?.remove();
    tasks.delete(id);
    nextActive();
    const visible = el => el && document.contains(el) && el.getClientRects().length > 0;
    const launcher = [...document.querySelectorAll(`[data-open="${id}"]`)].find(visible);
    const lastTrigger = lastTriggers.get(id);
    const returnTo = visible(lastTrigger) ? lastTrigger : launcher || startButton;
    returnTo.focus({ preventScroll: true });
    announce(local(`已关闭${names[id]}。`, `${names[id]} closed.`));
  }

  // Real window controls, in the same order as their visual positions.
  windows.forEach((el, id) => {
    const controls = el.querySelector(".window-controls");
    if (!controls) return;
    const close = controls.querySelector("[data-close]");
    const minimize = controls.querySelector("[data-minimize]");
    const zoom = document.createElement("button");
    zoom.type = "button";
    zoom.setAttribute("data-maximize", id);
    zoom.setAttribute("aria-pressed", "false");
    zoom.disabled = mobileQuery.matches;
    if (close) controls.append(close);
    if (minimize) controls.append(minimize);
    controls.append(zoom);
    zoom.addEventListener("click", () => toggleMaximize(id));
  });
  localizeFolderNames();
  document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.open;
    if (button.classList.contains("scene-app") && activeWindow === id && !windows.get(id)?.hidden) minimizeWindow(id);
    else openWindow(id, button);
  }));
  document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => closeWindow(button.dataset.close)));
  document.querySelectorAll("[data-minimize]").forEach(button => button.addEventListener("click", () => minimizeWindow(button.dataset.minimize)));
  windows.forEach((el, id) => el.addEventListener("pointerdown", () => focusWindow(id)));
  startButton.addEventListener("click", () => setStart(startMenu.hidden));
  document.addEventListener("pointerdown", event => {
    if (!event.target.closest(".start-control")) setStart(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    const portalMenu = document.getElementById("dock-portal-menu");
    if (portalMenu && !portalMenu.hidden) {
      closePortalMenu();
      document.getElementById("dock-portal-button")?.focus({ preventScroll: true });
      event.preventDefault();
      return;
    }
    if (!startMenu.hidden) { setStart(false); startButton.focus(); event.preventDefault(); }
    else if (activeWindow) closeWindow(activeWindow);
  });

  document.querySelectorAll("[data-drag]").forEach(handle => {
    handle.addEventListener("dblclick", event => {
      if (event.target.closest("button, a")) return;
      toggleMaximize(handle.closest("[data-window]")?.dataset.window);
    });
    handle.addEventListener("pointerdown", event => {
      if (mobileQuery.matches || event.button !== 0 || event.target.closest("button, a")) return;
      const el = handle.closest("[data-window]");
      if (el.classList.contains("is-maximized")) return;
      const rect = el.getBoundingClientRect();
      dragging = { el, handle, pointerId: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
      handle.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    handle.addEventListener("pointermove", event => {
      if (!dragging || dragging.handle !== handle || dragging.pointerId !== event.pointerId) return;
      const { el, offsetX, offsetY } = dragging;
      const bounds = windowBounds();
      positionWindow(el, event.clientX - bounds.area.left - offsetX, event.clientY - bounds.area.top - offsetY, bounds);
    });
    const stopDrag = () => { dragging = null; };
    handle.addEventListener("pointerup", stopDrag);
    handle.addEventListener("pointercancel", stopDrag);
    handle.addEventListener("lostpointercapture", stopDrag);
  });
  let fitFrame = null;
  function scheduleWindowFit() {
    if (fitFrame !== null) return;
    fitFrame = requestAnimationFrame(() => {
      fitFrame = null;
      const bounds = windowBounds();
      windows.forEach(el => { if (!el.hidden) fitWindow(el, bounds); });
    });
  }
  window.addEventListener("resize", scheduleWindowFit);
  window.visualViewport?.addEventListener("resize", scheduleWindowFit);
  window.visualViewport?.addEventListener("scroll", scheduleWindowFit);
  if (typeof ResizeObserver === "function") {
    const chromeObserver = new ResizeObserver(scheduleWindowFit);
    [desktop, document.querySelector(".taskbar"), document.querySelector(".desktop-menubar")].forEach(el => { if (el) chromeObserver.observe(el); });
  }
  scheduleWindowFit();

  // Additive desktop modules share the established window manager.
  window.TangDesktop = {
    openWindow,
    closeWindow,
    toggleMaximize,
    announce,
    getLanguage: () => desktopLanguage,
    setWindowTitle(id, labels) {
      if (!windows.has(id) || typeof labels?.en !== "string" || typeof labels?.zh !== "string") return;
      folderLabels[id] = { en: labels.en, zh: labels.zh };
      localizeFolderNames();
    },
    registerWindow(id, element, title) {
      if (!element) return;
      names[id] = folderLabels[id]?.[desktopLanguage] || title || names[id] || id;
      if (windows.has(id)) return;
      windows.set(id, element);
      element.addEventListener("pointerdown", () => focusWindow(id));
    }
  };

  // The first view belongs to the scene. Apps open only when requested.
})();
