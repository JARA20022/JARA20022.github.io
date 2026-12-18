// El paisaje y su silueta avanzan juntos. Las letras se deslizan detrás al bajar.
(() => {
  const portada = document.querySelector('#inicio');
  const escena = portada.querySelector('.escena');
  const texto = portada.querySelector('.rotulo');
  const reducir = matchMedia('(prefers-reduced-motion: reduce)');
  let x=0,y=0,previsto=0;
  function dibujar(){
    previsto=0;
    if(reducir.matches){
      escena.style.transform=texto.style.transform='';
      return;
    }
    const avance=Math.min(1,Math.max(0,scrollY/portada.offsetHeight));
    escena.style.transform='translate3d('+(-x*0.38)+'%,'+(avance*10-y*.32)+'%,0) scale('+(1.012+avance*.055)+')';
    texto.style.transform='translate3d('+(x*1.5)+'%,'+(y*1.9+avance*45)+'%,0)';
  }
  function actualizar(){if(!previsto)previsto=requestAnimationFrame(dibujar)}
  portada.addEventListener('pointermove', e=>{
    if(e.pointerType!=='mouse'||reducir.matches)return;
    x=2*e.clientX/innerWidth-1;
    y=2*(e.clientY+scrollY)/portada.offsetHeight-1;
    actualizar();
  });
  portada.addEventListener('pointerleave',()=>{x=y=0;actualizar()});
  addEventListener('scroll',actualizar,{passive:true});
  addEventListener('resize',actualizar);
  reducir.addEventListener('change',actualizar);
  dibujar();
})();
