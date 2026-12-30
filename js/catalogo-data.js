/* ==================================================
   CATÁLOGO MALAK · DATOS
   Un solo lugar para productos, medidas, colores y fotos.
   Las rutas de fotos son relativas a ./img/catalogo/
   (las versiones ligeras están en ./img/catalogo/web/).

   Al cambiar algo aquí, vuelve a generar las páginas con:
     node tools/build-catalogo.js
================================================== */
(function (root) {

  /* Colores: "#hex" liso, "s#hex" rayado, o una foto. */
  const SW = {
    "Azul acero": "#4a6680", "Azul rey": "#1f3f9a",
    "Beige rayada": "s#d8c4a0", "Azul marino rayada": "s#1d2c4f",
    "Azul acero rayada": "s#4a6680", "Azul rey rayada": "s#1f3f9a",
    "Cereza": "#8e1b2c", "Verde": "#2e6a45", "Cielo": "#9fcbe6",
    "Negro": "#1c1c1c", "Beige": "#d6c3a2", "Gris": "#8b8f92"
  };
  const sw = names => names.map(n => ({ n, v: SW[n] }));
  const photos = (prefix, names, files) =>
    names.map((n, i) => ({ n, img: prefix + files[i] }));

  const T = "web/toallas-";
  const S = "web/sabanas-";

  const pages = {

    /* ---------------- TOALLAS ---------------- */
    toallas: {
      file: "catalogo-toallas.html",
      name: "Toallas",
      title: "Toallas hoteleras",
      seo: "Toallas hoteleras MALAK: líneas blancas Hilasa, Torzal, Torzal Plus y Egipcia, toallas de alberca, de color y tapete. Medidas, pesos y cotización por WhatsApp.",
      area: "Hotelería",
      lead: "Cuatro líneas blancas, formatos de alberca y toallas de color. Toca una medida para ver su peso y agrégala a tu cotización.",
      hero: T + "toalla-torzal.webp",
      heroAlt: "Toallas Torzal apiladas y una colgada",
      cta: "Cotizar toallas",
      qty: 12,
      groups: [["blancas", "Líneas blancas"], ["alberca", "Alberca"], ["color", "Color"], ["comp", "Complementos"]],
      note: "Tonos de color aproximados. Las tarjetas sin foto muestran la paleta de colores.",
      compare: {
        type: "matrix", group: "blancas", col: 2,
        rows: ["Facial", "Pullman", "Manos", "Medio baño", "Baño"],
        alias: { "Baño": "Baño completo" },
        title: "Compara las líneas blancas",
        text: "Peso por pieza en cada medida. En verde, la más pesada de cada fila."
      },
      products: [
        { id: "hilasa", n: "Hilasa", g: "blancas", t: "Línea blanca", u: "piezas",
          d: "Línea blanca en cinco medidas, de facial a baño.",
          img: [T + "toalla-hilaza.webp", T + "toalla-02-facial.webp", T + "toalla-03-pullman.webp", T + "toalla-04-manos.webp", T + "toalla-01-medio-bano.webp"],
          szImg: [1, 2, 3, 4, 0],
          cols: ["Tamaño", "Peso"],
          sz: [["Facial", "30×30 cm", "50 g"], ["Pullman", "40×70 cm", "168 g"], ["Manos", "70×120 cm", "390 g"], ["Medio baño", "70×140 cm", "600 g"], ["Baño", "90×150 cm", "770 g"]] },
        { id: "torzal", n: "Torzal", g: "blancas", t: "Línea blanca", u: "piezas",
          d: "Línea blanca en cinco medidas, con etiqueta MALAK.",
          img: [T + "toalla-torzal.webp", T + "toalla-torzal-2.webp", T + "toalla-torzal-3.webp"],
          cols: ["Tamaño", "Peso"],
          sz: [["Facial", "30×30 cm", "56 g"], ["Pullman", "40×70 cm", "175 g"], ["Manos", "70×120 cm", "400 g"], ["Medio baño", "70×140 cm", "630 g"], ["Baño", "90×150 cm", "780 g"]] },
        { id: "torzal-plus", n: "Torzal Plus", g: "blancas", t: "Línea blanca", u: "piezas",
          d: "Formato amplio para medio baño y baño completo.",
          img: [T + "toalla-torzal-plus.webp", T + "toalla-torzal-plus-2.webp", T + "toalla-torzal-plus-3.webp"],
          cols: ["Tamaño", "Peso"],
          sz: [["Medio baño", "70×145 cm", "650 g"], ["Baño completo", "70×145 cm", "790 g"]] },
        { id: "egipcia", n: "Egipcia", g: "blancas", t: "Línea blanca", u: "piezas",
          d: "La de mayor peso en baño completo de las líneas blancas.",
          img: [T + "toalla-egipcia.webp", T + "toalla-egipcia-2.webp"],
          cols: ["Tamaño", "Peso"],
          sz: [["Facial", "30×30 cm", "60 g"], ["Pullman", "40×70 cm", "180 g"], ["Baño completo", "80×150 cm", "800 g"]] },
        { id: "ginesta", n: "Ginesta", g: "alberca", t: "Alberca y spa", u: "piezas",
          d: "Gran formato para alberca, spa y descanso.",
          img: [T + "toalla-alberca.webp", T + "toalla-alberca-2.webp"],
          cols: ["Tamaño", "Peso"],
          sz: [["Alberca", "90×190 cm", "900 g"]],
          c: sw(["Azul acero", "Azul rey", "Beige rayada", "Azul marino rayada", "Azul acero rayada"]) },
        { id: "torzal-alberca", n: "Torzal alberca", g: "alberca", t: "Alberca y spa", u: "piezas",
          d: "El formato más grande del catálogo de toallas.",
          img: [],
          cols: ["Tamaño", "Peso"],
          sz: [["Alberca", "90×200 cm", "1 kg"]],
          c: sw(["Beige rayada", "Azul rey rayada"]) },
        { id: "lux", n: "Lux", g: "color", t: "Toalla de color", u: "piezas",
          d: "Medio baño en cuatro colores.",
          img: [],
          cols: ["Tamaño"],
          sz: [["Medio baño", "80×145 cm"]],
          c: sw(["Cereza", "Verde", "Cielo", "Negro"]) },
        { id: "monaco", n: "Mónaco", g: "color", t: "Toalla de color", u: "piezas",
          d: "Toalla de baño en tonos neutros.",
          img: [],
          cols: ["Tamaño"],
          sz: [["Baño", "90×170 cm"]],
          c: sw(["Beige", "Gris"]) },
        { id: "tapete", n: "Tapete HZ", g: "comp", t: "Complemento", u: "piezas",
          d: "Tapete para baño hotelero, en calidad Torzal.",
          img: [T + "tapete-medio-bano-malak.webp", T + "tapete-medio-bano-malak-angulo.webp"],
          cols: ["Tamaño", "Peso"],
          sz: [["Tapete", "50×70 cm", "300 g"]] }
      ]
    },

    /* ---------------- SÁBANAS ---------------- */
    sabanas: {
      file: "catalogo-sabanas.html",
      name: "Sábanas",
      title: "Sábanas hoteleras",
      seo: "Juegos de sábanas hoteleras MALAK de 180, 200, 250, 300 y 500 hilos, sábanas de color en algodón y microfibra, sábanas planas y fundas. Medidas y cotización por WhatsApp.",
      area: "Hotelería",
      lead: "Juegos de 180 a 500 hilos, sábanas de color y planas sueltas. Cada juego incluye sábana de cajón, sábana plana y fundas.",
      hero: S + "sabana-300-hilos.webp",
      heroAlt: "Cama vestida con sábanas blancas de 300 hilos",
      cta: "Cotizar sábanas",
      qty: 10,
      groups: [["juegos", "Juegos hoteleros"], ["color", "De color"], ["planas", "Planas y fundas"]],
      note: "Colores sujetos a disponibilidad. Disponibilidad sujeta a existencia al momento de cotizar. La línea de 500 hilos es de producción muy limitada y se surte bajo pedido.",
      compare: {
        type: "table",
        title: "Compara los juegos hoteleros",
        text: "Composición y profundidad de cajón de cada línea.",
        head: ["Línea", "Composición", "Cajón", "Tamaños"],
        rows: [
          ["180 hilos", "50/50", "35 cm", "Individual a King"],
          ["200 hilos", "50/50", "35 cm", "Individual a King"],
          ["250 hilos", "60% algodón · 40% poliéster", "35 cm", "Individual a King"],
          ["300 hilos", "100% algodón", "40 cm", "Individual a King"],
          ["500 hilos", "100% algodón", "40 cm", "Matrimonial a King · bajo pedido, disponibilidad limitada"]
        ]
      },
      products: [
        { id: "juego-180", n: "Juego 180 hilos", g: "juegos", t: "50/50", u: "juegos",
          d: "Juego hotelero con cajón de 35 cm, plana y fundas.",
          img: [S + "sabanas-malak-s180-hilos.webp"],
          cols: ["Cajón", "Fundas"],
          sz: [["Individual", "35 cm", "1 de 40×70"], ["Matrimonial", "35 cm", "2 de 40×70"], ["Queen", "35 cm", "2 de 40×70"], ["King Size", "35 cm", "2 de 50×90"]] },
        { id: "juego-200", n: "Juego 200 hilos", g: "juegos", t: "50/50", u: "juegos",
          d: "Juego hotelero con cajón de 35 cm, plana y fundas.",
          img: [S + "sabanas-malak-200-hilos.webp"],
          cols: ["Cajón", "Fundas"],
          sz: [["Individual", "35 cm", "1 de 40×70"], ["Matrimonial", "35 cm", "2 de 40×70"], ["Queen", "35 cm", "2 de 40×70"], ["King Size", "35 cm", "2 de 50×90"]] },
        { id: "juego-250", n: "Juego 250 hilos", g: "juegos", t: "60% algodón · 40% poliéster", u: "juegos",
          d: "Juego hotelero con cajón de 35 cm, plana y fundas.",
          img: [S + "sbanas-malak-250-hilos.webp"],
          cols: ["Cajón", "Fundas"],
          sz: [["Individual", "35 cm", "1 de 40×70"], ["Matrimonial", "35 cm", "2 de 40×70"], ["Queen", "35 cm", "2 de 40×70"], ["King Size", "35 cm", "2 de 50×90"]] },
        { id: "juego-300", n: "Juego 300 hilos", g: "juegos", t: "100% algodón", u: "juegos",
          d: "Juego hotelero 100% algodón con cajón de 40 cm, plana y fundas.",
          img: [S + "sabana-300-hilos.webp", S + "sabana-300-hilos-usar-para-plana-tmabien.webp"],
          cols: ["Cajón", "Fundas"],
          sz: [["Individual", "40 cm", "1 de 40×70"], ["Matrimonial", "40 cm", "2 de 40×70"], ["Queen", "40 cm", "2 de 40×70"], ["King Size", "40 cm", "2 de 50×90"]] },
        { id: "juego-500", n: "Juego 500 hilos", g: "juegos", t: "100% algodón", u: "juegos", badge: "Bajo pedido",
          d: "Cajón de 40 cm. Disponibilidad muy limitada: se trabaja bajo pedido y la confirmamos al cotizar.",
          img: [], mono: ["500", "hilos"],
          cols: ["Cajón", "Fundas"],
          sz: [["Matrimonial", "40 cm", "2 de 50×70"], ["Queen", "40 cm", "2 de 50×70"], ["King Size", "40 cm", "2 de 50×90"]] },
        { id: "color-algodon", n: "Sábanas de color · Algodón", g: "color", t: "Juego de color", u: "juegos",
          d: "Algodón con cajón de 30 cm y funda estándar según tamaño. Pregunta por los colores disponibles.",
          img: [], mono: ["Algodón", "de color"],
          cols: ["Cajón", "Fundas"],
          sz: [["Individual", "30 cm", "1 de 40×70"], ["Matrimonial", "30 cm", "2 de 40×70"], ["Queen", "30 cm", "2 de 40×70"], ["King Size", "30 cm", "2 de 50×90"]] },
        { id: "color-microfibra", n: "Sábanas de color · Microfibra", g: "color", t: "Juego de color", u: "juegos",
          d: "Microfibra con cajón de 40 cm y fundas de mayor formato.",
          img: [],
          cols: ["Cajón", "Fundas"],
          sz: [["Individual", "40 cm", "1 de 50×80"], ["Matrimonial", "40 cm", "2 de 50×80"], ["Queen", "40 cm", "2 de 50×80"], ["King Size", "40 cm", "2 de 50×100"]],
          c: photos(S + "luxus-microfibra-", ["Blanco", "Beige", "Chocolate", "Marino", "Oxford", "Rosa"],
            ["blanco.webp", "beige.webp", "chocolatei.webp", "marino.webp", "oxford.webp", "rosa.webp"]) },
        { id: "planas-180", n: "Planas y fundas 180 hilos", g: "planas", t: "Sábana plana", u: "piezas",
          d: "Individual y King: consultar disponibilidad.",
          img: [S + "sabanas-malak-s180-hilos.webp"],
          cols: ["Medida"],
          sz: [["Individual", "175×280 cm"], ["Matrimonial", "220×280 cm"], ["Queen", "240×280 cm"], ["King Size", "280×300 cm"], ["Par de fundas estándar", "50×80 cm"], ["Par de fundas King", "50×100 cm"]] },
        { id: "planas-200", n: "Planas y fundas 200 hilos", g: "planas", t: "Sábana plana", u: "piezas",
          d: "Sábanas planas y pares de fundas sueltos.",
          img: [S + "sabanas-malak-200-hilos.webp"],
          cols: ["Medida"],
          sz: [["Individual", "175×280 cm"], ["Matrimonial", "220×280 cm"], ["Queen", "240×280 cm"], ["King Size", "280×300 cm"], ["Par de fundas estándar", "50×80 cm"], ["Par de fundas King", "50×100 cm"]] },
        { id: "planas-300", n: "Planas y fundas 300 hilos", g: "planas", t: "100% algodón", u: "piezas", badge: "Bajo pedido",
          d: "Producción limitada disponible bajo pedido.",
          img: [S + "sabana-300-hilos-usar-para-plana-tmabien.webp", S + "sabana-300-hilos.webp"],
          cols: ["Medida"],
          sz: [["Individual", "175×280 cm"], ["Matrimonial", "220×280 cm"], ["Queen", "240×280 cm"], ["King Size", "280×300 cm"], ["Par de fundas estándar", "50×80 cm"], ["Par de fundas King", "50×100 cm"]] }
      ]
    },

    /* ---------------- ALMOHADAS ---------------- */
    almohadas: {
      file: "catalogo-almohadas.html",
      name: "Almohadas",
      title: "Almohadas hoteleras",
      seo: "Almohadas hoteleras MALAK: Comforel con cierre, Encore lavable y 500 hilos en formato estándar y king, además de Memory Foam y Foam triturada.",
      area: "Hotelería",
      lead: "Formato estándar y king para hotel, más opciones de Memory Foam y Foam triturada. Toca el formato para ver su peso.",
      hero: "web/almohadas-almohada-500-hilos.webp",
      heroAlt: "Almohada 500 hilos sobre una cama",
      cta: "Cotizar almohadas",
      qty: 10,
      groups: [["hotel", "Para hotel"], ["foam", "Memory Foam y Foam"]],
      compare: {
        type: "matrix", group: "hotel", col: 2, rows: ["Estándar", "King"],
        title: "Compara las almohadas para hotel",
        text: "Peso por par en cada formato. En verde, la más pesada de cada fila."
      },
      products: [
        { id: "comforel", n: "Comforel con cierre", g: "hotel", t: "Se vende por par", u: "pares",
          d: "Almohada con cierre para ajustar el relleno.",
          img: ["web/almohadas-al-conforell-con-cierre.webp", "web/almohadas-almohada-conforwll-copn-cierre.webp", "web/almohadas-almohada-conforell-con-cierre.webp"],
          cols: ["Medida", "Peso", "Cualidad"],
          sz: [["Estándar", "50×70 cm", "850 g", "Ajustable"], ["King", "50×90 cm", "1250 g", "Confort"]] },
        { id: "encore", n: "Encore Lavable", g: "hotel", t: "Se vende por par", u: "pares",
          d: "Almohada lavable y resistente al uso diario.",
          img: ["web/almohadas-almohada-encore.webp"],
          cols: ["Medida", "Peso", "Cualidad"],
          sz: [["Estándar", "50×70 cm", "900 g", "Resistente"], ["King", "50×90 cm", "1300 g", "Resistente"]] },
        { id: "500-hilos", n: "500 Hilos Premium", g: "hotel", t: "Se vende por par", u: "pares",
          care: "./cuidados.html#almohada-500-hilos",
          d: "La almohada de mayor peso de la colección.",
          img: ["web/almohadas-almohada-500-hilos.webp"],
          cols: ["Medida", "Peso", "Cualidad"],
          sz: [["Estándar", "50×70 cm", "1000 g", "Premium"], ["King", "50×90 cm", "1350 g", "Premium"]] },
        { id: "memory-foam", n: "Memory Foam", g: "foam", t: "Memory Foam", u: "piezas",
          d: "Disponible en formato estándar y queen.",
          img: [], mono: ["Memory", "Foam"],
          cols: ["Medida"],
          sz: [["Estándar", "35×55 cm"], ["Queen", "40×65 cm"]] },
        { id: "foam-triturada", n: "Foam Triturada", g: "foam", t: "Foam triturada", u: "piezas",
          d: "Disponible en formato estándar y queen.",
          img: [], mono: ["Foam", "triturada"],
          cols: ["Medida"],
          sz: [["Estándar", "35×50 cm"], ["Queen", "40×60 cm"]] }
      ]
    },

    /* ---------------- COLCHAS Y EDREDONES ---------------- */
    colchas: {
      file: "catalogo-colchas-edredones.html",
      name: "Colchas y edredones",
      title: "Colchas y edredones",
      seo: "Colchas MALAK Imperial y Burdeos con fundas, en individual, matrimonial, queen y king. Medidas, pesos, colores y cotización por WhatsApp.",
      area: "Hotelería",
      lead: "Dos colecciones con fundas para vestir la cama. Elige el formato y el color para ver su foto.",
      hero: "web/colchas-imperial-gris.webp",
      heroAlt: "Habitación con colcha Imperial gris",
      cta: "Cotizar colchas",
      qty: 10,
      products: [
        { id: "imperial", n: "Imperial", g: "", t: "Colcha ligera · con fundas", u: "piezas",
          d: "Composición ligera en tres formatos.",
          img: [],
          cols: ["Medida", "Peso"],
          sz: [["Individual", "180×230 cm", "920 g"], ["Matri / Queen", "215×230 cm", "1110 g"], ["King Size", "280×230 cm", "1480 g"]],
          c: photos("web/colchas-", ["Gris", "Blanca"], ["imperial-gris.webp", "imperial-blanca.webp"]) },
        { id: "burdeos", n: "Burdeos", g: "", t: "Colcha media · con fundas", u: "piezas",
          d: "Mayor peso para camas matrimonial, queen y king.",
          img: [],
          cols: ["Medida", "Peso"],
          sz: [["Matri / Queen", "220×240 cm", "1650 g"], ["King Size", "240×260 cm", "1940 g"]],
          c: photos("web/colchas-", ["Verde", "Gris Oxford", "Beige"], ["verde.webp", "gris-oxford.webp", "beige.webp"]) }
      ]
    },

    /* ---------------- DUVET ---------------- */
    duvet: {
      file: "catalogo-duvet.html",
      name: "Fundas e insertos de duvet",
      title: "Duvet",
      seo: "Duvet MALAK: inserto Microgel Pluma, inserto laminado y funda 100% algodón de 300 hilos, de individual a king size.",
      area: "Hotelería",
      lead: "Insertos Microgel Pluma y laminado, y funda 100% algodón de 300 hilos. Se cotizan por separado.",
      hero: "web/duvet-funda-duvet.webp",
      heroAlt: "Cama con funda de duvet blanca",
      cta: "Cotizar duvet",
      qty: 10,
      products: [
        { id: "inserto", n: "Inserto Microgel Pluma", g: "", t: "Inserto", u: "piezas",
          d: "Volumen que viste la cama, en tres formatos.",
          img: ["web/duvet-inserto-duvet.webp"],
          cols: ["Medida"],
          sz: [["Matrimonial", "205×235 cm"], ["Queen Size", "236×235 cm"], ["King Size", "265×235 cm"]] },
        { id: "inserto-laminado", n: "Inserto laminado", g: "", t: "Inserto · opción económica", u: "piezas",
          d: "Una opción más económica en los cuatro tamaños.",
          img: [], mono: ["Laminado", "inserto"],
          cols: ["Medida"],
          sz: [["Individual", "180×240 cm"], ["Matrimonial", "215×240 cm"], ["Queen Size", "230×240 cm"], ["King Size", "280×240 cm"]] },
        { id: "funda", n: "Funda 100% algodón", g: "", t: "300 hilos", u: "piezas", badge: "Bajo pedido",
          d: "Producción limitada disponible bajo pedido.",
          img: ["web/duvet-funda-duvet.webp"],
          cols: ["Medida"],
          sz: [["Matrimonial", "210×240 cm"], ["Queen Size", "230×240 cm"], ["King Size", "270×240 cm"]] }
      ]
    },

    /* ---------------- CUBRE COLCHONES ---------------- */
    cubrecolchones: {
      file: "catalogo-cubrecolchones.html",
      name: "Cubre colchones",
      title: "Cubre colchones",
      seo: "Protectores de colchón MALAK: transpirables e impermeables, en individual, matrimonial, queen y king size.",
      area: "Hotelería",
      lead: "Protección transpirable e impermeable para cuidar el colchón. Elige el tamaño y agrégalo a tu cotización.",
      hero: "web/cubrecolchones-cubrecolchon-bamboo.webp",
      heroAlt: "Cubre colchón Bamboo sobre una cama",
      cta: "Cotizar cubre colchones",
      qty: 10,
      groups: [["transpirable", "Transpirable"], ["impermeable", "Impermeable"]],
      compare: {
        type: "table",
        title: "Compara los cubre colchones",
        text: "Tipo de protección y cajón de cada modelo.",
        head: ["Modelo", "Protección", "Cajón"],
        rows: [
          ["Gold Acolchado Superior", "Transpirable · alto", "40 cm"],
          ["Capitonado", "Impermeable · medio", "30 cm"],
          ["Toalla Ligero", "Impermeable · ligero", "30 cm"],
          ["Gold Acolchado Impermeable", "Impermeable · alto", "40 cm"],
          ["Bamboo Natural", "Bamboo natural · ligero", "40 cm"]
        ]
      },
      products: [
        { id: "gold-superior", n: "Gold Acolchado Superior", g: "transpirable", t: "Transpirable · nivel alto", u: "piezas",
          d: "Protección transpirable con cajón de 40 cm.",
          img: ["web/cubrecolchones-cubrfecolchon-gold.webp"],
          cols: ["Cajón"],
          sz: [["Individual", "40 cm"], ["Matrimonial", "40 cm"], ["Queen Size", "40 cm"], ["King Size", "40 cm"]] },
        { id: "capitonado", n: "Capitonado", g: "impermeable", t: "Impermeable · nivel medio", u: "piezas",
          d: "Protección impermeable con cajón de 30 cm.",
          img: [], mono: ["Capitonado", "impermeable"],
          cols: ["Cajón"],
          sz: [["Individual", "30 cm"], ["Matrimonial", "30 cm"], ["Queen Size", "30 cm"], ["King Size", "30 cm"]] },
        { id: "toalla-ligero", n: "Toalla Ligero", g: "impermeable", t: "Impermeable · ligero", u: "piezas",
          d: "Protección impermeable con cajón de 30 cm.",
          img: ["web/cubrecolchones-cubre-colchon-toalla.webp"],
          cols: ["Cajón"],
          sz: [["Individual", "30 cm"], ["Matrimonial", "30 cm"], ["Queen Size", "30 cm"], ["King Size", "30 cm"]] },
        { id: "gold-impermeable", n: "Gold Acolchado Impermeable", g: "impermeable", t: "Impermeable · nivel alto", u: "piezas",
          d: "Protección impermeable con cajón de 40 cm.",
          img: ["web/cubrecolchones-cubrecolchon-gold-impermeabnle.webp"],
          cols: ["Cajón"],
          sz: [["Individual", "40 cm"], ["Matrimonial", "40 cm"], ["Queen Size", "40 cm"], ["King Size", "40 cm"]] },
        { id: "bamboo", n: "Bamboo Natural", g: "impermeable", t: "Bamboo natural · ligero", u: "piezas",
          d: "Protección con fibra de bambú y cajón de 40 cm.",
          img: ["web/cubrecolchones-protector-bamboo-malak.webp", "web/cubrecolchones-cubrecolchon-bamboo.webp"],
          cols: ["Cajón"],
          sz: [["Individual", "40 cm"], ["Matrimonial", "40 cm"], ["Queen Size", "40 cm"], ["King Size", "40 cm"]] }
      ]
    },

    /* ---------------- COBERTOR LIGERO ---------------- */
    "cobertor-ligero": {
      file: "catalogo-cobertor-ligero.html",
      name: "Cobertor ligero",
      title: "Cobertor ligero",
      seo: "Cobertor ligero MALAK Flanel 300 para hotel, en individual, matrimonial, queen y king size.",
      area: "Hotelería",
      lead: "Flanel 300: una capa de abrigo ligera, en cuatro medidas para cada tipo de cama.",
      cta: "Cotizar cobertor ligero",
      qty: 10,
      products: [
        { id: "flanel-300", n: "Flanel 300", g: "", t: "Cobertor · 300 gramos", u: "piezas",
          d: "Abrigo ligero para complementar la cama.",
          img: [], mono: ["300 g", "Flanel"],
          cols: ["Medida"],
          sz: [["Individual", "150×220 cm"], ["Matrimonial", "180×220 cm"], ["Queen Size", "200×220 cm"], ["King Size", "240×220 cm"]] }
      ]
    },

    /* ---------------- PROTECTORES DE ALMOHADA ---------------- */
    "protectores-almohada": {
      file: "catalogo-protectores-almohada.html",
      name: "Protectores de almohada",
      title: "Protectores de almohada",
      seo: "Protectores de almohada MALAK: Confort, Ligero, Protección y Fresco, en estándar 50×80 y king 50×100.",
      area: "Hotelería",
      lead: "Cuatro líneas en estándar y king size, con cualidades distintas según lo que necesites.",
      hero: "web/protectores-almohada-protector-almohada.webp",
      heroAlt: "Protector de almohada MALAK",
      cta: "Cotizar protectores",
      qty: 10,
      products: [
        { id: "confort", n: "Confort", g: "", t: "Capitonado · transpirable", u: "piezas",
          d: "Protector capitonado y transpirable.",
          img: [], mono: ["Confort", "transpirable"],
          cols: ["Medida", "Presentación"],
          sz: [["Estándar", "50×80 cm", "Par"], ["King Size", "50×100 cm", "Par"]] },
        { id: "ligero", n: "Ligero", g: "", t: "Ultraligero · impermeable", u: "piezas",
          d: "Protector ultraligero e impermeable.",
          img: [], mono: ["Ligero", "impermeable"],
          cols: ["Medida", "Presentación"],
          sz: [["Estándar", "50×80 cm", "Par"], ["King Size", "50×100 cm", "Par"]] },
        { id: "proteccion", n: "Protección", g: "", t: "Capitonado · impermeable", u: "piezas",
          d: "Protector capitonado e impermeable.",
          img: [], mono: ["Protección", "impermeable"],
          cols: ["Medida", "Presentación"],
          sz: [["Estándar", "50×80 cm", "Par"], ["King Size", "50×100 cm", "Par"]] },
        { id: "fresco", n: "Fresco", g: "", t: "Tecnología termorreguladora", u: "piezas",
          d: "Protector con tecnología termorreguladora.",
          img: [], mono: ["Fresco", "termorregulador"],
          cols: ["Medida", "Presentación"],
          sz: [["Estándar", "50×80 cm", "1 pieza"], ["King Size", "50×100 cm", "1 pieza"]] }
      ]
    },

    /* ---------------- LIMPIEZA Y LAVANDERÍA (SWIPE) ---------------- */
    limpieza: {
      file: "catalogo-limpieza.html",
      name: "Limpieza y lavandería Swipe",
      title: "Limpieza y lavandería Swipe",
      seo: "Productos Swipe para lavandería y limpieza de hoteles: HLD, Colors, OxyMax, Swipe, Soft, Somthin’else, Brite y Brite Gel. Presentaciones, precios y cotización por WhatsApp.",
      area: "Hotelería",
      lead: "La línea Swipe para lavar, desmanchar y cuidar tus blancos, y para la limpieza de baños. Elige la presentación y agrégala a tu cotización.",
      hero: "alianzas/swipe.png",
      heroAlt: "Logotipo de la línea Swipe",
      heroFit: "contain",
      cta: "Cotizar productos Swipe",
      qty: 1,
      groups: [["lavanderia", "Lavandería"], ["banos", "Baños y mantenimiento"]],
      note: "Precios por presentación. Pueden cambiar sin previo aviso; te confirmamos precio y disponibilidad al cotizar. Consulta cómo usar cada producto en la guía de Capacitación para hoteles.",
      products: [
        { id: "hld", n: "HLD", g: "lavanderia", t: "Lavado base", u: "piezas",
          d: "Detergente en polvo concentrado con blanqueador. Es la base de cada lavada.",
          info: [["Uso", "40 g por cada 20 kg de ropa"], ["En remojo", "2 g por cada 1 kg"]],
          img: [], mono: ["HLD", "lavado base"],
          cols: ["Precio"],
          sz: [["Caja 4 kg", "$818.00"], ["Cubeta 16 kg", "$3,042.50"]] },
        { id: "colors", n: "Colors", g: "lavanderia", t: "Alta eficiencia", u: "piezas",
          d: "Detergente líquido concentrado para lavadoras de alta eficiencia.",
          info: [["Uso", "En el compartimento de detergente, según la carga"]],
          img: [], mono: ["Colors", "alta eficiencia"],
          cols: ["Precio"],
          sz: [["Envase 1 L", "$204.00"], ["Envase 3.5 L", "$612.00"], ["Porrón 20 L", "$2,964.00"]] },
        { id: "oxymax", n: "OxyMax", g: "lavanderia", t: "Quitamanchas", u: "piezas",
          d: "Quitamanchas en polvo con oxígeno activo, para manchas difíciles y prelavado.",
          info: [["Uso", "1 tapa por carga de 4–5 kg"]],
          img: [], mono: ["OxyMax", "quitamanchas"],
          cols: ["Precio"],
          sz: [["Bote 900 g", "$239.00"]] },
        { id: "swipe", n: "Swipe", g: "lavanderia", t: "Desengrasante", u: "piezas",
          d: "Limpiador líquido multiusos. Tratamiento previo para manchas de grasa y limpieza general del hotel.",
          info: [["Diluciones", "Ligera 1:100 · Normal 1:12 · Pesada 1:4"]],
          img: [], mono: ["Swipe", "desengrasante"],
          cols: ["Precio"],
          sz: [["Envase 1 L", "$191.00"], ["Bote 5 L", "$813.00"], ["Porrón 20 L", "$2,009.00"]] },
        { id: "soft", n: "Soft", g: "lavanderia", t: "Acabado final", u: "piezas",
          d: "Suavizante de telas concentrado, al final del proceso.",
          info: [["Uso", "30 ml por carga de 4–5 kg"]],
          img: [], mono: ["Soft", "suavizante"],
          cols: ["Precio"],
          sz: [["Envase 1 L", "$187.00"], ["Envase 3.5 L", "$561.00"], ["Porrón 20 L", "$2,376.50"]] },
        { id: "somthinelse", n: "Somthin’else", g: "lavanderia", t: "Textiles delicados", u: "piezas",
          d: "Shampoo neutro multiusos de pH neutro para textiles delicados, blancos, toallas y superficies.",
          img: [], mono: ["Somthin’else", "pH neutro"],
          cols: ["Precio"],
          sz: [["Envase 1 L", "$235.00"], ["Envase 3.5 L", "$703.00"], ["Porrón 20 L", "$2,841.00"]] },
        { id: "brite", n: "Brite", g: "banos", t: "Baños y mantenimiento", u: "piezas",
          d: "Limpiador líquido para baños. También ayuda a limpiar la lavadora y remover sarro.",
          img: [], mono: ["Brite", "baños"],
          cols: ["Precio"],
          sz: [["1 L", "$181.00"], ["3.5 L", "$543.00"], ["5 L", "$719.00"], ["20 L", "$1,757.50"]] },
        { id: "brite-gel", n: "Brite Gel", g: "banos", t: "Baños y mantenimiento", u: "piezas",
          d: "Presentación en gel con mayor adherencia en azulejos, WC y regaderas.",
          img: [], mono: ["Brite Gel", "baños"],
          cols: ["Precio"],
          sz: [["1 L", "$192.00"], ["3.5 L", "$576.00"], ["5 L", "$776.00"], ["20 L", "$1,966.00"]] }
      ]
    },

    /* ---------------- COBERTORES (HOGAR) ---------------- */
    cobertores: {
      file: "catalogo-cobertores.html",
      name: "Cobertores",
      title: "Cobertores",
      seo: "Cobertores MALAK Otoño Invierno: Nimbus, Bruma, Glaze y Boutique. Medidas, materiales, colores y estampados.",
      area: "Hogar",
      lead: "Cuatro líneas de Nimbus a Boutique: la tela y el gramaje suben en cada una. Toca un diseño para verlo.",
      hero: "cobertores/bruma-cobalto.webp",
      heroAlt: "Cobertor Bruma Cobalto",
      cta: "Cotizar cobertores",
      qty: 1,
      note: "La calidad y el gramaje de las telas aumentan de Nimbus a Boutique.",
      compare: {
        type: "table",
        title: "Compara las cuatro líneas",
        text: "Telas, relleno y medidas de cada línea.",
        head: ["Línea", "Vista 1", "Vista 2", "Relleno", "Medidas"],
        rows: [
          ["Nimbus", "Flannel 180 g/m²", "Flannel 180 g/m²", "Guata 120 g/m²", "1.80×2.20 · 2.40×2.20 m"],
          ["Bruma", "Flannel 200 g/m²", "Borrega 180 g/m²", "Guata 150 g/m²", "2.05×2.30 · 2.40×2.30 m"],
          ["Glaze", "Flannel Jacquard 210 g/m²", "Floofy liso 200 g/m²", "Guata 150 g/m²", "2.05×2.30 · 2.40×2.30 m"],
          ["Boutique", "Premium Rabbit 300 g/m²", "Floofy liso 200 g/m²", "Guata 150 g/m²", "2.05×2.20 · 2.40×2.20 m"]
        ]
      },
      products: [
        { id: "nimbus", n: "Nimbus", g: "", t: "Flannel · entrada a la marca", u: "piezas", fit: "contain",
          d: "Doble vista con ambos lados en flannel estampado. Cada foto muestra las dos vistas del diseño.",
          info: [["Vista 1 y 2", "Flannel 180 g/m²"], ["Relleno", "Guata 120 g/m²"]],
          img: [],
          cols: ["Medida"],
          sz: [["Matrimonial", "1.80×2.20 m"], ["King", "2.40×2.20 m"]],
          c: photos("cobertores/nimbus-", ["Bombay", "Imperial", "Madison", "Cañón Verde", "Suspiro", "Merlot", "Francia", "Lavanda", "Milán", "Sfera"],
            ["bombay.webp", "imperial.webp", "madison.webp", "canon-verde.webp", "suspiro.webp", "merlot.webp", "francia.webp", "lavanda.webp", "milan.webp", "sfera.webp"]) },
        { id: "bruma", n: "Bruma", g: "", t: "Borrega · línea intermedia", u: "piezas",
          d: "Un lado flannel y el otro borrega, en 10 colores lisos y 10 estampados.",
          info: [["Vista 1", "Flannel 200 g/m²"], ["Vista 2", "Borrega 180 g/m²"], ["Relleno", "Guata 150 g/m²"]],
          img: [],
          cols: ["Medida"],
          sz: [["Matr. Jumbo", "2.05×2.30 m"], ["King", "2.40×2.30 m"]],
          c: photos("cobertores/bruma-", ["Negro", "Lila", "Vino", "Verde", "Oro", "Azul", "Plata", "Capuchino", "Chedron", "Avellana", "Cobre", "Francesa", "Mitzi", "Olivia", "Amour", "Otoño", "Cobalto", "Black", "Olimpo", "Napolitano"],
            ["negro.webp", "lila.webp", "vino.webp", "verde.webp", "oro.webp", "azul.webp", "plata.webp", "capuchino.webp", "chedron.webp", "avellana.webp", "cobre.webp", "francesa.webp", "mitzi.webp", "olivia.webp", "amour.webp", "otono.webp", "cobalto.webp", "black.webp", "olimpo.webp", "napolitano.webp"]) },
        { id: "glaze", n: "Glaze", g: "", t: "Jacquard · línea premium", u: "piezas",
          d: "Jacquard satinado con brillo metálico y reverso Floofy liso.",
          info: [["Vista 1", "Flannel Jacquard 210 g/m²"], ["Vista 2", "Floofy liso 200 g/m²"], ["Relleno", "Guata 150 g/m²"]],
          img: [],
          cols: ["Medida"],
          sz: [["Matr. Jumbo", "2.05×2.30 m"], ["King", "2.40×2.30 m"]],
          c: photos("cobertores/glaze-", ["Verde", "Lila", "Vino", "Café", "Negro", "Coral", "Chedron", "Gris Oxford", "Azul", "Capuchino"],
            ["verde.webp", "lila.webp", "vino.webp", "cafe.webp", "negro.webp", "coral.webp", "chedron.webp", "gris-oxford.webp", "azul.webp", "capuchino.webp"]) },
        { id: "boutique", n: "Boutique", g: "", t: "Premium Rabbit · línea insignia", u: "piezas",
          d: "Pelo de conejo estampado con máxima suavidad y reverso Floofy liso.",
          info: [["Vista 1", "Premium Rabbit 300 g/m²"], ["Vista 2", "Floofy liso 200 g/m²"], ["Relleno", "Guata 150 g/m²"]],
          img: [],
          cols: ["Medida"],
          sz: [["Matr. Jumbo", "2.05×2.20 m"], ["King", "2.40×2.20 m"]],
          c: photos("cobertores/boutique-", ["Verde", "Negro", "Vino", "Marfil", "Plata", "Gris Oxford"],
            ["verde.webp", "negro.webp", "vino.webp", "marfil.webp", "plata.webp", "gris-oxford.webp"]) }
      ]
    }
  };

  /* Mosaico de la portada (orden y tamaño de cada categoría). */
  const cats = [
    { id: "toallas", s: "hotel", d: "Líneas blancas, alberca y color", img: "web/toallas-toalla-egipcia.webp", size: "big" },
    { id: "sabanas", s: "hotel", d: "Juegos de 180 a 500 hilos", img: "web/sabanas-sabana-300-hilos.webp", size: "wide" },
    { id: "cobertores", s: "hogar", d: "Nimbus, Bruma, Glaze y Boutique", img: "cobertores/bruma-cobalto.webp" },
    { id: "almohadas", s: "hotel", d: "Estándar, king y foam", img: "web/almohadas-almohada-500-hilos.webp" },
    { id: "colchas", s: "hotel", d: "Imperial y Burdeos", img: "web/colchas-imperial-gris.webp" },
    { id: "duvet", s: "hotel", d: "Insertos y funda 300 hilos", img: "web/duvet-funda-duvet.webp" },
    { id: "cubrecolchones", s: "hotel", d: "Transpirable e impermeable", img: "web/cubrecolchones-cubrecolchon-bamboo.webp" },
    { id: "cobertor-ligero", s: "hotel", d: "Flanel 300 gramos" },
    { id: "protectores-almohada", s: "hotel", d: "Cuatro líneas", img: "web/protectores-almohada-protector-almohada.webp", size: "wide" },
    { id: "limpieza", s: "hotel", d: "Línea Swipe para lavandería y baños", size: "wide" },
    { id: "artesanales", s: "hotel", n: "Productos artesanales", d: "Próximamente", soon: true, size: "wide" }
  ];

  const data = { wa: "529511133384", pages, cats };
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  else root.MALAK_DATA = data;

})(this);
