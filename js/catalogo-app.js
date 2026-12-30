/* ==================================================
   CATÁLOGO MALAK · INTERACCIÓN
   Menú, buscador, filtros, selector de medida y color,
   hoja de detalle y lista de cotización por WhatsApp.
   La lista se guarda en el navegador y se comparte
   entre todas las páginas del catálogo.
================================================== */
(() => {
  const D = window.MALAK_DATA, R = window.MALAK_RENDER;
  if (!D || !R) return;
  const { esc, src, fill } = R;
  const $ = id => document.getElementById(id);
  const pageId = document.body.dataset.page;
  const page = D.pages[pageId] || null;
  const WA = `https://wa.me/${D.wa}?text=`;
  const KEY = "malak-cotizacion";
  const baseMsg = page
    ? `Hola, me interesa cotizar ${page.name.toLowerCase()} de MALAK. ¿Me podrían compartir disponibilidad y precios, por favor?`
    : "Hola, me interesa cotizar blancos con MALAK. ¿Me podrían compartir disponibilidad y precios, por favor?";

  /* ---------- Menú en celular ---------- */
  const menuBtn = document.querySelector(".menu-btn"), nav = $("mkNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }
  const here = document.querySelector('.catnav a[aria-current]');
  if (here) { const sc = here.parentElement; sc.scrollLeft = here.offsetLeft - (sc.clientWidth - here.offsetWidth) / 2; }

  /* ---------- Lista de cotización ---------- */
  let quote = [];
  try { quote = JSON.parse(localStorage.getItem(KEY) || "[]").filter(x => x && x.k && x.n); } catch (e) { quote = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(quote)); } catch (e) {} };

  const ONE = { piezas: "pieza", juegos: "juego", pares: "par" };
  const unit = it => it.q === 1 ? (ONE[it.u] || it.u || "") : (it.u || "");
  function msg() {
    if (!quote.length) return baseMsg;
    return "Hola, quiero cotizar con MALAK:\n" +
      quote.map(it => `• ${it.n}${it.det ? " · " + it.det : ""} × ${it.q} ${unit(it)}`.trim()).join("\n") +
      "\n¿Me comparten precio y disponibilidad?";
  }

  function renderQuote() {
    const n = quote.reduce((a, b) => a + b.q, 0);
    $("qbar").hidden = !quote.length;
    $("qtxt").textContent = `${quote.length} ${quote.length === 1 ? "producto" : "productos"} · ${n} ${n === 1 ? "pieza" : "piezas"}`;
    const href = WA + encodeURIComponent(msg());
    document.querySelectorAll("a.wa").forEach(a => { a.href = href; });
    $("dlist").innerHTML = quote.length ? quote.map((it, i) => `<div class="qi"><div><b>${esc(it.n)}</b><small>${esc(it.det)}</small></div><div class="qty"><button type="button" data-qm="${i}" aria-label="Menos">−</button><input data-qi="${i}" type="number" min="1" value="${it.q}" aria-label="Cantidad"><button type="button" data-qp="${i}" aria-label="Más">+</button></div><button type="button" class="rm" data-rm="${i}" aria-label="Quitar">×</button></div>`).join("") : '<p class="sub">Tu lista está vacía. Agrega productos desde cualquier categoría.</p>';
    $("dprev").textContent = msg();
    save();
  }

  const openLayer = id => { $(id).hidden = false; document.body.style.overflow = "hidden"; };
  function closeLayers() { $("sheet").hidden = true; $("drawer").hidden = true; document.body.style.overflow = ""; }

  $("qopen").addEventListener("click", () => openLayer("drawer"));
  $("drawer").addEventListener("click", e => {
    if (e.target === $("drawer") || e.target.closest("[data-close]")) { closeLayers(); return; }
    const t = e.target.closest("button"); if (!t) return;
    const d = t.dataset;
    if (d.qm != null) { const it = quote[+d.qm]; it.q = Math.max(1, it.q - 1); }
    if (d.qp != null) quote[+d.qp].q++;
    if (d.rm != null) quote.splice(+d.rm, 1);
    renderQuote();
  });
  $("drawer").addEventListener("change", e => {
    const i = e.target.dataset.qi; if (i == null) return;
    quote[+i].q = Math.max(1, parseInt(e.target.value, 10) || 1);
    renderQuote();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLayers(); });

  /* ---------- Portada: buscador y filtro ---------- */
  if (!page && !$("q")) { renderQuote(); return; }
  if (!page) {
    const list = R.catList(D);
    let seg = "todo";
    const draw = () => {
      const found = R.filterCats(list, seg, $("q").value);
      const live = found.filter(c => !c.soon).length;
      $("count").textContent = `${live} ${live === 1 ? "categoría" : "categorías"}`;
      $("cats").innerHTML = R.tiles(found, { flat: !!$("q").value.trim() || seg !== "todo" });
    };
    $("q").addEventListener("input", draw);
    $("seg").addEventListener("click", e => {
      const b = e.target.closest("[data-s]"); if (!b) return;
      seg = b.dataset.s;
      $("seg").querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      draw();
    });
    renderQuote();
    return;
  }

  /* ---------- Página de categoría ---------- */
  const P = {}, sel = {};
  page.products.forEach(p => { P[p.id] = p; sel[p.id] = R.initSel(p); });
  let grp = "todas", cur = null;

  const drawGrid = () => { $("prods").innerHTML = R.grid(page, grp, sel); };
  const redrawCard = id => {
    const el = $("prods").querySelector(`.p[data-id="${CSS.escape(id)}"]`);
    if (el) el.outerHTML = R.card(P[id], sel[id]);
  };

  function detail(p, s) {
    const z = p.sz[s.z];
    let d = z[0];
    if (z[1]) {
      const col = (p.cols[0] || "").toLowerCase();
      d += col === "tamaño" || col === "medida" ? ` (${z[1]})` : ` (${col} ${z[1]})`;
    }
    if (p.c && p.c[s.c]) d += " · " + p.c[s.c].n;
    return d;
  }

  function add(id, q) {
    const p = P[id], s = sel[id];
    const k = `${pageId}|${id}|${s.z}|${s.c}`;
    const ex = quote.find(x => x.k === k);
    if (ex) ex.q += q;
    else quote.push({ k, n: p.n, det: detail(p, s), u: p.u || "piezas", q });
    renderQuote();
  }

  const tf = $("tf");
  if (tf) tf.addEventListener("click", e => {
    const b = e.target.closest("[data-g]"); if (!b) return;
    grp = b.dataset.g;
    tf.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    drawGrid();
  });

  $("prods").addEventListener("click", e => {
    const art = e.target.closest(".p"); if (!art) return;
    const id = art.dataset.id, t = e.target.closest("button"); if (!t) return;
    if (t.dataset.open) { openSheet(id); return; }
    if (t.dataset.add) {
      add(id, page.qty || 1);
      t.textContent = "Agregado ✓";
      setTimeout(() => { t.textContent = "+ Agregar"; }, 1400);
      return;
    }
    if (t.dataset.z != null) sel[id].z = +t.dataset.z;
    if (t.dataset.c != null) sel[id].c = +t.dataset.c;
    redrawCard(id);
    const again = $("prods").querySelector(`.p[data-id="${CSS.escape(id)}"] button[data-${t.dataset.z != null ? "z" : "c"}="${t.dataset.z != null ? t.dataset.z : t.dataset.c}"]`);
    if (again) again.focus({ preventScroll: true });
  });

  /* ---------- Hoja de detalle ---------- */
  function slides(p) {
    const imgs = R.allImgs(p);
    if (imgs.length) return imgs.map(k => `<img src="${src(k)}" alt="${esc(p.n)}" loading="lazy" decoding="async"${p.fit === "contain" ? ' style="object-fit:contain"' : ""}>`).join("");
    if (p.c && p.c.length) return p.c.map(c => `<div style="background:${fill(c)}"></div>`).join("");
    return `<div>${R.visual(p, sel[p.id])}</div>`;
  }
  function showSlide(i) {
    const tr = $("strack"), el = tr.children[i];
    if (el) tr.scrollTo({ left: el.offsetLeft, behavior: "smooth" });
  }
  function slideFor(p, s) {
    const imgs = R.allImgs(p), im = R.mainImg(p, s);
    if (im) return Math.max(0, imgs.indexOf(im));
    return p.c ? s.c : 0;
  }

  function openSheet(id) {
    cur = P[id];
    const s = sel[id];
    $("stag").textContent = cur.t;
    $("sname").textContent = cur.n;
    $("sdesc").textContent = cur.d;
    $("sinfo").innerHTML = (cur.info || []).map(r => `<div><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join("");
    $("strack").innerHTML = slides(cur);
    $("snav").hidden = $("strack").children.length < 2;
    $("stable").innerHTML = cur.cols.length
      ? `<thead><tr><th>Opción</th>${cur.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${cur.sz.map(x => `<tr><td>${esc(x[0])}</td>${cur.cols.map((c, i) => `<td>${esc(x[i + 1] || "–")}</td>`).join("")}</tr>`).join("")}</tbody>`
      : "";
    $("sq").value = page.qty || 1;
    $("sunit").textContent = cur.u || "piezas";
    sheetOpts();
    openLayer("sheet");
    $("strack").scrollLeft = 0;
    requestAnimationFrame(() => { const el = $("strack").children[slideFor(cur, s)]; if (el) $("strack").scrollLeft = el.offsetLeft; });
    $("sheet").querySelector(".x").focus({ preventScroll: true });
  }
  function sheetOpts() {
    const s = sel[cur.id];
    $("ssizes").innerHTML = cur.sz.length > 1 ? cur.sz.map((x, i) => `<button type="button" data-sz="${i}" aria-pressed="${i === s.z}">${esc(x[0])}</button>`).join("") : "";
    $("sdots").className = "dots" + (cur.c && cur.c.some(c => c.img) ? " ph" : "");
    $("sdots").innerHTML = cur.c ? cur.c.map((c, i) => `<button type="button" class="dot" data-sc="${i}" aria-pressed="${i === s.c}" aria-label="${esc(c.n)}" title="${esc(c.n)}" style="background:${fill(c)}"></button>`).join("") : "";
    $("scname").textContent = cur.c ? cur.c[s.c].n : "";
  }

  $("sheet").addEventListener("click", e => {
    if (e.target === $("sheet") || e.target.closest("[data-close]")) { closeLayers(); return; }
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.sz != null) { sel[cur.id].z = +t.dataset.sz; sheetOpts(); redrawCard(cur.id); if (cur.szImg) showSlide(slideFor(cur, sel[cur.id])); }
    if (t.dataset.sc != null) { sel[cur.id].c = +t.dataset.sc; sheetOpts(); redrawCard(cur.id); showSlide(slideFor(cur, sel[cur.id])); }
  });
  const step = d => { const tr = $("strack"); tr.scrollTo({ left: tr.scrollLeft + d * tr.clientWidth, behavior: "smooth" }); };
  $("sprev").addEventListener("click", () => step(-1));
  $("snext").addEventListener("click", () => step(1));
  $("sminus").addEventListener("click", () => { $("sq").value = Math.max(1, (+$("sq").value || 1) - 1); });
  $("splus").addEventListener("click", () => { $("sq").value = (+$("sq").value || 0) + 1; });
  $("sadd").addEventListener("click", () => {
    add(cur.id, Math.max(1, parseInt($("sq").value, 10) || 1));
    closeLayers();
    openLayer("drawer");
  });

  /* Enlace directo a un producto: catalogo-toallas.html#torzal-plus */
  function fromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!P[id]) return;
    if (grp !== "todas" && P[id].g !== grp) { grp = "todas"; if (tf) tf.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.g === "todas"))); drawGrid(); }
    const el = $(id); if (el) el.scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", fromHash);

  drawGrid();
  renderQuote();
  fromHash();
})();
