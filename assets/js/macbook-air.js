/* Coordinates the 3D Studio Laptop camera views and the live Tang OS iframe. */
(() => {
  'use strict';
  const root = document.documentElement;
  const frame = document.getElementById('desktop-frame');
  const enter = document.getElementById('air-enter');
  const error = document.getElementById('air-load-error');
  if (!frame || !enter) return;

  const webglHost = document.getElementById('webgl-layer');
  const cssCameraEl = document.getElementById('css3d-camera');
  const cssScreenEl = document.getElementById('air-screen');
  const enterLabel = document.getElementById('air-enter-label');
  const floatingReturn = document.getElementById('studio-floating-return');
  const lidToggle = document.getElementById('studio-lid-toggle');
  const lidLabel = document.getElementById('studio-lid-label');
  const resetViewToggle = document.getElementById('studio-view-reset');
  const themeToggle = document.getElementById('studio-theme-toggle');
  const themeLabel = document.getElementById('studio-theme-label');
  const langToggle = document.getElementById('studio-lang-toggle');
  const rubiksBar = document.getElementById('studio-rubiks-bar');
  const rubiksStatus = document.getElementById('studio-rubiks-status');
  const rubiksStatusText = document.getElementById('studio-rubiks-status-text');
  const rubiksProgressFill = document.getElementById('studio-rubiks-progress-fill');
  let rubiksCelebrateTimer = 0;
  const rubiksExit = document.getElementById('studio-rubiks-exit');
  let rubiksState = { moves: 0, solved: true, twisting: false };

  const bookCard = document.getElementById('studio-book-card');
  const bookDismiss = document.getElementById('studio-book-dismiss');
  const bookPutback = document.getElementById('studio-book-putback');
  const bookPrev = document.getElementById('studio-book-prev');
  const bookNext = document.getElementById('studio-book-next');
  const bookCoverWrap = document.getElementById('studio-book-cover-wrap');
  const bookCover = document.getElementById('studio-book-cover');
  const bookBadge = document.getElementById('studio-book-badge');
  const bookCounter = document.getElementById('studio-book-counter');
  const bookTitle = document.getElementById('studio-book-title');
  const bookSubtitle = document.getElementById('studio-book-subtitle');
  const bookMeta = document.getElementById('studio-book-meta');
  const bookLink = document.getElementById('studio-book-link');

  let activeBook = null;
  const phonePickup = document.getElementById('phone-pickup');
  const deskCube = document.getElementById('desk-cube');
  let pendingRenderer = null;
  let bookConfig = null;
  try {
    const cfgNode = document.getElementById('studio-config-data');
    if (cfgNode?.textContent?.trim()) bookConfig = JSON.parse(cfgNode.textContent);
  } catch (_) {}
  const configuredBooksById = new Map(
    Array.isArray(bookConfig?.books)
      ? bookConfig.books.filter(b => b && typeof b.id === 'string').map(b => [b.id, b])
      : []
  );

  function renderBookCard(book) {
    activeBook = book || null;
    if (!bookCard) return;
    if (!activeBook) {
      bookCard.hidden = true;
      return;
    }
    const ov = configuredBooksById.get(activeBook.id);
    const resolved = ov
      ? {
          ...activeBook,
          title: ov.title ?? activeBook.title,
          subtitle: ov.subtitle ?? activeBook.subtitle,
          author: ov.author ?? activeBook.author,
          publisher: ov.publisher ?? activeBook.publisher,
          year: ov.year ?? activeBook.year,
          url: ov.url ?? activeBook.url,
        }
      : activeBook;
    const language = currentLanguage();
    const isLit = resolved.column === 'literature';
    if (bookBadge) {
      bookBadge.textContent = language === 'zh'
        ? (isLit ? (bookConfig?.left_badge_zh || 'Literature') : (bookConfig?.right_badge_zh || 'Research'))
        : (isLit ? (bookConfig?.left_badge_en || 'Literature') : (bookConfig?.right_badge_en || 'Research'));
    }
    if (bookCounter) {
      const idx = typeof resolved.index === 'number' ? resolved.index + 1 : 1;
      bookCounter.textContent = resolved.total > 0 ? `${idx} / ${resolved.total}` : '';
    }
    if (bookTitle) {
      const hasCjk = /[\u4e00-\u9fff]/.test(resolved.title || '');
      bookTitle.textContent = hasCjk && language === 'zh'
        ? `《${resolved.title}》`
        : resolved.title || '';
    }
    if (bookSubtitle) {
      bookSubtitle.textContent = resolved.subtitle || '';
      bookSubtitle.hidden = !resolved.subtitle;
    }
    if (bookMeta) {
      const parts = [resolved.author, resolved.publisher, resolved.year].filter(Boolean);
      bookMeta.textContent = parts.join(' · ');
    }
    if (bookLink) {
      bookLink.href = resolved.url || '#';
    }
    if (bookCover && bookCoverWrap) {
      if (resolved.coverDataUrl) {
        bookCover.src = resolved.coverDataUrl;
        bookCover.alt = `${resolved.title} cover`;
        bookCoverWrap.hidden = false;
      } else {
        bookCoverWrap.hidden = true;
      }
    }
    bookCard.hidden = false;
  }

  function dismissBookCard() {
    renderBookCard(null);
    studio3D?.clearSelectedBook?.();
  }

  const mobile = matchMedia('(max-width: 760px)');
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const studioLoader = document.getElementById('studio-loader');
  const studioLoaderBar = document.getElementById('studio-loader-bar');
  let loaderDismissed = false;
  let sceneReady = Boolean(mobile.matches);
  let loaderSoftTimer = 0;
  const loaderHardTimer = studioLoader ? setTimeout(dismissStudioLoader, 18000) : 0;

  function setLoaderProgress(pct) {
    if (studioLoaderBar?.style?.setProperty) {
      studioLoaderBar.style.setProperty('--loader-progress', String(pct));
    }
  }

  function dismissStudioLoader() {
    if (loaderDismissed) return;
    loaderDismissed = true;
    if (loaderSoftTimer) clearTimeout(loaderSoftTimer);
    if (loaderHardTimer) clearTimeout(loaderHardTimer);
    setLoaderProgress(1);
    root.dataset.studioLoading = 'false';
    if (studioLoader) setTimeout(() => { studioLoader.hidden = true; }, reducedMotion.matches ? 20 : 220);
  }

  function checkStudioReady() {
    if (loaderDismissed) return;
    if (loaded && sceneReady) {
      dismissStudioLoader();
      return;
    }
    if (sceneReady) {
      setLoaderProgress(0.76);
      if (studioLoader && !loaderSoftTimer) {
        loaderSoftTimer = setTimeout(dismissStudioLoader, 12000);
      }
    } else if (loaded) {
      setLoaderProgress(0.62);
    }
  }

  setLoaderProgress(0.22);
  const read = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch (_) {} };

  let requestedMode = 'overview'; // 'overview' | 'screen' | 'orbit' | 'desktop'
  let loaded = false;
  let studio3D = null;
  let osLocked = true;

  function currentLanguage() {
    return read('tang-os-world-language') === 'zh' ? 'zh' : 'en';
  }

  function syncLidLabels() {
    const language = currentLanguage();
    const isOpen = studio3D ? Boolean(studio3D.isLidOpen?.()) : true;
    root.dataset.lidOpen = String(isOpen);
    if (enterLabel?.dataset) {
      enterLabel.dataset.computerEn = isOpen ? 'Click desktop screen to enter' : 'Click laptop to open';
      enterLabel.dataset.computerZh = isOpen ? '点击屏幕直接进入桌面' : '点击电脑掀盖开启';
      enterLabel.textContent = language === 'zh' ? enterLabel.dataset.computerZh : enterLabel.dataset.computerEn;
    }
    if (lidLabel?.dataset) {
      lidLabel.dataset.computerEn = isOpen ? 'Close Lid' : 'Open Lid';
      lidLabel.dataset.computerZh = isOpen ? '合上电脑' : '掀开电脑';
      lidLabel.textContent = language === 'zh' ? lidLabel.dataset.computerZh : lidLabel.dataset.computerEn;
    }
  }

  function renderRubiksStatus() {
    if (!rubiksStatus) return;
    const zh = currentLanguage() === 'zh';
    const {
      moves = 0, solved = false, solving = false, solveDone = 0, solveTotal = 0, celebrating = false,
    } = rubiksState || {};
    const label = rubiksStatusText || rubiksStatus;
    let phase = solving ? 'solving' : (celebrating || rubiksStatus.dataset.phase === 'celebrate' ? 'celebrate' : 'idle');
    if (phase === 'celebrate' && !solved) phase = 'idle';
    rubiksStatus.dataset.phase = phase;
    rubiksStatus.dataset.solved = String(Boolean(solved && (moves > 0 || phase === 'celebrate')));
    if (rubiksBar) rubiksBar.dataset.phase = phase;
    const pct = solveTotal > 0 ? Math.round((solveDone / solveTotal) * 100) : (phase === 'celebrate' ? 100 : 0);
    if (rubiksProgressFill?.style) rubiksProgressFill.style.width = `${pct}%`;
    if (phase === 'solving') {
      label.textContent = zh ? `复原中 ${solveDone} / ${solveTotal}` : `Solving ${solveDone} / ${solveTotal}`;
    } else if (phase === 'celebrate') {
      label.textContent = zh ? '复原完成 ✓' : 'Solved ✓';
    } else if (solved && moves > 0) {
      label.textContent = zh ? `已复原 ✓ · ${moves} 步` : `Solved ✓ · ${moves} moves`;
    } else if (solved) {
      label.textContent = zh ? '已复原' : 'Solved';
    } else {
      label.textContent = zh ? `${moves} 步` : `${moves} ${moves === 1 ? 'move' : 'moves'}`;
    }
    document.querySelectorAll('[data-rubiks-action], [data-rubiks-twist]').forEach(button => {
      if (button?.dataset) button.disabled = phase === 'solving';
    });
  }

  function syncRubiksBar(view = root.dataset.computerView) {
    if (rubiksBar) rubiksBar.hidden = view !== 'rubiks';
    renderRubiksStatus();
  }

  function updatePreferences() {
    const language = currentLanguage();
    root.lang = language;
    syncLidLabels();
    renderRubiksStatus();
    document.querySelectorAll('[data-computer-en]').forEach(element => {
      if (!element.dataset?.computerEn) return;
      element.textContent = element.dataset[language === 'zh' ? 'computerZh' : 'computerEn'];
    });
    if (langToggle) {
      langToggle.textContent = language === 'zh' ? 'EN' : '中文';
      langToggle.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换为中文');
    }
    frame.title = language === 'zh' ? 'Tang OS 桌面' : 'Tang OS desktop';

    const preference = read('tang-scene-theme') || 'system';
    const isDark = preference === 'dark' || (preference !== 'light' && dark.matches);
    root.dataset.theme = isDark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#161920' : '#efe9de');
    if (themeLabel) {
      themeLabel.dataset.computerEn = isDark ? 'Dark Background' : 'Light Background';
      themeLabel.dataset.computerZh = isDark ? '深色背景' : '浅色背景';
      themeLabel.textContent = language === 'zh' ? themeLabel.dataset.computerZh : themeLabel.dataset.computerEn;
    }
    studio3D?.setLanguage?.(language);
    studio3D?.setEvening(isDark);
    if (activeBook) renderBookCard(activeBook);
  }

  function notifyChildView(effectiveView) {
    if (!loaded || !frame.contentWindow) return;
    try {
      frame.contentWindow.postMessage({ type: 'tang:host-view', view: effectiveView }, location.origin);
    } catch (_) {}
  }

  function syncLockStateFromChild() {
    try {
      const childRoot = frame.contentDocument?.documentElement;
      if (childRoot?.dataset) {
        osLocked = childRoot.dataset.desktopLocked !== 'false';
      }
    } catch (_) {}
  }

  function updateFloatingReturn(effectiveView) {
    if (!floatingReturn) return;
    syncLockStateFromChild();
    // Shown while the desktop is locked (its own menubar return control is unavailable) — on phones too
    floatingReturn.hidden = effectiveView !== 'desktop' || !osLocked;
  }

  function updateView(moveFocus = false) {
    root.dataset.phoneDesk = String(mobile.matches);
    const effective = mobile.matches
      ? (requestedMode === 'desktop' || requestedMode === 'screen' ? 'desktop' : 'overview')
      : (!studio3D && (requestedMode === 'screen' || requestedMode === 'bookshelf' || requestedMode === 'orbit' || requestedMode === 'rubiks'))
        ? 'desktop'
        : requestedMode;

    const interactive = effective === 'screen' || effective === 'desktop';
    root.dataset.computerView = effective;
    frame.inert = !interactive;
    frame.tabIndex = interactive ? 0 : -1;
    enter.setAttribute('aria-expanded', String(interactive));

    document.querySelectorAll('[data-studio-view]').forEach(button => {
      if (!button.dataset?.studioView) return;
      button.setAttribute('aria-pressed', String(button.dataset.studioView === effective));
    });

    // Phones never render the WebGL studio: park it in the idle full-screen mode
    studio3D?.setMode(mobile.matches ? 'desktop' : effective);
    syncRubiksBar(effective);
    if (effective !== 'overview' && effective !== 'bookshelf' && effective !== 'orbit') {
      if (activeBook) renderBookCard(null);
    } else if (effective === 'overview' && activeBook) {
      renderBookCard(null);
    }
    syncLidLabels();
    notifyChildView(effective);
    updateFloatingReturn(effective);

    if (moveFocus) {
      if (interactive && loaded) frame.focus({ preventScroll: true });
      else if (effective === 'overview') enter.focus({ preventScroll: true });
    }
  }

  function setMode(nextMode, moveFocus = false) {
    requestedMode = nextMode;
    updateView(moveFocus);
  }

  function openInteractiveScreen() {
    if (mobile.matches) {
      // "Pick up" the phone from the desk: a tiny haptic tap, then it straightens & zooms full-screen
      try { navigator.vibrate?.(12); } catch (_) {}
      setMode('desktop', true);
      return;
    }
    studio3D?.setLidOpen?.(true);
    setMode(studio3D ? 'screen' : 'desktop', true);
  }

  function showComputer() {
    requestedMode = 'overview';
    updatePreferences();
    updateView(true);
  }

  enter.addEventListener('click', openInteractiveScreen);
  phonePickup?.addEventListener('click', openInteractiveScreen);

  // Playful mini Rubik's cube on the phone desk: tap to spin & reshuffle its stickers
  const MINI_COLORS = ['#f2f0e8', '#ecc014', '#bc2020', '#e46012', '#14803a', '#164fad'];
  function shuffleMiniCube(seed = Date.now()) {
    if (!deskCube?.querySelectorAll) return;
    let k = seed % 2147483647;
    const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647;
    deskCube.querySelectorAll('.mini-face').forEach(face => {
      if (!face.children?.length) {
        for (let i = 0; i < 9; i += 1) face.appendChild(document.createElement('i'));
      }
      [...face.children].forEach(sticker => {
        sticker.style.background = MINI_COLORS[Math.floor(rnd() * MINI_COLORS.length)];
      });
    });
  }
  shuffleMiniCube(20251116);
  deskCube?.addEventListener('click', event => {
    event?.stopPropagation?.();
    deskCube.classList?.remove('is-twisting');
    void deskCube.offsetWidth;
    deskCube.classList?.add('is-twisting');
    try { navigator.vibrate?.(8); } catch (_) {}
    setTimeout(() => shuffleMiniCube(), 260);
  });
  deskCube?.addEventListener('animationend', () => deskCube.classList?.remove('is-twisting'));

  // Allow clicking directly on the desktop screen to enter in static 2D fallback mode too.
  cssScreenEl?.addEventListener('click', () => {
    if (root.dataset.computerView === 'overview') {
      openInteractiveScreen();
    }
  });

  document.querySelectorAll('[data-studio-view]').forEach(button => {
    if (!button.dataset?.studioView) return;
    button.addEventListener('click', () => setMode(button.dataset.studioView, true));
  });

  floatingReturn?.addEventListener('click', showComputer);

  resetViewToggle?.addEventListener('click', () => {
    studio3D?.resetView?.();
  });

  bookPrev?.addEventListener('click', () => {
    studio3D?.stepSelectedBook?.(-1);
  });

  bookNext?.addEventListener('click', () => {
    studio3D?.stepSelectedBook?.(1);
  });

  bookDismiss?.addEventListener('click', dismissBookCard);
  bookPutback?.addEventListener('click', dismissBookCard);

  document.querySelectorAll('[data-rubiks-action]').forEach(button => {
    button.addEventListener('click', () => studio3D?.rubiksAction?.(button.dataset.rubiksAction));
  });
  document.querySelectorAll('[data-rubiks-twist]').forEach(button => {
    button.addEventListener('click', event => {
      studio3D?.rubiksAction?.('twist', button.dataset.rubiksTwist, Boolean(event?.shiftKey));
    });
  });
  rubiksExit?.addEventListener('click', () => {
    if (!studio3D?.exitRubiks?.()) setMode('overview', false);
  });

  window.addEventListener('keydown', event => {
    if (event?.key === 'Escape' && activeBook) {
      dismissBookCard();
      return;
    }
    // The renderer owns all keys (U/D/L/R/F/B, Shift, Esc, Backspace) inside the hands-on Rubik's mode
    if (root.dataset.computerView === 'rubiks') return;
    if (!studio3D || event?.metaKey || event?.ctrlKey || event?.altKey) return;
    const view = root.dataset.computerView;
    if (view === 'screen' || view === 'desktop') return;
    const tag = event?.target?.tagName || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event?.target?.isContentEditable) return;

    if (event?.key === '1') {
      setMode('overview', false);
    } else if (event?.key === '2') {
      openInteractiveScreen();
    } else if (event?.key === '3') {
      setMode('bookshelf', false);
      studio3D.focusBookcase?.();
    } else if (event?.key === '4') {
      setMode('orbit', false);
    } else if (event?.key === 'r' || event?.key === 'R') {
      studio3D.resetView?.();
    }
  });

  lidToggle?.addEventListener('click', () => {
    if (!studio3D) return;
    const nextOpen = !studio3D.isLidOpen?.();
    if (!nextOpen && requestedMode === 'screen') {
      requestedMode = 'overview';
      studio3D.setLidOpen(false);
      updateView(true);
    } else {
      studio3D.setLidOpen(nextOpen);
      syncLidLabels();
    }
  });

  themeToggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('tang-scene-theme', next);
    updatePreferences();
    try {
      const btn = frame.contentDocument?.querySelector(`[data-theme-choice="${next}"]`);
      if (btn) btn.click();
    } catch (_) {}
  });

  langToggle?.addEventListener('click', () => {
    const next = currentLanguage() === 'zh' ? 'en' : 'zh';
    save('tang-os-world-language', next);
    save('tang-os-poem-language', next);
    updatePreferences();
    try {
      frame.contentWindow?.TangDesktopWorld?.setLanguage?.(next);
    } catch (_) {}
  });

  mobile.addEventListener('change', () => {
    if (!mobile.matches && pendingRenderer && !studio3D) {
      const create = pendingRenderer;
      pendingRenderer = null;
      window.TangMacbookStudioController?.mount3D(create);
    }
    updateView();
  });
  dark.addEventListener('change', updatePreferences);

  window.addEventListener('storage', event => {
    if (!event.key || ['tang-scene-theme', 'tang-os-world-language'].includes(event.key)) updatePreferences();
  });

  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    if (event.data?.type === 'tang:computer-overview') showComputer();
    if (event.data?.type === 'tang:desktop-ready') checkDesktopDocument();
    if (event.data?.type === 'tang:toggle-desktop-fullscreen' && studio3D && !mobile.matches) {
      const view = root.dataset.computerView;
      if (view === 'screen' || view === 'desktop') setMode(view === 'screen' ? 'desktop' : 'screen', true);
    }
  });

  const loadDeadline = setTimeout(() => { if (!loaded && error) error.hidden = false; }, 15000);

  function observeChildState() {
    try {
      const childWin = frame.contentWindow;
      if (!childWin) return;
      childWin.addEventListener('tang:desktop-lock-changed', event => {
        osLocked = Boolean(event.detail?.locked);
        updateFloatingReturn(root.dataset.computerView);
      });
      childWin.addEventListener('tang:theme-changed', () => updatePreferences());
      childWin.addEventListener('tang:world-language-changed', () => updatePreferences());
    } catch (_) {}
  }

  let readyDesktopDocument = null;
  function checkDesktopDocument() {
    let childDocument;
    try {
      childDocument = frame.contentDocument;
      if (!childDocument?.getElementById('desktop')) return;
      if (childDocument.documentElement?.dataset?.desktopReady !== 'true' && childDocument.readyState !== 'complete') return;
    } catch (_) { return; }
    if (childDocument === readyDesktopDocument) return;
    readyDesktopDocument = childDocument;
    loaded = true;
    clearTimeout(loadDeadline);
    if (error) error.hidden = true;
    observeChildState();
    updatePreferences();
    updateView();
    checkStudioReady();
  }

  frame.addEventListener('load', checkDesktopDocument);
  frame.addEventListener('error', () => {
    if (error) error.hidden = false;
    dismissStudioLoader();
  });

  checkDesktopDocument();

  if (typeof window === 'object') {
    window.TangMacbookStudioController = {
      mount3D(createRenderer) {
        if (!webglHost || !cssCameraEl || !cssScreenEl || studio3D) return;
        if (mobile.matches) {
          pendingRenderer = createRenderer;
          sceneReady = true;
          checkStudioReady();
          return;
        }
        try {
          studio3D = createRenderer({
            webglHost,
            cssCameraEl,
            cssScreenEl,
            initialMode: mobile.matches ? 'desktop' : requestedMode,
            initialEvening: root.dataset.theme === 'dark',
            initialLanguage: currentLanguage(),
            initialLidOpen: true,
            bookConfig,
            onFirstFrame: () => {
              setLoaderProgress(0.48);
            },
            onSceneReady: () => {
              sceneReady = true;
              checkStudioReady();
            },
            onSelectScreen: () => openInteractiveScreen(),
            onHoverItem: () => {},
            onSelectBook: book => renderBookCard(book),
            onModeSync: syncedMode => {
              if (mobile.matches || requestedMode === syncedMode) return;
              requestedMode = syncedMode;
              root.dataset.computerView = syncedMode;
              const hudMode = syncedMode === 'bookshelf' ? 'orbit' : syncedMode;
              document.querySelectorAll('[data-studio-view]').forEach(button => {
                if (!button.dataset?.studioView) return;
                button.setAttribute('aria-pressed', String(button.dataset.studioView === hudMode));
              });
              notifyChildView(syncedMode);
              updateFloatingReturn(syncedMode);
              syncRubiksBar(syncedMode);
            },
            onRubiksChange: state => {
              const wasSolving = Boolean(rubiksState?.solving);
              rubiksState = { ...rubiksState, ...state };
              if (wasSolving && !state.solving && rubiksStatus?.dataset) {
                // Hold the "solved" celebration state briefly after the playback finishes
                rubiksStatus.dataset.phase = 'celebrate';
                clearTimeout(rubiksCelebrateTimer);
                rubiksCelebrateTimer = setTimeout(() => {
                  if (rubiksStatus?.dataset) rubiksStatus.dataset.phase = 'idle';
                  renderRubiksStatus();
                }, 2400);
              }
              renderRubiksStatus();
            },
            onStateChange: () => syncLidLabels(),
          });
          root.dataset.studioReady = 'true';
          if (!studio3D?.hasAsyncSceneReady) {
            sceneReady = true;
          }
          updatePreferences();
          updateView();
          checkStudioReady();
        } catch (_) {
          // Graceful fallback: static 2D display + fullscreen desktop mode remain operational.
          root.dataset.studioReady = 'false';
          sceneReady = true;
          checkStudioReady();
        }
      },
      notify3DFailed() {
        sceneReady = true;
        checkStudioReady();
      },
      setMode: mode => setMode(mode, false),
      getMode: () => root.dataset.computerView,
    };
  }

  updatePreferences();
  updateView();
})();
