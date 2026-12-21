'use strict';
;(()=>{
 const atlas=document.getElementById('atlas')
 if(!atlas)return
 const get=id=>document.getElementById(id)
 const pref=get('pref'),area=get('area'),summary=document.querySelector('.summary')
 const stores=[...document.querySelectorAll('.store')]
 const buttons=[...atlas.querySelectorAll('button')]
 const pins=[...atlas.querySelectorAll('[data-pin]')]
 const selection=atlas.querySelector('[data-selection]')
 atlas.querySelector('.atlas-skip').onclick=event=>{
  event.preventDefault()
  get('q').focus({preventScroll:true})
  get('filters').scrollIntoView({block:'start',behavior:'instant'})
 }
 const owner=new Map(stores.map(el=>[el.dataset.pref,el.dataset.area]))
 // Keep alternate prefectures selectable. Match the same operator, brand and
 // keyword as the list, with the location facets temporarily lifted.
 document.addEventListener('stores:change',({detail:{totals}})=>{
  const city=pref.value,region=owner.get(city)||area.value
  selection.textContent=city||region
  for(const pin of pins){
   const z=pin.dataset.pin
   pin.classList.toggle('selected',z===region)
   pin.classList.toggle('dim',!totals.has(z)||!!region&&region!==z)
  }
  for(const b of buttons){
   const {place,zone}=b.dataset
   const n=totals.get(place||zone)||0
   const selected=place?city===place:area.value===zone&&!city
   if(place)b.querySelector('b').textContent=n
   else b.setAttribute('aria-label',zone+'エリア '+n+'件')
   b.setAttribute('aria-pressed',String(selected))
   // Keep a selected location available to clear, even when a new keyword
   // leaves it with no results. Other empty locations are not tab stops.
   b.disabled=!n&&!selected
   b.setAttribute('aria-disabled',String(b.disabled))
  }
 })
 atlas.addEventListener('click',event=>{
  const b=event.target.closest('button')
  if(!b||b.getAttribute('aria-disabled')==='true')return
  const {place,zone}=b.dataset
  const selected=b.getAttribute('aria-pressed')==='true'
  if(place){
   if(area.value&&area.value!==owner.get(place))area.value=''
   pref.value=selected?'':place
  }else{
   pref.value=''
   area.value=selected?'':zone
  }
  ;(place?pref:area).dispatchEvent(new Event('change',{bubbles:true}))
  // Forward keyboard focus as well as the viewport to the updated results.
  summary.tabIndex=-1
  summary.focus({preventScroll:true})
  summary.scrollIntoView({block:'start'})
 })
 atlas.open=matchMedia('(min-width:901px)').matches
 atlas.hidden=false
})();


