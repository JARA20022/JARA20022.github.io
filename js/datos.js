// Puedes cambiar los enlaces y agregar proyectos sin editar el HTML.
const DATOS = {
  github: 'https://github.com/JARA20022',
  linkedin: 'https://www.linkedin.com/in/ivan-rodrigo-jara-ayala-8285ab2a8/',
  whatsapp: '51902104462',
  proyectos: [
    {
      nombre:'Rodri Motors',tipo:'Showroom de autos',categoria:'Tienda',
      resumen:'Armé un catálogo de autos que se forman con partículas. Explora detalles, compara dos modelos y calcula una cuota antes de pedir una cotización por WhatsApp.',
      tecnologias:['JavaScript','Canvas 2D','Web Animations API','Web Storage'],
      demo:'proyectos/rodrimotors/index.html',color:'#b6e73a'
    },
    {
      nombre:'EcoPago',tipo:'Aplicación Android',categoria:'Móvil',
      resumen:'Diseñé EcoPago para que un negocio pueda escuchar los avisos de cobro mientras atiende. Prueba la voz, busca un movimiento o vincula una caja en el simulador web con datos ficticios.',
      tecnologias:['Kotlin','Android','Material Design','TextToSpeech'],
      demo:'proyectos/ecopago/index.html',color:'#26d39f'
    },
    {
      nombre:'RodriFuel',tipo:'Tienda deportiva',categoria:'Tienda',
      resumen:'Explora suplementos y accesorios de gimnasio. Cambia el sabor, el peso o la talla, amplía la vista del producto y prepara tu pedido por WhatsApp.',
      tecnologias:['JavaScript','CSS','Canvas 2D','Web Animations API','Web Storage'],
      demo:'proyectos/rodrifuel/index.html',color:'#ff7628'
    },
    {
      nombre:'Rodri GYM',tipo:'Panel de gestión',categoria:'Sistemas',
      resumen:'Gestiona membresías, registra ingresos al gimnasio y consulta saldos y vencimientos. La demo usa socios ficticios y se reinicia al recargar.',
      tecnologias:['React','JavaScript','IndexedDB','Cloudflare D1'],
      demo:'proyectos/rodri-gym/index.html',color:'#997bff'
    },
    {
      nombre:'Recreo IRodrigo',tipo:'Cocina peruana',
      resumen:'Explora platos de la costa, la sierra y la selva en una carta animada. Elige la porción, revisa los acompañamientos y arma un pedido.',
      tecnologias:['HTML','CSS','JavaScript','Canvas 2D'],
      demo:'proyectos/recreo-irodrigo/index.html',color:'#fa7945'
    },
    {
      nombre:'RodriShakes',tipo:'Bebidas personalizadas',
      resumen:'Elige el tamaño y añade extras a tu bebida. La vista previa cambia con cada ingrediente y el carrito calcula el total.',
      tecnologias:['HTML','CSS','JavaScript','Web Animations API'],
      demo:'proyectos/rodrishakes/index.html',color:'#f989b1'
    },
    {
      nombre:'Perú IRodrigo Fast',
      tipo:'Pedidos a la carta',
      resumen:'Arma tu hamburguesa desde cero, compara combos y ajusta las cantidades. El carrito guarda tus cambios y prepara un pedido por WhatsApp para delivery o recojo.',
      tecnologias:['HTML','CSS','JavaScript','Canvas 2D','Web Storage'],
      demo:'proyectos/peru-irodrigo-fast/index.html',
      repositorio:'',
      color:'#ffbf26'
    },
    {
      nombre:'Rodri Burger',
      tipo:'Carta digital',
      resumen:'Personaliza una hamburguesa, añade una bebida y revisa el subtotal. El carrito prepara el pedido para enviarlo por WhatsApp.',
      tecnologias:['HTML','CSS','JavaScript','Web Storage'],
      demo:'proyectos/rodri-burger/index.html',
      repositorio:'',
      color:'#ffb348'
    },
    {
      nombre:'Tapioca Boba Love',
      tipo:'Catálogo interactivo',
      resumen:'Explora cinco sabores. Cada elección cambia el fondo, los ingredientes y el mensaje que recibe la tienda por WhatsApp.',
      tecnologias:['HTML','CSS','JavaScript','Web Animations API'],
      demo:'proyectos/boba-love/index.html',
      repositorio:'',
      color:'#ff87ab'
    },
    {
      nombre:'TuoStaffUtility',tipo:'Minecraft · Velocity',categoria:'Plugins',
      resumen:'Conecté al equipo de moderación de varios servidores mediante un chat privado, solicitudes de ayuda y reportes de jugadores.',
      tecnologias:['Java', 'Velocity', 'Gradle', 'Discord'],
      demo:'proyectos/plugins/index.html#tuostaffutility',imagen:'proyectos/plugins/tuostaffutility.webp',color:'#27d5fc'
    },
    {
      nombre:'TuoStaff',tipo:'Minecraft · Paper',categoria:'Plugins',
      resumen:'Reuní las herramientas de moderación en un solo plugin. El equipo puede revisar inventarios, entrar en modo staff y consultar el historial de sanciones.',
      tecnologias:['Java', 'Paper', 'MySQL', 'Maven'],
      demo:'proyectos/plugins/index.html#tuostaff',imagen:'proyectos/plugins/tuostaff.webp',color:'#ff945b'
    },
    {
      nombre:'TuoInstaMine',tipo:'Minecraft · Paper',categoria:'Plugins',
      resumen:'Un pico con Eficiencia 50 o superior permite romper bloques al instante. El plugin comprueba la herramienta equipada y excluye bloques como la roca madre.',
      tecnologias:['Java', 'Paper', 'Maven'],
      demo:'proyectos/plugins/index.html#tuoinstamine',imagen:'proyectos/plugins/tuoinstamine.webp',color:'#20ccac'
    },
    {
      nombre:'TuoVision',tipo:'Minecraft · Paper',categoria:'Plugins',
      resumen:'La visión nocturna se activa al entrar y al reaparecer. El efecto permanece oculto en pantalla para dejar libre la vista del jugador.',
      tecnologias:['Java', 'Paper', 'Maven'],
      demo:'proyectos/plugins/index.html#tuovision',imagen:'proyectos/plugins/tuovision.webp',color:'#b085ff'
    },
    {
      nombre:'TuoTabToggle',tipo:'Minecraft · Bedrock',categoria:'Plugins',
      resumen:'Oculté el marcador lateral de TAB al entrar desde Bedrock. Quien prefiera tenerlo a la vista puede recuperarlo con /activar.',
      tecnologias:['Java', 'Paper', 'TAB', 'Floodgate'],
      demo:'proyectos/plugins/index.html#tuotabtoggle',imagen:'proyectos/plugins/tuotabtoggle.webp',color:'#56aff7'
    }
  ],
  // Para que aparezca la sección añade tus archivos y sus datos. Ejemplo:
  // { nombre:'Nombre del curso', emisor:'Institución', fecha:'2026', archivo:'assets/certificado.pdf' }
  certificados: [],
  habilidades:[
    ['HTML','html5','Web'],['CSS','css3','Web'],['JavaScript','javascript','Web'],['React','react','Web'],
    ['Kotlin','kotlin','Móvil'],['Android Studio','androidstudio','Móvil'],
    ['Java','java','Backend'],['Spring Boot','spring','Backend'],['Python','python','Backend'],['Django','django','Backend'],['PHP','php','Backend'],
    ['MySQL','mysql','Datos'],['SQLite','sqlite','Datos'],['Oracle / PL/SQL','oracle','Datos'],
    ['Git','git','Herramientas'],['GitHub','github','Herramientas'],['VS Code','vscode','Herramientas']
  ]
};
