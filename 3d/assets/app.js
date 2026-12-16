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
 if(!$('filters'))return
 const fields=['firm','brand','area','pref'],items=[...document.querySelectorAll('.store')]
 const simplify=t=>t.normalize('NFKC').toLowerCase().replace(/[\s‐‑−－–—()〒-]/gu,'').replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96))
 const searchable=items.map(s=>simplify(s.textContent+(s.dataset.alias||'')))
 const areas=new Map(items.map(s=>[s.dataset.pref,s.dataset.area]))
 function update(save){
  const query=$('q').value.trim().split(/\s+/u).map(simplify)
  for(const opt of $('pref').options){
   opt.disabled=!!(opt.value&&$('area').value&&areas.get(opt.value)!==$('area').value)
   if(opt.selected&&opt.disabled)$('pref').value=''
  }
  let count=0
  items.forEach((el,i)=>{
   const match=fields.every(k=>!$(k).value||el.dataset[k].split('|').includes($(k).value))&&query.every(word=>searchable[i].includes(word))
   el.hidden=!match
   if(match)count++
  })
  $('count').textContent='検索結果　'+count+'件'
  $('empty').hidden=count>0
  const params=new URLSearchParams()
  fields.forEach(k=>{if($(k).value)params.set(k,$(k).value)})
  $('reset').disabled=!params.size&&!$('q').value
  if(!file&&save)history.replaceState(null,'',location.pathname+(params.size?'?'+params:''))
 }
 const init=new URLSearchParams(location.search)
 for(const k of fields){
  $(k).value=init.get(k)||''
  if($(k).selectedIndex===-1)$(k).value=''
  $(k).addEventListener('change',()=>update(true))
 }
 $('q').addEventListener('input',()=>update(false))
 $('reset').onclick=()=>{
  for(const k of fields.concat('q'))$(k).value=''
  update(true);$('q').focus({preventScroll:true})
 }
 $('filters').hidden=$('reset').hidden=false
 update(false)
})()
