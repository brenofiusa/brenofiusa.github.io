// Interactive presentation for Breno's portfolio. Commercial source is not used.
const host = document.querySelector('[data-showcase]');
if (host) initShowcase(host);

async function initShowcase(host) {
  const en = document.documentElement.lang === 'en';
  const canvas = host.querySelector('[data-scene-canvas]');
  const stage = host.querySelector('[data-scene-stage]');
  const motionButton = host.querySelector('[data-motion]');
  const resetButton = host.querySelector('[data-reset]');
  const runtime = host.querySelector('[data-runtime]');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const asset = name => new URL(`./assets/${name}`, import.meta.url).href;
  const projects = [
    {id:'broto',title:'Broto',category:en?'Mobile and web':'Mobile e web',summary:en?'Infant feeding on a cross-platform foundation.':'Alimentação infantil com uma base multiplataforma.',color:0x99e6b5},
    {id:'nexo-seller',title:'NEXO Seller',category:en?'Applied AI':'IA aplicada',summary:en?'Marketplace support with context and human review.':'Atendimento de marketplace com contexto e revisão humana.',color:0x82b9ff},
    {id:'ai-creative-engine',title:'AI Creative Engine',category:en?'Creative automation':'Automação criativa',summary:en?'Specialized agents for an audiovisual production workflow.':'Agentes especializados para um fluxo de produção audiovisual.',color:0xf9b599},
  ];
  const abort = new AbortController();
  const listen = (el,event,fn,options={}) => el.addEventListener(event,fn,{...options,signal:abort.signal});
  let selected=0, paused=media.matches, active=true, disposed=false, renderer, scene, camera, carousel, timer, THREE;
  let targetYaw=0, visible=true, elapsed=0, dragging=null, hovered=-1;
  const roots=[], models=[], accents=[], labels=[], textures=new Set(), materials=new Set(), geometries=new Set();
  const buttons=[...host.querySelectorAll('[data-project]')];
  function updateMotionLabel(){
    motionButton.textContent=paused?(en?'Enable motion':'Ativar movimento'):(en?'Pause motion':'Pausar movimento');
    motionButton.setAttribute('aria-pressed',String(paused));
    host.dataset.motionState=paused?'paused':'playing';
  }
  function choose(index,input='button'){
    selected=(index+projects.length)%projects.length;
    const p=projects[selected];
    host.dataset.selected=p.id;host.dataset.lastInput=input;
    host.querySelector('[data-scene-title]').textContent=p.title;
    host.querySelector('[data-scene-category]').textContent=p.category;
    host.querySelector('[data-scene-summary]').textContent=p.summary;
    host.querySelector('[data-scene-link]').setAttribute('href',`cases/${p.id}.html`);
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
    let next=-selected*Math.PI*2/3;
    if(carousel){while(next-carousel.rotation.y>Math.PI)next-=Math.PI*2;while(next-carousel.rotation.y< -Math.PI)next+=Math.PI*2;}
    targetYaw=next;
    if(paused&&carousel){carousel.rotation.y=targetYaw;updateObjects(0);renderOnce();}
  }
  buttons.forEach((button,i)=>listen(button,'click',()=>choose(i)));
  listen(motionButton,'click',()=>{paused=!paused;updateMotionLabel();if(paused&&carousel)carousel.rotation.y=targetYaw;syncLoop();renderOnce();});
  listen(resetButton,'click',()=>{choose(0,'reset');if(carousel){carousel.rotation.x=0;carousel.rotation.z=0;}renderOnce();});
  listen(canvas,'keydown',event=>{
    if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();choose(selected+(event.key==='ArrowRight'?1:-1),'keyboard');}
    if(event.key==='Home'){event.preventDefault();choose(0,'keyboard');}
  });
  listen(media,'change',()=>{paused=media.matches;updateMotionLabel();if(paused&&carousel)carousel.rotation.y=targetYaw;syncLoop();renderOnce();});
  updateMotionLabel();
  function fallback(message){
    active=false;
    if(renderer)renderer.setAnimationLoop(null);
    host.classList.remove('is-ready');host.classList.add('is-fallback');
    canvas.hidden=true;motionButton.hidden=true;resetButton.hidden=true;
    host.dataset.renderer='fallback';runtime.textContent=message;
    host.querySelector('#scene-help').textContent=en?'Choose a project to read its case study.':'Escolha um projeto para ler seu estudo de caso.';
  }
  try {
    THREE=await import('./assets/vendor/three.module.js');
    if(disposed)return;
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
    if(!gl){fallback(en?'Lightweight view — 3D is unavailable on this device.':'Vista leve — o 3D está indisponível neste dispositivo.');return;}
    renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(39,1,.1,50);
    camera.position.set(0,5.1,11.8);camera.lookAt(0,1.05,0);
    scene.add(new THREE.HemisphereLight(0xe3f5ff,0x152634,2.7));
    const key=new THREE.DirectionalLight(0xfff5e8,4.5);key.position.set(-4,7,6);scene.add(key);
    const rim=new THREE.DirectionalLight(0x8ef856,4);rim.position.set(4,4,-4);scene.add(rim);
    const fill=new THREE.PointLight(0x83f34a,22,18,2);fill.position.set(0,3,4);scene.add(fill);
    carousel=new THREE.Group();scene.add(carousel);
    timer=new THREE.Timer();timer.connect(document);
    const geo=g=>(geometries.add(g),g);
    const mat=m=>(materials.add(m),m);
    const standard=(color,options={})=>mat(new THREE.MeshStandardMaterial({color,roughness:.32,metalness:.5,...options}));
    const basic=(color,options={})=>mat(new THREE.MeshBasicMaterial({color,...options}));
    const mesh=(g,m,parent,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo(g),m);o.position.set(x,y,z);parent.add(o);return o;};
    const rounded=(w,h,d,r=.08)=>{
      const shape=new THREE.Shape();const x=-w/2,y=-h/2;
      shape.moveTo(x+r,y);shape.lineTo(x+w-r,y);shape.quadraticCurveTo(x+w,y,x+w,y+r);
      shape.lineTo(x+w,y+h-r);shape.quadraticCurveTo(x+w,y+h,x+w-r,y+h);shape.lineTo(x+r,y+h);
      shape.quadraticCurveTo(x,y+h,x,y+h-r);shape.lineTo(x,y+r);shape.quadraticCurveTo(x,y,x+r,y);
      return new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:2,curveSegments:5,steps:1}).translate(0,0,-d/2);
    };
    const ring=(radius,y,color,width=.018,parent=carousel)=>{
      const o=mesh(new THREE.TorusGeometry(radius,width,8,80),basic(color),parent,0,y,0);o.rotation.x=-Math.PI/2;return o;
    };
    mesh(new THREE.CylinderGeometry(3.65,3.82,.23,72),standard(0x263b29,{metalness:.82,roughness:.26}),carousel,0,-.15,0);
    mesh(new THREE.CylinderGeometry(3.58,3.58,.04,72),standard(0x101d13,{metalness:.5,roughness:.5}),carousel,0,-.01,0);
    ring(3.65,-.03,0x83f34a,.023);ring(3.84,-.19,0x305329,.012);ring(1.03,.015,0x3f6734,.012);
    // A low central hub makes the platform read as a connected project collection.
    mesh(new THREE.CylinderGeometry(.7,.86,.15,40),standard(0x2e4a2d),carousel,0,.07,0);
    const hub=mesh(new THREE.IcosahedronGeometry(.37,1),standard(0xa5e7e1,{metalness:.72,roughness:.15}),carousel,0,.48,0);
    const hubHalo=ring(.6,.25,0x72cfc4,.015);
    const texLoader=new THREE.TextureLoader();
    async function texture(name){const t=await texLoader.loadAsync(asset(name));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());textures.add(t);return t;}
    function label(text,color,parent){
      const c=document.createElement('canvas');c.width=640;c.height=112;
      const ctx=c.getContext('2d');ctx.fillStyle='#122c42';ctx.beginPath();ctx.roundRect(0,0,640,112,28);ctx.fill();
      ctx.strokeStyle=`#${color.toString(16).padStart(6,'0')}`;ctx.lineWidth=3;ctx.stroke();
      ctx.font=`600 ${text.length>12?38:47}px Arial`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f2f8ff';ctx.fillText(text,320,56);
      const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;textures.add(t);
      const plane=mesh(new THREE.PlaneGeometry(2,.35),basic(0xffffff,{map:t,transparent:true,side:THREE.DoubleSide}),parent,0,.22,.9);
      plane.position.set(0,.46,1.01);labels.push(plane);
    }
    for(let i=0;i<3;i++){
      const root=new THREE.Group();const angle=i*Math.PI*2/3;root.position.set(Math.sin(angle)*2.45,0,Math.cos(angle)*2.45);root.userData.project=i;carousel.add(root);roots.push(root);
      mesh(new THREE.CylinderGeometry(.91,1.05,.18,48),standard(0x35526a),root,0,.16,0);
      const accent=ring(.93,.27,projects[i].color,.026,root);accents.push(accent);
      const model=new THREE.Group();root.add(model);models.push(model);label(projects[i].title,projects[i].color,root);
    }
    // Broto: a real historical interface on a modeled phone.
    const phone=models[0];phone.rotation.set(-.08,-.13,.08);
    const metal=standard(0xa8c7ce,{metalness:.9,roughness:.22});
    mesh(rounded(1.42,2.82,.15,.16),metal,phone,0,1.85,0);
    mesh(rounded(1.32,2.7,.035,.14),standard(0x112731),phone,0,1.85,.096);
    const phoneTexture=await texture('broto-screen.png');
    mesh(new THREE.PlaneGeometry(1.22,2.52),basic(0xffffff,{map:phoneTexture}),phone,0,1.85,.155);
    mesh(rounded(.32,.055,.015,.025),standard(0x152329),phone,0,3.08,.16);
    mesh(rounded(.35,.028,.01,.01),basic(0xcedbd9),phone,0,.59,.16);
    mesh(rounded(.025,.28,.055,.01),metal,phone,-.735,2.35,0);
    // NEXO: a compact stack of servers and connected knowledge nodes.
    const server=models[1];server.rotation.y=-.18;
    const bars=[];
    for(let i=0;i<3;i++){
      const rack=mesh(rounded(1.8,.47,.92,.09),standard(i===1?0x4d789c:0x2b4f70,{metalness:.72}),server,0,.75+i*.6,0);
      mesh(rounded(1.59,.32,.025,.045),standard(0x11283b,{roughness:.6}),rack,0,0,.49);
      const strip=mesh(rounded(.93,.034,.015,.012),basic(0x91d9f7),rack,-.21,.045,.55);bars.push(strip);
      mesh(new THREE.SphereGeometry(.043,12,8),basic(0x9ff6c2),rack,.58,.045,.52);
      for(let j=0;j<3;j++)mesh(new THREE.BoxGeometry(.07,.018,.015),basic(0x59889f),rack,-.55+j*.15,-.075,.514);
    }
    const nodes=[];
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3;const node=mesh(new THREE.IcosahedronGeometry(.16,1),standard(0x98cfff,{emissive:0x184967,emissiveIntensity:.5}),server,Math.cos(a)*1.17,2.45+Math.sin(a)*.3,.1);nodes.push(node);
      const points=[new THREE.Vector3(0,1.7,0),node.position.clone()];mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),1,.018,6,false),basic(0x669fb9),server);
    }
    // Creative Engine: layered film frames, with the reviewed production artifact.
    const creative=models[2];creative.rotation.y=.16;
    const filmTexture=await texture('creative-review.jpg');filmTexture.repeat.set(1/3,1/3);filmTexture.offset.set(0,2/3);
    for(let i=2;i>=0;i--){
      const frame=mesh(rounded(1.92,1.22,.09,.09),standard(i?0x875f63:0xc0a39b,{metalness:.56}),creative,i*.14,1.4+i*.17,-i*.3);
      frame.rotation.z=-i*.055;
      if(i===0){mesh(new THREE.PlaneGeometry(1.73,.97),basic(0xffffff,{map:filmTexture}),frame,0,0,.075);}
      else{mesh(new THREE.PlaneGeometry(1.69,.94),standard(i===1?0x426d7c:0x325165),frame,0,0,.075);}
    }
    const clapper=new THREE.Group();creative.add(clapper);clapper.position.set(0,2.26,.1);clapper.rotation.z=.13;
    mesh(rounded(2.03,.25,.15,.04),standard(0xe4dad2,{metalness:.1}),clapper);
    for(let i=0;i<6;i++){const stripe=mesh(new THREE.BoxGeometry(.15,.245,.017),basic(0x1c3042),clapper,-.86+i*.34,0,.09);stripe.rotation.z=-.35;}
    const triangle=new THREE.Shape();triangle.moveTo(-.13,-.19);triangle.lineTo(.21,0);triangle.lineTo(-.13,.19);triangle.closePath();
    const play=mesh(new THREE.ExtrudeGeometry(triangle,{depth:.045,bevelEnabled:false}),basic(0x9ef4d7),creative,.04,1.45,.15);
    const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
    function hit(event){
      const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return -1;
      pointer.set((event.clientX-rect.left)/rect.width*2-1,1-(event.clientY-rect.top)/rect.height*2);
      raycaster.setFromCamera(pointer,camera);
      const hits=raycaster.intersectObjects(roots,true);
      for(const h of hits){let o=h.object;while(o&&o.userData.project===undefined)o=o.parent;if(o)return o.userData.project;}
      return -1;
    }
    listen(canvas,'pointerdown',event=>{
      if(event.button!==0)return;
      dragging={id:event.pointerId,x:event.clientX,y:event.clientY,startYaw:targetYaw,moved:false,horizontal:false};
    });
    listen(canvas,'pointermove',event=>{
      if(dragging&&dragging.id===event.pointerId){
        const dx=event.clientX-dragging.x,dy=event.clientY-dragging.y;
        if(Math.hypot(dx,dy)>8)dragging.moved=true;
        if(Math.abs(dx)>Math.abs(dy)+5){dragging.horizontal=true;canvas.setPointerCapture(event.pointerId);targetYaw=dragging.startYaw+dx*.008;}
        if(paused&&dragging.horizontal){carousel.rotation.y=targetYaw;updateObjects(0);renderOnce();}
      }else{hovered=hit(event);canvas.style.cursor=hovered>=0?'pointer':'grab';}
    });
    function endPointer(event,cancelled=false){
      if(!dragging||event.pointerId!==dragging.id)return;
      const d=dragging;dragging=null;
      if(canvas.hasPointerCapture(event.pointerId))canvas.releasePointerCapture(event.pointerId);
      if(cancelled){choose(selected,'cancel');return;}
      if(!d.moved){const index=hit(event);if(index>=0)choose(index,'canvas');}
      else if(d.horizontal)choose(Math.round(-targetYaw/(Math.PI*2/3)),'drag');
    }
    listen(canvas,'pointerup',event=>endPointer(event));
    listen(canvas,'pointercancel',event=>endPointer(event,true));
    listen(canvas,'lostpointercapture',event=>{if(dragging&&event.pointerId===dragging.id){dragging=null;choose(selected,'cancel');}});
    listen(canvas,'pointerleave',()=>{hovered=-1;});
    listen(canvas,'webglcontextlost',event=>{event.preventDefault();fallback(en?'Lightweight view — graphics were interrupted.':'Vista leve — a exibição gráfica foi interrompida.');});
    const resizeObserver=new ResizeObserver(()=>resize());resizeObserver.observe(stage);
    const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncLoop();},{threshold:.05});intersection.observe(stage);
    listen(document,'visibilitychange',()=>syncLoop());
    function resize(){
      if(disposed||!active)return;
      const {width,height}=stage.getBoundingClientRect();if(width<1||height<1)return;
      renderer.setSize(width,height,false);camera.aspect=width/height;
      camera.position.z=width<400?12:11.1;camera.updateProjectionMatrix();renderOnce();
    }
    host._dispose3d=()=>{
      disposed=true;active=false;renderer.setAnimationLoop(null);abort.abort();resizeObserver.disconnect();intersection.disconnect();timer.dispose();
      geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();
      delete host._dispose3d;
    };
    listen(window,'pagehide',event=>{if(!event.persisted)host._dispose3d?.();});
    // State functions use the same matrices as raycasting, so view and selection stay aligned.
    host._updateObjects=delta=>{
      if(!paused)elapsed+=delta;
      carousel.rotation.y=paused?targetYaw:THREE.MathUtils.damp(carousel.rotation.y,targetYaw,6,delta);
      for(let i=0;i<roots.length;i++){
        roots[i].rotation.y=-carousel.rotation.y;
        const focus=i===selected?1.05:1;
        models[i].scale.setScalar(focus+(i===hovered ? .02 : 0));
        models[i].position.y=paused?0:Math.sin(elapsed*1.2+i*1.9)*.06;
        accents[i].material.opacity=i===selected?1:.5;accents[i].material.transparent=true;
        labels[i].rotation.x=-.27;
      }
      hub.rotation.y=paused?0:elapsed*.28;hubHalo.rotation.z=paused?0:elapsed*.1;
      nodes.forEach((node,i)=>node.rotation.y=paused?0:elapsed*.5+i);
      clapper.rotation.z=.13+(paused?0:Math.sin(elapsed*.9)*.035);
      scene.updateMatrixWorld(true);host.dataset.viewAngle=carousel.rotation.y.toFixed(3);
    };
    host._renderOnce=()=>{if(!disposed&&active){host._updateObjects?.(0);renderer.render(scene,camera);}};
    host._syncLoop=()=>{
      if(disposed||!active)return;
      if(paused||document.hidden||!visible){renderer.setAnimationLoop(null);return;}
      timer.reset();renderer.setAnimationLoop(()=>{timer.update();const delta=Math.min(timer.getDelta(),.05);host._updateObjects(delta);renderer.render(scene,camera);});
    };
    resize();choose(selected,'initial');host.classList.add('is-ready');host.dataset.renderer='webgl';
    runtime.textContent=en?'3D objects · click to explore':'Objetos 3D · clique para explorar';
    renderOnce();syncLoop();
  }catch(error){
    // The existing semantic page and project links are available even without a GPU.
    fallback(en?'Lightweight view — use the project controls.':'Vista leve — use os controles dos projetos.');
    if(renderer)renderer.dispose();
  }
  function updateObjects(delta){host._updateObjects?.(delta);}
  function renderOnce(){host._renderOnce?.();}
  function syncLoop(){host._syncLoop?.();}
}
