// Efecto visual independiente del guardado del pedido y de los enlaces de WhatsApp.
const vueloCarrito = (() => {
  const bolsa = document.querySelector('.cartHead');
  const contador = document.querySelector('#count');
  const reducido = matchMedia('(prefers-reduced-motion: reduce)');
  let activo = null;
  const fondoBarra = () => document.body.classList.toggle('desplazado', window.scrollY > 10);
  addEventListener('scroll', fondoBarra, {passive:true});
  fondoBarra();

  function cancelar() {
    if (!activo) return;
    cancelAnimationFrame(activo.frame);
    activo.efecto.remove();
    contador.removeAttribute('data-antes');
    activo = null;
  }
  addEventListener('hashchange', cancelar);
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelar(); });
  document.addEventListener('click', e => {
    if (e.target.closest('.product, [data-bag]')) cancelar();
  },true);

  function recibir(cantidad) {
    contador.removeAttribute('data-antes');
    if (reducido.matches || !bolsa.animate) return;
    const opciones = {duration:540,easing:'cubic-bezier(.2,.8,.28,1)'};
    bolsa.animate([
      {transform:'scale(1)'},
      {transform:'scale(1.29) rotate(-10deg)',background:'#ffc72c',color:'#170804',boxShadow:'0 0 35px #ff9a00',offset:.23},
      {transform:'scale(.94) rotate(6deg)',offset:.52},
      {transform:'scale(1.06) rotate(-2deg)',offset:.76},
      {transform:'scale(1)'}
    ],opciones);
    contador.animate([{transform:'scale(.5)'},{transform:'scale(1.55)',offset:.45},{transform:'scale(1)'}],opciones);
    const extra = document.createElement('span');
    extra.className='sumaCarrito';
    extra.setAttribute('aria-hidden','true');
    extra.textContent='+'+cantidad;
    bolsa.append(extra);
    extra.animate([
      {opacity:0, transform:'translateY(-8px) scale(.55)'},
      {opacity:1, transform:'translateY(6px) scale(1.12)',offset:.2},
      {opacity:1, transform:'translateY(12px)',offset:.68},
      {opacity:0, transform:'translateY(22px) scale(.94)'}
    ],{duration:950, easing:'ease-out',fill:'both'}).onfinish=()=>extra.remove();
  }

  function iniciar(origen, foto, cantidad, antes) {
    cancelar();
    if (reducido.matches || !window.requestAnimationFrame) return;
    const efecto=document.createElement('div');
    efecto.className='vuelo';
    efecto.setAttribute('aria-hidden','true');
    const canvas=document.createElement('canvas');
    const ctx=canvas.getContext('2d');
    if (!ctx) return;
    const miniatura=foto.cloneNode(false);
    miniatura.style.opacity='0';
    efecto.append(canvas,miniatura);
    document.body.append(efecto);
    const ancho=innerWidth, alto=innerHeight;
    const dpr=Math.min(devicePixelRatio||1,1.6);
    canvas.width=Math.round(ancho*dpr);
    canvas.height=Math.round(alto*dpr);
    ctx.scale(dpr,dpr);
    const tam=Math.min(92,ancho*.18);
    miniatura.style.width=tam+'px';
    const x0=origen.left+origen.width/2;
    const y0=Math.min(alto-20,origen.top+origen.height/2);
    const arco=Math.min(190,ancho*.32);
    const duracion=950;
    const inicio=performance.now();
    let recibido=false;
    const animacion={efecto,frame:0};
    activo=animacion;
    contador.dataset.antes=antes;
    const motas=Array.from({length:42},(_,i)=>({
      t:(i+.3)/42, lado:(Math.random()-.5)*2, largo:4+Math.random()*12,
      angulo:i*2.4, distancia:25+Math.random()*51
    }));

    function halo(x,y,r,fuerza){
      const luz=ctx.createRadialGradient(x,y,0,x,y,r);
      luz.addColorStop(0,'#fffbd8');luz.addColorStop(.15,'#ffdd42');
      luz.addColorStop(.44,'#ff9000aa');luz.addColorStop(1,'#ff450000');
      ctx.globalAlpha=fuerza;
      ctx.fillStyle=luz;
      ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    function trazo(a,b,grosor,color,opacidad){
      ctx.lineWidth=grosor;ctx.strokeStyle=color;ctx.globalAlpha=opacidad;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
    function dibujar(ahora){
      if(activo!==animacion) return;
      if(reducido.matches || Math.abs(innerWidth-ancho)>36){cancelar();return}
      const tiempo=Math.max(0,(ahora-inicio)/duracion);
      const rect=bolsa.getBoundingClientRect();
      const x1=rect.left+rect.width/2, y1=rect.top+rect.height/2;
      // Curva desde Agregar. Recalcular el destino permite que la bolsa se mantenga alineada.
      function punto(t) {
        t=Math.max(0,Math.min(1,t));
        const u=t*t*(2-t), v=1-u;
        return {
          x:v*v*x0+2*v*u*(x0-arco)+u*u*x1,
          y:v*v*y0+2*v*u*(y1+(y0-y1)*.09)+u*u*y1
        };
      }
      ctx.clearRect(0,0,ancho,alto);
      ctx.lineCap='round';
      ctx.globalCompositeOperation='lighter';
      const p=punto(tiempo);
      const salida=Math.min(1,tiempo*6);
      const final=Math.max(0,1-Math.max(0,tiempo-1)*3.2);
      // Tres niveles de brillo y una línea central blanca que se estrecha en la cola.
      let previo=p;
      for(let i=1;i<=34 && tiempo<1.32;i++){
        const t=tiempo-i*.0095;
        if(t<0) break;
        const q=punto(t);
        const f=(1-i/35)*final;
        if(t<=1){
          trazo(previo,q,26*f,'#ff5200',.17*f);
          trazo(previo,q,13*f,'#ff8900',.46*f);
          trazo(previo,q,6*f,'#ffce19',.95*f);
          trazo(previo,q,2.3*f,'#fffde7',f);
        }
        previo=q;
      }
      for(const m of motas){
        const edad=(tiempo-m.t)/.4;
        if(edad<0 || edad>=1)continue;
        const q=punto(m.t), luz=1-edad;
        const a={x:q.x+m.lado*edad*48,y:q.y+edad*edad*37};
        trazo(a,{x:a.x+m.lado*m.largo*luz,y:a.y+m.largo*luz},1.5*luz+.4,'#ffb51f',luz);
        halo(a.x,a.y,4*luz+.5,luz);
      }
      if(tiempo<1){
        const escala=(.48+.56*salida)*(1-.88*Math.pow(tiempo,4));
        halo(p.x,p.y,tam*(.6+.44*escala),.88);
        miniatura.style.transform='translate3d('+p.x+'px,'+p.y+'px,0) translate(-50%,-50%) rotate('+(-16+tiempo*34)+'deg) scale('+escala+')';
        miniatura.style.opacity=Math.min(1,(1-tiempo)*10);
      }else{
        if(!recibido){
          recibido=true;
          miniatura.hidden=true;
          recibir(cantidad);
        }
        const fase=Math.min(1,(tiempo-1)/.52);
        const r=1-Math.pow(1-fase,3);
        halo(x1,y1,75*(1-fase)+1,.8*(1-fase));
        ctx.globalAlpha=(1-fase)**2;
        ctx.lineWidth=2.5;ctx.strokeStyle='#ffe77b';
        ctx.beginPath();ctx.arc(x1,y1,12+r*57,0,Math.PI*2);ctx.stroke();
        for(const m of motas.slice(0,17)){
          const dx=Math.cos(m.angulo),dy=Math.sin(m.angulo);
          const a={x:x1+dx*r*m.distancia,y:y1+dy*r*m.distancia};
          trazo(a,{x:a.x+dx*m.largo*(1-fase),y:a.y+dy*m.largo*(1-fase)},2,'#ffc435',1-fase);
        }
      }
      if(tiempo>=1.52) cancelar();
      else animacion.frame=requestAnimationFrame(dibujar);
    }
    animacion.frame=requestAnimationFrame(dibujar);
  }
  return iniciar;
})();
