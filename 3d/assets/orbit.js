'use strict'
const $=id=>document.getElementById(id)
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v))
const labels=Array.from(document.querySelectorAll('[data-i]'))
const banner=document.querySelector('.banner')
const stage=banner?.querySelector('.backdrop')||$('stage'),canvas=$('city')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
// Banner layouts use the same buildings and renderer with page-specific cameras.
const shots={
 about:     {emblem:true,yaw:-.26,pitch:.37,extent:6.3},
 group:     {yaw:.08,pitch:.58,extent:17.4},
 contact:   {yaw:.26,pitch:.70,extent:18.2,spokes:true},
 sitemap:   {yaw:-.29,pitch:.77,extent:20.4},
 business:  {yaw:-.36,pitch:.48,extent:14.7,spokes:true},
 company:   {emblem:true,yaw:-.26,pitch:.37,extent:6.3},
 stores:    {yaw:.49,pitch:.91,extent:21.1},
 privacy:   {district:4,yaw:2.62,pitch:.73,extent:7.2},
 '404.html':{yaw:1.62,pitch:.67,extent:13.8}
}
const shot=banner?(shots[document.body.dataset.page]||shots.group):null
const district=shot?shot.district:Number($('view').dataset.district),solo=Number.isInteger(district)
const focusYaw=shot?.yaw??(solo?[.62,-.46,.17,1.2,-1.24,2.6][district]:0)
const basePitch=shot?.pitch??(solo?.6:.685)
const emblemOnly=shot?.emblem===true
if(emblemOnly)stage.dataset.scene='emblem'
const sites=emblemOnly?[]:solo?[{x:0,z:0,design:district}]:Array.from({length:6},(_,i)=>{
 const a=i*tau/6-pi/2
 return {x:cos(a)*9.35,z:sin(a)*9.35}
})
const cam={x:0,z:0,pitch:basePitch,yaw:focusYaw,cx:.68,cy:.58}
const arcs=solo?[]:sites.map((s,i)=>({
 a:[s.x,1.2,s.z],b:[sites[(i+1)%6].x,1.2,sites[(i+1)%6].z],
 clr:[.18,.59,.88],lift:1.75,thick:.045,intensity:.72,phase:i/6+.055}))
if(!shot&&!solo)for(const [i,s] of sites.entries()){
 const color=districtTints[i].map((c,k)=>c*.48+[.12,.58,1][k]*.52)
 arcs.push({a:[s.x,.52,s.z],b:[s.x*.365,.44,s.z*.365],clr:color,lift:.59,thick:.032,intensity:.29,phase:i/6})
}
if(shot?.spokes)for(const [i,s] of sites.entries()){
 arcs.push({a:[0,1.62,0],b:[s.x,1.35,s.z],clr:[.34,.8,1],lift:2.5,thick:.048,intensity:.6,phase:i/6})
}
const particles=[]
const params=new Float32Array(42*4)
const colors=districtTints
// One skyline per company, shared by the overview, district and directory.
const heights=[[2.7,4.5,3.2,2.5,1.9,1.6],[3.2,2.1,4.45,3,1.6,2.6],[4.65,2.8,1.6,1.9,2.6,3],[2.5,4.1,1.8,2.8,4,1.65],[2,2.65,3.4,4.25,3.45,2],[2.85,3.6,1.6,2.2,2.35,4.35]]
const overview=!shot&&!solo
const limited=navigator.connection?.saveData||navigator.hardwareConcurrency<=4
// Touch WebKit may discard a composited surface while the browser chrome moves.
// Keep its last completed frame and avoid a second, asynchronous canvas owner.
const retain=/iPhone|iPad|iPod/.test(navigator.userAgent)||
  (navigator.maxTouchPoints>1&&(navigator.platform==='MacIntel'||CSS.supports('-webkit-touch-callout','none')))
