/* ================================================================
   DT YOUTH FESTIVAL 2027 — UNIFIED TICK ENGINE
   Satu setTimeout loop → render live clock + countdown bersamaan.
   Tidak ada drift antar dua timer. Broadcast 'dtyf:tick' untuk listener.
   ================================================================ */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  var liveEl  = $('liveClock');
  var noteEl  = $('countNote');
  var cdBox   = $('countdown');
  var cdDay   = $('cd-d');
  var cdHour  = $('cd-h');
  var cdMin   = $('cd-m');
  var cdSec   = $('cd-s');

  if (!liveEl && !cdBox) return;

  var WIB_OFFSET_MS = 7 * 3600 * 1000;

  /* ── Resolve target date ──────────────────────────────────────── */
  function resolveTarget() {
    var candidates = [
      cdBox && cdBox.getAttribute('data-target'),
      window.DTYF_EVENT_DATE,
      window.DTYF_DATA && window.DTYF_DATA.eventDate
    ];
    for (var i = 0; i < candidates.length; i++) {
      if (!candidates[i]) continue;
      var d = new Date(candidates[i]);
      if (!isNaN(d.getTime())) return d;
    }
    return new Date('2027-01-15T08:00:00+07:00');
  }

  var target  = resolveTarget();
  var timerId = null;
  var liveOn  = false;

  /* ── Helpers ─────────────────────────────────────────────────── */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function getWib(nowMs) {
    var t = new Date(nowMs + WIB_OFFSET_MS);
    return {
      h: t.getUTCHours(),
      m: t.getUTCMinutes(),
      s: t.getUTCSeconds(),
      ms: t.getUTCMilliseconds()
    };
  }

  /* ── Render: clock ───────────────────────────────────────────── */
  function renderClock(wib) {
    if (liveEl) {
      liveEl.textContent = pad(wib.h) + ':' + pad(wib.m) + ':' + pad(wib.s);
    }
  }

  /* ── Render: countdown ───────────────────────────────────────── */
  function renderCountdown(nowMs) {
    if (!cdBox || !cdDay) return;

    var diff = target.getTime() - nowMs;

    if (diff <= 0) {
      cdDay.textContent  = '00';
      cdHour.textContent = '00';
      cdMin.textContent  = '00';
      cdSec.textContent  = '00';

      if (!liveOn) {
        liveOn = true;
        cdBox.classList.add('is-live');
        if (noteEl) noteEl.textContent = 'Hari-H telah tiba! 🎉';
      }
      return;
    }

    var totalSec = Math.floor(diff / 1000);
    cdDay.textContent  = pad(Math.floor(totalSec / 86400));
    cdHour.textContent = pad(Math.floor((totalSec % 86400) / 3600));
    cdMin.textContent  = pad(Math.floor((totalSec % 3600) / 60));
    cdSec.textContent  = pad(totalSec % 60);
  }

  /* ── Single tick ─────────────────────────────────────────────── */
  function tick() {
    var nowMs = Date.now();
    var wib   = getWib(nowMs);

    renderClock(wib);
    renderCountdown(nowMs);

    document.dispatchEvent(new CustomEvent('dtyf:tick', {
      detail: { now: nowMs, target: target.getTime(), wib: wib }
    }));

    timerId = setTimeout(tick, 1000 - wib.ms);
  }

  /* ── Public API ──────────────────────────────────────────────── */
  window.dtyfClock = {
    get target() { return target; },
    get isLive() { return liveOn; },

    setTarget: function (date) {
      var d = date instanceof Date ? date : new Date(date);
      if (isNaN(d.getTime())) return;
      target = d;
      liveOn = false;
      if (cdBox) cdBox.classList.remove('is-live');
      var nowMs = Date.now();
      renderCountdown(nowMs);
    },

    refresh: function () {
      clearTimeout(timerId);
      tick();
    }
  };

  /* ── Start ───────────────────────────────────────────────────── */
  tick();

  /* Browser throttle timer di background tab — resync saat kembali */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      clearTimeout(timerId);
      tick();
    }
  });

})();