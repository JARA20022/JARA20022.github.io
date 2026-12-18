// Configuración de ejemplo. Precios en soles. El teléfono lleva código de país y solo dígitos.
// Para cambiar la carta conserva los identificadores que usan las fotos y los combos.
const TIENDA = {
  nombre:'Perú IRodrigo Fast', telefono:'51902104462',
  portada:['brava','pollo','pobre'],
  productos:{
    brava:{nombre:'Doble Brava',precio:24.90,tipo:'Burgers',tag:'La favorita de la casa',nota:'¡Doble cheddar!',titulo:['Doble','Brava'],texto:'Dos carnes a la plancha, doble cheddar, tocino crocante y nuestra salsa de ají amarillo.',quitar:['Tocino','Cheddar','Cebolla','Tomate','Lechuga','Salsa de ají']},
    pollo:{nombre:'Pollo Crujiente',precio:19.90,tipo:'Burgers',tag:'La más crocante',nota:'¡Con mayo de ají!',titulo:['Pollo','Crujiente'],texto:'Pollo empanizado, ensalada de col morada y mayonesa de ají amarillo en pan brioche.',quitar:['Ensalada de col','Mayonesa de ají']},
    pobre:{nombre:'A lo Pobre',precio:21.90,tipo:'Burgers',tag:'Con sabor a barrio',nota:'¡Papas al hilo!',titulo:['A lo','Pobre'],texto:'Carne a la plancha, huevo frito, papas al hilo y lechuga con salsa de la casa.',quitar:['Huevo','Papas al hilo','Lechuga','Salsa de la casa']},
    clasica:{nombre:'La Clásica',precio:16.90,tipo:'Burgers',texto:'Carne de res, queso cheddar, pepinillos y lechuga en pan con ajonjolí.',quitar:['Cheddar','Pepinillos','Lechuga']},
    verde:{nombre:'La Verde',precio:18.90,tipo:'Burgers',texto:'Hamburguesa de quinua, palta, cebolla morada, tomate y lechuga.',quitar:['Palta','Cebolla','Tomate','Lechuga']},
    salchi:{nombre:'Salchi de barrio',precio:13.90,tipo:'Piqueos',texto:'Papas fritas con salchicha dorada, kétchup y mostaza.',quitar:['Kétchup','Mostaza']},
    bbq:{nombre:'Alitas BBQ',precio:18.90,tipo:'Piqueos',texto:'Seis alitas bañadas en salsa BBQ con un toque ahumado.'},
    papas:{nombre:'Papas doradas',precio:7.90,tipo:'Piqueos',texto:'Papas fritas crocantes con un toque de sal.',quitar:['Sal']},
    chicha:{nombre:'Chicha morada',precio:5.90,tipo:'Bebidas',texto:'Maíz morado, piña, canela y limón. Vaso de 400 ml.',quitar:['Hielo']},
    maracuya:{nombre:'Maracuyá',precio:6.90,tipo:'Bebidas',texto:'Refresco de maracuyá y hierbabuena. Vaso de 400 ml.',quitar:['Hielo','Hierbabuena']},
    pareja:{nombre:'Dúo de barrio',precio:49.90,tipo:'Combos',texto:'Dos Clásicas, una porción de papas doradas y dos chichas moradas.',incluye:['clasica','clasica','papas','chicha','chicha'],fotos:['clasica','papas','chicha']},
    bajon:{nombre:'Combo Bravo',precio:32.90,tipo:'Combos',texto:'Una Doble Brava, papas doradas y un refresco de maracuyá.',incluye:['brava','papas','maracuya'],fotos:['brava','papas','maracuya']}
  },
  // Arma tu burger parte de un pan brioche y la base elegida.
  bases:{'Carne de res':{precio:13.90,foto:'clasica'},'Pollo crocante':{precio:15.90,foto:'pollo'},'Quinua':{precio:14.90,foto:'verde'},'Doble carne':{precio:19.90,foto:'brava'}},
  quesos:{'Sin queso':0,'Cheddar':2,'Mozzarella':2.5},
  vegetales:['Lechuga','Tomate','Cebolla','Pepinillos'],
  salsas:['Ají amarillo','Mayonesa','Kétchup','BBQ','Sin salsa'],
  extras:{'Tocino':3.5,'Huevo frito':2.5,'Palta':3,'Papas al hilo':2,'Cheddar extra':2},
  combo:{'Solo burger':0,'Papas + chicha':10,'Papas + maracuyá':11}
};
