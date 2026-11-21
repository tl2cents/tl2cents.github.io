(function () {
  var academicRoot = document.querySelector('[data-academic-theme]');
  if (academicRoot && window.URLSearchParams) {
    var requestedTheme = (new URLSearchParams(window.location.search).get('theme') || '').toLowerCase();
    if (requestedTheme === 'blue' || requestedTheme === 'red' || requestedTheme === 'green') {
      academicRoot.setAttribute('data-academic-theme', requestedTheme);
    }
  }

  var navigator = document.querySelector('[data-academic-navigator]');
  if (!navigator) { return; }

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var sectionTrack = navigator.querySelector('[data-academic-section-markers]');
  var pairs = [];
  Array.prototype.slice.call(navigator.querySelectorAll('[data-academic-section-link]')).forEach(function (link) {
    var href = link.getAttribute('href') || '';
    if (href.charAt(0) !== '#') { return; }
    var target = document.getElementById(href.slice(1));
    if (target) {
      pairs.push({ link: link, section: target });
    }
  });
  var activeIndex = -1;
  var ticking = false;

  function revealActiveLink(link) {
    if (!sectionTrack || sectionTrack.scrollWidth <= sectionTrack.clientWidth) { return; }

    var trackRect = sectionTrack.getBoundingClientRect();
    var linkRect = link.getBoundingClientRect();
    var linkLeft = sectionTrack.scrollLeft + linkRect.left - trackRect.left;
    var targetLeft = linkLeft - (sectionTrack.clientWidth - link.offsetWidth) / 2;
    sectionTrack.scrollTo({
      left: Math.max(targetLeft, 0),
      behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
  }

  function setActiveSection(index) {
    if (index === activeIndex) { return; }
    activeIndex = index;

    pairs.forEach(function (pair, pairIndex) {
      pair.link.classList.toggle('is-past', index >= 0 && pairIndex < index);
      pair.link.classList.toggle('is-active', pairIndex === index);
      if (pairIndex === index) {
        pair.link.setAttribute('aria-current', 'location');
      } else {
        pair.link.removeAttribute('aria-current');
      }
    });

    if (index >= 0 && pairs[index]) {
      revealActiveLink(pairs[index].link);
    }
  }

  function updateActiveSection() {
    if (pairs.length === 0) { return; }

    var focusLine = Math.min(window.innerHeight * 0.34, 300);
    var latestTop = -Infinity;
    var nextIndex = -1;

    pairs.forEach(function (pair, index) {
      var top = pair.section.getBoundingClientRect().top;
      if (top <= focusLine && top > latestTop + 1) {
        latestTop = top;
        nextIndex = index;
      }
    });

    if (window.scrollY > 40 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      nextIndex = pairs.length - 1;
    }

    setActiveSection(nextIndex);
  }

  function prepareNavigator() {
    pairs.forEach(function (pair) {
      pair.link.addEventListener('click', function (event) {
        event.preventDefault();
        pair.section.scrollIntoView({
          behavior: reducedMotion.matches ? 'auto' : 'smooth',
          block: 'start'
        });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', pair.link.getAttribute('href'));
        }
      });
    });

    updateActiveSection();
  }

  function updatePage() {
    updateActiveSection();
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updatePage);
      ticking = true;
    }
  }

  prepareNavigator();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
}());
