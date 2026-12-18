const $=s=>document.querySelector(s),i=n=>icons[n],cash=c=>'S/ '+(c/100).toFixed(2)
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=i(e.dataset.i))
const page=$('#page'),nav=$('nav'),alertBox=$('#alert'),sheet=$('#sheet')
const choices=[['Inicio','house'],['Historial','history'],['Vincular','smartphone'],['Planes','crown']]
const items=[['María Torres','Yape',2500,'09:41'],['Carlos Flores','Plin',4800,'09:15'],['Andrea Ruiz','Yape',1250,'08:53'],['Sergio Rojas','Plin',6750,'08:30'],['Luz Salas','Yape',950,'08:15'],['Mario Díaz','Yape',12400,'08:02']]
items.forEach((r,n)=>r.push(n))
const clip=new Audio()
let tab=0,sound=true,hidden=false,seq=0,timer,cat='Todos',query='',linked=false,code='',voiceAttempt=0
const mark='<div class="brand"><span class="logo">'+i('audio-lines')+'</span>EcoPago</div>'
const wave='<div class="soundwave" aria-hidden="true">'+Array.from({length:60},(_,k)=>'<i style="--bar:'+(5+Math.abs(Math.sin(k*.83))*41*(.55+.45*Math.sin(k*.322)))+'px;--d:-'+(k%13)*.13+'s"></i>').join('')+'</div>'
const button=(a,s,c='action')=>'<button class="'+c+'" data-do="'+a+'">'+s+'</button>'
function draw(){
 nav.innerHTML=choices.map(([label,icon],j)=>'<button aria-current="'+(j===tab)+'" data-do="go'+j+'">'+i(icon)+label+'</button>').join('')
 const rows=items.map((r,j)=>'<button class="item" data-do="pay'+j+'"><i class="symbol '+r[1]+'">'+r[1][0]+'</i><span><b>'+r[0]+'</b><small>'+r[1]+' · '+r[3]+'</small></span><strong>+ '+cash(r[2])+'</strong></button>')
 if(tab===0)page.innerHTML='<div class="row">'+mark+'<button aria-label="Cuenta de ejemplo" class="avatar" data-do="account">IJ</button></div><div class="panel"><small>Recibido hoy · Demo</small><div class="sum">'+(hidden?'S/ •••••':cash(items.reduce((n,r)=>n+r[2],0)))+'<button data-do="eye" aria-label="Alternar total">'+i(hidden?'eye-off':'eye')+'</button></div>'+wave+'<div class="badge">'+(sound?'Avisos de voz activos':'Voz silenciada')+' · '+items.length+' pagos</div></div>'+button('sim',i('play')+'Probar aviso de voz','chip')+'<div class="row subhead"><h3>Últimos pagos</h3>'+button('go1','Ver todos','link')+'</div><div class="list">'+rows.slice(0,3).join('')+'</div><div class="mobileOnly">'+button('audio',i(sound?'volume-2':'volume-x')+(sound?'Silenciar voz':'Activar voz'),'chip')+'<p>Demo Android · Pagos ficticios</p></div>'
 if(tab===1){
  page.innerHTML='<h2>Historial de pagos</h2><label class="field">'+i('search')+'<input id="query" placeholder="Nombre o monto" aria-label="Buscar un pago"></label><div class="choices">'+['Todos','Yape','Plin'].map(t=>button('filter'+t,t,t===cat?'sel':'')).join('')+'</div><p id="count"></p><div class="list" id="results"></div>'
  const search=()=>{let total=0,n=0;$('#results').innerHTML=items.map(([name,source,amount],j)=>{if((cat==='Todos'||source===cat)&&norm(name+' '+cash(amount)).includes(norm(query))){total+=amount;n++;return rows[j]}return ''}).join('')||'<p>Sin coincidencias</p>';$('#count').textContent=n+' pago'+(n===1?'':'s')+' · '+cash(total)}
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
  $('#query').value=query;$('#query').oninput=e=>{query=e.target.value;search()};search()
 }
 if(tab===2)page.innerHTML='<h2>Vincular celulares</h2><p>Con el plan Empresa, tu equipo puede escuchar los avisos desde otro celular.</p><div class="box"><div class="flex"><h3>Celular principal</h3>'+i('smartphone')+'</div><p>Este dispositivo recibe los avisos de pago.</p>'+(linked?'<b>1 caja vinculada</b>':code?'<code>'+code+'</code><p>Código de demostración.</p>'+button('pair','Simular vinculación'):button('gen','Generar código'))+'</div><div class="box sel"><h3>Celulares vinculados</h3>'+(linked?'<p>Caja 01 · Conectada</p>'+button('unlink','Desvincular caja','chip'):'<p>Aún no hay celulares vinculados.</p>')+'</div><p>Simulación local. No se conecta a otro teléfono.</p>'
 if(tab===3)page.innerHTML='<h2>Planes EcoPago</h2><p>Compara las opciones de la app Android.</p>'+[['Gratis','S/ 0','Lecturas ilimitadas con publicidad.'],['Sin anuncios','S/ 10','Pago único. Avisos de voz sin publicidad en un celular.'],['Empresa','S/ 8 al mes','Sin anuncios y con avisos sincronizados para tu equipo.']].map(([a,b,c],k)=>'<div class="box '+(k===2?'sel':'')+'"><div class="flex"><h3>'+a+'</h3>'+i(k===2?'crown':'check')+'</div><strong>'+b+'</strong><p>'+c+'</p>'+(k===2?button('go2','Probar vinculación'):'')+'</div>').join('')+'<p>Esta demo no realiza compras.</p>'
 page.scrollTop=0
}
function toast(a,b){
 clearTimeout(timer);alertBox.innerHTML='<div class="notice">'+i('circle-check')+'<span><b>'+a+'</b>'+b+'</span></div>'
 $('.phone').classList.add('ring');timer=setTimeout(()=>{alertBox.replaceChildren();$('.phone').classList.remove('ring')},3600)
}
function speak(r){
 clip.pause()
 window.speechSynthesis?.cancel()
 if(!sound)return
 const attempt=++voiceAttempt
 clip.src='voz/'+r[4]+'.mp3'
 clip.play().catch(()=>{if(attempt===voiceAttempt&&sound)synth(r)})
}
function synth(r){
 const v=++voiceAttempt
 if(!sound)return
 const fallback=()=>{if(voiceAttempt===v&&sound)toast('Aviso de voz no disponible','Revisa la síntesis de voz de tu navegador.')}
 if(!window.speechSynthesis)return fallback()
 const u=new SpeechSynthesisUtterance('Recibiste un pago de '+r[0]+', por un monto de '+Math.floor(r[2]/100)+' soles'+(r[2]%100?' con '+r[2]%100+' céntimos':''))
 u.lang='es-PE';u.voice=speechSynthesis.getVoices().find(x=>x.lang==='es-PE')||speechSynthesis.getVoices().find(x=>x.lang.startsWith('es'))||null
 u.onerror=()=>setTimeout(fallback,2200);speechSynthesis.cancel();speechSynthesis.speak(u)
}
function test(){
 sheet.close();const n=seq++%4,r=[['Ana Reyes','Luis Castro','Mía Vargas','José Pérez'][n],n%2?'Yape':'Plin',[3250,1800,6400,8700][n],new Date().toTimeString().slice(0,5)]
 r.push(n+6);items.unshift(r);tab=0;hidden=false;draw();toast('EcoPago · Demo de '+r[1],'Recibiste un pago de '+r[0]+' por un monto de '+cash(r[2]));speak(r)
}
function toggle(){
 clip.pause();sound=!sound;voiceAttempt++;window.speechSynthesis?.cancel()
 const t=$('#sound');t.innerHTML=i(sound?'volume-2':'volume-x');t.title=sound?'Silenciar voz':'Activar voz';t.setAttribute('aria-label',t.title);t.setAttribute('aria-pressed',sound)
 draw();toast(sound?'Voz activada':'Voz silenciada','Puedes seguir simulando pagos.')
}
function openDetail(s){$('#detail').innerHTML=s;sheet.show();$('#close').focus();page.inert=true;nav.inert=true}
sheet.onclose=()=>{page.inert=false;nav.inert=false}
$('#close').onclick=()=>sheet.close()
document.addEventListener('keydown',e=>{if(e.key==='Escape')sheet.close()})
$('#test').onclick=test;$('#sound').onclick=toggle
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-do]')?.dataset.do;if(!a)return
 if(a==='sim')return test()
 if(a==='audio'){sheet.close();return toggle()}
 if(a==='account')return openDetail('<h2>Iván Jara</h2><p>Cuenta de demostración. Ningún movimiento corresponde a una transacción real.</p>'+button('audio',sound?'Silenciar voz':'Activar voz'))
 if(a.startsWith('pay')){const j=+a.slice(3),r=items[j];return openDetail('<h2>Detalle del pago</h2><h3>'+cash(r[2])+'</h3><p>'+r[0]+' · '+r[1]+' · '+r[3]+'</p><p>Movimiento ficticio del simulador.</p>'+button('say'+j,i('volume-2')+'Escuchar aviso'))}
 if(a.startsWith('say')){sheet.close();if(!sound)toggle();return speak(items[+a.slice(3)])}
 if(a.startsWith('go')){tab=+a.slice(2);cat='Todos';query=''}
 if(a.startsWith('filter'))cat=a.slice(6)
 if(a==='eye')hidden=!hidden
 if(a==='gen')code='ECOPAG'
 if(a==='pair'||a==='unlink'){linked=a==='pair';code=''}
 draw()
})
draw()
const cv=$('#fondo'),ctx=cv.getContext('2d')
function paint(){
 const w=innerWidth,h=innerHeight,f=Math.min(devicePixelRatio,2);cv.width=w*f;cv.height=h*f;ctx.scale(f,f)
 if(w<=800)return
 for(let j=0;j<39;j++){
  ctx.beginPath()
  for(let x=0;x<=w;x+=3){
   const t=x/w,y=h*(.66+Math.sin(7.65*t-1.22+j*.026)*.131-.142*Math.cos(8.99*t+.732)-.24*t)+j*3.4
   ctx.lineTo(x,y)
  }
  const grad=ctx.createLinearGradient(0,0,w,0);grad.addColorStop(0,'#46fbb332');grad.addColorStop(.16,'#46fbb303');grad.addColorStop(.39,'#46fbb308');grad.addColorStop(.64,'#46fbb364');grad.addColorStop(.9,'#46fbb354');grad.addColorStop(1,'#46fbb320');ctx.strokeStyle=grad;ctx.lineWidth=1.05;ctx.stroke()
 }
}
paint();window.addEventListener('resize',paint)
