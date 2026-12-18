(() => {
  'use strict';
  const $=(q,parent=document)=>parent.querySelector(q);
  const $$=(q,parent=document)=>[...parent.querySelectorAll(q)];
  const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
  const target=(a,url)=>{a.href=url;a.target='_blank';a.rel='noopener noreferrer'};
  const whatsapp=text=>'https://wa.me/'+DATOS.whatsapp+'?text='+encodeURIComponent(text);
  $$('[data-github]').forEach(a=>target(a,DATOS.github));
  $$('[data-linkedin]').forEach(a=>target(a,DATOS.linkedin));
  $$('[data-whatsapp]').forEach(a=>target(a,whatsapp('¡Hola, Ivan! Vi tu portafolio y quisiera conversar contigo.')));
  const head=$('#header'),hamb=$('#hamb'), theme=$('#theme');
  function themeLabel(){
    const light=document.documentElement.dataset.tema==='claro';
    theme.innerHTML=svg(light?'moon':'sun');
    theme.title=light?'Activar modo oscuro':'Activar modo claro';
    theme.setAttribute('aria-label',theme.title);
    $('meta[name=theme-color]').content=light?'#f6f3ed':'#171411';
    window.dispatchEvent(new Event('tema'));
  }
  theme.onclick=()=>{
    const doc=document.documentElement;
    doc.dataset.tema=doc.dataset.tema==='claro'?'oscuro':'claro';
    try{localStorage.setItem('ij-tema',doc.dataset.tema)}catch{}
    themeLabel();
  };
  themeLabel();
  function menu(open){
    head.classList.toggle('expanded',open);hamb.setAttribute('aria-expanded',String(open));
    hamb.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  }
  hamb.onclick=()=>menu(!head.classList.contains('expanded'));
  document.addEventListener('click',e=>{if(!head.contains(e.target)||e.target.closest('a'))menu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
  const nav=$$('#nav a');
  function scroll(){
    head.classList.toggle('scrolled',scrollY>18);
    const active=nav.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.36).pop()||nav[0];
    const end=scrollY+innerHeight>=document.documentElement.scrollHeight-5;
    for(const a of nav){
      if(a===(end?nav[nav.length-1]:active))a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
  addEventListener('scroll',scroll,{passive:true});
  addEventListener('resize',scroll);
  scroll();

  // Vistas a escala. Las páginas se abren desde sus propias carpetas incluso sin servidor.
  const modal=$('#viewer'), preview=$('#preview');
  let mode='desktop';
  const sizeBtn=$$('[data-size]');
  function fit(){
    const frame=preview.firstElementChild;
    if(!modal.open||!frame)return;
    const w=preview.clientWidth,h=preview.clientHeight;
    const mobile=mode==='mobile', compact=w<520;
    const fw=mobile?(compact?w:390):Math.max(1240,w);
    const fh=mobile?(compact?h:844):Math.max(690,h);
    const scale=Math.min(1,(w-(mobile&&!compact?30:0))/fw,(h-(mobile&&!compact?40:0))/fh);
    Object.assign(frame.style,{width:fw+'px',height:fh+'px',left:(w-fw*scale)/2+'px',top:(h-fh*scale)/2+'px',transform:'scale('+scale+')'});
    preview.classList.toggle('mobile',mobile);
    sizeBtn.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size===mode)));
  }
  new ResizeObserver(fit).observe(preview);
  sizeBtn.forEach(b=>b.onclick=()=>{mode=b.dataset.size;fit()});
  function openProject(p){
    $('#demoTitle').textContent=p.nombre;
    $('#external').href=p.demo;
    const frame=document.createElement('iframe');
    frame.title=p.nombre+' · Demo interactiva';
    frame.src=p.demo;
    preview.replaceChildren(frame);
    mode=window.innerWidth<760?'mobile':'desktop';
    modal.showModal();fit();
    $('#dismiss').focus();
  }
  window.addEventListener('message', event=>{
    const frame=preview.firstElementChild;
    if(event.origin!==location.origin||!modal.open||!frame||event.source!==frame.contentWindow||event.data?.type!=='plugin-preview')return;
    const plugin=DATOS.proyectos.find(p=>p.categoria==='Plugins'&&p.nombre===event.data.name);
    if(!plugin)return;
    $('#demoTitle').textContent=plugin.nombre;
    $('#external').href=plugin.demo;
    frame.title=plugin.nombre+' · Ejemplo interactivo';
  });
  $('#dismiss').onclick=()=>modal.close();
  modal.onclick=e=>{
    if(e.target===modal){
      const r=modal.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
    }
  };
  modal.addEventListener('close',()=>preview.replaceChildren());
  const groups=['Todos','Tienda','Móvil','Sistemas','Gastronomía','Plugins'];
  const picker=document.createElement('div');picker.className='projectPicker';
  picker.setAttribute('role','group');picker.setAttribute('aria-label','Filtrar proyectos');
  $('#works').before(picker);
  // Mantener solo las miniaturas cercanas al área visible.
  const sizes=new ResizeObserver(entries=>{
    for(const {target:slot} of entries){
      const frame=slot.querySelector('iframe');
      if(frame)frame.style.transform='scale('+slot.clientWidth/1440+')';
    }
  });
  const cards=new IntersectionObserver(entries=>{
    for(const {target:slot,isIntersecting} of entries){
      if(!slot.isConnected)continue;
      if(!isIntersecting){slot.replaceChildren();continue}
      if(slot.childElementCount)continue;
      const f=document.createElement('iframe');
      f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.inert=true;
      f.title=slot.dataset.label;f.width=1440;f.height=810;
      f.style.transform='scale('+slot.clientWidth/1440+')';
      f.src=slot.dataset.src;slot.append(f);
    }
  },{rootMargin:'160px 0px'});
  function display(group) {
    cards.disconnect();sizes.disconnect();
    [...picker.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===group)));
    const shown=DATOS.proyectos.filter(p=>group==='Todos'||(p.categoria||'Gastronomía')===group);
    const total=DATOS.proyectos.length;
    const unit=total===1?'proyecto':'proyectos';
    $('#projectCount').textContent=group==='Todos'
      ? total+' '+unit
      : shown.length+' de '+total+' '+unit;
    $('#works').replaceChildren();
    shown.forEach(p=>{
    const card=document.createElement('article');
    const plugin=p.categoria==='Plugins';card.className=plugin?'work plugin':'work';card.style.setProperty('--accent',p.color||'#8f79ff');
    card.innerHTML=`
      <button class="stage" aria-label="${plugin?'Explorar':'Probar'} ${p.nombre}">
        <div class="browser"><div class="browserTop"><i></i><i></i><i></i><span>${p.nombre}</span></div>
          <div class="snapshot"></div>
        </div>
      </button>
      <div class="workBody">
        <div class="workHead"><h3>${p.nombre}</h3><small>${p.tipo}</small></div>
        <p>${p.resumen}</p>
        <div class="tags">${p.tecnologias.map(t=>'<span>'+t+'</span>').join('')}</div>
        <div class="cardActions">
          <button class="btn secondary">${svg('play')} ${plugin?'Ver ejemplo':'Probar demo'}</button>
          <a class="inline external">${plugin?'Ver colección':p.categoria==='Móvil'?'Abrir simulador':'Abrir web'} ${svg('out')}</a>
        </div>
      </div>`;
    $('#works').append(card);
    const slot=$('.snapshot',card);
    if(p.imagen){
      const img=new Image();img.loading="lazy";img.src=p.imagen;img.alt='';slot.append(img);
    }else{
      slot.dataset.label='Vista previa de '+p.nombre;
      slot.dataset.src=p.demo;cards.observe(slot);sizes.observe(slot);
    }
    $$('button',card).forEach(b=>b.onclick=()=>openProject(p));
    target($('.external',card),plugin?'proyectos/plugins/index.html':p.demo);
    if(p.repositorio){
      const a=document.createElement('a');a.className='inline';a.innerHTML='Código '+svg('out');
      target(a,p.repositorio);$('.cardActions',card).append(a);
    }
  });
  }
  groups.forEach(group=>{
    const b=document.createElement('button');b.dataset.type=group;
    const n=DATOS.proyectos.filter(p=>group==='Todos'||(p.categoria||'Gastronomía')===group).length;
    b.innerHTML=group+' <span>'+n+'</span>';b.onclick=()=>display(group);picker.append(b);
  });
  display('Todos');
  const cats=['Todas',...new Set(DATOS.habilidades.map(s=>s[2]))];
  function filter(cat){
    $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(cat===b.textContent)));
    $('#skills').innerHTML=DATOS.habilidades.filter(s=>cat==='Todas'||cat===s[2]).map(([name,icon],i)=>
      '<div class="tech" style="animation-delay:'+Math.min(i*22,160)+'ms"><img loading="lazy" aria-hidden="true" src="assets/icons/'+icon+'.svg" alt="'+icon+'">'+name+'</div>').join('');
  }
  for(const cat of cats){
    const btn=document.createElement('button');btn.textContent=cat;btn.onclick=()=>filter(cat);$('.filters').append(btn);
  }
  filter('Todas');
  if(DATOS.certificados.length){
    $('#certificados').hidden=false;
    for(const cert of DATOS.certificados){
      const a=document.createElement('a');target(a,cert.archivo);
      a.innerHTML='<h3>'+cert.nombre+' '+svg('out')+'</h3><p>'+cert.emisor+' · '+cert.fecha+'</p>';
      $('#diplomas').append(a);
    }
  }
  const form=$('#contactForm');
  form.onsubmit=e=>{
    e.preventDefault();
    const nombre=$('#nombre').value.trim(),mensaje=$('#mensaje').value.trim();
    if(!nombre||!mensaje){(!nombre?$('#nombre'):$('#mensaje')).focus();return}
    window.open(whatsapp('¡Hola, Ivan! Soy '+nombre+'. Vi tu portafolio.\n\n'+mensaje),'_blank','noopener,noreferrer');
  };
})();
