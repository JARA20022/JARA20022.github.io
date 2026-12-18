// Todas las posiciones están en píxeles CSS. La simulación usa el reloj de la pantalla.
const FX=(()=>{
 const canvas=document.querySelector('#fx'),ctx=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const pieces=Array.from({length:16},(_,n)=>{const im=new Image();im.src='img/t'+n+'.webp';return im});
 const TAU=2*Math.PI,rand=(a,b)=>a+Math.random()*(b-a),clamp=t=>Math.min(1,Math.max(0,t));
 let effects=[],frame=0;
 function resize(){
  const dpr=Math.min(2,devicePixelRatio||1);
  canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 resize();addEventListener('resize',resize);
 function schedule(ms,draw){
  if(reduced.matches||!ctx)return;
  effects.push({start:performance.now(),ms,draw});
  if(effects.length>8)effects.shift();
  if(!frame)frame=requestAnimationFrame(tick);
 }
 function tick(now){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const pending=effects;effects=[];
  for(const f of pending){
   const t=clamp((now-f.start)/f.ms);
   ctx.save();f.draw(t);ctx.restore();
   if(t<1)effects.push(f);
  }
  frame=effects.length?requestAnimationFrame(tick):0;
  if(!frame)ctx.clearRect(0,0,canvas.width,canvas.height);
 }
 function star(x,y,r){
  ctx.beginPath();ctx.moveTo(x,y-r);
  for(let i=0;i<4;i++){const a=i*Math.PI/2;ctx.quadraticCurveTo(x,y,x+r*Math.cos(a),y+r*Math.sin(a))}
  ctx.fill();
 }
 function drop(x,y,r,color,stretch,angle){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(1,stretch);
  ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=color;ctx.fill();
  ctx.fillStyle='#ffffffbd';ctx.beginPath();ctx.ellipse(-r*.28,-r*.43,r*.34,r*.15,-.45,0,TAU);ctx.fill();
  ctx.restore();
 }
 function picture(im,x,y,size,a=0){
  if(!(im?.naturalWidth||im instanceof HTMLCanvasElement))return;
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  const w=(im.naturalWidth||im.width)/(im.naturalHeight||im.height)*size;
  ctx.drawImage(im,-w/2,-size/2,w,size);ctx.restore();
 }
 function pop(node,b,level=1){
  if(reduced.matches)return;
  const rect=node.getBoundingClientRect(),mobile=innerWidth<761;
  const x=rect.left+rect.width*.55,y=rect.top+rect.height*.36;
  const unit=Math.min(rect.height*.85,innerWidth*.39,475)*level;
  const colors=[b.salsa,'#fffaf1',b.fondo,b.salsa,'#fffcdf'];
  const bits=Array.from({length:level<.8?32:mobile?57:85},(_,i)=>{
   const a=rand(-3.48,.33),rad=rand(.35,1.2);
   return {dx:Math.cos(a)*rad,dy:Math.sin(a)*rad*.92-.09,spin:rand(-5,5),r:rand(.006,.03),
    delay:rand(0,.12),color:colors[i%5],img:i%7===0?pieces[b.fruta[i%b.fruta.length]]:null};
  });
  const scroll=scrollY;
  schedule(1220,t=>{
   ctx.translate(x,y+scroll-scrollY);
   // Filamentos de líquido que se separan en gotas.
   if(t<.38)for(let i=0;i<9;i++){
    const a=i*2.96/8-3.02,p=t/.38,reach=unit*(.18+(.5+i%3*.13)*(1-(1-p)**3));
    ctx.save();ctx.rotate(a);ctx.globalAlpha=(1-p)**.72;
    ctx.lineCap='round';ctx.strokeStyle=colors[i%3];ctx.lineWidth=unit*.058*(1-p);
    ctx.beginPath();ctx.moveTo(reach*p*.91,0);ctx.quadraticCurveTo(reach*.83,-unit*.12,reach,0);ctx.stroke();
    drop(reach,0,unit*.042*(1-p),colors[i%3],1.3,1.5);ctx.restore();
   }
   for(const [i,bit] of bits.entries()){
    const p=clamp((t-bit.delay)/(1-bit.delay));if(!p)continue;
    const advance=1-(1-p)**3.15;
    const px=unit*bit.dx*advance,py=unit*(bit.dy*advance+1.32*p*p);
    ctx.globalAlpha=clamp((1-p)*3.4);
    const scale=clamp(p*11)*(1-p**3),r=bit.r*unit*scale;
    if(bit.img)picture(bit.img,px,py,unit*.127*scale,bit.spin*p);
    else if(i%4===0){ctx.fillStyle='#fffdef';star(px,py,r*1.8)}
    else drop(px,py,r,bit.color,1+(1-p)**4*2.7,Math.atan2(bit.dy+3*p*p,bit.dx)-1.57);
   }
  });
 }
 // Regueros de salsa sobre el borde inclinado del vaso.
 function drip(node,b){
  if(reduced.matches)return;
  const paths=[[-.133,.18,.009],[-.069,.09,.007],[.052,.24,.011],[.127,.105,.007]];
  schedule(1650,t=>{
   const r=node.getBoundingClientRect(),s=r.height*.93;
   ctx.translate(r.x+r.width*.5,r.y+r.height*.5);ctx.rotate(.1745);
   ctx.lineCap='round';ctx.globalAlpha=clamp((1-t)*5);
   paths.forEach(([x,len,rad],i)=>{
    const u=clamp((t-i*.042)*1.5);if(!u)return;
    const y=-.166,dy=len*(u*u*(3-2*u));
    ctx.strokeStyle=b.salsa;ctx.lineWidth=s*rad*1.36;
    ctx.beginPath();ctx.moveTo(x*s,y*s);ctx.bezierCurveTo((x+.003)*s,(y+dy*.35)*s,(x-.009)*s,(y+dy*.82)*s,(x-.007)*s,(y+dy)*s);ctx.stroke();
    drop((x-.007)*s,(y+dy)*s,s*rad,b.salsa,1.45,0);
   });
  });
 }
 function bounce(node){
  if(reduced.matches)return;
  node.animate([{scale:1},{scale:.88,offset:.17},{scale:1.085,offset:.44},{scale:.99,offset:.77},{scale:1}],{duration:640,easing:'ease-out'});
 }
 function fly(start,img,drink,done){
  const dest=document.querySelector('#basket');
  if(reduced.matches||!ctx){done();return}
  const x=start.x+start.width*.5,y=Math.max(35,Math.min(innerHeight-15,start.y+start.height*.5));
  const end=dest.getBoundingClientRect(),X=end.x+end.width/2,Y=end.y+end.height/2;
  const cx=Math.min(innerWidth-35,Math.max(34,(x+X)/2+(X-x<140?-1:1)*Math.min(innerWidth*.34,315)));
  function pos(u){
   return [(1-u)**2*x+2*u*(1-u)*cx+u*u*X,(1-u)**2*y+2*u*(1-u)*(Math.min(y,Y)-55)+u*u*Y];
  }
  const glints=Array.from({length:42},()=>[Math.random(),rand(-25,25),rand(-23,23),rand(2,7)]);
  const arrival=()=>{done();dest.animate([{scale:1},{scale:1.14,rotate:'5deg'},{scale:.93,rotate:'-3deg'},{scale:1}],{duration:430})};
  let arrived=false;
  schedule(1140,t=>{
   const p=clamp(t/.68),u=p*p*(3-2*p);
   if(p<1){
    ctx.lineCap='round';ctx.shadowColor=drink.salsa;ctx.shadowBlur=15;
    for(let i=32;i>0;i--){
     const k=1-i/33;ctx.globalAlpha=k;
     const a=pos(clamp(u-i*.011)),b=pos(clamp(u-(i-1)*.011));
     ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineWidth=k*13;ctx.strokeStyle='#fffeef';ctx.stroke();
    }
    ctx.shadowBlur=0;
    for(const [l,dx,dy,r] of glints){
     const h=u-l;if(h<0||h>.45)continue;
     const [a,b]=pos(l);ctx.globalAlpha=1-h/.45;ctx.fillStyle=l>.5?'#fff6c1':'#fff';
     star(a+dx*h*3,b+dy*h*3,r);
    }
    const [ax,ay]=pos(u);ctx.globalAlpha=1;ctx.shadowColor='#fff4c4';ctx.shadowBlur=16;
    drop(ax,ay,25*(1-p)+8,'#fff7d8',1,0);
    picture(img,ax,ay,78*(1-p)+23,p*.8-.3);
   }else{
    if(!arrived){arrival();arrived=true}
    const q=(t-.68)/.32;ctx.globalAlpha=1-q;
    for(let i=0;i<23;i++){
     const a=i*TAU/23,r=(44+i%4*12)*Math.sqrt(q);
     ctx.fillStyle=i%2?'#fff6a5':drink.salsa;star(X+Math.cos(a)*r,Y+Math.sin(a)*r,7*(1-q));
    }
   }
  });
 }
 return {pop,drip,bounce,fly,reduced};
})();
