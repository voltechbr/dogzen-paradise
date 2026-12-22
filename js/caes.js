/* "Conheça nossos cães" */
(()=>{const box=document.getElementById('cc-box'),sl=[...box.querySelectorAll('.cc-s')],tg=[...box.querySelectorAll('.cc-tag')],st=box.querySelector('.cc-stage'),live=document.getElementById('cc-live');
let cur=0;box.parentElement.classList.add('js');
const show=(n,dir)=>{n=(n+sl.length)%sl.length;if(n===cur)return;
sl.forEach((s,i)=>{s.classList.toggle('was',i===cur);s.classList.toggle('on',i===n)});
box.classList.add('go');box.classList.toggle('back',(dir||n-cur)<0);
tg.forEach((t,i)=>t.setAttribute('aria-pressed',i===n));cur=n;
live.textContent=tg[n].textContent.trim()+', '+(n+1)+' de '+sl.length};
tg.forEach((t,i)=>t.onclick=()=>show(i));
document.getElementById('cc-pv').onclick=()=>show(cur-1,-1);
document.getElementById('cc-nx').onclick=()=>show(cur+1,1);
box.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();show(cur+d,d);if(tg.includes(document.activeElement))tg[cur].focus()}});
let x=null,y=0;
st.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY});
st.addEventListener('pointercancel',()=>x=null);
st.addEventListener('pointerup',e=>{if(x===null)return;const dx=e.clientX-x;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(e.clientY-y)){const d=dx<0?1:-1;show(cur+d,d)}x=null})})();
