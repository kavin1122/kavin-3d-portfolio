(()=>{
const stage=document.querySelector('.stage'),space=document.querySelector('.orbit'),stars=document.querySelector('.stars')
let seed=146
function random(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<180;i++){
  const dot=document.createElement('i')
  dot.style.cssText='--s:'+(random()*2+.5)+'px;top:'+random()*100+'%;left:'+random()*100+'%;opacity:'+(random()*.6+.1)
  stars.append(dot)
}
// Each object has a bevel, an extruded body and a reflective face in CSS 3D space.
const assets=[
 {name:'react',size:14,angle:-138,spin:-14,tilt:18,colors:['#baf9ff','#48dcff','#098acd'],shape:'<g fill="none" stroke="COLOR" stroke-width="5.6">'+[0,60,120].map(a=>'<ellipse cx="50" cy="50" rx="46" ry="17" transform="rotate('+a+' 50 50)"/>').join('')+'</g><circle cx="50" cy="50" r="8.2" fill="COLOR"/>'},
 {name:'js',size:10.7,angle:-39,spin:14,tilt:-22,colors:['#fff491','#ffdb3f','#e59812'],shape:'<rect x="4" y="4" width="92" height="92" rx="15" fill="COLOR"/>',face:'<text x="87" y="81" fill="#271807" font-family="DM,sans-serif" font-weight="700" font-size="52" text-anchor="end" letter-spacing="-2">JS</text>'},
 {name:'node',size:12.5,angle:12,spin:12,tilt:-18,colors:['#d5ffa4','#87e965','#35a147'],shape:'<path d="M46 5Q50 3 54 5L87 24Q91 26 91 31V69Q91 74 87 76L54 95Q50 97 46 95L13 76Q9 74 9 69V31Q9 26 13 24Z" stroke="COLOR" stroke-width="7" fill="none"/><text x="49" y="66" fill="COLOR" font-family="DM,sans-serif" font-weight="700" font-size="45" text-anchor="middle" letter-spacing="-3">JS</text>'},
 {name:'mongo',size:12.3,angle:147,spin:-23,tilt:15,colors:['#c4ffc4','#35d385','#097252'],shape:'<path d="M50 2C45 18 8 37 35 75Q41 84 49 88L51 98L53 87C90 50 62 22 50 2Z" fill="COLOR"/>',face:'<path d="M50 2Q54 51 49 88L51 98L53 87C90 50 62 22 50 2Z" fill="#00583b" opacity=".52"/>'}
]
const objs=assets.map(({name,size,angle,spin,tilt,colors,shape,face=''})=>{
  const el=document.createElement('div')
  el.className='token';el.style.setProperty('--size',size+'%')
  const grad='<defs><linearGradient id="'+name+'" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="'+colors[0]+'"/><stop offset=".45" stop-color="'+colors[1]+'"/><stop offset="1" stop-color="'+colors[2]+'"/></linearGradient></defs>'
  const svg=(art,layer)=>'<svg style="transform:translateZ('+layer+'px)" viewBox="0 0 100 100">'+art+'</svg>'
  let html=''
  for(let j=9;j>0;j--)html+=svg(shape.replaceAll('COLOR',j===9?colors[2]:'#'+colors[2].slice(1)+'fa'),-j)
  el.innerHTML=html+svg(grad+shape.replaceAll('COLOR','url(#'+name+')')+face,0)
  space.append(el)
  return {el,angle,spin,tilt}
})
const sparks=[[9,36],[37,8],[79,12],[95,40],[81,85],[43,92],[24,73],[68,20],[3,59],[72,94],[55,7],[94,73]]
sparks.forEach(([x,y])=>{const p=document.createElement('i');p.className='spark';const d=random()*3+2;p.style.cssText='left:'+x+'%;top:'+y+'%;width:'+d+'px;height:'+d+'px;opacity:'+(random()*.6+.35);stage.append(p)})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let dx=0,dy=0,rot=0,goal=0,prev=0,lastX=0,drag=null,visible=true,frame=0
const rad=Math.PI/180
function draw(now){
  frame=0
  const t=reduced.matches?0:now*.001
  rot+=reduced.matches?(goal-rot):(goal-rot)*Math.min(1,(now-prev)*.013)
  prev=now
  objs.forEach(({el,angle,spin,tilt},i)=>{
    const a=(angle+rot)*rad
    const z=Math.sin(a+.22)
    const x=50+45.6*Math.cos(a)-(i===3?5.7*Math.pow(Math.max(0,-Math.cos(a)),0.7):0)+dx*(1+z*2)
    const y=50+40.5*Math.sin(a)+Math.sin(t*1.45+i*1.6)*1.3+dy*(1+z*2)
    el.style.left=x+'%';el.style.top=y+'%';el.style.zIndex=z<-.28?'1':'4'
    el.style.transform='translate(-50%,-50%) perspective(500px) scale('+(1+.09*z)+') rotateZ('+(spin+Math.sin(t*.7+i)*4)+'deg) rotateY('+(tilt+dx*17+Math.sin(t+i)*8+Math.sin(rot*rad*2)*16)+'deg) rotateX('+(-10-dy*18+Math.cos(t*.8)*7)+'deg)'
  })
  if(visible&&(!reduced.matches||Math.abs(rot-goal)>.01))start()
}
function start(){if(!frame)frame=requestAnimationFrame(draw)}
stage.onpointerdown=e=>{lastX=e.clientX;drag=e.pointerId;stage.setPointerCapture(drag)}
stage.onpointermove=e=>{
  if(drag===e.pointerId){goal+=(e.clientX-lastX)*215/stage.clientWidth;lastX=e.clientX;start()}
  else if(!reduced.matches){const r=stage.getBoundingClientRect();dx=(e.clientX-r.left)/r.width-.5;dy=(e.clientY-r.top)/r.height-.5}
}
stage.onlostpointercapture=()=>{drag=null}
stage.onpointerleave=()=>{dx=dy=0}
stage.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();goal+=e.key==='ArrowRight'?90:-90;start()}if(e.key==='Home'){goal=0;start()}}
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start()}).observe(stage)
reduced.addEventListener('change',start)
draw(0)
})()
