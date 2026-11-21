/* Wallpaper selection and shared desktop language. */
(() => {
  "use strict";
  const availableIds = ["clouds", "present", "future", "republic", "tang", "mingqing", "ice", "chaos"];
  function restoreWallpaper(saved, legacy, currentYear = new Date().getFullYear()) {
    if (saved === "bronze") return "clouds";
    if (availableIds.includes(saved)) return saved;
    if (legacy?.era === "bronze") return "clouds";
    if (legacy && availableIds.includes(legacy.era) && Number.isInteger(legacy.year) && typeof legacy.seed === "string" && legacy.seed.length <= 100) {
      return legacy.year > currentYear ? "future" : legacy.era;
    }
    return "clouds";
  }
  const INLINE_MD_TRIGGER = /[*`\[~]/;
  const INLINE_MD_TOKEN = /`([^`]+)`|\*\*(?!\s)(.+?)(?<!\s)\*\*|~~(?!\s)(.+?)(?<!\s)~~|\[([^\]]+)\]\(([^)\s]+)\)|(?<!\*)\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\*)/g;

  function isSafeMarkdownHref(rawHref) {
    return /^(?:https?:\/\/|mailto:|\/(?!\/)|#)/i.test(rawHref);
  }

  function stripInlineMarkdown(rawText) {
    return String(rawText ?? "")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1")
      .replace(/\*\*(?!\s)(.+?)(?<!\s)\*\*/g, "$1")
      .replace(/~~(?!\s)(.+?)(?<!\s)~~/g, "$1")
      .replace(/(?<!\*)\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\*)/g, "$1");
  }

  function appendInlineMarkdown(parent, source, depth = 0, insideAnchor = false) {
    const text = String(source ?? "");
    if (!text) return;
    if (depth > 6 || !INLINE_MD_TRIGGER.test(text) || typeof document === "undefined" || typeof document.createElement !== "function") {
      parent.append(text);
      return;
    }
    let lastIndex = 0;
    for (const match of text.matchAll(INLINE_MD_TOKEN)) {
      if (match.index > lastIndex) {
        parent.append(text.slice(lastIndex, match.index));
      }
      const [tok, codeText, boldText, strikeText, linkLabel, linkHref, italicText] = match;
      if (codeText !== undefined) {
        const code = document.createElement("code");
        code.textContent = codeText;
        parent.append(code);
      } else if (boldText !== undefined) {
        const strong = document.createElement("strong");
        appendInlineMarkdown(strong, boldText, depth + 1, insideAnchor);
        parent.append(strong);
      } else if (strikeText !== undefined) {
        const del = document.createElement("del");
        appendInlineMarkdown(del, strikeText, depth + 1, insideAnchor);
        parent.append(del);
      } else if (linkLabel !== undefined && linkHref !== undefined) {
        const href = linkHref.trim();
        if (isSafeMarkdownHref(href)) {
          if (insideAnchor) {
            const span = document.createElement("span");
            span.className = "md-inline-link";
            appendInlineMarkdown(span, linkLabel, depth + 1, true);
            span.addEventListener?.("click", event => {
              event.preventDefault();
              event.stopPropagation();
              if (typeof window !== "undefined") window.open?.(href, "_blank", "noopener,noreferrer");
            });
            parent.append(span);
          } else {
            const a = document.createElement("a");
            a.href = href;
            if (/^https?:\/\//i.test(href) || /\.pdf(?:$|[?#])/i.test(href)) {
              a.target = "_blank";
              a.rel = "noopener noreferrer";
            }
            appendInlineMarkdown(a, linkLabel, depth + 1, true);
            parent.append(a);
          }
        } else {
          parent.append(tok);
        }
      } else if (italicText !== undefined) {
        const em = document.createElement("em");
        appendInlineMarkdown(em, italicText, depth + 1, insideAnchor);
        parent.append(em);
      }
      lastIndex = match.index + tok.length;
    }
    if (lastIndex < text.length) {
      parent.append(text.slice(lastIndex));
    }
  }

  function renderInlineMarkdown(element, rawText) {
    if (!element) return;
    const text = String(rawText ?? "");
    if (!INLINE_MD_TRIGGER.test(text) || typeof element.append !== "function" || typeof document === "undefined" || typeof document.createElement !== "function") {
      element.textContent = text;
      return;
    }
    const insideAnchor = Boolean(element.closest?.("a"));
    element.textContent = "";
    appendInlineMarkdown(element, text, 0, insideAnchor);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { restoreWallpaper, renderInlineMarkdown, stripInlineMarkdown };
  }
  if (typeof document === "undefined") return;

  const $ = id => document.getElementById(id);
  const world = $("desktop-world");
  const sceneViewport = window.matchMedia("(max-width: 760px)");
  const sceneStage = $("world-mobile-stage");
  const storageKey = "tang-wallpaper-v1";
  const languageKey = "tang-os-world-language";
  const read = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const readJSON = key => { try { return JSON.parse(read(key)); } catch (_) { return null; } };
  let selected = restoreWallpaper(read(storageKey), readJSON("tang-os-world-v1"));
  let language = [read(languageKey), read("tang-os-poem-language")].find(value => ["en", "zh"].includes(value)) || "en";
  const local = value => value?.[language] || value?.en || "";

  function placeScene() {
    const parent = sceneViewport.matches && sceneStage ? sceneStage : world;
    const scene = $("world-scene");
    if (scene && parent && scene.parentElement !== parent) parent.append(scene);
  }
  function renderText() {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-world-zh][data-world-en]").forEach(element => {
      renderInlineMarkdown(element, language === "zh" ? element.dataset.worldZh : element.dataset.worldEn);
      element.lang = language;
    });
    const toggle = $("world-language-toggle");
    if (toggle) {
      toggle.textContent = language === "zh" ? "EN" : "中文";
      toggle.lang = language;
      toggle.setAttribute("aria-label", language === "zh" ? "Switch desktop to English" : "将桌面切换为中文");
    }
    const label = local(window.TangSceneAtlas?.definitions[selected]?.title);
    if ($("world-era-status")) $("world-era-status").textContent = label;
    $("era-destinations")?.setAttribute("aria-label", language === "zh" ? "选择壁纸" : "Choose a wallpaper");
    world?.setAttribute("aria-label", language === "zh" ? "桌面壁纸" : "Desktop wallpaper");
    sceneStage?.setAttribute("aria-label", language === "zh" ? "桌面壁纸" : "Desktop wallpaper");
    document.querySelectorAll("[data-era]").forEach(button => {
      const active = button.dataset.era === selected;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", String(active));
      button.lang = language;
    });
    window.TangSceneAtlas?.refreshLanguage();
  }
  function setLanguage(value, triggerId) {
    if (!["en", "zh"].includes(value)) return;
    language = value;
    try { localStorage.setItem(languageKey, language); } catch (_) { /* Optional preference. */ }
    renderText();
    dispatchEvent(new CustomEvent("tang:world-language-changed", { detail: { language } }));
    if (triggerId) $(triggerId)?.focus({ preventScroll: true });
  }
  function select(id, save = true) {
    if (!availableIds.includes(id)) return;
    selected = id;
    placeScene();
    window.TangSceneAtlas?.activate(id);
    renderText();
    if (save) {
      try { localStorage.setItem(storageKey, id); } catch (_) { /* Optional preference. */ }
    }
    dispatchEvent(new CustomEvent("tang:world-changed", { detail: { era: id, future: id === "future" } }));
  }
  // Existing scene IDs and integration hooks remain valid. Extra travel
  // arguments no longer create interactions or change the selected wallpaper.
  window.TangWorld = {
    select, travel: id => select(id), recover: () => select("clouds"),
    getState: () => ({ era: selected }), getLanguage: () => language, setLanguage,
    renderInlineMarkdown, stripInlineMarkdown
  };
  window.TangDesktopWorld = window.TangWorld;
  sceneViewport.addEventListener("change", placeScene);
  $("world-language-toggle")?.addEventListener("click", () => setLanguage(language === "zh" ? "en" : "zh", "world-language-toggle"));
  document.querySelectorAll("[data-era]").forEach(button => button.addEventListener("click", () => select(button.dataset.era)));
  if (world) { select(selected, false); setLanguage(language); }
})();
