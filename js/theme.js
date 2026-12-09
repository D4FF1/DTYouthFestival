/* ================================================================
   DT YOUTH FESTIVAL 2027 — THEME TOGGLE CONTROLLER
   Handles: localStorage persistence, OS preference, FOUC sync,
            aria-pressed state, theme-color meta update.
   ================================================================ */
(function () {
  'use strict';

  var root   = document.documentElement;
  var KEY    = 'dtyf-theme';
  var toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  var switchTimer = null;

  function triggerSwitchTransition() {
    root.classList.add('theme-switching');
    clearTimeout(switchTimer);
    switchTimer = setTimeout(function () {
      root.classList.remove('theme-switching');
    }, 340);
  }

  function updateMetaColor(isDark) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#081B30' : '#001B36');
  }

  function updateButtonState(isDark) {
    toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    toggle.setAttribute('aria-label',
      isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
  }

  function applyTheme(isDark, persist) {
    triggerSwitchTransition();

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    updateButtonState(isDark);
    updateMetaColor(isDark);

    if (persist) {
      try { localStorage.setItem(KEY, isDark ? 'dark' : 'light'); } catch (e) {}
    }
  }

  /* ── Initial sync ─────────────────────────────────────────────── */
  var isDark = root.classList.contains('dark');
  updateButtonState(isDark);
  updateMetaColor(isDark);

  /* ── Click toggle ─────────────────────────────────────────────── */
  toggle.addEventListener('click', function () {
    var currentlyDark = root.classList.contains('dark');
    applyTheme(!currentlyDark, true);
  });

  /* ── Follow OS theme change if user hasn't chosen yet ────────── */
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function (e) {
      var stored = null;
      try { stored = localStorage.getItem(KEY); } catch (err) {}
      if (!stored) applyTheme(e.matches, false);
    };
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
    } else if (mq.addListener) {
      mq.addListener(onChange);
    }
  }

  /* ── Keyboard shortcut: Shift + D ────────────────────────────── */
  document.addEventListener('keydown', function (e) {
    if (e.shiftKey && (e.key === 'D' || e.key === 'd') &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      toggle.click();
    }
  });

})();