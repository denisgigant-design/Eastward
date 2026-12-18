const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s))
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const products=[
['Edena','Eden','Genesis 2','#7ee5a8','A fig splits open in the garden. Green leaves give way to the milky fruit, with jasmine lingering on the skin.',['Fig leaf','Jasmine','Ripe fig'],['A green snap, like a stem just broken.','White petals soften the sharp green opening.','Soft fruit and a trace of milky sweetness.']],
['Sinai','The Exodus','Exodus 19','#ffb467','Morning light reaches the mountain. Bergamot cuts through the dry air, followed by cinnamon and the warmth of cedar.',['Bergamot','Cinnamon','Cedarwood'],['Bitter citrus oil from the peel.','A warm curl of spice beneath the citrus.','Dry, resinous wood that stays close to the skin.']],
['Sheba','The reign of Solomon','1 Kings 10','#ff809d','A queen arrives bearing spices. Pomegranate and damask rose unfold over a slow, honeyed amber.',['Pomegranate','Damask rose','Amber'],['Tart red fruit with a juicy bite.','A deep floral heart with a peppery edge.','A warm accord of resin and vanilla.']],
['Patmos','The Revelation','Revelation 1','#94c4ff','On the island after dusk, salt hangs in the air. Cool iris settles into a fine trail of frankincense.',['Sea salt','Iris','Frankincense'],['A cool mineral accord, like spray on stone.','Soft, powdery orris with a violet edge.','A thread of incense with a citrus lift.']],
['Discovery','All four extraits','Miniatures','#ffdaab','Edena, Sinai, Sheba and Patmos in miniature. Wear each one on its own, from the first light of day to the last hours of night.']
].map(([name,era,verse,tint,story,notes,lines],i)=>({name,era,verse,tint,story,notes,lines,id:name.toLowerCase(),price:i===4?86:165,vol:i===4?'4 × 10 ml':'75 ml'}))
const wear=i=>'<span class="wear">'+icon(i<2?'sun':'moon')+'<span class="time">'+(i<2?'Day':'Night')+'</span><i></i>'+(i%2?'Men':'Women')+'</span>'
const urls=[2,1,0,3,4,5,6,7,8,9,10,11]
const chapters=['Garden at <em>dawn</em>','Fire on the <em>mountain</em>','The queen’s <em>offering</em>','Salt on the <em>wind</em>']
function banner(p,i){
 return '<div class="campaign"><img loading="lazy" decoding="async" src="banner'+i+'.webp" alt=""><div><div class="eyebrow">'+p.name+' &nbsp; / &nbsp; Fragrance notes</div><h2>'+chapters[i]+'</h2></div></div>'
}
function scenery(p,i){
const set=i===4
const controls='<button class="toggle pack">'+icon('box')+'<span>Open box</span></button>'+(set?'<button class="toggle spin">'+icon('spin')+'Spin all</button>':'<button class="toggle cap">'+icon('cap')+'<span>Open cap</span></button><button class="toggle spray">'+icon('spray')+'Spray</button>')
return '<section id="'+p.id+'" style="--accent:'+p.tint+'" class="stage solo '+(set?'set':'')+'"><div class="wall" '+(set?'':'style="--land:url(scene'+i+'.webp);--portrait:url(scene'+i+'-portrait.webp)"')+'></div><div class="theatre"></div><div class="copy"><div class="eyebrow">'+p.era+' &nbsp;·&nbsp; '+p.verse+'</div><h2>'+p.name+(set?' <em>Set</em>':'')+'</h2>'+(set?'':wear(i))+'<p>'+p.story+'</p><div class="spec">Extrait de parfum &nbsp; · &nbsp; '+p.vol+'</div><button class="buy" data-i="'+i+'">Add to bag &nbsp; · &nbsp; €'+p.price+'</button></div><div class="actions">'+controls+'</div></section>'+
(set?'':'<section class="notes" style="--accent:'+p.tint+'">' +banner(p,i)+'<div class="notesgrid">'+p.notes.map((n,j)=>'<article class="note"><div><img loading="lazy" src="note'+urls[i*3+j]+'.webp" alt="'+n+'"></div><small>'+['Top','Heart','Base'][j]+' note</small><h3>'+n+'</h3><p>'+p.lines[j]+'</p></article>').join('')+'</div></section>')}
const themes=['A garden in winter','Light through the wilderness','Gifts fit for a queen','Stars over the island'];
function gallery(p,i){if(i===4)return '';return '<section class="winter" style="--accent:'+p.tint+'"><div class="winter-head"><div><div class="eyebrow ornament">The Christmas edit · 0'+(i+1)+'</div><h2>'+themes[i]+'</h2></div><a href="#'+p.id+'">Discover '+p.name+' ↗</a></div><div class="gallery-strip" tabindex="0" aria-label="'+p.name+' Christmas gallery">'+['Winter portrait','The art of gifting','A festive detail'].map((title,j)=>'<figure><img loading="lazy" src="winter-'+p.id+'-'+j+'.webp" alt="'+p.name+' '+title+'"><figcaption><span>0'+(j+1)+'</span>'+title+'</figcaption></figure>').join('')+'</div></section><div class="sweep" style="--accent:'+p.tint+'"><div>'+Array.from({length:4},()=>'<span>EASTWARD <i>✦</i> '+p.name.toUpperCase()+' <i>✦</i> THE SACRED COLLECTION <i>✦</i> CHRISTMAS EDIT <i>✦</i></span>').join('')+'</div></div>'}
$('main').insertAdjacentHTML('beforeend',products.map((p,i)=>scenery(p,i).replace('</section>','</section>'+gallery(p,i))).join(''))
$('#menu').innerHTML='<a href="#collection">Collection</a>'+products.map((p,i)=>'<a href="#'+p.id+'"><img alt="" src="'+p.name+(i===4?'-case':'')+'.webp">'+p.name+(i===4?' Set':'')+'</a>').join('')
$('#files').innerHTML=products.map((p,i)=>'<div class="row"><b>'+p.name+'</b>'+(i<4?'<a download href="'+p.name+'.glb">Bottle</a><a download href="'+p.name+'-travel.glb">Mini</a>':'<a download href="Discovery-complete.glb">Full set</a>')+'<a download href="'+p.name+'-case.glb">Case</a></div>').join('')
const safeGet=(k,f)=>{try{return JSON.parse(localStorage.getItem('eastward-'+k))??f}catch{return f}}
const put=(k,v)=>{try{localStorage.setItem('eastward-'+k,JSON.stringify(v));return true}catch{return false}}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let active,viewer,night=safeGet('night',false),drag,toastId
function say(s){clearTimeout(toastId);$('#status').textContent=s;toastId=setTimeout(()=>$('#status').textContent='',2100)}
function menu(v){$('#menu').hidden=!v;$('#frags').setAttribute('aria-expanded',v);$('#hamb').setAttribute('aria-expanded',v)}
$('#hamb').onclick=$('#frags').onclick=()=>menu($('#menu').hidden)
document.addEventListener('click',e=>{if(!e.target.closest('#frags,#hamb'))menu(false);if(!studio.hidden&&!e.composedPath().includes(studio)&&!e.target.closest('#studio,#light,.theatre,#prev,#next,#dots,#lidTools,.actions'))closeStudio()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);closeStudio()}})
function theme(n){night=n;document.body.classList.toggle('night',n);all('.switch button').forEach((b,j)=>b.setAttribute('aria-pressed',j===+n));if(active){apply();viewer?.refresh()}}
theme(night)
all('.switch button').forEach((b,j)=>b.onclick=()=>{theme(!!j);put('night',night);if(active.index!==-1)$('#collection').scrollIntoView()})
const defaults={'HDR light':100,'Shadow depth':100,'Light hold':100,'Liquid motion':100,Key:100,'Key angle':100,'Key height':100,Fill:100,Rim:100,Exposure:100,Backdrop:100,Shadows:100,Reflection:100,Spotlight:100,Glass:100,Liquid:100,Smoke:100,'Smoke speed':100,'Smoke height':100,Turbulence:100,'Spray mist':100,'Spray spread':100,'Note count':100,'Note size':100,'Spin speed':100,'Cap lift':100,'Spot height':100,'Spot width':100,'Spot warmth':100,'Glass clarity':100,'Liquid saturation':100,'Liquid opacity':100,'Box sheen':100,'Cap spin':100,'Shadow softness':100}
const looks=[
 {Key:112,Fill:110,Rim:124,'Spot warmth':85,'HDR light':110,Liquid:112,'Liquid opacity':92},
 {Key:106,Fill:104,Rim:95,'Spot warmth':128,'HDR light':105,Liquid:105,'Liquid opacity':94},
 {Key:116,Fill:101,Rim:116,'Spot warmth':113,'HDR light':117,Liquid:109,'Liquid opacity':94},
 {Key:115,Fill:124,Rim:136,'Spot warmth':37,'HDR light':118,Liquid:132,'Liquid opacity':93}]
