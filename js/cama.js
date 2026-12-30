/* Cama que se arma al bajar: cada capa cae en su lugar según el avance del scroll. */
(function () {
  var sec = document.getElementById("arma-tu-cama");
  if (!sec) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var layers = [].slice.call(sec.querySelectorAll(".cm-layer"));
  var items = [].slice.call(sec.querySelectorAll(".cama-steps li"));
  var inserto = sec.querySelector(".cm-inserto");
  var funda = sec.querySelector(".cm-funda");
  // Tramos del avance (0 a 1) para cada capa. La 3 tiene dos tiempos: el inserto entra y luego cae.
  var W = [[0, .08], [.08, .19], [.19, .3], [.3, .52], [.52, .63], [.63, .74], [.74, .84], [.84, .94]];
  var LIFT = [50, 120, 130, 150, 110, 100, 90, 90];

  sec.classList.add("anim");
  var ticking = false;

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }

  function draw() {
    ticking = false;
    var r = sec.getBoundingClientRect();
    var span = r.height - window.innerHeight;
    var p = span > 0 ? clamp(-r.top / span) : 1;
    var now = 0;

    for (var i = 0; i < layers.length; i++) {
      var a = W[i][0], b = W[i][1], t;
      var el = layers[i];
      if (i === 3) {
        // Primera mitad: el inserto entra en la funda (en el aire). Segunda mitad: el duvet cae.
        var m = a + (b - a) * .55;
        var tin = ease(clamp((p - a) / (m - a)));
        t = ease(clamp((p - m) / (b - m)));
        inserto.setAttribute("transform", "translate(" + (-(1 - tin) * 470).toFixed(1) + " 0)");
        funda.setAttribute("fill-opacity", (0.55 + 0.45 * tin).toFixed(2));
        el.style.opacity = clamp((p - a) / ((m - a) * .3)).toFixed(3);
      } else {
        t = ease(clamp((p - a) / (b - a)));
        el.style.opacity = clamp(t * 2.5).toFixed(3);
      }
      el.setAttribute("transform", "translate(0 " + (-(1 - t) * LIFT[i]).toFixed(1) + ")");
      if (p >= a) now = i;
      items[i].classList.toggle("on", p >= a + (b - a) * .5);
    }
    items.forEach(function (li, i) { li.classList.toggle("now", i === now && p < .97); });
    sec.classList.toggle("done", p > .05);
  }

  function req() { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }
  window.addEventListener("scroll", req, { passive: true });
  window.addEventListener("resize", req);
  draw();
})();
