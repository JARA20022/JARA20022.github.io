'use strict';
// La portada mantiene una combinación independiente por región.
function Escena({B,E,H,drafts,sizes,price,amount,icon,pic,on,add,hearts}){
 const $=(q,r=document)=>r.querySelector(q),all=(q,r=document)=>Array.from(r.querySelectorAll(q));
 const hero=$('#inicio'),stage=$('#escena'),dish=$('#dish'),tray=$('#servido'),air=$('#aire'),ctx=air.getContext('2d');
 const motion=$('#movimiento'),layers=$('.capa'),random=(a,b)=>a+(b-a)*Math.random();
 let id,visible=true,stop=false,frame=0,clock=0,last=0,w=0,h=0;
 let px=0,py=0,x=0,y=0;
 const current=()=>drafts[id],quiet=()=>stop||FX.reduced.matches;
 const spice={
  a0:{s:[0,1,3,2,4,1,2,4],tags:['Choclo','Ají limo','Camote'],heat:0},
  a4:{s:[6,8,5,6,4,8,6,8],tags:['Choclo','Pollo al huacatay','Papa'],heat:1},
  b0:{s:[7,3,2,2,5,3,7,2],tags:['Plátano frito','Gallina','Salsa criolla'],heat:2}
 };
 // Base de las órbitas. Las capas próximas al observador se desplazan más.
 const coords=[[0,23,19,-18],[35,6,10,25],[72,9,16,12],[95,34,14,28],[9,72,7,6],[89,79,11,9],[18,91,14,-28],[60,0,5,-20]];
 const dust=Array.from({length:146},()=>({x:Math.random(),y:Math.random(),r:random(.65,2.75),drift:random(.3,1),phase:random(0,6.28),v:random(.031,.144)}));
 function light(){
  const im=document.createElement('canvas');im.width=im.height=48;
  const c=im.getContext('2d'),g=c.createRadialGradient(24,24,0,24,24,24);
  ['#fffedc','#fff28b','#ffad2aac','#ffa02642','#f88f1000'].forEach((v,i)=>g.addColorStop([0,.1,.19,.36,1][i],v));
  c.fillStyle=g;c.fillRect(0,0,48,48);return im;
 }
 const glow=light();
 function resize(){
  const dpr=Math.min(devicePixelRatio,1.6);
  w=hero.clientWidth;h=hero.clientHeight;
  air.width=Math.ceil(w*dpr);air.height=Math.ceil(h*dpr);
  ctx?.setTransform(dpr,0,0,dpr,0,0);
  if(quiet())paint(clock);
 }
 function paint(t){
  if(!ctx)return;
  ctx.clearRect(0,0,w,h);
  const mobile=w<=760,top=mobile?0:h*.04,extent=mobile?Math.min(485,h*.59):h*.91;
  const heat=spice[id]?.heat;
  ctx.globalCompositeOperation='lighter';
  for(let i=0;i<(mobile?75:146);i++){
   const d=dust[i],v=(d.y+t*d.v*(heat===1?1.55:1))%1;
   const ax=d.x*w+Math.sin(t*d.drift+d.phase)*19+x*d.r*7,ay=top+(1-v)*extent+Math.cos(t+d.phase)*9;
   const alpha=Math.min(1,v*6,(1-v)*6)*(.68+.31*Math.cos(t*2.6+d.phase));
   ctx.globalAlpha=alpha*((mobile||ax>w*.34) ? .96 : .38);
   const s=d.r*(mobile?3.9:5.4);
   ctx.drawImage(glow,ax-s,ay-s,s*2,s*2);
   if(heat===1&&i%3===0){
    ctx.strokeStyle='#ffab42';ctx.lineWidth=d.r;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax-2,ay+4+d.r*2);ctx.stroke();
   }
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 }
 function loop(now){
  if(!visible||quiet()||document.hidden||$('dialog[open]')){frame=0;return}
  if(now-last>24){
   clock+=Math.min(.05,(now-last)*.001);last=now;
   x+=(px-x)*.105;y+=(py-y)*.105;paint(clock);
   if(Math.abs(px-x)+Math.abs(py-y)>.001){
    stage.style.setProperty('--dx',(x*13).toFixed(2)+'px');stage.style.setProperty('--dy',(y*9).toFixed(2)+'px');
   }
  }
  frame=requestAnimationFrame(loop);
 }
 function start(){if(!frame&&visible&&!quiet())frame=requestAnimationFrame(loop)}
 function mode(){
  document.documentElement.classList.toggle('quiet',quiet());
  motion.setAttribute('aria-label',stop?'Activar animaciones':'Pausar animaciones');
  motion.title=motion.getAttribute('aria-label');
  motion.innerHTML='<svg viewBox="0 0 24 24">'+(stop?'<path d="M7 4v16l13-8Z" fill="currentColor"/>':'<path d="M8 5v14m8-14v14" stroke-width="3"/>')+'</svg>';
  motion.hidden=FX.reduced.matches;FX.pause(stop);
  if(quiet()){
   all('.burst,.salida').forEach(el=>el.remove());
   for(const a of document.getAnimations())if(a.id==='plato'||a.id==='estallido')a.cancel();
   stage.style.setProperty('--dx','0px');stage.style.setProperty('--dy','0px');paint(clock);
  }else start();
 }
 function animate(el,keys,duration,more={}){
  if(quiet())return;
  return el.animate(keys,{duration,easing:'cubic-bezier(.21,.75,.16,1)',id:'plato',...more});
 }
 // Las partículas de cada ráfaga viven en su propia superficie, incluso dentro del diálogo.
 function burst(root,keys,scale=1,origin=[.5,.48],bits=45){
  if(quiet()||!root)return;
  const width=root.clientWidth,height=root.clientHeight;
  if(!width||!height)return;
  const max=Math.min(width,height*1.16)*scale;
  const group=document.createElement('div');group.className='burst';group.setAttribute('aria-hidden','true');
  if(all('.burst',root).length>1) $('.burst',root).remove();
  const count=innerWidth<650?Math.round(bits*.7):bits;
  for(let i=0;i<count;i++){
   const photo=keys.length&&i%6===0;
   const el=document.createElement(photo?'img':'i');
   if(photo)el.src='img/escena/p'+keys[Math.floor(i/6)%keys.length]+'.webp';
   const a=(i+Math.random())/count*Math.PI*2,dist=random(.43,.87)*max;
   const dx=Math.sin(a)*dist,dy=-Math.cos(a)*dist-max*.21;
   const spin=random(-360,360),s=photo?max*random(.075,.17):random(2.3,7);
   el.style.cssText='left:'+origin[0]*100+'%;top:'+origin[1]*100+'%;width:'+s+'px;height:'+s+'px;--spark:'+['#ffb33b','#fffdd2','#d9ff80','#ff6735'][i%4];
   group.append(el);
   const keys2=[0,.15,.4,.68,1].map(t=>{
    const q=1-(1-t)**2,rx=dx*q,ry=dy*q+max*.48*t*t;
    return {offset:t,transform:'translate('+rx+'px,'+ry+'px) rotate('+spin*t+'deg) scale('+(t===0?.12:t===1?.24:1)+')',opacity:t===0||t===1?0:t>.5?.76:1};
   });
   el.animate(keys2,{id:'estallido',duration:random(750,1400),delay:random(0,85),fill:'both'});
  }
  root.append(group);setTimeout(()=>group.remove(),1550);
 }
 function pulse(el){
  animate(el,[{scale:1},{scale:.84,offset:.19},{scale:1.13,offset:.54},{scale:1}],470);
 }
 function explore(force){
  const open=force??!stage.classList.contains('zoom');
  stage.classList.toggle('zoom',open);tray.inert=open;
  on($('#explorar'),open);on(dish,open);
  $('#explorar span').textContent=open?'Volver al plato':'Ver ingredientes';
  if(force===false)return;
  burst(stage,spice[id].s,open?1.05:.64,[.5,.47],66);
  animate(layers,[{scale:1},{scale:.93,offset:.14},{scale:1.08,offset:.53},{scale:1}],680);
  $('#live').textContent=open?spice[id].tags.join(', '):B[id].nombre;
 }
 function show(k,change){
  id=k;
  const o=current(),b=B[id],flavor=spice[id];
  explore(false);
  hero.dataset.plato=k;
  $('.vapor',stage).hidden=k==='a0';
  $('#favorita').dataset.like=id;hearts();
  dish.setAttribute('aria-label','Explorar ingredientes de '+b.nombre);
  for(const el of all('img',dish))el.src='img/escena/'+k+'.webp';
  $('.notas').innerHTML=flavor.tags.map((v,i)=>'<span class="nota n'+i+'">'+v+'</span>').join('');
  const float=coords.map(([l,t,s,rot],i)=>'<i style="left:'+l+'%;top:'+t+'%;width:'+s+'%;--r:'+rot+'deg;--t:'+(4.2+i*.45)+'s;animation-delay:-'+(i*1.4)+'s">'+pic('escena/p'+flavor.s[i])+'</i>');
  $('.fondo-vuelo').innerHTML=float.slice(0,4).join('');
  $('.vuelo').innerHTML=float.slice(4).join('');
  $('#extras').innerHTML=b.extras.map((v,i)=>'<button data-side="'+v+'" style="--j:'+i+'"><span class="tazon">'+pic(v)+'<i></i></span><span>'+E[v].nombre+'<small>+'+price(E[v].precio)+'</small></span></button>').join('');
  $('#porciones').innerHTML=sizes(k).map((n,i)=>'<button data-portion="'+i+'">'+n+'</button>').join('');
  tray.innerHTML='';
  update();
  animate(layers,[{opacity:0,transform:'translate(17%,-9%) rotate(13deg) scale(.6)'},{opacity:1,transform:'translate(0,2%) rotate(-2deg) scale(1.035)',offset:.69},{transform:'none'}],790);
  if(change)burst(stage,flavor.s,.94,[.51,.55],58);
  if(!change&&!quiet())setTimeout(()=>{if(visible&&id===k)burst(stage,flavor.s,.92,[.5,.45],58)},520);
 }
 function update(toggle){
  const o=current(),b=B[id];
  stage.dataset.size=o.i;
  stage.classList.toggle('served',!!o.extra.length);
  all('[data-portion]').forEach(el=>on(el,+el.dataset.portion===o.i));
  all('[data-side]').forEach(el=>{
   const active=o.extra.includes(el.dataset.side);on(el,active);
   $('i',el).innerHTML=icon(active?'tick':'plus');
  });
  const total=price(amount(o));$('#cost').textContent=total;
  const old=new Map(all('button',tray).map(el=>[el,el.getBoundingClientRect()]));
  for(const [el,box] of old){
   if(o.extra.includes(el.dataset.removeSide))continue;
   if(!quiet()){
    const clone=el.querySelector('img').cloneNode();
    const rect=stage.getBoundingClientRect(),dest=$('[data-side="'+el.dataset.removeSide+'"] img').getBoundingClientRect();
    clone.className='salida';clone.style.cssText='left:'+(box.x-rect.x)+'px;top:'+(box.y-rect.y)+'px;width:'+box.width+'px';
    stage.append(clone);
    animate(clone,[{opacity:1},{opacity:0,transform:'translate('+(dest.x-box.x)+'px,'+(dest.y-box.y)+'px) scale(.5) rotate(100deg)'}],450);
    setTimeout(()=>clone.remove(),430);
   }
   el.remove();
  }
  for(const v of o.extra){
   if($('[data-remove-side="'+v+'"]',tray))continue;
   const el=document.createElement('button');el.dataset.removeSide=v;el.innerHTML=pic(v);el.setAttribute('aria-label','Quitar '+E[v].nombre);
   tray.append(el);
  }
  for(const el of all('button',tray)){
   const to=el.getBoundingClientRect(),from=old.get(el)||$('[data-side="'+el.dataset.removeSide+'"] img').getBoundingClientRect();
   const fresh=!old.has(el);
   if(!toggle)continue;
   animate(el,[{transform:'translate('+(from.x-to.x)+'px,'+(from.y-to.y)+'px) scale('+(fresh?.65:1)+') rotate('+(fresh?-75:0)+'deg)'},{transform:'translate(0,-5%) scale(1.05)',offset:.8},{transform:'none'}],fresh?650:370);
   if(fresh)setTimeout(()=>{if(el.isConnected)burst(el,[],.96,[.5,.5],21)},415);
  }
  if(toggle){
   pulse($('#cost'));
   $('#live').textContent=b.nombre+' · '+sizes(id)[o.i]+' · '+o.extra.map(v=>E[v].nombre).join(', ')+' · '+total;
  }
 }
 function bind(){
  resize();mode();
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;hero.classList.toggle('fuera',!visible);start()}).observe(hero);
  document.addEventListener('visibilitychange',start);
  for(const d of all('dialog'))d.addEventListener('close',start);
  motion.onclick=()=>{stop=!stop;mode()};
  FX.reduced.addEventListener('change',mode);
  hero.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||quiet())return;
   const r=hero.getBoundingClientRect();px=2*e.clientX/r.width-1;py=2*(e.clientY-r.top)/r.height-1;
  });
  hero.onpointerleave=()=>{px=0;py=0};
  $('#explorar').onclick=()=>explore();
  hero.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   const {side,removeSide,portion}=btn.dataset,v=side||removeSide,o=current();
   if(v){
    if(stage.classList.contains('zoom'))explore(false);
    o.extra=o.extra.includes(v)?o.extra.filter(a=>a!==v):o.extra.concat(v);
    pulse($('[data-side="'+v+'"] .tazon'));update(true);
    burst(stage,({c8:[0],c3:[1,5],c4:[3],c6:[7],c7:[6]})[v]||[],.66,[.5,.59],25);
   }
   if(portion!==undefined){
    explore(false);o.i=+portion;update(true);
    burst(stage,spice[id].s,.83,[.5,.51],37);
   }
  });
  $('#custom').onclick=()=>{
   const o=current(),img=$('img',dish),r=img.getBoundingClientRect();
   const start=r.bottom<65?$('#custom').getBoundingClientRect():r;
   add({...o,extra:B[id].extras.filter(a=>o.extra.includes(a))},start,img);
   burst(stage,spice[id].s,.94,[.5,.49],48);pulse($('#custom'));
  };
  const group=['Ceviche de pescado','Pachamanca a la olla','Juane de gallina','Mondongo','Patachi','Tacacho con cecina'].map(s=>'<span>'+s+'</span>').join('');
  $('.cinta div').innerHTML=('<div>'+group+'</div>').repeat(4);
  const photos=all('.vista img');
  $('.fotos').innerHTML=H.map((k,i)=>'<button data-foto="'+i+'" aria-pressed="'+(!i)+'">'+B[k].tipo+'</button>').join('');
  all('[data-foto]').forEach((button,i)=>button.onclick=()=>{
   photos.forEach((im,j)=>im.classList.toggle('visible',j===i));
   all('[data-foto]').forEach((btn,j)=>on(btn,j===i));
  });
  const io=new IntersectionObserver(list=>list.forEach(({target,isIntersecting})=>{
   if(isIntersecting){target.classList.add('llego');io.unobserve(target)}
  }),{threshold:.04});
  all('.tile,.vista,.info').forEach(el=>{el.classList.add('entrando');io.observe(el)});
  all('.tilePic').forEach(el=>{
   let stamp=0;
   el.onpointerenter=e=>{
    if(quiet()||e.pointerType!=='mouse'||performance.now()-stamp<1100)return;
    stamp=performance.now();burst(el,spice[el.dataset.open]?.s||[],.83,[.5,.48],22);
   };
  });
 }
 function preview(key,input){
  const view=$('.preview');if(!view)return;
  if(!input&&['b4','b5','b6','a4','b0','a1','b3'].includes(key)){
   const steam=$('.vapor',stage).cloneNode(true);steam.hidden=false;view.append(steam);
  }
  const chips={c8:[0],c3:[1,5],c4:[3],c6:[7],c7:[6]};
  const set=input?.name==='extra'?chips[input.value]||[]:spice[key]?.s||({Costa:[1,2,3],Sierra:[6,8],Selva:[7,2],Sopas:[2],Entradas:[2]})[B[key].tipo]||[];
  burst(view,set,input?.name==='extra' ? .52 : .81,[.5,input?.name==='extra' ? .7 : .47],input?29:44);
  if(!input)animate($('.mesa',view),[{opacity:.35,scale:.48,rotate:'-28deg'},{scale:1.04,rotate:'3deg',opacity:1,offset:.72},{scale:1,rotate:'0deg'}],680);
 }
 function like(key,active){
  if(!active)return;
  for(const el of all('[data-like="'+key+'"]')){
   if(!el.clientWidth)continue;
   pulse(el);burst(el,[],1.4,[.5,.5],20);
  }
 }
 function reveal(){
  requestAnimationFrame(()=>all('.tile:not([hidden])').slice(0,10).forEach((el,i)=>{
   animate(el,[{opacity:0,translate:'0 23px',scale:.95},{opacity:1,translate:'0 0',scale:1}],420,{delay:i*39,fill:'backwards'});
  }));
 }
 return {show,bind,explore,preview,like,reveal};
}
