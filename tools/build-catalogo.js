#!/usr/bin/env node
/* ==================================================
   Genera catalogo.html y las páginas catalogo-*.html
   a partir de js/catalogo-data.js.

   Uso (desde la carpeta del sitio):
     node tools/build-catalogo.js
================================================== */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const data = require(path.join(ROOT, "js/catalogo-data.js"));
const R = require(path.join(ROOT, "js/catalogo-render.js"));
const { esc } = R;
const V = "20261230b"; // versión de archivos CSS/JS para evitar caché vieja

const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.2.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3Z"/></svg>';

const waLink = msg => `https://wa.me/${data.wa}?text=${encodeURIComponent(msg)}`;

function head(title, desc, canonical, preload) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="https://blancosmalak.com/${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="https://blancosmalak.com/${canonical}">
  ${preload ? `<meta property="og:image" content="https://blancosmalak.com/${preload.replace(/^\.\//, "")}">\n  <link rel="preload" as="image" href="${preload}">` : ""}
  <meta name="theme-color" content="#f7f4ed">
  <link rel="icon" type="image/png" href="./img/catalogo/alianzas/malak.png?v=1">
  <link rel="apple-touch-icon" href="./img/catalogo/alianzas/malak.png?v=1">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./css/catalogo-v2.css?v=${V}">
</head>
<body`;
}

function catnav(active) {
  const live = R.catList(data).filter(c => !c.soon);
  return `<nav class="catnav" aria-label="Categorías del catálogo"><div class="wrap"><div class="scroll">
    ${live.map(c => `<a href="${c.href}"${c.id === active ? ' aria-current="page"' : ""}>${esc(c.n)}</a>`).join("\n    ")}
  </div></div></nav>`;
}

function header(waMsg, active) {
  return `<header class="mk-header"><div class="wrap bar">
  <a class="brand" href="./index.html" aria-label="Ir al inicio de MALAK"><img src="./img/logo.png" alt="MALAK Distribuidora de Blancos" width="120" height="40"></a>
  <nav class="mk-nav" id="mkNav" aria-label="Navegación principal">
    <a href="./catalogo.html"${active === "recursos" ? "" : ' aria-current="page"'}>Catálogo</a>
    <a href="./nosotros.html">Nosotros</a>
    <details class="mk-drop">
      <summary>Recursos <span aria-hidden="true">⌄</span></summary>
      <div class="mk-drop-menu">
        <a href="./capacitacion.html"><strong>Capacitación para hoteles</strong><span>Guía de lavandería y cuidado de blancos</span></a>
        <a href="./calculadora-lavanderia.html"><strong>Calculadora de costos</strong><span>Calcula el costo de tus procesos de lavandería</span></a>
        <a href="./costo-por-habitacion.html"><strong>Costo por habitación</strong><span>Calcula cuánto te cuesta operar cada habitación vendida</span></a>
        <a href="./cuidados.html"><strong>Cuidados por producto</strong><span>Cómo lavar y conservar tus blancos</span></a>
      </div>
    </details>
    <a class="mk-phone-m" href="https://wa.me/${data.wa}" target="_blank" rel="noopener">951 113 3384</a>
  </nav>
  <a class="mk-phone" href="https://wa.me/${data.wa}" target="_blank" rel="noopener">951 113 3384</a>
  <a class="cta" href="./index.html#solicitud">Contáctanos</a>
  <button class="menu-btn" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mkNav"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div>${active && active !== "recursos" ? "\n" + catnav(active) : ""}</header>`;
}

