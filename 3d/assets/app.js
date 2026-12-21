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
   b.setAttribute('aria-disabled',String(!n&&!selected))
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
 matchMedia('(max-width:1050px)').addEventListener('change',()=>toggle(false))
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
  const go=()=>{if(flight===active){flight=null;active.cancel();location.assign(link.href)}}
  active.onfinish=go
  setTimeout(go,275)
 })
 if(!$('filters'))return
 const fields=['firm','brand','area','pref'],items=[...document.querySelectorAll('.store')]
 const simplify=t=>t.normalize('NFKC').toLowerCase().replace(/―/g,'ー').replace(/[\s‐\u2011−－–—()〒-]/gu,'').replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96))
 const searchable=items.map(s=>simplify([
   s.querySelector('h2 a').firstChild.textContent,s.querySelector('p').textContent,
   s.querySelector('.tel').textContent,s.dataset.alias||'',s.querySelector('.operator').textContent,
   ...s.dataset.brand.split('|').map(b=>({'ソフトバンク':'SoftBank',au:'エーユー'})[b]||'')
 ].join(' ')))
 const facets=items.map(({dataset:d})=>({firm:d.firm,brands:d.brand.split('|'),area:d.area,pref:d.pref}))
 const areas=new Map(items.map(s=>[s.dataset.pref,s.dataset.area]))
 // A bookmarked prefecture with no published branches must not show the entire directory.
 const emptyMessage=$('empty').textContent
 let missingPref=false
 function update(save){
  const query=$('q').value.trim().split(/\s+/u).map(simplify)
  for(const opt of $('pref').options){
   opt.disabled=!!(opt.value&&$('area').value&&areas.get(opt.value)!==$('area').value)
   if(opt.selected&&opt.disabled)$('pref').value=''
  }
  let count=0,keywordMatches=0
  const firm=$('firm').value,brand=$('brand').value,area=$('area').value,pref=$('pref').value
  const totals=new Map()
  items.forEach((el,i)=>{
   const found=query.every(word=>searchable[i].includes(word))
   if(found)keywordMatches++
   const shop=facets[i]
   const possible=found&&(!firm||firm===shop.firm)&&(!brand||shop.brands.includes(brand))
   if(possible)for(const key of [shop.area,shop.pref])totals.set(key,(totals.get(key)||0)+1)
   const match=possible&&!missingPref&&(!area||shop.area===area)&&(!pref||shop.pref===pref)
   if(el.hidden===match)el.hidden=!match
   if(match)count++
  })
  document.dispatchEvent(new CustomEvent('stores:change',{detail:{totals}}))
  $('count').textContent='検索結果　'+count+'件'
  $('empty').textContent=missingPref?'リンク先の都道府県に掲載店舗はありません。「条件を解除」で全店舗を表示できます。':emptyMessage
  $('empty').hidden=count>0
  $('broaden').hidden=count>0||!query.some(Boolean)||!keywordMatches
  if(!$('broaden').hidden)$('broaden').textContent='キーワードだけで検索（'+keywordMatches+'件）'
  const params=new URLSearchParams()
  fields.forEach(k=>{if($(k).value)params.set(k,$(k).value)})
  $('reset').disabled=!missingPref&&!params.size&&!$('q').value
  if(!file&&save)history.replaceState(null,'',location.pathname+(params.size?'?'+params:''))
 }
 const init=new URLSearchParams(location.search)
 for(const k of fields){
  $(k).value=init.get(k)||''
  if($(k).selectedIndex===-1){
    $(k).value=''
    if(k==='pref'&&/^[一-龥々]{2,3}[都道府県]$/.test(init.get(k)||''))missingPref=true
  }
  $(k).addEventListener('change',()=>{missingPref=false;update(true)})
 }
 $('q').addEventListener('input',()=>{
  const clearStale=missingPref
  missingPref=false
  update(clearStale)
 })
 const summary=document.querySelector('.summary'),filters=$('filters')
 const jump=target=>{
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'start',behavior:'instant'})
 }
 filters.tabIndex=-1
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
  missingPref=false
  for(const k of fields)$(k).value=''
  update(true)
  jump(summary)
 }
 $('reset').onclick=()=>{
  missingPref=false
  for(const k of fields.concat('q'))$(k).value=''
  update(true)
  if(!$('refine').hidden)jump(filters)
  else $('q').focus()
 }
 $('filters').hidden=$('reset').hidden=false
 update(false)
})()
