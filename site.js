const langs=['PT','EN','ES'];let li=0;
const dict={EN:{start:'Start a project',cases:'View cases'},ES:{start:'Empezar proyecto',cases:'Ver casos'},PT:{start:'Começar projeto',cases:'Ver cases'}};
document.querySelectorAll('.lang').forEach(b=>b.onclick=e=>{e.stopPropagation();b.parentElement.querySelector('.langmenu').classList.toggle('open')});
document.querySelectorAll('.langmenu button,.menu-langs button').forEach(b=>b.onclick=()=>{const L=b.dataset.lang;document.querySelectorAll('.langmenu button,.menu-langs button').forEach(x=>x.classList.toggle('on',x.dataset.lang===L));document.querySelectorAll('.lang').forEach(x=>x.title=L);document.querySelectorAll('[data-i18n]').forEach(e=>{const k=e.dataset.i18n;if(dict[L][k])e.textContent=dict[L][k]});const lm=b.closest('.langmenu');if(lm)lm.classList.remove('open')});
document.addEventListener('click',()=>document.querySelectorAll('.langmenu').forEach(m=>m.classList.remove('open')));
if(localStorage.getItem('cs-theme')==='dark')document.body.classList.add('dark');
document.querySelectorAll('.theme').forEach(b=>b.onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('cs-theme',document.body.classList.contains('dark')?'dark':'light')});
const menu=document.getElementById('menu');
document.querySelectorAll('.burger').forEach(b=>b.onclick=()=>menu.classList.toggle('open'));
document.querySelectorAll('#menu a').forEach(a=>a.onclick=()=>menu.classList.remove('open'));
// manifesto scroll
const words=document.querySelectorAll('.manifesto span');
function manifestoScroll(){const m=document.querySelector('.manifesto');if(!m||!words.length)return;const r=m.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.8)));words.forEach((w,i)=>w.classList.toggle('on',i/words.length<p));} addEventListener('scroll',manifestoScroll,{passive:true}); manifestoScroll();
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


// Cases hover: imagem de dentro do proprio projeto enquanto o mouse fica no card
(function(){
  var inside={
    'autosafe-identidade-visual.html':'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4b66b1257588603.6ade39c42f569.png',
    'agroyex-social-media.html':'https://www.figma.com/api/mcp/asset/71781a0b-0941-47be-b71c-4fcebc5b4c3a',
    'inovation-tech-identidade-visual.html':'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/906e7a257879673.6ae8e156d43b6.png',
    'autosafe-social-media.html':'https://www.figma.com/api/mcp/asset/25a9e1b3-0190-4afb-b9bd-b7eeac9051e8',
    'mirage-identidade-visual.html':'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0bade8154867451.638fadba80613.jpg',
    'agroyex-identidade-visual.html':'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/19c2f9255278109.6a9b7c6671120.png',
    'inovation-tech-social-media.html':'https://www.figma.com/api/mcp/asset/2b16ca81-ef8c-4e66-8d97-2e258e55f88a'
  };
  document.querySelectorAll('.case').forEach(function(card){
    var img=card.querySelector('img'); var href=(card.getAttribute('href')||'').split('/').pop();
    if(!img||img.closest('.case-media')||!inside[href])return;
    var wrap=document.createElement('span'); wrap.className='case-media';
    img.parentNode.insertBefore(wrap,img); wrap.appendChild(img);
    var second=document.createElement('img'); second.className='case-alt'; second.alt=''; second.setAttribute('aria-hidden','true');
    second.loading='lazy'; second.decoding='async'; second.src=inside[href];
    wrap.appendChild(second);
    card.addEventListener('mouseenter',function(){second.loading='eager';});
    card.addEventListener('focus',function(){second.loading='eager';});
  });
})();

// Servicos: texto abaixo do titulo, visivel no hover/ativo
document.querySelectorAll('.svc-item').forEach(function(b){
  if(b.querySelector('.svc-inline'))return;
  var wrap=document.createElement('span');wrap.className='svc-inline';
  var desc=document.createElement('span');desc.className='svc-inline-desc';desc.textContent=b.dataset.desc||'';
  wrap.appendChild(desc);
  if(b.dataset.tags){
    var tags=document.createElement('span');tags.className='svc-inline-tags';
    b.dataset.tags.split(',').forEach(function(t){var s=document.createElement('span');s.className='tag';s.textContent=t.trim();tags.appendChild(s);});
    wrap.appendChild(tags);
  }
  b.appendChild(wrap);
});

// Animacao sutil: elementos surgem ao entrar na tela
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var els=document.querySelectorAll('section h2,.case,.work-grid>div,.faq-right>div,.grid3>div,.fase,.clients>div,.formcard,.pagehead h1');
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(el,i){el.classList.add('reveal');el.style.transitionDelay=(i%3)*70+'ms';io.observe(el);});
})();