;
'use strict';
(()=>{
 const $=id=>document.getElementById(id),nav=$('nav'),menu=$('menu')
 function toggle(show){
  nav.classList.toggle('open',show)
  menu.setAttribute('aria-expanded',String(show))
 }
 menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')))
 document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('nav a'))toggle(false)})
 document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){e.preventDefault();toggle(false);menu.focus()}})
 // A link that becomes display:none can lose focus before matchMedia fires.
 let headerTarget=null
 document.addEventListener('focusin',e=>{
  headerTarget=nav.contains(e.target)?'nav':e.target===menu?'menu':null
 })
 document.addEventListener('pointerdown',()=>{headerTarget=null},{passive:true})
 matchMedia('(max-width:1050px)').addEventListener('change',({matches:compact})=>{
  const destination=compact&&headerTarget==='nav'?menu:
    !compact&&headerTarget==='menu'?nav.querySelector('[aria-current],a'):null
  toggle(false)
  if(destination&&scrollY<document.querySelector('header').offsetHeight)destination.focus({preventScroll:true})
 })
 const file=location.protocol==='file:'
 if(!document.body.dataset.page){
  const route=location.hash.match(/^#\/?(group|company|stores|business|about|privacy|contact|sitemap)\/?$/)
  if(route)location.replace('./'+(route[1])+'/'+(file?'index.html':''))
 }
 // A brief focus on the chosen landmark. Never intercept keyboard shortcuts,
 // new tabs, external links, downloads or reduced-motion navigation.
 let flight
 function cancelFlight(){flight?.cancel();flight=null}
 window.addEventListener('pageshow',cancelFlight)
 window.addEventListener('pagehide',cancelFlight)
 document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return
  cancelFlight()
  const link=event.target.closest('a.point, a.tile')
  if(!link||file||link.origin!==location.origin||link.target||link.hasAttribute('download')||
     event.detail===0||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const scene=link.classList.contains('tile')?link.querySelector('img'):$('city')
  if(!scene?.animate||!scene.offsetWidth)return
  const box=(link.querySelector('.landmark')||link).getBoundingClientRect(),frame=scene.getBoundingClientRect()
  const x=box.left+box.width/2-frame.left,y=box.top+box.height/2-frame.top
  const origin=x+'px '+y+'px'
  const active=scene.animate([{transformOrigin:origin,transform:'scale(1)'},{transformOrigin:origin,transform:'scale(1.075)'}],{duration:185,easing:'cubic-bezier(.32,0,.64,1)',fill:'forwards'})
  flight=active
  event.preventDefault()
  // Keep the chosen building in focus while the destination is loading.
  let navigating=false
  const go=()=>{
   if(flight!==active||navigating)return
   navigating=true
   location.assign(link.href)
   setTimeout(()=>{if(flight===active)cancelFlight()},1500)
  }
  active.onfinish=go
  setTimeout(go,275)
 })
 if(!$('filters'))return
 const fields=['firm','brand','area','pref'],items=[...document.querySelectorAll('.store')]
 const simplify=t=>t.normalize('NFKC').toLowerCase().replace(/―/g,'ー').replace(/[\s‐\u2011−－–—()〒-]/gu,'').replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96))
 const brandAliases=new Map([['ソフトバンク','SoftBank'],['au','エーユー']])
 const searchable=items.map(s=>({
  text:[
   s.querySelector('h2 a').firstChild.textContent,s.querySelector('p').textContent,
   s.querySelector('.tel').textContent,s.dataset.alias||'',s.querySelector('.operator').textContent,
   s.dataset.area,...s.dataset.brand.split('|').map(b=>brandAliases.get(b)||'')
  ].map(simplify).join(' '),
  readings:(s.dataset.reading||'').split(' ').map(simplify)
 }))
 const facets=items.map(({dataset:d})=>({firm:d.firm,brands:d.brand.split('|'),area:d.area,pref:d.pref}))
 const areas=new Map(items.map(s=>[s.dataset.pref,s.dataset.area]))
 // Validate bookmarks against the live options. Never treat an obsolete filter
 // as "all" or silently drop one half of a contradictory location.
 const emptyMessage=$('empty').textContent
 const init=new URLSearchParams(location.search)
 const unsupported=[]
 for(const k of fields){
  const options=new Map()
  for(const opt of $(k).options){
   if(!opt.value)continue
   options.set(simplify(opt.value),opt.value)
   if(k==='brand'&&brandAliases.has(opt.value))options.set(simplify(brandAliases.get(opt.value)),opt.value)
  }
  const values=new Set(init.getAll(k).filter(Boolean).map(v=>options.get(simplify(v))))
  if(values.has(undefined)||values.size>1){
   unsupported.push(k)
   $(k).value=''
  }else $(k).value=values.values().next().value||''
 }
 const conflict=$('area').value&&$('pref').value&&areas.get($('pref').value)!==$('area').value
 let issue=''
 if(conflict){
  $('area').value=$('pref').value=''
  issue='エリアと都道府県が一致しません。地域を選び直してください。'
 }else if(unsupported.length){
  const labels={firm:'運営会社',brand:'ブランド',area:'エリア',pref:'都道府県'}
  issue='リンク先の'+unsupported.map(k=>labels[k]).join('・')+'に掲載店舗はありません。「条件を解除」で全店舗を表示できます。'
 }
 const skip=document.createElement('a')
 skip.href='#results-end'
 skip.className='skip results-skip'
 skip.textContent='店舗一覧を飛ばす'
 $('results').before(skip)
 const back=$('results-end').querySelector('a')
 function update(save){
  const query=$('q').value.trim().split(/\s+/u).map(simplify).filter(Boolean)
  for(const opt of $('pref').options){
   opt.disabled=!!(opt.value&&$('area').value&&areas.get(opt.value)!==$('area').value)
   if(opt.selected&&opt.disabled)$('pref').value=''
  }
  let count=0,keywordMatches=0
  const firm=$('firm').value,brand=$('brand').value,area=$('area').value,pref=$('pref').value
  const totals=new Map()
  items.forEach((el,i)=>{
   const {text,readings}=searchable[i]
   const found=query.every(word=>text.includes(word)||readings.some(r=>r.startsWith(word)))
   if(found)keywordMatches++
   const shop=facets[i]
   const possible=found&&(!firm||firm===shop.firm)&&(!brand||shop.brands.includes(brand))
   if(possible)for(const key of [shop.area,shop.pref])totals.set(key,(totals.get(key)||0)+1)
   const match=possible&&!issue&&(!area||shop.area===area)&&(!pref||shop.pref===pref)
   if(el.hidden===match)el.hidden=!match
   if(match)count++
  })
  document.dispatchEvent(new CustomEvent('stores:change',{detail:{totals}}))
  $('count').textContent='検索結果　'+count+'件'
  $('empty').textContent=issue||emptyMessage
  $('empty').hidden=count>0
  skip.hidden=$('results-end').hidden=!count
  $('broaden').hidden=count>0||!query.some(Boolean)||!keywordMatches
  if(!$('broaden').hidden)$('broaden').textContent='キーワードだけで検索（'+keywordMatches+'件）'
  const params=new URLSearchParams()
  fields.forEach(k=>{if($(k).value)params.set(k,$(k).value)})
  $('reset').disabled=!issue&&!params.size&&!$('q').value
  if(!file&&save)history.replaceState(null,'',location.pathname+(params.size?'?'+params:''))
 }
 for(const k of fields)$(k).addEventListener('change',()=>{issue='';update(true)})
 $('q').addEventListener('input',()=>{
  const clearStale=!!issue
  issue=''
  update(clearStale)
 })
 const summary=document.querySelector('.summary'),filters=$('filters')
 const jump=target=>{
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'start',behavior:'instant'})
 }
 filters.tabIndex=-1
 skip.onclick=event=>{event.preventDefault();jump(back)}
 back.onclick=event=>{event.preventDefault();jump(filters)}
 $('refine').onclick=()=>jump(filters)
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(([entry])=>{
   $('refine').hidden=entry.boundingClientRect.bottom>0
  })
  observer.observe(filters)
 }else $('refine').hidden=false
 $('q').addEventListener('keydown',event=>{
  if(event.key==='Enter'&&!event.isComposing&&event.keyCode!==229){
   event.preventDefault()
   jump(summary)
  }
 })
 $('broaden').onclick=()=>{
  issue=''
  for(const k of fields)$(k).value=''
  update(true)
  jump(summary)
 }
 $('reset').onclick=()=>{
  issue=''
  for(const k of fields.concat('q'))$(k).value=''
  update(true)
  if(!$('refine').hidden)jump(filters)
  else $('q').focus()
 }
 $('filters').hidden=$('reset').hidden=false
 update(false)
})()

;
// Text-only magnification can change the type while leaving the viewport intact.
;(()=>{
 const brand=document.querySelector('header .logo')
 const label=document.querySelector('.point[data-i] span')
 if(!brand||!window.ResizeObserver)return
 function fitText(){
   // Compare the actual type against the normal upper bounds of the header
   // and map labels. Only the layout changes, never the user's font size.
   const w=document.documentElement.clientWidth
   const font=el=>parseFloat(getComputedStyle(el).fontSize)
   const large=font(brand)>Math.max(20,Math.min(30,w*.018))||
     (label&&font(label)>Math.max(16,Math.min(22,w*.012)))
   document.documentElement.toggleAttribute('data-large-type',!!large)
 }
 // Do not resize a monitored element inside a ResizeObserver delivery.
 let pending=0
 const observer=new ResizeObserver(()=>{
   if(!pending)pending=requestAnimationFrame(()=>{pending=0;fitText()})
 })
 observer.observe(brand)
 if(label)observer.observe(label)
 observer.observe(document.documentElement)
 fitText()
})()
