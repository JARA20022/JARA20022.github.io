const $=s=>document.querySelector(s), reduce=matchMedia('(prefers-reduced-motion: reduce)')
const modules=[
 {name:['TuoStaff','Utility'],accent:'#72eaff',kind:'Comunicación · Velocity',tags:['Java','Velocity','Gradle','Discord'],alt:'Chat de luz turquesa entre dos islas flotantes',desc:'El equipo puede conversar entre servidores y recibir pedidos de ayuda o reportes sin abandonar su partida. Elige un comando para ver quién recibe el mensaje.',
 actions:[
 ['/staffchat','/staffchat ¿Quién cubre el lobby?','El equipo recibe el mensaje en su canal privado, junto con el nombre del moderador y el servidor de origen.'],
 ['/helpop','/helpop No puedo entrar a mi parcela','El equipo recibe la consulta del jugador y puede identificar desde qué servidor pide ayuda.'],
 ['/report','/report Luna Spam en el chat','El equipo recibe el motivo y el nombre del jugador reportado. Un moderador puede desplazarse al servidor del reporte.']
 ]},
 {name:['Tuo','Staff'],accent:'#ffb275',kind:'Moderación · Paper',tags:['Java','Paper','Maven','MySQL'],alt:'Escudo dorado con rubí ante la puerta de una fortaleza',desc:'Un modo de moderación que guarda el inventario del jugador y lo restaura al salir. Desde sus menús, el equipo puede revisar jugadores, aplicar sanciones y consultar antecedentes.',
 actions:[
 ['/staff','Modo staff activo','El inventario queda guardado y se muestran las herramientas de moderación. Vuelve a pulsar /staff para salir.'],
 ['/invsee','/invsee Luna','El moderador puede revisar el inventario de Luna sin cambiar el suyo.'],
 ['/freeze','/freeze Luna','Luna queda inmovilizada durante la revisión. El comando /unfreeze Luna la libera.'],
 ['/sanction','/sanction Luna','El menú permite elegir el tipo de sanción, el motivo y la duración cuando corresponde.']
 ]},
 {name:['Tuo','InstaMine'],accent:'#60f6c0',kind:'Minería · Paper',tags:['Java 21','Paper','Maven'],alt:'Pico de cristal rompiendo un bloque en una mina',desc:'El plugin revisa el pico que tienes en la mano. Con Eficiencia 50 o superior, la rotura de bloques permitidos es instantánea. Compara los tres casos.',
 actions:[
 ['Eficiencia 49','Piedra · Minería normal','El pico queda por debajo del nivel mínimo. El plugin no activa la rotura instantánea.'],
 ['Eficiencia 50','Piedra · Rotura instantánea','El pico cumple el requisito y el bloque se rompe al primer golpe. Cambiar a otro objeto retira la aceleración especial.'],
 ['Roca madre','Eficiencia 50 · Bloque excluido','El plugin excluye la roca madre, las barreras y algunos bloques técnicos, incluso con un pico de nivel 50.']
 ]},
 {name:['Tuo','Vision'],accent:'#cba6ff',kind:'Visión nocturna · Paper',tags:['Java','Paper','Maven'],alt:'Ojo de luz violeta suspendido sobre una cueva de amatistas',desc:'La visión nocturna se aplica al entrar y al reaparecer. No muestra partículas, iconos ni mensajes. Compara la iluminación de la cueva antes y después del efecto.',
 actions:[
 ['Sin efecto','Cueva oscura','Sin visión nocturna, los detalles al fondo apenas se distinguen.'],
 ['Al entrar','Visión nocturna activa','El plugin aplica el efecto al entrar. Si ya hay una poción de visión con más de diez segundos restantes, la respeta.'],
 ['Al reaparecer','Visión restaurada','Tras reaparecer, el plugin vuelve a comprobar el efecto y lo aplica si hace falta.']
 ]},
 {name:['Tuo','TabToggle'],accent:'#7ed8ff',kind:'Marcador · Bedrock',tags:['Java 21','Paper','TAB','Floodgate'],alt:'Marcador con tres medallas sobre un valle de bloques',desc:'En Bedrock, el marcador lateral de TAB puede ocupar demasiado espacio. Este plugin lo oculta al entrar y permite mostrarlo de nuevo durante la sesión.',
 actions:[
 ['Al entrar','Bedrock · Marcador oculto','El plugin espera tres segundos para que TAB termine de cargar. Después oculta el marcador a los jugadores de Bedrock sin permiso de excepción.'],
 ['/activar','Bedrock · Marcador visible','El comando vuelve a mostrar el marcador hasta la próxima conexión. Solo está disponible para jugadores de Bedrock.'],
 ['Reconectar','Nueva sesión · Marcador oculto','Al volver a entrar, el plugin repite la comprobación. Los jugadores de Java conservan su marcador.']
 ]}
]
const id=p=>p.name.join('').toLowerCase()
let current,selected=-1,staff=false
$('nav').innerHTML=modules.map(p=>'<a href="#'+id(p)+'"><img src="'+id(p)+'.webp" alt="">'+p.name.join('')+'</a>').join('')
function example(j,click){
 const k=id(current),[label,state,description]=current.actions[j]
 document.querySelectorAll('#controls button').forEach((b,n)=>b.setAttribute('aria-pressed',String(j===n)))
 if(k==='tuostaff'&&j===0)staff=click&&selected===0?!staff:true
 const off=k==='tuostaff'&&j===0&&!staff
 $('#state').textContent=off?'Modo staff desactivado':state
 $('#response').textContent=off?'Las herramientas de moderación se retiran y el jugador recupera su inventario original.':description
 $('#cover').classList.toggle('night',k==='tuovision'&&j===0)
 $('#cover').src=(k==='tuotabtoggle'?'mundo':k)+'.webp'
 $('#cover').alt=k==='tuotabtoggle'?'Pueblo de bloques en un valle':current.alt
 const hud=$('#hud')
 hud.hidden=true
 if(k==='tuotabtoggle'&&j===1){hud.textContent='TUO  /  LOBBY\n\nNivel     12\nMonedas  340\nPing   48 ms';hud.hidden=false}
 if(k==='tuostaff'&&j===2){hud.textContent='Luna · En revisión';hud.hidden=false}
 if(k==='tuostaff'&&j===3){hud.textContent='Sanciones\n\nAviso · Silencio\nExpulsión · Bloqueo';hud.hidden=false}
 if(k==='tuostaffutility'){hud.textContent=['Chat del equipo','Solicitud de ayuda','Nuevo reporte'][j];hud.hidden=false}
 if(click&&!reduce.matches){
  $('figcaption').animate([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:280})
  if(k==='tuoinstamine'&&j===1){
   $('#bits').replaceChildren()
   for(let a=0;a<32;a++){const bit=document.createElement('b');bit.style.cssText='--x:'+((Math.random()-.5)*360)+'px;--y:'+((Math.random()-.59)*320)+'px';$('#bits').append(bit);bit.onanimationend=()=>bit.remove()}
  }
 }
 selected=j
}
function render(){
 current=modules.find(p=>id(p)===location.hash.substring(1))||modules[0]
 if(parent!==window)parent.postMessage({type:'plugin-preview',name:current.name.join('')},'*')
 document.title=current.name.join('')+' · Plugins de Iván Jara'
 document.body.style.setProperty('--accent',current.accent)
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.hash==='#'+id(current)){a.setAttribute('aria-current','page');$('nav').scrollLeft=a.offsetLeft-$('nav').offsetLeft-20}
  else a.removeAttribute('aria-current')
 })
 $('#eyebrow').textContent=current.kind
 $('h1').innerHTML=current.name[0]+'<span>'+current.name[1]+'</span>'
 $('#desc').textContent=current.desc
 $('#tech').innerHTML=current.tags.map(s=>'<span>'+s+'</span>').join('')
 $('#controls').replaceChildren()
 current.actions.forEach(([label],j)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>example(j,true);$('#controls').append(b)})
 selected=-1;staff=false;example(['tuoinstamine','tuovision'].includes(id(current))?1:0,false)
 if(!reduce.matches)$('#preview').animate([{opacity:.6,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:300})
}
window.addEventListener('hashchange',render)
render()
