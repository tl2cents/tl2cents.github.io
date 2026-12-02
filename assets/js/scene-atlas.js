/* Wallpaper artwork, loaded only when a scene or its gallery becomes visible. */
(() => {
  "use strict";
  const definitions = {
    clouds: {
      title: { en: "Evening Clouds", zh: "暮云" },
      assetDirectory: "atlas-refined", artStyle: "painted", accent: "#b88267", background: "#657e96", position: "50% 50%", mobilePosition: "42% 50%", landscapePosition: "50% 50%", fx: "none"
    },
    present: {
      title: { en: "Sunlit Study", zh: "晴窗" },
      assetDirectory: "atlas-refined", artStyle: "painted", accent: "#426451", background: "#778d7b", position: "50% 52%", mobilePosition: "77% 50%", landscapePosition: "50% 52%", fx: "pollen"
    },
    future: {
      title: { en: "Glass Garden", zh: "光庭" },
      assetDirectory: "atlas-refined", artStyle: "painted", accent: "#3c7779", background: "#91b3b4", position: "52% 54%", mobilePosition: "84% 50%", landscapePosition: "52% 80%", fx: "breeze"
    },
    republic: {
      title: { en: "Forest Light", zh: "林光" },
      assetDirectory: "atlas-minimal", artStyle: "watercolor", accent: "#547663", background: "#719584", position: "50% 50%", mobilePosition: "50% 50%", landscapePosition: "50% 50%", fx: "none"
    },
    tang: {
      title: { en: "Distant Peaks", zh: "远山" },
      assetDirectory: "atlas-minimal", artStyle: "watercolor", accent: "#777891", background: "#a4a6be", position: "50% 50%", mobilePosition: "50% 50%", landscapePosition: "50% 50%", fx: "none"
    },
    mingqing: {
      title: { en: "Water Lane", zh: "水巷" },
      assetDirectory: "atlas-minimal", artStyle: "watercolor", accent: "#598f91", background: "#90cace", position: "50% 50%", mobilePosition: "50% 50%", landscapePosition: "50% 50%", fx: "none"
    },
    ice: {
      title: { en: "Snowfield", zh: "雪原" },
      assetDirectory: "atlas-minimal", artStyle: "painted", accent: "#567596", background: "#8bacce", position: "50% 50%", mobilePosition: "50% 50%", landscapePosition: "50% 50%", fx: "none"
    },
    chaos: {
      title: { en: "Starfield", zh: "星海" },
      assetDirectory: "atlas-minimal", artStyle: "painted", accent: "#7592b2", background: "#101f3d", position: "50% 50%", mobilePosition: "50% 50%", landscapePosition: "50% 50%", fx: "none"
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = { definitions };
  if (typeof document === "undefined") return;

  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const scene = $("world-scene");
  if (!scene) return;
  const compact = window.matchMedia("(max-width: 760px)");
  const landscape = window.matchMedia("(orientation: landscape) and (max-height: 500px)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const imageBase = new URL("../images/", document.currentScript?.src || new URL("assets/js/scene-atlas.js", document.baseURI));
  const bootstrap = window.TangSceneBootstrap;
  const requests = new Map();
  const decodedImages = new Map();
  let active = "clouds";
  let activeSource = "";
  let loadedVariant = "";
  let revision = 0;
  let status = "idle";
  let transition = null;
  let preloadGeneration = 0;
  let wallpapersPromise = null;
  let initialPreloadQueued = false;
  const local = value => value?.[window.TangWorld?.getLanguage() || "en"] || value?.en || "";
  const canMove = () => !reduce.matches && root.dataset.motion !== "reduced" && !document.hidden;
  const getLayout = () => ({ mobile: compact.matches, landscape: landscape.matches, profile: landscape.matches ? "landscape" : compact.matches ? "mobile" : "desktop" });
  const positionFor = definition => landscape.matches ? definition.landscapePosition || definition.position : compact.matches ? definition.mobilePosition : definition.position;
  const source = (id, mobile = compact.matches) => new URL(`${definitions[id].assetDirectory}/${id}${mobile ? "-mobile" : ""}.webp`, imageBase).href;
  const thumbnailSource = id => new URL(`${definitions[id].assetDirectory}/${id}-thumb.webp`, imageBase).href;

  const art = bootstrap?.art?.parentElement === scene ? bootstrap.art : document.createElement("div");
  art.className = "scene-art";
  const ambience = document.createElement("div");
  ambience.className = "scene-ambience";
  ambience.setAttribute("aria-hidden", "true");
  // Keep the first image connected: moving/recreating a painted image can make
  // it a later LCP candidate and discard the benefit of the early request.
  if (art.parentElement !== scene) scene.replaceChildren(art);
  scene.append(ambience);

  function fetchImageOnce(url, timeoutMs = 60000) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = "async";
      const timeout = window.setTimeout(() => finish(new Error("Scene image timed out")), timeoutMs);
      let settled = false;
      const finish = error => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        image.onload = image.onerror = null;
        if (error) reject(error);
        else resolve(image);
      };
      image.onload = () => {
        if (!image.naturalWidth) {
          finish(new Error("Empty scene image"));
          return;
        }
        if (typeof image.decode === "function") {
          image.decode().catch(() => {}).finally(() => finish(null));
        } else {
          finish(null);
        }
      };
      image.onerror = () => finish(new Error("Scene image unavailable"));
      image.src = url;
    });
  }

  function load(url) {
    if (requests.has(url)) return requests.get(url);
    if (bootstrap?.source === url && bootstrap.status !== "error") {
      const request = bootstrap.ready.then(ok => {
        if (!ok) throw new Error("Initial scene image unavailable");
        if (bootstrap.image) decodedImages.set(url, bootstrap.image);
        return url;
      });
      requests.set(url, request);
      request.catch(() => requests.delete(url));
      return request;
    }
    const request = fetchImageOnce(url)
      .catch(() => new Promise(resolve => window.setTimeout(resolve, 120)).then(() => fetchImageOnce(url)))
      .then(image => {
        decodedImages.set(url, image);
        return url;
      });
    requests.set(url, request);
    request.catch(() => requests.delete(url));
    return request;
  }

  function updateMotion() {
    scene.dataset.ambient = canMove() ? "running" : "paused";
    if (!canMove()) {
      settleTransition();
    }
  }

  function settleTransition() {
    if (!transition) return;
    const { animation, image } = transition;
    transition = null;
    animation.onfinish = null;
    animation.cancel();
    art.replaceChildren(image);
  }

  function refreshComposition() {
    root.dataset.sceneLayout = getLayout().profile;
    art.querySelectorAll(".scene-art-image").forEach(image => {
      const definition = definitions[image.dataset.scene || active];
      image.style.objectPosition = positionFor(definition);
      image.style.setProperty("--scene-art-scale", landscape.matches ? definition.landscapeScale || 1 : 1);
    });
    window.dispatchEvent(new CustomEvent("tang:scene-layout-changed", { detail: { ...getLayout(), era: active } }));
  }

  function renderAmbience() {
    const definition = definitions[active];
    ambience.dataset.kind = definition.fx;
    // A small, fixed number of weather marks. CSS owns their bounded motion.
    const count = { none: 0, pollen: 6, breeze: 4 }[definition.fx];
    ambience.replaceChildren(...Array.from({ length: count }, (_, index) => {
      const mark = document.createElement("i");
      const x = (index * 37 + 13) % 94 + 3;
      const y = (index * 23 + 19) % 76 + 8;
      mark.style.setProperty("--fx-x", x + "%");
      mark.style.setProperty("--fx-y", y + "%");
      mark.style.setProperty("--fx-delay", (-index * 1.7) + "s");
      mark.style.setProperty("--fx-duration", (8 + index % 4 * 3) + "s");
      mark.style.setProperty("--fx-drift", (index % 2 ? -18 : 24) + "px");
      return mark;
    }));
    updateMotion();
  }

  function setStatus(value) {
    status = value;
    scene.dataset.loadState = value;
    if ($("scene-retry")) $("scene-retry").hidden = value !== "fallback";
    renderLanguage();
  }

  function renderLanguage() {
    if ($("scene-load-status")) {
      $("scene-load-status").textContent = status === "loading" ? local({ en: "Loading wallpaper…", zh: "正在加载壁纸…" }) : status === "fallback" ? local({ en: "Wallpaper unavailable. A fallback is shown.", zh: "壁纸暂时无法加载，已显示备用背景。" }) : "";
    }
    document.querySelectorAll(".scene-destination[data-era]").forEach(button => {
      const definition = definitions[button.dataset.era];
      button.querySelector("b").textContent = local(definition.title);
    });
  }

  function showImage(url, token) {
    if (token !== revision) return;
    settleTransition();
    root.style.removeProperty("--scene-bootstrap-image");
    const previous = art.lastElementChild;
    const image = bootstrap?.source === url && bootstrap.status === "ready" ? bootstrap.image : document.createElement("img");
    image.className = "scene-art-image";
    image.dataset.scene = active;
    image.dataset.style = definitions[active].artStyle;
    image.alt = "";
    image.decoding = "async";
    image.hidden = false;
    if (image.src !== url) image.src = url;
    image.style.objectPosition = positionFor(definitions[active]);
    image.style.setProperty("--scene-art-scale", landscape.matches ? definitions[active].landscapeScale || 1 : 1);
    activeSource = url;
    const previousPainted = previous && (previous.tagName !== "IMG" || previous.complete && previous.naturalWidth > 0);
    if (previousPainted && previous.dataset.scene !== active && canMove() && typeof image.animate === "function") {
      // At most the fully opaque prior view and one incoming image coexist.
      art.replaceChildren(previous, image);
      const animation = image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,.75,.25,1)" });
      transition = { animation, image };
      animation.onfinish = () => { if (transition?.animation === animation) settleTransition(); };
    } else if (previous !== image || art.children.length !== 1) art.replaceChildren(image);
  }

  function showFallback(token) {
    if (token !== revision) return;
    settleTransition();
    const definition = definitions[active] || definitions.clouds;
    const fallback = document.createElement("div");
    fallback.className = "scene-art-fallback";
    fallback.dataset.scene = active;
    fallback.style.backgroundImage = `radial-gradient(circle at 50% 38%, ${definition.accent}55, ${definition.background} 82%)`;
    art.replaceChildren(fallback);
    activeSource = "";
    setStatus("fallback");
    window.dispatchEvent(new CustomEvent("tang:scene-art-ready", { detail: { era: active, fallback: true } }));
  }

  function preloadWallpapers() {
    const gen = ++preloadGeneration;
    const mobile = compact.matches;
    const queue = Object.keys(definitions).filter(id => id !== active).map(id => source(id, mobile));
    let idx = 0;
    const worker = async () => {
      while (gen === preloadGeneration && idx < queue.length) {
        const nextUrl = queue[idx++];
        try { await load(nextUrl); } catch (_) {}
      }
    };
    wallpapersPromise = Promise.all(Array.from({ length: Math.min(3, queue.length) }, worker));
    return wallpapersPromise;
  }

  async function activate(id, force = false) {
    if (!definitions[id]) return;
    const variant = id + (compact.matches ? "-mobile" : "");
    if (!force && active === id && loadedVariant === variant && ["ready", "loading"].includes(status)) {
      refreshComposition();
      renderLanguage();
      return;
    }
    const token = ++revision;
    const changed = active !== id;
    active = id;
    loadedVariant = variant;
    root.dataset.scene = id;
    root.dataset.sceneStyle = definitions[id].artStyle;
    root.style.setProperty("--scene-accent", definitions[id].accent);
    scene.style.backgroundColor = definitions[id].background;
    scene.dataset.scene = id;
    refreshComposition();
    if (changed) activeSource = "";
    renderAmbience();
    setStatus("loading");
    try {
      let url;
      try { url = await load(source(id)); }
      catch (error) {
        if (!compact.matches || token !== revision) throw error;
        url = await load(source(id, false));
      }
      if (token !== revision) return;
      showImage(url, token);
      setStatus("ready");
      window.dispatchEvent(new CustomEvent("tang:scene-art-ready", { detail: { era: id, source: url, fallback: false } }));
    } catch (_) {
      showFallback(token);
    } finally {
      if (!initialPreloadQueued) {
        initialPreloadQueued = true;
        preloadWallpapers();
      }
    }
  }

  function loadThumbnail(button) {
    if (button._thumbPromise) return button._thumbPromise;
    const image = button.querySelector("img");
    if (!image) return Promise.resolve();
    button.dataset.thumbnailLoaded = "loading";
    // Small gallery images remain separate from full and mobile scene artwork.
    button._thumbPromise = load(thumbnailSource(button.dataset.era)).then(url => {
      image.src = url;
      button.dataset.thumbnailLoaded = "ready";
    }).catch(() => {
      image.hidden = true;
      button.dataset.thumbnailLoaded = "fallback";
    });
    return button._thumbPromise;
  }
  const galleryButtons = [...document.querySelectorAll(".scene-destination[data-era]")];
  let thumbnailsPromise = null;
  function preloadThumbnails() {
    return (thumbnailsPromise ||= Promise.allSettled(galleryButtons.map(loadThumbnail)));
  }
  preloadThumbnails();

  document.addEventListener("visibilitychange", updateMotion);
  window.addEventListener("tang:motion-changed", updateMotion);
  reduce.addEventListener("change", updateMotion);
  new MutationObserver(updateMotion).observe(root, { attributes: true, attributeFilter: ["data-motion"] });
  const updateLayout = () => {
    activate(active);
    preloadWallpapers();
  };
  compact.addEventListener("change", updateLayout);
  landscape.addEventListener("change", () => activate(active));
  window.addEventListener("tang:world-language-changed", renderLanguage);
  $("scene-retry")?.addEventListener("click", () => activate(active, true));
  window.TangSceneAtlas = {
    definitions, activate, getLayout, refreshLanguage: renderLanguage,
    preloadThumbnails, preloadWallpapers,
    getStatus: () => ({ era: active, status, source: activeSource, ...getLayout(), moving: canMove(), transitioning: Boolean(transition) })
  };
})();