function shared(waMsg) {
  return `<footer class="mk-footer"><div class="wrap">
  <img src="./img/MALAK3.png" alt="MALAK Distribuidora de Blancos" loading="lazy">
  <p>Distribuidora de Blancos · Oaxaca</p>
  <nav aria-label="Enlaces del pie"><a href="./catalogo.html">Catálogo</a><a href="./index.html#compras">Compras y envíos</a><a href="./index.html#sucursales">Sucursales</a><a href="./nosotros.html">Nosotros</a><a href="./index.html">Inicio</a></nav>
</div></footer>

<a class="fab wa" target="_blank" rel="noopener" href="${waLink(waMsg)}" aria-label="Escribir a MALAK por WhatsApp">${WA_ICON}</a>
<div class="qbar" id="qbar" hidden><span id="qtxt"></span><button type="button" id="qopen">Revisar lista</button></div>

<div class="sheet" id="sheet" hidden role="dialog" aria-modal="true" aria-labelledby="sname"><div class="panel">
  <div class="car"><div class="track" id="strack"></div><div class="nav" id="snav"><button type="button" id="sprev" aria-label="Foto anterior">‹</button><button type="button" id="snext" aria-label="Foto siguiente">›</button></div></div>
  <div class="info">
    <button type="button" class="x" data-close aria-label="Cerrar">×</button>
    <div class="sub" id="stag"></div>
    <h2 id="sname"></h2>
    <p class="sub" id="sdesc"></p>
    <div class="facts-list" id="sinfo"></div>
    <div class="scroll"><table id="stable"></table></div>
    <div class="sizes" id="ssizes"></div>
    <div class="dots" id="sdots"></div>
    <div class="cname" id="scname"></div>
    <div class="qty"><button type="button" id="sminus" aria-label="Menos">−</button><input id="sq" type="number" min="1" value="1" inputmode="numeric" aria-label="Cantidad"><button type="button" id="splus" aria-label="Más">+</button><small id="sunit"></small></div>
    <button type="button" class="cta" id="sadd">Agregar a mi cotización</button>
  </div>
</div></div>

<div class="sheet drawer" id="drawer" hidden role="dialog" aria-modal="true" aria-labelledby="dtitle"><div class="panel"><div class="info">
  <button type="button" class="x" data-close aria-label="Cerrar">×</button>
  <h2 id="dtitle">Tu cotización</h2>
  <div id="dlist"></div>
  <div class="sub">Así se verá tu mensaje:</div>
  <div class="preview" id="dprev"></div>
  <a class="cta wa" id="dsend" target="_blank" rel="noopener" href="${waLink(waMsg)}">Abrir WhatsApp con mi lista</a>
  <p class="note">WhatsApp se abre con el mensaje listo; nada se envía hasta que tú lo mandes.</p>
</div></div></div>

<script src="./js/catalogo-data.js?v=${V}"></script>
<script src="./js/catalogo-render.js?v=${V}"></script>
<script src="./js/catalogo-app.js?v=${V}"></script>
</body>
</html>
`;
}