const publishedLighting={"HDR light": 200, "Key": 200, "Key angle": 108, "Key height": 43, "Fill": 150, "Rim": 124, "Exposure": 113, "Backdrop": 99, "Spot warmth": 85}
const publishedLooks={
  "collection-edena": {
    "Liquid motion": 200,
    "Glass": 200,
    "Liquid": 51,
    "Smoke": 23,
    "Smoke speed": 60,
    "Smoke height": 200,
    "Turbulence": 200,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 100,
    "Cap lift": 100,
    "Glass clarity": 200,
    "Liquid saturation": 200,
    "Liquid opacity": 200,
    "Box sheen": 100,
    "Cap spin": 100
  },
  "collection-sinai": {
    "Liquid motion": 200,
    "Glass": 200,
    "Liquid": 115,
    "Smoke": 27,
    "Smoke speed": 51,
    "Smoke height": 195,
    "Turbulence": 0,
    "Spray mist": 200,
    "Spray spread": 68,
    "Note count": 99,
    "Note size": 125,
    "Spin speed": 140,
    "Cap lift": 100,
    "Glass clarity": 200,
    "Liquid saturation": 115,
    "Liquid opacity": 136,
    "Box sheen": 100,
    "Cap spin": 100
  },
  "collection-sheba": {
    "Liquid motion": 200,
    "Glass": 200,
    "Liquid": 60,
    "Smoke": 100,
    "Smoke speed": 100,
    "Smoke height": 100,
    "Turbulence": 100,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 138,
    "Cap lift": 100,
    "Glass clarity": 200,
    "Liquid saturation": 128,
    "Liquid opacity": 200,
    "Box sheen": 100,
    "Cap spin": 100
  },
  "collection-patmos": {
    "Liquid motion": 200,
    "Glass": 190,
    "Liquid": 200,
    "Smoke": 38,
    "Smoke speed": 67,
    "Smoke height": 200,
    "Turbulence": 4,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 131,
    "Cap lift": 153,
    "Glass clarity": 200,
    "Liquid saturation": 200,
    "Liquid opacity": 200,
    "Box sheen": 148,
    "Cap spin": 161
  },
  "edena": {
    "Liquid motion": 200,
    "Glass": 200,
    "Liquid": 89,
    "Smoke": 30,
    "Smoke speed": 53,
    "Smoke height": 200,
    "Turbulence": 0,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 100,
    "Cap lift": 100,
    "Glass clarity": 200,
    "Liquid saturation": 200,
    "Liquid opacity": 200,
    "Box sheen": 31,
    "Cap spin": 100
  },
  "sinai": {
    "Liquid motion": 200,
    "Glass": 200,
    "Liquid": 146,
    "Smoke": 27,
    "Smoke speed": 45,
    "Smoke height": 200,
    "Turbulence": 0,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 100,
    "Cap lift": 100,
    "Glass clarity": 200,
    "Liquid saturation": 117,
    "Liquid opacity": 118,
    "Box sheen": 57,
    "Cap spin": 100
  },
  "sheba": {
    "Liquid motion": 200,
    "Glass": 200,
    "Liquid": 50,
    "Smoke": 32,
    "Smoke speed": 26,
    "Smoke height": 200,
    "Turbulence": 0,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 100,
    "Cap lift": 100,
    "Glass clarity": 187,
    "Liquid saturation": 200,
    "Liquid opacity": 200,
    "Box sheen": 27,
    "Cap spin": 100
  },
  "patmos": {
    "Liquid motion": 100,
    "Glass": 100,
    "Liquid": 132,
    "Smoke": 100,
    "Smoke speed": 100,
    "Smoke height": 100,
    "Turbulence": 100,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 100,
    "Cap lift": 100,
    "Glass clarity": 100,
    "Liquid saturation": 100,
    "Liquid opacity": 93,
    "Box sheen": 100,
    "Cap spin": 100
  },
  "mini-edena": {
    "Liquid motion": 200,
    "Glass": 200,
    "Liquid": 200,
    "Smoke": 100,
    "Smoke speed": 100,
    "Smoke height": 100,
    "Turbulence": 100,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 100,
    "Cap lift": 100,
    "Glass clarity": 200,
    "Liquid saturation": 200,
    "Liquid opacity": 116,
    "Box sheen": 100,
    "Cap spin": 100
  },
  "mini-sinai": {
    "Liquid motion": 200,
    "Glass": 200,
    "Liquid": 200,
    "Smoke": 100,
    "Smoke speed": 100,
    "Smoke height": 100,
    "Turbulence": 100,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 100,
    "Cap lift": 100,
    "Glass clarity": 200,
    "Liquid saturation": 200,
    "Liquid opacity": 113,
    "Box sheen": 100,
    "Cap spin": 100
  },
  "mini-sheba": {
    "Liquid motion": 100,
    "Glass": 186,
    "Liquid": 184,
    "Smoke": 100,
    "Smoke speed": 100,
    "Smoke height": 100,
    "Turbulence": 100,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 100,
    "Cap lift": 100,
    "Glass clarity": 173,
    "Liquid saturation": 200,
    "Liquid opacity": 124,
    "Box sheen": 100,
    "Cap spin": 100
  },
  "mini-patmos": {
    "Liquid motion": 200,
    "Glass": 200,
    "Liquid": 200,
    "Smoke": 100,
    "Smoke speed": 100,
    "Smoke height": 100,
    "Turbulence": 100,
    "Spray mist": 100,
    "Spray spread": 100,
    "Note count": 100,
    "Note size": 100,
    "Spin speed": 100,
    "Cap lift": 100,
    "Glass clarity": 200,
    "Liquid saturation": 200,
    "Liquid opacity": 200,
    "Box sheen": 100,
    "Cap spin": 100
  }
}
const lightPresetKey=k=>'sacred-v12-'+k
const basePreset=k=>({...defaults,...publishedLighting,...publishedLooks[k]})
const preset=(i,k)=>({...basePreset(k),...safeGet(lightPresetKey(k),{})})
const clip=x=>Math.min(1,Math.max(0,x)),mod=i=>(i%4+4)%4
const stages=all('.stage').map((el,a)=>{
 let i=a-1,area=$('.theatre',el),p=products[i],items=i<0||i===4?[0,1,2,3]:[i]
 let o={el,index:i,area,items,goal:i<0||i===4?1:0,open:i<0?1:0,config:preset(i,el.id),angles:[0,0,0,0],caps:[0,0,0,0],lift:[0,0,0,0],spin:[],page:0,turn:0,focus:i<0?0:i,bursts:[],shots:[],velocity:[0,0,0,0],rpm:[0,0,0,0],capAngles:[0,0,0,0],selected:i<0||i===4?0:i,collectionPresets:i<0||i===4?products.slice(0,4).map((v,j)=>preset(j,(i<0?'collection-':'mini-')+v.id)):null}
 if(o.collectionPresets)o.config=o.collectionPresets[0]
 if(i>=0&&i!==4){
  const story=document.createElement('div')
  story.className='story';el.before(story);story.append(el);o.story=story
 }
 area.innerHTML='<div class="focus-shade"></div><div class="beam"></div>'+(i<0?'':'<img class="case poster" alt="" src="'+p.name+'-case.webp">')+items.map(j=>{
 let x=items.length>1?'calc('+(i===4?'var(--setcenter,68%)':'50%')+' + var(--step)*'+(j-1.5)+')':'var(--home,58%)'
 let style='style="--x:'+x+';--tint:'+products[j].tint+'"'
 return '<div class="pick" '+style+'><div class="shadow"></div><img class="poster" src="'+products[j].name+(i===4?'-travel':'')+'.webp?v=polish7" alt=""><button class="target" aria-label="Spin '+products[j].name+'" data-id="'+j+'"></button><button class="capHit" aria-label="Open '+products[j].name+' cap"></button></div>'}).join('')
 o.picks=all('.pick',area);o.buttons=all('.target',area);o.capButtons=all('.capHit',area)
 o.buttons.forEach((b,k)=>{
  let j=items[k]
  const nozzle=document.createElement('button')
  nozzle.className='atomise';nozzle.setAttribute('aria-label','Spray '+products[j].name)
  nozzle.onclick=()=>spray(o,j);o.picks[k].append(nozzle)
  b.onpointerdown=e=>{
   if(e.button!==0)return
   if(o!==active)select(o)
   if(o.index===-1&&o.focus!==j)choose(j,false);if(o.index===4)pickMini(o,j);o.selected=j;ui(o)
   b.setPointerCapture(e.pointerId);shine(o,j);o.velocity[j]=0
   drag={x:e.clientX,last:e.clientX,at:performance.now(),b,moved:false,j,speed:0}
  }
  b.onpointermove=e=>{
   if(drag?.b!==b)return
   let d=e.clientX-drag.x,now=performance.now()
   if(Math.abs(d)>4&&!drag.moved){drag.moved=true;o.spin[j]=null;o.velocity[j]=0;drag.start=o.angles[j]}
   if(drag.moved){o.angles[j]=drag.start+d/b.clientWidth*4.8;drag.speed=(e.clientX-drag.last)*4.8/b.clientWidth/Math.max(10,now-drag.at);drag.last=e.clientX;drag.at=now;viewer?.refresh()}
  }
  b.onpointerup=e=>{
   if(drag?.b!==b)return
   if(!drag.moved)play(o,j)
   else {o.velocity[j]=Math.max(-.013,Math.min(.013,drag.speed));viewer?.refresh()}
   drag=null
  }
  b.onpointercancel=()=>{drag=null}
  b.onclick=e=>{if(!e.detail)play(o,j)}
  const cap=o.capButtons[k]
  cap.title='Tap to lift or close · Drag to turn'
  cap.setAttribute('aria-description','Drag to rotate the cap. Press to open or close.')
  cap.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return
   if(o!==active)select(o)
   if(o.index===4)pickMini(o,j);if(o.index===-1&&o.focus!==j)choose(j,false)
   cap.setPointerCapture(e.pointerId)
   o.rpm[j]=0
   drag={cap:true,b:cap,j,id:e.pointerId,x:e.clientX,last:e.clientX,at:performance.now(),start:o.capAngles[j],speed:0,moved:false}
   shine(o,j)
  }
  cap.onpointermove=e=>{
   if(drag?.b!==cap||e.pointerId!==drag.id)return
   const dx=e.clientX-drag.x,now=performance.now()
   if(!drag.moved&&Math.abs(dx)<5)return
   drag.moved=true
   const sensitivity=4.8/Math.max(58,cap.getBoundingClientRect().width)*o.config['Cap spin']*.01
   o.capAngles[j]=drag.start+dx*sensitivity
   drag.speed=drag.speed*.28+.72*(e.clientX-drag.last)*sensitivity/Math.max(9,now-drag.at)
   drag.at=now;drag.last=e.clientX
   viewer?.refresh()
  }
  cap.onpointerup=e=>{
   if(drag?.b!==cap||e.pointerId!==drag.id)return
   let state=drag;drag=null
   if(!state.moved)toggleCap(o,j)
   else {o.rpm[j]=reduced||performance.now()-state.at>135?0:Math.min(.028,Math.max(-.028,state.speed));viewer?.refresh()}
  }
  cap.onlostpointercapture=cap.onpointercancel=()=>{if(drag?.b===cap)drag=null}
  cap.onclick=e=>{if(!e.detail)toggleCap(o,j)}
  cap.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.stopPropagation();e.preventDefault()
   o.rpm[j]=0;o.capAngles[j]+=e.key==='ArrowRight'?.36:-.36;shine(o,j)
  }
 })
 if(i>=0){
  $('.pack',el).onclick=()=>{o.manual=true;door(o,o.goal<.5?1:0)}
  if(i<4){$('.cap',el).onclick=()=>toggleCap(o,i);$('.spray',el).onclick=()=>spray(o,i)}
  else $('.spin',el).onclick=()=>play(o,4)
  let cover=document.createElement('button');cover.className='open-case';cover.setAttribute('aria-label','Open or close '+p.name+' case')
  cover.onclick=()=>$('.pack',el).click();area.append(cover)
 }
 return o
})
const lead=stages[0]
function inspectGlass(value){
 if(!studio.hidden)closeStudio()
 if(value&&Math.abs(lead.el.getBoundingClientRect().top)>3)lead.el.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})
 lead.lightAngle=0
 $('#lightAngle').value=0
 lead.detail=value
 ui(lead)
 lead.el.classList.toggle('inspecting',value)
 $('#inspect').setAttribute('aria-pressed',String(value))
 $('#inspect span').textContent=value?'Back':'Inspect'
 $('#inspect path').setAttribute('d','M15.2 15.2 21 21M7 10h6'+(value?'':'M10 7v6'))
 lead.bursts=[];for(const img of all('.ingredient',lead.area))img.remove()
 if(value){shine(lead,lead.focus);lead.sweep=performance.now()}
 viewer?.refresh()
}
$('#lightAngle').oninput=e=>{
 lead.lightAngle=e.target.valueAsNumber*.01
 lead.sweep=0
 shine(lead,lead.focus)
 viewer?.refresh()
}
$('#inspect').onclick=()=>inspectGlass(!lead.detail)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lead.detail&&!$('dialog[open]'))inspectGlass(false)})

