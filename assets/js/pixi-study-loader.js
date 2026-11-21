/* Small eager controller. The pinned GPU module loads only when it can run. */
(() => {
  'use strict';
  const root=document.documentElement,host=document.getElementById('world-scene');
  if(!host||window.TangPixiStudy)return;
  const loaderURL=new URL(document.currentScript.src),entryURL=new URL('./pixi-study.bundle.mjs',loaderURL);
  entryURL.search=loaderURL.search;
  const entry=entryURL.href;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),key='tang-pixi-study-v1';
  let enabled=true;
  try{enabled=localStorage.getItem(key)!=='off';}catch(_){}
  let instance=null,pending=null,modulePromise=null,revision=0,importAttempt=0,retryRevision=0,failure=null,scheduled=false,lastEvent='';
  let phase='idle',reason='artwork-loading';
  const selected=()=>window.TangWorld?.getState().era||window.TangSceneAtlas?.getStatus().era||root.dataset.scene;
  const locked=()=>window.TangDesktopLock?.isLocked?.()??root.dataset.desktopLocked!=='false';
  function sourceImage(){return [...host.querySelectorAll('.scene-art-image')].reverse().find(image=>image.dataset.scene==='present'&&image.isConnected)||null;}
  function obstruction(){
    if(!enabled)return ['off','disabled'];
    if(selected()!=='present')return ['idle','other-scene'];
    if(locked())return ['paused','locked'];
    if(reduce.matches)return ['paused','reduced-motion'];
    if(root.dataset.motion==='reduced')return ['paused','motion-paused'];
    if(document.hidden)return ['paused','hidden'];
    if(failure)return ['fallback',failure];
    const status=window.TangSceneAtlas?.getStatus();
    if(status?.status==='fallback')return ['fallback','artwork-unavailable'];
    if(status?.status!=='ready'||!sourceImage())return ['idle','artwork-loading'];
    return null;
  }
  function canRetry(){return Boolean(failure)&&(failure!=='load-failed'||importAttempt<3);}
  function status(){const state=instance?.getState();return {phase,enabled,active:phase==='running',reason,lampOn:state?.lampOn||false,availableActions:state?.availableActions||[],canRetry:canRetry()};}
  function publish(next,why=''){
    phase=next;reason=why;host.dataset.pixiStudy=phase;
    if(selected()==='present')host.dataset.pixiManaged='present';else delete host.dataset.pixiManaged;
    const snapshot=status(),serialized=JSON.stringify(snapshot);
    if(serialized!==lastEvent){lastEvent=serialized;dispatchEvent(new CustomEvent('tang:pixi-study-changed',{detail:snapshot}));}
  }
  function discard(){if(instance){instance.destroy();instance=null;}}
  function fail(why){revision++;failure=why;discard();publish(...(obstruction()||['fallback',why]));}
  function schedule(){if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;reconcile();});}
  function valid(token,image){return token===revision&&!obstruction()&&sourceImage()===image;}
  async function engine(){
    if(!modulePromise){importAttempt++;const url=new URL(entry);if(retryRevision)url.searchParams.set('retry',String(retryRevision));modulePromise=import(url.href);}
    return modulePromise;
  }
  async function initialize(image,token){
    let created=null,stage='bundle';
    try{
      const module=await engine();
      if(!valid(token,image))return;
      stage='image';
      if(!image.complete||!image.naturalWidth)await image.decode();
      const animations=image.getAnimations().filter(a=>a.playState==='running');
      if(animations.length)await Promise.race([Promise.allSettled(animations.map(a=>a.finished)),new Promise(resolve=>setTimeout(resolve,650))]);
      if(!valid(token,image))return;
      stage='renderer';
      created=await module.createStudyRenderer({host,image,onFatal:why=>{
        const owns=created?instance===created:pending?.token===token&&valid(token,image);
        if(owns&&selected()==='present')fail(why);
      }});
      if(!valid(token,image)){created.destroy();return;}
      instance=created;host.append(created.canvas);created.start();publish('running');
    }catch(error){
      if(created&&created!==instance)created.destroy();
      if(token===revision&&!obstruction())fail(stage==='bundle'?'load-failed':stage==='image'?'artwork-unavailable':error.studyReason||'unsupported');
    }finally{pending=null;schedule();}
  }
  function reconcile(){
    const blocked=obstruction();
    if(blocked){revision++;instance?.pause();if(!enabled||selected()!=='present'||failure)discard();publish(...blocked);return;}
    const image=sourceImage();
    if(instance&&instance.image!==image)discard();
    if(instance){try{instance.start();publish('running');}catch(_){fail('render-failed');}return;}
    if(pending){if(pending.image!==image)revision++;return;}
    const token=++revision;publish('loading','engine-loading');pending={image,token};initialize(image,token);
  }
  window.TangPixiStudy={
    setEnabled(value){enabled=Boolean(value);try{localStorage.setItem(key,enabled?'on':'off');}catch(_){}reconcile();return status();},
    getStatus:status,
    retry(){if(!canRetry())return false;if(failure==='load-failed'){modulePromise=null;retryRevision++;}failure=null;revision++;discard();schedule();return true;},
    interact(kind){if(phase!=='running'||obstruction()||!instance)return false;const accepted=instance.interact(kind);if(accepted)publish('running');return accepted;}
  };
  // Canvas never owns input. Only a direct click on unobscured scenery can act.
  document.getElementById('desktop')?.addEventListener('pointerup',event=>{
    if(event.button!==0||phase!=='running'||obstruction())return;
    if(event.target.closest?.('.os-window,.desktop-menubar,.taskbar,button,a,input,select,textarea,[role="dialog"]'))return;
    const top=document.elementFromPoint(event.clientX,event.clientY);
    if(top?.closest?.('.os-window,.desktop-menubar,.taskbar,[role="dialog"]'))return;
    const rect=host.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)return;
    const action=instance?.pickAction(event.clientX,event.clientY);
    if(action&&instance.interact(action.kind,action.point)){event.preventDefault();publish('running');}
  });
  document.getElementById('desktop')?.addEventListener('pointermove',event=>{
    if(phase!=='running'||obstruction())return;
    if(event.target.closest?.('.os-window,.desktop-menubar,.taskbar,button,a,input,select,textarea,[role="dialog"]')){instance?.pointer(-10000,-10000);return;}
    instance?.pointer(event.clientX,event.clientY);
  });
  document.getElementById('desktop')?.addEventListener('pointerleave',()=>instance?.pointer(-10000,-10000));
  for(const name of ['tang:world-changed','tang:scene-art-ready','tang:scene-layout-changed','tang:motion-changed','tang:desktop-lock-changed'])addEventListener(name,schedule);
  document.addEventListener('visibilitychange',schedule);reduce.addEventListener('change',schedule);
  addEventListener('resize',schedule);
  if(typeof ResizeObserver==='function')new ResizeObserver(schedule).observe(host);
  new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['data-desktop-locked','data-motion','data-scene']});
  new MutationObserver(schedule).observe(host,{childList:true,subtree:true,attributes:true,attributeFilter:['data-load-state']});
  schedule();
})();
