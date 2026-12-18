(()=>{
'use strict';
const $=(q,root=document)=>root.querySelector(q),all=(q,root=document)=>Array.from(root.querySelectorAll(q));
const {platos:B,extras:E, destacados:H}=TIENDA;
const icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
const price=n=>'S/ '+n.toFixed(2),pic=(id,alt='')=>'<img src="img/'+id+'.webp" draggable="false" alt="'+alt+'">';
const wa=s=>'https://wa.me/'+TIENDA.whatsapp+'?text='+encodeURIComponent(s);
const on=(el,value)=>el.setAttribute('aria-pressed',String(value));
const own=(obj,k)=>typeof k==='string'&&Object.hasOwn(obj,k);
const limited=n=>Math.min(50,Math.max(1,parseInt(n,10)||1));
function stored(k){
 try{const a=JSON.parse(localStorage.getItem('recreo-irodrigo-'+k));if(Array.isArray(a))return a}catch{}
 return [];
}
function store(k,v){try{localStorage.setItem('recreo-irodrigo-'+k,JSON.stringify(v))}catch{}}
const fav=new Set(stored('fav').filter(k=>own(B,k)));

const sizes=id=>B[id].tipo==='Bebidas'?['300 ml','500 ml','2 × 500 ml']:['Media','Personal','Para dos'];
const variant=(id,i=1,extra=[],qty=1)=>({id,i:[0,1,2].includes(i)?i:1,extra:B[id].extras.filter(x=>Array.isArray(extra)&&extra.includes(x)),qty:limited(qty)});
const cart=stored('cart').filter(o=>o&&own(B,o.id)).map(o=>variant(o.id,o.i,o.extra,o.qty));
const amount=o=>Math.round(100*(B[o.id].precios[o.i]+o.extra.reduce((a,e)=>a+E[e].precio,0)))*o.qty/100;
const description=o=>[sizes(o.id)[o.i],...o.extra.map(e=>E[e].nombre)].join(' · ');
const sum=()=>cart.reduce((s,o)=>s+amount(o),0);
const drawer=$('#drawer'),details=$('#details'),builder=$('#builder'),checkout=$('#orderForm');
let selected=H[0],editing=-1,qty=1,current='',view='cart',returnTo='',toastTimer;
function toast(str){
 clearTimeout(toastTimer);$('#toast').textContent=str;$('#toast').classList.add('show');
 toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2100);
}
function count(){
 const n=cart.reduce((s,o)=>s+o.qty,0);
 $('#count').textContent=n;$('#basket').setAttribute('aria-label','Mi pedido, '+n+(n===1?' producto':' productos'));
}
function hearts(){
 $('#likes').classList.toggle('has',fav.size>0);
 $('#likes').setAttribute('aria-label','Ver favoritos, '+fav.size+(fav.size===1?' producto':' productos'));
 all('[data-like]').forEach(el=>{
   const id=el.dataset.like,liked=fav.has(id);
   on(el,liked);el.setAttribute('aria-label',(liked?'Quitar de favoritos ':'Guardar en favoritos ')+B[id].nombre);
 });
}
function favorite(id){
 if(fav.has(id))fav.delete(id);else fav.add(id);
 store('fav',[...fav]);hearts();escena.like(id,fav.has(id));
 if(drawer.open)render();
 else toast(fav.has(id)?B[id].nombre+' en favoritos':B[id].nombre+' se quitó de favoritos');
}

$('#chat').href=wa('¡Hola, Recreo IRodrigo! Quisiera consultar la carta de hoy.');
$('#phone').textContent='+'+TIENDA.whatsapp.replace(/^(..)(...)(...)(...)$/,'$1 $2 $3 $4');
$('#regions').innerHTML=H.map(k=>'<button data-slide="'+k+'">'+pic(k)+B[k].tipo+'</button>').join('');
const drafts=Object.fromEntries(H.map(id=>[id,variant(id,1)]));
const escena=Escena({B,E,H,drafts,sizes,price,amount,icon,pic,on,add,hearts});
const colors=['#ffc54e','#ffab71','#c8e881'];
function change(id,animate=true){
 if(animate&&selected===id){escena.explore();return}
 selected=id;
 const b=B[id],i=H.indexOf(id),cut=b.nombre.indexOf(' ');
 $('#inicio').style.setProperty('--gold',colors[i]);
 $('#region').innerHTML=icon(b.tipo)+b.tipo+' peruana';
 $('h1').innerHTML=b.nombre.slice(0,cut)+'<em>'+b.nombre.slice(cut+1)+'</em>';
 $('h1').classList.toggle('wide',i===1);
 $('#desc').textContent=b.desc;
 escena.show(id,animate);
 $('#number').textContent='0'+(i+1);
 $('.tracking i').style.transform='translateX('+i*100+'%)';
 all('[data-slide]').forEach(el=>on(el,el.dataset.slide===id));

 if(!animate)return;
 $('#live').textContent=b.nombre+', '+b.tipo;
 if(!FX.reduced.matches&&!document.documentElement.classList.contains('quiet'))$('#story').animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:440,easing:'ease-out'});
}
const next=n=>change(H[(H.indexOf(selected)+n+H.length)%H.length]);
$('#next').onclick=()=>next(1);$('#prev').onclick=()=>next(-1);
let origin=null,lastSwipe=-1000;
$('#inicio').addEventListener('touchstart',e=>origin=e.touches[0],{passive:true});
$('#inicio').addEventListener('touchend',e=>{
 if(!origin)return;
 const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
 if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)){lastSwipe=performance.now();next(dx<0?1:-1)}
 origin=null;
},{passive:true});

