// Importes de demostración en soles. El precio se expresa por envase.
const TIENDA = {
  telefono:'51902104462',
  formatos:[
    {peso:'450 g',precio:89.90,escala:.77},
    {peso:'900 g',precio:149.90,escala:.93},
    {peso:'1.8 kg',precio:259.90,escala:1.07}
  ],
  sabores:[
    {nombre:'Chocolate',archivo:'choc',color:'#ff7628',rgb:'255,111,24',texto:'Cacao intenso, textura cremosa y un toque de chocolate amargo.'},
    {nombre:'Fresa',archivo:'fresa',color:'#ff527b',rgb:'255,47,97',texto:'Fresa dulce y un punto ácido, como un batido de fruta fresca.'},
    {nombre:'Vainilla',archivo:'vainilla',color:'#ffc452',rgb:'255,186,46',texto:'Vainilla suave con notas de helado y un final de crema dulce.'}
  ]
};

// Fichas de muestra. Cada variante incluye nombre y precio por unidad.
const PRODUCTOS = [
  ...TIENDA.sabores.map(s=>({
    nombre:'Whey '+s.nombre, categoria:'Proteínas', imagen:s.archivo, color:s.color,
    texto:s.texto, opciones:TIENDA.formatos.map(f=>[f.peso,f.precio])
  })),
  {nombre:'Vegan Protein',categoria:'Proteínas',imagen:'linea',zona:3,color:'#b2ed47',
   texto:'Proteína vegetal en polvo a base de arveja. Sabor natural.',opciones:[['450 g',99.9],['900 g',169.9]]},
  {nombre:'Creatina Mono',categoria:'Creatinas',imagen:'linea',zona:0,color:'#2de0f2',
   texto:'Creatina monohidratada en polvo, sin sabor.',opciones:[['150 g',64.9],['300 g',109.9],['500 g',159.9]]},
  {nombre:'Pre Workout',categoria:'Preentrenos',imagen:'linea',zona:1,color:'#d386ff',
   texto:'Preentreno en polvo, sabor uva. Presentación en frasco.',opciones:[['150 g',79.9],['300 g',139.9]]},
  {nombre:'Thermo',categoria:'Quemagrasas',imagen:'linea',zona:2,color:'#ff6364',
   texto:'Suplemento en cápsulas. Consulta la etiqueta y los ingredientes antes de elegir.',opciones:[['30 cápsulas',59.9],['60 cápsulas',99.9]]},
  {nombre:'Shaker Pro',categoria:'Accesorios',imagen:'equipo',zona:0,
   texto:'Vaso ahumado con tapa deportiva y esfera mezcladora.',opciones:[['500 ml',29.9],['750 ml',39.9]]},
  {nombre:'Straps de agarre',categoria:'Accesorios',imagen:'equipo',zona:1,
   texto:'Par de correas de agarre con costuras naranjas para trabajo con barra.',opciones:[['Par',34.9]]},
  {nombre:'Cinturón de fuerza',categoria:'Accesorios',imagen:'equipo',zona:2,
   texto:'Cinturón de entrenamiento con doble hebilla metálica. Elige tu talla.',opciones:[['S',99.9],['M',99.9],['L',99.9],['XL',109.9]]},
  {nombre:'Guantes Grip',categoria:'Accesorios',imagen:'equipo',zona:3,
   texto:'Guantes de entrenamiento con dedos libres y ajuste en la muñeca.',opciones:[['S',49.9],['M',49.9],['L',49.9]]},
  {nombre:'Mat de ejercicio',categoria:'Accesorios',imagen:'entreno',zona:0,
   texto:'Colchoneta enrollable con correa para transportar. Elige el grosor.',opciones:[['6 mm',64.9],['10 mm',84.9]]},
  {nombre:'Bandas de resistencia',categoria:'Accesorios',imagen:'entreno',zona:1,
   texto:'Set de tres bandas de tela con distintos niveles de resistencia.',opciones:[['Set de 3',54.9]]},
  {nombre:'Cuerda de salto',categoria:'Accesorios',imagen:'entreno',zona:2,
   texto:'Cuerda negra con mangos texturizados y largo ajustable.',opciones:[['Ajustable',39.9]]},
  {nombre:'Rueda abdominal',categoria:'Accesorios',imagen:'entreno',zona:3,
   texto:'Rodillo de entrenamiento con rueda central y dos empuñaduras.',opciones:[['Unidad',59.9]]}
];
