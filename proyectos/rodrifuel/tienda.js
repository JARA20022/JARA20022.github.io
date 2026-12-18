(() => {
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const money=n=>'S/ '+n.toFixed(2);
const icon=k=>`<svg aria-hidden="true"><use href="#${k}"/></svg>`;
const wa=t=>'https://wa.me/'+TIENDA.telefono+'?text='+encodeURIComponent(t);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const root=document.documentElement, detail=$('#detail'),drawer=$('#drawer'),jar=$('#jar');
let flavor=0,weight=1,current=0,variant=0,list=[],category='Todo',delivery='Envío',bag=[];
const tint=i=>PRODUCTOS[i].color||'#ff7628';
function picture(i){
 const p=PRODUCTOS[i], z=p.zona;
 const pos=z===undefined?'center / contain':(z%2)*100+'% '+Math.floor(z/2)*100+'% / 200% 200%';
 return `<span class="pic" style="background:url(media/${p.imagen}.webp) ${pos} no-repeat" role="img" aria-label="${p.nombre}"></span>`;
}
function press(q,index){all(q).forEach((b,i)=>b.setAttribute('aria-pressed',i===index))}
function animate(el,frames,duration=460){
 if(!reduced.matches)return el.animate(frames,{duration,easing:'cubic-bezier(.18,.72,.24,1)'});
}
let audio;
function tick(hz=450,high=950){
 if(!audio||$('#sound').getAttribute('aria-pressed')!=='true')return;
 const source=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
 source.frequency.setValueAtTime(hz,t);source.frequency.exponentialRampToValueAtTime(high,t+.15);
 g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0001,t+.2);
 source.connect(g);g.connect(audio.destination);source.start();source.stop(t+.21);
}
$('#sound').onclick=e=>{
 const b=e.currentTarget,on=b.getAttribute('aria-pressed')!=='true';
 try{audio??=new AudioContext();audio.resume()}catch{return notify('Sonido no disponible en este navegador')}
 b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Silenciar':'Activar sonido');
 b.innerHTML=icon(on?'on':'off');tick();
};
function menu(open){
 $('#nav').classList.toggle('open',open);$('#hamb').setAttribute('aria-expanded',open);
 $('#hamb').innerHTML=icon(open?'close':'menu');
}
$('#hamb').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#hamb'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const links=all('nav a');
function location(){
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-3?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<=120).at(-1)||links[0];
 links.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',location,{passive:true});
$('#contact').href=wa('¡Hola! Vi RodriFuel y quisiera consultar por un producto.');
let timer;
function notify(text){
 const t=$('#toast');t.textContent=text;t.classList.add('show');
 clearTimeout(timer);timer=setTimeout(()=>{t.classList.remove('show');t.textContent=''},2400);
}
// Polvo iluminado y chispas. Los lienzos se detienen fuera de la portada o al terminar el efecto.
const air=$('#air'),front=$('#sparks'),ctx=air.getContext('2d'),fx=front.getContext('2d');
let w=0,h=0,ambient=0,visible=false,particles=[],frame=0;
const rand=Math.random, tau=2*Math.PI;
const motes=Array.from({length:170},()=>[rand(),rand(),rand(),rand()]);
function resize(){
 const dpr=Math.min(devicePixelRatio||1,1.7);
 for(const c of [air,front]){
  c.width=c.clientWidth*dpr;c.height=c.clientHeight*dpr;
  c.getContext('2d').setTransform(dpr,0,0,dpr,0,0);
 }
 w=air.clientWidth;h=air.clientHeight;
 if(reduced.matches)drift(0);
}
function drift(t){
 ambient=0;ctx.clearRect(0,0,w,h);
 const color=TIENDA.sabores[flavor].color;
 for(const [a,b,c,d] of motes){
  const x=(w<761?.5:.707)*w+(a-.5)*w*(w<761?1:.69)+Math.sin(t*.00055+b*8)*18;
  const y=((b+2-(t*.00004*(.2+c))%1)%1)*h;
  ctx.globalAlpha=(.2+d*.68)*(w<761&&y>h*.63?.25:1);
  ctx.fillStyle=d>.87?'#ffe7c3':color;
  ctx.beginPath();ctx.ellipse(x,y,.35+c*.98,.65+c**6*4,.7,0,tau);ctx.fill();
 }
 if(visible&&!reduced.matches)ambient=requestAnimationFrame(drift);
}
function restart(){
 cancelAnimationFrame(ambient);ambient=0;
 if(visible||reduced.matches)drift(0);
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart()}).observe(air);
reduced.addEventListener('change',restart);
addEventListener('resize',resize);resize();
function center(el){const b=el.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}
function burst([x,y],color,n=75,power=1){
 if(reduced.matches)return;
 const start=performance.now();
 for(let i=0;i<n;i++){
  const a=rand()*tau,s=(22+rand()*220)*power;
  particles.push({x,y,start,dx:Math.cos(a)*s,dy:Math.sin(a)*s,r:.8+rand()*3.5,ms:340+rand()*590,color:i%5?color:'#ffe6b8'});
 }
 if(!frame)frame=requestAnimationFrame(paint);
}
function paint(now){
 frame=0;fx.clearRect(0,0,innerWidth,innerHeight);fx.globalCompositeOperation='lighter';
 particles=particles.filter(p=>{
  const u=Math.max(0,(now-p.start)/p.ms);
  if(u>=1)return false;
  const k=1-(1-u)**3;
  fx.fillStyle=p.color;fx.globalAlpha=1-u;
  fx.beginPath();fx.arc(p.x+k*p.dx,p.y+k*p.dy+54*u*u,p.r*(1-u),0,tau);fx.fill();
  return true;
 });
 if(particles.length)frame=requestAnimationFrame(paint);
}
function fly(i,origin){
 const target=$('#cart'),[x,y]=origin,[tx,ty]=center(target),color=tint(i);
 function arrive(){
   animate(target,[{transform:'scale(1)'},{transform:'scale(1.18)',boxShadow:'0 0 30px '+color},{transform:'scale(1)'}],380);
   burst([tx,ty],color,46,.4);tick(750,1350);
 }
 if(reduced.matches)return;
 burst(origin,color,55,.7);
 const el=document.createElement('div');el.className='flying';el.innerHTML=picture(i);
 document.body.append(el);el.style.color=color;
 const start=performance.now();
 function travel(t){
  const u=Math.min(1,(t-start)/740),f=u*u*(3-2*u);
  const px=x+(tx-x)*f+Math.min(120,innerWidth*.14)*Math.sin(f*Math.PI)*(x>innerWidth*.7?-1:1);
  const py=y+(ty-y)*f-Math.min(y*.4,120)*Math.sin(f*Math.PI);
  el.style.transform=`translate3d(${px-46}px,${py-46}px,0) rotate(${f*28}deg) scale(${1-.85*f})`;
  burst([px,py],color,4,.13);
  if(u<1)requestAnimationFrame(travel);else{el.remove();arrive()}
 }
 requestAnimationFrame(travel);
}
// Configurador de la portada.
$('.flavors').innerHTML=TIENDA.sabores.map(s=>`<button><i class="taste ${s.archivo}"></i>${s.nombre}</button>`).join('');
$('.order .weights').innerHTML=TIENDA.formatos.map(o=>'<button>'+o.peso+'</button>').join('');
function hero(f,v,play=true){
 const change=flavor!==f;flavor=f;weight=v;
 const s=TIENDA.sabores[f],fmt=TIENDA.formatos[v];
 root.style.setProperty('--hot',s.color);root.style.setProperty('--rgb',s.rgb);root.style.setProperty('--scale',fmt.escala);
 jar.src='media/'+s.archivo+'.webp';jar.alt='Whey Protein · '+s.nombre+' · '+fmt.peso;
 $('#lead').textContent=s.texto;$('#flabel').textContent=s.nombre;
 $('#price').textContent=money(fmt.precio);
 press('.flavors button',f);press('.order .weights button',v);
 all('.tracks i').forEach((e,i)=>e.classList.toggle('active',i===f));
 if(reduced.matches)drift(0);
 if(play){
  tick(190,470);
  if(change)animate(jar,[{opacity:.3,transform:'rotate(-16deg) scale(.6)'},{opacity:1,transform:'rotate(4deg) scale(1.04)'},{transform:'none'}],620);
  burst(center(jar),s.color,change?118:45,innerWidth<700?.87:1.58);
 }
}
all('.flavors button').forEach((b,i)=>b.onclick=()=>hero(i,weight));
all('.order .weights button').forEach((b,i)=>b.onclick=()=>hero(flavor,i));
$('.slider .prev').onclick=()=>hero((flavor+2)%3,weight);
$('.slider .next').onclick=()=>hero((flavor+1)%3,weight);
const product=$('#product');
product.onpointermove=e=>{
 if(e.pointerType==='touch'||reduced.matches)return;
 const [x,y]=center(product);
 jar.style.setProperty('--x',(y-e.clientY)/22+'deg');jar.style.setProperty('--y',(e.clientX-x)/19+'deg');
};
product.onpointerleave=()=>jar.removeAttribute('style');
let touch;
product.ontouchstart=e=>touch=e.touches[0].clientX;
product.ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-touch;
 if(Math.abs(dx)>55)hero((flavor+(dx>0?2:1))%3,weight);
};
product.onclick=()=>openItem(flavor,weight,[0,1,2]);
$('#add').onclick=()=>{
 const [x,y]=center(jar);
 add(flavor,weight,y<60||y>innerHeight?center($('#add')):[x,y]);
};
hero(0,1,false);
// Catálogo y vista ampliada.
const cats=['Todo',...new Set(PRODUCTOS.map(p=>p.categoria))];
$('#filters').innerHTML=cats.map(c=>'<button>'+c+'</button>').join('');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s-]/g,'');
let subset=[];
function catalog(){
 const query=norm($('#search').value);
 subset=PRODUCTOS.map((p,i)=>i).filter(i=>{
  const p=PRODUCTOS[i];return (category==='Todo'||category===p.categoria)&&norm(p.nombre+' '+p.categoria+' '+p.texto).includes(query);
 });
 press('#filters button',cats.indexOf(category));
 $('#results').textContent=subset.length?subset.length+(subset.length===1?' producto':' productos'):'No hay coincidencias. Prueba con otro nombre o categoría.';
 $('#lineup').innerHTML=subset.map(i=>{
   const p=PRODUCTOS[i];
   return `<button class="goods" aria-label="Ver ${p.nombre}, ${p.categoria}, desde ${money(p.opciones[0][1])}" data-id="${i}" style="--shade:${tint(i)}">${picture(i)}<small>${p.categoria}</small><strong>${p.nombre}</strong><span class="from">${p.opciones.length>1?'Desde ':''}${money(p.opciones[0][1])}</span><span class="openItem">${icon('plus')}</span></button>`;
 }).join('')||'<button class="reset">Mostrar todos</button>';
}
$('#search').oninput=catalog;
all('#filters button').forEach((b,i)=>b.onclick=()=>{category=cats[i];$('#search').value='';catalog()});
$('#lineup').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('reset'))return $('#filters button').click();
 openItem(+b.dataset.id,0,subset);
};
catalog();location();
function openItem(i,v,items){
 current=i;list=items;
 const p=PRODUCTOS[i];
 $('.big .prev').setAttribute('aria-label','Producto anterior');
 $('.big .next').setAttribute('aria-label','Producto siguiente');
 detail.style.setProperty('--hot',tint(i));
 detail.style.setProperty('--rgb',tint(i).slice(1).match(/../g).map(x=>parseInt(x,16)).join(','));
 $('#detailName').textContent=p.nombre;$('#desc').textContent=p.texto;
 $('#art').innerHTML=picture(i);$('#inspect').setAttribute('aria-pressed','false');
 $('#inspect').setAttribute('aria-label','Ampliar '+p.nombre);
 $('#detail .weights').innerHTML=p.opciones.map(([label])=>'<button>'+label+'</button>').join('');
 all('#detail .weights button').forEach((b,n)=>b.onclick=()=>choose(n));
 all('.big .icon').forEach(b=>b.style.visibility=list.length>1?'visible':'hidden');
 choose(v);
 if(!detail.open){detail.showModal();detail.scrollTop=0}
 animate($('#art .pic'),[{opacity:.35,transform:'rotate(-9deg) scale(.64)'},{opacity:1,transform:'none'}]);
 tick(300,540);
}
function choose(n){
 variant=n;
 const p=PRODUCTOS[current];
 press('#detail .weights button',n);
 detail.style.setProperty('--scale',current<3?TIENDA.formatos[n].escala:p.opciones.length===1?.95:.81+n*.18/(p.opciones.length-1));
 $('#detailAdd').innerHTML=icon('bag')+' Agregar · '+money(p.opciones[n][1]);
}
function next(delta){openItem(list[(list.indexOf(current)+list.length+delta)%list.length],0,list)}
$('.big .prev').onclick=()=>next(-1);$('.big .next').onclick=()=>next(1);
detail.onkeydown=e=>{if(e.key==='ArrowLeft')next(-1);if(e.key==='ArrowRight')next(1)};
const zoom=$('#inspect');
zoom.onclick=()=>{const on=zoom.getAttribute('aria-pressed')!=='true';zoom.setAttribute('aria-pressed',on);zoom.setAttribute('aria-label',(on?'Reducir ':'Ampliar ')+PRODUCTOS[current].nombre)};
zoom.onpointermove=e=>{
 if(e.pointerType==='touch')return;
 const r=zoom.getBoundingClientRect();
 $('#art').style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';
};
zoom.onpointerleave=()=>$('#art').style.transformOrigin='center';
$('#detailAdd').onclick=()=>{
 const origin=center($('#art'));
 detail.close();add(current,variant,origin);
};
for(const d of [detail,drawer]){
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
 };
}
// Carrito local, sin datos de pago ni credenciales.
const key='rodrifuel-v1';
try{
 const saved=JSON.parse(localStorage.getItem(key));
 if(Array.isArray(saved))bag=saved.filter(({i,v,n})=>Number.isInteger(i)&&Number.isInteger(v)&&PRODUCTOS[i]?.opciones[v]&&Number.isInteger(n)&&n>0&&n<=999);
}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify(bag))}catch{}
 const count=bag.reduce((s,l)=>s+l.n,0);
 $('#count').textContent=count;
 $('#cart').setAttribute('aria-label','Abrir carrito, '+count+(count===1?' unidad':' unidades'));
}
function add(i,v,origin){
 const found=bag.find(l=>l.i===i&&l.v===v);
 if(found?.n>=999)return notify('Máximo de 999 unidades por variante');
 if(found)found.n++;else bag.push({i,v,n:1});
 save();fly(i,origin);tick(200,870);
 notify(PRODUCTOS[i].nombre+' · '+PRODUCTOS[i].opciones[v][0]+' en tu carrito');
}
function select(index,items,sel,label,field){
 return `<select aria-label="${label}" data-field="${field}" data-index="${index}">${items.map((name,n)=>`<option value="${n}" ${n===sel?'selected':''}>${name}</option>`).join('')}</select>`;
}
function render(){
 save();
 $('#bill').hidden=!bag.length;
 $('#lines').innerHTML=bag.map(({i,v,n},j)=>{
  const p=PRODUCTOS[i],cost=p.opciones[v][1]*n;
  const flavors=i<3?select(j,TIENDA.sabores.map(s=>s.nombre),i,'Cambiar sabor','i'):'';
  const options=select(j,p.opciones.map(o=>o[0]),v,'Cambiar presentación de '+p.nombre,'v');
  return `<article class="item" data-item="${j}"><div class="itemMain">${picture(i)}<div><h3>${p.nombre}</h3><div class="row">${flavors}${options}</div></div></div><div class="itemTools"><div class="qty"><button aria-label="Quitar una unidad" data-action="sub" ${n===1?'disabled':''}>${icon('minus')}</button><span>${n}</span><button aria-label="Añadir una unidad" data-action="plus" ${n>=999?'disabled':''}>${icon('plus')}</button></div><strong>${money(cost)}</strong><button class="remove" aria-label="Eliminar ${p.nombre}" data-action="remove">${icon('trash')}</button></div></article>`;
 }).join('')||`<div class="empty">${icon('bag')}<h3>Tu carrito está vacío</h3><button class="more">Explorar la tienda</button></div>`;
 const subtotal=money(bag.reduce((s,l)=>s+Math.round(PRODUCTOS[l.i].opciones[l.v][1]*100)*l.n,0)/100);
 $('#sum').textContent=subtotal;
 $('#note').textContent=delivery==='Envío'?'Envío por coordinar. No incluido en el subtotal.':'Coordina el lugar y horario de recojo por WhatsApp.';
 const items=bag.map(({i,v,n})=>{
  const p=PRODUCTOS[i];return n+' × '+p.nombre+' ('+p.opciones[v][0]+') · '+money(n*p.opciones[v][1]);
 });
 $('#checkout').href=wa(['¡Hola! Vi la demo de RodriFuel y quisiera consultar por este pedido:',...items,'Subtotal referencial: '+subtotal,'Entrega: '+delivery,'¿Me confirmas la disponibilidad y el precio final?'].join('\n'));
}
$('#cart').onclick=()=>{render();drawer.showModal()};
$('#lines').onchange=e=>{
 const {index,field}=e.target.dataset;
 const line=bag[+index],num=+e.target.value;
 const match=bag.find(l=>l!==line&&l.i===(field==='i'?num:line.i)&&l.v===(field==='v'?num:line.v));
 if(match&&match.n+line.n<=999){match.n+=line.n;bag.splice(+index,1)}
 else if(!match)line[field]=num;
 render();
};
$('#lines').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('more')){drawer.close();$('#tienda').scrollIntoView();return}
 const j=+b.closest('.item').dataset.item;
 const k=b.dataset.action;
 if(k==='remove')bag.splice(j,1);else bag[j].n+=k==='sub'?-1:1;
 render();$('#lines [data-item="'+j+'"] [data-action="'+k+'"]')?.focus({preventScroll:true});
};
all('.delivery button').forEach((b,n)=>b.onclick=()=>{delivery=b.textContent;press('.delivery button',n);render()});
$('#bill .more').onclick=()=>drawer.close();
save();
})();