$('#dish').onclick=()=>{if(performance.now()-lastSwipe>400)escena.explore()};
const nav=$('nav'),toggle=$('#toggle');
function menu(open){
 nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'Cerrar navegación':'Abrir navegación');
 toggle.innerHTML=icon(open?'close':'menuIcon');
}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(nav.classList.contains('open'))menu(false);if(!document.querySelector('dialog[open]'))escena.explore(false)}});
const links=all('nav a');
function navState(){
 $('header').classList.toggle('scrolled',scrollY>25);
 const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-5;
 const active=atEnd?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.33).pop()||links[0];
 links.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',navState,{passive:true});addEventListener('resize',navState);

const cats=['Todos','Entradas','Costa','Sierra','Selva','Sopas','Postres','Bebidas'];
$('#filters').innerHTML=cats.map((k,i)=>'<button data-filter="'+k+'" aria-pressed="'+(!i)+'">'+icon(k)+k+'</button>').join('');
function tile(id){
 const b=B[id];
 return '<article class="tile" data-kind="'+b.tipo+'" data-id="'+id+'">'+
 '<button class="tilePic" data-open="'+id+'" aria-label="Ver '+b.nombre+'">'+pic(id)+'</button>'+
 '<button class="circle" data-like="'+id+'">'+icon('fav')+'</button>'+
 '<div class="cardBottom"><button data-open="'+id+'"><small>'+b.tipo+'</small><h3>'+b.nombre+'</h3><span>Desde <strong>'+price(b.precios[0])+'</strong></span></button><button data-open="'+id+'" class="circle plus" aria-label="Elegir '+b.nombre+'">'+icon('plus')+'</button></div></article>';
}
$('#catalog').innerHTML=Object.keys(B).map(tile).join('');
const search=$('#buscar');
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function filter(k){
 const query=plain(search.value.trim()).split(/ +/);
 let n=0;
 all('#filters button').forEach(b=>on(b,b.dataset.filter===k));
 all('.tile').forEach(c=>{
  const b=B[c.dataset.id],text=plain([b.nombre,b.tipo,b.desc,b.alias].join(' '));
  c.hidden=(k!=='Todos'&&b.tipo!==k)||!query.every(word=>text.includes(word));
  if(!c.hidden)n++;
 });
 $('#nothing').hidden=n>0;
 $('#live').textContent=n+(n===1?' resultado':' resultados');
}
search.oninput=()=>filter('Todos');
const counter=(q,i='new')=>'<div class="counter" data-idx="'+i+'"><button type="button" data-step="-1" aria-label="Restar uno" class="circle" '+(q===1?'disabled':'')+'>'+icon('minus')+'</button><strong>'+q+'</strong><button type="button" class="circle" data-step="1" aria-label="Sumar uno" '+(q===50?'disabled':'')+'>'+icon('plus')+'</button></div>';

