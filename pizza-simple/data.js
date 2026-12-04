/* Cartas de muestra: precios en pesos uruguayos, inventados para la demo. */
window.BURGER = {
  extras: [
    { id: "carne", n: "Medallón extra", p: 120 },
    { id: "cheddar", n: "Cheddar extra", p: 40 },
    { id: "panceta", n: "Panceta", p: 70 },
    { id: "jalapenos", n: "Jalapeños", p: 30 },
    { id: "huevo", n: "Huevo a la plancha", p: 50 }
  ],
  combo: { n: "Hacelo combo", d: "papas + bebida", p: 190 },
  items: [
    { id: "clasica", cat: "burgers", n: "Bull Clásica", img: "img/b-clasica.webp", p: 390, tag: "La de siempre",
      desc: "Doble smash con bordes crocantes, cheddar derretido y nuestra salsa Bull.", ing: ["Doble carne smash", "Cheddar", "Cebolla", "Pepinillos", "Salsa Bull", "Pan de papa"] },
    { id: "bacon", cat: "burgers", n: "Toro Bacon", img: "img/b-bacon.webp", p: 460, tag: "Más pedida",
      desc: "Doble carne, cheddar, panceta bien crocante y cebolla caramelizada con BBQ.", ing: ["Doble carne smash", "Cheddar", "Panceta", "Cebolla caramelizada", "BBQ", "Pan brioche"] },
    { id: "diablo", cat: "burgers", n: "Picante del Diablo", img: "img/b-diablo.webp", p: 450, tag: "Pica",
      desc: "Pepper jack, jalapeños frescos y mayo de chipotle. Para valientes.", ing: ["Doble carne smash", "Pepper jack", "Jalapeños", "Cebolla morada", "Mayo chipotle", "Pan con chile"] },
    { id: "blue", cat: "burgers", n: "Blue Bull", img: "img/b-blue.webp", p: 480,
      desc: "Medallón alto jugoso, queso azul cremoso, rúcula y cebolla caramelizada.", ing: ["Medallón 180 g", "Queso azul", "Rúcula", "Cebolla caramelizada", "Pan brioche"] },
    { id: "triple", cat: "burgers", n: "Triple Bull", img: "img/b-triple.webp", p: 540, tag: "Hambre de toro",
      desc: "Tres smash, tres fetas de cheddar y pepinillos. Sin vueltas.", ing: ["Triple carne smash", "Triple cheddar", "Pepinillos", "Salsa Bull", "Pan de papa"] },
    { id: "chicken", cat: "burgers", n: "Crispy Chicken", img: "img/b-chicken.webp", p: 420,
      desc: "Pollo frito crocante, coleslaw, pepinillos y mayo de miel y mostaza.", ing: ["Pollo frito", "Coleslaw", "Pepinillos", "Mayo miel y mostaza", "Pan brioche"] },
    { id: "verde", cat: "burgers", n: "Bull Verde", img: "img/b-verde.webp", p: 410, tag: "100% vegetal",
      desc: "Medallón de garbanzos y porotos negros, queso vegano, palta y alioli vegano.", ing: ["Medallón vegetal", "Queso vegano", "Palta", "Tomate", "Lechuga", "Alioli vegano", "Pan integral"] },
    { id: "papasbull", cat: "acomp", n: "Papas Bull", img: "img/b-papasbull.webp", p: 260,
      desc: "Papas gruesas con salsa cheddar, panceta y verdeo.", ing: ["Papas", "Salsa cheddar", "Panceta", "Verdeo"] },
    { id: "aros", cat: "acomp", n: "Aros de cebolla", img: "img/b-aros.webp", p: 220,
      desc: "Rebozados en cerveza, con dip de la casa.", ing: ["Cebolla", "Rebozado de cerveza", "Dip Bull"] },
    { id: "papas", cat: "acomp", n: "Papas fritas", img: "img/b-papas.webp", p: 180,
      desc: "Corte grueso, sal en escamas.", ing: ["Papas", "Sal en escamas"] }
  ]
};

window.PIZZA = {
  sizes: [{ id: "porcion", n: "Porción" }, { id: "entera", n: "Entera · 8 porciones" }],
  items: [
    { id: "muzza", n: "Muzzarella", img: "img/p-muzza.webp", p: 520, ing: ["Salsa de tomate", "Muzzarella", "Orégano"], desc: "La que nunca falla. Mucha muzza, salsa de tomate y orégano." },
    { id: "pepperoni", n: "Pepperoni", img: "img/p-pepperoni.webp", p: 620, tag: "Más pedida", ing: ["Salsa de tomate", "Muzzarella", "Pepperoni"], desc: "Pepperoni que se enrula en el horno y deja sus copitas crocantes." },
    { id: "margherita", n: "Margherita", img: "img/p-margherita.webp", p: 560, ing: ["Salsa de tomate", "Muzzarella fresca", "Albahaca", "Aceite de oliva"], desc: "Tomate, muzzarella fresca en medallones y albahaca." },
    { id: "fugazzeta", n: "Fugazzeta", img: "img/p-fugazzeta.webp", p: 600, ing: ["Muzzarella", "Cebolla", "Orégano"], desc: "Capa generosa de muzzarella y cebolla dulce apenas tostada." },
    { id: "jamon", n: "Jamón y morrones", img: "img/p-jamon.webp", p: 610, ing: ["Salsa de tomate", "Muzzarella", "Jamón", "Morrón asado", "Aceitunas"], desc: "Jamón cocido, morrones asados y aceitunas verdes." },
    { id: "4quesos", n: "Cuatro quesos", img: "img/p-4quesos.webp", p: 650, ing: ["Muzzarella", "Queso azul", "Parmesano", "Provolone"], desc: "Base blanca con muzzarella, azul, parmesano y provolone." },
    { id: "rucula", n: "Rúcula y crudo", img: "img/p-rucula.webp", p: 690, ing: ["Salsa de tomate", "Muzzarella", "Jamón crudo", "Rúcula", "Parmesano", "Cherry"], desc: "Sale del horno y recibe crudo, rúcula, parmesano y cherrys." },
    { id: "hothoney", n: "Hot Honey", img: "img/p-hothoney.webp", p: 660, tag: "Nueva", ing: ["Salsa de tomate", "Muzzarella", "Pepperoni", "Miel picante", "Albahaca"], desc: "Pepperoni con un hilo de miel picante. Dulce, salado y pica." }
  ]
};
PIZZA.items.forEach((x) => (x.pp = Math.round(x.p / 6 / 10) * 10));

window.BEBIDAS = [
  { id: "coca", n: "Coca-Cola 600 ml", p: 120 },
  { id: "coca0", n: "Coca-Cola Zero 600 ml", p: 120 },
  { id: "agua", n: "Agua 500 ml", p: 90 },
  { id: "limonada", n: "Limonada de la casa", p: 150 },
  { id: "cerveza", n: "Cerveza 1 L", p: 260 }
];
