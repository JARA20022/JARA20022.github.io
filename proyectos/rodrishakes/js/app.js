(()=>{
'use strict';
const $=(q,root=document)=>root.querySelector(q),all=(q,root=document)=>Array.from(root.querySelectorAll(q));
const {bebidas:B,combos:C,extras:E, destacados:H,tamanos:S}=TIENDA;
const icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
const price=n=>'S/ '+n.toFixed(2),pic=(id,alt='')=>'<img src="img/'+id+'.webp" draggable="false" alt="'+alt+'">';
const wa=s=>'https://wa.me/'+TIENDA.whatsapp+'?text='+encodeURIComponent(s);
const on=(el,value)=>el.setAttribute('aria-pressed',String(value));
const own=(obj,k)=>typeof k==='string'&&Object.hasOwn(obj,k);
const limited=n=>Math.min(50,Math.max(1,parseInt(n,10)||1));
function stored(k){
 try{const a=JSON.parse(localStorage.getItem('rodrishakes-'+k));if(Array.isArray(a))return a}catch{}
 return [];
}
function store(k,v){try{localStorage.setItem('rodrishakes-'+k,JSON.stringify(v))}catch{}}
const fav=new Set(stored('fav').filter(k=>own(B,k)));
const base=id=>B[id]||B[C[id].items[0]];
const item=id=>B[id]||C[id];
const variant=(id,i=1,extra=[],qty=1)=>({id,i:!C[id]&&Number.isInteger(i)&&S[i]?i:C[id]?0:1,extra:C[id]?[]:Object.keys(E).filter(x=>Array.isArray(extra)&&extra.includes(x)),qty:limited(qty)});
const cart=stored('cart').filter(o=>o&&(own(B,o.id)||own(C,o.id))).map(o=>variant(o.id,o.i,o.extra,o.qty));
const amount=o=>Math.round(100*(item(o.id).precio+S[o.i].extra+o.extra.reduce((a,e)=>a+E[e],0)))*o.qty/100;
const description=o=>C[o.id]?C[o.id].items.map(k=>B[k].nombre).join(' + ')+' · '+S[0].oz+' oz c/u':[S[o.i].oz+' oz',...o.extra].join(' · ');
const sum=()=>cart.reduce((s,o)=>s+amount(o),0);
const drawer=$('#drawer'),details=$('#details'),builder=$('#builder'),checkout=$('#orderForm');
let selected=H[0],size=1,editing=-1,qty=1,current='',view='cart',returnTo='',toastTimer;
const drink=$('#drink'),heroImage=$('#drink img');
function toast(str){
 clearTimeout(toastTimer);$('#toast').textContent=str;$('#toast').classList.add('show');
 toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2100);
}
function count(){
 const n=cart.reduce((s,o)=>s+o.qty,0);
 $('#count').textContent=n;$('#basket').setAttribute('aria-label','Mi canasta, '+n+(n===1?' producto':' productos'));
}
function update(){
 $('#cost').textContent=price(amount(variant(selected,size)));
 all('[data-size]').forEach(b=>on(b,Number(b.dataset.size)===size));
}
function hearts(){
 $('#likes').classList.toggle('has',fav.size>0);
 $('#likes').setAttribute('aria-label','Ver favoritos, '+fav.size+(fav.size===1?' bebida':' bebidas'));
 all('[data-like]').forEach(el=>{
   const id=el.dataset.like,liked=fav.has(id);
   on(el,liked);el.setAttribute('aria-label',(liked?'Quitar de favoritos ':'Guardar en favoritos ')+B[id].nombre);
 });
}
function favorite(id){
 if(fav.has(id))fav.delete(id);else fav.add(id);
 store('fav',[...fav]);hearts();
 if(drawer.open)render();
 else toast(fav.has(id)?B[id].nombre+' en favoritos':B[id].nombre+' se quitó de favoritos');
}
$('#chat').href=wa('¡Hola, RodriShakes! Quisiera consultar por las bebidas y la atención de hoy.');
$('#thumbs').innerHTML=H.map(k=>'<button data-slide="'+k+'" aria-label="Mostrar '+B[k].nombre+'">'+pic(k)+'</button>').join('');
$('#sizes').innerHTML=S.map((s,i)=>'<button data-size="'+i+'">'+s.oz+' oz</button>').join('');
function explode(){
 FX.bounce(drink);FX.pop(drink,B[selected]);FX.drip(drink,B[selected]);
 if(!FX.reduced.matches){
  $('.splash').animate([{scale:1},{scale:1.25,rotate:'-7deg',offset:.36},{scale:1}],{duration:820,easing:'ease-out'});
  all('#pieces img').forEach((e,i)=>e.animate([{translate:'0 0'},{translate:(i%2?'-60%':'60%')+' -75%',scale:1.23,offset:.36},{translate:'0 0'}],{duration:800+i*50,easing:'ease-out'}));
 }
}
const coords=[[4,22,15,-20],[78,49,14,39],[15,83,10,-12],[83,6,10,36],[8,54,9,-31]];
function change(id,animate=true){
 if(selected===id&&animate)return explode();
 selected=id;const b=B[id],names=b.nombre.trim().split(/ +/);
 const style=document.documentElement.style;
 $('#inicio').dataset.flavor=id;
 style.setProperty('--tone',b.tinta);style.setProperty('--bg',b.fondo);
 $('meta[name="theme-color"]').content=b.fondo;
 $('#type').innerHTML=icon('star')+b.tipo;
 $('#topName').textContent=names[0];$('#lowName').textContent=names.slice(1).join(' ');
 $('h1').classList.toggle('long',names[0].length>=names.slice(1).join(" ").length);
 $('#desc').textContent=b.desc;
 $('#love').dataset.like=id;
 heroImage.src='img/'+id+'.webp';heroImage.alt=b.nombre;heroImage.classList.toggle('other',id!=='fresa');
 drink.setAttribute('aria-label','Hacer estallar los ingredientes de '+b.nombre);
 $('#pieces').innerHTML=b.fruta.map((n,i)=>{
   const [l,t,w,r]=coords[i];
   return '<img src="img/t'+n+'.webp" alt="" style="--w:'+w+'%;--l:'+l+'%;--t:'+t+'%;--r:'+r+'deg">';
 }).join('');
 all('[data-slide]').forEach(el=>on(el,el.dataset.slide===id));hearts();update();
 if(!animate)return;
 $('#live').textContent=b.nombre+', '+b.tipo+', '+$('#cost').textContent;
 if(!FX.reduced.matches){
   [heroImage,$('#pieces'),$('h1'),$('#desc')].forEach((el,i)=>{
    el.getAnimations().filter(a=>a.id==='flavor').forEach(a=>a.cancel());
    el.animate([{scale:i<2?.62:.94,opacity:0,translate:i<2?'45px 0':'0 13px'},{scale:1.055,opacity:1,translate:'0 0',offset:.73},{scale:1}],{id:'flavor',duration:i<2?510:360,easing:'ease-out'});
   });
   FX.pop(drink,b,.86);
 }
}
const next=n=>change(H[(H.indexOf(selected)+n+H.length)%H.length]);
$('#next').onclick=()=>next(1);$('#prev').onclick=()=>next(-1);
let origin=null,lastSwipe=-1000;
$('#studio').addEventListener('touchstart',e=>origin=e.touches[0],{passive:true});
$('#studio').addEventListener('touchend',e=>{
 if(!origin)return;
 const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
 if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)){lastSwipe=performance.now();next(dx<0?1:-1)}
 origin=null;
},{passive:true});
$('#studio').onclick=()=>{if(performance.now()-lastSwipe>400)explode()};
$('#rail').onkeydown=e=>{
 if(['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(e.key)){
   e.preventDefault();next(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1);
   $('#thumbs [aria-pressed=true]').focus({preventScroll:true});
 }
};
const nav=$('nav'),toggle=$('#toggle');
function menu(open){
 nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'Cerrar navegación':'Abrir navegación');
 toggle.innerHTML=icon(open?'close':'menuIcon');
}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){clearTimeout(popTimer);if(nav.classList.contains('open'))menu(false)}});
const links=all('nav a');
function navState(){
 $('header').classList.toggle('scrolled',scrollY>25);
 const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-5;
 const active=atEnd?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.33).pop()||links[0];
 links.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',navState,{passive:true});addEventListener('resize',navState);