function ui(o){
 const hero=o.index<0,kit=o.index===4
 if(!hero){
  let closed=o.goal<.5
  $('.pack span',o.el).textContent=closed?'Open box':'Close box'
  $('.pack',o.el).setAttribute('aria-pressed',!closed)
  o.el.classList.toggle('packed',closed);o.picks.forEach(p=>p.inert=closed)
 }
 for(let [k,j] of o.items.entries()){
  let box=o.picks[k],cap=o.capButtons[k],value=o.caps[j],delta=mod(j-o.focus+2)-2
  cap.setAttribute('aria-label',(value?'Close ':'Open ')+products[j].name+' cap')
  cap.setAttribute('aria-pressed',!!value)
  box.classList.toggle('uncapped',!!value)
  if(hero){
   box.dataset.place=delta;box.style.setProperty('--pos',delta)
   box.inert=delta===-2||!!(o.detail&&delta)
   o.buttons[k].setAttribute('aria-label',(delta?'Select ':'Spin ')+products[j].name)
  }
 }
 if(kit)return
 o.el.classList.add('spot-selected');o.area.style.setProperty('--at',hero?'50%':'var(--home,58%)');const p=products[o.focus],up=o.caps[o.focus]
 if(!hero){
  $('.cap span',o.el).textContent=up?'Close cap':'Open cap'
  $('.cap',o.el).setAttribute('aria-pressed',!!up)
 }else{
  $('.hero').style.setProperty('--accent',p.tint)
  if($('#intro').dataset.scent!==p.id){
    $('#intro').dataset.scent=p.id
    $('#intro').innerHTML='<a href="#'+p.id+'"><strong>'+p.name+'</strong></a>'
    $('#scentNotes').textContent=p.notes.join('  ·  ')
    $('#heroBuy').dataset.i=o.focus
    $('#explore').href='#'+p.id;$('#explore').textContent='Explore '+p.name
    for(const el of [$('#intro strong'),$('#scentNotes'),$('#explore')])reveal(el)
  }
  $('#heroCap').setAttribute('aria-pressed',!!up);$('#heroCap span').textContent=up?'Close cap':'Lift cap'
  $('#heroSpray').hidden=!up
  $('.hero').classList.toggle('raised',!!up)
  all('#dots button').forEach((b,i)=>b.setAttribute('aria-pressed',i===o.focus))
 }
}
function door(o,n){
 o.goal=n
 if(n>.5&&o.index!==4)o.selected=o.index
 if(n<.5){o.flash=null;o.rpm.fill(0);o.bursts=[];o.caps.fill(0);o.capAngles.fill(0);o.angles.fill(0);o.spin=[];o.shots=[];o.velocity.fill(0)}
 ui(o);viewer?.refresh()
}
function burst(o,j,delay=0){
 if(!o.detail&&!reduced&&o.config['Note count']>0)o.bursts.push({j,at:performance.now()+delay})
 viewer?.refresh()
}
function shine(o,j){
 const now=performance.now()
 if(o.flash?.j===j&&now-o.flash.at<500)o.flash.held=now
 else o.flash={j,at:now,held:now}
 viewer?.refresh()
}
function spin(o,j,delay=0){
 shine(o,j)
 if(o.index!==4)o.selected=j;o.el.classList.add('spot-selected');o.velocity[j]=0;o.spin[j]={at:performance.now()+delay,from:o.angles[j],duration:1840/Math.max(.35,o.config['Spin speed']/100)}
 if(!reduced){
 const b=o.buttons[o.items.indexOf(j)]
 o.area.style.setProperty('--at',o.index===-1?'50%':b.parentNode.offsetLeft+'px')
 $('.beam',o.el).style.opacity=Math.min(.85,o.config.Spotlight*.004)
 }
 viewer?.refresh()
}
function cycle(diff,turn=true){
 let o=lead
 if(o.detail&&Math.abs(o.el.getBoundingClientRect().top)>3)o.el.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})
 if(diff){
  o.caps.fill(0);o.velocity.fill(0);o.spin=[];o.travel={from:o.turn,at:performance.now()}
  for(const n of all('.ingredient',o.area))n.remove()
 }
 o.page+=diff;o.focus=mod(o.page);o.selected=o.focus;o.config=o.collectionPresets[o.focus];o.shots=[];o.bursts=[];ui(o);if(active===o)apply()
 if(turn){spin(o,o.focus,diff?345:0);burst(o,o.focus,diff?840:260)}
 viewer?.refresh()
}
function choose(j,turn=true){
 let d=mod(j-lead.focus);if(d===3)d=-1
 cycle(d,turn)
}
function ensure(o,j){
 if(o!==active)select(o)
 if(o.index===-1&&o.focus!==j)choose(j,false)
 if(o.index===4&&j!==4)pickMini(o,j)
 if(o.index>=0&&o.goal<.99){o.manual=true;door(o,1)}
}
function play(o,j){
 if(o.index===-1&&j!==o.focus){choose(j);return}
 ensure(o,j)
 if(j===4){o.items.forEach((v,k)=>spin(o,v,90*k));return}
 spin(o,j);burst(o,j,260)
}
function toggleCap(o,j){
 ensure(o,j);shine(o,j)
 o.caps[j]=1-o.caps[j]
 if(o.caps[j]){o.spin[j]=null;o.velocity[j]=0;o.bursts=[];for(let n of all('.ingredient',o.area))n.remove()}
 ui(o);viewer?.refresh()
}
function spray(o,j){
 ensure(o,j);shine(o,j)
 o.spin[j]=null;o.velocity[j]=0;o.caps[j]=1;o.selected=j;o.el.classList.add('spot-selected')
 ui(o)
 o.bursts=[];for(let n of all('.ingredient',o.area))n.remove()
 o.shots=[{j,wait:true}]
 viewer?.refresh()
}
$('#dots').innerHTML=products.slice(0,4).map((p,j)=>'<button aria-label="Show '+p.name+'" style="--colour:'+p.tint+'"><i></i></button>').join('')
all('#dots button').forEach((b,j)=>b.onclick=()=>choose(j))
$('#prev').onclick=()=>cycle(-1);$('#next').onclick=()=>cycle(1)
$('#heroCap').onclick=()=>toggleCap(lead,lead.focus)
$('#turn').onclick=()=>play(lead,lead.focus)
$('#heroSpray').onclick=()=>spray(lead,lead.focus)
let swipe
lead.el.addEventListener('pointerdown',e=>{swipe=e.target.closest('button,a,.lightTrack')?null:[e.clientX,e.clientY]})
lead.el.addEventListener('pointerup',e=>{if(!swipe)return;let dx=e.clientX-swipe[0];if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.clientY-swipe[1])*1.55)cycle(dx<0?1:-1);swipe=null})
window.addEventListener('keydown',e=>{if(active!==lead||e.target.tagName==='INPUT'||$('dialog[open]'))return;if(e.key==='ArrowRight')cycle(1);if(e.key==='ArrowLeft')cycle(-1)})
stages.forEach(ui)
function balance(){
const c=active.config,s=active.el.style
s.setProperty('--shadow',c.Shadows/100);s.setProperty('--shadow-soft',c['Shadow softness']/100);$('.beam',active.el).style.opacity=Math.min(.85,c.Spotlight*.004)
}