if(retain)stage.classList.add('retained')
const entryURL=document.currentScript?.src&&new URL(document.currentScript.src)
const renderURL=entryURL&&new URL('city.js'+entryURL.search,entryURL).href
let introStart,slowFrames=0,eco=limited,highlight=-1
const newVisit=performance.getEntriesByType('navigation')[0]?.type==='navigate'
const withinSite=!!window.navigation?.activation?.from?.url||!!document.referrer
const initialVisit=overview&&newVisit&&!withinSite&&!location.hash
const approaching=newVisit&&(solo||emblemOnly)
let visible=true,dirty=true,seconds=0,raf=0,last=0,renderer,compact=false
for(let i=0;i<sites.length;i++){
 const rgb=colors[solo?district:i]
 const heightsForSite=heights[solo?district:i]
 for(let k=0;k<6;k++)params.set([...rgb,heightsForSite[k]*(solo?1:.88)],(i*6+k)*4)
 params.set([...rgb,1],(36+i)*4)
}
function update(){
 dirty=true
 if(renderer&&(visible||!presented)&&!raf&&!document.hidden)raf=requestAnimationFrame(tick)
}
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight
 if(w<2||h<2)return
 compact=shot?matchMedia("(max-width:680px)").matches:stage.offsetTop>0
 const budget=eco?1130000:compact?1430000:shot?1940000:2940000
 const ratio=Math.min(eco?2:compact?3:2.25,Math.max(devicePixelRatio||1,eco?1:compact?1.55:1.18),Math.sqrt(budget/(w*h)))
 // Measuring a new CSS box must never clear the currently displayed pixels.
 // Each frame carries its own buffer dimensions, including on the worker.
 // On iOS even a single intrinsic-size change can invalidate the layer.
 // Project into the new CSS aspect ratio using the original backing store.
 if(!retain||!cam.pw){
   cam.pw=Math.round(w*ratio);cam.ph=Math.round(h*ratio)
 }
 cam.w=w;cam.h=h;cam.eco=eco
 // Zoom can move the stage below the fold. Keep the links focusable at
 // their new positions while offscreen rendering sleeps.
 if(overview&&renderer&&!visible&&presented)positionLandmarks(frameOverview(w,h))
 update()
}
function frameOverview(w,h){
 cam.cx=compact?.5:.684
 cam.cy=compact?.572:.591
 const unit=Math.min(w*(compact?.907:.578)/25,h*(compact?.872:.697)/19.7)
 cam.sx=unit;cam.sy=unit
 return unit
}
// Keep the geometry and projected labels while only the shader clock advances.
let ribbons
function draw(project){
 if(!project&&ribbons){renderer.draw(cam,seconds,params,highlight,ribbons,0);return}
 const {w,h}=cam
 if(shot){
  const tablet=!compact&&w<=900
  cam.cx=compact?.5:tablet?.8:.733
  cam.cy=compact?(solo?.742:.65):(solo?.711:.615)
  if(emblemOnly){
    cam.cy=compact?.751:tablet?.762:.774
    cam.sx=cam.sy=.846*Math.min(w*(compact?.84:tablet?.395:.39)/7,h*(compact?.81:.775)/shot.extent)
    ribbons=lineData();renderer.draw(cam,seconds,params,-1,ribbons,0)
    return
  }
  const span=compact?.76:tablet?.79:.855
  const widthLimit=solo?(compact?.39:.35)/5.8:(compact?.84:tablet?.52:.49)/22
  cam.sx=cam.sy=.93*Math.min(w*widthLimit,h*span/shot.extent)
  ribbons=lineData();renderer.draw(cam,seconds,params,-1,ribbons,0)
  return
 }
 if(solo){
  // In a stacked layout the header and copy are already outside the canvas.
  const bar=compact?0:document.querySelector('header').offsetHeight
  const {left,right,top,bottom}=renderer.bounds
  const scale=Math.min(w*(compact?.78:.36)/(right-left),(h-bar)*(compact?.74:.80)/(bottom-top))
  cam.cx=(compact?.5:.715)-(left+right)*scale/(2*w)
  cam.cy=((h+bar)-(top+bottom)*scale)/(2*h)
  cam.sx=cam.sy=scale
  ribbons=lineData();renderer.draw(cam,seconds,params,-1,ribbons,0)
  return
 }
 const unit=frameOverview(w,h)
 ribbons=lineData();renderer.draw(cam,seconds,params,highlight,ribbons,0)
 positionLandmarks(unit)
}
function positionLandmarks(unit){
 const {w,h}=cam
 const stageTop=stage.offsetTop
 // In text-only zoom the links join the flow below the map. Their hit
 // regions remain projected over the buildings relative to #view.
 const separateLabels=document.documentElement.hasAttribute('data-large-type')
 const rects=[]
 const center=project3(0,markY,0)
 const menuBottom=compact?2:$('menu').parentElement.offsetHeight+14
 const sizes=labels.map(button=>[button.offsetWidth,button.offsetHeight])
 positionHub(center.x,stageTop+center.y,unit*center.f*markWidth)
 labels.forEach((button,i)=>{
  const site=sites[i],p=project3(site.x,4.4,site.z)
  const [width,height]=sizes[i]
  const lowX=(compact?0:w*.372)+width*.5+6,hiX=w-width*.5-6
  const top=menuBottom+height
  const bottom=h-(compact?10:24)
  let y=clamp(p.y-(compact?9:19),top,bottom),x=clamp(p.x,lowX,hiX)
  // Leave the roofs and logo visible by labelling front districts at street level.
  if(i>=2&&i<=4){
   const foot=project3(site.x,.1,site.z+2.75)
   y=clamp(foot.y+height+(compact?6:10),top,bottom)
  }else if(i===0&&compact){
   y=clamp(y-10,top,bottom)
  }
  for(const b of rects){
    if(Math.abs(b.x-x)<(width+b.width)*.5+5 && Math.abs(b.y-y)<height+6)y=clamp(b.y+(b.y<y?1:-1)*(height+8),top,bottom)
  }
  rects.push({x,y,width})
  button.style.left=x.toFixed(1)+'px'
  button.style.top=(y+stageTop).toFixed(1)+'px'
  const anchor=project3(site.x,1.67,site.z)
  const target=button.querySelector('.landmark')
  if(target){
   target.style.left=(separateLabels?anchor.x:width*.5+anchor.x-x).toFixed(1)+'px'
   target.style.top=(separateLabels?stageTop+anchor.y:height+anchor.y-y).toFixed(1)+'px'
   target.style.width=Math.max(46,unit*anchor.f*5.94).toFixed(1)+'px'
   target.style.height=Math.max(44,unit*anchor.f*5.58).toFixed(1)+'px'
  }
 })
}
function tick(now){
 raf=0
 if(document.hidden||(!visible&&presented)||!renderer||!cam.pw)return
 const paused=reduced.matches
 const elapsed=(now-last)/1000
 const dt=Math.min(.095,elapsed)
 if(introStart===undefined)introStart=now
 if(paused||!(initialVisit||approaching))introStart=now-2000
 cam.entrance=initialVisit?clamp((now-introStart)/1190,0,1):1
 if(approaching)cam.zoom=1-.115*(1-clamp((now-introStart)/580,0,1))**3
 // Lower fill rate once on slow devices. Don't penalize a tab switch.
 if(!eco&&elapsed<.32&&elapsed>.112&&++slowFrames===11){
   eco=true;if(!retain)resize()
 }else if(elapsed<.085)slowFrames=0
 if(dirty||(!paused&&dt>=(cam.entrance<1?.029:eco?.062:compact?.044:.032))){
   if(!paused)seconds+=dt
   last=now
   try{
     draw(dirty)
     dirty=false
     if(stage.dataset.render!=='worker')present()
   }catch(e){console.warn(e.message);fallback();return}
 }
 if(visible&&!paused&&!raf)raf=requestAnimationFrame(tick)
}
// Keep the parent link over the matching landmark in the still artwork.
function positionHub(x,y,size){
 const hit=$('hub')
 hit.style.left=x.toFixed(1)+'px'
 hit.style.top=y.toFixed(1)+'px'
 hit.style.width=hit.style.height=Math.max(44,size*1.1).toFixed(1)+'px'
}
// Reveal the canvas only after actual pixels have been submitted.
let presented=false
function present(){
 if(presented||!renderer)return
 presented=true
 stage.classList.remove('still','preparing')
 document.body.classList.remove('no-gl')
 if(banner)delete banner.dataset.render
}
function placeStill(){
 if(renderer||!$('hub'))return
 const w=stage.clientWidth,h=stage.clientHeight,phone=stage.offsetTop>0
 const scale=phone?Math.min(w/390,h/422):Math.min(w/1560,h/900)
 if(!stage.classList.contains('still'))stage.classList.add('preparing')
 // The compact still is a 390 × 422 render. Retain the same six direct links
 // if WebGL is unavailable or lost, including in a landscape letterbox.
 if(phone){
   compact=true
   const unit=390*.907/25*scale
   Object.assign(cam,{w,h,cx:.5,cy:.5+.072*422*scale/h,sx:unit,sy:unit})
   positionLandmarks(unit)
 }else{
   const unit=Math.min(1560*.578/25,900*.697/19.7)*scale
   compact=false
   Object.assign(cam,{w,h,cx:.684,cy:.5+.091*900*scale/h,sx:unit,sy:unit})
   positionLandmarks(unit)
 }
}
function fallback(){
 presented=false;renderer=null;stage.classList.add('still');document.body.classList.add('no-gl')
 if(banner)banner.dataset.render='still'
 placeStill()
}
function sceneOptions(){
 return {emblemOnly,solo,sites,limited,retain,cam:{yaw:cam.yaw,pitch:cam.pitch},
   fitHeights:solo&&!shot?heights[district]:null,
   smallBanner:matchMedia('(max-width:680px)').matches,highQuality:!eco&&!retain}
}
// On compact screens let the GPU thread prepare its own WebGL context.
// Send geometry once per resize, and coalesce animation ticks while busy.
async function prepareWorker(){
 let worker,timeout,transferred=false
 const drop=()=>{
   clearTimeout(timeout)
   worker?.terminate()
   if(transferred)fallback()
   else prepare()
 }
 try{
   const scene=sceneOptions()
   if(!solo){
     const photo=new Image()
     photo.src=emblemImage
     await photo.decode()
     scene.art=await createImageBitmap(photo)
   }
   worker=new Worker(renderURL)
   const surface=canvas.transferControlToOffscreen()
   transferred=true
   let busy=false,waiting,version=0
   function paint(frame){
     busy=true
     if(!presented)timeout=setTimeout(drop,4500)
     worker.postMessage(frame)
   }
   worker.onmessage=({data})=>{
     if(data==='lost'){drop();return}
     if(data==='painted'){
       clearTimeout(timeout);present()
       busy=false
       if(waiting){const next=waiting;waiting=null;paint(next)}
       return
     }
     if(!data?.ready)return
     clearTimeout(timeout)
     renderer={
       bounds:data.bounds,
       draw(cam,time,params,active,arcs){
         const next={cam:{...cam},time,active}
         if(version!==arcs.version||waiting?.arcs){
           version=arcs.version;next.arcs=arcs;next.version=version
         }
         if(busy)waiting=next
         else paint(next)
       }
     }
     stage.dataset.render='worker'
     resize()
   }
   worker.onerror=drop
   timeout=setTimeout(drop,4500)
   worker.postMessage({canvas:surface,scene,params},scene.art?[surface,scene.art]:[surface])
 }catch{drop()}
}
// Spread GL preparation across short tasks. Keep the normal links responsive.
function prepare(){
 if(retain&&!cam.pw){
   resize()
   if(cam.pw){canvas.width=cam.pw;canvas.height=cam.ph}
 }
 const iterator=initGL(canvas,sceneOptions())
 function advance(){
  try{
   const began=performance.now()
   for(;;){
    const step=iterator.next()
    if(step.done){
     renderer=step.value
     stage.dataset.render='main'
     resize()
     return
    }
    if(!reduced.matches&&performance.now()-began>=6){
     setTimeout(advance,0)
     return
    }
   }
  }catch(e){console.warn(e.message);fallback()}
 }
 advance()
}
function start(){
 if(overview)for(const link of labels){
   const target=document.createElement('span')
   target.className='landmark'
   target.setAttribute('aria-hidden','true')
   link.append(target)
   const light=on=>{
     const next=on?Number(link.dataset.i):-1
     if(next===highlight)return
     highlight=next
     if(renderer)update()
   }
   link.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')light(true)})
   link.addEventListener('pointerleave',()=>light(false))
   link.addEventListener('focus',()=>light(true))
   link.addEventListener('blur',()=>light(false))
 }
 // Display the matching poster and its links together on retained surfaces.
 if(overview&&(retain||stage.offsetTop>0))placeStill()
 const sync=()=>{last=performance.now();resize()}
 reduced.addEventListener('change',sync)
 window.addEventListener('pageshow',e=>{if(e.persisted)sync()})
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
 canvas.addEventListener('webglcontextrestored',prepare)
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else update()})
 new IntersectionObserver(([v])=>{
   if(visible!==v.isIntersecting){
     visible=v.isIntersecting
     if(!visible&&presented){
       cancelAnimationFrame(raf);raf=0
       if(overview&&renderer&&dirty)positionLandmarks(frameOverview(cam.w,cam.h))
     }else update()
   }
 }).observe(stage)
 const mobileWorker=!retain&&renderURL&&location.protocol!=='file:'&&innerWidth<=900&&!reduced.matches&&
   window.Worker&&window.OffscreenCanvas&&canvas.transferControlToOffscreen&&window.createImageBitmap
 const launchScene=()=>mobileWorker?prepareWorker():prepare()
 if(overview&&mobileWorker){
   // Give the small, interactive poster a paint before worker setup.
   requestAnimationFrame(()=>requestAnimationFrame(launchScene))
 }else launchScene()
 // Text-only zoom and font swaps may move a fixed-size canvas relative to
 // its links. Observe the copy and text, never the positioned hit targets.
 const layout=new ResizeObserver(()=>{
   if(renderer)resize()
   else if(overview&&(stage.classList.contains('preparing')||stage.classList.contains('still')))placeStill()
 })
 layout.observe(stage)
 if(overview){
   layout.observe(document.querySelector('#view .copy'))
   for(const label of labels)layout.observe(label.querySelector('span:not(.landmark)'))
 }
 if(retain){
   let settling
   const refresh=()=>{
     clearTimeout(settling)
     settling=setTimeout(()=>{if(visible&&!document.hidden&&renderer)sync()},140)
   }
   window.visualViewport?.addEventListener('resize',refresh,{passive:true})
   window.addEventListener('pageshow',refresh)
 }
 document.fonts.ready.then(()=>{if(renderer)update();else if(overview&&(retain||stage.classList.contains('preparing')))placeStill()})
}
// Let type and the first listing paint before preparing a large scene.
const firstCard=document.querySelector('.tiles .tile img')
if(!reduced.matches&&document.body.dataset.page==='stores'){
 const launch=()=>requestAnimationFrame(()=>setTimeout(start,32))
 if('requestIdleCallback' in window)requestIdleCallback(launch,{timeout:350})
 else launch()
}else if(!reduced.matches&&(firstCard||overview)){
 const firstPaint=firstCard?firstCard.decode().catch(()=>{}):document.fonts.load('16px UD','未来').catch(()=>{})
 const deadline=new Promise(resolve=>setTimeout(resolve,260))
 Promise.race([firstPaint,deadline]).then(()=>requestAnimationFrame(()=>setTimeout(start,0)))
}else start()