const cats={'Todo':'','Milkshakes':'Milkshake','Frappés':'Frappé','Batidos':'Batido'};
$('#filters').innerHTML=Object.keys(cats).map((k,i)=>'<button data-filter="'+k+'" aria-pressed="'+(!i)+'">'+k+'</button>').join('');
const visual=id=>C[id]?C[id].items.map(k=>pic(k)).join(''):pic(id)+pic('t'+B[id].fruta[0])+pic('t'+B[id].fruta[1]);
function tile(id){
 const b=item(id),combo=!!C[id],meta=combo?'2 × '+S[0].oz+' oz · '+price(b.precio):'Desde '+price(b.precio);
 return '<article class="tile" data-kind="'+(b.tipo||'Combo')+'" style="--color:'+base(id).fondo+'">'+
 '<button class="'+(combo?'mix':'tilePic')+'" data-open="'+id+'" aria-label="Ver '+b.nombre+'">'+visual(id)+'</button>'+
 (combo?'':'<button class="circle" data-like="'+id+'">'+icon('fav')+'</button>')+
 '<div class="cardBottom"><button data-open="'+id+'"><h3>'+b.nombre+'</h3><p>'+meta+'</p></button><button data-open="'+id+'" class="circle plus" aria-label="Elegir '+b.nombre+'">'+icon('plus')+'</button></div></article>';
}
$('#catalog').innerHTML=Object.keys(B).map(tile).join('');
$('#packs').innerHTML=Object.keys(C).map(tile).join('');
const counter=(q,i='new')=>'<div class="counter" data-idx="'+i+'"><button type="button" data-step="-1" aria-label="Restar uno" class="circle" '+(q===1?'disabled':'')+'>'+icon('minus')+'</button><strong>'+q+'</strong><button type="button" class="circle" data-step="1" aria-label="Sumar uno" '+(q===50?'disabled':'')+'>'+icon('plus')+'</button></div>';
let rig=null;
const closeup=$('#closeup');
function ventanilla(id){
 const b=B[id];
 return '<div class="muestra" style="--color:'+b.fondo+';--letra:'+b.tinta+'">'+
  '<span class="stamp">'+icon('cup')+'<b id="amountLabel"></b></span>'+
  '<img class="deco a" src="img/t'+b.fruta[0]+'.webp" alt=""><img class="deco b" src="img/t'+b.fruta[1]+'.webp" alt="">'+
  '<button type="button" id="magnify" aria-label="Ampliar vista previa de '+b.nombre+'"><canvas width="640" height="880" role="img"></canvas><span class="circle">'+icon('zoom')+'</span></button>'+
  '<div class="hint" aria-live="polite"></div></div>';
}
function mostrarAmpliacion(sin){
 const o=read(),canvas=$('canvas',closeup),b=B[o.id];
 if(sin)o.extra=[];
 closeup.style.setProperty('--color',b.fondo);
 $('#bigName').textContent=b.nombre+' · '+S[o.i].oz+' oz';
 $('#bigDesc').textContent=o.extra.length?'Extras: '+o.extra.join(', '):'Receta original sin extras';
 canvas.setAttribute('aria-label',b.nombre+' · '+description(o));
 $('#compare').textContent=sin?'Ver con extras':'Ver sin extras';
 $('#compare').hidden=!read().extra.length;
 on($('#compare'),sin);
 Vaso.still(canvas,o,true);
 if(!FX.reduced.matches)canvas.animate([{scale:.95,opacity:.75},{scale:1,opacity:1}],{duration:240});
}
$('#compare').onclick=()=>mostrarAmpliacion($('#compare').getAttribute('aria-pressed')!=='true');
function sincronizar(o,event){
 const canvas=$('#magnify canvas');
 if(!canvas)return;
 const label=S[o.i].oz+' oz'+(o.qty>1?' × '+o.qty:'');
 $('#amountLabel').textContent=label;
 canvas.setAttribute('aria-label',B[o.id].nombre+' · '+description(o));
 if(!rig)rig=Vaso.mount(canvas,o);else rig.update(o);
 const hint=$('.muestra .hint');
 const input=event?.target;
 const resumen=o.extra.length?o.extra.length+(o.extra.length===1?' extra':' extras'):'Receta original';
 if(input?.name==='extra'){
  hint.textContent=(input.checked?'+ ':'− ')+input.value;
  if(!FX.reduced.matches)hint.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:280});
  clearTimeout(hint.timer);hint.timer=setTimeout(()=>hint.textContent=resumen,1300);
 }else{clearTimeout(hint.timer);hint.textContent=resumen}
}
function openItem(id,index=-1){
 returnTo=drawer.open?view:'';
 if(drawer.open)drawer.close();
 rig?.stop();rig=null;editing=index;current=id;
 const o=index===-1?variant(id,id===selected?size:0):cart[index];
 qty=o.qty;
 const b=item(id),combo=!!C[id];
 const choices=combo?'':'<fieldset><legend>Elige el tamaño</legend><div class="choice">'+S.map((s,i)=>'<label><input type="radio" name="size" value="'+i+'" '+(o.i===i?'checked':'')+'>'+s.oz+' oz <small>'+price(b.precio+s.extra)+'</small></label>').join('')+'</div></fieldset>'+
 '<fieldset><legend>Extras opcionales</legend><div class="choice toppings">'+Object.entries(E).map(([e,p])=>'<label><input type="checkbox" name="extra" value="'+e+'" '+(o.extra.includes(e)?'checked':'')+'>'+Vaso.etiqueta(e)+'<span>'+e+'<small>+'+price(p)+'</small></span><i>'+icon('tick')+'</i></label>').join('')+'</div></fieldset>';
 details.classList.toggle('livePreview',!combo);
 builder.innerHTML=(combo?'<div class="showcase duo" style="--color:'+base(id).fondo+'">'+visual(id)+'</div>':ventanilla(id))+'<div class="panel"><div class="scroll"><h2 id="dTitle">'+b.nombre+'</h2><p>'+(combo?description(o):b.desc)+'</p>'+choices+'</div><div class="row confirm">'+counter(qty)+'<button class="pill" id="submitItem" type="submit"></button></div></div>';
 if(!combo)$('#magnify').onclick=()=>{mostrarAmpliacion(false);closeup.showModal()};
 details.showModal();$('.scroll',builder).scrollTop=0;reprice();
}
function read(){
 const data=new FormData(builder);
 return variant(current,Number(data.get('size')),data.getAll('extra'),qty);
}
function reprice(event){
 const o=read();sincronizar(o,event);$('#submitItem').textContent=(editing<0?'Agregar':'Guardar')+' · '+price(amount(o));
}
builder.onchange=reprice;
$('#custom').onclick=()=>openItem(selected);
details.onclose=()=>{rig?.stop();rig=null;if(returnTo){const back=returnTo;returnTo='';openDrawer(back)}};
function save(){store('cart',cart);count()}
function add(o,start,img,index=-1){
 if(index>=0)cart.splice(index,1);
 const same=cart.find(c=>c.id===o.id&&c.i===o.i&&String(c.extra)===String(o.extra)&&c.qty+o.qty<=50);
 if(same)same.qty+=o.qty;else cart.push(o);
 save();
 if(index>=0)return;
 FX.fly(start,img,base(o.id),()=>toast(o.qty+' × '+item(o.id).nombre+' en tu canasta'));
}
$('#add').onclick=()=>{
 add(variant(selected,size),drink.getBoundingClientRect(),heroImage);
 FX.bounce(drink);
};
builder.onsubmit=e=>{
 e.preventDefault();
 const o=read(),img=$('#magnify canvas')||$('.showcase img'),pos=img.getBoundingClientRect();
 if(B[o.id])Vaso.still(img,o);
 const start=pos.width?pos:$('#submitItem').getBoundingClientRect();
 returnTo=editing>=0?'cart':'';details.close();
 add(o,start,img,editing);
};
function mini(id,i){
 if(B[id]&&i!==undefined)return '<button type="button" data-edit="'+i+'" class="mini edited" style="--color:'+base(id).fondo+'" aria-label="Revisar '+B[id].nombre+'"><canvas data-cup="'+i+'" width="144" height="198"></canvas></button>';
 return '<div class="mini" style="--color:'+base(id).fondo+'">'+pic(C[id]?.items[0]||id)+'</div>'}
