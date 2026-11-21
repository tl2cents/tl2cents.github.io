/* Desktop appearance, fixed dock navigation, portal chooser, live clock, and OS reduced-motion preferences. */
(() => {
  'use strict';
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (!document.getElementById('scene-dock')) return;
  const themeKey = 'tang-scene-theme';
  const darkQuery = matchMedia('(prefers-color-scheme: dark)');
  const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const read = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch (_) { /* Preferences are optional. */ } };
  let theme = ['light', 'dark', 'system'].includes(read(themeKey)) ? read(themeKey) : 'system';
  let language = window.TangDesktop?.getLanguage() || 'en';
  const local = (en, zh) => language === 'zh' ? zh : en;

  const clockEl = document.getElementById('menubar-clock');
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const locale = language === 'zh' ? 'zh-CN' : 'en-US';
    try {
      const datePart = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' }).format(now);
      const timePart = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hour12: language !== 'zh' }).format(now);
      clockEl.textContent = `${datePart}  ${timePart}`;
    } catch (_) {
      clockEl.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    }
  }

  function applyTheme() {
    root.dataset.theme = theme === 'system' ? (darkQuery.matches ? 'dark' : 'light') : theme;
    root.dataset.themePreference = theme;
    document.querySelectorAll('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', root.dataset.theme === 'dark' ? '#1e1e22' : '#f5f5f7');
    dispatchEvent(new CustomEvent('tang:theme-changed', { detail: { theme: root.dataset.theme, preference: theme } }));
  }
  function applyMotion() {
    root.dataset.motion = reduceQuery.matches ? 'reduced' : 'full';
    dispatchEvent(new CustomEvent('tang:motion-changed', { detail: { motion: root.dataset.motion, systemReduced: reduceQuery.matches } }));
  }
  document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => {
    theme = button.dataset.themeChoice;
    save(themeKey, theme);
    applyTheme();
  }));
  darkQuery.addEventListener('change', applyTheme);
  reduceQuery.addEventListener('change', applyMotion);
  addEventListener('tang:world-language-changed', event => {
    if (!['en', 'zh'].includes(event.detail?.language)) return;
    language = event.detail.language;
    document.getElementById('start-button').setAttribute('aria-label', local('Desktop settings', '桌面设置'));
    document.getElementById('scene-dock').setAttribute('aria-label', local('Desktop apps. Swipe or use arrow keys for more apps.', '桌面应用。滑动或使用方向键查看更多。'));
    document.getElementById('dock-portal-menu')?.setAttribute('aria-label', local('Site navigation', '站点导航'));
    updateClock();
    applyMotion();
  });

  // Replace window chrome glyphs with crisp micro-glyphs.
  document.querySelectorAll('[data-close], [data-minimize], [data-maximize]').forEach(button => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', '0 0 24 24');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', button.hasAttribute('data-close') ? '#icon-close' : button.hasAttribute('data-minimize') ? '#icon-minimize' : '#icon-window-zoom');
    svg.append(use);
    button.replaceChildren(svg);
  });

  // Dock Portal Chooser (Academic Homepage / Personal Blog).
  const portalButton = document.getElementById('dock-portal-button');
  const portalMenu = document.getElementById('dock-portal-menu');
  function setPortalOpen(open) {
    if (!portalButton || !portalMenu) return;
    if (open && root.dataset.desktopLocked === 'true') return;
    portalMenu.hidden = !open;
    portalButton.setAttribute('aria-expanded', String(open));
    portalButton.classList.toggle('is-open', open);
    if (open) {
      const startMenu = document.getElementById('start-menu');
      if (startMenu) startMenu.hidden = true;
      document.getElementById('start-button')?.setAttribute('aria-expanded', 'false');
      portalMenu.querySelector('[role="menuitem"]')?.focus?.({ preventScroll: true });
    }
  }
  if (portalButton && portalMenu) {
    portalButton.addEventListener('click', () => setPortalOpen(portalMenu.hidden));
    document.addEventListener?.('pointerdown', event => {
      if (portalMenu.hidden || portalButton.contains(event.target) || portalMenu.contains(event.target)) return;
      setPortalOpen(false);
    });
    portalMenu.addEventListener('keydown', event => {
      const items = [...portalMenu.querySelectorAll('[role="menuitem"]')];
      const idx = items.indexOf(document.activeElement);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const next = idx < 0 ? 0 : (idx + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items[next]?.focus?.({ preventScroll: true });
      } else if (event.key === 'Tab') {
        setPortalOpen(false);
      }
    });
    addEventListener('tang:desktop-lock-changed', () => setPortalOpen(false));
  }

  // Controls meaningful only inside the same-origin 3D studio presentation.
  const overview = document.getElementById('computer-overview');
  const menubarReturn = document.getElementById('menubar-computer-return');
  if (overview || menubarReturn) {
    const compact = matchMedia('(max-width: 760px)');
    const requestOverview = () => {
      if (window.parent === window) return;
      const menu = document.getElementById('start-menu');
      if (menu) menu.hidden = true;
      document.getElementById('start-button')?.setAttribute('aria-expanded', 'false');
      setPortalOpen(false);
      window.parent.postMessage({ type: 'tang:computer-overview' }, window.location.origin);
    };
    const updateEmbeddedControls = () => {
      // Wide screens embed the desktop in the 3D studio laptop; phones embed it in the desk-phone scene
      const embedded = window.parent !== window;
      root.dataset.embeddedPhone = embedded && compact.matches ? 'true' : 'false';
      root.dataset.embeddedStudio = embedded ? 'true' : 'false';
      if (overview) overview.hidden = !embedded;
      if (menubarReturn) menubarReturn.hidden = !embedded;
    };
    overview?.addEventListener('click', requestOverview);
    menubarReturn?.addEventListener('click', requestOverview);
    compact.addEventListener('change', updateEmbeddedControls);
    addEventListener('message', event => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data?.type === 'tang:host-view') {
        root.dataset.hostView = String(event.data.view || '');
      }
    });
    updateEmbeddedControls();
  }

  // Dock arrow navigation keeps every app accessible on narrow screens.
  const dock = document.getElementById('scene-dock');
  const orderedApps = () => [...dock.querySelectorAll('.scene-app')];
  orderedApps().forEach(button => button.setAttribute('aria-expanded', 'false'));
  dock.scrollLeft = 0;
  // Smooth Gaussian pointer-proximity magnification for desktop Dock icons.
  const resetDockMagnification = () => {
    delete dock.dataset.dockPointer;
    orderedApps().forEach(app => {
      app.style?.setProperty?.('--dock-scale', '1');
      app.style?.setProperty?.('--dock-lift', '0px');
    });
  };
  dock.addEventListener('pointermove', event => {
    if (reduceQuery.matches || root.dataset.motion === 'reduced') return;
    if (typeof matchMedia === 'function' && matchMedia('(max-width: 760px)').matches) return;
    const apps = orderedApps();
    if (!apps.length || typeof apps[0].getBoundingClientRect !== 'function') return;
    dock.dataset.dockPointer = 'active';
    const px = event.clientX;
    apps.forEach(app => {
      const rect = app.getBoundingClientRect();
      if (!rect || !rect.width) return;
      const cx = rect.left + rect.width / 2;
      const dist = Math.abs(px - cx);
      const influence = Math.exp(-(dist * dist) / (2 * 56 * 56));
      const scale = 1 + 0.24 * influence;
      const lift = -11 * influence;
      app.style?.setProperty?.('--dock-scale', scale.toFixed(3));
      app.style?.setProperty?.('--dock-lift', `${lift.toFixed(2)}px`);
    });
  });
  dock.addEventListener('pointerleave', resetDockMagnification);

  dock.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const apps = orderedApps();
    const index = apps.indexOf(document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? apps.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + apps.length) % apps.length;
    apps[next].focus({ preventScroll: true });
    apps[next].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'auto' });
  });
  const settings = document.getElementById('start-menu');
  settings.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...settings.querySelectorAll('button:not(:disabled), a[href]')].filter(el => el.getClientRects().length);
    if (!controls.length) return;
    const edge = event.shiftKey ? controls[0] : controls.at(-1);
    if (document.activeElement === edge) {
      event.preventDefault();
      (event.shiftKey ? controls.at(-1) : controls[0]).focus();
    }
  });
  if (clockEl && typeof setInterval === 'function') {
    updateClock();
    const timer = setInterval(updateClock, 15000);
    timer?.unref?.();
  }
  const workbenchPanel = document.getElementById('window-workbench');
  if (workbenchPanel) {
    const cliThemeKey = 'tang-cli-theme-v1';
    const validCliThemes = ['aura', 'robbyrussell', 'agnoster', 'ys', 'pure', 'cloud'];
    const rawSavedCliTheme = read(cliThemeKey);
    const migratedCliTheme = rawSavedCliTheme === 'ios' ? 'aura' : rawSavedCliTheme;
    const initialCliTheme = validCliThemes.includes(migratedCliTheme) ? migratedCliTheme : 'aura';
    workbenchPanel.dataset.cliTheme = initialCliTheme;
    const cliHost = document.getElementById('cli-terminal');
    if (cliHost?.dataset) cliHost.dataset.cliTheme = initialCliTheme;
    const cliLabel = document.getElementById('cli-theme-active-label');
    if (cliLabel) cliLabel.textContent = initialCliTheme;
    workbenchPanel.querySelectorAll?.('[data-cli-theme-choice]').forEach(btn => {
      btn.setAttribute('aria-checked', String(btn.dataset.cliThemeChoice === initialCliTheme));
    });
    dispatchEvent(new CustomEvent('tang:cli-theme-restore', { detail: { theme: initialCliTheme } }));
    addEventListener('tang:cli-theme-changed', event => {
      const next = event.detail?.theme;
      if (validCliThemes.includes(next)) save(cliThemeKey, next);
    });
  }
  applyTheme();
  applyMotion();
})();
