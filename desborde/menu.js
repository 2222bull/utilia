/* Carta base de Desborde: ingredientes, productos, extras y categorías.
   La usan la carta (index.html) y el panel del local (panel/). Los cambios del local llegan aparte en window.OVR. */
(function(){
var ING={
  salsa:{n:'Salsa pomodoro',p:'salsa'}, crema:{n:'Base cremosa',a:'lacteos',base:'crema'}, quesos:{n:'Mix de quesos',a:'lacteos',p:'queso'}, muzza:{n:'Queso muzzarella',a:'lacteos',p:'queso'},
  aceite:{n:'Aceite de oliva'}, albahaca:{n:'Albahaca',p:'albahaca'}, pepperoni:{n:'Pepperoni',p:'pepperoni'}, ricota:{n:'Ricota',a:'lacteos',p:'ricota'},
  crunch:{n:'Crunch de pepperoni',p:'crunch'}, crudo:{n:'Jamón crudo',p:'crudo'}, rucula:{n:'Rúcula',p:'rucula'}, parm:{n:'Parmesano',a:'lacteos',p:'parm'},
  confitado:{n:'Tomate confitado',p:'cherry'}, pesto:{n:'Pesto de albahaca',a:'frutos',p:'pesto'}, nueces:{n:'Nueces tostadas',a:'frutos',p:'nuez'},
  papa:{n:'Papa marinada',p:'papa'}, panceta:{n:'Panceta',p:'panceta'}, romero:{n:'Romero',p:'romero'}, pimienta:{n:'Pimienta'},
  carne:{n:'Carne especiada',p:'carne'}, cebollac:{n:'Cebolla colorada',p:'cebolla'}, jalapeno:{n:'Jalapeños',p:'jalapeno'},
  pollo:{n:'Pollo marinado',p:'pollo'}, perejil:{n:'Perejil',p:'perejil'}, gorgonzola:{n:'Gorgonzola',a:'lacteos',p:'azul'},
  roquefort:{n:'Roquefort',a:'lacteos',p:'azul'}, fontina:{n:'Fontina',a:'lacteos',p:'queso'}, yema:{n:'Yema de huevo',a:'huevo',p:'yema'}, cebolla:{n:'Cebolla',p:'cebolla'},
  jamoncocido:{n:'Jamón',p:'jamon'}, morronasado:{n:'Morrón asado',p:'morron'}, huevoduro:{n:'Huevo duro',a:'huevo',p:'huevo'},
  quesocrema:{n:'Queso crema',a:'lacteos',p:'ricota'}, bondiola:{n:'Bondiola',p:'crudo'}, garbanzo:{n:'Fainá de garbanzo',fixed:1}, naranja:{n:'Naranja',p:'naranja'}
};
var EXTRAS=[
  {k:'x_jamon',n:'Jamón',$:50,p:'jamon'},{k:'x_panceta',n:'Panceta',$:50,p:'panceta'},{k:'x_cheddar',n:'Cheddar',$:50,p:'cheddar',a:'lacteos'},
  {k:'x_aceituna',n:'Aceituna',$:30,p:'aceituna'},{k:'x_huevo',n:'Huevo duro',$:20,p:'huevo',a:'huevo'},{k:'x_tomate',n:'Tomate',$:20,p:'tomate'},
  {k:'x_albahaca',n:'Albahaca',$:20,p:'albahaca'},{k:'x_morron',n:'Morrón',$:20,p:'morron'},{k:'x_cebolla',n:'Cebolla',$:20,p:'cebolla'},
  {k:'x_carne',n:'Carne',$:70,p:'carne'},{k:'x_pollo',n:'Pollo',$:60,p:'pollo'}
];
var NAP=p=>[{n:'Napolitana',d:'tamaño único',$:p}];
var PIZZAS=[
  {id:'margarita',c:'nap',n:'Margarita',ing:['salsa','quesos','aceite','albahaca'],sizes:NAP(540)},
  {id:'pepperoni',c:'nap',n:'Pepperoni',ing:['salsa','quesos','pepperoni','ricota','aceite','crunch'],sizes:NAP(580)},
  {id:'prosciutto',c:'nap',n:'Prosciutto',ing:['salsa','quesos','crudo','rucula','parm','aceite'],sizes:NAP(660)},
  {id:'capresse',c:'nap',n:'Capresse',ing:['salsa','quesos','confitado','pesto','nueces'],sizes:NAP(610)},
  {id:'montanara',c:'nap',n:'La Montanara',ing:['salsa','quesos','papa','panceta','romero','pimienta'],sizes:NAP(590)},
  {id:'fiamma',c:'nap',n:'La Fiamma',ing:['salsa','quesos','carne','cebollac','jalapeno'],sizes:NAP(610)},
  {id:'pollo',c:'nap',n:'Pollo Napoli',ing:['salsa','quesos','pollo','cebollac','perejil','aceite'],sizes:NAP(610)},
  {id:'formaggi',c:'nap',n:'4 Formaggi',ing:['salsa','muzza','gorgonzola','roquefort','fontina'],sizes:NAP(640)},
  {id:'carbonara',c:'nap',n:'Carbonara',ing:['crema','muzza','parm','panceta','yema'],sizes:NAP(590)},
  {id:'fugazzeta',c:'nap',n:'Fugazzeta',ing:['cebolla','quesos'],sizes:NAP(550)},
  {id:'calzone-capresse',c:'calzone',shape:'calzone',n:'Calzone Capresse',ing:['salsa','confitado','pesto','albahaca','muzza'],sizes:[{n:'Calzone',d:'tamaño único',$:590}]},
  {id:'calzone-clasico',c:'calzone',shape:'calzone',n:'Calzone Clásico',ing:['salsa','carne','jamoncocido','morronasado','cebolla','huevoduro','muzza'],sizes:[{n:'Calzone',d:'tamaño único',$:610}]},
  {id:'calzone-pollo',c:'calzone',shape:'calzone',n:'Calzone de Pollo',ing:['salsa','quesos','cebollac','pollo','perejil'],sizes:[{n:'Calzone',d:'tamaño único',$:610}]},
  {id:'calzone-panucci',c:'calzone',shape:'calzone',n:'Calzone Panucci',ing:['quesocrema','rucula','confitado','bondiola','parm'],sizes:[{n:'Calzone',d:'tamaño único',$:640}]},
  {id:'muzza-metro',c:'metro',rect:1,n:'Muzza al metro',ing:['salsa','muzza'],sizes:[{n:'Porción',d:'1 porción',$:240},{n:'Metro',d:'entera',$:900}]},
  {id:'pizza-metro',c:'metro',rect:1,n:'Pizza al metro',ing:['salsa'],sizes:[{n:'Porción',d:'1 porción',$:180},{n:'Metro',d:'entera',$:680}]},
  {id:'figazza',c:'metro',rect:1,n:'Figazza',d:'Figazza de cebolla.',ing:['cebolla'],sizes:[{n:'Figazza',d:'precio de carta',$:210}]},
  {id:'faina',c:'metro',rect:1,n:'Fainá',d:'Fainá de garbanzo.',ing:['garbanzo'],sizes:[{n:'Porción',d:'1 porción',$:145}]},
  {id:'faina-muzza',c:'metro',rect:1,n:'Fainá con muzza',d:'Fainá con muzzarella fundida.',ing:['garbanzo','muzza'],sizes:[{n:'Porción',d:'1 porción',$:190}]},
  {id:'faina-casa',c:'metro',rect:1,n:'Fainá de la casa',d:'Fainá con romero, naranja y cebolla colorada.',ing:['garbanzo','romero','naranja','cebollac'],sizes:[{n:'Porción',d:'1 porción',$:210}]}
];
PIZZAS.forEach(p=>{if(p.d)return;const l=p.ing.map(k=>ING[k].n.toLowerCase());p.d=(l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0]).replace(/^./,c=>c.toUpperCase())+'.'});
var PHOTOS=['margarita','pepperoni','prosciutto','capresse','montanara','fiamma','pollo','formaggi','carbonara','fugazzeta','pizza-metro','muzza-metro'];
PIZZAS.forEach(function(p){p.img='img/'+p.id+'.webp';if(PHOTOS.indexOf(p.id)>=0)p.photo=1;});
window.C3={cats:[{c:'nap',n:'Napolitanas'},{c:'calzone',n:'Calzones'},{c:'metro',n:'Al metro, fainá y figazza'}],ING:ING,extras:EXTRAS,items:PIZZAS};
})();
