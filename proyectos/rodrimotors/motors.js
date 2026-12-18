(() => {
'use strict';
// Catálogo ilustrativo. Los precios están en dólares estadounidenses.
const phone='51902104462';
const cars=[
  ['Mercedes-AMG','G 63','SUV',219900,585,4.4,220,'V8 biturbo de 4.0 L','Integral 4MATIC','Negro obsidiana',5],
  ['Porsche','911 Carrera','Coupé',154900,394,4.1,294,'Bóxer biturbo de 3.0 L','Trasera','Plata GT',0],
  ['BMW','M4','Coupé',129900,530,3.5,250,'Seis cilindros de 3.0 L','Integral M xDrive','Verde esmeralda',1],
  ['Lamborghini','Huracán','Coupé',329900,640,2.9,325,'V10 de 5.2 L','Integral','Naranja',2],
  ['Audi','RS 6','Avant',179900,630,3.4,280,'V8 biturbo de 4.0 L','Integral quattro','Rojo tango',3],
  ['Range Rover','Sport','SUV',149900,400,5.7,242,'Seis cilindros de 3.0 L','Integral','Blanco perla',4]
].map(([brand,model,type,price,hp,time,speed,engine,drive,color,file],id)=>({
  brand,model,type,price,hp,time,speed,engine,drive,color,id,
  thumb:`img/car${file}.webp`,photo:id?`img/car${file}.webp`:'img/g63.webp',name:brand+' '+model
}));
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const money=n=>'US$ '+Math.round(n).toLocaleString('en-US');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const dialog=$('dialog'),content=$('#content'),photo=$('#mainPhoto'),types=['Todos','SUV','Coupé','Avant'];
let current=0,group=0,picked=[],favorites=[],noticeTimer,tipTimer,context='',swiped=false;
try{
  const list=JSON.parse(localStorage.getItem('rm-favorites'));
  if(Array.isArray(list))favorites=cars.filter(c=>list.includes(c.id)).map(c=>c.id);
}catch{}
function notify(message){
  const box=$('#status');
  box.textContent=message;
  box.classList.add('show');
  clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>box.classList.remove('show'),2100);
}
function specs(c){
  return [['engine',c.hp+' CV','Potencia'],['time',c.time+' s','0–100 km/h'],['dial',c.speed+' km/h','Vel. máxima']]
    .map(([symbol,value,label])=>`<div>${icon(symbol)}<b>${value}</b><small>${label}</small></div>`).join('');
}
function refresh(){
  $('#saved').textContent=favorites.length||'';
  $('#count').textContent=picked.length||'';
  $('#tray').hidden=!picked.length;
  $('#tray').innerHTML=icon('compare')+` Comparar (${picked.length}/2)`;
  all('[data-action="save"]').forEach(b=>{
    const car=cars[Number(b.dataset.id??current)];
    const has=favorites.includes(car.id);
    b.setAttribute('aria-pressed',String(has));
    b.setAttribute('aria-label',(has?'Quitar de favoritos ':'Guardar en favoritos ')+car.name);
  });
  all('[data-action="pick"]').forEach(b=>{
    const has=picked.includes(+b.dataset.id);
    b.setAttribute('aria-pressed',String(has));
    b.innerHTML=icon('compare')+(has?'Quitar':'Comparar');
  });
}
function favorite(id,button){
  const removing=favorites.includes(id);
  favorites=removing?favorites.filter(i=>i!==id):[...favorites,id];
  try{localStorage.setItem('rm-favorites',JSON.stringify(favorites))}catch{}
  refresh();
  if(context==='favorites'){showFavorites();return}
  if(!removing&&!motion.matches){
    const a=button.getBoundingClientRect(),b=$('#favs').getBoundingClientRect();
    const spark=document.createElement('span');
    spark.className='spark';spark.innerHTML=icon('heart');
    spark.style.left=a.left+a.width/2-18+'px';spark.style.top=a.top+a.height/2-18+'px';
    document.body.append(spark);
    const x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2;
    spark.animate([
      {transform:'scale(.5)'},{transform:`translate(${x*.5}px,${y*.65-65}px) scale(1.25)`},
      {transform:`translate(${x}px,${y}px) scale(.6)`}
    ],{duration:690,easing:'ease-in-out'}).onfinish=()=>{
      spark.remove();
      $('#favs').animate([{transform:'scale(1.4)'},{transform:'scale(1)'}],300);
    };
  }
  notify(removing?'Eliminado de favoritos':'Guardado en favoritos');
}
const hideTip=()=>{
  $('#tip').hidden=true;
  all('.spot').forEach(b=>b.setAttribute('aria-expanded','false'));
};
function selectCar(id,animate=true){
  current=(id+cars.length)%cars.length;
  const c=cars[current];
  hideTip();
  $('#make').textContent=c.brand;
  $('#model').textContent=c.model;
  $('#model').classList.toggle('long',c.model.length>5);
  $('#price strong').textContent=money(c.price);
  $('#stats').innerHTML=specs(c);
  $('#num').textContent=('0'+(current+1));
  $('.track div').style.width=100*(current+1)/cars.length+'%';
  art.dataset.car=current;
  photo.alt=c.name+' · '+c.color;photo.src=c.photo;
  $('.vehicle').setAttribute('aria-label','Ver detalles de '+c.name);
  $('.spot').style.top=[39,51,48,56,50,42][current]+'%';
  $('.wheel').style.left=[58,55,53,55,53,52][current]+'%';
  all('#thumbs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(current===i)));
  refresh();
  if(animate&&!motion.matches){
    for(const q of ['#make','#model','#price','#stats']){
      $(q).animate([{opacity:.1,translate:'0 12px'},{opacity:1,translate:'0 0'}],390);
    }
    assemble();
  }
}
$('#thumbs').innerHTML=cars.map(c=>`<button aria-label="Mostrar ${c.name}" data-id="${c.id}" data-action="choose"><img src="${c.thumb}" alt=""></button>`).join('');
$('#types').innerHTML=types.map((t,i)=>`<button data-id="${i}" data-action="filter">${t}</button>`).join('');
const clean=t=>t.normalize('NFD').replace(/[\u0300-\u036f\s-]/g,'').toLowerCase();
function render(){
  all('#types button').forEach((b,i)=>b.setAttribute('aria-pressed',String(group===i)));
  const term=clean($('#query').value),order=$('#sort').value;
  const visible=cars.filter(c=>(!group||c.type===types[group])&&clean(c.name).includes(term));
  if(order!=='default')visible.sort((a,b)=>order==='hp'?b.hp-a.hp:order==='asc'?a.price-b.price:b.price-a.price);
  $('#cards').innerHTML=visible.map(c=>`
    <article class="card">
      <div class="row"><small>${c.type} · ${c.hp} CV</small>
      <button class="circle" data-id="${c.id}" data-action="save">${icon('heart')}</button></div>
      <button class="pic" data-id="${c.id}" data-action="details"><img src="${c.thumb}" alt="Ver ${c.name}"></button>
      <h3>${c.name}</h3><p>${money(c.price)}</p>
      <div class="row"><button data-action="pick" data-id="${c.id}"></button>
      <button class="pill black" data-action="details" data-id="${c.id}">Ver ficha ${icon('out')}</button></div>
    </article>`).join('')||'<div><p>No hay coincidencias.</p><br><button class="pill" data-action="reset">Restablecer filtros</button></div>';
  refresh();
}
$('#query').addEventListener('input',render);
$('#sort').onchange=render;
function show(view,heading,body){
  context=view;
  content.innerHTML=`<div class="eyebrow">Rodri Motors</div><h2 id="title" tabindex="-1">${heading}</h2>${body}`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('#title').focus({preventScroll:true});
}
function options(selected,exclude=-1){
  return cars.filter(c=>c.id!==exclude).map(c=>`<option value="${c.id}" ${c.id===selected?'selected':''}>${c.name}</option>`).join('');
}
const whatsapp=(caption,message)=>`<a target="_blank" rel="noopener noreferrer" class="pill lime" href="https://wa.me/${phone}?text=${encodeURIComponent(message)}">${caption} ${icon('whats')}</a>`;
function details(c){
  show('details',c.name,`
    <button class="photo" data-action="zoom" aria-pressed="false"><img src="${c.photo}" alt="${c.name}"><span>Ampliar +</span></button>
    <div class="metrics">${specs(c)}</div>
    <strong>${money(c.price)}</strong>
    <p>${c.type} · ${c.color}<br>${c.engine} · Tracción ${c.drive.toLowerCase()}</p>
    <div class="actions">
      <button class="pill black" data-action="contact" data-id="${c.id}">Cotizar o probar ${icon('out')}</button>
      <button class="pill" data-action="finance" data-id="${c.id}">Calcular cuota</button>
      <button class="pill" data-action="pick" data-id="${c.id}"></button>
    </div><p class="note">Modelo, imagen y precio de referencia. Esta demo no procesa pagos.</p>`);
  refresh();
}
function showFavorites(){
  show('favorites','Mis favoritos',favorites.map(i=>{
    const c=cars[i];
    return `<div class="mini"><button data-action="details" data-id="${i}"><img src="${c.thumb}" alt=""><span><b>${c.name}</b><small>${money(c.price)}</small></span></button><button class="pill" data-action="save" data-id="${i}">Quitar</button></div>`;
  }).join('')||'<p>Toca el corazón de un modelo para guardarlo en este navegador.</p><button class="pill black" data-action="catalog">Explorar catálogo</button>');
}
function compare(){
  const pair=[...picked];
  for(const c of cars)if(pair.length<2&&!pair.includes(c.id))pair.push(c.id);
  show('compare','Comparar vehículos',`
    <div class="duo">${pair.map((id,k)=>{
      const c=cars[id];
      return `<div><select aria-label="Vehículo ${k+1}">${options(id,pair[1-k])}</select>
        <img src="${c.thumb}" alt=""><h3>${c.name}</h3>
        ${[['Precio',money(c.price)],['Potencia',c.hp+' CV'],['0–100 km/h',c.time+' s'],['Velocidad',c.speed+' km/h'],['Motor',c.engine],['Tracción',c.drive]].map(([key,val])=>`<small>${key}</small><b>${val}</b>`).join('')}
        <button class="pill black" data-action="details" data-id="${id}">Ver ficha</button></div>`;
    }).join('')}</div>
    <button class="pill" data-action="clear">Limpiar selección</button>`);
  all('.duo select').forEach((el,k)=>el.onchange=()=>{
    pair[k]=+el.value;picked=pair;refresh();compare();all('.duo select')[k].focus();
  });
}
function contact(id){
  show('contact','Habla con un asesor',`
    <label>Modelo<select id="choice">${options(id)}</select></label>
    <label>Quiero<select id="reason"><option>Solicitar una cotización</option><option>Agendar una prueba de manejo</option><option>Consultar disponibilidad</option></select></label>
    <p>Se abrirá un borrador en WhatsApp. Puedes revisarlo antes de enviarlo.</p>
    <div id="send"></div>`);
  function update(){
    const c=cars[+$('#choice').value];
    $('#send').innerHTML=whatsapp('Continuar a WhatsApp',`¡Hola! Vi la demo de Rodri Motors. Quisiera ${$('#reason').value.toLowerCase()} para el ${c.name} (${c.color}). Precio de referencia: ${money(c.price)}.`);
  }
  $('#choice').onchange=$('#reason').onchange=update;update();
}
function finance(id){
  show('finance','Calcula tu cuota',`
    <label>Vehículo<select id="choice">${options(id)}</select></label>
    <label>Inicial <b id="down"></b><input type="range" id="initial" min="10" max="80" step="5" value="30"></label>
    <label>Plazo<select id="term">${[12,24,36,48,60].map(n=>`<option value="${n}" ${n===36?'selected':''}>${n} meses</option>`).join('')}</select></label>
    <label>Tasa efectiva anual de ejemplo <b id="annual"></b><input type="range" id="rate" min="0" max="30" value="12" step=".5"></label>
    <div class="total" aria-live="polite"></div>
    <div id="send"></div><p class="note">Simulación ilustrativa en dólares. Excluye seguros y comisiones. No constituye una oferta de crédito.</p>`);
  function update(){
    const c=cars[+$('#choice').value],n=+$('#term').value,down=c.price*$('#initial').value/100;
    const rate=+$('#rate').value,r=(1+rate/100)**(1/12)-1;
    const capital=c.price-down,fee=r?capital*r/(1-(1+r)**(-n)):capital/n;
    $('#down').textContent=`${$('#initial').value}% · ${money(down)}`;
    $('#annual').textContent=rate+'%';
    $('.total').innerHTML=`Cuota mensual estimada<strong>${money(fee)}</strong><small>Capital financiado · ${money(capital)}<br>Total con inicial e intereses · ${money(down+n*fee)}</small>`;
    $('#send').innerHTML=whatsapp('Consultar por WhatsApp',`Hola, vi el ${c.name} en la demo de Rodri Motors. Simulé ${money(down)} de inicial y ${n} cuotas de ${money(fee)} con TEA de ${rate}%. ¿Qué opciones hay?`);
  }
  content.querySelectorAll('select,input').forEach(el=>el.oninput=update);update();
}

// La posición y el color de cada partícula proceden de la foto del modelo.
const canvas=$('#dust'),ctx=canvas.getContext('2d'),art=$('.art');
let frame=0,generation=0;
function finish(){
  cancelAnimationFrame(frame);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  art.classList.remove('forming');
}
async function assemble(duration=1450){
  const key=++generation;
  finish();
  if(motion.matches)return;
  try{await photo.decode()}catch{return}
  if(key!==generation||motion.matches)return;
  const area=canvas.getBoundingClientRect(),box=art.getBoundingClientRect();
  const w=box.width,h=box.height,x=box.left-area.left,y=box.top-area.top;
  const ratio=Math.min(devicePixelRatio,1.7);
  canvas.width=area.width*ratio;canvas.height=area.height*ratio;
  ctx.scale(ratio,ratio);
  const buffer=document.createElement('canvas');
  const cols=w<520?55:104,rows=Math.round(cols/1.5);
  buffer.width=cols;buffer.height=rows;
  const b=buffer.getContext('2d');
  b.drawImage(photo,0,0,cols,rows);
  let pixels;
  try{pixels=b.getImageData(0,0,cols,rows).data}catch{return}
  const points=[],rand=Math.random;
  for(let i=0;i<pixels.length;i+=4){
    const [r,g,blue]=[pixels[i],pixels[i+1],pixels[i+2]];
    if(Math.min(r,g,blue)>224)continue;
    const tx=(i/4%cols)/cols,ty=Math.floor(i/4/cols)/rows;
    points.push({tx,ty,sx:.5+(rand()-.5)*.54,sy:.88+rand()*.05,
      arc:rand()*.32,delay:(1-ty)*.21+rand()*.15,shade:`rgb(${r},${g},${blue})`});
  }
  const sparks=Array.from({length:115},()=>[rand(),rand(),rand()]);
  const start=performance.now(),unit=w/cols;
  const limit=t=>Math.min(1,Math.max(0,t));
  art.classList.add('forming');
  function draw(now){
    const t=limit((now-start)/duration);
    if(t>=1||motion.matches){finish();return}
    ctx.clearRect(0,0,area.width,area.height);
    ctx.save();ctx.translate(x,y);
    const fluid=limit(1-t*1.9);
    if(fluid){
      const base=.91*h,lift=h*(.04+.23*Math.sin(t*6))*fluid;
      const gradient=ctx.createLinearGradient(0,base-lift,0,base+16);
      ['#0b0c0f','#dedede','#252527','#08090a','#979ba1','#0d0d0e'].forEach((col,i)=>gradient.addColorStop(i/5,col));
      ctx.fillStyle=gradient;
      for(let j=-2;j<=2;j++){
        ctx.beginPath();
        ctx.ellipse(w*(.5+j*.095),base,w*fluid*(.12+Math.cos(j)*.09),lift*(.65+Math.cos(j+t*9)*.34),j*.07,0,Math.PI*2);
        ctx.fill();
      }
    }
    ctx.globalAlpha=limit((.92-t)*6);
    for(const p of points){
      const a=limit((t-p.delay)*2.25),e=a*a*(3-2*a);
      const px=(p.sx+(p.tx-p.sx)*e)*w,py=(p.sy+(p.ty-p.sy)*e-Math.sin(a*Math.PI)*p.arc)*h;
      ctx.fillStyle=e<.28?'#24262a':p.shade;
      ctx.beginPath();
      ctx.arc(px,py,unit*(.5+e*.35),0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha=limit((t-.62)*4);
    ctx.drawImage(photo,0,0,w,h);
    for(const [a,b,c] of sparks){
      const s=limit((t-.38-b*.17)*2);
      ctx.globalAlpha=Math.sin(s*Math.PI);
      ctx.fillStyle=a>.48?'#92c900':'#34383c';
      ctx.beginPath();
      ctx.ellipse(w*(.5+(a-.5)*(1+s*.25)),h*(.86-b*.7-s*c*.32),1+c*1.9,1+c*3,-a,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();frame=requestAnimationFrame(draw);
  }
  draw(start);
}
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-action]');
  if(!event.target.closest('#menu'))menu(false);
  if(!event.target.closest('.spot'))hideTip();
  if(!button)return;
  const id=Number(button.dataset.id??current),c=cars[id];
  switch(button.dataset.action){
    case 'next':selectCar(current+1);break;
    case 'prev':selectCar(current-1);break;
    case 'choose':selectCar(id);break;
    case 'assemble':assemble(2100);break;
    case 'favorites':showFavorites();break;
    case 'save':favorite(id,button);break;
    case 'filter':group=id;render();break;
    case 'reset':group=0;$('#query').value='';$('#sort').value='default';render();break;
    case 'details':if(!swiped)details(c);break;
    case 'zoom':{
      const big=button.classList.toggle('big');
      button.setAttribute('aria-pressed',String(big));
      button.querySelector('span').textContent=big?'Reducir −':'Ampliar +';
      break;
    }
    case 'contact':contact(id);break;
    case 'finance':finance(id);break;
    case 'compare':compare();break;
    case 'clear':picked=[];refresh();dialog.close();break;
    case 'catalog':dialog.close();location.hash='catalogo';break;
    case 'pick':
      if(picked.includes(id))picked=picked.filter(i=>i!==id);
      else if(picked.length<2)picked.push(id);
      else {compare();break}
      refresh();
      if(dialog.open)dialog.close();
      if(picked.length===2)compare();
      else if(picked.length===1)notify('Elige otro modelo para comparar');
      break;
    case 'close':dialog.close();break;
    case 'spot':{
      const active=button.getAttribute('aria-expanded')==='true';
      hideTip();clearTimeout(tipTimer);
      if(active)break;
      const rear=button.classList.contains('wheel'),tip=$('#tip');
      button.setAttribute('aria-expanded','true');
      if(!motion.matches){
        for(let k=0;k<16;k++){
          const dot=document.createElement('i');
          dot.className='flare';
          button.append(dot);
          const theta=k*Math.PI/8,d=34+Math.random()*45;
          dot.animate([{transform:'scale(.6)'},{transform:'translate('+Math.cos(theta)*d+'px,'+Math.sin(theta)*d+'px)',opacity:0}],
            {duration:430+Math.random()*320,easing:'ease-out'}).onfinish=()=>dot.remove();
        }
      }
      tip.hidden=false;
      tip.classList.toggle('rear',rear);
      tip.innerHTML=rear?`<b>TRACCIÓN</b>${c.drive}`:`<b>MOTOR</b>${c.engine} · ${c.hp} CV`;
      tipTimer=setTimeout(hideTip,4200);
      break;
    }
  }
});
dialog.onclose=()=>{context=''};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){hideTip();menu(false)}
  if(dialog.open||e.target.closest('input,select')||$('#inicio').getBoundingClientRect().bottom<200)return;
  if(e.key==='ArrowRight')selectCar(current+1);
  if(e.key==='ArrowLeft')selectCar(current-1);
});
let touch;
art.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
art.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-touch.clientY)){
    swiped=true;selectCar(current+(dx<0?1:-1));setTimeout(()=>swiped=false,380);
  }
  touch=null;
},{passive:true});
new IntersectionObserver(([entry])=>{
  all('#nav a').forEach(a=>a.removeAttribute('aria-current'));
  $(entry.isIntersecting?'#nav a':'#nav a:nth-child(2)').setAttribute('aria-current','location');
},{rootMargin:'-120px 0px 0px'}).observe($('#inicio'));
window.addEventListener('resize',()=>{generation++;finish()});
selectCar(0,false);render();
if(window.top===window||window.frameElement?.closest('#preview'))assemble(1750);
})();