// Las dos vajillas y cada guarnición se mueven de forma independiente.
function table(o){
 return '<div class="mesa" role="img" data-kind="'+B[o.id].tipo+'" data-size="'+o.i+'"><div class="dishes">'+pic(o.id)+pic(o.id)+'</div><div class="sides"></div></div>';
}
function sync(o){
 const mesa=$('.mesa',builder),sides=$('.sides',mesa);
 mesa.dataset.size=o.i;
 mesa.classList.toggle('served',!!o.extra.length);
 for(const im of all('img',sides)){
  if(o.extra.includes(im.dataset.code)||im.dataset.code==="retiring")continue;
  if(FX.reduced.matches){im.remove();continue}
  const left=im.offsetLeft;im.style.position="absolute";im.style.left=left+'px';
  im.animate([{scale:1},{scale:.3,opacity:0,translate:'0 50%'}],{duration:230}).onfinish=()=>im.remove();
  im.dataset.code='retiring';
 }
 for(const e of o.extra){
  if($('[data-code="'+e+'"]',sides))continue;
  const im=new Image();im.src='img/'+e+'.webp';im.alt=E[e].nombre;im.dataset.code=e;
  im.style.order=B[o.id].extras.indexOf(e);sides.append(im);
 }
 $('.caption').textContent=sizes(o.id)[o.i]+(o.extra.length?' · '+o.extra.length+(o.extra.length===1?' extra':' extras'):'')+(o.qty>1?'  × '+o.qty:'');
 mesa.setAttribute('aria-label',B[o.id].nombre+', '+description(o));
}
function openItem(id,index=-1){
 returnTo=drawer.open?view:'';
 if(drawer.open)drawer.close();
 editing=index;current=id;
 const o=index===-1?variant(id,0):cart[index],b=B[id];
 qty=o.qty;
 const choices='<fieldset><legend>'+(b.tipo==='Bebidas'?'Elige el tamaño':'Elige tu porción')+'</legend><div class="choice">'+sizes(id).map((s,i)=>'<label><input type="radio" name="size" value="'+i+'" '+(o.i===i?'checked':'')+'>'+s+'<small>'+price(b.precios[i])+'</small></label>').join('')+'</div></fieldset>'+
 (b.extras.length?'<fieldset><legend>Acompañamientos <small>Opcional</small></legend><div class="choice toppings">'+b.extras.map(e=>'<label><input type="checkbox" name="extra" value="'+e+'" '+(o.extra.includes(e)?'checked':'')+'>'+pic(e)+'<span>'+E[e].nombre+'<small>+'+price(E[e].precio)+'</small></span><i>'+icon('tick')+'</i></label>').join('')+'</div></fieldset>':'');
 builder.innerHTML='<div class="preview">'+table(o)+'<span class="caption" aria-live="polite"></span></div><div class="panel"><div class="scroll"><span class="eyebrow">'+icon(b.tipo)+b.tipo+'</span><h2 id="dTitle">'+b.nombre+'</h2><p>'+b.desc+'</p>'+choices+'</div><div class="row confirm">'+counter(qty)+'<button class="pill" id="submitItem" type="submit"></button></div></div>';
 details.showModal();$('.scroll',builder).scrollTop=0;reprice();escena.preview(id);
}
function read(){
 const data=new FormData(builder);
 return variant(current,Number(data.get('size')),data.getAll('extra'),qty);
}
function reprice(event){
 const o=read();sync(o);if(event)escena.preview(current,event.target);$('#submitItem').textContent=(editing<0?'Agregar':'Guardar')+' · '+price(amount(o));
}
builder.onchange=reprice;

details.onclose=()=>{if(returnTo){const back=returnTo;returnTo='';openDrawer(back)}};
function save(){store('cart',cart);count()}
function add(o,start,img,index=-1){
 if(index>=0)cart.splice(index,1);
 const same=cart.find(c=>c.id===o.id&&c.i===o.i&&String(c.extra)===String(o.extra)&&c.qty+o.qty<=50);
 if(same)same.qty+=o.qty;else cart.push(o);
 save();
 if(index>=0)return;
 FX.fly(start,img,'#ffb221',()=>toast(o.qty+' × '+B[o.id].nombre+' en tu pedido'));
}

