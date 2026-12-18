// Cambia los precios en soles y el teléfono con código de país. Mantén los identificadores.
const TIENDA = {
  whatsapp:'51902104462',
  destacados:['fresa','b0','b3','b6'],
  tamanos:[{oz:12,extra:0},{oz:16,extra:3},{oz:20,extra:6}],
  extras:{'Crema batida':2,'Galleta triturada':2,'Chips de chocolate':2.5,'Fresa en trozos':3},
  bebidas:{
    fresa:{nombre:'Fresa Crunch',tipo:'Milkshake',precio:14.90,desc:'Helado de vainilla, fresas frescas y galleta crocante, con crema batida y salsa de fresa.',fondo:'#ffbfd2',tinta:'#870e36',fruta:[0,1,2,0,1],salsa:'#ed3465'},
    b0:{nombre:'Choco Cookie',tipo:'Milkshake',precio:15.90,desc:'Helado de chocolate, galleta de cacao, fudge y una nube de crema batida.',fondo:'#e9c3a9',tinta:'#511e1b',fruta:[4,5,5,4,5],salsa:'#703317'},
    b1:{nombre:'Menta Chip',tipo:'Milkshake',precio:14.90,desc:'Helado de menta, trocitos de chocolate y crema batida con hojas de menta.',fondo:'#b5edd9',tinta:'#115549',fruta:[6,5,6,5,6],salsa:'#40937b'},
    b2:{nombre:'Candy Pop',tipo:'Milkshake',precio:15.90,desc:'Helado de vainilla con grageas de colores, gomitas, crema batida y una cereza.',fondo:'#dfcaff',tinta:'#521c70',fruta:[7,11,7,7,11],salsa:'#a963f2'},
    b3:{nombre:'Caramel Latte',tipo:'Frappé',precio:13.90,desc:'Café espresso, leche y hielo frappé con caramelo, crema batida y barquillo.',fondo:'#ffda9d',tinta:'#6f2d0f',fruta:[9,8,11,8,9],salsa:'#cd6418'},
    b4:{nombre:'Moka Dream',tipo:'Frappé',precio:14.90,desc:'Café y cacao con hielo, leche, crema batida y virutas de chocolate.',fondo:'#edc6b3',tinta:'#61271c',fruta:[8,5,8,5,10],salsa:'#8c4c30'},
    b5:{nombre:'Matcha Ice',tipo:'Frappé',precio:15.90,desc:'Té matcha batido con leche y hielo, crema suave y un toque extra de matcha.',fondo:'#d6eab1',tinta:'#345015',fruta:[10,6,10,6,10],salsa:'#84ae46'},
    b6:{nombre:'Mango Sol',tipo:'Batido',precio:11.90,desc:'Mango, zumo de naranja y hielo, con cubitos de mango fresco por encima.',fondo:'#ffde83',tinta:'#81370a',fruta:[12,10,12,12,10],salsa:'#fa9501'},
    b7:{nombre:'Berry Mix',tipo:'Batido',precio:13.90,desc:'Arándanos y frambuesas con yogur natural, hielo y menta fresca.',fondo:'#d8b9eb',tinta:'#541658',fruta:[13,14,6,14,13],salsa:'#9a2879'},
    b8:{nombre:'Fresa Banana',tipo:'Batido',precio:12.90,desc:'Plátano y fresas licuados con leche fría, rodajas de fruta y un toque de miel.',fondo:'#ffc5ae',tinta:'#82222b',fruta:[15,0,1,15,0],salsa:'#f55b55'}
  },
  combos:{
    duo:{nombre:'Dúo Crunch',items:['fresa','b0'],precio:26.90},
    tarde:{nombre:'Pausa de café',items:['b3','b4'],precio:24.90},
    tropical:{nombre:'Dúo Frutal',items:['b6','b7'],precio:21.90}
  }
};