let studioTab='Lighting';lead.config=lead.collectionPresets[lead.focus];
function apply(){
balance()
const c=active.config
active.el.style.setProperty('--bright',c.Backdrop/100);active.el.style.setProperty('--pbr',c.Exposure/100)
const editorName=products[active.selected]
$('#studio small').textContent=(active.index===-1?'Collection':active.index===4?'Mini':'Hero')+' · '+editorName.name
$('#studio').style.setProperty('--swatch',editorName.tint)
const groups={Lighting:['HDR light','Key','Key angle','Key height','Fill','Rim','Exposure','Backdrop'],Spotlight:['Spotlight','Spot height','Spot width','Spot warmth','Light hold','Shadow depth','Shadows','Shadow softness','Reflection'],Bottle:['Glass','Glass clarity','Liquid','Liquid saturation','Liquid opacity','Liquid motion','Box sheen','Spin speed','Cap lift','Cap spin'],Atmosphere:['Smoke','Smoke speed','Smoke height','Turbulence'],Spray:['Spray mist','Spray spread','Note count','Note size']};
$('#groups').innerHTML=Object.keys(groups).map(k=>'<button aria-pressed="'+(studioTab===k)+'">'+k+'</button>').join('')
$('#sliders').innerHTML=groups[studioTab].map(k=>'<label>'+k+'<input type="range" min="0" max="200" value="'+c[k]+'" data-k="'+k+'"><output>'+c[k]+'</output></label>').join('')
$('#sliders').scrollTop=0;viewer?.refresh()}
const studio=$('#studio'),handle=$('#studio .row')
const phone=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)')
function pickMini(o,j){
 if(o.selected===j)return
 o.selected=j;o.config=o.collectionPresets[j];apply();shine(o,j)
}
function inspect(dir){
 if(active===lead){cycle(dir,false);shine(lead,lead.focus)}
 else if(active.index===4){pickMini(active,mod(active.selected+dir));door(active,1)}
 else{
  const o=stages[mod(active.index+dir)+1]
  o.manual=true;door(o,1);o.open=1
  window.scrollTo({top:o.story.offsetTop+o.story.offsetHeight-o.el.offsetHeight,behavior:'instant'})
  select(o);shine(o,o.index)
 }
}
$('#studioPrev').onclick=()=>inspect(-1);$('#studioNext').onclick=()=>inspect(1)
$('#groups').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 studioTab=b.textContent;apply();reveal($('#sliders'))
}
$('#sliders').oninput=e=>{
 const el=e.target;active.config[el.dataset.k]=+el.value;el.nextSibling.value=el.value;balance()
 active.el.style.setProperty('--bright',active.config.Backdrop/100);active.el.style.setProperty('--pbr',active.config.Exposure/100)
 if(studioTab==='Spotlight')shine(active,active.selected)
 viewer?.refresh()
}
function closeStudio(){studio.hidden=true;document.body.classList.remove('editing');$('#light').setAttribute('aria-expanded','false');viewer?.layout()}
$('#light').onclick=()=>{
 if(!studio.hidden){closeStudio();return}
 if(lead.detail)inspectGlass(false)
 studio.hidden=false;document.body.classList.add('editing');$('#light').setAttribute('aria-expanded','true')
 if(phone.matches){
   const o=active
   if(o.story){o.manual=true;door(o,1)}
   window.scrollTo({top:o.story?o.story.offsetTop+o.story.offsetHeight-o.el.offsetHeight:o.el.offsetTop,behavior:'instant'})
 }
 apply();viewer?.layout();reveal(studio)
}
let panelDrag
handle.onpointerdown=e=>{
 if(e.target.closest('button')||phone.matches)return
 const r=studio.getBoundingClientRect();panelDrag={x:e.clientX,y:e.clientY,left:r.left,top:r.top};handle.setPointerCapture(e.pointerId)
}
handle.onpointermove=e=>{
 if(!panelDrag)return
 studio.style.left=Math.max(0,Math.min(innerWidth-studio.offsetWidth,panelDrag.left+e.clientX-panelDrag.x))+'px'
 studio.style.top=Math.max(0,Math.min(innerHeight-studio.offsetHeight,panelDrag.top+e.clientY-panelDrag.y))+'px'
 studio.style.right='auto';studio.style.bottom='auto'
}
handle.onpointerup=handle.onpointercancel=()=>panelDrag=null
window.addEventListener('resize',()=>{for(const k of ['left','top','right','bottom'])studio.style.removeProperty(k)})
$('#studio .x').onclick=closeStudio
const storeKey=o=>o.index<0?'collection-'+products[o.focus].id:o.index===4?'mini-'+products[o.selected].id:o.el.id
$('#save').onclick=()=>say(put(lightPresetKey(storeKey(active)),active.config)?products[active.selected].name+' preset saved':'Storage unavailable')
$('#reset').onclick=()=>{active.config=basePreset(storeKey(active));if(active.collectionPresets)active.collectionPresets[active.selected]=active.config;apply()}
$('#copy').onclick=async()=>{
 const t=JSON.stringify(Object.fromEntries(stages.map(o=>[o.el.id,o.collectionPresets?Object.fromEntries(o.collectionPresets.map((c,j)=>[products[j].id,c])):o.config])),null,2)
 try{await navigator.clipboard.writeText(t);say('All presets copied')}catch{prompt('Lighting presets',t)}
}
function select(o){if(active===o)return;if(active===lead&&lead.detail)inspectGlass(false);if(active?.story){active.manual=false;active.transition=null;active.seen=false}active=o;apply();all('nav>*').forEach((e,j)=>e.classList.toggle('current',j===(o.index<0?0:o.index===4?2:1)));viewer?.show(o)}
let scheduled=false
const campaigns=all('.campaign')
function position(){
if(!reduced)for(let band of campaigns){
 let rect=band.getBoundingClientRect()
 if(rect.top<innerHeight&&rect.bottom>0){
  let rate=(innerHeight-rect.top)/(innerHeight+rect.height)
  band.style.setProperty('--shift',((rate-.5)*8)+'%')
 }
}
scheduled=false;$('header').classList.toggle('solid',scrollY>45)
let current=stages[0],distance=1e6
stages.forEach(o=>{let r=o.el.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight/2);if(d<distance){current=o;distance=d}})
select(current)
let r=current.el.getBoundingClientRect()
if(current.story){
 let travel=current.story.offsetHeight-r.height
 let top=current.story.getBoundingClientRect().top
 if(top>innerHeight*.32||top< -travel-r.height*.64)current.manual=false
 if(!current.manual){
  let progress=reduced?1:clip((innerHeight*.12-top)/(travel*.84+innerHeight*.12))
  if(Math.abs(current.goal-progress)>.001){
   current.goal=progress;ui(current);viewer?.refresh()
   if(progress>.82&&!current.seen){current.seen=true;if(!current.caps[current.index])burst(current,current.index)}
   if(progress<.2)current.seen=false
  }
 }
}
}
window.addEventListener('resize',position)
document.addEventListener('click',e=>{
 let link=e.target.closest('a[href^="#"]');if(!link)return
 let section=stages.find(o=>'#'+o.el.id===link.getAttribute('href'))
 if(!section?.story)return
 e.preventDefault();section.manual=false
 history.pushState(null,'','#'+section.el.id)
 window.scrollTo({top:section.story.offsetTop+section.story.offsetHeight-section.el.offsetHeight,behavior:reduced?'instant':'smooth'})
})
if(location.hash){let o=stages.find(x=>'#'+x.el.id===location.hash);if(o?.story)requestAnimationFrame(()=>window.scrollTo({top:o.story.offsetTop+o.story.offsetHeight-o.el.offsetHeight,behavior:'instant'}))}