builder.onsubmit=e=>{
 e.preventDefault();
 const o=read(),img=$('.dishes img',builder),pos=img.getBoundingClientRect();
 returnTo=editing>=0?'cart':'';details.close();add(o,pos,img,editing);
};
function mini(id,i){
 if(i!==undefined)return '<button type="button" data-edit="'+i+'" class="mini" aria-label="Revisar '+B[id].nombre+'">'+table(cart[i])+'</button>';
 return '<div class="mini">'+table(variant(id))+'</div>';
}
function render(){
 const likes=view==='likes';
 $('#drawerTitle').textContent=likes?'Favoritos':'Mi pedido';
 $('#delivery').hidden=$('#confirm').hidden=likes||!cart.length;
 const lines=$('#lines');
 if(likes)lines.innerHTML=Array.from(fav).map(k=>'<article class="saved">'+mini(k)+'<div><button data-open="'+k+'"><h3>'+B[k].nombre+'</h3><p>Desde '+price(B[k].precios[0])+'</p></button></div><button class="circle plus" data-open="'+k+'" aria-label="Elegir '+B[k].nombre+'">'+icon('plus')+'</button><button class="circle" data-like="'+k+'">'+icon('fav')+'</button></article>').join('');
 else lines.innerHTML=cart.map((o,i)=>'<article class="line">'+mini(o.id,i)+'<div><div class="row"><h3>'+B[o.id].nombre+'</h3><strong>'+price(amount(o))+'</strong></div><p>'+description(o)+'</p><div class="row">'+counter(o.qty,i)+'<button type="button" data-edit="'+i+'">Editar</button><button type="button" data-remove="'+i+'">Quitar</button></div></div></article>').join('');
 if(!lines.children.length)lines.innerHTML='<div class="empty">'+icon(likes?'fav':'bag')+'<h3>'+(likes?'Guarda tus sabores':'Tu pedido está vacío')+'</h3><p>'+(likes?'Toca el corazón de un plato para guardarlo aquí.':'Elige un plato para empezar.')+'</p><a href="#carta" data-close class="pill">Ver la carta</a></div>';
 all('button',lines).forEach(el=>el.type='button');
 $('#sum').textContent=price(sum());hearts();
}
function openDrawer(mode){view=mode;render();drawer.showModal();$('.scroll',drawer).scrollTop=0}
$('#basket').onclick=()=>openDrawer('cart');
$('#likes').onclick=()=>openDrawer('likes');

document.addEventListener('click',e=>{
 if(nav.classList.contains('open')&&!e.composedPath().includes(toggle))menu(false);
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;
 if('close' in d)el.closest('dialog').close();
 if(d.slide)change(d.slide);

 if(d.like)favorite(d.like);
 if(d.filter){
  escena.reveal();
  search.value='';filter(d.filter);
  if(el.closest('#nothing'))$('#carta').scrollIntoView();
 }
 if(d.open)openItem(d.open);
 if(d.edit)openItem(cart[+d.edit].id,+d.edit);
 if(d.remove){cart.splice(+d.remove,1);save();render()}
 if(d.step){
  const c=el.closest('.counter'),i=c.dataset.idx;
  if(i==='new'){
   qty=limited(qty+Number(d.step));$('strong',c).textContent=qty;
   $('button',c).disabled=qty===1;$('button:last-child',c).disabled=qty===50;reprice();
  }else{
   cart[i].qty=limited(cart[i].qty+Number(d.step));save();render();
   $('[data-idx="'+i+'"] [data-step="'+d.step+'"]')?.focus({preventScroll:true});
  }
 }
});
for(const el of [details,drawer])el.onclick=e=>{
 if(e.target!==el)return;
 const r=el.getBoundingClientRect();
 if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)el.close();
};
function delivery(){
 const send=document.getElementById('enviar').checked;
 $('#address').hidden=checkout.elements.where.disabled=!send;
 $('#fee').textContent=send?'Cotizamos el envío según tu distrito por WhatsApp.':'Coordinamos el lugar y la hora de recojo por WhatsApp.';
}
checkout.onchange=delivery;
checkout.oninput=e=>e.target.setCustomValidity('');
checkout.onsubmit=e=>{
 e.preventDefault();if(!cart.length||view!=='cart')return;
 const f=new FormData(checkout);
 for(const k of ['name','where'])if(f.has(k)&&!f.get(k).trim()){
  checkout.elements[k].setCustomValidity('Completa este dato.');checkout.reportValidity();return;
 }
 const lines=['¡Hola, Recreo IRodrigo! Soy '+f.get('name').trim()+'. Me gustaría pedir:',...cart.map(o=>'• '+o.qty+' × '+B[o.id].nombre+' ('+description(o)+') — '+price(amount(o))),'','Subtotal: '+price(sum()),'Modalidad: '+f.get('modalidad')];
 if(f.has('where'))lines.push('Dirección: '+f.get('where').trim());
 if(f.get('note').trim())lines.push('Nota: '+f.get('note').trim());
 lines.push(f.has('where')?'¿Me confirman el total con envío y la hora de entrega?':'¿Me confirman el total y el punto de recojo?');
 window.open(wa(lines.join('\n')),'_blank','noopener,noreferrer');
};
escena.bind();change(selected,false);navState();count();hearts();delivery();
})();