/* ---------- Portada ---------- */
function catalogPage() {
  const waMsg = "Hola, me interesa cotizar blancos con MALAK. ¿Me podrían compartir disponibilidad y precios, por favor?";
  const hero = "./img/catalogo/web/toallas-toalla-torzal-plus.webp";
  const list = R.catList(data);
  return head("Catálogo | MALAK Distribuidora de Blancos",
    "Catálogo MALAK para hotelería y hogar: toallas, sábanas, almohadas, colchas, duvet, cubre colchones, protectores y cobertores. Elige, arma tu lista y cotiza por WhatsApp.",
    "catalogo.html", hero) + ` data-page="catalogo">
${header(waMsg)}

<main>
<section class="wrap hero">
  <div>
    <h1>Todo para vestir tus habitaciones.</h1>
    <p class="lead">Toallas, sábanas, almohadas y cobertores para hoteles, hostales y hogar. Elige, arma tu lista y cotiza por WhatsApp.</p>
    <label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="q" type="search" placeholder="Busca: toalla de baño, sábana king, Bruma…" aria-label="Buscar en el catálogo" autocomplete="off"></label>
    <div class="chips" id="seg">
      <button type="button" class="chip" data-s="todo" aria-pressed="true">Todo</button>
      <button type="button" class="chip" data-s="hotel" aria-pressed="false">Para hotel</button>
      <button type="button" class="chip" data-s="hogar" aria-pressed="false">Para hogar</button>
    </div>
  </div>
  <div class="photo"><img src="${hero}" alt="Toallas Torzal Plus dobladas junto a un lavabo de piedra" fetchpriority="high">
    <a class="float" href="./catalogo-toallas.html#torzal-plus"><div><b>Torzal Plus</b><span>Toallas hoteleras · 790 g</span></div><i aria-hidden="true">→</i></a>
  </div>
</section>

<section class="wrap sec" id="categorias">
  <div class="sechead"><h2>Explora por categoría</h2><p id="count">${list.length - 1} categorías</p></div>
  <div class="bento" id="cats">
${R.tiles(list)}
  </div>
</section>

<section class="band"><div class="wrap">
  <h2>¿Vas a equipar un hotel?</h2>
  <div class="steps">
    <div class="step"><b>1</b><h3>Elige líneas y medidas</h3><p>Cada producto muestra foto, medida y peso a la vista.</p></div>
    <div class="step"><b>2</b><h3>Agrégalas a tu lista</h3><p>Ajusta cantidades sin salir del catálogo, aunque cambies de categoría. Sin mínimo de compra.</p></div>
    <div class="step"><b>3</b><h3>Envíala por WhatsApp</h3><p>El mensaje sale armado con todo lo que elegiste.</p></div>
  </div>
  <a class="cta" href="./catalogo-toallas.html">Empezar con toallas →</a>
</div></section>
</main>

${shared(waMsg)}`;
}

/* ---------- Página de categoría ---------- */
function categoryPage(id) {
  const page = data.pages[id];
  const waMsg = `Hola, me interesa cotizar ${page.name.toLowerCase()} de MALAK. ¿Me podrían compartir disponibilidad y precios, por favor?`;
  const hero = page.hero ? R.src(page.hero) : null;
  const live = R.catList(data).filter(c => !c.soon);
  const next = live[(live.findIndex(c => c.id === id) + 1) % live.length];
  const groups = page.groups ? `<div class="filters"><div class="wrap"><div class="scroll" id="tf">
    <button type="button" class="chip" data-g="todas" aria-pressed="true">Todas</button>
    ${page.groups.map(g => `<button type="button" class="chip" data-g="${g[0]}" aria-pressed="false">${esc(g[1])}</button>`).join("\n    ")}
  </div></div></div>` : "";
  return head(`${page.title} | MALAK`, page.seo, page.file, hero) + ` data-page="${id}">
${header(waMsg, id)}

<main>
<section class="wrap">
  <div class="crumb"><a href="./catalogo.html">Catálogo</a> / ${esc(page.area)} / ${esc(page.name)}</div>
  <div class="thero${hero ? "" : " nophoto"}">
    <div>
      <h1>${esc(page.title)}</h1>
      <p class="lead">${esc(page.lead)}</p>
      <a class="cta wa" target="_blank" rel="noopener" href="${waLink(waMsg)}">${esc(page.cta)}</a>
    </div>
    ${hero ? `<div class="photo${page.heroFit === "contain" ? " contain" : ""}"><img src="${hero}" alt="${esc(page.heroAlt)}" fetchpriority="high"></div>` : ""}
  </div>
</section>
${groups}
<section class="wrap">
  <div class="grid" id="prods">
${R.grid(page, "todas")}
  </div>
  ${page.note ? `<p class="note">${esc(page.note)}</p>` : ""}
  ${page.compare ? R.compare(page) : '<div class="spacer"></div>'}
  <div class="next"><a href="${next.href}"><span>Siguiente categoría</span><b>${esc(next.n)} →</b></a></div>
</section>
</main>

${shared(waMsg)}`;
}


