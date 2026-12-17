const worlds=[
 {name:'The Fig Conservatory',short:'Fig Conservatory',bottle:'Edena',image:'scene0.webp',art:['note2.webp','note1.webp','note0.webp'],ink:'#11291d',light:'#b2d49b',verb:'Open the canopy',off:'Close the canopy',line:'A living brass canopy unfolds around Edena, framed by the original fig, jasmine and leaf studies.'},
 {name:'The Ember Stair',short:'Ember Stair',bottle:'Sinai',image:'scene1.webp',art:['note3.webp','note4.webp','note5.webp'],ink:'#32160e',light:'#ff9a4f',verb:'Kindle the steps',off:'Dim the steps',line:'Send a line of fire up seven steps carved into the mountain beneath Sinai.'},
 {name:'The Rose Court',short:'Rose Court',bottle:'Sheba',image:'scene2.webp',art:['note6.webp','note7.webp','note8.webp'],ink:'#3a1726',light:'#ee9baf',verb:'Unfold the screens',off:'Fold the screens',line:'Open three hinged screens to reveal the fragrance’s pomegranate, rose and amber artwork.'},
 {name:'The Midnight Tide',short:'Midnight Tide',bottle:'Patmos',image:'scene3.webp',art:['note9.webp','note10.webp','note11.webp'],ink:'#0b2338',light:'#9dcaff',verb:'Raise the tide',off:'Lower the tide',line:'Raise a band of moonlit ripples around Patmos, set on an island of dark stone.'},
 {name:'The Fourfold Vault',short:'Fourfold Vault',bottle:'Discovery',image:'day.webp',art:['banner0.webp','banner1.webp','banner2.webp','banner3.webp'],ink:'#392814',light:'#f0c085',verb:'Open the vault',off:'Close the vault',line:'Separate the four original Discovery minis and reveal the colored lanes beneath them.'}
]
const find=s=>document.querySelector(s),root=find('#sacred-worlds'),index=root.querySelector('.worlds-index'),stage=root.querySelector('.world-stage'),art=root.querySelector('.worlds-art'),imgBank=root.querySelector('.worlds-objects'),action=root.querySelector('.world-action'),origin=root.querySelector('.world-origin'),caption=root.querySelector('.worlds-mode')
const forms=root.querySelector('.worlds-forms')
forms.replaceChildren(...Array.from({length:7},(_,i)=>{const a=document.createElement('i');a.style.setProperty('--i',i);return a}))
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const targets=['Edena','Sinai','Sheba','Patmos']
let selected=0,active=false,angle=0,drag,viewer,started=false,ready=false,seen=false
index.innerHTML=worlds.map((w,i)=>'<button type="button" data-world="'+i+'" aria-pressed="false"><span>0'+(i+1)+'</span>'+w.short+'</button>').join('')
let link=document.createElement('a');link.href='#sacred-worlds';link.textContent='3D Worlds';find('#menu')?.append(link)
function updateMode(mode){
 art.dataset.mode=mode
 caption.textContent=mode==='3d'?'Live 3D · Drag to turn':mode==='still'?'Image view · Drag to shift':'Loading live 3D…'
}
function select(i){
 selected=i;active=false;angle=0;stage.dataset.world=i;stage.dataset.active='false'
 const w=worlds[i],numbers=['EDEN','EXODUS','SOLOMON','REVELATION','DISCOVERY']
 stage.style.cssText='--xc:'+w.light+';--xb:'+w.ink+';--photo:url("'+w.image+'")'
 find('#world-mark').textContent='SCENE 0'+(i+1)+' / '+numbers[i]
 find('#world-title').textContent=w.name;find('#world-line').textContent=w.line
 action.textContent=w.verb;action.setAttribute('aria-pressed','false')
 origin.href='#'+w.bottle.toLowerCase();origin.textContent=i===4?'Explore the set':'Explore '+w.bottle
 for(const [j,shape] of [...forms.children].entries()){
  if(i===2&&j<3)shape.style.setProperty('--plate','url("'+w.art[j]+'")')
  else shape.style.removeProperty('--plate')
 }
 imgBank.replaceChildren(...(i===4?targets.map(n=>n+'-travel'):[w.bottle]).map(n=>{const im=new Image();im.src=n+'.webp';im.alt='';return im}))
 for(const b of index.children)b.setAttribute('aria-pressed',String(+b.dataset.world===i))
 if(viewer) show()
}
async function show(){
 const id=selected;updateMode('loading')
 try{await viewer.show(id,worlds[id]);if(selected===id&&ready){viewer.setActive(active);viewer.turn(angle);updateMode('3d')}}
 catch{if(selected===id) updateMode('still')}
}
function turn(delta){
 angle=Math.max(-1.22,Math.min(1.22,angle+delta))
 stage.style.setProperty('--dx',(60*angle)+'px');stage.style.setProperty('--turn',(17*angle)+'deg')
 if(ready)viewer.turn(angle)
}
function toggle(){
 active=!active;stage.dataset.active=String(active);action.setAttribute('aria-pressed',String(active));action.textContent=worlds[selected][active?'off':'verb']
 if(ready)viewer.setActive(active)
}
index.addEventListener('click',event=>{const b=event.target.closest('button[data-world]');if(b&&selected!==+b.dataset.world)select(+b.dataset.world)})
action.addEventListener('click',toggle)
root.querySelector('.worlds-turn').addEventListener('click',e=>{const b=e.target.closest('button');if(b)turn(.32*+b.dataset.turn)})
art.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();turn(e.key==='ArrowLeft'?-.3:.3)}else if(e.key==='Home'){e.preventDefault();turn(-angle)}})
art.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;drag={id:e.pointerId,x:e.clientX};art.setPointerCapture(e.pointerId)})
art.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;turn((e.clientX-drag.x)*.006);drag.x=e.clientX})
for(const type of ['pointerup','pointercancel','lostpointercapture']) art.addEventListener(type,()=>{drag=undefined})
async function start(){
 if(started)return;started=true
 try{
  const wgl=document.createElement('canvas').getContext('webgl2')
  if(!wgl){updateMode('still');return}
  viewer=(await import('./worlds-render.js?v=1')).startWorlds(root.querySelector('.worlds-canvas'),wgl,reduced,()=>{ready=false;updateMode('still')})
  ready=true;viewer.visible(seen);await show()
 }catch(err){console.warn('EASTWARD Worlds fallback:',err);updateMode('still')}
}
select(0)
if('IntersectionObserver' in window){
 new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;document.body.classList.toggle('viewing-worlds',seen);if(seen)start();viewer?.visible(seen)},{rootMargin:'24px'}).observe(art)
}else{seen=true;start()}
