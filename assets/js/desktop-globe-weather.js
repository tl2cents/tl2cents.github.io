/* Top-left Dual Weather Widget (Visitor + GitHub/Beijing) & Josh W. Comeau–inspired Interactive Globe Distance + Weather Pin Card. */
(() => {
  "use strict";

  const BEIJING = {
    lon: 116.4074,
    lat: 39.9042,
    cityEn: "Beijing",
    cityZh: "北京",
    badgeEn: "Tanglee · Beijing",
    badgeZh: "Tanglee · 北京"
  };
  try {
    const hubRaw = document.getElementById("desktop-hub-config")?.textContent?.trim();
    if (hubRaw) {
      const hub = JSON.parse(hubRaw);
      if (hub && typeof hub === "object") {
        if (typeof hub.lon === "number") BEIJING.lon = hub.lon;
        if (typeof hub.lat === "number") BEIJING.lat = hub.lat;
        if (hub.city_en) BEIJING.cityEn = String(hub.city_en);
        if (hub.city_zh) BEIJING.cityZh = String(hub.city_zh);
        if (hub.badge_en) BEIJING.badgeEn = `${hub.badge_en} · ${BEIJING.cityEn}`;
        if (hub.badge_zh) BEIJING.badgeZh = `${hub.badge_zh} · ${BEIJING.cityZh}`;
      }
    }
  } catch (_) {}

  const TIMEZONE_FALLBACKS = {
    "Asia/Shanghai": { lon: 121.4737, lat: 31.2304, cityEn: "Shanghai", cityZh: "上海" },
    "Asia/Chongqing": { lon: 106.5516, lat: 29.5630, cityEn: "Chongqing", cityZh: "重庆" },
    "Asia/Hong_Kong": { lon: 114.1694, lat: 22.3193, cityEn: "Hong Kong", cityZh: "香港" },
    "Asia/Taipei": { lon: 121.5654, lat: 25.0330, cityEn: "Taipei", cityZh: "台北" },
    "Asia/Tokyo": { lon: 139.6917, lat: 35.6895, cityEn: "Tokyo", cityZh: "东京" },
    "Asia/Seoul": { lon: 126.9780, lat: 37.5665, cityEn: "Seoul", cityZh: "首尔" },
    "Asia/Singapore": { lon: 103.8198, lat: 1.3521, cityEn: "Singapore", cityZh: "新加坡" },
    "Europe/London": { lon: -0.1276, lat: 51.5072, cityEn: "London", cityZh: "伦敦" },
    "Europe/Paris": { lon: 2.3522, lat: 48.8566, cityEn: "Paris", cityZh: "巴黎" },
    "Europe/Berlin": { lon: 13.4050, lat: 52.5200, cityEn: "Berlin", cityZh: "柏林" },
    "America/New_York": { lon: -74.0060, lat: 40.7128, cityEn: "New York", cityZh: "纽约" },
    "America/Chicago": { lon: -87.6298, lat: 41.8781, cityEn: "Chicago", cityZh: "芝加哥" },
    "America/Los_Angeles": { lon: -122.4194, lat: 37.7749, cityEn: "San Francisco", cityZh: "旧金山" },
    "America/Toronto": { lon: -79.3832, lat: 43.6532, cityEn: "Toronto", cityZh: "多伦多" },
    "Australia/Sydney": { lon: 151.2093, lat: -33.8688, cityEn: "Sydney", cityZh: "悉尼" }
  };

  // Compact simplified world continent rings [lon, lat] for crisp zero-dependency 3D globe rendering
  const CONTINENT_POLYGONS = [
    // Eurasia (Iberia -> Europe -> Siberia -> Kamchatka -> East China Sea -> SE Asia -> India -> Arabia -> Med)
    [
      [-9,37],[-9,43],[-2,43],[3,42],[5,44],[12,44],[15,38],[23,38],[28,41],[37,45],[40,42],[29,36],[35,32],
      [33,29],[43,13],[55,22],[56,26],[62,25],[68,23],[73,18],[77,8],[81,16],[88,22],[92,21],[98,16],[100,7],
      [104,2],[105,10],[109,13],[108,21],[114,22],[118,24],[122,31],[120,35],[122,37],[118,39],[122,40],[126,38],
      [129,35],[130,42],[136,46],[141,53],[138,58],[150,60],[162,55],[156,51],[163,60],[179,66],[170,69],
      [145,71],[125,73],[104,77],[85,74],[68,70],[54,68],[40,67],[30,70],[18,69],[10,63],[5,59],[9,55],
      [12,55],[20,55],[24,60],[28,60],[21,55],[14,54],[8,54],[4,51],[-4,48],[-2,44],[-9,43],[-9,37]
    ],
    // Great Britain
    [[-5,50],[-5,54],[-3,58],[0,58],[1,53],[1,51],[-5,50]],
    // Japan (Honshu / Hokkaido simplified)
    [[130,32],[134,34],[137,35],[140,36],[142,41],[145,44],[141,44],[139,39],[135,35],[130,32]],
    // Taiwan & Hainan
    [[120.2,22.0],[121.9,25.1],[121.5,23.2],[120.2,22.0]],
    [[108.7,18.2],[110.9,20.0],[110.5,18.4],[108.7,18.2]],
    // Borneo, Sumatra, Java, Philippines
    [[109,-1],[115,5],[118,5],[117,-3],[112,-3],[109,-1]],
    [[95,5],[99,3],[104,-2],[105,-6],[101,-3],[95,5]],
    [[106,-6],[114,-7],[114,-8.5],[106,-7.5],[106,-6]],
    [[120,18],[122,18],[125,11],[126,7],[122,7],[120,14],[120,18]],
    // Africa
    [
      [-17,15],[-16,21],[-10,29],[-6,36],[10,37],[12,33],[25,31],[32,31],[38,21],[43,12],[51,12],[49,5],
      [41,-2],[40,-11],[35,-19],[32,-28],[26,-34],[18,-34],[15,-24],[12,-15],[9,-2],[9,4],[3,6],[-7,5],
      [-13,9],[-17,15]
    ],
    // Madagascar
    [[44,-16],[49,-12],[50,-16],[47,-25],[44,-24],[44,-16]],
    // North America
    [
      [-166,60],[-165,66],[-156,71],[-136,69],[-115,68],[-94,65],[-82,63],[-78,54],[-64,60],[-56,52],
      [-64,45],[-70,42],[-75,36],[-81,31],[-80,25],[-83,29],[-90,29],[-97,26],[-97,19],[-88,21],[-84,15],
      [-83,10],[-78,8],[-82,9],[-86,12],[-94,16],[-105,20],[-112,30],[-117,32],[-122,37],[-124,43],
      [-125,49],[-134,57],[-148,60],[-160,56],[-166,60]
    ],
    // Greenland
    [[-52,60],[-43,60],[-22,70],[-19,78],[-36,82],[-55,78],[-53,68],[-52,60]],
    // South America
    [
      [-78,9],[-72,12],[-62,10],[-51,2],[-35,-6],[-38,-14],[-41,-22],[-48,-26],[-54,-34],[-62,-40],
      [-66,-48],[-68,-54],[-73,-52],[-74,-44],[-71,-32],[-70,-18],[-77,-12],[-81,-5],[-78,2],[-78,9]
    ],
    // Australia & New Zealand
    [
      [114,-22],[122,-17],[131,-12],[136,-12],[142,-11],[146,-18],[153,-26],[151,-34],[146,-39],[138,-35],
      [130,-32],[122,-34],[115,-34],[114,-26],[114,-22]
    ],
    [[172,-35],[178,-38],[175,-41],[168,-46],[167,-44],[172,-35]]
  ];

  const DEG2RAD = Math.PI / 180;
  const RAD2DEG = 180 / Math.PI;
  const EARTH_RADIUS_KM = 6371;

  function haversineKm(lon1, lat1, lon2, lat2) {
    const p1 = lat1 * DEG2RAD;
    const p2 = lat2 * DEG2RAD;
    const dp = (lat2 - lat1) * DEG2RAD;
    const dl = (lon2 - lon1) * DEG2RAD;
    const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
    return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  function lonLatToVec3(lon, lat) {
    const phi = lat * DEG2RAD;
    const lam = lon * DEG2RAD;
    const cosPhi = Math.cos(phi);
    return [cosPhi * Math.cos(lam), Math.sin(phi), cosPhi * Math.sin(lam)];
  }

  function vec3ToLonLat([x, y, z]) {
    const r = Math.hypot(x, y, z) || 1;
    const lat = Math.asin(Math.max(-1, Math.min(1, y / r))) * RAD2DEG;
    const lon = Math.atan2(z, x) * RAD2DEG;
    return [lon, lat];
  }

  function slerpLonLat(lon1, lat1, lon2, lat2, t) {
    const a = lonLatToVec3(lon1, lat1);
    const b = lonLatToVec3(lon2, lat2);
    const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const omega = Math.acos(dot);
    if (omega < 1e-5) return [lon1, lat1];
    if (Math.PI - omega < 1e-3) {
      // Nearly antipodal: route smoothly over high northern hemisphere arc
      const midLon = ((lon1 + lon2) * 0.5 + 90 + 540) % 360 - 180;
      const midLat = 52;
      return t < 0.5
        ? slerpLonLat(lon1, lat1, midLon, midLat, t * 2)
        : slerpLonLat(midLon, midLat, lon2, lat2, (t - 0.5) * 2);
    }
    const sinO = Math.sin(omega);
    const w1 = Math.sin((1 - t) * omega) / sinO;
    const w2 = Math.sin(t * omega) / sinO;
    return vec3ToLonLat([a[0] * w1 + b[0] * w2, a[1] * w1 + b[1] * w2, a[2] * w1 + b[2] * w2]);
  }

  /**
   * Projects `[lon, lat]` onto a 2D globe disc of radius `R` centered at `(cx, cy)`
   * looking at `(centerLon, centerLat)`. `horizonRad` defaults to `PI/2` (pure orthographic)
   * and smoothly widens up to `~2.15 rad` (`123°`) when visitor & Beijing are > 8,500 km apart
   * so both pins and the entire dashed great-circle arc remain simultaneously visible!
   */
  function projectSpherePoint(lon, lat, centerLon, centerLat, cx, cy, R, horizonRad = Math.PI / 2) {
    const lam = (lon - centerLon) * DEG2RAD;
    const phi = lat * DEG2RAD;
    const phi0 = centerLat * DEG2RAD;

    const sinPhi = Math.sin(phi);
    const cosPhi = Math.cos(phi);
    const sinPhi0 = Math.sin(phi0);
    const cosPhi0 = Math.cos(phi0);
    const cosLam = Math.cos(lam);
    const sinLam = Math.sin(lam);

    const cosC = Math.max(-1, Math.min(1, sinPhi0 * sinPhi + cosPhi0 * cosPhi * cosLam));
    const c = Math.acos(cosC);
    if (c > horizonRad) return { visible: false, x: cx, y: cy, c };

    const ux = cosPhi * sinLam;
    const uy = cosPhi0 * sinPhi - sinPhi0 * cosPhi * cosLam;
    const sinC = Math.hypot(ux, uy);
    if (sinC < 1e-7) return { visible: true, x: cx, y: cy, c: 0 };

    let radial;
    if (horizonRad <= Math.PI / 2 + 1e-4) {
      radial = Math.sin(c);
    } else {
      // Smooth hybrid between orthographic `sin(c)` near center and azimuthal equidistant near limb
      const norm = c / horizonRad;
      const ortho = Math.sin(Math.min(Math.PI / 2, norm * (Math.PI / 2)));
      radial = 0.62 * ortho + 0.38 * norm;
    }

    return {
      visible: true,
      x: cx + (ux / sinC) * radial * R,
      y: cy - (uy / sinC) * radial * R,
      c
    };
  }

  function wmoWeatherInfo(code, isDay = 1) {
    const c = Number(code);
    if (c === 0) {
      return isDay
        ? { kind: "clear", glyph: "☀", en: "Clear sky", zh: "晴朗" }
        : { kind: "night", glyph: "☾", en: "Clear night", zh: "晴夜" };
    }
    if (c === 1 || c === 2) {
      return isDay
        ? { kind: "partly", glyph: "⛅", en: "Partly cloudy", zh: "晴间多云" }
        : { kind: "night-cloud", glyph: "☁", en: "Partly cloudy", zh: "少云" };
    }
    if (c === 3) return { kind: "cloudy", glyph: "☁", en: "Overcast", zh: "阴天" };
    if (c === 45 || c === 48) return { kind: "fog", glyph: "〰", en: "Misty", zh: "薄雾" };
    if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) {
      return { kind: "rain", glyph: "🌧", en: "Light rain", zh: "阵雨" };
    }
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) {
      return { kind: "snow", glyph: "❄", en: "Snow", zh: "降雪" };
    }
    if (c >= 95) return { kind: "storm", glyph: "⚡", en: "Thunderstorm", zh: "雷阵雨" };
    return { kind: "partly", glyph: "⛅", en: "Fair", zh: "多云" };
  }

  function weatherSvgMarkup(kind) {
    switch (kind) {
      case "clear":
        return '<svg viewBox="0 0 24 24" aria-hidden="true" class="wx-svg wx-clear"><circle cx="12" cy="12" r="4.6" fill="currentColor"/><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="12" y1="2.6" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.4"/><line x1="2.6" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.4" y2="12"/><line x1="5.4" y1="5.4" x2="7.1" y2="7.1"/><line x1="16.9" y1="16.9" x2="18.6" y2="18.6"/><line x1="18.6" y1="5.4" x2="16.9" y2="7.1"/><line x1="7.1" y1="16.9" x2="5.4" y2="18.6"/></g></svg>';
      case "night":
        return '<svg viewBox="0 0 24 24" aria-hidden="true" class="wx-svg wx-night"><path d="M16.8 15.6A6.8 6.8 0 0 1 8.4 7.2a6.9 6.9 0 1 0 8.4 8.4z" fill="currentColor"/></svg>';
      case "rain":
      case "storm":
        return '<svg viewBox="0 0 24 24" aria-hidden="true" class="wx-svg wx-rain"><path d="M7.2 15.2h9.8a3.6 3.6 0 0 0 .4-7.2 5.1 5.1 0 0 0-9.9-1.1A3.9 3.9 0 0 0 7.2 15.2z" fill="currentColor" fill-opacity="0.88"/><g stroke="#38bdf8" stroke-width="1.7" stroke-linecap="round"><line x1="9" y1="17.5" x2="8" y2="20.4"/><line x1="13" y1="17.5" x2="12" y2="20.4"/><line x1="16.8" y1="17.5" x2="15.8" y2="20.4"/></g></svg>';
      case "snow":
        return '<svg viewBox="0 0 24 24" aria-hidden="true" class="wx-svg wx-snow"><g stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="12" y1="3.5" x2="12" y2="20.5"/><line x1="4.6" y1="7.8" x2="19.4" y2="16.2"/><line x1="19.4" y1="7.8" x2="4.6" y2="16.2"/></g></svg>';
      case "cloudy":
      case "fog":
      case "night-cloud":
        return '<svg viewBox="0 0 24 24" aria-hidden="true" class="wx-svg wx-cloud"><path d="M6.8 17.5h10.6a4 4 0 0 0 .5-7.9 5.5 5.5 0 0 0-10.7-1.2A4.2 4.2 0 0 0 6.8 17.5z" fill="currentColor"/></svg>';
      default:
        return '<svg viewBox="0 0 24 24" aria-hidden="true" class="wx-svg wx-partly"><circle cx="9.2" cy="9.2" r="3.6" fill="#f59e0b"/><path d="M8.5 17.8h9.2a3.4 3.4 0 0 0 .4-6.8 4.6 4.6 0 0 0-8.9-1 3.6 3.6 0 0 0-.7 7.8z" fill="currentColor"/></svg>';
    }
  }

  function detectTimezoneFallback() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (TIMEZONE_FALLBACKS[tz]) return { ...TIMEZONE_FALLBACKS[tz], source: "timezone" };
      if (tz.startsWith("America/")) return { ...TIMEZONE_FALLBACKS["America/New_York"], source: "timezone" };
      if (tz.startsWith("Europe/")) return { ...TIMEZONE_FALLBACKS["Europe/London"], source: "timezone" };
    } catch (_) {}
    return { lon: 121.4737, lat: 31.2304, cityEn: "Shanghai", cityZh: "上海", source: "default" };
  }

  async function fetchJsonWithTimeout(url, timeoutMs = 2800) {
    if (typeof fetch !== "function") throw new Error("no-fetch");
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = setTimeout(() => ctrl?.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: ctrl?.signal, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`http-${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function resolveVisitorGeo() {
    try {
      const cached = JSON.parse(sessionStorage.getItem("tang-visitor-geo-v1") || "null");
      if (cached && Number.isFinite(cached.lon) && Number.isFinite(cached.lat)) return cached;
    } catch (_) {}

    const providers = [
      async () => {
        const d = await fetchJsonWithTimeout("https://get.geojs.io/v1/ip/geo.json");
        const lat = parseFloat(d.latitude);
        const lon = parseFloat(d.longitude);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error("invalid-coords");
        const city = (d.city || d.region || d.country || "Visitor").trim();
        return { lon, lat, cityEn: city, cityZh: city === "Beijing" ? "北京" : city, source: "ip" };
      },
      async () => {
        const d = await fetchJsonWithTimeout("https://ipwho.is/");
        if (d.success === false || !Number.isFinite(d.latitude) || !Number.isFinite(d.longitude)) {
          throw new Error("ipwhois-failed");
        }
        const city = (d.city || d.region || d.country || "Visitor").trim();
        return { lon: d.longitude, lat: d.latitude, cityEn: city, cityZh: city === "Beijing" ? "北京" : city, source: "ip" };
      }
    ];

    for (const run of providers) {
      try {
        const geo = await run();
        try { sessionStorage.setItem("tang-visitor-geo-v1", JSON.stringify(geo)); } catch (_) {}
        return geo;
      } catch (_) {}
    }
    return detectTimezoneFallback();
  }

  function seasonalFallbackWeather(lat, lon) {
    const hourLocal = (new Date().getUTCHours() + Math.round(lon / 15) + 24) % 24;
    const isDay = hourLocal >= 6 && hourLocal < 19 ? 1 : 0;
    const baseTemp = Math.round(24 - Math.abs(lat - 18) * 0.32 + (isDay ? 2 : -3));
    return {
      tempC: Math.max(-8, Math.min(34, baseTemp)),
      code: isDay ? 1 : 0,
      windKmh: 11,
      isDay
    };
  }

  async function resolveWeather(lat, lon, cacheKey) {
    try {
      const raw = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
      if (raw && Date.now() - raw.ts < 15 * 60 * 1000) return raw.data;
    } catch (_) {}

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&current=temperature_2m,weather_code,wind_speed_10m,is_day&timezone=auto`;
      const json = await fetchJsonWithTimeout(url, 3200);
      const cur = json?.current;
      if (cur && Number.isFinite(cur.temperature_2m)) {
        const data = {
          tempC: Math.round(cur.temperature_2m),
          code: Number(cur.weather_code ?? 1),
          windKmh: Math.round(cur.wind_speed_10m ?? 9),
          isDay: cur.is_day === 0 ? 0 : 1
        };
        try { sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data })); } catch (_) {}
        return data;
      }
    } catch (_) {}
    return seasonalFallbackWeather(lat, lon);
  }

  // ── DOM Wiring & Interactive Canvas Globe ──
  const initialVisitor = detectTimezoneFallback();
  const state = {
    unit: "km", // "km" or "mi"
    tempUnit: "C", // "C" or "F"
    visitor: { ...initialVisitor },
    visitorWeather: seasonalFallbackWeather(initialVisitor.lat, initialVisitor.lon),
    beijingWeather: seasonalFallbackWeather(BEIJING.lat, BEIJING.lon),
    distanceKm: Math.round(haversineKm(initialVisitor.lon, initialVisitor.lat, BEIJING.lon, BEIJING.lat)),
    centerLon: 116.4,
    centerLat: 34.0,
    targetLon: 116.4,
    targetLat: 34.0,
    arcProgress: 0,
    arcStartTime: 0,
    dragging: false,
    lastPointerX: 0,
    lastPointerY: 0
  };

  function computeOptimalCenter() {
    const mid = slerpLonLat(state.visitor.lon, state.visitor.lat, BEIJING.lon, BEIJING.lat, 0.5);
    state.targetLon = mid[0];
    state.targetLat = Math.max(-42, Math.min(62, mid[1] + 4));
  }
  computeOptimalCenter();
  state.centerLon = state.targetLon;
  state.centerLat = state.targetLat;

  const currentLang = () =>
    window.TangDesktop?.getLanguage?.() === "zh" || document.documentElement.lang === "zh" ? "zh" : "en";

  function formatTemp(tempC) {
    if (state.tempUnit === "F") return `${Math.round(tempC * 1.8 + 32)}°F`;
    return `${Math.round(tempC)}°C`;
  }

  function formatDistance(km, lang) {
    if (state.unit === "mi") {
      const miles = Math.max(1, Math.round(km * 0.621371));
      return lang === "zh" ? `${miles.toLocaleString("en-US")} 英里` : `${miles.toLocaleString("en-US")} miles`;
    }
    const rounded = Math.max(1, Math.round(km));
    return lang === "zh" ? `${rounded.toLocaleString("en-US")} 公里` : `${rounded.toLocaleString("en-US")} km`;
  }

  const COLLAPSE_STORAGE_KEY = "tang-weather-collapsed-v1";
  let initialCollapsed = false;
  try {
    initialCollapsed = localStorage.getItem(COLLAPSE_STORAGE_KEY) === "true";
  } catch (_) {}

  const weatherLauncherBtn = document.getElementById("desktop-weather-launcher");
  const launcherSummaryEl = document.getElementById("wx-launcher-summary");
  const launcherIconEl = document.getElementById("wx-launcher-icon");
  const weatherPanel = document.getElementById("desktop-weather-panel");
  const weatherWidget = document.getElementById("desktop-weather-widget");
  const globeWidget = document.getElementById("desktop-globe-widget");
  const canvas = document.getElementById("desktop-globe-canvas");
  const visitorCityEl = document.getElementById("wx-visitor-city");
  const visitorIconEl = document.getElementById("wx-visitor-icon");
  const visitorTempEl = document.getElementById("wx-visitor-temp");
  const visitorDescEl = document.getElementById("wx-visitor-desc");
  const beijingIconEl = document.getElementById("wx-beijing-icon");
  const beijingTempEl = document.getElementById("wx-beijing-temp");
  const beijingDescEl = document.getElementById("wx-beijing-desc");
  const globeCopyEl = document.getElementById("desktop-globe-copy");
  const globeReplayBtn = document.getElementById("desktop-globe-replay");
  const tempUnitBtn = document.getElementById("wx-unit-toggle");
  const hideBtn = document.getElementById("wx-hide-btn");

  state.collapsed = initialCollapsed;

  function syncCollapsedDom() {
    const isZh = currentLang() === "zh";
    if (weatherPanel) {
      weatherPanel.hidden = Boolean(state.collapsed);
    }
    if (weatherLauncherBtn) {
      weatherLauncherBtn.setAttribute("aria-expanded", String(!state.collapsed));
      const label = state.collapsed
        ? (isZh ? "显示天气" : "Show weather")
        : (isZh ? "隐藏天气" : "Hide weather");
      weatherLauncherBtn.setAttribute("aria-label", label);
      weatherLauncherBtn.title = label;
    }
    if (hideBtn) {
      const hideLabel = isZh ? "隐藏天气" : "Hide weather";
      hideBtn.setAttribute("aria-label", hideLabel);
      hideBtn.title = hideLabel;
    }
    if (launcherSummaryEl) {
      launcherSummaryEl.textContent = formatTemp(state.visitorWeather.tempC);
    }
    if (launcherIconEl) {
      const kind = wmoWeatherInfo(state.visitorWeather.code, state.visitorWeather.isDay).kind;
      if (launcherIconEl.dataset.kind !== kind) {
        launcherIconEl.innerHTML = weatherSvgMarkup(kind);
        launcherIconEl.dataset.kind = kind;
      }
    }
    if (weatherLauncherBtn) {
      const vCity = isZh ? (state.visitor.cityZh || state.visitor.cityEn) : state.visitor.cityEn;
      weatherLauncherBtn.title = `${vCity} · ${formatTemp(state.visitorWeather.tempC)}`;
    }
  }

  function renderWeatherDom() {
    if (!weatherWidget) return;
    const isZh = currentLang() === "zh";
    const vInfo = wmoWeatherInfo(state.visitorWeather.code, state.visitorWeather.isDay);
    const bInfo = wmoWeatherInfo(state.beijingWeather.code, state.beijingWeather.isDay);

    if (visitorCityEl) {
      visitorCityEl.textContent = isZh ? (state.visitor.cityZh || state.visitor.cityEn) : state.visitor.cityEn;
    }
    if (visitorIconEl) visitorIconEl.innerHTML = weatherSvgMarkup(vInfo.kind);
    if (visitorTempEl) visitorTempEl.textContent = formatTemp(state.visitorWeather.tempC);
    if (visitorDescEl) {
      visitorDescEl.textContent = isZh
        ? `${vInfo.zh} · ${state.visitorWeather.windKmh} km/h`
        : `${vInfo.en} · ${state.visitorWeather.windKmh} km/h`;
    }

    if (beijingIconEl) beijingIconEl.innerHTML = weatherSvgMarkup(bInfo.kind);
    if (beijingTempEl) beijingTempEl.textContent = formatTemp(state.beijingWeather.tempC);
    if (beijingDescEl) {
      beijingDescEl.textContent = isZh
        ? `${bInfo.zh} · ${state.beijingWeather.windKmh} km/h`
        : `${bInfo.en} · ${state.beijingWeather.windKmh} km/h`;
    }
    if (tempUnitBtn) {
      tempUnitBtn.textContent = state.tempUnit === "C" ? "°C" : "°F";
    }
    syncCollapsedDom();

    if (globeCopyEl) {
      const distText = formatDistance(state.distanceKm, isZh ? "zh" : "en");
      globeCopyEl.textContent = "";
      if (state.distanceKm < 45) {
        if (isZh) {
          globeCopyEl.append(`我在${BEIJING.cityZh}，按 IP 看你也在附近，相距约 `);
          const btn = makeDistanceButton(distText);
          globeCopyEl.append(btn, "。");
        } else {
          globeCopyEl.append(`I’m in ${BEIJING.cityEn} — you’re nearby, about `);
          const btn = makeDistanceButton(distText);
          globeCopyEl.append(btn, " away, judging by your IP.");
        }
      } else if (isZh) {
        globeCopyEl.append(`我在${BEIJING.cityZh}，按你的 IP 估算，我们相距约 `);
        const btn = makeDistanceButton(distText);
        globeCopyEl.append(btn, "。");
      } else {
        globeCopyEl.append(`I’m in ${BEIJING.cityEn}, about `);
        const btn = makeDistanceButton(distText);
        globeCopyEl.append(btn, " from you, judging by your IP.");
      }
    }
  }

  function makeDistanceButton(label) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "globe-distance-em";
    btn.title = currentLang() === "zh" ? "点击切换 公里 / 英里" : "Click to toggle km / miles";
    btn.textContent = label;
    btn.addEventListener("click", event => {
      event.stopPropagation();
      toggleUnit();
    });
    return btn;
  }

  function drawRoundedPill(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawPinWeatherMicroEffect(ctx, px, py, kind, nowSec, isDark) {
    ctx.save();
    if (kind === "clear") {
      ctx.strokeStyle = isDark ? "rgba(251, 191, 36, 0.55)" : "rgba(245, 158, 11, 0.62)";
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) {
        const ang = nowSec * 0.7 + (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(px + Math.cos(ang) * 7.5, py + Math.sin(ang) * 7.5);
        ctx.lineTo(px + Math.cos(ang) * 11.2, py + Math.sin(ang) * 11.2);
        ctx.stroke();
      }
    } else if (kind === "rain" || kind === "storm") {
      ctx.strokeStyle = "rgba(56, 189, 248, 0.75)";
      ctx.lineWidth = 1.15;
      for (let i = -1; i <= 1; i++) {
        const dropOffset = ((nowSec * 14 + i * 4) % 9);
        ctx.beginPath();
        ctx.moveTo(px + i * 4.5, py + 4 + dropOffset);
        ctx.lineTo(px + i * 4.5 - 1.2, py + 7.2 + dropOffset);
        ctx.stroke();
      }
    } else if (kind === "snow") {
      ctx.fillStyle = "rgba(224, 242, 254, 0.9)";
      for (let i = 0; i < 4; i++) {
        const ang = nowSec * 0.9 + i * 1.57;
        ctx.beginPath();
        ctx.arc(px + Math.cos(ang) * 8.5, py + Math.sin(ang) * 8.5, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawGlobeFrame(nowMs = performance.now()) {
    if (!canvas || typeof canvas.getContext !== "function") return;
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(200, Math.round(rect.width || 244));
    const cssH = Math.max(148, Math.round(rect.height || 176));
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssW, cssH);

    const isDark = document.documentElement.dataset.theme === "dark";
    const isZh = currentLang() === "zh";
    const nowSec = nowMs * 0.001;

    // Smooth camera spring toward target center when not actively dragging
    if (!state.dragging) {
      let dLon = ((state.targetLon - state.centerLon + 540) % 360) - 180;
      state.centerLon = ((state.centerLon + dLon * 0.12 + 540) % 360) - 180;
      state.centerLat += (state.targetLat - state.centerLat) * 0.12;
    }

    // Josh Comeau 1200ms progressive route animation
    if (!state.arcStartTime) state.arcStartTime = nowMs;
    const rawT = Math.min(1, Math.max(0, (nowMs - state.arcStartTime) / 1200));
    state.arcProgress = 1 - Math.pow(1 - rawT, 3);

    // Dynamic horizon so even 12,000+ km routes show both Visitor & Beijing cleanly on the sphere
    const horizonRad = state.distanceKm > 8200
      ? Math.min(2.16, Math.PI / 2 + ((state.distanceKm - 8200) / 11800) * 0.58)
      : Math.PI / 2;

    const cx = cssW * 0.5;
    const cy = cssH * 0.52;
    const R = Math.min(cssW * 0.44, cssH * 0.44);

    // 1. Subtle Ambient Space / Sky Backdrop inside Inset Frame
    const bgGrad = ctx.createLinearGradient(0, 0, 0, cssH);
    if (isDark) {
      bgGrad.addColorStop(0, "#0b1120");
      bgGrad.addColorStop(1, "#111a2e");
    } else {
      bgGrad.addColorStop(0, "#eef4fb");
      bgGrad.addColorStop(1, "#dfe9f6");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cssW, cssH);

    // Outer atmospheric glow halo around the Earth disc
    const halo = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.18);
    halo.addColorStop(0, isDark ? "rgba(56, 189, 248, 0.16)" : "rgba(66, 66, 250, 0.12)");
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
    ctx.fill();

    // 2. Clipped 3D Earth Sphere Ocean + Graticule + Continents
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    const oceanGrad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.32, R * 0.08, cx, cy, R);
    if (isDark) {
      oceanGrad.addColorStop(0, "#192744");
      oceanGrad.addColorStop(0.7, "#111b32");
      oceanGrad.addColorStop(1, "#0a1122");
    } else {
      oceanGrad.addColorStop(0, "#e3eefb");
      oceanGrad.addColorStop(0.72, "#cbdff6");
      oceanGrad.addColorStop(1, "#b5cfee");
    }
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // Meridians & Parallels Graticule
    ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.11)" : "rgba(71, 85, 105, 0.10)";
    ctx.lineWidth = 0.7;
    for (let lon = -150; lon <= 180; lon += 30) {
      ctx.beginPath();
      let pen = false;
      for (let lat = -75; lat <= 75; lat += 6) {
        const p = projectSpherePoint(lon, lat, state.centerLon, state.centerLat, cx, cy, R, horizonRad);
        if (p.visible) {
          if (!pen) { ctx.moveTo(p.x, p.y); pen = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          pen = false;
        }
      }
      ctx.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let pen = false;
      for (let lon = -180; lon <= 180; lon += 6) {
        const p = projectSpherePoint(lon, lat, state.centerLon, state.centerLat, cx, cy, R, horizonRad);
        if (p.visible) {
          if (!pen) { ctx.moveTo(p.x, p.y); pen = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          pen = false;
        }
      }
      ctx.stroke();
    }

    // Simplified World Continents
    ctx.fillStyle = isDark ? "#233454" : "#fbfcfe";
    ctx.strokeStyle = isDark ? "rgba(125, 156, 204, 0.42)" : "rgba(130, 155, 191, 0.55)";
    ctx.lineWidth = 0.85;
    for (const ring of CONTINENT_POLYGONS) {
      ctx.beginPath();
      let started = false;
      let visibleVertices = 0;
      for (let i = 0; i < ring.length; i++) {
        const [lon, lat] = ring[i];
        const p = projectSpherePoint(lon, lat, state.centerLon, state.centerLat, cx, cy, R, horizonRad);
        if (!p.visible) continue;
        visibleVertices++;
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      if (visibleVertices >= 3) {
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Subtle Spherical Limb Inner Vignette
    const limb = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R);
    limb.addColorStop(0, "rgba(0,0,0,0)");
    limb.addColorStop(1, isDark ? "rgba(2, 6, 18, 0.52)" : "rgba(30, 58, 98, 0.14)");
    ctx.fillStyle = limb;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();

    // Crisp Globe Rim Ring
    ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.28)" : "rgba(100, 126, 166, 0.34)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Josh W. Comeau Signature Dashed Great-Circle Route (`#4242fa` light / `#ff2e63` dark)
    const routeColor = isDark ? "#ff2e63" : "#4242fa";
    const pVisitor = projectSpherePoint(
      state.visitor.lon, state.visitor.lat, state.centerLon, state.centerLat, cx, cy, R, horizonRad
    );
    const pBeijing = projectSpherePoint(
      BEIJING.lon, BEIJING.lat, state.centerLon, state.centerLat, cx, cy, R, horizonRad
    );

    if (state.distanceKm >= 8 && state.arcProgress > 0.01) {
      const steps = 54;
      const activeSteps = Math.max(2, Math.round(steps * state.arcProgress));
      const arcLift = Math.min(18, Math.max(4, state.distanceKm * 0.0014));

      // Soft route shadow on globe surface
      ctx.save();
      ctx.strokeStyle = isDark ? "rgba(0, 0, 0, 0.38)" : "rgba(30, 41, 82, 0.14)";
      ctx.lineWidth = 2.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      let startedShadow = false;
      for (let i = 0; i <= activeSteps; i++) {
        const t = (i / steps);
        const [lon, lat] = slerpLonLat(state.visitor.lon, state.visitor.lat, BEIJING.lon, BEIJING.lat, t);
        const pt = projectSpherePoint(lon, lat, state.centerLon, state.centerLat, cx, cy, R, horizonRad);
        if (!pt.visible) continue;
        if (!startedShadow) { ctx.moveTo(pt.x, pt.y); startedShadow = true; }
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.restore();

      // Elevated animated dashed geodesic arc
      ctx.save();
      ctx.strokeStyle = routeColor;
      ctx.lineWidth = 2.15;
      ctx.lineCap = "round";
      ctx.setLineDash([4.2, 4.2]);
      ctx.lineDashOffset = -(nowSec * 12) % 8.4;
      ctx.beginPath();
      let startedArc = false;
      for (let i = 0; i <= activeSteps; i++) {
        const t = i / steps;
        const [lon, lat] = slerpLonLat(state.visitor.lon, state.visitor.lat, BEIJING.lon, BEIJING.lat, t);
        const pt = projectSpherePoint(lon, lat, state.centerLon, state.centerLat, cx, cy, R, horizonRad);
        if (!pt.visible) continue;
        const loft = Math.sin(Math.PI * t) * arcLift;
        if (!startedArc) { ctx.moveTo(pt.x, pt.y - loft); startedArc = true; }
        else ctx.lineTo(pt.x, pt.y - loft);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 4. Endpoint Beacons & Live Weather Badges Pinned on the Globe
    const vWx = wmoWeatherInfo(state.visitorWeather.code, state.visitorWeather.isDay);
    const bWx = wmoWeatherInfo(state.beijingWeather.code, state.beijingWeather.isDay);
    const pulse = 0.5 + 0.5 * Math.sin(nowSec * 3.1);

    if (pVisitor.visible) {
      drawPinWeatherMicroEffect(ctx, pVisitor.x, pVisitor.y, vWx.kind, nowSec, isDark);
      ctx.fillStyle = isDark ? `rgba(56, 189, 248, ${0.18 + 0.16 * pulse})` : `rgba(66, 66, 250, ${0.15 + 0.15 * pulse})`;
      ctx.beginPath();
      ctx.arc(pVisitor.x, pVisitor.y, 7 + 3.2 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? "#38bdf8" : "#4242fa";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(pVisitor.x, pVisitor.y, 4.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    if (pBeijing.visible) {
      drawPinWeatherMicroEffect(ctx, pBeijing.x, pBeijing.y, bWx.kind, nowSec + 1.2, isDark);
      ctx.fillStyle = isDark ? `rgba(255, 46, 99, ${0.22 + 0.16 * pulse})` : `rgba(224, 93, 46, ${0.18 + 0.16 * pulse})`;
      ctx.beginPath();
      ctx.arc(pBeijing.x, pBeijing.y, 7.5 + 3.4 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? "#ff2e63" : "#e05d2e";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(pBeijing.x, pBeijing.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Floating Weather + City Callout Pills on the Globe (collision-aware!)
    ctx.font = "600 10px -apple-system, BlinkMacSystemFont, 'Inter', 'PingFang SC', sans-serif";
    const bLabel = `${isZh ? BEIJING.cityZh : BEIJING.cityEn} ${bWx.glyph} ${formatTemp(state.beijingWeather.tempC)}`;
    const rawVisitorCity = isZh ? (state.visitor.cityZh || state.visitor.cityEn) : state.visitor.cityEn;
    const vCityShort = rawVisitorCity.length > 15 ? `${rawVisitorCity.slice(0, 14)}…` : rawVisitorCity;
    const vLabel = `${vCityShort} ${vWx.glyph} ${formatTemp(state.visitorWeather.tempC)}`;

    const closeTogether =
      pVisitor.visible &&
      pBeijing.visible &&
      Math.hypot(pVisitor.x - pBeijing.x, pVisitor.y - pBeijing.y) < 82;

    function drawGlobeBadge(pt, text, accentHex, placeBelow = false) {
      if (!pt.visible) return;
      const tw = ctx.measureText(text).width;
      const pw = tw + 13;
      const ph = 18;
      let bx = Math.max(5, Math.min(cssW - pw - 5, pt.x - pw * 0.5));
      let by = placeBelow ? pt.y + 9 : pt.y - ph - 8;
      by = Math.max(4, Math.min(cssH - ph - 4, by));

      ctx.save();
      ctx.shadowColor = "rgba(8, 14, 28, 0.22)";
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;
      drawRoundedPill(ctx, bx, by, pw, ph, 9);
      ctx.fillStyle = isDark ? "rgba(15, 23, 42, 0.86)" : "rgba(255, 255, 255, 0.90)";
      ctx.fill();
      ctx.restore();

      drawRoundedPill(ctx, bx, by, pw, ph, 9);
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = isDark ? "#f1f5f9" : "#0f172a";
      ctx.textBaseline = "middle";
      ctx.fillText(text, bx + 6.5, by + ph * 0.5 + 0.5);
    }

    drawGlobeBadge(
      pBeijing,
      bLabel,
      isDark ? "rgba(255, 46, 99, 0.72)" : "rgba(224, 93, 46, 0.65)",
      false
    );
    if (state.distanceKm >= 18) {
      drawGlobeBadge(
        pVisitor,
        vLabel,
        isDark ? "rgba(56, 189, 248, 0.72)" : "rgba(66, 66, 250, 0.62)",
        closeTogether ? true : pVisitor.y > pBeijing.y
      );
    }

    ctx.restore();
  }

  let rafId = 0;
  function tick(now) {
    if (state.collapsed) {
      rafId = 0;
      return;
    }
    const locked = document.documentElement.dataset.desktopLocked === "true";
    if (!locked && globeWidget && !globeWidget.hidden) {
      drawGlobeFrame(now);
    }
    if (document.documentElement.dataset.motion === "reduced" && state.arcProgress >= 1 && !state.dragging) {
      rafId = 0;
      return;
    }
    rafId = typeof requestAnimationFrame === "function" ? requestAnimationFrame(tick) : 0;
  }

  function ensureAnimating() {
    if (state.collapsed) return;
    if (!rafId && typeof requestAnimationFrame === "function") {
      rafId = requestAnimationFrame(tick);
    }
  }

  function setCollapsed(nextCollapsed) {
    state.collapsed = Boolean(nextCollapsed);
    try {
      localStorage.setItem(COLLAPSE_STORAGE_KEY, String(state.collapsed));
    } catch (_) {}
    syncCollapsedDom();
    if (!state.collapsed) {
      drawGlobeFrame(typeof performance !== "undefined" ? performance.now() : 0);
      replayArc();
    }
  }

  function toggleCollapsed() {
    setCollapsed(!state.collapsed);
  }

  function toggleUnit() {
    state.unit = state.unit === "km" ? "mi" : "km";
    renderWeatherDom();
  }

  function focusLocation(target) {
    if (target === "beijing") {
      state.targetLon = BEIJING.lon;
      state.targetLat = BEIJING.lat;
    } else if (target === "visitor") {
      state.targetLon = state.visitor.lon;
      state.targetLat = state.visitor.lat;
    } else {
      computeOptimalCenter();
    }
    ensureAnimating();
  }

  function replayArc() {
    computeOptimalCenter();
    state.arcStartTime = typeof performance !== "undefined" ? performance.now() : Date.now();
    state.arcProgress = 0;
    ensureAnimating();
  }

  if (canvas) {
    canvas.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;
      state.dragging = true;
      state.lastPointerX = event.clientX;
      state.lastPointerY = event.clientY;
      canvas.setPointerCapture?.(event.pointerId);
      ensureAnimating();
    });
    canvas.addEventListener("pointermove", event => {
      if (!state.dragging) return;
      const dx = event.clientX - state.lastPointerX;
      const dy = event.clientY - state.lastPointerY;
      state.lastPointerX = event.clientX;
      state.lastPointerY = event.clientY;
      state.centerLon = ((state.centerLon - dx * 0.48 + 540) % 360) - 180;
      state.centerLat = Math.max(-72, Math.min(72, state.centerLat + dy * 0.42));
      state.targetLon = state.centerLon;
      state.targetLat = state.centerLat;
      drawGlobeFrame(performance.now());
    });
    const endDrag = () => { state.dragging = false; };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("dblclick", () => replayArc());
  }

  weatherLauncherBtn?.addEventListener("click", event => {
    event.stopPropagation();
    toggleCollapsed();
  });
  hideBtn?.addEventListener("click", event => {
    event.stopPropagation();
    setCollapsed(true);
  });
  document.getElementById("wx-card-visitor")?.addEventListener("click", () => focusLocation("visitor"));
  document.getElementById("wx-card-beijing")?.addEventListener("click", () => focusLocation("beijing"));
  globeReplayBtn?.addEventListener("click", event => {
    event.stopPropagation();
    replayArc();
  });
  tempUnitBtn?.addEventListener("click", event => {
    event.stopPropagation();
    state.tempUnit = state.tempUnit === "C" ? "F" : "C";
    renderWeatherDom();
    drawGlobeFrame(performance.now());
  });

  window.addEventListener("tang:world-language-changed", () => {
    renderWeatherDom();
    drawGlobeFrame(performance.now());
  });
  window.addEventListener("tang:desktop-lock-changed", () => {
    if (document.documentElement.dataset.desktopLocked !== "true" && !state.collapsed) replayArc();
  });
  window.addEventListener("resize", () => {
    if (!state.collapsed) drawGlobeFrame(performance.now());
  });

  async function hydrateLiveGeoAndWeather() {
    const [geo, bjWx] = await Promise.all([
      resolveVisitorGeo(),
      resolveWeather(BEIJING.lat, BEIJING.lon, "tang-wx-beijing-v1")
    ]);
    state.visitor = geo;
    state.beijingWeather = bjWx;
    state.distanceKm = Math.round(haversineKm(geo.lon, geo.lat, BEIJING.lon, BEIJING.lat));
    computeOptimalCenter();
    state.centerLon = state.targetLon;
    state.centerLat = state.targetLat;

    const vWx = await resolveWeather(
      geo.lat,
      geo.lon,
      `tang-wx-visitor-${geo.lat.toFixed(1)}_${geo.lon.toFixed(1)}`
    );
    state.visitorWeather = vWx;
    renderWeatherDom();
    if (!state.collapsed) replayArc();
  }

  renderWeatherDom();
  if (!state.collapsed) {
    drawGlobeFrame(typeof performance !== "undefined" ? performance.now() : 0);
    ensureAnimating();
  }
  hydrateLiveGeoAndWeather();

  window.TangGlobeWeather = {
    BEIJING,
    haversineKm,
    slerpLonLat,
    projectSpherePoint,
    wmoWeatherInfo,
    getState: () => ({ ...state, visitor: { ...state.visitor } }),
    isCollapsed: () => Boolean(state.collapsed),
    setCollapsed,
    toggleCollapsed,
    toggleUnit,
    focusLocation,
    replayArc,
    redraw: () => drawGlobeFrame(typeof performance !== "undefined" ? performance.now() : 0)
  };
})();
