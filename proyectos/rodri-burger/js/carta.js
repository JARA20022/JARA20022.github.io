// Datos editables. Los precios son de ejemplo, expresados en soles.
// La foto corresponde a una posición de la hoja img/carta.png, de 0 a 7.
const NEGOCIO = {
  nombre: 'Rodri Burger',
  telefono: '+51 902 104 462',
  presentacion: '¡Hola, Rodri Burger! Quisiera hacer un pedido. ¿Me confirman la disponibilidad?',
  consulta: '¡Hola, Rodri Burger! Tengo una consulta.',
  rotacion: 5200 // milisegundos entre ingredientes. Usa 0 para dejarlo manual.
};

const CARTA = [
  {id:'mera', tipo:'burgers', nombre:'La Mera Burger', foto:0, precio:26.90, sello:'De la casa',
   resumen:'Doble carne, manchego, tocino, guacamole, lechuga y tomate.',
   quitar:['Tocino','Guacamole','Lechuga','Tomate','Queso']},
  {id:'clasica', tipo:'burgers', nombre:'La Clásica', foto:1, precio:16.90, sello:'Smash',
   resumen:'Carne de res a la plancha, queso fundido, tomate y lechuga fresca.',
   quitar:['Queso','Lechuga','Tomate']},
  {id:'bbq', tipo:'burgers', nombre:'Doble Bacon BBQ', foto:2, precio:24.90, sello:'Doble carne',
   resumen:'Dos carnes de res, tocino crujiente, queso y salsa BBQ ahumada.',
   quitar:['Tocino','Queso','Salsa BBQ']},
  {id:'fuego', tipo:'burgers', nombre:'La Furia', foto:3, precio:21.90, sello:'Picante',
   resumen:'Carne de res, jalapeños, aros de cebolla, queso y mayonesa picante.',
   quitar:['Jalapeños','Aros de cebolla','Queso','Mayonesa picante']},
  {id:'limon', tipo:'bebidas', nombre:'Limonada', foto:4, precio:7.90, sello:'450 ml',
   resumen:'Limón recién exprimido con hojas de hierbabuena y hielo.', quitar:['Hielo','Hierbabuena']},
  {id:'maracuya', tipo:'bebidas', nombre:'Maracuyá', foto:5, precio:8.90, sello:'450 ml',
   resumen:'Refresco de pulpa de maracuyá con hielo y un toque dulce.', quitar:['Hielo']},
  {id:'chicha', tipo:'bebidas', nombre:'Chicha morada', foto:6, precio:8.90, sello:'450 ml',
   resumen:'Maíz morado, piña, canela, clavo de olor y un toque de limón.', quitar:['Hielo']},
  {id:'cola', tipo:'bebidas', nombre:'Cola', foto:7, precio:5.90, sello:'450 ml',
   resumen:'Gaseosa de cola bien fría, servida con hielo.', quitar:['Hielo']}
];
