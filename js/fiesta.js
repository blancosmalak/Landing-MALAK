/* Portada: estrellas fugaces de vez en cuando y fuegos artificiales de Año Nuevo.
   Ligero: un solo canvas, pocas partículas, se pausa fuera de pantalla y respeta "reducir movimiento". */
(function () {
  var hero = document.querySelector(".hero-navidad-elegante");
  if (!hero || !window.requestAnimationFrame) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function start() {
    var cv = document.createElement("canvas");
    cv.className = "hero-fiesta";
    cv.setAttribute("aria-hidden", "true");
    hero.insertBefore(cv, hero.firstChild);
    var ctx = cv.getContext("2d");
    if (!ctx) return;

    var W = 0, H = 0, dpr = 1, running = false, visible = true, last = 0;
    var stars = [], sparks = [], nextStar = 1.2, nextBurst = 0.8;
    var COLORS = ["#f6e7a8", "#ffffff", "#d9d48a", "#f3c6a0", "#bfe3d6"];
    var mobile = window.innerWidth < 700;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mobile = W < 700;
    }
    function rnd(a, b) { return a + Math.random() * (b - a); }

    function addStar() {
      var fromLeft = Math.random() < .5;
      var sp = rnd(520, 760);
      var ang = rnd(.32, .5);
      stars.push({ x: fromLeft ? rnd(-40, W * .35) : rnd(W * .65, W + 40), y: rnd(-20, H * .25),
        vx: (fromLeft ? 1 : -1) * Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0, max: rnd(.9, 1.3) });
    }
    // Los fuegos salen a los lados para no tapar el texto del centro.
    function addBurst() {
      var side = Math.random() < .5;
      var x = side ? rnd(W * .04, W * .22) : rnd(W * .78, W * .96);
      if (mobile) x = side ? rnd(W * .06, W * .3) : rnd(W * .7, W * .94);
      var y = rnd(H * .1, mobile ? H * .22 : H * .4);
      var col = COLORS[(Math.random() * COLORS.length) | 0];
      var n = mobile ? 26 : 40;
      for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2 + rnd(-.08, .08), v = rnd(70, mobile ? 120 : 160);
        sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: rnd(1.1, 1.7), c: col });
      }
    }

    function frame(t) {
      if (!running) return;
      var dt = Math.min((t - (last || t)) / 1000, .05); last = t;
      ctx.clearRect(0, 0, W, H);

      nextStar -= dt; nextBurst -= dt;
      if (nextStar <= 0) { addStar(); nextStar = rnd(2.5, 5.5); }
      if (nextBurst <= 0) { addBurst(); nextBurst = rnd(1.6, 3.2); }

      ctx.lineCap = "round";
      for (var i = stars.length - 1; i >= 0; i--) {
        var s = stars[i]; s.life += dt; s.x += s.vx * dt; s.y += s.vy * dt;
        var k = 1 - s.life / s.max;
        if (k <= 0) { stars.splice(i, 1); continue; }
        var tx = s.x - s.vx * .14, ty = s.y - s.vy * .14;
        var g = ctx.createLinearGradient(s.x, s.y, tx, ty);
        g.addColorStop(0, "rgba(255,250,225," + (.95 * k) + ")");
        g.addColorStop(1, "rgba(255,250,225,0)");
        ctx.strokeStyle = g; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tx, ty); ctx.stroke();
      }

      for (var j = sparks.length - 1; j >= 0; j--) {
        var p = sparks[j]; p.life += dt;
        var q = 1 - p.life / p.max;
        if (q <= 0) { sparks.splice(j, 1); continue; }
        p.vx *= (1 - 1.6 * dt); p.vy = p.vy * (1 - 1.6 * dt) + 38 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        ctx.globalAlpha = q * q;
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }

    function setRun() {
      var go = visible && !document.hidden;
      if (go && !running) { running = true; last = 0; requestAnimationFrame(frame); }
      else if (!go) { running = false; ctx.clearRect(0, 0, W, H); stars.length = 0; sparks.length = 0; }
    }

    size();
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", setRun);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; setRun(); }).observe(hero);
    }
    setRun();
  }

  // Arranca cuando la página ya cargó, para no frenar la carga.
  function later() { (window.requestIdleCallback || function (f) { setTimeout(f, 300); })(start); }
  if (document.readyState === "complete") later(); else window.addEventListener("load", later);
})();
