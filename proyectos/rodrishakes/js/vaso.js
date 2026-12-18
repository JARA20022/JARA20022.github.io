// Una sola composición para el editor, la ampliación, la miniatura y el vuelo.
// Las posiciones se expresan en el cuadrado de 1000 unidades que contiene el vaso.
const Vaso=(()=>{
 const cache=new Map();
 function imagen(src){
  if(!cache.has(src)){
   const img=new Image();
   img.src='img/'+src+'.webp';
   cache.set(src,img);
  }
  return cache.get(src);
 }
 const sprite=Array.from({length:9},(_,i)=>imagen('extras/'+i));
 const listo=imgs=>Promise.all(imgs.map(img=>img.complete?Promise.resolve():img.decode().catch(()=>{})));
 const names=['Crema batida','Galleta triturada','Chips de chocolate','Fresa en trozos'];
 const thumb=[0,5,2,7];
 const clamp=t=>Math.max(0,Math.min(1,t));
 const smooth=t=>t*t*(3-2*t);
 const glass=[.78,.895,1];
 const rim={fresa:342,b0:310,b1:304,b2:302,b3:296,b4:298,b5:300,b6:294,b7:303,b8:302};
 // Cada pieza tiene su propia posición de reposo, tamaño, rotación y altura sobre la crema.
 const groups=[
  [],
  [[3,371,236,143,89,-11,40],[5,578,227,135,75,16,17],[4,350,164,108,103,21,34],
   [5,480,251,77,44,12,15],[3,647,265,91,49,16,9],[5,438,176,62,41,10,49],
   [4,594,179,63,58,-18,46],[5,522,130,65,41,3,58],[3,315,270,58,37,-2,0]],
  [[2,607,229,100,74,6,32],[1,506,190,78,66,12,43],[2,425,270,78,60,5,12],
   [1,355,212,72,61,-18,20],[1,669,257,62,53,15,6],[1,544,272,70,53,-18,0],
   [1,472,111,63,51,9,61],[1,308,258,52,42,-12,0],[1,412,153,51,42,-14,47],
   [2,561,152,64,47,-18,73],[1,498,282,42,38,18,9]],
  [[8,616,159,150,126,-22,54],[6,394,229,108,99,-23,18],[7,610,263,126,97,5,9],
   [6,477,135,105,82,12,67],[8,317,252,77,65,-35,2]]
 ];
 function draw(ctx,im,x,y,w,h,rot){
  if(!im.naturalWidth)return;
  ctx.save();ctx.translate(x,y);ctx.rotate(rot*Math.PI/180);ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();
 }
 function finalState(order){
  return [glass[order.i]||1,...names.map(name=>Number(order.extra.includes(name)))];
 }
 function paint(canvas,id,state,dirs){
  const ctx=canvas.getContext('2d');
  const [size,cream]=state,c=smooth(cream),level=rim[id]||300;
  const scale=canvas.height/1100;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.translate(canvas.width/2,canvas.height*.54);
  ctx.scale(scale*size,scale*size);ctx.translate(-500,-510);
  const drink=imagen(id);
  draw(ctx,drink,500,500,1000*drink.naturalWidth/(drink.naturalHeight||1),1000,0);
  ctx.translate(0,level-300);
  if(c>0){
   ctx.save();
   ctx.globalAlpha=clamp(c*6);
   ctx.shadowColor='#50231847';ctx.shadowOffsetY=scale*6;ctx.shadowBlur=scale*10;
   // La crema se forma de abajo hacia arriba en la boca del vaso.
   const h=339*c,w=398*(.75+c*.25);
   draw(ctx,sprite[0],499,280-h/2,w,h,0);
   ctx.restore();
  }
  for(let g=1;g<=3;g++){
   const progress=state[g+1];if(progress<=0)continue;
   const group=groups[g],out=dirs?.[g+1]<0;
   for(let i=0;i<group.length;i++){
    const [s,x,y,w,h,r,lift]=group[i];
    const p=clamp((progress-(i%5)*.064)/.744);
    if(p===0)continue;
    const d=1-p,travel=out?d*d:1-p*p;
    const jump=p>.69?Math.sin((p-.69)/.31*Math.PI)*16:0;
    const airborne=p<.69?(out?d*d:1-(p/.69)**2):0;
    const dx=(i%2?1:-1)*(50+i%3*49)*d;
    const sz=out?Math.sqrt(p):clamp(p*3);
    ctx.save();
    ctx.globalAlpha=clamp(p*4);ctx.shadowColor='rgba(35,9,2,.37)';
    ctx.shadowOffsetY=scale*3;ctx.shadowBlur=scale*5;
    draw(ctx,sprite[s],x+dx,y-c*lift-250*airborne-jump,w*sz,h*sz,r+travel*(i%2?76:-65));
    ctx.restore();
   }
   // Migas y pequeñas gotas visibles durante la caída de cada ingrediente.
   if(progress<1){
    for(let i=0;i<18;i++){
     const a=i*2.4,v=progress;
     ctx.globalAlpha=Math.sin(v*Math.PI);
     ctx.fillStyle=i%4===0?'#fff9e5':g===3?'#ed3132':'#522c1f';
     ctx.beginPath();ctx.arc(500+Math.sin(a)*(135+v*163),123+Math.cos(a)*99-318*v+390*v*v,3+i%6,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
   }
  }
 }
 function still(canvas,o,large=false){
  const state=finalState(o);if(large)state[0]=1;
  paint(canvas,o.id,state);
  const imgs=[imagen(o.id),...sprite];
  if(imgs.some(i=>!i.complete))listo(imgs).then(()=>paint(canvas,o.id,state));
 }
 // Una sola animación interpolada. Si se cambia una opción a mitad de caída,
 // se invierte la trayectoria en el punto actual, sin reiniciar las otras.
 function mount(canvas,order){
  let current=finalState(order),target=current.slice(),frame=0,last=0,dispose=false;
  const id=order.id;
  function tick(now){
   if(dispose)return;
   const dt=Math.min(50,Math.max(0,now-last));last=now;
   const dirs=current.map((n,i)=>Math.sign(target[i]-n));
   current=current.map((n,i)=>{
    const speed=i===0?1/2350:i===1?1/460:dirs[i]<0?1/405:1/570;
    return n+dirs[i]*Math.min(Math.abs(target[i]-n),dt*speed);
   });
   paint(canvas,id,current,dirs);
   frame=current.some((n,i)=>n!==target[i])?requestAnimationFrame(tick):0;
  }
  paint(canvas,id,current);
  listo([imagen(id),...sprite]).then(()=>{if(!dispose)paint(canvas,id,current)});
  return {
   update(o){
    target=finalState(o);
    if(FX.reduced.matches){current=target.slice();paint(canvas,id,current);return}
    if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
   },
   stop(){dispose=true;cancelAnimationFrame(frame)}
  };
 }
 function etiqueta(name){
  const i=names.indexOf(name);
  return i===-1?'':'<img src="img/extras/'+thumb[i]+'.webp" alt="">';
 }
 return {still,mount,etiqueta};
})();