/* ---------- Cuidados por producto ---------- */
function cuidadosPage() {
  const waMsg = "Hola, tengo una duda sobre el cuidado de mis blancos MALAK.";
  return head("Cuidados por producto: cómo lavar y conservar tus blancos | MALAK",
    "Guías de MALAK para lavar, secar y conservar blancos hoteleros. Empieza con la almohada hotelera 500 hilos Premium: ficha técnica, frecuencia de lavado y protocolo de cuidado.",
    "cuidados.html", null) + ` data-page="cuidados">
${header(waMsg, "recursos")}

<main class="care-page">
<section class="wrap">
  <div class="crumb">Recursos / Cuidados por producto</div>
  <div class="thero nophoto">
    <div>
      <h1>Cuidados por producto</h1>
      <p class="lead">Guías para lavar, secar y conservar tus blancos MALAK y hacer que duren más en la operación de tu hotel.</p>
    </div>
  </div>
  <nav class="guide-list" aria-label="Guías disponibles">
    <a class="guide-link" href="#almohada-500-hilos"><small>Almohadas</small><b>Almohada hotelera 500 hilos Premium</b><span>Ficha técnica y guía de cuidado →</span></a>
  </nav>
</section>

<article class="wrap guide" id="almohada-500-hilos">
  <header class="guide-head">
    <small>Almohadas · Línea Premium</small>
    <h2>Almohada hotelera 500 hilos Premium</h2>
    <p>Relleno de microgel siliconizado Down Alternative. Aquí está su ficha técnica, por qué puede apelmazarse y cómo lavarla y conservarla para que dure más.</p>
  </header>

  <section class="guide-block">
    <h3>Ficha técnica</h3>
    <div class="scroll"><table>
      <thead><tr><th>Especificación</th><th>Standard</th><th>King Size</th></tr></thead>
      <tbody>
        <tr><td>Medidas</td><td>70 × 50 cm</td><td>90 × 50 cm</td></tr>
        <tr><td>Peso del relleno</td><td>1,000 g</td><td>1,350 g</td></tr>
        <tr><td>Relleno</td><td colspan="2">Gel siliconizado, fibra Down Alternative (hipoalergénico, efecto pluma)</td></tr>
        <tr><td>Tela exterior</td><td colspan="2">100% algodón de 500 hilos, alta densidad que evita fuga de fibra</td></tr>
        <tr><td>Acabado</td><td colspan="2">Bies dorado · etiqueta MALAK · empaque al vacío</td></tr>
      </tbody>
    </table></div>
  </section>

  <section class="guide-block guide-two">
    <div>
      <h3>¿Cómo funciona el microgel siliconizado?</h3>
      <p>Cada filamento tiene un recubrimiento microscópico de silicón. Así las fibras se deslizan sin trabarse y recuperan su volumen original, a diferencia del poliéster seco convencional, que se enreda con la humedad y la presión.</p>
      <p>Esa capa solo se pierde con calor extremo, fricción agresiva, suavizantes o cloro.</p>
    </div>
    <div class="guide-alert">
      <h3>¿Por qué se hace bolas?</h3>
      <p>Cuando el relleno forma grumos en pocos meses, la causa casi nunca es el huésped, sino la lavandería:</p>
      <ol>
        <li><b>Calor alto en secadora</b>, como en los ciclos de toallas y sábanas.</li>
        <li><b>Lavado muy frecuente</b> o diario, con fricción de agitador.</li>
        <li><b>Suavizante de telas</b>, que deja una película grasa y anula el efecto del silicón.</li>
      </ol>
    </div>
  </section>

  <section class="guide-block">
    <h3>Frecuencia de lavado y vida útil</h3>
    <p>La almohada no se lava a diario. En cada salida de huésped se cambia la funda, y un protector con cierre bloquea grasa, sudor y saliva.</p>
    <div class="freq">
      <div><b>Diario</b><span>Cambio y lavado de la funda</span></div>
      <div><b>Cada 1 a 2 semanas</b><span>Lavado del protector con cierre</span></div>
      <div><b>Cada 3 a 4 meses</b><span>Lavado completo de la almohada</span></div>
      <div><b>15 a 25 ciclos</b><span>Vida útil estimada, de 18 a 24 meses de uso*</span></div>
    </div>
  </section>

  <section class="guide-block">
    <h3>Protocolo de lavado y secado</h3>
    <div class="scroll"><table class="protocol">
      <thead><tr><th>Etapa</th><th>Haz esto</th><th>Evita</th></tr></thead>
      <tbody>
        <tr><td>Preparación</td><td>Revisa costuras y superficie. Verifica que el tambor no tenga rebabas. Separa de textiles con cierres o velcro.</td><td>Lavar junto con prendas ásperas, cierres o velcro.</td></tr>
        <tr><td>Equipo y carga</td><td>Lavadora de carga frontal. Lava siempre en pares, de 2 en 2, para balancear el tambor.</td><td>Lavadoras con agitador central o sobrecargar el equipo.</td></tr>
        <tr><td>Agua y ciclo</td><td>Agua fría o tibia, máximo 30 °C, en ciclo delicado o de baja agitación.</td><td>Agua caliente o ciclos pesados y largos.</td></tr>
        <tr><td>Químicos</td><td>Detergente líquido neutro a la mitad de la dosis normal, con enjuague completo y extracción moderada.</td><td>Cloro, blanqueadores agresivos y suavizantes. No apliques químicos directo sobre la tela.</td></tr>
        <tr><td>Secado</td><td>Temperatura baja, máximo 45 °C, con 3 o 4 pelotas de lana o de tenis limpias para esponjar.</td><td>Calor alto o secado rápido industrial. No la guardes húmeda.</td></tr>
        <tr><td>Verificación</td><td>Sacude y redistribuye el relleno. Confirma que el centro esté 100% seco antes de devolverla al servicio.</td><td>Planchar la tela o comprimirla en bolsas plásticas herméticas.</td></tr>
      </tbody>
    </table></div>
  </section>

  <section class="guide-block">
    <h3>Operación diaria</h3>
    <ul class="tips">
      <li><b>Esponjado al tender la cama:</b> da 2 o 3 palmadas firmes por los costados hacia el centro para devolverle aire y forma.</li>
      <li><b>Protector siempre:</b> usa un protector de almohada con cierre entre la almohada y la funda para evitar lavados por manchas o sudor.</li>
      <li><b>Rotación y almacenamiento:</b> alterna la posición de las almohadas cada semana y guárdalas en estantes ventilados y secos, sin peso encima.</li>
      <li><b>Bolitas en la tela (pilling):</b> son distintas al apelmazamiento del relleno y se asocian a la fricción en lavado y secado. Si pasa, anota el proceso y la frecuencia de lavado y conserva una muestra para revisarlo antes de atribuir la causa.</li>
    </ul>
    <p class="note">*El rango de 15 a 25 ciclos (18 a 24 meses) es una referencia estimada de la industria hotelera con cuidado conservador. La duración real depende de cada lavandería y de los químicos que use.</p>
  </section>

  <div class="guide-cta">
    <a class="cta" href="./catalogo-almohadas.html#500-hilos">Ver la almohada en el catálogo</a>
    <a class="cta ghost wa" target="_blank" rel="noopener" href="${waLink(waMsg)}">Preguntar por WhatsApp</a>
  </div>
</article>
</main>

${shared(waMsg)}`;
}

fs.writeFileSync(path.join(ROOT, "cuidados.html"), cuidadosPage());
console.log("cuidados.html");
fs.writeFileSync(path.join(ROOT, "catalogo.html"), catalogPage());
console.log("catalogo.html");
for (const id of Object.keys(data.pages)) {
  fs.writeFileSync(path.join(ROOT, data.pages[id].file), categoryPage(id));
  console.log(data.pages[id].file);
}
