/* carrossel de depoimentos */
(()=>{const tr=document.getElementById('dp-tr'),cs=[...tr.children],d=document.getElementById('dp-dots'),pv=document.getElementById('dp-pv'),nx=document.getElementById('dp-nx');let per=2,pages=1,cur=0,want=null,tm,shown=-1,wd=0;
const left=p=>Math.min(cs[p*per].offsetLeft-cs[0].offsetLeft,tr.scrollWidth-tr.clientWidth);
const toggle=(c,open,smooth)=>{const q=c.querySelector('blockquote'),b=c.querySelector('.dp-more');if(!b||(b.getAttribute('aria-expanded')==='true')===open)return;
b.textContent=open?'Ver menos...':'Ver mais...';b.setAttribute('aria-expanded',open);clearTimeout(c.t);
const from=c.offsetHeight;c.classList.remove('anim');c.style.height='';
const done=()=>{c.classList.remove('anim');c.style.height='';c.classList.toggle('open',open);q.classList.toggle('open',open)};
if(!smooth){done();return}
/* mede a altura final e anima a partir da atual */
c.classList.toggle('open',open);if(open)q.classList.add('open');const to=c.offsetHeight;
c.classList.add('anim');c.style.height=from+'px';c.offsetHeight;c.style.height=to+'px';c.t=setTimeout(done,470)};
/* só corta e mostra o botão quando o texto passa do limite de linhas (--lines no CSS) */
const measure=()=>cs.forEach((c,i)=>{const q=c.querySelector('blockquote'),x=c.querySelector('.dp-body');let b=c.querySelector('.dp-more');if(b)b.remove();clearTimeout(c.t);c.classList.remove('open','anim');c.style.height='';q.classList.remove('clip','open');
const s=getComputedStyle(q),n=+getComputedStyle(c).getPropertyValue('--lines');if(q.scrollHeight<=parseFloat(s.lineHeight)*n+2)return;
q.classList.add('clip');q.id='dp-txt'+i;b=document.createElement('button');b.type='button';b.className='dp-more';b.setAttribute('aria-controls',q.id);b.textContent='Ver mais...';b.setAttribute('aria-expanded',false);b.onclick=()=>{const open=b.getAttribute('aria-expanded')!=='true';toggle(c,open,true);const top=c.getBoundingClientRect().top;if(!open&&top<90)scrollBy({top:top-90,behavior:'smooth'})};x.after(b)});
const mark=()=>{[...d.children].forEach((b,i)=>b.setAttribute('aria-current',i===cur));pv.disabled=cur===0;nx.disabled=cur===pages-1;
if(shown!==cur){shown=cur;cs.forEach((c,i)=>{if(Math.floor(i/per)!==cur)toggle(c,false)})}};
const go=p=>{cur=want=Math.max(0,Math.min(pages-1,p));tr.scrollTo({left:left(cur),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});mark();clearTimeout(tm);tm=setTimeout(()=>want=null,900)};
const build=()=>{wd=tr.clientWidth;per=+getComputedStyle(tr).getPropertyValue('--n');pages=Math.ceil(cs.length/per);measure();d.innerHTML='';for(let i=0;i<pages;i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ir para a posição '+(i+1)+' de '+pages);b.onclick=()=>go(i);d.appendChild(b)}cur=Math.min(cur,pages-1);shown=-1;tr.scrollTo({left:left(cur)});mark()};
tr.addEventListener('scroll',()=>{if(want!==null)return;let best=0;for(let i=1;i<pages;i++)if(Math.abs(tr.scrollLeft-left(i))<Math.abs(tr.scrollLeft-left(best)))best=i;cur=best;mark()},{passive:true});
pv.onclick=()=>go(cur-1);nx.onclick=()=>go(cur+1);
tr.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();go(cur+k)}});
let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(tr.clientWidth!==wd)build()},150)});build();document.fonts&&document.fonts.ready.then(build)})();
