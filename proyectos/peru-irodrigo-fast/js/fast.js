(() => {
 'use strict';
 const $=(q,root=document)=>root.querySelector(q);
 const $$=(q,root=document)=>[...root.querySelectorAll(q)];
 const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
 const money=n=>'S/ '+n.toFixed(2);
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const {productos:catalogo,portada,bases,quesos,extras,combo,salsas,vegetales}=TIENDA;
 const wa=text=>'https://wa.me/'+TIENDA.telefono+'?text='+encodeURIComponent(text);
 const foto=(id,alt='',cls='')=>'<img class="'+cls+'" src="img/'+id+'.webp" alt="'+esc(alt)+'">';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const hb=$('#hamb'),nav=$('#nav');
 function menu(abierto){
   nav.classList.toggle('abierto',abierto);
   hb.setAttribute('aria-expanded',String(abierto));
   hb.setAttribute('aria-label',abierto?'Cerrar navegación':'Abrir navegación');
   hb.innerHTML=icon(abierto?'close':'menuIcon');
 }
 hb.onclick=()=>menu(!nav.classList.contains('abierto'));
 document.addEventListener('click',e=>{if(!e.composedPath().includes(hb)&&nav.classList.contains('abierto'))menu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
 const navs=$$('a',nav);
 function activo(){
  const fin=scrollY+innerHeight>=document.documentElement.scrollHeight-6;
  const actual=fin?navs.at(-1):navs.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.3).pop()||navs[0];
  navs.forEach(a=>a===actual?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 }
 addEventListener('scroll',activo,{passive:true});addEventListener('resize',activo);
 $$('[data-wa]').forEach(a=>a.href=wa('¡Hola, '+TIENDA.nombre+'! Quisiera información sobre la carta y la atención de hoy.'));
 $('#tel').textContent='+'+TIENDA.telefono.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/,'$1 $2 $3 $4');
 const palabras=['Sabor peruano','Burgers a la plancha','Papas crocantes','Ají amarillo','Chicha morada','Pan brioche'];
 $('#cinta').innerHTML=('<span>'+palabras.join(icon('destello'))+icon('destello')+'</span>').repeat(4);

 // Selección de portada con ratón, teclado y gesto lateral.
 const visual=$('#visual'),hero=$('#principal'),destacada=$('#productoHero');
 let slide=0,origen=null,bloquearClick=0;
 $('#opciones').innerHTML=portada.map((id,i)=>'<button aria-label="Mostrar '+catalogo[id].nombre+'" data-slide="'+i+'">'+foto(id)+'</button>').join('');
 function cambiar(i,mover=true){
   slide=(i+portada.length)%portada.length;
   const id=portada[slide],p=catalogo[id];
   $$('[data-slide]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===slide)));
   hero.src='img/'+id+'.webp';hero.alt=p.nombre;
   destacada.setAttribute('aria-label','Personalizar '+p.nombre);
   $('#linea1').textContent=p.titulo[0];$('#linea2').textContent=p.titulo[1];
   $('h1').classList.toggle('largo',p.titulo[1].length>6);
   $('#etiqueta').textContent=p.tag;$('#nota').textContent=p.nota;$('#desc').textContent=p.texto;
   const [soles,centimos]=p.precio.toFixed(2).split('.');
   $('#valorHero').innerHTML='<small>S/</small>'+soles+'<sup>.'+centimos+'</sup>';
   if(!mover)return;
   $('#live').textContent=p.nombre+' · '+money(p.precio);
   if(reduced.matches||!hero.animate)return;
   const ease='cubic-bezier(.2,.76,.22,1)';
   [destacada,$('.precio'),$('h1'),$('#desc'),$('.nota')].forEach((el,k)=>{
    el.getAnimations().filter(a=>a.id==='cambio').forEach(a=>a.cancel());
    el.animate([{opacity:.1,translate:k===0?'40px -10px':'0 15px',scale:k===0?'.74':'.96'},{opacity:1,translate:'0 0',scale:k===0?'1.055':'1',offset:.7},{opacity:1,translate:'0 0',scale:'1'}],{id:'cambio',duration:k===0?610:400,easing:ease});
   });
 }
 cambiar(0,false);
 $$('[data-slide]').forEach(b=>b.onclick=()=>cambiar(+b.dataset.slide));
 $('#prev').onclick=()=>cambiar(slide-1);$('#nextSlide').onclick=()=>cambiar(slide+1);
 visual.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();cambiar(slide+(e.key==='ArrowLeft'?-1:1));$('[data-slide="'+slide+'"]').focus({preventScroll:true})}};
 visual.onpointermove=e=>{
   if(e.pointerType!=='mouse'||reduced.matches)return;
   const r=visual.getBoundingClientRect();
   destacada.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*17+'px');
   destacada.style.setProperty('--y',((e.clientY-r.top)/r.height-.5)*14+'px');
 };
 visual.onpointerleave=()=>{destacada.style.removeProperty('--x');destacada.style.removeProperty('--y')};
 visual.ontouchstart=e=>{origen=e.touches[0]};
 visual.ontouchend=e=>{
   if(!origen)return;
   const dx=e.changedTouches[0].clientX-origen.clientX,dy=e.changedTouches[0].clientY-origen.clientY;
   if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)){cambiar(slide+(dx<0?1:-1));bloquearClick=Date.now()+350}
   origen=null;
 };
 destacada.onclick=$('#pedir').onclick=()=>{if(Date.now()>bloquearClick)abrir(portada[slide])};

 const productos=Object.entries(catalogo).filter(([,p])=>!p.incluye);
 const tintas=['#ffd17e','#ffd2b2','#ffdf96','#f3d7a1','#d6e8a6','#ffd293','#ffb68c','#fff09c','#e7cde0','#ffe794'];
 const categorias=['Todo',...new Set(productos.map(([,p])=>p.tipo))];
 $('#filtros').innerHTML=categorias.map(n=>'<button>'+n+'</button>').join('');
 $('#productos').innerHTML=productos.map(([id,p],i)=>
   '<article class="card" style="--bg:'+tintas[i%tintas.length]+'" data-tipo="'+p.tipo+'">'+
   '<button class="foto" data-open="'+id+'" aria-label="Ver '+p.nombre+'">'+foto(id,p.nombre)+'</button>'+
   '<div class="info"><button data-open="'+id+'">'+p.nombre+'</button><p>'+p.texto+'</p>'+
   '<div class="priceRow"><b>'+money(p.precio)+'</b><button class="round" data-open="'+id+'" aria-label="Elegir '+p.nombre+'">'+icon('mas')+'</button></div></div></article>').join('');
 function filtrar(tipo){
   $$('#filtros button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===tipo)));
   $$('.card').forEach(e=>e.hidden=tipo!=='Todo'&&tipo!==e.dataset.tipo);
   activo();
 }
 $$('#filtros button').forEach(b=>b.onclick=()=>filtrar(b.textContent));
 filtrar('Todo');
 $('#combos').innerHTML=Object.entries(catalogo).filter(([,p])=>p.incluye).map(([id,p])=>{
   const normal=p.incluye.reduce((n,k)=>n+catalogo[k].precio,0);
   return '<article class="combo"><div><h3>'+p.nombre+'</h3><p>'+p.texto+'</p><small>Ahorras '+money(normal-p.precio)+'</small><button class="pill" data-open="'+id+'">'+icon('bag')+money(p.precio)+'</button></div>'+
    '<button class="mix" data-open="'+id+'" aria-label="Elegir '+p.nombre+'">'+p.fotos.map(k=>foto(k)).join('')+'</button></article>';
 }).join('');
 $$('[data-open]').forEach(b=>b.onclick=()=>abrir(b.dataset.open));
 $$('[data-build]').forEach(b=>b.onclick=()=>abrir('propia'));

 // Se almacenan las opciones, nunca los datos de reparto. El precio se vuelve a calcular desde la carta.
 const editor=$('#editor'),config=$('#config'),bolsa=$('#carrito'),pago=$('#checkout'),key='peru-irodrigo-fast-1';
 const propia={nombre:'Tu burger',texto:'Empieza con pan brioche y la base que prefieras. Elige tus ingredientes y revisa el precio al instante.',tipo:'Burgers'};
 const producto=id=>id==='propia'?propia:catalogo[id];
 const listar=(a,opciones)=>Array.isArray(a)?opciones.filter(x=>a.includes(x)):[];
 const segura=(opciones,v)=>Object.hasOwn(opciones,v)?v:Object.keys(opciones)[0];
 const cantidad=v=>Math.min(99,Math.max(1,parseInt(v,10)||1));
 function normalizar(raw){
   const id=raw.id,p=producto(id),esBurger=p.tipo==='Burgers';
   const o={id,n:cantidad(raw.n)};
   if(id==='propia'){
     o.base=segura(bases,raw.base);o.queso=segura(quesos,raw.queso);
     o.verdes=listar(raw.verdes,vegetales);o.salsa=salsas.includes(raw.salsa)?raw.salsa:salsas[0];
   }
   if(p.quitar)o.sin=listar(raw.sin,p.quitar);
   if(esBurger){o.extras=listar(raw.extras,Object.keys(extras));o.combo=segura(combo,raw.combo)}
   return o;
 }
 function detalle(o){
   const p=producto(o.id),list=[];
   let costo=p.precio,img=p.fotos?.[0]||o.id;
   if(o.id==='propia'){
    costo=bases[o.base].precio+quesos[o.queso];img=bases[o.base].foto;
    list.push(o.base,o.queso,...o.verdes,o.salsa);
   }
   if(p.incluye)list.push(p.texto);
   if(o.sin?.length)list.push('Sin '+o.sin.join(', ').toLowerCase());
   if(o.extras?.length){list.push('Extra de '+o.extras.join(', ').toLowerCase());o.extras.forEach(k=>costo+=extras[k])}
   if(o.combo){costo+=combo[o.combo];if(combo[o.combo])list.push(o.combo)}
   return {nombre:p.nombre,detalle:list.join(' · '),img,precio:Math.round(costo*100)*o.n/100};
 }
 let carrito=[],edit=-1,volviendo=false,enEdicion='',unidades=1,timer;
 try{
   const almacen=JSON.parse(localStorage.getItem(key)||'[]');
   if(Array.isArray(almacen))carrito=almacen.filter(o=>o&&typeof o.id==='string'&&(Object.hasOwn(catalogo,o.id)||o.id==='propia')).map(normalizar);
 }catch{}
 const total=()=>carrito.reduce((n,o)=>n+detalle(o).precio,0);
 const cuenta=()=>carrito.reduce((s,o)=>s+o.n,0);
 function guardar(){
   $('#count').textContent=cuenta();$('.cartHead').setAttribute('aria-label','Abrir mi pedido, '+cuenta()+' productos');
   try{localStorage.setItem(key,JSON.stringify(carrito))}catch{}
 }
 guardar();
 function selector(grupo,titulo,opciones,valor,multi=false){
   const ops=Array.isArray(opciones)?opciones.map(v=>[v,0]):Object.entries(opciones);
   return '<fieldset><legend>'+titulo+'</legend><div class="choices">'+ops.map(([v,obj])=>{
     const precio=typeof obj==='object'?obj.precio:obj,checked=multi?valor?.includes(v):valor===v;
     return '<label><input type="'+(multi?'checkbox':'radio')+'" name="'+grupo+'" value="'+esc(v)+'" '+(checked?'checked':'')+'>'+esc(v)+(precio?'<small>'+(grupo==='base'?'':'+')+money(precio)+'</small>':'')+'</label>';
   }).join('')+'</div></fieldset>';
 }
 function step(n,index='nuevo'){
  return '<div class="cantidad" data-index="'+index+'"><button type="button" data-step="-1" aria-label="Restar uno" '+(n<=1?'disabled':'')+'>'+icon('menos')+'</button><b>'+n+'</b><button type="button" data-step="1" aria-label="Sumar uno" '+(n>=99?'disabled':'')+'>'+icon('mas')+'</button></div>';
 }
 function abrir(id,indice=-1){
  enEdicion=id;edit=indice;volviendo=bolsa.open;
  if(bolsa.open)bolsa.close();
  const p=producto(id),o=indice>=0?carrito[indice]:normalizar({id,verdes:['Lechuga','Tomate']});
  unidades=o.n;
  let opciones='';
  if(id==='propia'){
   opciones=selector('base','Elige tu base',bases,o.base)+selector('queso','Queso',quesos,o.queso)+selector('verdes','Vegetales incluidos',vegetales,o.verdes,true)+selector('salsa','Salsa de la casa',salsas,o.salsa);
  }
  if(p.quitar)opciones+=selector('sin','¿Qué le quitamos?',p.quitar,o.sin,true);
  if(p.tipo==='Burgers')opciones+=selector('extras','Extras',extras,o.extras,true)+selector('combo','¿La hacemos combo?',combo,o.combo);
  const imagen=p.fotos?'<div class="mix">'+p.fotos.map((k,i)=>foto(k,catalogo[k].nombre,i===0?'photo':'')).join('')+'</div>':foto(detalle(o).img,p.nombre,'photo');
  config.innerHTML='<div class="preview">'+imagen+'<small>'+(id==='propia'?'Imagen referencial':'Perú IRodrigo Fast')+'</small></div>'+
    '<div class="panel"><div class="scroll"><h2 id="tituloEditor">'+(id==='propia'?'Arma tu burger':p.nombre)+'</h2><p>'+p.texto+'</p>'+opciones+'</div>'+
    '<div class="flex">'+step(unidades)+'<button class="pill rojo" id="agregar" type="submit"></button></div></div>';
  editor.showModal();actualizar();$('.scroll',editor).scrollTop=0;
 }
 function leer(){
   const f=new FormData(config);
   return normalizar({id:enEdicion,n:unidades,base:f.get('base'),queso:f.get('queso'),salsa:f.get('salsa'),verdes:f.getAll('verdes'),extras:f.getAll('extras'),combo:f.get('combo'),sin:f.getAll('sin')});
 }
 function actualizar(){
  const d=detalle(leer()),img=$('.preview img');
  if(img.getAttribute('src')!=='img/'+d.img+'.webp'){
   img.src='img/'+d.img+'.webp';
   if(!reduced.matches)img.animate([{scale:.75,opacity:.4},{scale:1,opacity:1}],{duration:350});
  }
  $('#agregar').textContent=(edit>=0?'Guardar':'Agregar')+' · '+money(d.precio);
 }
 // Si se pide un extra y después se quita ese ingrediente, prevalece la última elección.
 config.onchange=({target})=>{
   const ingrediente=v=>v.replace(/ (extra|frito)$/i,'');
   if(target.checked&&['sin','extras'].includes(target.name)){
     const otro=target.name==='sin'?'extras':'sin';
     for(const campo of $$('input[name="'+otro+'"]',config)){
       if(ingrediente(campo.value)===ingrediente(target.value))campo.checked=false;
     }
   }
   if(target.checked&&target.name==='queso'&&target.value==='Sin queso'){
     const extra=$('input[name="extras"][value="Cheddar extra"]',config);
     if(extra)extra.checked=false;
   }
   if(target.checked&&target.name==='extras'&&target.value==='Cheddar extra'&&enEdicion==='propia'){
     const sin=$('input[name="queso"][value="Sin queso"]',config);
     if(sin?.checked){
       $('input[name="queso"][value="Cheddar"]',config).checked=true;
       target.checked=false;
     }
   }
   actualizar();
 };
 config.onsubmit=e=>{
   e.preventDefault();
   const o=leer(),antes=cuenta(),rect=$('#agregar').getBoundingClientRect(),img=$('.preview img');
   const modificando=edit>=0;
   if(modificando)carrito.splice(edit,1);
   const igual=carrito.find(x=>JSON.stringify({...x,n:1})===JSON.stringify({...o,n:1})&&x.n+o.n<=99);
   if(igual)igual.n+=o.n;else carrito.push(o);
   guardar();editor.close();
   if(modificando)return;
   const aviso=$('#toast');
   aviso.textContent=o.n+' × '+producto(o.id).nombre+' en tu pedido';
   aviso.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>aviso.classList.remove('on'),2000);
   vueloCarrito(rect,img,o.n,antes);
 };
 editor.onclose=()=>{if(volviendo){volviendo=false;mostrarBolsa()}};
 function dibujar(){
   $('#items').innerHTML=carrito.length?carrito.map((o,i)=>{
    const d=detalle(o);
    return '<article class="item">'+foto(d.img)+'<div><div class="itemActions"><strong>'+d.nombre+'</strong><b>'+money(d.precio)+'</b></div>'+
    (d.detalle?'<p>'+esc(d.detalle)+'</p>':'')+'<div class="itemActions">'+step(o.n,i)+'<button type="button" class="editar" data-edit="'+i+'">Editar</button><button type="button" class="borrar" aria-label="Quitar '+d.nombre+'" data-del="'+i+'">'+icon('trash')+'</button></div></div></article>';
   }).join(''):'<div class="vacio"><img src="img/insignia.svg" alt=""><h3>Tu bolsa está vacía</h3><p>Elige algo rico para empezar.</p><a class="pill rojo" data-close href="#menu">Ver menú</a></div>';
   $('#confirmar').hidden=$('#datos').hidden=!carrito.length;
   $('#subtotal').textContent=money(total());
   guardar();
 }
 function mostrarBolsa(){dibujar();bolsa.showModal();$('.scroll',bolsa).scrollTop=0}
 $('.cartHead').onclick=mostrarBolsa;
 document.addEventListener('click',e=>{
   const t=e.target.closest('button,a');
   if(!t)return;
   const data=t.dataset;
   if('close' in data)t.closest('dialog').close();
   if('step' in data){
     const el=t.closest('.cantidad'),ind=el.dataset.index;
     if(ind==='nuevo'){
       unidades=cantidad(unidades+Number(data.step));
       $('b',el).textContent=unidades;
       $('[data-step="-1"]',el).disabled=unidades<=1;
       $('[data-step="1"]',el).disabled=unidades>=99;
       actualizar();
     }else{
       const o=carrito[+ind];o.n=cantidad(o.n+Number(data.step));dibujar();
       $('[data-index="'+ind+'"] [data-step="'+data.step+'"]')?.focus({preventScroll:true});
     }
   }
   if('del' in data){carrito.splice(+data.del,1);dibujar()}
   if('edit' in data)abrir(carrito[+data.edit].id,+data.edit);
 });
 $$('dialog').forEach(d=>d.onclick=e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
 });
 function modo(){
  const envio=pago.elements.modo.value==='Delivery';
  $('#campoDir').hidden=!envio;
  pago.elements.direccion.disabled=!envio;
  $('#aviso').textContent=envio?'El envío se cotiza por WhatsApp según tu distrito.':'Coordinamos el lugar y la hora del recojo por chat.';
 }
 pago.onchange=modo;modo();
 pago.oninput=e=>e.target.setCustomValidity('');
 pago.onsubmit=e=>{
  e.preventDefault();if(!carrito.length)return;
  const f=new FormData(pago);
  for(const k of ['nombre','direccion'])if(f.has(k)&&!f.get(k).trim()){
   pago.elements[k].setCustomValidity('Completa este dato.');pago.reportValidity();return;
  }
  const mensaje=['¡Hola, '+TIENDA.nombre+'! Soy '+f.get('nombre').trim()+'. Quisiera pedir:',...carrito.map(o=>{
    const d=detalle(o);return '• '+o.n+' × '+d.nombre+' — '+money(d.precio)+(d.detalle?'\n  '+d.detalle:'');
  }),'','Subtotal: '+money(total()),'Modalidad: '+f.get('modo')];
  if(f.has('direccion'))mensaje.push('Dirección: '+f.get('direccion').trim());
  if(f.get('extra').trim())mensaje.push('Nota: '+f.get('extra').trim());
  mensaje.push(f.has('direccion')?'¿Me confirman el total con envío y el tiempo de entrega?':'¿Me confirman el total y el punto de recojo?');
  window.open(wa(mensaje.join('\n')),'_blank','noopener,noreferrer');
 };
 activo();
})();
