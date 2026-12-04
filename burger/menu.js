/* Carta base de Burger Bull: ingredientes, qué lleva cada producto y extras.
   Lo usan la carta (index.html) y el panel del local (panel/). Los cambios del local llegan aparte en window.OVR. */
var i = (...a) => a;
var ING = {
  panpapa: { fly: false, n: "Pan de papa", img: i("pan"), a: ["gluten"], s: 1.5, c: 1 },
  brioche: { fly: false, n: "Pan brioche", img: i("pan"), a: ["gluten", "huevo", "lacteos"], s: 1.5, c: 1 },
  panchile: { fly: false, n: "Pan con chile", img: i("pan-chile"), a: ["gluten"], s: 1.5, c: 1 },
  panintegral: { fly: false, n: "Pan integral", img: i("pan-integral"), a: ["gluten"], s: 1.5, c: 1 },
  carne: { n: "Doble carne smash", img: i("carne"), s: 1.25, c: 2 },
  carne3: { n: "Triple carne smash", img: i("carne"), s: 1.25, c: 3 },
  medallon: { n: "Medallón 180 g", img: i("carne"), s: 1.35, c: 1 },
  cheddar: { n: "Cheddar", img: i("cheddar"), a: ["lacteos"], s: 1, c: 2 },
  pepperjack: { n: "Pepper jack", img: i("muzza-1", "muzza-2"), a: ["lacteos"], s: .9, c: 2 },
  cebolla: { n: "Cebolla", img: i("cebolla-blanca"), s: .9, c: 2 },
  cebcaram: { n: "Cebolla caramelizada", img: i("cebolla-caramelizada"), s: 1, c: 2 },
  cebmorada: { n: "Cebolla morada", img: i("cebolla-morada-1", "cebolla-morada-2", "cebolla-morada-3"), s: .85, c: 3 },
  pepinillos: { n: "Pepinillos", img: i("pepinillo-1", "pepinillo-2", "pepinillo-3"), s: .6, c: 4 },
  salsabull: { n: "Salsa Bull", img: i("salsa-bull"), a: ["huevo", "mostaza"], s: .8, c: 1 },
  chipotle: { n: "Mayo chipotle", img: i("salsa-bull"), a: ["huevo"], s: .8, c: 1 },
  mielmostaza: { n: "Mayo miel y mostaza", img: i("miel"), a: ["huevo", "mostaza"], s: .8, c: 1 },
  alioli: { n: "Alioli vegano", img: i("salsa-bull"), s: .8, c: 1 },
  bbq: { n: "BBQ", img: i("bbq"), s: .75, c: 1 },
  panceta: { n: "Panceta", img: i("panceta-1", "panceta-2"), s: 1, c: 3 },
  jalapenos: { n: "Jalapeños", img: i("jalapeno-1", "jalapeno-2"), s: .7, c: 3 },
  azul: { n: "Queso azul", img: i("queso-azul-1", "queso-azul-2", "queso-azul-3"), a: ["lacteos"], s: .7, c: 3 },
  rucula: { n: "Rúcula", img: i("rucula-1", "rucula-2", "rucula-hoja"), s: .85, c: 3 },
  pollo: { n: "Pollo frito", img: i("pollo"), a: ["gluten", "huevo"], s: 1.3, c: 1 },
  coleslaw: { n: "Coleslaw", img: i("coleslaw"), a: ["huevo"], s: 1, c: 2 },
  veggie: { n: "Medallón vegetal", img: i("veggie"), a: ["gluten"], s: 1.3, c: 1 },
  qvegano: { n: "Queso vegano", img: i("cheddar"), s: 1, c: 1 },
  palta: { n: "Palta", img: i("palta"), s: 1, c: 2 },
  tomate: { n: "Tomate", img: i("tomate"), s: .85, c: 2 },
  lechuga: { n: "Lechuga", img: i("lechuga"), s: 1.1, c: 2 },
  huevo: { n: "Huevo a la plancha", img: i("huevo"), a: ["huevo"], s: 1, c: 1 },
  papas: { n: "Papas", img: i("papas"), s: 1.2, c: 2 },
  salsacheddar: { n: "Salsa cheddar", img: i("cheddar"), a: ["lacteos"], s: .9, c: 2 },
  verdeo: { n: "Verdeo", img: i(), c: 0 },
  aro: { n: "Aros de cebolla", img: i("aro-cebolla"), a: ["gluten", "huevo"], s: 1, c: 3 },
  dip: { n: "Dip Bull", img: i("salsa-bull"), a: ["huevo", "mostaza"], s: .8, c: 1 },
  sal: { n: "Sal en escamas", img: i(), c: 0 }
};
var D = window.BURGER.items, img = (x) => "img/prod/" + x.img.split("/").pop();
var ingOf = { clasica: ["carne", "cheddar", "cebolla", "pepinillos", "salsabull", "panpapa"], bacon: ["carne", "cheddar", "panceta", "cebcaram", "bbq", "brioche"],
  diablo: ["carne", "pepperjack", "jalapenos", "cebmorada", "chipotle", "panchile"], blue: ["medallon", "azul", "rucula", "cebcaram", "brioche"],
  triple: ["carne3", "cheddar", "pepinillos", "salsabull", "panpapa"], chicken: ["pollo", "coleslaw", "pepinillos", "mielmostaza", "brioche"],
  verde: ["veggie", "qvegano", "palta", "tomate", "lechuga", "alioli", "panintegral"], papasbull: ["papas", "salsacheddar", "panceta", "verdeo"], aros: ["aro", "dip"], papas: ["papas", "sal"] };
window.C3 = {
  table: "plancha", light: 0xffd2a0, sizeLabel: "¿Sola o en combo?", hint: "Deslizá para ver más · tocá la del centro y saltan sus ingredientes",
  cats: [{ c: "burgers", n: "Burgers" }, { c: "acomp", n: "Para acompañar" }, { c: "bebidas", n: "Bebidas" }],
  ING, extras: [{ k: "carne", n: "Medallón extra", $: 120 }, { k: "cheddar", n: "Cheddar extra", $: 40 }, { k: "panceta", n: "Panceta", $: 70 }, { k: "jalapenos", n: "Jalapeños", $: 30 }, { k: "huevo", n: "Huevo a la plancha", $: 50 }],
  items: D.map((x) => ({ id: x.id, c: x.cat, n: x.n, d: x.desc, tag: x.tag, img: img(x), shape: "free", ing: ingOf[x.id], noExtras: x.cat !== "burgers",
    sizes: x.cat === "burgers" ? [{ n: "Sola", d: "la burger", $: x.p }, { n: "Combo", d: "+ papas y bebida", $: x.p + 190 }] : [{ n: "Porción", d: "", $: x.p }] }))
};

