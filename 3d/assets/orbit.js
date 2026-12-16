'use strict'
const $=id=>document.getElementById(id)
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v))
const labels=Array.from(document.querySelectorAll('[data-i]'))
const banner=document.querySelector('.banner')
const stage=banner?.querySelector('.backdrop')||$('stage'),canvas=$('city')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const motionKey='libertas:motion-paused'
function wasStopped(){
 try{return sessionStorage.getItem(motionKey)==='1'}catch{return false}
}
// Banner layouts use the same buildings and renderer with page-specific cameras.
const shots={
 about:     {district:0,yaw:-.41,pitch:.52,extent:7.0},
 group:     {yaw:.08,pitch:.58,extent:17.4},
 business:  {yaw:-.36,pitch:.48,extent:14.7,spokes:true},
 company:   {district:2,yaw:1.08,pitch:.62,extent:7.3},
 stores:    {yaw:.49,pitch:.91,extent:21.1},
 privacy:   {district:4,yaw:2.62,pitch:.73,extent:7.2},
 '404.html':{yaw:1.62,pitch:.67,extent:13.8}
}
const shot=banner?(shots[document.body.dataset.page]||shots.group):null
const district=shot?shot.district:Number($('view').dataset.district),solo=Number.isInteger(district)
const focusYaw=shot?.yaw??(solo?[.62,-.46,.17,1.2,-1.24,2.6][district]:0)
const basePitch=shot?.pitch??(solo?.6:.685)
const sites=solo?[{x:0,z:0,design:district}]:Array.from({length:6},(_,i)=>{
 const a=i*tau/6-pi/2
 return {x:cos(a)*9.35,z:sin(a)*9.35}
})
const cam={x:0,z:0,pitch:basePitch,yaw:focusYaw,cx:.68,cy:.58}
const arcs=solo?[]:sites.map((s,i)=>({
 a:[s.x,1.2,s.z],b:[sites[(i+1)%6].x,1.2,sites[(i+1)%6].z],
 clr:[.18,.59,.88],lift:1.75,thick:.045,intensity:.72,phase:i*.13}))
