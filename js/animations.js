  /* ============================================================
    DT YOUTH FESTIVAL 2027 — animations.js  v3
    Cinematic Motion Experience
    Architecture:
      00. Config & utils
      01. Preloader
      02. Custom cursor
      03. Three.js hero scene
      04. Atmosphere canvas
      05. Hero entrance
      06. Kinetic typography
      07. Scroll storytelling
      08. Card 3D tilt + spotlight
      09. Magnetic buttons
      10. Micro-interactions
      11. Navbar enhancement
      12. Section background transitions
      13. Number counters
      14. Competition card animation
      15. Footer cinematic close
      16. Cleanup & refresh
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
      fast:    0.35,
      base:    0.65,
      slow:    1.0,
      cinema:  1.4,
      ease:    "power3.out",
      easeIn:  "power3.in",
      expo:    "expo.out",
      back:    "back.out(1.6)",
      elastic: "elastic.out(1,.5)",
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

    var gsap, ST, CE, THREE;

    var hasGSAP  = typeof window.gsap !== "undefined";
    var hasST    = hasGSAP && typeof window.ScrollTrigger !== "undefined";
    var hasCE    = hasGSAP && typeof window.CustomEase  !== "undefined";
    var hasThree = typeof window.THREE !== "undefined";

    if (!hasGSAP) {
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
      CE.create("cinematic",  "M0,0 C0.05,0 0.1,0.5 0.3,0.7 0.5,0.9 0.6,1 1,1");
      CE.create("snappy",     "M0,0 C0.2,0 0.1,1 0.4,1 0.6,1 0.8,1 1,1");
      CE.create("springOut",  "M0,0 C0.0,0.0 0.0,1.0 0.4,1.0 0.6,1.0 0.72,1.0 1,1");
    }

    /* Simple text splitter */
    function splitText(el, mode) {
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

    function ownRv(selector) {
      var els = document.querySelectorAll(selector);
      els.forEach(function (el) {
        el.setAttribute("data-gsap-handled", "1");
        el.classList.remove("pre");
        el.classList.add("in");
      });
      return els;
    }

    /* ── Clip-path reveal helper ── */
    function clipReveal(el, dir, trigger, delay) {
      if (!el) return;
      var fromClip, toClip;
      switch (dir) {
        case "up":
          fromClip = "inset(100% 0% 0% 0%)";
          toClip   = "inset(0% 0% 0% 0%)";
          break;
        case "left":
          fromClip = "inset(0% 100% 0% 0%)";
          toClip   = "inset(0% 0% 0% 0%)";
          break;
        case "right":
          fromClip = "inset(0% 0% 0% 100%)";
          toClip   = "inset(0% 0% 0% 0%)";
          break;
        default:
          fromClip = "inset(0% 0% 100% 0%)";
          toClip   = "inset(0% 0% 0% 0%)";
      }
      gsap.fromTo(el,
        { clipPath: fromClip, opacity: 1 },
        {
          clipPath: toClip,
          duration: 0.9,
          delay: delay || 0,
          ease: "expo.out",
          scrollTrigger: {
            trigger: trigger || el,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true
          }
        }
      );
    }


    /* ══════════════════════════════════════════════════════════
      01. PRELOADER
      ══════════════════════════════════════════════════════════ */
    var preloaderDone = false;
    var onPreloaderComplete = null;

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

      var progress = { val: 0 };

      var tl = gsap.timeline({ onComplete: exitPreloader });

      if (skipBtn) {
        gsap.to(skipBtn, { opacity: 1, duration: .3, delay: .3 });
        skipBtn.addEventListener("click", function () { tl.progress(1); });
      }

      tl.to(plRings, { scale: 1, opacity: 1, duration: .55, stagger: .08, ease: "back.out(1.3)" }, 0);

      plRings.forEach(function (r, i) {
        gsap.to(r, { rotation: (i % 2 === 0) ? 360 : -360, duration: 18 + i * 6, ease: "none", repeat: -1 });
      });

      tl.to(plDots, { opacity: 1, scale: 1, duration: .35, stagger: .07, ease: "back.out(2)" }, .15);
      plDots.forEach(function (d) {
        gsap.to(d, { y: -12, duration: 1.4 + Math.random() * .8, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });

      tl.to(plLogo, { opacity: 1, scale: 1, duration: .5, ease: "back.out(1.5)" }, .2);

      gsap.to(plLogo, { scale: 1.04, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: .7 });

      tl.to([plW1, plW2, plW3], { y: 0, opacity: 1, duration: .4, stagger: .08, ease: M.expo }, .3);
      tl.to(plYear, { opacity: 1, duration: .4, ease: "power2.out" }, .35);

      tl.to(progress, {
        val: 100, duration: 1.1, ease: "power1.inOut",
        onUpdate: function () { if (plFill) plFill.style.width = progress.val.toFixed(1) + "%"; }
      }, .25);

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

      var exit = gsap.timeline({
        onComplete: function () {
          pl.style.display = "none";
          document.body.classList.remove("is-loading");
          if (onPreloaderComplete) onPreloaderComplete();
        }
      });

      exit.to(pl.querySelectorAll(".pl-logo,.pl-words,.pl-bar,.pl-year,.pl-dot"), {
        y: -40, opacity: 0, duration: .3, stagger: .03, ease: M.easeIn
      });
      exit.to(pl, { yPercent: -100, duration: .6, ease: "expo.inOut" }, .2);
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

      var mx = window.innerWidth / 2, my = window.innerHeight / 2;
      var rx = mx, ry = my;
      var speed = 0.11;

      function lerpCursor() {
        rx += (mx - rx) * speed;
        ry += (my - ry) * speed;
        gsap.set(cursor, { x: mx, y: my });
        gsap.set(ring, { x: rx - mx, y: ry - my });
        requestAnimationFrame(lerpCursor);
      }
      requestAnimationFrame(lerpCursor);

      document.addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });

      function addCursorState(selector, stateClass, labelText) {
        document.querySelectorAll(selector).forEach(function (el) {
          el.addEventListener("mouseenter", function () {
            cursor.classList.add(stateClass);
            if (labelText && label) { label.textContent = labelText; cursor.classList.add("show-label"); }
          });
          el.addEventListener("mouseleave", function () { cursor.classList.remove(stateClass, "show-label"); });
        });
      }

      addCursorState("a, button, .btn, .chip, .acc-btn", "is-hover", "");
      addCursorState(".comp-card", "is-hover", "Detail");
      addCursorState(".card-loc", "is-hover", "Maps");
      addCursorState(".qr", "is-hover", "Scan");

      document.querySelectorAll(".btn:not(.is-off), .menu a.pill").forEach(function (el) {
        el.addEventListener("mouseenter", function () { cursor.classList.add("is-magnetic"); });
        el.addEventListener("mouseleave", function () { cursor.classList.remove("is-magnetic"); });
      });

      document.addEventListener("mouseleave", function () { gsap.to(cursor, { opacity: 0, duration: .3 }); });
      document.addEventListener("mouseenter", function () { gsap.to(cursor, { opacity: 1, duration: .3 }); });
    }


    /* ══════════════════════════════════════════════════════════
      03. THREE.JS HERO SCENE
      ══════════════════════════════════════════════════════════ */
    function initThreeScene() {
      if (!hasThree || REDUCED) return;

      var canvas = document.getElementById("heroCanvas");
      if (!canvas) return;
      var heroSection = document.querySelector(".hero");
      if (!heroSection) return;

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

      /* Animated secondary point light */
      var lDynamic = new THREE.PointLight(C.white, 1.0, 18);
      lDynamic.position.set(0, 0, 3);
      scene.add(lDynamic);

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
      function lineMat(color, opacity) {
        return new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: opacity || .3 });
      }

      var gFG = new THREE.Group();
      var gMG = new THREE.Group();
      var gBG = new THREE.Group();
      scene.add(gBG, gMG, gFG);

      var objects = [];

      /* ── Background ── */
      var bgIco = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.2, 1),
        wireMat(C.blue, .08)
      );
      bgIco.position.set(IS_DESKTOP ? 2.8 : 1.6, .3, -4);
      gBG.add(bgIco);
      objects.push({ mesh: bgIco, rotX: .002, rotY: .0035, floatAmp: .08, floatSpd: .55, phase: 0 });

      var bgSph = new THREE.Mesh(
        new THREE.SphereGeometry(1.6, 16, 12),
        wireMat(C.yellow, .06)
      );
      bgSph.position.set(IS_DESKTOP ? -4.2 : -2.8, -1.0, -5);
      gBG.add(bgSph);
      objects.push({ mesh: bgSph, rotX: .0015, rotY: .004, floatAmp: .07, floatSpd: .4, phase: 2 });

      /* Wireframe dodecahedron BG */
      if (!IS_MOBILE) {
        var bgDodec = new THREE.Mesh(
          new THREE.DodecahedronGeometry(1.4, 0),
          wireMat(C.green, .05)
        );
        bgDodec.position.set(0, 3.5, -6);
        gBG.add(bgDodec);
        objects.push({ mesh: bgDodec, rotX: .003, rotY: .002, floatAmp: .05, floatSpd: .3, phase: 5 });
      }

      /* ── Mid-ground ── */
      /* Torus knot — signature hero */
      var tkSeg = IS_MOBILE ? 80 : 160;
      var tkTube = IS_MOBILE ? 14 : 22;
      var tk = new THREE.Mesh(
        new THREE.TorusKnotGeometry(.88, .28, tkSeg, tkTube, 2, 3),
        mat(C.yellow, .62, .24, .88)
      );
      tk.position.set(IS_DESKTOP ? 2.8 : (IS_TABLET ? 2.0 : 1.6), .5, -1.4);
      gMG.add(tk);
      objects.push({ mesh: tk, rotX: .005, rotY: .008, floatAmp: .22, floatSpd: .85, phase: 0 });

      var tkW = new THREE.Mesh(
        new THREE.TorusKnotGeometry(.9, .29, tkSeg, tkTube, 2, 3),
        wireMat(C.yellow, .22)
      );
      tkW.position.copy(tk.position);
      gMG.add(tkW);

      /* Icosahedron accent */
      var ico = new THREE.Mesh(
        new THREE.IcosahedronGeometry(.78, 1),
        mat(C.blue, .72, .22, .78)
      );
      ico.position.set(IS_DESKTOP ? -3.4 : -2.4, 1.8, -1.0);
      gMG.add(ico);
      objects.push({ mesh: ico, rotX: .006, rotY: .005, floatAmp: .16, floatSpd: 1.0, phase: 1.4 });

      var icoW = new THREE.Mesh(
        new THREE.IcosahedronGeometry(.80, 1),
        wireMat(C.yellow, .18)
      );
      icoW.position.copy(ico.position);
      gMG.add(icoW);

      /* ── Foreground ── */
      var oct = new THREE.Mesh(
        new THREE.OctahedronGeometry(.58, 0),
        mat(0x1A5080, .82, .18, .72)
      );
      oct.position.set(IS_DESKTOP ? 3.6 : 2.6, -2.0, -.6);
      gFG.add(oct);
      objects.push({ mesh: oct, rotX: .01, rotY: .006, floatAmp: .13, floatSpd: .7, phase: 2.6 });

      var sph = new THREE.Mesh(
        new THREE.SphereGeometry(.44, IS_MOBILE ? 10 : 20, IS_MOBILE ? 10 : 20),
        mat(C.green, .52, .38, .7)
      );
      sph.position.set(IS_DESKTOP ? -2.2 : -1.6, -1.8, -.9);
      gFG.add(sph);
      objects.push({ mesh: sph, rotX: .003, rotY: .013, floatAmp: .11, floatSpd: 1.2, phase: .8 });

      if (!IS_MOBILE) {
        /* Torus ring */
        var tor = new THREE.Mesh(
          new THREE.TorusGeometry(.6, .15, 12, 56),
          mat(C.blue, .68, .22, .58)
        );
        tor.position.set(-3.8, -.7, -1.8);
        tor.rotation.x = Math.PI / 2.8;
        gFG.add(tor);
        objects.push({ mesh: tor, rotX: .007, rotY: .004, floatAmp: .09, floatSpd: .9, phase: 3.2 });

        /* Diamond octahedron */
        var dia = new THREE.Mesh(
          new THREE.OctahedronGeometry(.38, 0),
          mat(C.yellow, .9, .08, .85)
        );
        dia.position.set(IS_DESKTOP ? 4.2 : 3.0, 2.0, -.4);
        gFG.add(dia);
        objects.push({ mesh: dia, rotX: .012, rotY: .009, floatAmp: .15, floatSpd: 1.4, phase: 4.1 });

        /* Cone accent — new in v3 */
        var cone = new THREE.Mesh(
          new THREE.ConeGeometry(.32, .72, 5, 1),
          mat(C.green, .7, .3, .65)
        );
        cone.position.set(-1.0, 2.8, -.8);
        gFG.add(cone);
        objects.push({ mesh: cone, rotX: .008, rotY: .012, floatAmp: .18, floatSpd: 1.1, phase: 1.9 });

        /* Tetrahedron — new in v3 */
        var tetra = new THREE.Mesh(
          new THREE.TetrahedronGeometry(.42, 0),
          mat(0xC06000, .78, .2, .7)
        );
        tetra.position.set(1.6, -3.0, -.5);
        gFG.add(tetra);
        objects.push({ mesh: tetra, rotX: .015, rotY: .006, floatAmp: .12, floatSpd: 1.3, phase: 3.7 });
      }

      /* ── Particle system ── */
      var pCount = IS_MOBILE ? 80 : (IS_TABLET ? 160 : 300);
      var pPos = new Float32Array(pCount * 3);
      var pCol = new Float32Array(pCount * 3);
      var pSze = new Float32Array(pCount);
      var pPalette = [
        new THREE.Color(C.yellow),
        new THREE.Color(C.blue),
        new THREE.Color(C.green),
        new THREE.Color(0xffffff)
      ];
      for (var i = 0; i < pCount; i++) {
        pPos[i*3]   = (Math.random()-.5) * (IS_MOBILE ? 14 : 22);
        pPos[i*3+1] = (Math.random()-.5) * (IS_MOBILE ? 10 : 16);
        pPos[i*3+2] = (Math.random()-.5) * 9 - 1;
        var pc = pPalette[Math.floor(Math.random() * pPalette.length)];
        pCol[i*3] = pc.r; pCol[i*3+1] = pc.g; pCol[i*3+2] = pc.b;
        pSze[i] = IS_MOBILE ? .04 : (.045 + Math.random() * .05);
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

      /* ── Second particle ring (orbit trail) — desktop only ── */
      var pRing;
      if (!IS_MOBILE) {
        var ringCount = 60;
        var rPos = new Float32Array(ringCount * 3);
        for (var j = 0; j < ringCount; j++) {
          var angle = (j / ringCount) * Math.PI * 2;
          rPos[j*3]   = Math.cos(angle) * 3.5;
          rPos[j*3+1] = Math.sin(angle) * 3.5;
          rPos[j*3+2] = -2;
        }
        var rGeo = new THREE.BufferGeometry();
        rGeo.setAttribute("position", new THREE.BufferAttribute(rPos, 3));
        pRing = new THREE.Points(rGeo, new THREE.PointsMaterial({
          color: C.yellow, size: .045, transparent: true, opacity: 0, sizeAttenuation: true
        }));
        scene.add(pRing);
      }

      /* ── Init baseY/X ── */
      objects.forEach(function (o) {
        o.mesh.userData.bY = o.mesh.position.y;
        o.mesh.userData.bX = o.mesh.position.x;
        o.mesh.scale.setScalar(0);
      });
      tkW.scale.setScalar(0);
      icoW.scale.setScalar(0);

      /* ── Entrance ── */
      function enterScene() {
        var delay = .2;
        objects.forEach(function (o, idx) {
          gsap.to(o.mesh.scale, { x:1, y:1, z:1, duration:1.2, delay: delay + idx * .1, ease:"back.out(1.5)" });
        });
        gsap.to(tkW.scale,  { x:1, y:1, z:1, duration:1.2, delay: delay + .1,  ease:"back.out(1.5)" });
        gsap.to(icoW.scale, { x:1, y:1, z:1, duration:1.2, delay: delay + .22, ease:"back.out(1.5)" });
        gsap.to(pMat, { opacity: .75, duration: 2.5, delay: .4, ease: "power2.out" });
        if (pRing) gsap.to(pRing.material, { opacity: .4, duration: 2.0, delay: .9, ease: "power2.out" });
      }
      window._dtyf3dEnter = enterScene;

      /* ── Mouse ── */
      var mouse = { x: 0, y: 0 };
      var tMouse = { x: 0, y: 0 };
      var mouseVelocity = { x: 0, y: 0 };
      var lastMouse = { x: 0, y: 0 };
      if (!IS_MOBILE) {
        document.addEventListener("mousemove", function (e) {
          mouseVelocity.x = e.clientX - lastMouse.x;
          mouseVelocity.y = e.clientY - lastMouse.y;
          lastMouse.x = e.clientX;
          lastMouse.y = e.clientY;
          mouse.x =  (e.clientX / window.innerWidth  - .5) * 2;
          mouse.y = -(e.clientY / window.innerHeight - .5) * 2;
        }, { passive: true });
      }

      var scrollY = 0;
      window.addEventListener("scroll", function () { scrollY = window.pageYOffset; }, { passive: true });

      /* Scroll-driven transformations */
      if (hasST) {
        ST.create({
          trigger: "#about",
          start: "top bottom",
          end: "top top",
          scrub: 1.5,
          onUpdate: function (self) {
            var p = self.progress;
            tk.position.z   = -1.4 - p * 2.5;
            tk.material.opacity = .88 - p * .55;
            tkW.material.opacity = .22 - p * .22;
            if (ico) ico.material.opacity = .78 - p * .4;
          }
        });
      }

      /* ── Visibility observer ── */
      var visible = true;
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }, { threshold: 0 }).observe(heroSection);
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

        frame++;
        if (IS_MOBILE && frame % 2 !== 0) { renderer.render(scene, camera); return; }

        var t = clock.getElapsedTime();
        var sf = scrollY * .0010;

        tMouse.x += (mouse.x - tMouse.x) * .04;
        tMouse.y += (mouse.y - tMouse.y) * .04;

        /* Animate objects */
        objects.forEach(function (o) {
          var m = o.mesh;
          m.rotation.x += o.rotX;
          m.rotation.y += o.rotY;
          m.position.y = m.userData.bY + Math.sin(t * o.floatSpd + o.phase) * o.floatAmp - sf * .4;
          if (!IS_MOBILE) {
            /* Subtle velocity-based horizontal sway */
            var targetX = m.userData.bX + tMouse.x * .10 + mouseVelocity.x * .002;
            m.position.x += (targetX - m.position.x) * 0.05;
          }
        });

        /* Sync wireframes */
        tkW.position.copy(tk.position);
        tkW.rotation.copy(tk.rotation);
        icoW.position.copy(ico.position);
        icoW.rotation.copy(ico.rotation);

        /* Depth group parallax */
        gBG.position.y = -sf * .2;
        gMG.position.y = -sf * .35;
        gFG.position.y = -sf * .55;

        /* Dynamic lights orbit */
        lYellow.position.x = 5 + Math.sin(t * .4) * 2;
        lYellow.position.y = 6 + Math.cos(t * .3) * 1.5;
        lBlue.position.x   = -6 + Math.cos(t * .35) * 2.5;
        lBlue.intensity    = 1.8 + Math.sin(t * .6) * .4;
        lDynamic.position.x = Math.sin(t * .22) * 4;
        lDynamic.position.y = Math.cos(t * .18) * 3;
        lDynamic.intensity  = 0.6 + Math.sin(t * .9) * .4;

        /* Particles drift */
        pGroup.rotation.y = t * .022;
        pGroup.rotation.x = Math.sin(t * .016) * .07;

        /* Orbit ring rotation */
        if (pRing) {
          pRing.rotation.z = t * .18;
          pRing.rotation.x = Math.sin(t * .08) * .3;
          pRing.position.y = -sf * .3;
        }

        /* Camera sway with velocity influence */
        if (!IS_MOBILE) {
          camera.position.x += (tMouse.x * .22 - camera.position.x) * .05;
          camera.position.y += (tMouse.y * .16 - camera.position.y) * .05;
          camera.lookAt(0, 0, 0);
        }

        renderer.render(scene, camera);
      }
      animate();
    }


    /* ══════════════════════════════════════════════════════════
      04. ATMOSPHERE CANVAS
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
      for (var j = 0; j < 7; j++) {
        orbs.push({
          x: Math.random() * W2, y: Math.random() * H2,
          r: 160 + Math.random() * 240,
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
      05. HERO ENTRANCE
      ══════════════════════════════════════════════════════════ */
    function initHeroEntrance() {
      if (REDUCED) return;

      var hero = document.querySelector(".hero");
      if (!hero) return;

      var eyebrow   = hero.querySelector(".eyebrow");
      var t1El      = hero.querySelector(".hero-title .t1");
      var t2El      = hero.querySelector(".hero-title .t2");
      var t3El      = hero.querySelector(".hero-title .t3");
      var tag       = hero.querySelector(".tag");
      var lead      = hero.querySelector(".hero-copy .lead");
      var ctaBtns   = hero.querySelectorAll(".cta .btn");
      var countdown = hero.querySelector(".count");
      var heroArt   = hero.querySelector(".hero-art");
      var ring      = hero.querySelector(".ring");
      var bubs      = hero.querySelectorAll(".bub");
      var orbs      = hero.querySelectorAll(".orb");

      /* Kinetic typography on t2 */
      var t2Chars = [];
      if (t2El && t2El.hasAttribute("data-split")) {
        t2El.classList.add("split-ready");
        t2Chars = splitText(t2El, "chars");
      }

      var tl = gsap.timeline({ delay: .05 });

      if (orbs.length) {
        gsap.set(orbs, { opacity: 0, scale: .5 });
        tl.to(orbs, { opacity: 1, scale: 1, duration: 1.6, stagger: .2, ease: "power2.out" }, 0);
      }

      /* Hero art — dramatic scale + slide */
      if (heroArt) {
        gsap.set(heroArt, { opacity: 0, x: 70, scale: .85, rotateY: -12 });
        tl.to(heroArt, { opacity: 1, x: 0, scale: 1, rotateY: 0, duration: 1.4, ease: "expo.out" }, 0);
      }

      if (ring) {
        gsap.set(ring, { opacity: 0, scale: .4, rotation: -90 });
        tl.to(ring, { opacity: .85, scale: 1, rotation: 0, duration: 1.6, ease: "back.out(1.2)" }, .2);
      }

      /* Eyebrow — clip reveal */
      if (eyebrow) {
        gsap.set(eyebrow, { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" });
        tl.to(eyebrow, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: .75, ease: M.expo }, .3);
      }

      /* t1 "Daarut Tauhiid" — word slide up */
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

      /* t2 "Youth Festival" — char stagger with 3D flip */
      if (t2Chars.length) {
        gsap.set(t2Chars, { y: 56, opacity: 0, rotateX: -40, transformOrigin: "50% 50%" });
        tl.to(t2Chars, {
          y: 0, opacity: 1, rotateX: 0,
          duration: .72,
          stagger: { each: .036, from: "start" },
          ease: "back.out(1.3)"
        }, .52);
      } else if (t2El) {
        gsap.set(t2El, { opacity: 0, y: 32 });
        tl.to(t2El, { opacity: 1, y: 0, duration: .72, ease: M.expo }, .52);
      }

      /* t3 "2027" — outline stroke with scale + skew */
      if (t3El) {
        gsap.set(t3El, { opacity: 0, scaleX: .4, skewX: 14, transformOrigin: "0% 50%" });
        tl.to(t3El, { opacity: 1, scaleX: 1, skewX: 0, duration: .9, ease: "back.out(1.4)" }, .78);
      }

      /* Tagline badge — elastic bounce */
      if (tag) {
        gsap.set(tag, { opacity: 0, scale: .4, rotation: -20 });
        tl.to(tag, { opacity: 1, scale: 1, rotation: -2.5, duration: .9, ease: "back.out(2.5)" }, .9);
      }

      if (lead) {
        gsap.set(lead, { opacity: 0, y: 22, clipPath: "inset(0% 0% 100% 0%)" });
        tl.to(lead, { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", duration: .65, ease: M.ease }, 1.0);
      }

      if (ctaBtns.length) {
        gsap.set(ctaBtns, { opacity: 0, y: 28, scale: .88 });
        tl.to(ctaBtns, { opacity: 1, y: 0, scale: 1, duration: .7, stagger: .12, ease: "back.out(1.6)" }, 1.1);
      }

      if (countdown) {
        gsap.set(countdown, { opacity: 0, y: 32, scale: .92 });
        tl.to(countdown, { opacity: 1, y: 0, scale: 1, duration: .75, ease: M.ease }, 1.26);
      }

      if (bubs.length) {
        gsap.set(bubs, { opacity: 0, scale: 0, rotation: -180 });
        tl.to(bubs, { opacity: 1, scale: 1, rotation: 0, duration: .9, stagger: .1, ease: "back.out(2.4)" }, 1.0);
      }

      if (typeof window._dtyf3dEnter === "function") window._dtyf3dEnter();
    }


    /* ══════════════════════════════════════════════════════════
      06. KINETIC TYPOGRAPHY
      ══════════════════════════════════════════════════════════ */
    function initKineticTypography() {
      if (REDUCED || !hasST) return;

      /* About h2 — word clip reveal */
      var aboutH2 = document.querySelector("#about .about-title h2");
      if (aboutH2 && aboutH2.hasAttribute("data-split")) {
        aboutH2.classList.add("split-ready");
        var words = splitText(aboutH2, "words");
        if (words.length) {
          gsap.set(words, { y: "105%", opacity: 0, rotateX: 25 });
          gsap.to(words, {
            y: "0%", opacity: 1, rotateX: 0,
            duration: .8, stagger: .12,
            ease: M.expo,
            scrollTrigger: { trigger: aboutH2, start: "top 88%", toggleActions: "play none none none", once: true }
          });
        }

        /* HL underline expansion */
        var hlEl = aboutH2.querySelector(".hl");
        if (hlEl) {
          ST.create({
            trigger: hlEl, start: "top 90%", once: true,
            onEnter: function () {
              gsap.fromTo(hlEl,
                { backgroundSize: "0% 34%" },
                { backgroundSize: "100% 34%", duration: .9, ease: M.expo, delay: .5 }
              );
            }
          });
        }
      }

      /* Section headings — varied reveal directions */
      var headings = document.querySelectorAll(".sec-head h2");
      headings.forEach(function (h2, idx) {
        if (h2.closest("#about")) return;
        var fromProps, toProps;
        if (idx % 3 === 0) {
          fromProps = { clipPath: "inset(0% 0% 100% 0%)", y: 20, opacity: 0 };
          toProps   = { clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1, duration: .9, ease: M.expo };
        } else if (idx % 3 === 1) {
          fromProps = { clipPath: "inset(100% 0% 0% 0%)", y: -20, opacity: 0 };
          toProps   = { clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1, duration: .9, ease: M.expo };
        } else {
          fromProps = { x: -40, opacity: 0, skewX: 6 };
          toProps   = { x: 0, opacity: 1, skewX: 0, duration: .85, ease: M.expo };
        }
        gsap.fromTo(h2, fromProps, Object.assign({}, toProps, {
          scrollTrigger: { trigger: h2, start: "top 88%", toggleActions: "play none none none", once: true }
        }));
      });

      /* Kicker labels */
      document.querySelectorAll(".kicker").forEach(function (k) {
        gsap.from(k, {
          x: -24, opacity: 0, duration: .6, ease: M.ease,
          scrollTrigger: { trigger: k, start: "top 92%", toggleActions: "play none none none", once: true }
        });
      });

      /* Lead paragraphs in sec-head */
      document.querySelectorAll(".sec-head .lead").forEach(function (p) {
        gsap.from(p, {
          y: 20, opacity: 0, duration: .65, ease: M.ease,
          scrollTrigger: { trigger: p, start: "top 90%", toggleActions: "play none none none", once: true }
        });
      });
    }


    /* ══════════════════════════════════════════════════════════
      07. SCROLL STORYTELLING
      ══════════════════════════════════════════════════════════ */
    function initScrollStory() {
      if (!hasST || REDUCED) return;

      /* ── HERO orb parallax ── */
      var heroSec = document.querySelector(".hero");
      if (heroSec) {
        var o1 = heroSec.querySelector(".orb.o1");
        var o2 = heroSec.querySelector(".orb.o2");
        var o3 = heroSec.querySelector(".orb.o3");
        if (o1) gsap.to(o1, { y: -90, x: 30, ease: "none",  scrollTrigger: { trigger: heroSec, start: "top top", end: "bottom top", scrub: 1   } });
        if (o2) gsap.to(o2, { y:  65, x:-40, ease: "none",  scrollTrigger: { trigger: heroSec, start: "top top", end: "bottom top", scrub: 1.4 } });
        if (o3) gsap.to(o3, { y: -50, x: 22, ease: "none",  scrollTrigger: { trigger: heroSec, start: "top top", end: "bottom top", scrub: .9  } });
      }

      /* ── TICKER ── */
      var ticker = document.querySelector(".ticker");
      if (ticker) {
        gsap.from(ticker, {
          scaleX: .9, opacity: 0, duration: .75, ease: M.ease,
          scrollTrigger: { trigger: ticker, start: "top 94%", toggleActions: "play none none none", once: true }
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

        /* Ghost word parallax — enhanced */
        if (ghost) {
          gsap.to(ghost, {
            x: "-18%", y: 40, rotation: -3,
            ease: "none",
            scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 1 }
          });
        }

        if (titleDiv) ownRv("#about .about-title.rv");

        /* Lead text paragraphs — staggered lines */
        if (leadDiv) {
          ownRv("#about .about-lead.rv");
          var ps = leadDiv.querySelectorAll("p");
          gsap.from(ps, {
            y: 32, opacity: 0, clipPath: "inset(0% 0% 100% 0%)", duration: .75, stagger: .16, ease: M.ease,
            scrollTrigger: { trigger: leadDiv, start: "top 86%", toggleActions: "play none none none", once: true }
          });
          gsap.to(ps, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: .75, stagger: .16, ease: M.ease,
            scrollTrigger: { trigger: leadDiv, start: "top 86%", toggleActions: "play none none none", once: true }
          });
        }

        /* Values — stagger with number pop + border sweep */
        if (vals.length) {
          ownRv("#about .values li.rv");
          gsap.from(vals, {
            y: 55, opacity: 0, scale: .92, duration: .8, stagger: .15, ease: "back.out(1.2)",
            scrollTrigger: { trigger: sec.querySelector(".values"), start: "top 83%", toggleActions: "play none none none", once: true }
          });
          vals.forEach(function (v) {
            var num = v.querySelector(".vnum");
            if (num) {
              gsap.from(num, {
                scale: 2.4, opacity: 0, rotation: -15, duration: .7, ease: "back.out(2.5)",
                scrollTrigger: { trigger: v, start: "top 86%", toggleActions: "play none none none", once: true }
              });
            }
            var h3 = v.querySelector("h3");
            if (h3) {
              gsap.from(h3, {
                x: -18, opacity: 0, duration: .6, delay: .08, ease: M.expo,
                scrollTrigger: { trigger: v, start: "top 86%", toggleActions: "play none none none", once: true }
              });
            }
          });

          /* Animated border line sweep across values grid top */
          var valuesEl = sec.querySelector(".values");
          if (valuesEl) {
            ST.create({
              trigger: valuesEl, start: "top 85%", once: true,
              onEnter: function () { valuesEl.classList.add("animated-in"); }
            });
          }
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
          gsap.from(head, { y: 36, opacity: 0, duration: .8, ease: M.ease,
            scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
          });
        }

        /* Facts — cinematic card flips */
        if (facts.length) {
          ownRv("#acara .facts.rv");
          facts.forEach(function (fact, fi) {
            gsap.from(fact, {
              y: 50 + fi * 10, opacity: 0, scale: .88, rotateX: 15,
              transformPerspective: 800,
              duration: .75, delay: fi * .1, ease: "back.out(1.3)",
              scrollTrigger: {
                trigger: fact, start: "top 87%", toggleActions: "play none none none", once: true,
                onEnter: function () { fact.classList.add("in-view"); }
              }
            });
          });
        }
      })();

      /* ── COMPETITIONS ── */
      (function () {
        var sec = document.getElementById("lomba");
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

        var filters = document.getElementById("filters");
        if (filters) {
          gsap.from(filters, {
            y: 24, opacity: 0, scale: .97, duration: .65, ease: M.ease,
            scrollTrigger: { trigger: filters, start: "top 90%", toggleActions: "play none none none", once: true }
          });
        }
        var catFilters = document.getElementById("catFilters");
        if (catFilters) {
          gsap.from(catFilters, {
            y: 18, opacity: 0, duration: .55, delay: .08, ease: M.ease,
            scrollTrigger: { trigger: catFilters, start: "top 90%", toggleActions: "play none none none", once: true }
          });
        }
      })();

      /* ── LOCATION ── */
      (function () {
        var sec = document.getElementById("lokasi");
        if (!sec) return;

        var head  = sec.querySelector(".sec-head");
        var cards = sec.querySelectorAll(".card-loc");

        if (head) {
          ownRv("#lokasi .sec-head.rv");
          gsap.from(head, { y: 32, opacity: 0, duration: .78, ease: M.ease,
            scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
          });
        }

        if (cards.length) {
          ownRv("#lokasi .card-loc.rv");
          cards.forEach(function (card, ci) {
            /* Clip-path cinematic reveal */
            gsap.from(card, {
              clipPath: ci === 0 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)",
              opacity: 0, scale: .96, duration: 1.0,
              ease: "expo.out",
              scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none", once: true }
            });
            /* Map iframe parallax */
            var map = card.querySelector(".map");
            if (map) {
              gsap.to(map, {
                y: -26, ease: "none",
                scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1.3 }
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
          gsap.from(head, { y: 32, opacity: 0, duration: .78, ease: M.ease,
            scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
          });
        }

        /* Steps — sequential cinematic reveal with connector pulse */
        if (steps.length) {
          ownRv("#daftar .steps.rv");
          steps.forEach(function (step, si) {
            gsap.from(step, {
              y: 36, opacity: 0, scale: .92, duration: .65, delay: si * .18,
              ease: "back.out(1.4)",
              scrollTrigger: { trigger: step.parentElement || sec, start: "top 83%", toggleActions: "play none none none", once: true }
            });
            /* Number pop */
            var num = step.querySelector("span");
            if (num) {
              gsap.from(num, {
                scale: 2.0, opacity: 0, rotation: 20, duration: .6, delay: si * .18 + .15,
                ease: "back.out(3)",
                scrollTrigger: { trigger: step.parentElement || sec, start: "top 83%", toggleActions: "play none none none", once: true }
              });
            }
          });
        }

        if (regLeft) {
          ownRv("#daftar .reg-grid > div:first-child");
          var reqItems = regLeft.querySelectorAll("li");
          gsap.from(regLeft.querySelector(".reg-sub") || regLeft, {
            x: -30, opacity: 0, duration: .7, ease: M.ease,
            scrollTrigger: { trigger: regLeft, start: "top 86%", toggleActions: "play none none none", once: true }
          });
          if (reqItems.length) {
            gsap.from(reqItems, {
              x: -24, opacity: 0, duration: .55, stagger: .07, delay: .2, ease: M.ease,
              scrollTrigger: { trigger: regLeft, start: "top 86%", toggleActions: "play none none none", once: true }
            });
          }
        }

        /* QR card — cinematic spin + scale */
        if (qrWrap) {
          ownRv("#daftar .qr-wrapper.rv");
          var qrEl = qrWrap.querySelector(".qr");
          if (qrEl) {
            gsap.from(qrEl, {
              scale: .3, opacity: 0, rotation: -40, transformOrigin: "center center",
              duration: 1.2, ease: "back.out(1.6)",
              scrollTrigger: { trigger: qrWrap, start: "top 85%", toggleActions: "play none none none", once: true }
            });
            /* QR scan line animation after reveal */
            if (!REDUCED) {
              ST.create({
                trigger: qrWrap, start: "top 85%", once: true,
                onEnter: function () {
                  setTimeout(function () {
                    var scanEl = qrEl.querySelector(".qr-scan");
                    if (!scanEl) {
                      scanEl = document.createElement("div");
                      scanEl.className = "qr-scan";
                      scanEl.setAttribute("aria-hidden", "true");
                      qrEl.appendChild(scanEl);
                    }
                    gsap.fromTo(scanEl,
                      { top: "10%", opacity: .8 },
                      { top: "90%", opacity: .4, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: 5,
                        onComplete: function () { if (scanEl.parentNode) scanEl.parentNode.removeChild(scanEl); }
                      }
                    );
                  }, 1200);
                }
              });
            }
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
            x: -40, opacity: 0, skewX: 4, duration: .8, ease: M.ease,
            scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
          });
        }

        if (accList) {
          ownRv("#faq .acc.rv");
          function animateFaqItems() {
            var items = accList.querySelectorAll(".acc-item");
            if (!items.length) return;
            gsap.from(items, {
              y: 28, opacity: 0, duration: .6, stagger: .09, ease: M.ease,
              scrollTrigger: { trigger: accList, start: "top 87%", toggleActions: "play none none none", once: true }
            });
            /* Icon entrance */
            items.forEach(function (item) {
              var icon = item.querySelector(".acc-icon");
              if (icon) {
                gsap.from(icon, { rotation: -90, opacity: 0, scale: 0, duration: .5, ease: "back.out(2)" });
              }
            });
          }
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
          gsap.from(head, { y: 30, opacity: 0, duration: .75, ease: M.ease,
            scrollTrigger: { trigger: head, start: "top 86%", toggleActions: "play none none none", once: true }
          });
        }

        /* Contact list items — staggered from left */
        if (cList) {
          ownRv("#kontak .contact-list.rv");
          function animateContactList() {
            var items = cList.querySelectorAll("li");
            if (!items.length) return;
            gsap.from(items, {
              x: -36, opacity: 0, duration: .6, stagger: .1, ease: M.ease,
              scrollTrigger: { trigger: cList, start: "top 86%", toggleActions: "play none none none", once: true }
            });
          }
          if (cList.children.length) animateContactList();
          else {
            var cObs = new MutationObserver(function () {
              if (cList.children.length) { cObs.disconnect(); animateContactList(); }
            });
            cObs.observe(cList, { childList: true });
          }
        }

        if (right) {
          ownRv("#kontak .contact-grid .rv:last-child");
          var mailEl = right.querySelector(".mail");
          var socialsEl = right.querySelector(".socials");
          gsap.from(right.querySelector(".contact-mail-label") || right, {
            x: 36, opacity: 0, duration: .7, ease: M.ease,
            scrollTrigger: { trigger: right, start: "top 86%", toggleActions: "play none none none", once: true }
          });
          if (mailEl) {
            gsap.from(mailEl, {
              clipPath: "inset(0% 100% 0% 0%)", opacity: 0, duration: .9, delay: .15, ease: M.expo,
              scrollTrigger: { trigger: right, start: "top 86%", toggleActions: "play none none none", once: true }
            });
          }
          if (socialsEl) {
            var socialLinks = socialsEl.querySelectorAll("a");
            gsap.from(socialLinks, {
              y: 18, opacity: 0, scale: .8, duration: .5, stagger: .08, delay: .3, ease: "back.out(2)",
              scrollTrigger: { trigger: right, start: "top 86%", toggleActions: "play none none none", once: true }
            });
          }
        }
      })();
    }


    /* ══════════════════════════════════════════════════════════
      08. CARD 3D TILT + SPOTLIGHT
      ══════════════════════════════════════════════════════════ */
    function initCardTilt() {
      if (IS_MOBILE || REDUCED) return;

      function attachTilt(card, maxAngle, liftY) {
        var maxA = maxAngle || 7;
        var lift = liftY || 6;

        var spot = document.createElement("div");
        spot.className = "card-spotlight";
        spot.setAttribute("aria-hidden", "true");
        card.appendChild(spot);

        var rect;
        var entered = false;

        card.addEventListener("mouseenter", function () {
          entered = true;
          rect = card.getBoundingClientRect();
          gsap.to(card, { y: -lift, duration: .28, ease: "power2.out", overwrite: "auto" });
        });

        card.addEventListener("mousemove", function (e) {
          if (!entered) return;
          if (!rect) rect = card.getBoundingClientRect();
          var cx = rect.left + rect.width  / 2;
          var cy = rect.top  + rect.height / 2;
          var rx = ((e.clientY - cy) / (rect.height / 2)) * maxA;
          var ry = -((e.clientX - cx) / (rect.width  / 2)) * maxA;
          gsap.to(card, {
            rotateX: rx, rotateY: ry,
            transformPerspective: 800,
            duration: .32, ease: "power1.out", overwrite: "auto"
          });
          var px = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
          var py = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
          spot.style.background = "radial-gradient(240px circle at " + px + "% " + py + "%, rgba(248,171,0,.18) 0%, transparent 70%)";
          spot.style.opacity = "1";
        });

        card.addEventListener("mouseleave", function () {
          entered = false;
          gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: .65, ease: "elastic.out(1,.55)", overwrite: "auto" });
          spot.style.opacity = "0";
          spot.style.background = "";
        });
      }

      /* Comp cards — delegated, re-scanned on grid change */
      var compGrid = document.getElementById("compGrid");
      if (compGrid) {
        function setupCompCards() {
          compGrid.querySelectorAll(".comp-card:not([data-tilt])").forEach(function (c) {
            c.setAttribute("data-tilt", "1");
            attachTilt(c, 8, 7);
          });
        }
        setupCompCards();
        new MutationObserver(setupCompCards).observe(compGrid, { childList: true });
      }

      /* Location cards */
      document.querySelectorAll(".card-loc").forEach(function (c) { attachTilt(c, 5, 5); });

      /* Fact cards */
      document.querySelectorAll(".fact").forEach(function (c) { attachTilt(c, 4, 4); });
    }


    /* ══════════════════════════════════════════════════════════
      09. MAGNETIC BUTTONS
      ══════════════════════════════════════════════════════════ */
    function initMagneticButtons() {
      if (IS_MOBILE || REDUCED || !FINE) return;

      function attachMagnetic(btn, strength) {
        var s = strength || 0.38;
        var rect;

        btn.addEventListener("mouseenter", function () { rect = btn.getBoundingClientRect(); });
        btn.addEventListener("mousemove", function (e) {
          if (!rect) rect = btn.getBoundingClientRect();
          var cx = rect.left + rect.width  / 2;
          var cy = rect.top  + rect.height / 2;
          gsap.to(btn, { x: (e.clientX - cx) * s, y: (e.clientY - cy) * s, duration: .35, ease: "power1.out", overwrite: "auto" });
        });
        btn.addEventListener("mouseleave", function () {
          gsap.to(btn, { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.5)", overwrite: "auto" });
        });
      }

      document.querySelectorAll(".cta .btn, .hero-copy .btn").forEach(function (btn) { attachMagnetic(btn, 0.38); });
      document.querySelectorAll(".menu a.pill").forEach(function (btn) { attachMagnetic(btn, 0.25); });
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
            { x: "-120%", opacity: .75 },
            { x: "130%", opacity: 0, duration: .55, ease: "power2.out" }
          );
        });

        if (!REDUCED) {
          btn.addEventListener("click", function (e) {
            var r   = btn.getBoundingClientRect();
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
          gsap.fromTo(chip, { scale: .86 }, { scale: 1, duration: .42, ease: "back.out(2.8)" });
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
            gsap.to(qr, { rotateX: rx, rotateY: ry, transformPerspective: 600, duration: .3, ease: "power1.out", overwrite: "auto" });
          });
          qr.addEventListener("mouseleave", function () {
            gsap.to(qr, { rotateX: 0, rotateY: 0, rotation: 2, duration: .65, ease: "elastic.out(1,.5)", overwrite: "auto" });
          });
        }
      }

      /* ── Social icons ── */
      var socialsEl = document.getElementById("socials");
      if (socialsEl) {
        socialsEl.querySelectorAll("a").forEach(function (link) {
          link.addEventListener("mouseenter", function () {
            gsap.to(link, { y: -6, scale: 1.12, rotation: -4, duration: .22, ease: "back.out(2.5)" });
          });
          link.addEventListener("mouseleave", function () {
            gsap.to(link, { y: 0, scale: 1, rotation: 0, duration: .3, ease: M.ease });
          });
        });
      }

      /* ── Contact list items — slide right on hover ── */
      if (!IS_MOBILE) {
        var cList = document.getElementById("contactList");
        if (cList) {
          cList.addEventListener("mouseenter", function (e) {
            var li = e.target.closest("li");
            if (!li) return;
            gsap.to(li, { x: 8, duration: .22, ease: "power2.out" });
          }, true);
          cList.addEventListener("mouseleave", function (e) {
            var li = e.target.closest("li");
            if (!li) return;
            gsap.to(li, { x: 0, duration: .3, ease: M.ease });
          }, true);
        }
      }

      /* ── FAQ accordion — smooth with GSAP ── */
      var faqList = document.getElementById("faqList");
      if (faqList) {
        faqList.addEventListener("click", function (e) {
          var btn = e.target.closest(".acc-btn");
          if (!btn || REDUCED) return;
          var item   = btn.closest(".acc-item");
          var isOpen = item.classList.contains("open");
          var icon   = btn.querySelector(".acc-btn-icon");
          /* Animate the + icon */
          if (icon) {
            gsap.to(icon, { rotation: isOpen ? 0 : 45, duration: .3, ease: "back.out(1.5)" });
          }
        });
      }

      /* ── Navigation link hover shimmer ── */
      if (!IS_MOBILE && FINE) {
        document.querySelectorAll(".menu a:not(.pill)").forEach(function (a) {
          a.addEventListener("mouseenter", function () {
            gsap.fromTo(a, { backgroundSize: "0% 2px" }, { backgroundSize: "55% 2px", duration: .22, ease: M.ease });
          });
        });
      }

      /* ── Chip filter smooth re-render ── */
      if (hasST) {
        [document.getElementById("filters"), document.getElementById("catFilters")].forEach(function (wrap) {
          if (!wrap) return;
          wrap.addEventListener("click", function () {
            setTimeout(function () {
              var compGrid = document.getElementById("compGrid");
              if (compGrid) {
                gsap.from(compGrid.querySelectorAll(".comp-card"), {
                  y: 24, opacity: 0, scale: .95, duration: .45, stagger: .04, ease: "back.out(1.3)"
                });
              }
              ST.refresh();
            }, 60);
          });
        });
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

      /* Active nav indicator — CSS handles it via .menu a.on::after */
    }


    /* ══════════════════════════════════════════════════════════
      12. SECTION BACKGROUND TRANSITIONS
      ══════════════════════════════════════════════════════════ */
    function initSectionTransitions() {
      if (!hasST || REDUCED || IS_MOBILE) return;

      /* Event section — moving radial light */
      var eventSec = document.getElementById("acara");
      if (eventSec) {
        gsap.to(eventSec, {
          backgroundPosition: "120% 50%, 0% 100%",
          ease: "none",
          scrollTrigger: { trigger: eventSec, start: "top bottom", end: "bottom top", scrub: 1 }
        });
      }

      /* About — ghost parallax enhanced */
      var aboutSec = document.getElementById("about");
      if (aboutSec) {
        gsap.to(aboutSec.querySelector(".ghost-word"), {
          opacity: .04,
          ease: "none",
          scrollTrigger: {
            trigger: aboutSec,
            start: "top center",
            end: "bottom center",
            scrub: .5
          }
        });
      }

      /* Competition dot-grid shift */
      var compSec = document.getElementById("lomba");
      if (compSec) {
        gsap.to(compSec, {
          backgroundPosition: "44px 44px",
          ease: "none",
          scrollTrigger: { trigger: compSec, start: "top bottom", end: "bottom top", scrub: 1.5 }
        });
      }
    }


    /* ══════════════════════════════════════════════════════════
      13. NUMBER COUNTERS
      ══════════════════════════════════════════════════════════ */
    function initCounters() {
      if (REDUCED || !hasST) return;

      /* Count up competition number if visible */
      var compCount = document.getElementById("compCount");
      if (compCount) {
        ST.create({
          trigger: compCount,
          start: "top 90%",
          once: true,
          onEnter: function () {
            var text = compCount.textContent;
            var match = text.match(/^(\d+)/);
            if (!match) return;
            var target = parseInt(match[1], 10);
            var obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 1.0,
              ease: "power2.out",
              onUpdate: function () {
                compCount.textContent = text.replace(/^\d+/, Math.round(obj.val));
              }
            });
          }
        });
      }
    }


    /* ══════════════════════════════════════════════════════════
      14. COMPETITION CARD ANIMATION (dynamic re-render)
      ══════════════════════════════════════════════════════════ */
    function initCompGridAnimations() {
      if (REDUCED) return;

      var compGrid = document.getElementById("compGrid");
      if (!compGrid) return;

      /* Animate initial render */
      function animateCards() {
        var cards = compGrid.querySelectorAll(".comp-card:not([data-animated])");
        if (!cards.length) return;
        cards.forEach(function (c) { c.setAttribute("data-animated", "1"); });

        if (REDUCED) return;

        gsap.from(cards, {
          y: 36, opacity: 0, scale: .92, duration: .55, stagger: .045, ease: "back.out(1.2)"
        });

        /* Shimmer pass on each card after entrance */
        cards.forEach(function (card, ci) {
          setTimeout(function () {
            card.classList.add("comp-card-shimmer");
            setTimeout(function () { card.classList.remove("comp-card-shimmer"); }, 800);
          }, ci * 50 + 350);
        });
      }

      /* Watch for mutations (filter changes) */
      new MutationObserver(function () {
        /* Clear animated flags so new cards animate */
        compGrid.querySelectorAll(".comp-card").forEach(function (c) { c.removeAttribute("data-animated"); });
        setTimeout(animateCards, 10);
      }).observe(compGrid, { childList: true });

      /* Handle initial population */
      if (compGrid.children.length) animateCards();
      else {
        var io = new MutationObserver(function () {
          if (compGrid.children.length) { io.disconnect(); animateCards(); }
        });
        io.observe(compGrid, { childList: true });
      }
    }


    /* ══════════════════════════════════════════════════════════
      15. FOOTER CINEMATIC CLOSE
      ══════════════════════════════════════════════════════════ */
    function initFooterCinematic() {
      if (!hasST || REDUCED) return;

      var foot = document.querySelector("footer");
      if (!foot) return;

      /* Large brand text parallax */
      var brand = foot.querySelector(".foot-brand");
      if (brand && IS_DESKTOP) {
        gsap.from(brand, {
          y: 40, opacity: 0, scale: .96, duration: .9, ease: M.ease,
          scrollTrigger: { trigger: foot, start: "top 90%", toggleActions: "play none none none", once: true }
        });
        /* Inner parallax shift */
        gsap.to(brand, {
          y: -20, ease: "none",
          scrollTrigger: { trigger: foot, start: "top bottom", end: "bottom top", scrub: .8 }
        });
      }

      /* Navigation columns stagger */
      var cols = foot.querySelectorAll(".foot-grid > *:not(.foot-brand)");
      gsap.from(cols, {
        y: 42, opacity: 0, duration: .7, stagger: .14, ease: M.ease,
        scrollTrigger: { trigger: foot, start: "top 90%", toggleActions: "play none none none", once: true }
      });

      /* Footer links — hover glow */
      if (!IS_MOBILE && FINE) {
        foot.querySelectorAll("a").forEach(function (a) {
          a.addEventListener("mouseenter", function () {
            gsap.to(a, { x: 4, duration: .2, ease: "power2.out" });
          });
          a.addEventListener("mouseleave", function () {
            gsap.to(a, { x: 0, duration: .28, ease: M.ease });
          });
        });
      }

      /* Copyright line */
      var copy = foot.querySelector(".copy");
      if (copy) {
        gsap.from(copy, {
          y: 18, opacity: 0, clipPath: "inset(0% 50% 0% 50%)",
          duration: .7, ease: M.expo,
          scrollTrigger: { trigger: copy, start: "top 96%", toggleActions: "play none none none", once: true }
        });
        gsap.to(copy, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: .7, ease: M.expo,
          scrollTrigger: { trigger: copy, start: "top 96%", toggleActions: "play none none none", once: true }
        });
      }

      /* Animated footer accent bar */
      var footBar = document.createElement("div");
      footBar.className = "foot-accent-bar";
      footBar.setAttribute("aria-hidden", "true");
      foot.prepend(footBar);
      gsap.from(footBar, {
        scaleX: 0, transformOrigin: "0% 50%",
        duration: 1.2, ease: M.expo,
        scrollTrigger: { trigger: foot, start: "top 95%", toggleActions: "play none none none", once: true }
      });
    }


    /* ══════════════════════════════════════════════════════════
      16. CLEANUP & REFRESH
      ══════════════════════════════════════════════════════════ */
    function initCleanup() {
      var compGrid = document.getElementById("compGrid");
      if (compGrid && hasST) {
        new MutationObserver(function () { ST.refresh(); }).observe(compGrid, { childList: true });
      }

      var resizeTimer;
      window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          if (hasST) ST.refresh();
        }, 250);
      });
    }


    /* ══════════════════════════════════════════════════════════
      BOOT
      ══════════════════════════════════════════════════════════ */

    initCursor();
    initThreeScene();
    initAtmosphere();
    initNavbar();
    initMicroInteractions();
    initCardTilt();
    initMagneticButtons();
    initCompGridAnimations();
    initCleanup();

    if (!REDUCED && hasST) {
      initKineticTypography();
      initScrollStory();
      initSectionTransitions();
      initCounters();
      initFooterCinematic();
    }

    onPreloaderComplete = function () {
      initHeroEntrance();
    };
    initPreloader();

  })();
