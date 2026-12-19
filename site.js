const langs=['PT','EN','ES'];let li=0;
const dict={EN:{start:'Start a project',cases:'View cases'},ES:{start:'Empezar proyecto',cases:'Ver casos'},PT:{start:'Começar projeto',cases:'Ver cases'}};
document.querySelectorAll('.lang').forEach(b=>b.onclick=e=>{e.stopPropagation();b.parentElement.querySelector('.langmenu').classList.toggle('open')});
document.querySelectorAll('.langmenu button').forEach(b=>b.onclick=()=>{const L=b.dataset.lang;document.querySelectorAll('.langmenu button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.lang').forEach(x=>x.title=L);document.querySelectorAll('[data-i18n]').forEach(e=>{const k=e.dataset.i18n;if(dict[L][k])e.textContent=dict[L][k]});b.closest('.langmenu').classList.remove('open')});
document.addEventListener('click',()=>document.querySelectorAll('.langmenu').forEach(m=>m.classList.remove('open')));
if(localStorage.getItem('cs-theme')==='dark')document.body.classList.add('dark');
document.querySelectorAll('.theme').forEach(b=>b.onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('cs-theme',document.body.classList.contains('dark')?'dark':'light')});
const menu=document.getElementById('menu');
document.querySelectorAll('.burger').forEach(b=>b.onclick=()=>menu.classList.toggle('open'));
document.querySelectorAll('#menu a').forEach(a=>a.onclick=()=>menu.classList.remove('open'));
// manifesto scroll
const words=document.querySelectorAll('.manifesto span');
addEventListener('scroll',()=>{const m=document.querySelector('.manifesto');if(!m||!words.length)return;const r=m.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.8)));words.forEach((w,i)=>w.classList.toggle('on',i/words.length<p));});
// carousel services
document.querySelectorAll('.svc').forEach(s=>{const imgs=s.dataset.imgs.split(',');let i=0;const img=s.querySelector('img'),c=s.querySelector('.count b');
s.querySelector('.nextb').onclick=()=>{i=(i+1)%imgs.length;img.src=imgs[i];c.textContent=String(i+1).padStart(2,'0')+' / '+String(imgs.length).padStart(2,'0')};});
// filters
document.querySelectorAll('.filter').forEach(f=>f.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('on'));f.classList.add('on');
document.querySelectorAll('.case').forEach(c=>c.style.display=(f.dataset.f==='all'||c.dataset.cat===f.dataset.f)?'':'none');});
// faq
document.querySelectorAll('.faq button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
// services interactive Nambra pattern
const svcItems=[...document.querySelectorAll('.svc-item')];
function setSvc(i){const b=svcItems[i];if(!b)return;svcItems.forEach(x=>x.classList.toggle('on',x===b));
const img=document.getElementById('svcImg');img.removeAttribute('srcset');img.removeAttribute('sizes');img.style.opacity=0;setTimeout(()=>{img.src=b.dataset.img;img.onload=()=>img.style.opacity=1;setTimeout(()=>img.style.opacity=1,300)},150);
}
svcItems.forEach((b,i)=>{b.onmouseenter=()=>setSvc(i);b.onclick=()=>setSvc(i)});
if(svcItems.length)setSvc(0);

let imp=0;setInterval(()=>{const sl=document.querySelectorAll(".impact-slide"),dt=document.querySelectorAll(".dots i");if(!sl.length)return;sl[imp].classList.remove("on");dt[imp].classList.remove("on");imp=(imp+1)%sl.length;sl[imp].classList.add("on");dt[imp].classList.add("on")},3500);

// Cursor customizado: ponto que segue o mouse e cresce em hover
(function(){
  if(window.matchMedia('(hover:none),(pointer:coarse)').matches) return;
  var dot=document.createElement('div'); dot.className='cursor-dot'; document.body.appendChild(dot);
  var x=innerWidth/2,y=innerHeight/2,tx=x,ty=y;
  addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;dot.classList.add('on');});
  document.addEventListener('mouseleave',function(){dot.classList.remove('on');});
  (function loop(){x+=(tx-x)*.22;y+=(ty-y)*.22;dot.style.left=x+'px';dot.style.top=y+'px';requestAnimationFrame(loop);})();
  var sel='a,button,.case,.svc-item,.filter,input,textarea,select,[role="button"]';
  document.addEventListener('mouseover',function(e){if(e.target.closest(sel))dot.classList.add('grow');});
  document.addEventListener('mouseout',function(e){if(e.target.closest(sel))dot.classList.remove('grow');});
})();

// Pills selecionaveis Fale com a gente
document.querySelectorAll('#needpills button').forEach(function(p){p.setAttribute('aria-pressed',p.classList.contains('on')?'true':'false');p.addEventListener('click',function(){document.querySelectorAll('#needpills button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});p.classList.add('on');p.setAttribute('aria-pressed','true')})});

// Cases hover: outra imagem do mesmo projeto enquanto o mouse fica no card
(function(){
  var alt={'autosafe-iv':'autosafe-sm-grade','autosafe-sm-grade':'autosafe-iv','agroyex-iv':'agroyex-sm-grade','agroyex-sm-grade':'agroyex-iv','inovation-iv':'inovation-sm-grade','inovation-sm-grade':'inovation-iv','mirage-fachada':'mirage-caminhao','mirage-caminhao':'mirage-fachada'};
  document.querySelectorAll('.case').forEach(function(card){
    var img=card.querySelector('img'); if(!img||img.closest('.case-media'))return;
    var m=(img.getAttribute('src')||'').match(/assets\/opt\/([a-z-]+)-(\d+)\.svg/); if(!m||!alt[m[1]])return;
    var wrap=document.createElement('span'); wrap.className='case-media';
    img.parentNode.insertBefore(wrap,img); wrap.appendChild(img);
    var second=document.createElement('img'); second.className='case-alt'; second.alt=''; second.setAttribute('aria-hidden','true');
    second.loading='lazy'; second.decoding='async';
    second.src='assets/opt/'+alt[m[1]]+'-1024.svg';
    second.srcset='assets/opt/'+alt[m[1]]+'-640.svg 640w, assets/opt/'+alt[m[1]]+'-1024.svg 1024w, assets/opt/'+alt[m[1]]+'-1600.svg 1600w';
    second.sizes=img.sizes||'(max-width:800px) 92vw, 50vw';
    wrap.appendChild(second);
    card.addEventListener('mouseenter',function(){second.loading='eager';});
    card.addEventListener('focus',function(){second.loading='eager';});
  });
})();


// Servicos: descricao e tags abaixo da linha ativa
svcItems.forEach(function(b){
  if(b.querySelector('.svc-inline'))return;
  var inline=document.createElement('span'); inline.className='svc-inline';
  var desc=document.createElement('span'); desc.className='svc-inline-desc'; desc.textContent=b.dataset.desc||'';
  var tags=document.createElement('span'); tags.className='svc-inline-tags';
  (b.dataset.tags||'').split(',').filter(Boolean).forEach(function(t){var tag=document.createElement('span');tag.className='tag';tag.textContent=t;tags.appendChild(tag);});
  inline.appendChild(desc); inline.appendChild(tags); b.appendChild(inline);
});
