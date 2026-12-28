const q=(sel,el=document)=>el.querySelector(sel), all=(sel,el=document)=>[...el.querySelectorAll(sel)]
const menu=q('#menu'), nav=q('nav')
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')))
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}})
const sections=all('main > section')
function active(){
  const section=window.scrollY+innerHeight>=document.documentElement.scrollHeight-4?sections.at(-1):sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*.36).at(-1)||sections[0]
  if(nav.dataset.section===section.id)return
  nav.dataset.section=section.id
  all('a',nav).forEach(a=>a.hash==='#'+section.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',active,{passive:true});active()
let timeout
q('#copy').onclick=async()=>{
  const label=q('#copy span'),address='kavincs2006@gmail.com'
  try{await navigator.clipboard.writeText(address);label.textContent='Copied!'}
  catch{const range=document.createRange();range.selectNodeContents(q('#contact a'));getSelection().removeAllRanges();getSelection().addRange(range);label.textContent='Email selected'}
  clearTimeout(timeout);timeout=setTimeout(()=>label.textContent='Copy email',2300)
}
const modal=q('dialog'),body=q('#demo-body')
q('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
const departments={CSE:[90,81],IT:[60,48],ECE:[50,38],EEE:[40,25]}
function placement(){
  body.innerHTML='<h3 id="demo-title">Placement Insights Dashboard</h3><p>Choose a department to see how many eligible students received an offer.</p><div class="filters"></div><div aria-live="polite" id="results"></div>'
  function draw(name){
    all('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===name)))
    const rows=name==='All'?Object.entries(departments):[[name,departments[name]]]
    const [eligible,placed]=rows.reduce(([t,p],[n,[a,b]])=>[t+a,p+b],[0,0])
    q('#results').innerHTML='<div class="stat"><b>'+ +(placed*100/eligible).toFixed(1)+'% placed</b>'+placed+' of '+eligible+' eligible students</div>'+rows.map(([d,[total,n]])=>'<p>'+d+' · '+n+' of '+total+'<progress max="'+total+'" value="'+n+'" aria-label="'+d+' placed"></progress></p>').join('')
  }
  for(const name of ['All',...Object.keys(departments)]){const b=document.createElement('button');b.textContent=name;b.onclick=()=>draw(name);q('.filters').append(b)}
  draw('All')
}
function fees(){
  body.innerHTML='<h3 id="demo-title">Online Fees Management System</h3><p>Record a sample tuition payment to generate a receipt. No money will be transferred.</p><div class="bill" aria-live="polite"></div><button id="simulate" class="button primary"></button>'
  let paid=false
  function render(){
    q('.bill').innerHTML=paid?'<div><b>Receipt · DEMO-001</b><strong>Paid</strong></div><div>Tuition fee<b>₹12,000</b></div><div>Balance due<strong>₹0</strong></div>':'<div>Tuition fee<b>₹12,000</b></div><div>Library fee<strong>Paid</strong></div><div>Balance due<b>₹12,000</b></div>'
    q('#simulate').textContent=paid?'Reset demo':'Record sample payment'
  }
  q('#simulate').onclick=()=>{paid=!paid;render()};render()
}
all('[data-demo]').forEach(b=>b.onclick=()=>{b.dataset.demo==='fees'?fees():placement();modal.showModal();modal.scrollTop=0})


const layoutSwitch = q('.view-options')
const gallery = q('#cert-gallery')
layoutSwitch.hidden = false
function setLayout(layout) {
  gallery.dataset.layout = layout === 'list' ? 'list' : 'grid'
  for (const option of all('button', layoutSwitch)) {
    option.setAttribute('aria-pressed', String(option.dataset.view === gallery.dataset.layout))
  }
}
try { setLayout(localStorage.getItem('kavin.certifications.view')) } catch {}
layoutSwitch.addEventListener('click', event => {
  const option = event.target.closest('[data-view]')
  if (!option) return
  setLayout(option.dataset.view)
  try { localStorage.setItem('kavin.certifications.view', gallery.dataset.layout) } catch {}
})
