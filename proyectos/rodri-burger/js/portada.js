(() => {
  const root = document.querySelector('#inicio');
  const stack = document.querySelector('#stack');
  const labels = document.querySelector('#ingredients');
  const wires = document.querySelector('#wires');
  const fact = document.querySelector('#fact');
  const bolt = '<svg aria-hidden="true"><use href="#bolt"/></svg>';
  // Texto, descripción, nota, posición de la guía y ancho de cada botón.
  const items = [
    ['Pan artesanal','Pan dorado por fuera y suave por dentro. Lo tostamos para que conserve su textura hasta el último bocado.','Tostado al momento',1050,175,244],
    ['Vegetales','Lechuga crujiente y rodajas de tomate fresco para equilibrar el sabor intenso de la carne.','Frescura en cada bocado',1025,288,242],
    ['Guacamole','Palta machacada con limón, cilantro y una pizca de sal. Cremoso, fresco y con carácter.','Cremoso y fresco',1018,383,247],
    ['Extra tocino crujiente','Tiras de tocino ahumado a la plancha, doradas hasta que crujen al morder.','El toque ahumado',1054,439,326],
    ['Queso manchego','Manchego fundido sobre la carne caliente. Suave, cremoso y con todo el sabor de la plancha.','Fundido sobre la carne',1022,513,278],
    ['Carne 100% de res','Dos carnes de res selladas a fuego alto. Bordes dorados y el centro jugoso en cada mordida.','El corazón de la burger',1031,646,254]
  ];
  // Imagen, grupo de selección, desplazamiento horizontal, altura, ancho, orden de dibujo, inclinación.
  const capas = [
    ['pan-superior',0,5,174,342,9],['lechuga',1,-6,255,425,10],['tomate',1,1,301,328,8],
    ['guacamole',2,-3,366,306,7],['tocino',3,8,439,380,6],['queso',4,-24,527,357,5,-6],
    ['carne',5,1,562,344,4],['carne',5,2,643,343,3],['pan-inferior',0,4,736,350,2]
  ];
  const aire = [[1,-247,440,51],[3,-226,365,54],[7,-215,245,117],[6,-187,126,69],[7,183,147,180],
    [4,206,356,47],[2,232,458,48],[5,200,550,94],[7,-198,563,136],[7,196,426,87],[7,182,302,93],[5,-176,383,98]];
  let index=2, automatic=true, timer, start;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  for(const [n,x,y,w] of aire) {
    const img=new Image();
    img.src='img/particula-0'+n+'.webp'; img.alt=''; img.className='air';
    img.style.cssText='--x:'+x+';--y:'+y+';--w:'+w+';--delay:-'+(y%7)+'s';
    stack.append(img);
  }
  for(let k=0;k<19;k++) {
    const spark=document.createElement('i');
    spark.className='spark';
    spark.style.cssText='--x:'+((k%2?1:-1)*(165+k*53%147))+';--delay:-'+(k*.37)+'s;--speed:'+(2+k%6*.52)+'s';
    stack.append(spark);
  }
  const parts=capas.map(([image,id,x,y,w,z,angle=0],n)=>{
    const el=document.createElement('button');
    el.className='layer';
    el.tabIndex=-1;
    el.setAttribute('aria-label','Resaltar '+items[id][0]);
    el.style.cssText='--x:'+x+';--y:'+y+';--w:'+w+';--angle:'+angle+'deg;--delay:-'+(n*.61)+'s;--z:'+z;
    el.innerHTML='<span><img draggable="false" alt="" src="img/hero-'+image+'.webp"></span>';
    el.onclick=()=>choose(id,true);
    stack.append(el);
    return {el,id};
  });
  items.forEach(([name,,,x,y,width],i)=>{
    const b=document.createElement('button');
    b.style.setProperty('--width',width);
    b.innerHTML='<span>'+bolt+name+'</span>';
    b.onclick=()=>choose(i,true);
    labels.append(b);
    wires.insertAdjacentHTML('beforeend','<g><path/><circle cx="'+x+'" cy="'+y+'" r="4"/></g>');
  });
  function schedule(){
    clearTimeout(timer);
    if(!automatic || document.hidden || reduce.matches || !NEGOCIO.rotacion || root.hidden) return;
    timer=setTimeout(()=>choose(index+1),NEGOCIO.rotacion);
  }
  function choose(n,manual=false) {
    index=(n+items.length)%items.length;
    if(manual) automatic=false;
    parts.forEach(({id,el})=>{
      const active=id===index;
      el.classList.toggle('lit',active);
      el.style.setProperty('--lift',active?0:Math.sign(id-index)*10);
      if(manual && active && !reduce.matches && el.animate){
        el.querySelector('span').animate([{scale:'1'},{scale:'1.11'},{scale:'1'}],{duration:490,easing:'ease-out'});
      }
    });
    items.forEach(([name,desc,tag,x,y,width],i)=>{
      const active=index===i;
      const pos=181+i*65+(i>index?205:0);
      const btn=labels.children[i], line=wires.children[i];
      btn.style.setProperty('--pos',pos);
      btn.setAttribute('aria-pressed',String(active));
      line.classList.toggle('lit',active);
      const endX=1410-width/2;
      line.firstElementChild.setAttribute('d','M'+x+' '+y+' L'+(endX-92)+' '+pos+' H'+(endX+5));
      line.lastElementChild.setAttribute('r',active?6:3.6);
      if(active){
        fact.style.setProperty('--pos',pos+37);
        fact.innerHTML='<article><h2>'+name+'</h2><p>'+desc+'</p><b>'+bolt+tag+'</b></article>';
      }
    });
    schedule();
  }
  root.addEventListener('mostrar',schedule);
  reduce.addEventListener('change',schedule);
  document.addEventListener('visibilitychange',schedule);
  labels.addEventListener('pointerenter',()=>clearTimeout(timer));
  labels.addEventListener('pointerleave',schedule);
  labels.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    choose(index+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1),true);
    labels.children[index].focus();
  });
  stack.addEventListener('pointerdown',e=>{start=e.clientX});
  stack.addEventListener('pointercancel',()=>{start=null});
  stack.addEventListener('pointerup',e=>{
    if(start!=null && Math.abs(e.clientX-start)>44){
      choose(index+(e.clientX<start?1:-1),true);
      const stop=ev=>{ev.stopPropagation();ev.preventDefault()};
      stack.addEventListener('click',stop,{once:true,capture:true});
      setTimeout(()=>stack.removeEventListener('click',stop,true),300);
    }
    start=null;
  });
  choose(2);
  const palabras=['Rodri Burger','Burgers muy rockers','Pan artesanal','Carne 100% de res','Bebidas heladas','Pedidos por WhatsApp'];
  const pista=palabras.map(t=>'<span>'+t+'</span>'+bolt).join('');
  document.querySelector('.ticker div').innerHTML=('<div>'+pista.repeat(2)+'</div>').repeat(2);
})();
