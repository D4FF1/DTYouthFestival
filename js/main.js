
/* ============================================================
   DT YOUTH FESTIVAL 2027 — main.js
   Competition UI + Accessible Modal + Full Site Interaction
   ============================================================ */

(function () {
  "use strict";

  var D = window.DTYF || {};

  var $ = function (s, r) {
    return (r || document).querySelector(s);
  };

  var $$ = function (s, r) {
    return Array.prototype.slice.call(
      (r || document).querySelectorAll(s)
    );
  };

  var esc = function (t) {
    var d = document.createElement("div");
    d.textContent = t == null ? "" : String(t);
    return d.innerHTML;
  };

  var escAttr = function (t) {
    return esc(t)
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  /* ── Toast ─────────────────────────────────────────────── */

  var toastEl = $("#toast");
  var toastTimer;

  function toast(msg) {
    if (!toastEl) return;

    toastEl.textContent = msg;
    toastEl.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2800);
  }

  /* ── Navigasi mobile ───────────────────────────────────── */

  var nav = $("#nav");
  var menuBtn = $("#menuBtn");
  var menu = $("#menu");

  function closeMenu() {
    if (!nav) return;

    nav.classList.remove("open");

    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
    }
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");

      menuBtn.setAttribute(
        "aria-expanded",
        open ? "true" : "false"
      );
    });
  }

  if (menu) {
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1040) {
      closeMenu();
    }
  });

  /* ── Progress scroll + navbar stuck ────────────────────── */

  var bar = $("#progress");

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? h.scrollTop / max : 0;

    if (bar) {
      bar.style.transform = "scaleX(" + p + ")";
    }

    if (nav) {
      nav.classList.toggle("stuck", h.scrollTop > 24);
    }
  }

  window.addEventListener("scroll", onScroll, {
    passive: true
  });

  onScroll();

  /* ── Menu aktif (scroll spy) ───────────────────────────── */

  var navLinks = $$(".menu a[href^='#']");

  if ("IntersectionObserver" in window && navLinks.length) {
    var linkMap = {};

    navLinks.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var sec = document.getElementById(id);

      if (sec) {
        linkMap[id] = a;
      }
    });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;

        navLinks.forEach(function (a) {
          a.classList.remove("on");
        });

        var a = linkMap[en.target.id];

        if (a) {
          a.classList.add("on");
        }
      });
    }, {
      rootMargin: "-45% 0px -50% 0px",
      threshold: 0
    });

    Object.keys(linkMap).forEach(function (id) {
      var el = document.getElementById(id);

      if (el) {
        spy.observe(el);
      }
    });
  }

  /* ── Tanggal acara di kartu ────────────────────────────── */

  var ev = D.event || {};
  var factDate = $("#factDate");

  if (factDate && ev.dateLabel) {
    factDate.textContent = ev.dateLabel;
  }

  var factLevels = $("#factLevels");

  if (factLevels && D.levels && D.levels.length) {
    factLevels.innerHTML = D.levels.map(function (l) {
      return "<span>" + esc(l) + "</span>";
    }).join("");
  }

  /* ── Countdown: js/clock.js ────────────────────────────── */

  var cdEl = $("#countdown");
  var hasDataTarget = cdEl && cdEl.getAttribute("data-target");

  if (window.dtyfClock && !hasDataTarget && ev.startDate) {
    var syncTarget = new Date(ev.startDate);

    if (!isNaN(syncTarget.getTime())) {
      window.dtyfClock.setTarget(syncTarget);
    }
  }

  /* ── Perlombaan ────────────────────────────────────────── */

  var baseLevels = (D.levels && D.levels.length)
    ? D.levels.slice()
    : ["TK", "SD", "SMP", "SMA/K"];

  var catIcons = {
    "Olahraga": "⚽",
    "Akademik": "📚",
    "Keagamaan": "🕌",
    "Seni & Kreativitas": "🎨",
    "Teknologi & Digital": "💻"
  };

  function isValidGenderInfo(info) {
    if (!info || !Array.isArray(info.gender)) {
      return false;
    }

    if (info.genderMode === "exclusive") {
      return info.gender.length === 1 &&
        (
          info.gender[0] === "putra" ||
          info.gender[0] === "putri"
        );
    }

    if (info.genderMode === "separate") {
      return info.gender.length === 2 &&
        info.gender.indexOf("putra") >= 0 &&
        info.gender.indexOf("putri") >= 0;
    }

    if (
      info.genderMode === "mixed" ||
      info.genderMode === "open"
    ) {
      return info.gender.length === 1 &&
        info.gender[0] === "umum";
    }

    return info.genderMode === "pending" &&
      info.gender.length === 0;
  }

  var comps = (D.competitions || []).map(function (c, i) {
    var lv = Array.isArray(c.level)
      ? c.level
      : (c.level ? [c.level] : []);

    lv = lv.map(function (x) {
      return String(x).trim();
    }).filter(Boolean);

    var genderInfo =
      D.competitionGender &&
      D.competitionGender[c.id];

    if (!isValidGenderInfo(genderInfo)) {
      console.error(
        "Klasifikasi gender tidak tersedia atau tidak valid untuk perlombaan:",
        c.id || ("comp-" + i)
      );

      genderInfo = {
        gender: [],
        genderMode: "pending"
      };
    }

    return {
      _i: i,
      id: c.id || ("comp-" + i),
      name: c.name || "",
      levels: lv,
      gender: genderInfo.gender,
      genderMode: genderInfo.genderMode,
      category: c.category || "",
      schedule: c.schedule || "",
      desc: c.desc || "",
      detail: c.detail || "",
      requirements: c.requirements || [],
      rules: c.rules || [],
      detailUrl: c.detailUrl || "",
      registrationUrl: c.registrationUrl || "",
      note: c.note || ""
    };
  });

  var filterWrap = $("#filters");
  var catFilterWrap = $("#catFilters");
  var genderFilterWrap = $("#genderFilters");
  var searchInput = $("#compSearch");
  var grid = $("#compGrid");
  var emptyBox = $("#compEmpty");
  var countEl = $("#compCount");

  var activeLevel = "all";
  var activeCategory = "all";
  var activeGender = "putra";
  var searchQuery = "";

  /* ── Ikon kategori ─────────────────────────────────────── */

  function catIcon(cat) {
    return catIcons[cat] || "🏆";
  }

  /* ── Tombol detail ─────────────────────────────────────── */

  function detailBtnHTML(c) {
    if (c.detailUrl) {
      return '<a class="btn small ghost" ' +
        'target="_blank" rel="noopener" href="' +
        escAttr(c.detailUrl) +
        '">Lihat detail</a>';
    }

    return '<button type="button" ' +
      'class="btn small ghost" ' +
      'data-detail-index="' + c._i + '">' +
      'Lihat detail</button>';
  }

  /* ── URL pendaftaran ───────────────────────────────────── */

  function compRegUrl(c) {
    return c.registrationUrl ||
      (D.registration && D.registration.url) ||
      "";
  }

  function regBtnHTML(c, extra) {
    var url = compRegUrl(c);

    if (url) {
      return '<a class="btn small ' + extra +
        '" target="_blank" rel="noopener" href="' +
        escAttr(url) +
        '">Daftar sekarang</a>';
    }

    return '<button type="button" class="btn small is-off ' +
      extra +
      '" data-soon="1" aria-disabled="true">' +
      'Segera dibuka</button>';
  }

  /* ── Semua jenjang ─────────────────────────────────────── */

  function allLevels() {
    var out = baseLevels.slice();

    comps.forEach(function (c) {
      c.levels.forEach(function (l) {
        if (out.indexOf(l) < 0) {
          out.push(l);
        }
      });
    });

    return out;
  }

  /* ── Chip filter jenjang ───────────────────────────────── */

  function chipHTML(val, label) {
    var on = val === activeLevel;

    var cnt = val === "all"
      ? comps.length
      : comps.filter(function (c) {
          return c.levels.indexOf(val) >= 0;
        }).length;

    var badge = cnt > 0
      ? ' <sup style="font-size:.7em;opacity:.75">(' +
        cnt + ")</sup>"
      : "";

    return '<button type="button" class="chip' +
      (on ? " on" : "") +
      '" data-level="' + escAttr(val) +
      '" aria-pressed="' + (on ? "true" : "false") +
      '">' +
      esc(label) + badge +
      "</button>";
  }

  /* ── Semua kategori ────────────────────────────────────── */

  function allCategories() {
    var out = [];

    comps.forEach(function (c) {
      var cat = c.category || "";

      if (cat && out.indexOf(cat) < 0) {
        out.push(cat);
      }
    });

    return out.sort();
  }

  /* ── Chip filter kategori ──────────────────────────────── */

  function catChipHTML(val, label) {
    var on = val === activeCategory;

    var cnt = val === "all"
      ? comps.length
      : comps.filter(function (c) {
          return c.category === val;
        }).length;

    var badge = cnt > 0
      ? ' <sup style="font-size:.7em;opacity:.75">(' +
        cnt + ")</sup>"
      : "";

    return '<button type="button" class="chip cat-chip' +
      (on ? " on" : "") +
      '" data-cat="' + escAttr(val) +
      '" aria-pressed="' + (on ? "true" : "false") +
      '">' +
      esc(catIcon(label) + " " + label) +
      badge +
      "</button>";
  }

  /* ── Bangun filter ─────────────────────────────────────── */

  function buildFilters() {
    if (genderFilterWrap) {
      genderFilterWrap.innerHTML =
        '<button type="button" class="chip gender-chip on" ' +
        'data-gender="putra" aria-pressed="true">Putra</button>' +
        '<button type="button" class="chip gender-chip" ' +
        'data-gender="putri" aria-pressed="false">Putri</button>';
    }

    if (!filterWrap) return;

    var levels = allLevels();

    filterWrap.innerHTML =
      chipHTML("all", "Semua") +
      levels.map(function (l) {
        return chipHTML(l, l);
      }).join("");

    filterWrap.hidden = comps.length === 0;

    if (catFilterWrap) {
      var cats = allCategories();

      catFilterWrap.innerHTML = cats.length
        ? '<button type="button" class="chip cat-chip on" ' +
          'data-cat="all" aria-pressed="true">' +
          '🏆 Semua Kategori</button>' +
          cats.map(function (cat) {
            return catChipHTML(cat, cat);
          }).join("")
        : "";

      catFilterWrap.hidden = cats.length === 0;
    }
  }

  /* ── HTML kartu lomba ──────────────────────────────────── */

  function cardHTML(c, idx) {
    var lvls = c.levels.length
      ? c.levels.map(function (l) {
          return '<span class="lvl">' +
            esc(l) + "</span>";
        }).join("")
      : '<span class="lvl">Umum</span>';

    var metaBits = [];

    if (c.schedule) {
      metaBits.push(esc(c.schedule));
    }

    var catLabel = c.category || "Perlombaan";
    var icon = catIcon(catLabel);

    return '<li class="comp-card" data-comp-id="' +
      escAttr(c.id) +
      '" data-cat="' + escAttr(catLabel) +
      '" style="animation-delay:' +
      Math.min(idx * 55, 330) + 'ms">' +

      '<div class="card-top">' +
        '<span class="comp-cat">' +
          icon + " " + esc(catLabel) +
        "</span>" +
        '<div class="lvl-row">' +
          lvls +
        "</div>" +
      "</div>" +

      '<h3 class="comp-name">' +
        esc(c.name || "Nama lomba") +
      "</h3>" +

      (c.desc
        ? '<p class="comp-desc">' +
          esc(c.desc) +
          "</p>"
        : "") +

      (metaBits.length
        ? '<p class="comp-meta">' +
          metaBits.join(" <i>•</i> ") +
          "</p>"
        : "") +

      '<div class="card-actions">' +
        detailBtnHTML(c) +
        regBtnHTML(c, "") +
      "</div>" +

      "</li>";
  }

  /* ── Render kartu lomba ────────────────────────────────── */

  function renderComps() {
    if (!grid) return;

    var list = comps.filter(function (c) {
      var lvlOk = activeLevel === "all" ||
        c.levels.indexOf(activeLevel) >= 0;

      var catOk = activeCategory === "all" ||
        c.category === activeCategory;

      var genderOk =
        c.genderMode === "open" ||
        c.genderMode === "mixed" ||
        (
          (
            c.genderMode === "exclusive" ||
            c.genderMode === "separate"
          ) &&
          c.gender.indexOf(activeGender) >= 0
        );

      var searchable = [
        c.name,
        c.category,
        c.schedule,
        c.desc
      ].join(" ").toLowerCase();

      var searchOk = !searchQuery ||
        searchable.indexOf(searchQuery) >= 0;

      return lvlOk && catOk && genderOk && searchOk;
    });

    grid.innerHTML = list.map(cardHTML).join("");

    if (countEl) {
      if (comps.length === 0) {
        countEl.textContent = "";
      } else {
        var lvlLabel = activeLevel !== "all"
          ? " jenjang " + activeLevel
          : "";

        var catLabel = activeCategory !== "all"
          ? " kategori " + activeCategory
          : "";

        var genderLabel = activeGender === "putra"
          ? "Putra"
          : "Putri";

        var filterLabel = " untuk " + genderLabel +
          (
            lvlLabel || catLabel
              ? " ·" +
                (lvlLabel || "") +
                (catLabel
                  ? (lvlLabel ? " ·" : "") + catLabel
                  : "")
              : ""
          );

        if (searchQuery) {
          filterLabel += ' · pencarian "' +
            searchQuery + '"';
        }

        countEl.textContent =
          list.length + " lomba" + filterLabel;
      }
    }

    if (emptyBox) {
      emptyBox.hidden = list.length !== 0;

      var h3 = emptyBox.querySelector("h3");

      if (h3) {
        h3.textContent = comps.length === 0
          ? "Daftar lomba belum diumumkan"
          : "Belum ada lomba untuk filter ini";
      }
    }
  }

  /* ── Filter gender ─────────────────────────────────────── */

  if (genderFilterWrap) {
    genderFilterWrap.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-gender]");

      if (!btn) return;

      var val = btn.getAttribute("data-gender");

      if (val === activeGender) return;

      activeGender = val;

      $$(".gender-chip", genderFilterWrap).forEach(function (b) {
        var on =
          b.getAttribute("data-gender") === activeGender;

        b.classList.toggle("on", on);
        b.setAttribute(
          "aria-pressed",
          on ? "true" : "false"
        );
      });

      renderComps();
    });
  }

  /* ── Pencarian lomba ───────────────────────────────────── */

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchQuery = searchInput.value.trim().toLowerCase();
      renderComps();
    });
  }

  /* ── Filter jenjang ────────────────────────────────────── */

  if (filterWrap) {
    filterWrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");

      if (!btn) return;

      var val = btn.getAttribute("data-level");

      if (val === activeLevel) return;

      activeLevel = val;

      $$(".chip", filterWrap).forEach(function (b) {
        var on =
          b.getAttribute("data-level") === activeLevel;

        b.classList.toggle("on", on);
        b.setAttribute(
          "aria-pressed",
          on ? "true" : "false"
        );
      });

      renderComps();
    });
  }

  /* ── Filter kategori ───────────────────────────────────── */

  if (catFilterWrap) {
    catFilterWrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".cat-chip");

      if (!btn) return;

      var val = btn.getAttribute("data-cat");

      if (val === activeCategory) return;

      activeCategory = val;

      $$(".cat-chip", catFilterWrap).forEach(function (b) {
        var on =
          b.getAttribute("data-cat") === activeCategory;

        b.classList.toggle("on", on);
        b.setAttribute(
          "aria-pressed",
          on ? "true" : "false"
        );
      });

      renderComps();
    });
  }

  /* ── Modal detail lomba ────────────────────────────────── */

  var modal = $("#compModal");
  var modalBody = $("#modalBody");
  var modalClose = $("#modalClose");
  var lastFocus = null;

  function restoreModalFocus() {
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }

    lastFocus = null;
  }

  function openDetail(i) {
    var c = comps[i];

    if (!c || !modal || !modalBody) return;

    var lvls = c.levels.length
      ? c.levels.map(function (l) {
          return '<span class="lvl">' +
            esc(l) + "</span>";
        }).join("")
      : '<span class="lvl">Umum</span>';

    var catLabel = c.category || "Perlombaan";
    var icon = catIcon(catLabel);

    var html =
      '<p class="m-kicker">' +
        icon + " " + esc(catLabel) +
      "</p>" +

      '<h2 class="m-title" id="mTitle">' +
        esc(c.name || "Nama lomba") +
      "</h2>" +

      '<div class="m-levels">' +
        lvls +
      "</div>";

    if (c.schedule) {
      html +=
        '<p class="comp-meta">' +
          '<i>📅</i> ' + esc(c.schedule) +
        "</p>";
    }

    html +=
      '<p class="m-desc">' +
        esc(
          c.detail ||
          c.desc ||
          "Deskripsi lomba akan diumumkan panitia."
        ) +
      "</p>";

    html += '<p class="m-h">Persyaratan</p>';

    html += c.requirements.length
      ? '<ul class="m-list">' +
        c.requirements.map(function (r) {
          return "<li>" + esc(r) + "</li>";
        }).join("") +
        "</ul>"
      : '<p class="m-muted">' +
        "Persyaratan detail akan diumumkan panitia." +
        "</p>";

    if (c.rules.length) {
      html +=
        '<p class="m-h">Ketentuan</p>' +
        '<ul class="m-list">' +
        c.rules.map(function (r) {
          return "<li>" + esc(r) + "</li>";
        }).join("") +
        "</ul>";
    }

    if (c.note) {
      html +=
        '<p class="m-muted">📌 ' +
        esc(c.note) +
        "</p>";
    }

    html +=
      '<div class="m-actions">' +
        regBtnHTML(c, "") +
        '<button type="button" class="btn small ghost" ' +
        'data-close-modal="1">Tutup</button>' +
      "</div>";

    modalBody.innerHTML = html;

    // Simpan fokus sebelum dialog dibuka.
    lastFocus = document.activeElement;

    if (typeof modal.showModal === "function") {
      if (!modal.open) {
        modal.showModal();
      }
    } else {
      modal.setAttribute("open", "");
    }

    // Fokus diarahkan ke tombol X.
    if (modalClose) {
      modalClose.focus();
    }

    // Tombol pendaftaran yang belum tersedia.
    var inModal = modalBody.querySelector("[data-soon]");

    if (inModal) {
      inModal.addEventListener("click", function () {
        toast(
          "Pendaftaran lomba ini belum dibuka. Pantau halaman ini untuk pembaruan."
        );
      });
    }
  }

  function closeModal() {
    if (!modal) return;

    if (typeof modal.close === "function") {
      if (modal.open) {
        modal.close();
      } else {
        restoreModalFocus();
      }
    } else {
      modal.removeAttribute("open");
      restoreModalFocus();
    }
  }

  // Tombol X.
  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    // Fokus dikembalikan setelah native dialog ditutup.
    modal.addEventListener("close", function () {
      restoreModalFocus();
    });

    modal.addEventListener("click", function (e) {
      var target = e.target;

      // Tombol tutup di dalam konten modal.
      if (
        target &&
        typeof target.closest === "function" &&
        target.closest("[data-close-modal]")
      ) {
        closeModal();
        return;
      }

      // Klik backdrop di luar kotak dialog.
      if (e.target === modal) {
        var rect = modal.getBoundingClientRect();

        var outside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;

        if (outside) {
          closeModal();
        }
      }
    });
  }

  /* ── Klik tombol pada kartu ────────────────────────────── */

  if (grid) {
    grid.addEventListener("click", function (e) {
      var target = e.target;

      if (!target || typeof target.closest !== "function") {
        return;
      }

      // Buka modal detail.
      var detailBtn = target.closest("[data-detail-index]");

      if (detailBtn) {
        var index = Number(
          detailBtn.getAttribute("data-detail-index")
        );

        if (
          Number.isInteger(index) &&
          index >= 0 &&
          index < comps.length
        ) {
          openDetail(index);
        }

        return;
      }

      // Pendaftaran belum tersedia.
      var soon = target.closest("[data-soon]");

      if (soon) {
        toast(
          "Pendaftaran lomba ini belum dibuka. Pantau halaman ini untuk pembaruan."
        );
      }
    });
  }

  buildFilters();
  renderComps();

  /* ── Pendaftaran ───────────────────────────────────────── */

  var R = D.registration || {};
  var regCta = $("#regCta");
  var qrBox = $("#qrBox");
  var reqList = $("#reqList");
  var regNote = $("#regNote");

  if (regNote && R.note) {
    regNote.textContent = R.note;
  }

  if (regCta) {
    if (R.url) {
      regCta.href = R.url;
      regCta.target = "_blank";
      regCta.rel = "noopener";
      regCta.textContent = "Daftar sekarang";
      regCta.classList.remove("is-off");
      regCta.removeAttribute("aria-disabled");
    } else {
      regCta.addEventListener("click", function (e) {
        e.preventDefault();

        toast(
          "Pendaftaran belum dibuka. Tautan resmi akan muncul di halaman ini."
        );
      });
    }
  }

  /* QR Code */

  if (qrBox && R.qr) {
    qrBox.innerHTML =
      '<img src="' + escAttr(R.qr) +
      '" alt="QR Code pendaftaran DT Youth Festival 2027" ' +
      'loading="lazy" width="300" height="300">';
  }

  if (reqList && R.requirements && R.requirements.length) {
    reqList.innerHTML = R.requirements.map(function (r) {
      return "<li>" + esc(r) + "</li>";
    }).join("");
  }

  /* ── Kontak ────────────────────────────────────────────── */

  var contacts = D.contacts || [];
  var contactList = $("#contactList");

  if (contactList) {
    contactList.innerHTML = contacts.length
      ? contacts.map(function (c) {
          return "<li><span>" +
            esc(c.name) +
            "</span><strong>" +
            esc(c.phone || "-") +
            "</strong></li>";
        }).join("")
      : '<li><span>Panitia DTYF 2027</span>' +
        '<strong>Segera diumumkan</strong></li>';
  }

  var footContact = $("#footContact");

  if (footContact) {
    var fc = contacts.map(function (c) {
      return "<li>" +
        esc(c.name) +
        ": " + esc(c.phone || "-") +
        "</li>";
    });

    if (D.email) {
      fc.push("<li>" + esc(D.email) + "</li>");
    }

    footContact.innerHTML = fc.join("");
  }

  var emailLink = $("#emailLink");

  if (emailLink && D.email) {
    emailLink.textContent = D.email;
    emailLink.href = "mailto:" + D.email;
  }

  var socialsBox = $("#socials");

  if (socialsBox && D.socials && D.socials.length) {
    socialsBox.hidden = false;

    socialsBox.innerHTML = D.socials.map(function (s) {
      return '<a href="' + escAttr(s.url) +
        '" target="_blank" rel="noopener">' +
        esc(s.name) + " ↗</a>";
    }).join("");
  }

  /* ── FAQ accordion ─────────────────────────────────────── */

  var faqList = $("#faqList");
  var faqData = D.faq || [];

  if (faqList) {
    if (faqData.length) {
      faqList.innerHTML = faqData.map(function (item, i) {
        var pid = "faq-p" + i;

        return '<div class="acc-item">' +
          '<h3 style="margin:0">' +
            '<button type="button" class="acc-btn" ' +
            'aria-expanded="false" aria-controls="' +
            pid + '">' +
              esc(item.q) +
            "</button>" +
          "</h3>" +
          '<div class="acc-panel" id="' +
          pid + '" role="region">' +
            '<div class="acc-inner"><p>' +
              esc(item.a) +
            "</p></div>" +
          "</div>" +
        "</div>";
      }).join("");

      faqList.addEventListener("click", function (e) {
        var target = e.target;

        if (!target || typeof target.closest !== "function") {
          return;
        }

        var btn = target.closest(".acc-btn");

        if (!btn) return;

        var item = btn.closest(".acc-item");
        var isOpen = item.classList.contains("open");

        $$(".acc-item", faqList).forEach(function (it) {
          it.classList.remove("open");

          var b = it.querySelector(".acc-btn");

          if (b) {
            b.setAttribute("aria-expanded", "false");
          }
        });

        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    } else {
      var faqSec = $("#faq");

      if (faqSec) {
        faqSec.hidden = true;
      }
    }
  }

  /* ── Reveal on scroll ──────────────────────────────────── */

  if (
    "IntersectionObserver" in window &&
    !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          ro.unobserve(en.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    });

    $$(".rv").forEach(function (el) {
      el.classList.add("pre");
      ro.observe(el);
    });

    // Fail-safe jika observer tidak sempat berjalan.
    setTimeout(function () {
      $$(".rv.pre").forEach(function (el) {
        var r = el.getBoundingClientRect();

        if (
          r.top < window.innerHeight &&
          r.bottom > 0
        ) {
          el.classList.add("in");
        }
      });
    }, 1200);
  }

  /* ── Tahun footer ──────────────────────────────────────── */

  var yearEl = $("#year");

  if (yearEl) {
    yearEl.textContent = ev.year || "2027";
  }

})();