if(shot?.spokes)for(const [i,s] of sites.entries()){
 arcs.push({a:[0,1.62,0],b:[s.x,1.35,s.z],clr:[.34,.8,1],lift:2.5,thick:.048,intensity:.6,phase:i*.21})
}
const particles=[]
const params=new Float32Array(42*4)
const colors=[[.30,.75,.98],[.38,.89,.96],[.54,.70,1],[.44,.84,1],[.29,.79,.95],[.54,.79,1]]
const height=solo?[[2.7,4.5,3.2,2.5,1.9,1.6],[3.2,2.1,4.45,3,1.6,2.6],[4.65,2.8,1.6,1.9,2.6,3],[2.5,4.1,1.8,2.8,4,1.65],[2,2.65,3.4,4.25,3.45,2],[2.85,3.6,1.6,2.2,2.35,4.35]][district]:[2.18,3.7,2.56,2.04,2.85,1.8]
let visible=true,paused=reduced.matches||wasStopped(),dirty=true,seconds=0,raf=0,last=0,renderer,compact=false
for(let i=0;i<sites.length;i++){
 const rgb=colors[solo?district:i]
 for(let k=0;k<6;k++)params.set([...rgb,height[k]],(i*6+k)*4)
 params.set([...rgb,1],(36+i)*4)
}
function update(){
 dirty=true
 if(renderer&&visible&&!raf&&!document.hidden)raf=requestAnimationFrame(tick)
}
function resize(){
 cam.w=stage.clientWidth;cam.h=stage.clientHeight
 compact=shot?matchMedia("(max-width:680px)").matches:stage.offsetTop>0
 const ratio=Math.min(1.65,devicePixelRatio||1,Math.sqrt((shot?1100000:1950000)/Math.max(1,cam.w*cam.h)))
 renderer.resize(Math.round(cam.w*ratio),Math.round(cam.h*ratio))
 update()
}
// Keep the geometry and projected labels while only the shader clock advances.
let ribbons
function draw(project){
 if(!project&&ribbons){renderer.draw(cam,seconds,params,-1,ribbons,0);return}
 const {w,h}=cam
 if(shot){
  const tablet=!compact&&w<=900
  cam.cx=compact?.5:tablet?.8:.733
  cam.cy=compact?(solo?.742:.65):(solo?.711:.615)
  const span=compact?.76:tablet?.79:.855
  const widthLimit=solo?(compact?.39:.35)/5.8:(compact?.84:tablet?.52:.49)/22
  cam.sx=cam.sy=Math.min(w*widthLimit,h*span/shot.extent)
  ribbons=lineData();renderer.draw(cam,seconds,params,-1,ribbons,0)
  return
 }
 if(solo){
  cam.cx=compact?.5:.715
  cam.cy=compact?.608:.65
  cam.sx=cam.sy=Math.min(w*(compact?.128:.062),h*.119)
  ribbons=lineData();renderer.draw(cam,seconds,params,-1,ribbons,0)
  return
 }
 cam.cx=compact?.5:.684
 cam.cy=compact?.572:.591
 const unit=Math.min(w*(compact?.965:.602)/25,h*(compact?.91:.729)/19.7)
 cam.sx=unit;cam.sy=unit
 ribbons=lineData();renderer.draw(cam,seconds,params,-1,ribbons,0)
 const stageTop=stage.offsetTop
 const rects=[]
 const center=project3(0,compact?2.38:2.55,0)
 const menuBottom=compact?2:$('menu').parentElement.offsetHeight+14
 const sizes=labels.map(button=>[button.offsetWidth,button.offsetHeight])
 $('hub').style.left=center.x.toFixed(1)+'px'
 $('hub').style.top=(stageTop+center.y).toFixed(1)+'px'
 labels.forEach((button,i)=>{
  const site=sites[i],p=project3(site.x,3.98,site.z)
  const [width,height]=sizes[i]
  const lowX=(compact?0:w*.372)+width*.5+6,hiX=w-width*.5-6
  const top=menuBottom+height
  const bottom=h-(compact?12:104)
  let y=clamp(p.y-(compact?1:9),top,bottom),x=clamp(p.x,lowX,hiX)
  for(const b of rects){
    if(Math.abs(b.x-x)<(width+b.width)*.5+5 && Math.abs(b.y-y)<height+6)y=clamp(b.y+(b.y<y?1:-1)*(height+8),top,bottom)
  }
  rects.push({x,y,width})
  button.style.left=x.toFixed(1)+'px'
  button.style.top=(y+stageTop).toFixed(1)+'px'
 })
}
function tick(now){
 raf=0
 if(document.hidden||!visible||!renderer)return
 const dt=Math.min(.095,(now-last)/1000)
 if(dirty||(!paused&&dt>=(compact?.055:.045))){
   if(!paused)seconds+=dt
   last=now;draw(dirty);dirty=false
 }
 if(!paused)raf=requestAnimationFrame(tick)
}
function motion(){
 const title=paused?'動きを再生':'動きを止める'
 $('motion').title=title;$('motion').setAttribute('aria-label',title)
 $('motion').setAttribute('aria-pressed',String(paused))
 update()
}
// Keep the parent link over the matching landmark in the still artwork.
let stillObserver
function placeStill(){
 if(renderer||!$('hub'))return
 const w=stage.clientWidth,h=stage.clientHeight,phone=stage.offsetTop>0
 const scale=phone?Math.max(w/390,h/466):Math.max(w/1560,h/900)
 $('hub').style.left=(phone?w*.5:w*.72-56.16*scale)+'px'
 $('hub').style.top=(stage.offsetTop+h*.5+(phone?6:14)*scale)+'px'
 stage.classList.add('still')
}
function fallback(){
 renderer=null;document.body.classList.add('no-gl')
 if(banner)banner.dataset.render='still'
 if($('hub')&&!stillObserver){
   stillObserver=new ResizeObserver(placeStill)
   stillObserver.observe(stage)
 }
 placeStill()
}
function start(){
 try{renderer=initGL(canvas)}catch(e){console.warn(e.message);fallback();return}
 document.body.classList.remove('no-gl')
 $('motion').onclick=()=>{
   paused=!paused
   try{if(paused)sessionStorage.setItem(motionKey,'1');else sessionStorage.removeItem(motionKey)}catch{}
   motion()
 }
 const sync=()=>{paused=reduced.matches||wasStopped();motion()}
 reduced.addEventListener('change',sync)
 window.addEventListener('pageshow',e=>{if(e.persisted)sync()})
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
 canvas.addEventListener('webglcontextrestored',()=>{
  try{renderer=initGL(canvas);stage.classList.remove("still");document.body.classList.remove('no-gl');if(banner)delete banner.dataset.render;resize()}
  catch(e){console.warn(e.message);fallback()}
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else update()})
 new IntersectionObserver(([v])=>{
   if(visible!==v.isIntersecting){visible=v.isIntersecting;if(!visible){cancelAnimationFrame(raf);raf=0}else update()}
 }).observe(stage)
 motion()
 try{resize()}catch(e){console.warn(e.message);fallback();return}
 new ResizeObserver(()=>{if(renderer)resize()}).observe(stage)
 document.fonts.ready.then(update)
}
// On the directory let the visible card paint before allocating the 3D scene.
const firstCard=document.querySelector('.tiles .tile img')
if(firstCard&&!reduced.matches){
 const paintCard=firstCard.decode().catch(()=>{})
 const deadline=new Promise(resolve=>setTimeout(resolve,400))
 Promise.race([paintCard,deadline]).then(()=>requestAnimationFrame(()=>{
   // Allow the first visible company image and fonts to reach the screen.
   setTimeout(start,matchMedia('(max-width:680px)').matches?115:0)
 }))
}else start()
