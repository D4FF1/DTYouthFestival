/* ============================================================
   DT YOUTH FESTIVAL 2027 — animations.js  v2
   Immersive Motion Experience
   Architecture:
     00. Config & utils
     01. Preloader
     02. Custom cursor
     03. Three.js hero scene
     04. Atmosphere canvas
     05. Hero entrance (runs after preloader)
     06. Kinetic typography
     07. Scroll storytelling
     08. Card 3D tilt + spotlight
     09. Magnetic buttons
     10. Micro-interactions
     11. Navbar enhancement
     12. Cleanup & refresh
   ============================================================ */

(function () {
  "use strict";

  /* ══════════════════════════════════════════════════════════
     00. CONFIG & UTILS
     ══════════════════════════════════════════════════════════ */

  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE    = window.matchMedia("(pointer: fine)").matches;

  var W = window.innerWidth;
  var IS_MOBILE  = W <= 600;
  var IS_TABLET  = W <= 940 && W > 600;
  var IS_DESKTOP = W > 940;

  /* Motion tokens */
  var M = {
    fast:   0.35,
    base:   0.65,
    slow:   1.0,
    cinema: 1.4,
    ease:   "power3.out",
    easeIn: "power3.in",
    expo:   "expo.out",
    back:   "back.out(1.6)",
    elastic:"elastic.out(1,.5)",
    stagger: IS_MOBILE ? 0.08 : 0.055
  };

  /* Colour palette */
  var C = {
    yellow: 0xF8AB00,
    navy:   0x001B36,
    blue:   0x007DD9,
    green:  0x74A703,
    white:  0xFFFFFF
  };

  /* Library refs — set after availability confirmed */
  var gsap, ST, CE, THREE;

  /* Guards */
  var hasGSAP  = typeof window.gsap !== "undefined";
  var hasST    = hasGSAP && typeof window.ScrollTrigger !== "undefined";
  var hasCE    = hasGSAP && typeof window.CustomEase  !== "undefined";
  var hasThree = typeof window.THREE !== "undefined";

  if (!hasGSAP) {
    /* Bare minimum: unlock scroll if JS failed mid-load */
    document.body.classList.remove("is-loading");
    return;
  }

  gsap  = window.gsap;
  THREE = window.THREE;

  if (hasST) {
    gsap.registerPlugin(window.ScrollTrigger);
    ST = window.ScrollTrigger;
  }
  if (hasCE) {
    gsap.registerPlugin(window.CustomEase);
    CE = window.CustomEase;
    CE.create("cinematic", "M0,0 C0.05,0 0.1,0.5 0.3,0.7 0.5,0.9 0.6,1 1,1");
    CE.create("snappy",    "M0,0 C0.2,0 0.1,1 0.4,1 0.6,1 0.8,1 1,1");
  }

  /* Simple text splitter — no external dependency */
  function splitText(el, mode) {
    /* mode: "chars" | "words" */
    var text = el.textContent;
    if (mode === "chars") {
      el.innerHTML = text.split("").map(function (ch) {
        if (ch === " ") return '<span class="char" style="display:inline-block;width:.28em"> </span>';
        return '<span class="char-wrap"><span class="char">' + (ch === "<" ? "&lt;" : ch) + "</span></span>";
      }).join("");
      return el.querySelectorAll(".char");
    }
    if (mode === "words") {
      el.innerHTML = text.split(" ").map(function (w) {
        return '<span class="word"><span class="word-inner">' + w + "</span></span>";
      }).join(" ");
      return el.querySelectorAll(".word-inner");
    }
    return [];
  }

  /* Mark element as GSAP-handled so the existing .rv CSS won't double-animate */
  function ownRv(selector) {
    var els = document.querySelectorAll(selector);
    els.forEach(function (el) {
      el.setAttribute("data-gsap-handled", "1");
      el.classList.remove("pre");
      el.classList.add("in");
    });
    return els;
  }

  /* ══════════════════════════════════════════════════════════
     01. PRELOADER
     ══════════════════════════════════════════════════════════ */
  var preloaderDone = false;
  var onPreloaderComplete = null; /* callback set by hero entrance */

  function initPreloader() {
    var pl = document.getElementById("preloader");
    if (!pl || REDUCED) {
      document.body.classList.remove("is-loading");
      preloaderDone = true;
      if (onPreloaderComplete) onPreloaderComplete();
      return;
    }

    var skipBtn  = document.getElementById("preloaderSkip");
    var plFill   = pl.querySelector(".pl-fill");
    var plLogo   = pl.querySelector(".pl-logo");
    var plW1     = pl.querySelector(".pl-w1");
    var plW2     = pl.querySelector(".pl-w2");
    var plW3     = pl.querySelector(".pl-w3");
    var plRings  = pl.querySelectorAll(".pl-ring");
    var plDots   = pl.querySelectorAll(".pl-dot");
    var plYear   = pl.querySelector(".pl-year");
    var plBg     = pl.querySelector(".pl-bg");

    /* Progress simulation */
    var progress = { val: 0 };

    var tl = gsap.timeline({
      onComplete: exitPreloader
    });

    /* Show skip after 0.3s */
    if (skipBtn) {
      gsap.to(skipBtn, { opacity: 1, duration: .3, delay: .3 });
      skipBtn.addEventListener("click", function () {
        tl.progress(1);
      });
    }

    /* -- Rings entrance -- */
    tl.to(plRings, {
      scale: 1, opacity: 1,
      duration: .55,
      stagger: .08,
      ease: "back.out(1.3)"
    }, 0);

    /* Rings slow spin */
    plRings.forEach(function (r, i) {
      gsap.to(r, {
        rotation: (i % 2 === 0) ? 360 : -360,
        duration: 18 + i * 6,
        ease: "none",
        repeat: -1
      });
    });

    /* Dots */
    tl.to(plDots, {
      opacity: 1, scale: 1,
      duration: .35, stagger: .07,
      ease: "back.out(2)"
    }, .15);
    plDots.forEach(function (d) {
      gsap.to(d, {
        y: -12, duration: 1.4 + Math.random() * .8,
        ease: "sine.inOut", yoyo: true, repeat: -1
      });
    });

    /* Logo */
    tl.to(plLogo, {
      opacity: 1, scale: 1,
      duration: .5, ease: "back.out(1.5)"
    }, .2);

    /* Pulse logo */
    gsap.to(plLogo, {
      scale: 1.04, duration: 1.6, ease: "sine.inOut",
      yoyo: true, repeat: -1, delay: .7
    });

    /* Typography stagger */
    tl.to([plW1, plW2, plW3], {
      y: 0, opacity: 1,
      duration: .4, stagger: .08,
      ease: M.expo
    }, .3);

    /* Year fade */
    tl.to(plYear, { opacity: 1, duration: .4, ease: "power2.out" }, .35);

    /* Progress fill — drives total duration (~1.4s) */
    tl.to(progress, {
      val: 100,
      duration: 1.1,
      ease: "power1.inOut",
      onUpdate: function () {
        if (plFill) plFill.style.width = progress.val.toFixed(1) + "%";
      }
    }, .25);

    /* Hold a brief moment at the end */
    tl.to({}, { duration: .15 });
  }

  function exitPreloader() {
    if (preloaderDone) return;
    preloaderDone = true;

    var pl = document.getElementById("preloader");
    if (!pl) {
      document.body.classList.remove("is-loading");
      if (onPreloaderComplete) onPreloaderComplete();
      return;
    }

    var plBg = pl.querySelector(".pl-bg");

    var exit = gsap.timeline({
      onComplete: function () {
        pl.style.display = "none";
        document.body.classList.remove("is-loading");
        if (onPreloaderComplete) onPreloaderComplete();
      }
    });

    /* Slide up and out */
    exit.to(pl.querySelectorAll(".pl-logo,.pl-words,.pl-bar,.pl-year,.pl-dot"), {
      y: -40, opacity: 0, duration: .3, stagger: .03, ease: M.easeIn
    });
    exit.to(pl, {
      yPercent: -100,
      duration: .6,
      ease: "expo.inOut"
    }, .2);
  }


  /* ══════════════════════════════════════════════════════════
     02. CUSTOM CURSOR
     ══════════════════════════════════════════════════════════ */
  function initCursor() {
    if (!FINE || IS_MOBILE || REDUCED) return;

    var cursor = document.getElementById("cursor");
    if (!cursor) return;

    document.body.classList.add("cursor-active");

    var dot   = cursor.querySelector(".cur-dot");
    var ring  = cursor.querySelector(".cur-ring");
    var label = cursor.querySelector(".cur-label");

    var mx = window.innerWidth / 2;
    var my = window.innerHeight / 2;
    var rx = mx, ry = my;
    var speed = 0.11;

    /* Position ring with lerp in rAF */
    function lerpCursor() {
      rx += (mx - rx) * speed;
      ry += (my - ry) * speed;
      gsap.set(cursor, { x: mx, y: my });
      gsap.set(ring, { x: rx - mx, y: ry - my });
      requestAnimationFrame(lerpCursor);
    }
    requestAnimationFrame(lerpCursor);

    document.addEventListener("mousemove", function (e) {
      mx = e.clientX;
      my = e.clientY;
    }, { passive: true });

    /* States on interactive elements */
    function addCursorState(selector, stateClass, labelText) {
      document.querySelectorAll(selector).forEach(function (el) {
        el.addEventListener("mouseenter", function () {
          cursor.classList.add(stateClass);
          if (labelText && label) {
            label.textContent = labelText;
            cursor.classList.add("show-label");
          }
        });
        el.addEventListener("mouseleave", function () {
          cursor.classList.remove(stateClass, "show-label");
        });
      });
    }

    addCursorState("a, button, .btn, .chip, .acc-btn", "is-hover", "");
    addCursorState(".comp-card", "is-hover", "Detail");
    addCursorState(".card-loc", "is-hover", "Maps");
    addCursorState(".qr", "is-hover", "Scan");

    /* Magnetic elements */
    document.querySelectorAll(".btn:not(.is-off), .menu a.pill").forEach(function (el) {
      el.addEventListener("mouseenter", function () { cursor.classList.add("is-magnetic"); });
      el.addEventListener("mouseleave", function () { cursor.classList.remove("is-magnetic"); });
    });

    /* Hide on window leave */
    document.addEventListener("mouseleave", function () { gsap.to(cursor, { opacity: 0, duration: .3 }); });
    document.addEventListener("mouseenter", function () { gsap.to(cursor, { opacity: 1, duration: .3 }); });
  }


  /* ══════════════════════════════════════════════════════════
     03. THREE.JS HERO SCENE  — 3 depth layers + scroll driven
     ══════════════════════════════════════════════════════════ */
  function initThreeScene() {
    if (!hasThree || REDUCED) return;

    var canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    var heroSection = document.querySelector(".hero");
    if (!heroSection) return;

    /* Renderer */
    var renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: !IS_MOBILE,
      powerPreference: "high-performance"
    });
    var DPR = Math.min(window.devicePixelRatio, IS_MOBILE ? 1 : 1.5);
    renderer.setPixelRatio(DPR);
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.shadowMap.enabled = false;

    var scene  = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(52, canvas.clientWidth / canvas.clientHeight, .1, 100);
    camera.position.z = 7;

    /* ── Lights ── */
    scene.add(new THREE.AmbientLight(0xffffff, .28));

    var lYellow = new THREE.PointLight(C.yellow, 2.6, 24);
    lYellow.position.set(5, 6, 4);
    scene.add(lYellow);

    var lBlue = new THREE.PointLight(C.blue, 2.0, 22);
    lBlue.position.set(-6, -4, 3);
    scene.add(lBlue);

    var lGreen = new THREE.PointLight(C.green, 1.3, 20);
    lGreen.position.set(0, -6, 2);
    scene.add(lGreen);

    var lRim = new THREE.DirectionalLight(0xffffff, .4);
    lRim.position.set(-3, 8, 5);
    scene.add(lRim);

    /* ── Material factory ── */
    function mat(color, metalness, roughness, opacity) {
      return new THREE.MeshStandardMaterial({
        color: color,
        metalness: metalness !== undefined ? metalness : .65,
        roughness: roughness !== undefined ? roughness : .28,
        transparent: true,
        opacity: opacity !== undefined ? opacity : .8,
        envMapIntensity: 1.2
      });
    }
    function wireMat(color, opacity) {
      return new THREE.MeshBasicMaterial({
        color: color, wireframe: true, transparent: true,
        opacity: opacity !== undefined ? opacity : .15
      });
    }

    /* ── Depth groups ── */
    var gFG = new THREE.Group(); /* foreground — largest */
    var gMG = new THREE.Group(); /* mid-ground */
    var gBG = new THREE.Group(); /* background — smallest */
    scene.add(gBG, gMG, gFG);

    var objects = []; /* { mesh, rotX, rotY, floatAmp, floatSpd, phase } */

    /* -- Background layer -- */
    /* Large wireframe icosahedron, low opacity */
    var bgIcoG = new THREE.IcosahedronGeometry(2.2, 1);
    var bgIco  = new THREE.Mesh(bgIcoG, wireMat(C.blue, .08));
    bgIco.position.set(IS_DESKTOP ? 2.8 : 1.6, .3, -4);
    gBG.add(bgIco);
    objects.push({ mesh: bgIco, rotX: .002, rotY: .0035, floatAmp: .08, floatSpd: .55, phase: 0 });

    /* Wireframe sphere BG */
    var bgSphG = new THREE.SphereGeometry(1.6, 16, 12);
    var bgSph  = new THREE.Mesh(bgSphG, wireMat(C.yellow, .06));
    bgSph.position.set(IS_DESKTOP ? -4.2 : -2.8, -1.0, -5);
    gBG.add(bgSph);
    objects.push({ mesh: bgSph, rotX: .0015, rotY: .004, floatAmp: .07, floatSpd: .4, phase: 2 });

    /* -- Mid-ground layer -- */
    /* Torus knot — signature hero piece */
    var tkG = new THREE.TorusKnotGeometry(.88, .28, IS_MOBILE ? 80 : 160, IS_MOBILE ? 14 : 22, 2, 3);
    var tk  = new THREE.Mesh(tkG, mat(C.yellow, .62, .24, .88));
    tk.position.set(IS_DESKTOP ? 2.8 : (IS_TABLET ? 2.0 : 1.6), .5, -1.4);
    gMG.add(tk);
    objects.push({ mesh: tk, rotX: .005, rotY: .008, floatAmp: .22, floatSpd: .85, phase: 0 });

    /* Wireframe overlay on torus knot */
    var tkW = new THREE.Mesh(new THREE.TorusKnotGeometry(.9, .29, IS_MOBILE ? 80 : 160, IS_MOBILE ? 14 : 22, 2, 3), wireMat(C.yellow, .22));
    tkW.position.copy(tk.position);
    gMG.add(tkW);

    /* Icosahedron — upper-left accent */
    var icoG = new THREE.IcosahedronGeometry(.78, 1);
    var ico  = new THREE.Mesh(icoG, mat(C.blue, .72, .22, .78));
    ico.position.set(IS_DESKTOP ? -3.4 : -2.4, 1.8, -1.0);
    gMG.add(ico);
    objects.push({ mesh: ico, rotX: .006, rotY: .005, floatAmp: .16, floatSpd: 1.0, phase: 1.4 });

    /* Icosahedron wireframe */
    var icoW = new THREE.Mesh(new THREE.IcosahedronGeometry(.80, 1), wireMat(C.yellow, .18));
    icoW.position.copy(ico.position);
    gMG.add(icoW);

    /* -- Foreground layer -- */
    /* Small octahedron lower-right */
    var octG = new THREE.OctahedronGeometry(.58, 0);
    var oct  = new THREE.Mesh(octG, mat(0x1A5080, .82, .18, .72));
    oct.position.set(IS_DESKTOP ? 3.6 : 2.6, -2.0, -.6);
    gFG.add(oct);
    objects.push({ mesh: oct, rotX: .01, rotY: .006, floatAmp: .13, floatSpd: .7, phase: 2.6 });

    /* Green sphere accent */
    var sphG = new THREE.SphereGeometry(.44, IS_MOBILE ? 10 : 20, IS_MOBILE ? 10 : 20);
    var sph  = new THREE.Mesh(sphG, mat(C.green, .52, .38, .7));
    sph.position.set(IS_DESKTOP ? -2.2 : -1.6, -1.8, -.9);
    gFG.add(sph);
    objects.push({ mesh: sph, rotX: .003, rotY: .013, floatAmp: .11, floatSpd: 1.2, phase: .8 });

    /* Torus ring — desktop only */
    if (!IS_MOBILE) {
      var torG = new THREE.TorusGeometry(.6, .15, 12, 56);
      var tor  = new THREE.Mesh(torG, mat(C.blue, .68, .22, .58));
      tor.position.set(-3.8, -.7, -1.8);
      tor.rotation.x = Math.PI / 2.8;
      gFG.add(tor);
      objects.push({ mesh: tor, rotX: .007, rotY: .004, floatAmp: .09, floatSpd: .9, phase: 3.2 });

      /* Diamond (octahedron stretched) */
      var diaG = new THREE.OctahedronGeometry(.38, 0);
      var dia  = new THREE.Mesh(diaG, mat(C.yellow, .9, .08, .85));
      dia.position.set(IS_DESKTOP ? 4.2 : 3.0, 2.0, -.4);
      gFG.add(dia);
      objects.push({ mesh: dia, rotX: .012, rotY: .009, floatAmp: .15, floatSpd: 1.4, phase: 4.1 });
    }

    /* ── Particle system ── */
    var pCount = IS_MOBILE ? 70 : (IS_TABLET ? 130 : 240);
    var pPos   = new Float32Array(pCount * 3);
    var pCol   = new Float32Array(pCount * 3);
    var pPalette = [
      new THREE.Color(C.yellow),
      new THREE.Color(C.blue),
      new THREE.Color(C.green),
      new THREE.Color(0xffffff)
    ];
    for (var i = 0; i < pCount; i++) {
      pPos[i*3]   = (Math.random()-.5) * (IS_MOBILE ? 12 : 20);
      pPos[i*3+1] = (Math.random()-.5) * (IS_MOBILE ? 10 : 15);
      pPos[i*3+2] = (Math.random()-.5) * 8 - 1;
      var pc = pPalette[Math.floor(Math.random() * pPalette.length)];
      pCol[i*3] = pc.r; pCol[i*3+1] = pc.g; pCol[i*3+2] = pc.b;
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute("color",    new THREE.BufferAttribute(pCol, 3));
    var pMat = new THREE.PointsMaterial({
      size: IS_MOBILE ? .048 : .07,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true
    });
    var pCloud = new THREE.Points(pGeo, pMat);
    var pGroup = new THREE.Group();
    pGroup.add(pCloud);
    scene.add(pGroup);

    /* ── Init baseY/X for float ── */
    objects.forEach(function (o) {
      o.mesh.userData.bY = o.mesh.position.y;
      o.mesh.userData.bX = o.mesh.position.x;
      o.mesh.scale.setScalar(0); /* start invisible for GSAP entrance */
    });
    tkW.scale.setScalar(0);
    icoW.scale.setScalar(0);

    /* ── GSAP entrance after preloader ── */
    function enterScene() {
      var delay = .2;
      objects.forEach(function (o, idx) {
        gsap.to(o.mesh.scale, {
          x: 1, y: 1, z: 1,
          duration: 1.2,
          delay: delay + idx * .12,
          ease: "back.out(1.5)"
        });
      });
      gsap.to(tkW.scale,  { x:1, y:1, z:1, duration:1.2, delay: delay + .12, ease:"back.out(1.5)" });
      gsap.to(icoW.scale, { x:1, y:1, z:1, duration:1.2, delay: delay + .24, ease:"back.out(1.5)" });
      gsap.to(pMat, { opacity: .7, duration: 2.5, delay: .4, ease: "power2.out" });
    }

    /* Expose for preloader callback */
    window._dtyf3dEnter = enterScene;

    /* ── Mouse state ── */
    var mouse = { x: 0, y: 0 };
    var tMouse = { x: 0, y: 0 };
    if (!IS_MOBILE) {
      document.addEventListener("mousemove", function (e) {
        mouse.x =  (e.clientX / window.innerWidth  - .5) * 2;
        mouse.y = -(e.clientY / window.innerHeight - .5) * 2;
      }, { passive: true });
    }

    /* ── Scroll state ── */
    var scrollY = 0;
    window.addEventListener("scroll", function () { scrollY = window.pageYOffset; }, { passive: true });

    /* ── Scroll-driven object transformations (via ST) ── */
    if (hasST) {
      /* Torus knot drifts off-right as user scrolls into about */
      ST.create({
        trigger: "#about",
        start: "top bottom",
        end: "top top",
        scrub: 1.5,
        onUpdate: function (self) {
          var p = self.progress;
          tk.position.z = -1.4 - p * 2.5;
          tk.material.opacity = .88 - p * .55;
          tkW.material.opacity = .22 - p * .22;
        }
      });
    }

    /* ── Visibility observer (pause when hidden) ── */
    var visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }, { threshold: 0 })
        .observe(heroSection);
    }

    /* ── Resize ── */
    function onResize() {
      var w = canvas.clientWidth, h = canvas.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener("resize", onResize);

    /* ── Render loop ── */
    var clock = new THREE.Clock();
    var frame = 0;

    function animate() {
      requestAnimationFrame(animate);
      if (!visible) return;

      /* Throttle to ~60fps equivalent by skipping no frames,
         but only compute heavy stuff every other frame on mobile */
      frame++;
      if (IS_MOBILE && frame % 2 !== 0) {
        renderer.render(scene, camera);
        return;
      }

      var t = clock.getElapsedTime();
      var sf = scrollY * .0010;

      /* Smooth mouse lerp */
      tMouse.x += (mouse.x - tMouse.x) * .04;
      tMouse.y += (mouse.y - tMouse.y) * .04;

      /* Animate objects */
      objects.forEach(function (o) {
        var m = o.mesh;
        m.rotation.x += o.rotX;
        m.rotation.y += o.rotY;
        m.position.y = o.mesh.userData.bY + Math.sin(t * o.floatSpd + o.phase) * o.floatAmp - sf * .4;
        if (!IS_MOBILE) {
          m.position.x = o.mesh.userData.bX + tMouse.x * .10;
        }
      });

      /* Sync wireframe overlays */
      tkW.position.copy(tk.position);
      tkW.rotation.copy(tk.rotation);
      icoW.position.copy(ico.position);
      icoW.rotation.copy(ico.rotation);

      /* Depth group parallax layers */
      gBG.position.y = -sf * .2;
      gMG.position.y = -sf * .35;
      gFG.position.y = -sf * .55;

      /* Dynamic light animation */
      lYellow.position.x = 5 + Math.sin(t * .4) * 2;
      lYellow.position.y = 6 + Math.cos(t * .3) * 1.5;
      lBlue.position.x   = -6 + Math.cos(t * .35) * 2.5;
      lBlue.intensity    = 1.8 + Math.sin(t * .6) * .4;

      /* Particles drift */
      pGroup.rotation.y = t * .022;
      pGroup.rotation.x = Math.sin(t * .016) * .07;

      /* Camera sway */
      if (!IS_MOBILE) {
        camera.position.x = tMouse.x * .22;
        camera.position.y = tMouse.y * .16;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    }
    animate();
  }


  /* ══════════════════════════════════════════════════════════
     04. ATMOSPHERE CANVAS  — floating light orbs behind sections
     ══════════════════════════════════════════════════════════ */
  function initAtmosphere() {
    if (REDUCED || IS_MOBILE) return;

    var canvas = document.getElementById("atmCanvas");
    if (!canvas) return;

    var ctx = canvas.getContext("2d");
    var W2, H2;

    function resize() {
      W2 = canvas.width  = canvas.offsetWidth;
      H2 = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    var orbs = [];
    var cols = ["rgba(0,125,217,", "rgba(248,171,0,", "rgba(116,167,3,"];
    for (var j = 0; j < 6; j++) {
      orbs.push({
        x: Math.random() * W2,
        y: Math.random() * H2,
        r: 180 + Math.random() * 220,
        col: cols[j % cols.length],
        vx: (Math.random() - .5) * .18,
        vy: (Math.random() - .5) * .18,
        a: .04 + Math.random() * .05
      });
    }

    var t = 0;
    var visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }, { threshold: 0 })
        .observe(canvas.parentElement);
    }

    function draw() {
      requestAnimationFrame(draw);
      if (!visible) return;
      t += .004;
      ctx.clearRect(0, 0, W2, H2);
      orbs.forEach(function (o) {
        o.x += o.vx + Math.sin(t + o.r) * .08;
        o.y += o.vy + Math.cos(t + o.r) * .08;
        if (o.x < -o.r) o.x = W2 + o.r;
        if (o.x > W2 + o.r) o.x = -o.r;
        if (o.y < -o.r) o.y = H2 + o.r;
        if (o.y > H2 + o.r) o.y = -o.r;
        var g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        g.addColorStop(0, o.col + o.a + ")");
        g.addColorStop(1, o.col + "0)");
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      });
    }
    draw();
  }


  /* ══════════════════════════════════════════════════════════
     05. HERO ENTRANCE  (called after preloader exits)
     ══════════════════════════════════════════════════════════ */
  function initHeroEntrance() {
    if (REDUCED) return;

    var hero = document.querySelector(".hero");
    if (!hero) return;

    var eyebrow  = hero.querySelector(".eyebrow");
    var t1El     = hero.querySelector(".hero-title .t1");
    var t2El     = hero.querySelector(".hero-title .t2");
    var t3El     = hero.querySelector(".hero-title .t3");
    var tag      = hero.querySelector(".tag");
    var lead     = hero.querySelector(".hero-copy .lead");
    var ctaBtns  = hero.querySelectorAll(".cta .btn");
    var countdown = hero.querySelector(".count");
    var heroArt  = hero.querySelector(".hero-art");
    var ring     = hero.querySelector(".ring");
    var bubs     = hero.querySelectorAll(".bub");
    var orbs     = hero.querySelectorAll(".orb");

    /* ── Kinetic typography on t2 "Youth Festival" ── */
    var t2Chars = [];
    if (t2El && t2El.hasAttribute("data-split")) {
      t2El.classList.add("split-ready");
      t2Chars = splitText(t2El, "chars");
    }

    var tl = gsap.timeline({ delay: .05 });

    /* Orbs sweep in */
    if (orbs.length) {
      gsap.set(orbs, { opacity: 0, scale: .5 });
      tl.to(orbs, { opacity: 1, scale: 1, duration: 1.6, stagger: .2, ease: "power2.out" }, 0);
    }

    /* Hero art slides in */
    if (heroArt) {
      gsap.set(heroArt, { opacity: 0, x: 50, scale: .9 });
      tl.to(heroArt, { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: "expo.out" }, 0);
    }

    /* Ring spins in */
    if (ring) {
      gsap.set(ring, { opacity: 0, scale: .4, rotation: -90 });
      tl.to(ring, { opacity: .85, scale: 1, rotation: 0, duration: 1.6, ease: "back.out(1.2)" }, .2);
    }

    /* Eyebrow */
    if (eyebrow) {
      gsap.set(eyebrow, { opacity: 0, x: -30 });
      tl.to(eyebrow, { opacity: 1, x: 0, duration: .7, ease: M.expo }, .3);
    }

    /* t1 "Daarut Tauhiid" — word slide */
    if (t1El) {
      var t1Words = [];
      if (t1El.hasAttribute("data-split")) {
        t1El.classList.add("split-ready");
        t1Words = splitText(t1El, "words");
      }
      if (t1Words.length) {
        gsap.set(t1Words, { y: 40, opacity: 0 });
        tl.to(t1Words, { y: 0, opacity: 1, duration: .65, stagger: .08, ease: M.expo }, .4);
      } else {
        gsap.set(t1El, { opacity: 0, y: 24 });
        tl.to(t1El, { opacity: 1, y: 0, duration: .65, ease: M.expo }, .4);
      }
    }

    /* t2 "Youth Festival" — char stagger */
    if (t2Chars.length) {
      gsap.set(t2Chars, { y: 56, opacity: 0, rotateX: -40 });
      tl.to(t2Chars, {
        y: 0, opacity: 1, rotateX: 0,
        duration: .7,
        stagger: { each: .036, from: "start" },
        ease: "back.out(1.3)"
      }, .52);
    } else if (t2El) {
      gsap.set(t2El, { opacity: 0, y: 32 });
      tl.to(t2El, { opacity: 1, y: 0, duration: .72, ease: M.expo }, .52);
    }

    /* t3 "2027" — outline stroke draw feel */
    if (t3El) {
      gsap.set(t3El, { opacity: 0, scaleX: .6, skewX: 8 });
      tl.to(t3El, { opacity: 1, scaleX: 1, skewX: 0, duration: .75, ease: "back.out(1.4)" }, .78);
    }

    /* Tagline badge bounce */
    if (tag) {
      gsap.set(tag, { opacity: 0, scale: .6, rotation: -8 });
      tl.to(tag, { opacity: 1, scale: 1, rotation: -2.5, duration: .7, ease: "back.out(2)" }, .88);
    }

    /* Lead paragraph */
    if (lead) {
      gsap.set(lead, { opacity: 0, y: 20 });
      tl.to(lead, { opacity: 1, y: 0, duration: .6, ease: M.ease }, 1.0);
    }

    /* CTA buttons — magnetic slide up */
    if (ctaBtns.length) {
      gsap.set(ctaBtns, { opacity: 0, y: 24, scale: .9 });
      tl.to(ctaBtns, {
        opacity: 1, y: 0, scale: 1,
        duration: .65, stagger: .1,
        ease: "back.out(1.5)"
      }, 1.12);
    }

    /* Countdown */
    if (countdown) {
      gsap.set(countdown, { opacity: 0, y: 28, scale: .95 });
      tl.to(countdown, { opacity: 1, y: 0, scale: 1, duration: .7, ease: M.ease }, 1.26);
    }

    /* Bubble accents */
    if (bubs.length) {
      gsap.set(bubs, { opacity: 0, scale: 0 });
      tl.to(bubs, { opacity: 1, scale: 1, duration: .7, stagger: .1, ease: "back.out(2.2)" }, 1.0);
    }

    /* Fire 3D entrance */
    if (typeof window._dtyf3dEnter === "function") {
      window._dtyf3dEnter();
    }
  }


  /* ══════════════════════════════════════════════════════════
     06. KINETIC TYPOGRAPHY  — scroll-triggered headings
     ══════════════════════════════════════════════════════════ */
  function initKineticTypography() {
    if (REDUCED || !hasST) return;

    /* About h2 — word reveal with clip */
    var aboutH2 = document.querySelector("#about .about-title h2");
    if (aboutH2 && aboutH2.hasAttribute("data-split")) {
      aboutH2.classList.add("split-ready");
      var words = splitText(aboutH2, "words");
      if (words.length) {
        gsap.set(words, { y: "105%", opacity: 0 });
        gsap.to(words, {
          y: "0%", opacity: 1,
          duration: .75, stagger: .1,
          ease: M.expo,
          scrollTrigger: {
            trigger: aboutH2,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true
          }
        });
        /* Animate .hl underline expand */
        var hlEl = aboutH2.querySelector(".hl");
        if (hlEl) {
          gsap.to(hlEl, {
            "--hl-w": "100%",
            duration: .7, ease: M.expo,
            scrollTrigger: {
              trigger: hlEl,
              start: "top 90%",
              toggleActions: "play none none none",
              once: true
            },
            onStart: function () {
              hlEl.style.setProperty("--hl-w", "0%");
            }
          });
          /* Fallback: direct after-width via pseudo — do it via box-shadow on the hl */
          ST.create({
            trigger: hlEl, start: "top 90%",
            once: true,
            onEnter: function () {
              gsap.fromTo(hlEl,
                { backgroundSize: "0% 34%" },
                { backgroundSize: "100% 34%", duration: .8, ease: M.expo,
                  /* use backgroundPositionX trick — the background is set in style.css */
                }
              );
            }
          });
        }
      }
    }

    /* Section headings — generic scrub */
    document.querySelectorAll(".sec-head h2").forEach(function (h2) {
      if (h2.closest("#about")) return; /* already handled */
      gsap.from(h2, {
        y: 36, opacity: 0, duration: .8, ease: M.expo,
        scrollTrigger: {
          trigger: h2,
          start: "top 88%",
          toggleActions: "play none none none",
          once: true
        }
      });
    });

    /* Kicker labels — fast slide up */
    document.querySelectorAll(".kicker").forEach(function (k) {
      gsap.from(k, {
        x: -20, opacity: 0, duration: .55, ease: M.ease,
        scrollTrigger: {
          trigger: k,
          start: "top 92%",
          toggleActions: "play none none none",
          once: true
        }
      });
    });
  }


  /* ══════════════════════════════════════════════════════════
     07. SCROLL STORYTELLING
     ══════════════════════════════════════════════════════════ */
  function initScrollStory() {
    if (!hasST || REDUCED) return;

    /* ── HERO — orb parallax ── */
    var o1 = document.querySelector(".orb.o1");
    var o2 = document.querySelector(".orb.o2");
    var o3 = document.querySelector(".orb.o3");
    var heroSec = document.querySelector(".hero");
    if (heroSec) {
      if (o1) gsap.to(o1, { y: -70, x: 25, ease: "none", scrollTrigger: { trigger: heroSec, start: "top top", end: "bottom top", scrub: 1 } });
      if (o2) gsap.to(o2, { y:  50, x:-35, ease: "none", scrollTrigger: { trigger: heroSec, start: "top top", end: "bottom top", scrub: 1.4 } });
      if (o3) gsap.to(o3, { y: -40, x: 18, ease: "none", scrollTrigger: { trigger: heroSec, start: "top top", end: "bottom top", scrub: .9 } });
    }

    /* ── TICKER ── */
    var ticker = document.querySelector(".ticker");
    if (ticker) {
      gsap.from(ticker, {
        scaleX: .94, opacity: 0, duration: .7, ease: M.ease,
        scrollTrigger: { trigger: ticker, start: "top 92%", toggleActions: "play none none none", once: true }
      });
    }

    /* ── ABOUT ── */
    (function () {
      var sec = document.getElementById("about");
      if (!sec) return;

      var ghost    = sec.querySelector(".ghost-word");
      var titleDiv = sec.querySelector(".about-title");
      var leadDiv  = sec.querySelector(".about-lead");
      var vals     = sec.querySelectorAll(".values li");

      /* Ghost word parallax */
      if (ghost) {
        gsap.to(ghost, {
          x: "-12%", y: 30,
          ease: "none",
          scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 1 }
        });
      }

      /* Title — handled by kinetic typography above, just mark it */
      if (titleDiv) ownRv("#about .about-title.rv");

      /* Lead text paragraphs */
      if (leadDiv) {
        ownRv("#about .about-lead.rv");
        var ps = leadDiv.querySelectorAll("p");
        gsap.from(ps, {
          y: 28, opacity: 0, duration: .7, stagger: .14, ease: M.ease,
          scrollTrigger: { trigger: leadDiv, start: "top 86%", toggleActions: "play none none none", once: true }
        });
      }

      /* Values — stagger with number pop */
      if (vals.length) {
        ownRv("#about .values li.rv");
        gsap.from(vals, {
          y: 50, opacity: 0, duration: .7, stagger: .14, ease: "back.out(1.2)",
          scrollTrigger: { trigger: sec.querySelector(".values"), start: "top 83%", toggleActions: "play none none none", once: true }
        });
        vals.forEach(function (v) {
          var num = v.querySelector(".vnum");
          if (num) {
            gsap.from(num, {
              scale: 2, opacity: 0, duration: .6, ease: "back.out(2)",
              scrollTrigger: { trigger: v, start: "top 85%", toggleActions: "play none none none", once: true }
            });
          }
        });
      }
    })();

    /* ── EVENT / ACARA ── */
    (function () {
      var sec = document.getElementById("acara");
      if (!sec) return;

      var head  = sec.querySelector(".sec-head");
      var facts = sec.querySelectorAll(".fact");

      if (head) {
        ownRv("#acara .sec-head.rv");
        gsap.from(head, { y: 32, opacity: 0, duration: .75, ease: M.ease,
          scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
        });
      }
      if (facts.length) {
        ownRv("#acara .facts.rv");
        gsap.from(facts, {
          y: 40, opacity: 0, scale: .94, duration: .65, stagger: .1, ease: "back.out(1.3)",
          scrollTrigger: { trigger: sec.querySelector(".facts") || sec, start: "top 83%", toggleActions: "play none none none", once: true }
        });
      }
    })();

    /* ── COMPETITIONS ── */
    (function () {
      var sec  = document.getElementById("lomba");
      if (!sec) return;

      var head = sec.querySelector(".sec-head");
      if (head) {
        ownRv("#lomba .sec-head.rv");
        var headChildren = head.querySelectorAll("h2, p, .kicker");
        gsap.from(headChildren.length ? headChildren : [head], {
          y: 30, opacity: 0, duration: .65, stagger: .1, ease: M.ease,
          scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
        });
      }

      /* Filters entrance */
      var filters = document.getElementById("filters");
      if (filters) {
        gsap.from(filters, {
          y: 20, opacity: 0, duration: .6, ease: M.ease,
          scrollTrigger: { trigger: filters, start: "top 90%", toggleActions: "play none none none", once: true }
        });
      }
    })();

    /* ── LOCATION ── */
    (function () {
      var sec   = document.getElementById("lokasi");
      if (!sec) return;
      var head  = sec.querySelector(".sec-head");
      var cards = sec.querySelectorAll(".card-loc");

      if (head) {
        ownRv("#lokasi .sec-head.rv");
        gsap.from(head, { y: 30, opacity: 0, duration: .75, ease: M.ease,
          scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
        });
      }
      if (cards.length) {
        ownRv("#lokasi .card-loc.rv");
        gsap.from(cards, {
          y: 55, opacity: 0, scale: .95, duration: .8, stagger: .18, ease: "power3.out",
          scrollTrigger: { trigger: sec.querySelector(".cards") || sec, start: "top 83%", toggleActions: "play none none none", once: true }
        });
        /* Map iframe parallax */
        cards.forEach(function (card) {
          var map = card.querySelector(".map");
          if (map) {
            gsap.to(map, {
              y: -22, ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1.2 }
            });
          }
        });
      }
    })();

    /* ── REGISTRATION ── */
    (function () {
      var sec = document.getElementById("daftar");
      if (!sec) return;
      var head    = sec.querySelector(".sec-head");
      var steps   = sec.querySelectorAll(".steps li");
      var regLeft = sec.querySelector(".reg-grid > div:first-child");
      var qrWrap  = sec.querySelector(".qr-wrapper");

      if (head) {
        ownRv("#daftar .sec-head.rv");
        gsap.from(head, { y: 30, opacity: 0, duration: .75, ease: M.ease,
          scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
        });
      }
      if (steps.length) {
        ownRv("#daftar .steps.rv");
        gsap.from(steps, {
          x: -32, opacity: 0, duration: .6, stagger: .14, ease: "back.out(1.3)",
          scrollTrigger: { trigger: sec.querySelector(".steps") || sec, start: "top 83%", toggleActions: "play none none none", once: true }
        });
      }
      if (regLeft) {
        ownRv("#daftar .reg-grid > div:first-child");
        gsap.from(regLeft, {
          x: -36, opacity: 0, duration: .75, ease: M.ease,
          scrollTrigger: { trigger: regLeft, start: "top 85%", toggleActions: "play none none none", once: true }
        });
      }
      /* QR card cinematic spin-in */
      if (qrWrap) {
        ownRv("#daftar .qr-wrapper.rv");
        var qrEl = qrWrap.querySelector(".qr");
        if (qrEl) {
          gsap.from(qrEl, {
            scale: .45, opacity: 0, rotation: -20, duration: 1.1, ease: "back.out(1.5)",
            scrollTrigger: { trigger: qrWrap, start: "top 85%", toggleActions: "play none none none", once: true }
          });
        }
      }
    })();

    /* ── FAQ ── */
    (function () {
      var sec = document.getElementById("faq");
      if (!sec) return;
      var head    = sec.querySelector(".sec-head");
      var accList = document.getElementById("faqList");

      if (head) {
        ownRv("#faq .sec-head.rv");
        gsap.from(head, {
          x: -34, opacity: 0, duration: .75, ease: M.ease,
          scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
        });
      }
      if (accList) {
        ownRv("#faq .acc.rv");
        function animateFaqItems() {
          var items = accList.querySelectorAll(".acc-item");
          if (!items.length) return;
          gsap.from(items, {
            y: 26, opacity: 0, duration: .55, stagger: .08, ease: M.ease,
            scrollTrigger: { trigger: accList, start: "top 86%", toggleActions: "play none none none", once: true }
          });
        }
        /* Handle both pre-rendered and dynamically injected FAQ */
        if (accList.children.length) {
          animateFaqItems();
        } else {
          var obs = new MutationObserver(function () {
            if (accList.children.length) { obs.disconnect(); animateFaqItems(); }
          });
          obs.observe(accList, { childList: true });
        }
      }
    })();

    /* ── CONTACT ── */
    (function () {
      var sec = document.getElementById("kontak");
      if (!sec) return;
      var head  = sec.querySelector(".sec-head");
      var cList = document.getElementById("contactList");
      var right = sec.querySelector(".contact-grid > div:last-child");

      if (head) {
        ownRv("#kontak .sec-head.rv");
        gsap.from(head, { y: 28, opacity: 0, duration: .72, ease: M.ease,
          scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
        });
      }
      if (cList) {
        ownRv("#kontak .contact-list.rv");
        gsap.from(cList, { x: -30, opacity: 0, duration: .7, ease: M.ease,
          scrollTrigger: { trigger: cList, start: "top 86%", toggleActions: "play none none none", once: true }
        });
      }
      if (right) {
        ownRv("#kontak .contact-grid .rv:last-child");
        gsap.from(right, { x: 30, opacity: 0, duration: .7, ease: M.ease,
          scrollTrigger: { trigger: right, start: "top 86%", toggleActions: "play none none none", once: true }
        });
      }
    })();

    /* ── FOOTER ── */
    (function () {
      var foot = document.querySelector("footer");
      if (!foot) return;
      var cols = foot.querySelectorAll(".foot-grid > *");
      var copy = foot.querySelector(".copy");
      if (cols.length) {
        gsap.from(cols, {
          y: 32, opacity: 0, duration: .65, stagger: .12, ease: M.ease,
          scrollTrigger: { trigger: foot, start: "top 90%", toggleActions: "play none none none", once: true }
        });
      }
      if (copy) {
        gsap.from(copy, { y: 14, opacity: 0, duration: .55, ease: M.ease,
          scrollTrigger: { trigger: copy, start: "top 95%", toggleActions: "play none none none", once: true }
        });
      }
    })();
  }


  /* ══════════════════════════════════════════════════════════
     08. CARD 3D TILT + SPOTLIGHT
     ══════════════════════════════════════════════════════════ */
  function initCardTilt() {
    if (IS_MOBILE || REDUCED) return;

    function attachTilt(card) {
      /* Create spotlight element */
      var spot = document.createElement("div");
      spot.className = "card-spotlight";
      spot.setAttribute("aria-hidden", "true");
      card.appendChild(spot);

      var rect;
      var entered = false;

      card.addEventListener("mouseenter", function () {
        entered = true;
        rect = card.getBoundingClientRect();
      });

      card.addEventListener("mousemove", function (e) {
        if (!entered) return;
        var cx = rect.left + rect.width  / 2;
        var cy = rect.top  + rect.height / 2;
        var rx = ((e.clientY - cy) / (rect.height / 2)) * 7;
        var ry = -((e.clientX - cx) / (rect.width  / 2)) * 7;

        gsap.to(card, {
          rotateX: rx, rotateY: ry,
          transformPerspective: 700,
          duration: .35, ease: "power1.out", overwrite: "auto"
        });

        /* Move spotlight to cursor position */
        var px = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
        var py = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
        spot.style.background = "radial-gradient(220px circle at " + px + "% " + py + "%, rgba(248,171,0,.16) 0%, transparent 70%)";
      });

      card.addEventListener("mouseleave", function () {
        entered = false;
        gsap.to(card, {
          rotateX: 0, rotateY: 0,
          duration: .6, ease: "elastic.out(1,.55)", overwrite: "auto"
        });
        spot.style.background = "";
      });

      card.addEventListener("mouseenter", function () {
        rect = card.getBoundingClientRect();
        gsap.to(card, { y: -6, duration: .28, ease: "power2.out", overwrite: "auto" });
      });
      card.addEventListener("mouseleave", function () {
        gsap.to(card, { y: 0, duration: .4, ease: "power2.inOut", overwrite: "auto" });
      });
    }

    /* Attach to existing + dynamically rendered comp cards */
    var compGrid = document.getElementById("compGrid");
    if (compGrid) {
      /* Delegate via mutation */
      function setupCards() {
        compGrid.querySelectorAll(".comp-card:not([data-tilt])").forEach(function (c) {
          c.setAttribute("data-tilt", "1");
          attachTilt(c);
        });
      }
      setupCards();
      new MutationObserver(setupCards).observe(compGrid, { childList: true });
    }

    /* Location cards */
    document.querySelectorAll(".card-loc").forEach(function (c) {
      attachTilt(c);
    });
  }


  /* ══════════════════════════════════════════════════════════
     09. MAGNETIC BUTTONS
     ══════════════════════════════════════════════════════════ */
  function initMagneticButtons() {
    if (IS_MOBILE || REDUCED || !FINE) return;

    document.querySelectorAll(".cta .btn, .hero-copy .btn").forEach(function (btn) {
      var rect;
      var strength = 0.38;

      btn.addEventListener("mouseenter", function () {
        rect = btn.getBoundingClientRect();
      });

      btn.addEventListener("mousemove", function (e) {
        if (!rect) rect = btn.getBoundingClientRect();
        var cx = rect.left + rect.width  / 2;
        var cy = rect.top  + rect.height / 2;
        var dx = (e.clientX - cx) * strength;
        var dy = (e.clientY - cy) * strength;
        gsap.to(btn, { x: dx, y: dy, duration: .35, ease: "power1.out", overwrite: "auto" });
      });

      btn.addEventListener("mouseleave", function () {
        gsap.to(btn, { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.5)", overwrite: "auto" });
      });
    });
  }


  /* ══════════════════════════════════════════════════════════
     10. MICRO-INTERACTIONS
     ══════════════════════════════════════════════════════════ */
  function initMicroInteractions() {
    /* ── Button shine + ripple ── */
    document.querySelectorAll(".btn:not(.is-off)").forEach(function (btn) {
      var shine = document.createElement("span");
      shine.setAttribute("aria-hidden", "true");
      shine.className = "btn-shine";
      btn.appendChild(shine);

      btn.addEventListener("mouseenter", function () {
        gsap.fromTo(shine,
          { x: "-120%", opacity: .7 },
          { x: "130%", opacity: 0, duration: .55, ease: "power2.out" }
        );
      });

      /* Ripple on click */
      if (!REDUCED) {
        btn.addEventListener("click", function (e) {
          var r  = btn.getBoundingClientRect();
          var rip = document.createElement("span");
          rip.className = "btn-ripple";
          var size = Math.max(r.width, r.height);
          rip.style.cssText = "width:" + size + "px;height:" + size + "px;" +
            "top:" + (e.clientY - r.top  - size/2) + "px;" +
            "left:" + (e.clientX - r.left - size/2) + "px;";
          btn.appendChild(rip);
          setTimeout(function () { if (rip.parentNode) rip.parentNode.removeChild(rip); }, 650);
        });
      }
    });

    /* ── Chip filter micro-bounce ── */
    [document.getElementById("filters"), document.getElementById("catFilters")].forEach(function (wrap) {
      if (!wrap) return;
      wrap.addEventListener("click", function (e) {
        var chip = e.target.closest(".chip");
        if (!chip || REDUCED) return;
        gsap.fromTo(chip, { scale: .88 }, { scale: 1, duration: .38, ease: "back.out(2.5)" });
      });
    });

    /* ── QR card 3D hover tilt ── */
    if (!IS_MOBILE && !REDUCED) {
      var qr = document.querySelector(".qr");
      if (qr) {
        var qrRect;
        qr.addEventListener("mouseenter", function () { qrRect = qr.getBoundingClientRect(); });
        qr.addEventListener("mousemove", function (e) {
          if (!qrRect) return;
          var cx = qrRect.left + qrRect.width  / 2;
          var cy = qrRect.top  + qrRect.height / 2;
          var rx = ((e.clientY - cy) / (qrRect.height / 2)) * 10;
          var ry = -((e.clientX - cx) / (qrRect.width  / 2)) * 10;
          gsap.to(qr, {
            rotateX: rx, rotateY: ry, transformPerspective: 600,
            duration: .3, ease: "power1.out", overwrite: "auto"
          });
        });
        qr.addEventListener("mouseleave", function () {
          gsap.to(qr, {
            rotateX: 0, rotateY: 0, rotation: 2,
            duration: .65, ease: "elastic.out(1,.5)", overwrite: "auto"
          });
        });
      }
    }

    /* ── Social icons ── */
    var socialsEl = document.getElementById("socials");
    if (socialsEl) {
      socialsEl.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("mouseenter", function () {
          gsap.to(link, { y: -5, scale: 1.1, duration: .22, ease: "back.out(2)" });
        });
        link.addEventListener("mouseleave", function () {
          gsap.to(link, { y: 0, scale: 1, duration: .28, ease: M.ease });
        });
      });
    }

    /* ── Contact list items ── */
    if (!IS_MOBILE) {
      var cList = document.getElementById("contactList");
      if (cList) {
        cList.addEventListener("mouseenter", function (e) {
          var li = e.target.closest("li");
          if (!li) return;
          gsap.to(li, { x: 6, duration: .22, ease: "power2.out" });
        }, true);
        cList.addEventListener("mouseleave", function (e) {
          var li = e.target.closest("li");
          if (!li) return;
          gsap.to(li, { x: 0, duration: .28, ease: M.ease });
        }, true);
      }
    }
  }


  /* ══════════════════════════════════════════════════════════
     11. NAVBAR ENHANCEMENT
     ══════════════════════════════════════════════════════════ */
  function initNavbar() {
    if (REDUCED) return;
    var nav   = document.getElementById("nav");
    var brand = nav && nav.querySelector(".brand img");

    if (brand && IS_DESKTOP && hasST) {
      gsap.to(brand, {
        scale: .88,
        scrollTrigger: { trigger: "body", start: "top+=50 top", end: "top+=90 top", scrub: .4 }
      });
    }

    /* Active menu indicator — driven by existing scroll-spy class `.on` */
    /* The CSS ::after pseudo-element handles the width via `.menu a.on::after` in animations.css */
  }


  /* ══════════════════════════════════════════════════════════
     12. CLEANUP & REFRESH
     ══════════════════════════════════════════════════════════ */
  function initCleanup() {
    /* Refresh ST when competition grid re-renders */
    var compGrid = document.getElementById("compGrid");
    if (compGrid && hasST) {
      new MutationObserver(function () { ST.refresh(); }).observe(compGrid, { childList: true });
    }

    /* ST refresh on window resize (debounced) */
    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (hasST) ST.refresh();
      }, 250);
    });
  }


  /* ══════════════════════════════════════════════════════════
     BOOT — sequence everything
     ══════════════════════════════════════════════════════════ */

  /* Start non-blocking systems immediately */
  initCursor();
  initThreeScene();
  initAtmosphere();
  initNavbar();
  initMicroInteractions();
  initCardTilt();
  initMagneticButtons();
  initCleanup();

  /* Typography + scroll need DOM + possibly reduced */
  if (!REDUCED && hasST) {
    initKineticTypography();
    initScrollStory();
  }

  /* Preloader — fires hero entrance on complete */
  onPreloaderComplete = function () {
    initHeroEntrance();
  };
  initPreloader();

})();
