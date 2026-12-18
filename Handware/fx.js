/* Efeitos visuais. Não altera a lógica dos jogos (script.js). */
(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],
calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Barra de progresso e menu que acompanha a rolagem */
const prog=q('#prog'),links=all('nav a'),secs=links.map(a=>q(a.getAttribute('href')));
function scroll(){
 const max=document.documentElement.scrollHeight-innerHeight;
 prog.style.transform='scaleX('+(max>0?scrollY/max:0)+')';
 let on=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)on=i});
 links.forEach((a,i)=>a.classList.toggle('on',i==on));
}
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll();

/* Teclas do topo: acendem ao clicar ou ao digitar T, E, C, H */
function tap(c){c.classList.add('pr');setTimeout(()=>c.classList.remove('pr'),160)}
q('#art').addEventListener('pointerdown',e=>{const c=e.target.closest('.cap');if(c){tap(c);burst(e.clientX,e.clientY,18)}});
addEventListener('keydown',e=>{const c=all('.cap').find(c=>c.dataset.k==e.key.toLowerCase());if(c)tap(c)});

/* Confete */
let cv,cx,bits=[],raf=0;
function burst(x,y,n){
 if(calm)return;
 if(!cv){cv=document.createElement('canvas');cv.className='fx';cv.setAttribute('aria-hidden','true');cx=cv.getContext('2d')}
 (document.fullscreenElement||document.body).appendChild(cv);
 if(!raf){cv.width=innerWidth;cv.height=innerHeight}
 const css=getComputedStyle(document.documentElement),cor=['--l','--r','--hi','--ink'].map(v=>css.getPropertyValue(v));
 for(let i=0;i<n;i++)bits.push({x,y,vx:(Math.random()-.5)*12,vy:-Math.random()*11-2,a:Math.random()*6,s:6+Math.random()*7,c:cor[i%4],t:90+Math.random()*40});
 if(!raf)raf=requestAnimationFrame(draw);
}
function draw(){
 cx.clearRect(0,0,cv.width,cv.height);
 bits=bits.filter(b=>--b.t>0&&b.y<cv.height+20);
 bits.forEach(b=>{b.vy+=.32;b.vx*=.99;b.x+=b.vx;b.y+=b.vy;b.a+=.15;cx.save();cx.translate(b.x,b.y);cx.rotate(b.a);cx.fillStyle=b.c;cx.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);cx.restore()});
 raf=bits.length?requestAnimationFrame(draw):0;
}
/* Comemora quando um jogo mostra nível concluído ou novo recorde */
all('.ov').forEach(ov=>new MutationObserver(()=>{
 const h=ov.querySelector('h3');
 if(!h||!(/concluído|zerou/.test(h.textContent)||/Novo recorde/.test(ov.textContent)))return;
 const r=ov.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,140);
}).observe(ov,{childList:true}));

if(calm)return;

/* Cartões entram conforme a rolagem */
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -60px'});
 all('.game').forEach(g=>{g.classList.add('rv');io.observe(g)});
}

/* Título que se digita sozinho */
const tw=q('#tw'),words=['jogando.','clicando.','digitando.','brincando.'];
let w=0,n=words[0].length,del=true;
function type(){
 n+=del?-1:1;tw.textContent=words[w].slice(0,n);
 let wait=del?50:110;
 if(del&&!n){del=false;w=(w+1)%words.length;wait=300}
 else if(!del&&n==words[w].length){del=true;wait=1800}
 setTimeout(type,wait);
}
setTimeout(type,1800);
})();
