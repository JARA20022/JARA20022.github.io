// Edita aquí el teléfono, la carta y los precios (en soles).
const TIENDA = {
 whatsapp:'51902104462',
 destacados:['a0','a4','b0'],
 extras:{
  c3:{nombre:'Ají de la casa',precio:2}, c4:{nombre:'Salsa criolla',precio:3},
  c5:{nombre:'Arroz blanco',precio:4}, c6:{nombre:'Plátano frito',precio:5},
  c7:{nombre:'Huacatay',precio:2}, c8:{nombre:'Limón extra',precio:1}
 },
 // Precios en orden de tamaño. Los códigos de extras corresponden a los de arriba.
 platos:{
  a0:{nombre:'Ceviche de pescado',tipo:'Costa',desc:'Pescado en leche de tigre con ají limo, cebolla morada, choclo, cancha y camote.',precios:[22,34,62],extras:['c3','c4','c8','c5']},
  b0:{nombre:'Juane de gallina',tipo:'Selva',desc:'Arroz sazonado con palillo, gallina, huevo y aceituna, envuelto en hoja de bijao.',precios:[15,24,45],extras:['c6','c4','c3','c8']},
  a4:{nombre:'Pachamanca a la olla',tipo:'Sierra',desc:'Pollo y cerdo al huacatay con papa, camote, choclo y habas tiernas.',precios:[24,38,70],extras:['c7','c4','c3','c5']},
  a1:{nombre:'Lomo saltado',tipo:'Costa',desc:'Lomo de res al wok con tomate, cebolla y sillao, acompañado de papas fritas y arroz.',precios:[21,33,60],extras:['c3','c5','c6','c7']},
  a6:{nombre:'Causa limeña',tipo:'Entradas',desc:'Capas de papa amarilla al ají y limón, rellenas de pollo y palta.',precios:[9,15,27],extras:['c3','c4','c8']},
  a7:{nombre:'Papa a la huancaína',tipo:'Entradas',desc:'Papas sancochadas con crema de ají amarillo y queso fresco, huevo y aceituna.',precios:[8,13,24],extras:['c4','c7']},
  a8:{nombre:'Ocopa arequipeña',tipo:'Entradas',desc:'Papa con salsa de huacatay, maní y queso fresco, servida con huevo duro.',precios:[9,14,26],extras:['c3','c4']},
  a2:{nombre:'Arroz con mariscos',tipo:'Costa',desc:'Arroz al fondo de pescado con langostinos, calamar, conchas y un toque de ají panca.',precios:[23,36,68],extras:['c3','c4','c8']},
  a3:{nombre:'Ají de gallina',tipo:'Costa',desc:'Gallina deshilachada en crema de ají amarillo, con papa, arroz, huevo y aceituna.',precios:[16,26,48],extras:['c5','c4','c3']},
  a5:{nombre:'Chicharrón de cerdo',tipo:'Sierra',desc:'Trozos de cerdo dorado con mote, camote frito y salsa criolla.',precios:[19,30,56],extras:['c3','c4','c7','c8']},
  b1:{nombre:'Tacacho con cecina',tipo:'Selva',desc:'Plátano verde asado y machacado con chicharrón, cecina ahumada y chorizo.',precios:[19,30,56],extras:['c6','c4','c3','c5']},
  b2:{nombre:'Patarashca de pescado',tipo:'Selva',desc:'Pescado asado en hoja de bijao con sachaculantro, cebolla y yuca.',precios:[22,35,65],extras:['c3','c6','c5','c8']},
  b3:{nombre:'Chaufa amazónico',tipo:'Selva',desc:'Arroz salteado con cecina, chorizo, huevo y cebollita china.',precios:[18,28,52],extras:['c6','c3','c4']},
  b4:{nombre:'Mondongo',tipo:'Sopas',alias:'patasca sierra',desc:'Caldo de cocción lenta con mondongo de res, mote blanco y hierbas frescas.',precios:[12,20,36],extras:['c3','c8','c4']},
  b5:{nombre:'Patachi',tipo:'Sopas',alias:'sierra trigo',desc:'Sopa andina de trigo pelado con carne, papa, arvejas y zanahoria.',precios:[11,18,34],extras:['c3','c8']},
  b6:{nombre:'Caldo de gallina',tipo:'Sopas',desc:'Caldo con presa de gallina, fideos, papa amarilla, huevo y cebolla china.',precios:[13,21,39],extras:['c3','c8','c5']},
  b7:{nombre:'Picarones',tipo:'Postres',desc:'Aros de zapallo y camote recién fritos, bañados en miel de chancaca.',precios:[7,12,22],extras:[]},
  b8:{nombre:'Mazamorra morada',tipo:'Postres',desc:'Maíz morado, piña y manzana con canela y clavo de olor.',precios:[6,10,18],extras:[]},
  c0:{nombre:'Chicha morada',tipo:'Bebidas',desc:'Refresco de maíz morado con piña, manzana, canela y limón.',precios:[5,8,15],extras:[]},
  c1:{nombre:'Maracuyá',tipo:'Bebidas',desc:'Refresco de pulpa de maracuyá con hielo y hierbabuena.',precios:[5,8,15],extras:[]},
  c2:{nombre:'Limonada',tipo:'Bebidas',desc:'Limón recién exprimido con hielo y hojas de hierbabuena.',precios:[5,8,15],extras:[]}
 }
};
