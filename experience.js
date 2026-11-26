/* Original progressive enhancement. No commercial source or external requests. */
(()=>{'use strict';
  const hero=document.querySelector('.hero');if(!hero)return;
  const en=document.documentElement.lang==='en', reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const low=(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)||(navigator.connection&&navigator.connection.saveData);
  let paused=reduced.matches||!!low, visible=true, frame=0, last=0, elapsed=0, wordClock=0, selected=0, px=.7,py=.4;
  const button=document.querySelector('[data-ambient-toggle]'),canvas=document.querySelector('#ambient'),ctx=canvas.getContext('2d');
  const text=document.querySelector('[data-rotating]'),art=document.querySelector('[data-portrait]');
  const words=en?['Artificial Intelligence','Intelligent agents','Process automation','Software development','Digital solutions']:['Inteligência Artificial','Agentes inteligentes','Automação de processos','Desenvolvimento de software','Soluções digitais'];
  const points=Array.from({length:low?16:30},(_,i)=>({x:(Math.sin(i*127.1)*43758.5453)%1,y:(Math.cos(i*311.7)*13641.756)%1,r:1+i%3*.35})).map(p=>({...p,x:Math.abs(p.x),y:Math.abs(p.y)}));
  let width=1,height=1;
  const symbolButtons=[...document.querySelectorAll('[data-symbol]')], replay=document.querySelector('[data-symbol-replay]');
  let symbolAnimations=[], symbolsPlayed=false, symbolsReady=false;
  function clearSymbols(){symbolAnimations.forEach(a=>a.cancel());symbolAnimations=[];art.dataset.symbolState='settled';}
  function symbolActive(el){return el.matches(':hover,:focus-visible')||el.getAttribute('aria-expanded')==='true';}
  function syncSymbols(){
    if(replay)replay.disabled=paused||reduced.matches;
    if(reduced.matches){clearSymbols();return;}
    symbolAnimations.forEach((a,i)=>{if(a.playState==='finished'||a.playState==='idle')return;
      if(paused||!visible||document.hidden||symbolActive(symbolButtons[i]))a.pause();else a.play();});
    if(symbolAnimations.length)art.dataset.symbolState=paused?'paused':symbolAnimations.every(a=>a.playState==='finished')?'settled':'falling';
  }
  function dropSymbols(){
    if(!symbolsReady||paused||reduced.matches||!visible||document.hidden)return;
    clearSymbols();symbolsPlayed=true;art.dataset.symbolState='falling';
    symbolAnimations=symbolButtons.map((el,i)=>{
      const visual=el.querySelector('.symbol-visual');const distance=innerWidth<641?88:138;
      const a=visual.animate([
        {transform:`translate3d(0,-${distance}px,0)`,opacity:0,offset:0,easing:'cubic-bezier(.45,.05,.75,.8)'},
        {transform:'translate3d(0,2px,0)',opacity:1,offset:.82,easing:'cubic-bezier(.16,1,.3,1)'},
        {transform:'translate3d(0,0,0)',opacity:1,offset:1}
      ],{duration:950+i*60,delay:i*180,easing:'linear',fill:'backwards'});
      a.finished.then(()=>{if(symbolAnimations.every(x=>x.playState==='finished'))art.dataset.symbolState='settled';}).catch(()=>{});
      return a;
    });syncSymbols();
  }
  replay?.addEventListener('click',dropSymbols);
  symbolButtons.forEach(el=>{['pointerenter','pointerleave','focus','blur','click'].forEach(event=>el.addEventListener(event,()=>queueMicrotask(syncSymbols)));});
  Promise.all(symbolButtons.map(el=>el.querySelector('img').decode().catch(()=>{}))).then(()=>{symbolsReady=true;if(!symbolsPlayed)dropSymbols();});

  function resize(){const r=hero.getBoundingClientRect();width=r.width;height=r.height;const d=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);ctx?.setTransform(d,0,0,d,0,0);draw();}
  function draw(){if(!ctx)return;ctx.clearRect(0,0,width,height);const positions=points.map((p,i)=>({x:(p.x*width+Math.sin(elapsed*.08+i)*16),y:(p.y*height+Math.cos(elapsed*.07+i)*12)}));
    positions.forEach((p,i)=>{ctx.fillStyle=i%4?'#699d5c':'#b5ff87';ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(p.x,p.y,points[i].r,0,Math.PI*2);ctx.fill();for(let j=i+1;j<positions.length;j++){const q=positions[j],d=Math.hypot(q.x-p.x,q.y-p.y);if(d<130){ctx.globalAlpha=(1-d/130)*.16;ctx.strokeStyle='#67d848';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}});
    ctx.globalAlpha=.08;ctx.font='12px monospace';['{ }','0101','</>'].forEach((s,i)=>ctx.fillText(s,width*(.07+i*.31),height*(.15+i*.28)));ctx.globalAlpha=1;
    const glow=ctx.createRadialGradient(px*width,py*height,0,px*width,py*height,210);glow.addColorStop(0,'#75f4440b');glow.addColorStop(1,'#75f44400');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
  }
  function loop(now){frame=0;if(paused||!visible||document.hidden)return;const dt=Math.min((now-last)/1000,.05);last=now;elapsed+=dt;wordClock+=dt;if(wordClock>3.3){wordClock=0;selected=(selected+1)%words.length;text.textContent=words[selected];text.animate([{opacity:.4,filter:'blur(2px)'},{opacity:1,filter:'blur(0px)'}],{duration:330,easing:'ease-out'});}if(!low)draw();frame=requestAnimationFrame(loop);}
  function sync(){syncSymbols();if(symbolsReady&&!symbolsPlayed)dropSymbols();document.documentElement.dataset.effects=paused?'paused':'playing';button.setAttribute('aria-pressed',String(paused));button.textContent=paused?(en?'Enable effects':'Ativar efeitos'):(en?'Pause effects':'Pausar efeitos');cancelAnimationFrame(frame);frame=0;if(!paused&&visible&&!document.hidden){last=performance.now();frame=requestAnimationFrame(loop);}else draw();}
  button.addEventListener('click',()=>{paused=!paused;sync();});reduced.addEventListener('change',()=>{paused=reduced.matches;sync();});
  document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('page-hidden',document.hidden);sync();});
  const obs=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;hero.classList.toggle('offscreen',!visible);sync();});obs.observe(hero);
  if(matchMedia('(pointer:fine)').matches)hero.addEventListener('pointermove',e=>{if(paused||!visible)return;const r=hero.getBoundingClientRect();px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height;art.style.setProperty('--ry',((px-.5)*5).toFixed(2)+'deg');art.style.setProperty('--rx',((.5-py)*3).toFixed(2)+'deg');});
  hero.addEventListener('pointerleave',()=>{art.style.setProperty('--ry','0deg');art.style.setProperty('--rx','0deg');});
  document.querySelectorAll('.emblem').forEach(el=>{el.setAttribute('aria-expanded','false');el.addEventListener('click',()=>{const expanded=el.getAttribute('aria-expanded')==='true';document.querySelectorAll('.emblem').forEach(b=>b.setAttribute('aria-expanded','false'));el.setAttribute('aria-expanded',String(!expanded));});el.addEventListener('keydown',e=>{if(e.key==='Escape')el.setAttribute('aria-expanded','false');});el.addEventListener('blur',()=>el.setAttribute('aria-expanded','false'));});
  // Reveal only on arrival; default content remains visible when scripts fail.
  const revealObserver=new IntersectionObserver((entries,o)=>entries.forEach(e=>{if(e.isIntersecting){if(!reduced.matches&&!paused)e.target.animate([{opacity:.65,clipPath:'inset(0 0 3% 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:550,easing:'cubic-bezier(.16,1,.3,1)'});o.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('[data-reveal]').forEach(el=>revealObserver.observe(el));
  const progress=document.querySelector('.scroll-progress');let scrollFrame=0;addEventListener('scroll',()=>{if(scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max?scrollY/max:0})`;scrollFrame=0;});},{passive:true});
  // Defer the heavier optional WebGL module until the visitor opens the showcase.
  const details=document.querySelector('.explore-3d');let loaded=false;details?.addEventListener('toggle',()=>{if(details.open&&!loaded){loaded=true;import('./showcase.js');}});
  addEventListener('resize',resize,{passive:true});resize();sync();
})();
