(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const portada = $('#inicio'), escena = $('#escena'), panel = $('#ventana');
  const vertical = matchMedia('(max-width:900px),(max-aspect-ratio:1/1)');
  const reducir = matchMedia('(prefers-reduced-motion:reduce)');
  const imagen = nombre => 'assets/img/' + nombre + '.webp';
  let actual = 0, reloj, manual = false, sobreControl = false;
  const pedidos = [...document.querySelectorAll('.pedido')];
  const destino = 'https://wa.me/' + CONFIG.whatsapp.replace(/\D/g, '');
  $('#telefono').textContent = CONFIG.whatsapp;

  function nodo(tipo, clase, padre) {
    const el = document.createElement(tipo);
    el.className = clase;
    padre.append(el);
    return el;
  }

  function prepararMenu() {
    bebidas.forEach(({id, nombre, circulo, fondo}, i) => {
      const opcion = nodo('button','opcion',$('#opciones'));
      opcion.style.setProperty('--circulo',circulo);
      opcion.innerHTML = '<span class="miniatura"><img alt="" src="'+imagen('icono-'+id)+'"></span><b>'+nombre+'</b>';
      opcion.onclick = () => cambiar(i, true);
      nodo('i','',$('#puntos'));
      const fila = nodo('button','',$('#lista'));
      fila.style.setProperty('--color',fondo);
      fila.innerHTML = '<img alt="" src="'+imagen('icono-'+id)+'">'+nombre;
      fila.onclick = () => cambiar(i, true);
    });
    const frases = ['Tapioca','Perlas explosivas','Bebidas heladas','Servicio a domicilio','Pedidos por WhatsApp'];
    const grupo = frases.map(t => t.toUpperCase()+'<svg><use href="#corazon"/></svg>').join('');
    $('.pista').innerHTML = ('<div>'+grupo.repeat(3)+'</div>').repeat(2);
  }

  function marcar() {
    const bebida = bebidas[actual];
    portada.style.setProperty('--fondo', bebida.fondo);
    portada.style.setProperty('--luz', bebida.luz);
    ['#opciones','#lista'].forEach(id => {
      [...$(id).children].forEach((el, i) => el.setAttribute('aria-pressed',String(i===actual)));
    });
    [...$('#puntos').children].forEach((el,i) => el.classList.toggle('activo',i===actual));
    const texto = CONFIG.mensaje.replaceAll('{sabor}', bebida.nombre);
    pedidos.forEach(a => a.href = destino + '?text=' + encodeURIComponent(texto));
    $('.confirmar span').textContent = !$('#sabores').hidden ? 'Pedir '+bebida.nombre+' por WhatsApp' : 'Pedir por WhatsApp';
  }

  // Las coordenadas de los ingredientes se ajustan al espacio entre el texto y el selector.
  function colocar(tipo, datos, i) {
    let [numero,x,y,w,r=0] = datos;
    const fijo = ['hielo','boba','adorno'].includes(tipo);
    const decoracion = tipo==='adorno';
    if (vertical.matches) {
      if (x < 700) {
        [x,y,w] = numero==='amor' ? [24,320,18] : y<300 ? [36,104,18] : [360,281,19];
      } else {
        x = Math.max(14,Math.min(376,195+(x-1130)*.44));
        y = 434+(y-460)*.48;
        w = Math.max(12,w*({boba:.76,hielo:.53,adorno:.45}[tipo] || .66));
        if(!fijo) x = Math.max(w/2+4,Math.min(386-w/2,x));
        if(y<292) {
          if(fijo || (x>70 && x<320)) return;
          y = i%2 ? 345 : 302;
        }
        y = Math.min(523,y);
      }
    }
    const pieza = nodo('div','pieza '+(fijo?'comun':'ingrediente')+(decoracion?' '+numero:''),escena);
    const indice = escena.childElementCount;
    const signo = x < (vertical.matches ? 195 : 1130) ? -1 : 1;
    pieza.dataset.signo = signo;
    const variables = {x, y, ancho:w, giro:r+'deg', tiempo:(4+indice%6*.82)+'s', desfase:-(indice*1.74%9)+'s',
      altura:(vertical.matches?3:7)+indice%5, vaiven:(indice%4+1)+'deg', plano:.7+indice%5*.18};
    for(const [k,v] of Object.entries(variables)) pieza.style.setProperty('--'+k,v);
    const caja = nodo('div','',pieza);
    if(decoracion) caja.innerHTML = '<svg><use href="#'+(numero==='amor'?'corazon':'brillo')+'"/></svg>';
    else {
      const foto = nodo('img','',caja);
      foto.alt = '';
      foto.src = imagen('particulas-'+tipo+'-0'+numero);
    }
    animar(caja.firstElementChild, 'translateY(-135%) scale(.5)', 640, fijo ? 250+12*indice : 180+i*44);
  }

  function animar(el, inicio, duracion, retraso) {
    if (reducir.matches || !el.animate) return;
    el.animate([{opacity:0,transform:inicio},{opacity:1,transform:'none'}],
      {duration:duracion,delay:retraso,fill:'backwards',easing:'cubic-bezier(.19,.86,.23,1.08)'});
  }
  function mostrar() {
    const id = bebidas[actual].id;
    for (const clase of ['nombre','vaso']) {
      const pieza = nodo('div','pieza '+clase,escena);
      const foto = nodo('img','',nodo('div','',pieza));
      foto.alt = '';
      foto.src = imagen((clase==='nombre'?'producto-titulo-':'hero-producto-')+id);
      if (clase==='vaso') animar(foto,'translateY(-12%) rotate(-3deg) scale(1.04)',770,120);
      else animar(foto,'translateX(11%)',680,60);
    }
    detalles[id].forEach((fila,i) => colocar(id,fila,i));
  }
  function dibujar() {
    escena.replaceChildren();
    ['hielo','boba','adorno'].forEach(k => detalles[k].forEach((fila,i)=>colocar(k,fila,i)));
    mostrar();
  }
  function retirar() {
    escena.querySelectorAll('.pieza').forEach((pieza,i) => {
      if (pieza.classList.contains('saliendo')) { pieza.remove(); return; }
      if (pieza.classList.contains('comun')) {
        if (!reducir.matches && pieza.animate && pieza.querySelector('img')) {
          pieza.querySelector('img').animate([{transform:'none'},{transform:'translateY(-30%)'},{transform:'none'}],
            {duration:560,delay:i*16,easing:'ease-in-out'});
        }
        return;
      }
      if(reducir.matches || !pieza.animate) {pieza.remove();return}
      pieza.classList.add('saliendo');
      let salida = 'translateX('+pieza.dataset.signo*170+'%) scale(.44)';
      if(pieza.classList.contains('nombre')) salida = 'translateX(-10%)';
      if(pieza.classList.contains('vaso')) salida = 'translateY(9%) scale(.93) rotate(3deg)';
      const foto = pieza.querySelector('img');
      foto.animate([{opacity:1,transform:'none'},{opacity:0,transform:salida}],
        {duration:340,easing:'ease-out',fill:'forwards'}).onfinish = () => pieza.remove();
    });
  }

  // Al seleccionar un sabor, se conserva hasta otra elección o hasta volver a Inicio.
  function programar() {
    clearTimeout(reloj);
    if(manual || sobreControl || document.hidden || panel.open || reducir.matches || CONFIG.intervalo<=0) return;
    reloj = setTimeout(() => cambiar(actual+1), CONFIG.intervalo);
  }
  function cambiar(indice, elegido=false) {
    if(elegido) manual = true;
    const siguiente = (indice + bebidas.length) % bebidas.length;
    if(siguiente!==actual) {
      actual = siguiente;
      marcar();
      retirar();
      mostrar();
    }
    programar();
  }
  $('#anterior').onclick = () => cambiar(actual-1,true);
  $('#siguiente').onclick = () => cambiar(actual+1,true);
  document.addEventListener('keydown',e => {
    if (panel.open || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key==='ArrowRight') cambiar(actual+1,true);
    if (e.key==='ArrowLeft') cambiar(actual-1,true);
  });
  for (const control of [$('#selector'),...pedidos,...document.querySelectorAll('[data-abrir]')]) {
    const pausa = () => {sobreControl=true;programar()};
    const seguir = () => {sobreControl=false;programar()};
    control.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse') pausa()});
    control.addEventListener('pointerleave',seguir);
    control.addEventListener('focusin',pausa);
    control.addEventListener('focusout',seguir);
  }
  let toque;
  for(const zona of [escena,$('#selector')]){
    zona.addEventListener('pointerdown',e => {toque = {x:e.clientX,y:e.clientY};});
    zona.addEventListener('pointercancel',()=>{toque=null});
    zona.addEventListener('click',e=>{
      if(zona.dataset.arrastre==='si' && e.detail) {e.stopPropagation();e.preventDefault()}
      zona.dataset.arrastre='no';
    },true);
    zona.addEventListener('pointerup',e=>{
      zona.dataset.arrastre='no';
      if(!toque) return;
      const dx=e.clientX-toque.x,dy=e.clientY-toque.y;
      toque=null;
      if(Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)) {
        zona.dataset.arrastre='si';
        cambiar(actual+(dx<0?1:-1),true);
      }
    });
  }
  portada.addEventListener('pointermove',e=>{
    if(vertical.matches || reducir.matches || e.pointerType!=='mouse') return;
    escena.style.setProperty('--dx',(e.clientX/innerWidth-.5)*26);
    escena.style.setProperty('--dy',(e.clientY/innerHeight-.5)*17);
  });
  function centrar(){
    escena.style.removeProperty('--dx');
    escena.style.removeProperty('--dy');
  }
  portada.addEventListener('pointerleave',centrar);
  vertical.addEventListener('change',()=>{centrar();dibujar()});
  reducir.addEventListener('change',()=>{centrar();programar()});
  document.addEventListener('visibilitychange',programar);

  const titulos = {menu:'Menú',sabores:'Elige tu sabor',nosotros:'Nosotros',contacto:'Contacto'};
  function abrir(id) {
    for(const clave in titulos) $('#'+clave).hidden = id!==clave;
    $('#titulo-panel').textContent=titulos[id];
    marcar();
    if(!panel.open) panel.showModal();
    $('#cerrar').focus();
    panel.scrollTop=0;
    programar();
  }
  document.querySelectorAll('[data-abrir]').forEach(b=>b.onclick=()=>abrir(b.dataset.abrir));
  $('#cerrar').onclick=()=>panel.close();
  panel.addEventListener('click',e=>{
    const r=panel.getBoundingClientRect();
    if(e.target===panel && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) panel.close();
  });
  panel.addEventListener('close',()=>{sobreControl=false;programar()});
  function inicio() {
    if(panel.open) panel.close();
    manual=false;
    sobreControl=false;
    cambiar(0);
    window.scrollTo(0,0);
  }
  $('#volver').onclick=inicio;
  document.querySelectorAll('[href="#inicio"]').forEach(a=>a.onclick=inicio);
  prepararMenu();
  marcar();
  dibujar();
  programar();
  window.addEventListener('load',()=>{
    for(const b of bebidas.slice(1)) {
      for(const prefijo of ['hero-producto-','producto-titulo-']) {
        const img = new Image();
        img.fetchPriority='low';
        img.src=imagen(prefijo+b.id);
      }
    }
  });
})();