function render(){
 const likes=view==='likes';
 $('#drawerTitle').textContent=likes?'Favoritos':'Mi canasta';
 $('#delivery').hidden=$('#confirm').hidden=likes||!cart.length;
 const lines=$('#lines');
 if(likes)lines.innerHTML=Array.from(fav).map(k=>'<article class="saved">'+mini(k)+'<div><button data-open="'+k+'"><h3>'+B[k].nombre+'</h3><p>Desde '+price(B[k].precio)+'</p></button></div><button class="circle plus" data-open="'+k+'" aria-label="Elegir '+B[k].nombre+'">'+icon('plus')+'</button><button class="circle" data-like="'+k+'">'+icon('fav')+'</button></article>').join('');
 else lines.innerHTML=cart.map((o,i)=>'<article class="line">'+mini(o.id,i)+'<div><div class="row"><h3>'+item(o.id).nombre+'</h3><strong>'+price(amount(o))+'</strong></div><p>'+description(o)+'</p><div class="row">'+counter(o.qty,i)+'<button type="button" data-edit="'+i+'">Editar</button><button type="button" data-remove="'+i+'">Quitar</button></div></div></article>').join('');
 if(!lines.children.length)lines.innerHTML='<div class="empty">'+icon(likes?'fav':'bag')+'<h3>'+(likes?'Guarda tus sabores':'Tu canasta está vacía')+'</h3><p>'+(likes?'Toca el corazón de una bebida para guardarla aquí.':'Elige una bebida para empezar.')+'</p><a href="#carta" data-close class="pill">Ver la carta</a></div>';
 all('canvas[data-cup]',lines).forEach(canvas=>Vaso.still(canvas,cart[Number(canvas.dataset.cup)],true));
 all('button',lines).forEach(el=>el.type='button');
 $('#sum').textContent=price(sum());hearts();
}
function openDrawer(mode){view=mode;render();drawer.showModal();$('.scroll',drawer).scrollTop=0}
$('#basket').onclick=()=>openDrawer('cart');
$('#likes').onclick=()=>openDrawer('likes');
let popTimer=0;
document.addEventListener('click',e=>{
 if(nav.classList.contains('open')&&!e.composedPath().includes(toggle))menu(false);
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;clearTimeout(popTimer);
 if('close' in d)el.closest('dialog').close();
 if(d.slide)change(d.slide);
 if(d.size){size=Number(d.size);update();$('#live').textContent=S[size].oz+' oz · '+$('#cost').textContent;FX.bounce(drink)}
 if(d.like)favorite(d.like);
 if(d.filter){
   all('[data-filter]').forEach(b=>on(b,b===el));
   all('#catalog article').forEach(c=>c.hidden=!!cats[d.filter]&&c.dataset.kind!==cats[d.filter]);
 }
 if(d.open){
   if(el.matches('.mix,.tilePic')&&!FX.reduced.matches){
    FX.pop(el,base(d.open),1.15);FX.bounce(el);
    popTimer=setTimeout(()=>{if(!document.querySelector('dialog[open]')&&el.getBoundingClientRect().bottom>0)openItem(d.open)},480);
   }else openItem(d.open);
 }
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
for(const el of [details,drawer,closeup])el.onclick=e=>{
 if(e.target!==el)return;
 const r=el.getBoundingClientRect();
 if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)el.close();
};
function delivery(){
 const send=checkout.elements.method.value==='Delivery';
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
 const lines=['¡Hola, RodriShakes! Soy '+f.get('name').trim()+'. Me gustaría pedir:',...cart.map(o=>'• '+o.qty+' × '+item(o.id).nombre+' ('+description(o)+') — '+price(amount(o))),'','Subtotal: '+price(sum()),'Modalidad: '+f.get('method')];
 if(f.has('where'))lines.push('Dirección: '+f.get('where').trim());
 if(f.get('note').trim())lines.push('Nota: '+f.get('note').trim());
 lines.push(f.has('where')?'¿Me confirman el total con envío y la hora de entrega?':'¿Me confirman el total y el punto de recojo?');
 window.open(wa(lines.join('\n')),'_blank','noopener,noreferrer');
};
change(selected,false);navState();count();delivery();
})();