window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(position)}},{passive:true})
position()
let observer=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.classList.toggle('waiting',!e.isIntersecting);}),{rootMargin:'40px'})
all('.solo,.notes,.hero').forEach(el=>observer.observe(el))
let cart=safeGet('cart',[0,0,0,0,0])
function redraw(){
let total=cart.reduce((a,b)=>a+b,0);$('#basket b').textContent=total
$('#basket').setAttribute('aria-label','Open basket, '+total+(total===1?' item':' items'))
put('cart',cart)
$('#cart').innerHTML=total?cart.map((q,i)=>q?'<div class="item"><img src="'+products[i].name+(i===4?'-case':'')+'.webp" alt=""><div>'+products[i].name+' · '+products[i].vol+'<div class="count"><button aria-label="Remove one '+products[i].name+'" data-i="'+i+'" data-step="-1">−</button>'+q+'<button aria-label="Add one '+products[i].name+'" data-i="'+i+'" data-step="1">+</button></div></div><span>€'+products[i].price*q+'</span></div>':'').join('')+'<div class="row">Subtotal <strong>€'+cart.reduce((a,q,i)=>a+q*products[i].price,0)+'</strong></div><button class="cta" id="review">Review order</button><small>Store preview · Payments are disabled.</small>':'<p>Your basket is empty.</p><a class="cta" href="#collection">Explore collection</a>'}
redraw()
$('#basket').onclick=()=>{redraw();$('#drawer').showModal()}
$('#models').onclick=()=>$('#library').showModal()
for(let d of all('dialog')){d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left||e.target.closest('.x'))d.close()}}
$('#cart').onclick=e=>{
if(e.target.dataset.step){cart[e.target.dataset.i]+=Number(e.target.dataset.step);redraw()}
if(e.target.closest('a'))$('#drawer').close()
if(e.target.id==='review'){$('#cart').innerHTML='<p>Order summary</p>'+cart.map((q,i)=>q?'<div class="row">'+q+' × '+products[i].name+' · '+products[i].vol+'<b>€'+q*products[i].price+'</b></div>':'').join('')+'<p>Total €'+cart.reduce((s,v,i)=>s+v*products[i].price,0)+'</p><small>This preview stops before payment. No order has been placed.</small><button class="cta" id="back">Edit basket</button>'}
if(e.target.id==='back')redraw()}
const galleryDialog=document.createElement('dialog');galleryDialog.id='gallery-view';galleryDialog.innerHTML='<img alt=""><div class="row"><button class="gprev" aria-label="Previous photo">←</button><span></span><button class="gnext" aria-label="Next photo">→</button><button class="gclose" aria-label="Close gallery">×</button></div>';document.body.append(galleryDialog);let galleryItems=[],galleryIndex=0;function viewGallery(){const f=galleryItems[galleryIndex];const im=f.querySelector('img');galleryDialog.querySelector('img').src=im.src;reveal(galleryDialog.querySelector('img'));galleryDialog.querySelector('img').alt=im.alt;galleryDialog.querySelector('span').textContent=im.alt+' · '+(galleryIndex+1)+' / '+galleryItems.length}all('.gallery-strip figure').forEach(f=>{f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','View '+f.querySelector('img').alt);function open(){galleryItems=all('figure',f.parentNode);galleryIndex=galleryItems.indexOf(f);viewGallery();galleryDialog.showModal()}f.onclick=open;f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}});galleryDialog.querySelector('.gprev').onclick=()=>{galleryIndex=(galleryIndex+galleryItems.length-1)%galleryItems.length;viewGallery()};galleryDialog.querySelector('.gnext').onclick=()=>{galleryIndex=(galleryIndex+1)%galleryItems.length;viewGallery()};galleryDialog.querySelector('.gclose').onclick=()=>galleryDialog.close();
function reveal(el){
 if(!reduced)el.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:380,easing:'ease-out'})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a,[role=button]')
 if(reduced||!b||b.matches('.target,.capHit,.open-case'))return
 b.animate([{scale:1,filter:'brightness(1)'},{scale:.92,filter:'brightness(1.42)'},{scale:1,filter:'brightness(1)'}],{duration:365,easing:'ease-out'})
},true)
for(let d of all('dialog'))d.addEventListener('toggle',()=>{if(d.open)reveal(d)})
let busy=false
async function pack(o,i){
 const gift=$('#gift'),parcel=$('.parcel'),front=$('.front',gift),back=$('.back',gift),img=$('#gift img')
 const picked=o.picks[o.items.indexOf(i)]||o.picks[0]
 const b=picked.getBoundingClientRect()
 if(o.caps.some(Boolean)){
  o.caps.fill(0);o.shots=[];o.rpm.fill(0);ui(o);viewer?.refresh()
  await new Promise(resolve=>setTimeout(resolve,560))
 }
 const live=viewer?.capture(o,i)
 img.src=live?.src||products[i].name+(i===4||o.open<.85?'-case':'')+'.webp'
 await img.decode().catch(()=>{})
 gift.hidden=false
 const box=parcel.getBoundingClientRect(),to=$('#basket').getBoundingClientRect()
 const cx=box.left+box.width/2,cy=box.top+box.height/2
 const dx=to.left+to.width/2-cx,dy=to.top+to.height/2-cy
 const x=(live?.x??(i===4?innerWidth/2:b.left+b.width/2))-cx
 const y=(live?.y??(b.top+b.height/2))-cy
 const h=box.height,sz=Math.min(3.2,(live?.h||b.height)/img.clientHeight)
 const ease='cubic-bezier(.36,.03,.24,1)',t=1350
 const move=(x,y,s,a=0)=>'translate('+x+'px,'+y+'px) rotate('+a+'deg) scale('+s+')'
 const effects=[]
 function act(el,frames,duration=t){const fx=el.animate(frames,{duration,fill:'both'});effects.push(fx);return fx.finished.catch(()=>{})}
 try{
  if(live){picked.classList.add('in-transit');o.packedItem=i;viewer.refresh()}
  act(gift,[{backgroundColor:'#10090000'},{backgroundColor:'#10090399',offset:.19},{backgroundColor:'#10090399',offset:.72},{backgroundColor:'#10090000'}],t+775)
  for(const el of [back,front,$('.fold',gift)])act(el,[{translate:'0 100%',opacity:0,easing:ease},{translate:'0 0',opacity:1,offset:.34},{translate:'0 0',opacity:1,offset:.73},{translate:'0 4%',offset:.83},{translate:'0 0'}])
  act(front,[{transform:'perspective(580px) rotateX(0)'},{transform:'perspective(580px) rotateX(-15deg)',offset:.39},{transform:'perspective(580px) rotateX(-12deg)',offset:.7},{transform:'perspective(580px) rotateX(0)'}])
  act($('.front i',gift),[{transform:'scaleY(.04)'},{transform:'scaleY(.04)',offset:.73},{transform:'scaleY(1.05)',offset:.94},{transform:'scaleY(1)'}])
  await act(img,[{transform:move(x,y,sz),easing:ease},{transform:move(0,-h*1.04,1.12,-4),offset:.36,easing:ease},{transform:move(0,-h*.98,1.04),offset:.46,easing:'cubic-bezier(.46,0,.76,.6)'},{transform:move(0,h*.02,.91),offset:.8},{transform:move(0,0,.88)}])
  await act(parcel,[{transform:move(0,0,1),easing:ease},{transform:move(dx*.23,dy*.5,.77,9),offset:.52,easing:'ease-in'},{transform:move(dx,dy,.066,-5)}],775)
 }finally{
  picked.classList.remove('in-transit');gift.hidden=true;effects.forEach(f=>f.cancel());o.packedItem=null;viewer?.refresh()
 }
}
all('.buy').forEach(b=>b.onclick=async()=>{
 if(busy)return
 busy=true
 const i=+b.dataset.i,p=products[i],o=b.id==='heroBuy'?lead:stages[i+1]
 cart[i]++;put('cart',cart);b.setAttribute('aria-busy','true');b.classList.add('adding')
 try{if(!reduced)await pack(o,i)}finally{
  redraw();busy=false;b.removeAttribute('aria-busy');b.classList.remove('adding')
  say(p.name+' added to your basket');if(!reduced)$('#basket').animate([{scale:1},{scale:1.26},{scale:1}],410)
 }
})
import('./viewer.js?v=original9').then(async m=>{viewer=await m.start({products,stages,originals:looks.map(l=>({...defaults,...l})),reduced,isNight:()=>night,dragging:()=>drag});viewer.show(active)}).catch(e=>{console.warn(e);document.body.classList.add('images');say('3D requires WebGL 2. Showing the still collection.')})
