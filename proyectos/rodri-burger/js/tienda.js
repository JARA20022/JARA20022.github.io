(() => {
  'use strict';
  const $=s=>document.querySelector(s);
  const $$=s=>Array.from(document.querySelectorAll(s));
  const cart=$('#cart'), detail=$('#detail'), nav=$('#nav'), toggle=$('#menuToggle');
  const phone=NEGOCIO.telefono.replace(/\D/g,'');
  const link=text=>'https://wa.me/'+phone+'?text='+encodeURIComponent(text);
  const price=cents=>'S/ '+(cents/100).toFixed(2);
  const cost=p=>Math.round(p.precio*100);
  const get=id=>CARTA.find(p=>p.id===id);
  const storageKey='rodri-pedido-v1';
  const photo=n=>'<div class="photo" aria-hidden="true" style="--col:'+n%4+';--row:'+Math.floor(n/4)+'"></div>';
  const bolt='<svg aria-hidden="true"><use href="#bolt"/></svg>';
  let selected, qty, toast;
  let order=[];
  try {
    const saved=JSON.parse(localStorage.getItem(storageKey));
    if(Array.isArray(saved)) order=saved.filter(it=>{
      const product=get(it?.id);
      return product && Number.isInteger(it.qty) && it.qty>0 && it.qty<=99 &&
        Array.isArray(it.omit) && it.omit.every(s=>product.quitar.includes(s));
    });
  } catch {}
  const subtotal=()=>order.reduce((total,it)=>total+cost(get(it.id))*it.qty,0);
  const summary=it=>it.omit.length?'Sin '+it.omit.join(', ').toLowerCase():'';
  function announce(text){
    $('#status').textContent=text;
    $('#status').classList.add('visible');
    clearTimeout(toast);
    toast=setTimeout(()=>$('#status').classList.remove('visible'),1900);
  }
  function menu(open){
    nav.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  }
  toggle.onclick=()=>menu(!nav.classList.contains('open'));
  document.addEventListener('click',e=>{
    if(!e.target.closest('header') || e.target.closest('a')) menu(false);
    if(e.target.closest('[data-close]')) e.target.closest('dialog').close();
    if(e.target.closest('[data-bag]')) {menu(false);drawCart();cart.showModal()}
    if(e.target.closest('dialog a[href^="#"]')) e.target.closest('dialog').close();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape') menu(false)});
  function route(){
    const tab=location.hash.slice(1);
    const id=['inicio','burgers','bebidas','contacto'].includes(tab)?tab:'inicio';
    menu(false);
    [detail,cart].forEach(d=>{if(d.open)d.close()});
    document.body.dataset.page=id;
    $$('.page').forEach(el=>el.hidden=el.id!==id);
    $$('#nav a').forEach(a=>{
      if(a.hash==='#'+id)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    document.title='Rodri Burger | '+(id==='inicio'?'Burgers muy rockers':id[0].toUpperCase()+id.slice(1));
    $('#inicio').dispatchEvent(new Event('mostrar'));
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);
  window.addEventListener('load',()=>window.scrollTo(0,0));
  $$('dialog').forEach(d=>d.addEventListener('click',e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
  }));
  $$('.number')[0].textContent=NEGOCIO.telefono;
  $$('[data-tel]').forEach(a=>a.href='tel:+'+phone);
  $('#inquiry').href=link(NEGOCIO.consulta);

  function stepper(n,name){
    return '<div class="stepper"><button data-step="-1" aria-label="Restar '+name+'">−</button><output>'+n+'</output><button data-step="1" aria-label="Sumar '+name+'">+</button></div>';
  }
  function showProduct(product){
    selected=product; qty=1;
    detail.innerHTML=`
      <button class="close" data-close aria-label="Cerrar detalle">×</button>
      <div class="bigPhoto">${photo(product.foto)}</div>
      <div class="details">
        <div class="kicker">${bolt} ${product.sello}</div>
        <h2 id="productName">${product.nombre}</h2>
        <p>${product.resumen}</p>
        <fieldset><legend>¿Qué te gustaría quitar?</legend>
        <div class="extras">${product.quitar.map((s,i)=>'<label><input type="checkbox" value="'+i+'"><span>'+s+'</span></label>').join('')}</div>
        </fieldset>
        <div class="buy">${stepper(1,product.nombre)}<button class="btn gold" id="add"><span>Agregar · ${price(cost(product))}</span></button></div>
      </div>`;
    detail.showModal();
    detail.scrollTop=0;
    updateQty();
  }
  function updateQty(){
    $('#detail output').textContent=qty;
    $('#detail [data-step="-1"]').disabled=qty===1;
    $('#detail [data-step="1"]').disabled=qty===99;
    $('#add span').textContent='Agregar · '+price(cost(selected)*qty);
  }
  detail.addEventListener('click',e=>{
    const step=e.target.closest('[data-step]');
    if(step){qty=Math.min(99,Math.max(1,qty+Number(step.dataset.step)));updateQty()}
    if(e.target.closest('#add')){
      const omit=$$('#detail input:checked').map(i=>selected.quitar[Number(i.value)]);
      const same=order.find(it=>it.id===selected.id && it.omit.join('|')===omit.join('|') && it.qty+qty<=99);
      if(same)same.qty+=qty;
      else order.push({id:selected.id,qty,omit});
      const origen=$('#add').getBoundingClientRect();
      const antes=$('#count').textContent;
      const imagen=$('#detail .photo');
      detail.close();sync();
      vueloCarrito(origen,imagen,qty,antes);
      announce(qty+' × '+selected.nombre+' en tu pedido');
    }
  });
  CARTA.forEach((p,i)=>{
    const card=document.createElement('button');
    card.className='product';
    card.style.setProperty('--i',i%4);
    card.setAttribute('aria-label','Ver '+p.nombre+', '+price(cost(p)));
    card.innerHTML=`
      <span class="ribbon">${bolt}${p.sello}</span>
      <div class="food">${photo(p.foto)}</div>
      <div class="desc"><h2>${p.nombre}</h2><p>${p.resumen}</p></div>
      <div class="foot"><b>${price(cost(p))}</b><span>Elegir <i>+</i></span></div>`;
    card.onclick=()=>showProduct(p);
    $(p.tipo==='burgers'?'#burgerGrid':'#drinkGrid').append(card);
  });

  // WhatsApp recibe el mismo pedido que aparece en la bolsa, sin enviarlo automáticamente.
  function updateLinks(){
    const delivery=$('input[name=entrega]:checked').value;
    const note=$('#note').value.trim();
    const entries=order.map((it,i)=>{
      const p=get(it.id);
      return (i+1)+'. '+it.qty+' × '+p.nombre+' — '+price(cost(p)*it.qty)+(it.omit.length?' ('+summary(it)+')':'');
    });
    const message=order.length?[
      '¡Hola, '+NEGOCIO.nombre+'! Quisiera hacer este pedido:',...entries,
      '', 'Subtotal: '+price(subtotal()), 'Entrega: '+delivery,
      ...(note?['Notas: '+note]:[]),
      delivery==='Delivery'?'¿Me confirman el costo de envío y el tiempo de entrega?':'¿Me confirman la dirección y la hora de recojo?'
    ].join('\n'):NEGOCIO.presentacion;
    $$('[data-wa],#send').forEach(a=>a.href=link(message));
    $('#hint').textContent=delivery==='Delivery'?'El costo del envío se confirma por WhatsApp.':'Confirma la dirección y la hora de recojo por WhatsApp.';
  }
  function sync(){
    try{localStorage.setItem(storageKey,JSON.stringify(order))}catch{}
    const count=order.reduce((total,it)=>total+it.qty,0);
    $('#count').textContent=count;
    $('.cartHead').setAttribute('aria-label','Mi pedido, '+count+' productos');
    document.body.classList.toggle('hasOrder',count>0);
    $('.bar').hidden=!count;
    $('#barTotal').textContent=price(subtotal());
    $('.bar span').textContent='Ver pedido ('+count+')';
    updateLinks();
  }
  function drawCart(){
    $('#options').hidden=!order.length;
    $('#lines').innerHTML=order.map((it,i)=>{
      const p=get(it.id);
      return `<div class="line" data-index="${i}">
       ${photo(p.foto)}
       <div><h3>${p.nombre}</h3><small>${summary(it)}</small>${stepper(it.qty,p.nombre)}</div>
       <div><b>${price(cost(p)*it.qty)}</b><button data-remove aria-label="Quitar ${p.nombre}">Quitar</button></div>
      </div>`;
    }).join('') || '<div class="empty">'+photo(0)+'<h3>Tu bolsa está vacía</h3><a class="btn gold" href="#burgers"><span>Ver burgers</span></a></div>';
    $('#amount').textContent=price(subtotal());
    $$('.line').forEach((el,i)=>{
      el.querySelector('[data-step="-1"]').disabled=order[i].qty===1;
      el.querySelector('[data-step="1"]').disabled=order[i].qty===99;
    });
  }
  $('#lines').onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    const index=Number(btn.closest('.line').dataset.index);
    if(btn.hasAttribute('data-remove')) order.splice(index,1);
    else order[index].qty+=Number(btn.dataset.step);
    if(!order.length) $('#note').value='';
    sync();drawCart();
    if(order[index] && btn.dataset.step) $$('.line')[index].querySelector('[data-step="'+btn.dataset.step+'"]').focus({preventScroll:true});
  };
  $('#clear').onclick=()=>{
    order=[];$('#note').value='';sync();drawCart();
  };
  $('#note').addEventListener('input',updateLinks);
  $$('input[name=entrega]').forEach(el=>el.onchange=updateLinks);
  sync();route();
})();
