// Todas las posiciones están en píxeles CSS. La simulación usa el reloj de la pantalla.
const FX=(()=>{
 const canvas=document.querySelector('#fx'),ctx=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const TAU=2*Math.PI,rand=(a,b)=>a+Math.random()*(b-a),clamp=t=>Math.min(1,Math.max(0,t));
 let paused=false,effects=[],frame=0;
 function resize(){
  const dpr=Math.min(2,devicePixelRatio||1);
  canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 resize();addEventListener('resize',resize);
 function schedule(ms,draw){
  if(paused||reduced.matches||!ctx)return;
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
 function fly(start,img,color,done){
  const dest=document.querySelector('#basket');
  if(paused||reduced.matches||!ctx){done();return}
  const x=start.x+start.width*.5,y=Math.max(35,Math.min(innerHeight-15,start.y+start.height*.5));
  const end=dest.getBoundingClientRect(),X=end.x+end.width/2,Y=end.y+end.height/2;
  const cx=Math.min(innerWidth-35,Math.max(34,(x+X)/2+(X-x<140?-1:1)*Math.min(innerWidth*.34,315)));
  function pos(u){
   return [(1-u)**2*x+2*u*(1-u)*cx+u*u*X,(1-u)**2*y+2*u*(1-u)*(Math.min(y,Y)-55)+u*u*Y];
  }
  const glints=Array.from({length:94},()=>[Math.random(),rand(-45,45),rand(-34,34),rand(2,9)]);
  const arrival=()=>{done();dest.animate([{scale:1},{scale:1.14,rotate:'5deg'},{scale:.93,rotate:'-3deg'},{scale:1}],{duration:430})};
  let arrived=false;
  schedule(1510,t=>{
   const p=clamp(t/.68),u=p*p*(3-2*p);
   if(p<1){
    ctx.lineCap='round';ctx.shadowColor=color;ctx.shadowBlur=15;
    for(let i=32;i>0;i--){
     const k=1-i/33;ctx.globalAlpha=k;
     const a=pos(clamp(u-i*.011)),b=pos(clamp(u-(i-1)*.011));
     ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineWidth=k*19;ctx.strokeStyle='#fffeef';ctx.stroke();
    }
    ctx.shadowBlur=0;
    for(const [l,dx,dy,r] of glints){
     const h=u-l;if(h<0||h>.45)continue;
     const [a,b]=pos(l);ctx.globalAlpha=1-h/.45;ctx.fillStyle=l>.5?'#fff6c1':'#fff';
     star(a+dx*h*3,b+dy*h*3,r);
    }
    const [ax,ay]=pos(u);ctx.globalAlpha=1;ctx.shadowColor='#fff4c4';ctx.shadowBlur=16;
    drop(ax,ay,25*(1-p)+8,'#fff7d8',1,0);
    picture(img,ax,ay,114*(1-p)+30,p*.8-.3);
   }else{
    if(!arrived){arrival();arrived=true}
    const q=(t-.68)/.32;ctx.globalAlpha=1-q;
    for(let i=0;i<44;i++){
     const a=i*TAU/44,r=(60+i%6*14)*Math.sqrt(q);
     ctx.fillStyle=i%2?'#fff6a5':color;star(X+Math.cos(a)*r,Y+Math.sin(a)*r,7*(1-q));
    }
   }
  });
 }
 return {fly,reduced,pause:value=>{paused=value}};
})();
