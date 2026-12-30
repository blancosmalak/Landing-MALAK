/* ==================================================
   CATÁLOGO MALAK · PLANTILLAS
   Funciones que arman el HTML del catálogo a partir de
   catalogo-data.js. Las usa el navegador (catalogo-app.js)
   y también tools/build-catalogo.js para generar las páginas.
================================================== */
(function (root) {

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = p => "./img/catalogo/" + String(p).split("/").map(encodeURIComponent).join("/");
  const fill = c => {
    if (!c) return "#ccc";
    if (c.img) return `center/cover no-repeat url('${src(c.img)}')`;
    const v = c.v || "#ccc";
    return v[0] === "s" ? `repeating-linear-gradient(90deg,${v.slice(1)} 0 18px,#f4f1ea 18px 30px)` : v;
  };
  const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  /* Estado inicial de un producto: la medida más grande y el primer color. */
  const initSel = p => ({ z: p.sz.length - 1, c: p.c ? 0 : null });

  /* Foto principal según medida o color elegidos. */
  function mainImg(p, s) {
    if (p.szImg && p.img.length) return p.img[p.szImg[s.z]] || p.img[0];
    if (p.c && p.c[s.c] && p.c[s.c].img) return p.c[s.c].img;
    return p.img[0] || null;
  }
  /* Todas las fotos de un producto, para la hoja de detalle. */
  function allImgs(p) {
    const list = p.img.slice();
    if (p.c) p.c.forEach(c => { if (c.img && !list.includes(c.img)) list.push(c.img); });
    return list;
  }

  function visual(p, s) {
    const im = mainImg(p, s);
    if (im) return `<img src="${src(im)}" alt="${esc(p.n)}${p.c && p.c[s.c] ? " · " + esc(p.c[s.c].n) : ""}" loading="lazy" decoding="async">`;
    if (p.c && p.c.length) return `<div class="fan">${p.c.map((c, i) => `<div class="${i === s.c ? "on" : ""}" style="background:${fill(c)}"></div>`).join("")}</div>`;
    const m = p.mono || [p.n, ""];
    return `<div class="mono"><b>${esc(m[0])}</b><span>${esc(m[1])}</span></div>`;
  }

  function specs(p, z) {
    if (!p.cols.length) return `<div class="spec"><div><b>${esc(z[0])}</b>tamaño</div></div>`;
    return `<div class="spec">${p.cols.map((col, i) => z[i + 1] ? `<div><b>${esc(z[i + 1])}</b>${esc(col.toLowerCase())}</div>` : "").join("")}</div>`;
  }

  function card(p, s) {
    const z = p.sz[s.z];
    const photos = allImgs(p).length;
    const photoDots = p.c && p.c.some(c => c.img);
    return `<article class="p" id="${esc(p.id)}" data-id="${esc(p.id)}">
  <button class="pic${p.fit === "contain" ? " contain" : ""}" type="button" data-open="1" aria-label="Ver ${esc(p.n)}">${visual(p, s)}<span class="tag">${esc(p.t)}</span>${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}${photos > 1 ? `<span class="n">${photos} fotos</span>` : ""}</button>
  <div class="body">
    <h3>${esc(p.n)}</h3>
    <p class="sub">${esc(p.d)}</p>
    ${p.sz.length > 1 ? `<div class="sizes">${p.sz.map((x, i) => `<button type="button" data-z="${i}" aria-pressed="${i === s.z}">${esc(x[0])}</button>`).join("")}</div>` : ""}
    ${specs(p, z)}
    ${p.c ? `<div class="dots${photoDots ? " ph" : ""}">${p.c.map((c, i) => `<button type="button" class="dot" data-c="${i}" aria-pressed="${i === s.c}" aria-label="${esc(c.n)}" title="${esc(c.n)}" style="background:${fill(c)}"></button>`).join("")}</div><div class="cname">${esc(p.c[s.c].n)}</div>` : ""}
    ${p.care ? `<a class="care-link" href="${p.care}">Ver cuidados →</a>` : ""}
    <div class="acts"><button type="button" class="cta ghost" data-open="1">Ver detalle</button><button type="button" class="cta" data-add="1">+ Agregar</button></div>
  </div>
</article>`;
  }

  function grid(page, grp, sel) {
    return page.products
      .filter(p => !grp || grp === "todas" || p.g === grp)
      .map(p => card(p, (sel && sel[p.id]) || initSel(p))).join("\n");
  }

  function compare(page) {
    const c = page.compare;
    if (!c) return "";
    let table;
    if (c.type === "matrix") {
      const L = page.products.filter(p => p.g === c.group);
      const get = (p, r) => p.sz.find(x => x[0] === r || (c.alias && c.alias[r] === x[0]));
      table = `<thead><tr><th class="name">Medida</th>${L.map(p => `<th>${esc(p.n)}</th>`).join("")}</tr></thead><tbody>${c.rows.map(r => {
        const v = L.map(p => get(p, r));
        const mx = Math.max(...v.map(x => x ? parseFloat(x[c.col]) : 0));
        return `<tr><td class="name">${esc(r)}</td>${v.map(x => x ? `<td class="${parseFloat(x[c.col]) === mx ? "max" : ""}">${esc(x[c.col])}<small>${esc(x[1])}</small></td>` : "<td>–</td>").join("")}</tr>`;
      }).join("")}</tbody>`;
    } else {
      table = `<thead><tr>${c.head.map((h, i) => `<th${i ? "" : ' class="name"'}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${c.rows.map(r => `<tr>${r.map((v, i) => `<td${i ? "" : ' class="name"'}>${i ? esc(v) : `<b>${esc(v)}</b>`}</td>`).join("")}</tr>`).join("")}</tbody>`;
    }
    return `<div class="cmp"><h2>${esc(c.title)}</h2><p>${esc(c.text)}</p><div class="scroll"><table>${table}</table></div></div>`;
  }

  function catList(data) {
    return data.cats.map(c => {
      const pg = data.pages[c.id];
      return Object.assign({}, c, {
        n: c.n || (pg && pg.name),
        href: pg ? "./" + pg.file : null,
        k: pg ? pg.products.map(p => [p.n, p.t, p.d, p.sz.map(z => z[0]).join(" "), (p.c || []).map(x => x.n).join(" ")].join(" ")).join(" ") : ""
      });
    });
  }

  function tiles(list, opts) {
    opts = opts || {};
    if (!list.length) return '<div class="empty">No encontramos eso. Escríbenos por WhatsApp y te ayudamos.</div>';
    return list.map(c => {
      const size = opts.flat ? "" : (c.size ? " " + c.size : "");
      const inner = `${c.img ? `<img src="${src(c.img)}" alt="" loading="lazy" decoding="async">` : ""}<span class="tag">${c.s === "hogar" ? "Hogar" : "Hotel"}</span><div class="t"><h3>${esc(c.n)}</h3><span>${esc(c.d)}</span></div>`;
      const cls = `cat${c.img ? "" : " ph"}${size}${c.soon ? " soon" : ""}`;
      return c.href && !c.soon ? `<a class="${cls}" href="${c.href}">${inner}</a>` : `<div class="${cls}">${inner}</div>`;
    }).join("\n");
  }

  function filterCats(list, seg, q) {
    q = norm(String(q || "").trim());
    return list.filter(c => (seg === "todo" || c.s === seg) && (!q || norm(c.n + " " + c.d + " " + c.k).includes(q)));
  }

  const api = { esc, src, fill, norm, initSel, mainImg, allImgs, visual, card, grid, compare, catList, tiles, filterCats };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.MALAK_RENDER = api;

})(this);
