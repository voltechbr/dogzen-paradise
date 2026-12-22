/* CONFIG: destino de todos os botões "Agendar serviço" (troque aqui para mudar no site inteiro) */
const AGENDAR_URL='https://wa.me/5547996105615?text='+encodeURIComponent('Olá! Vim pelo site da DogZen Paradise e gostaria de saber mais sobre os serviços.');
const IMG={"hero": "assets/img/hero.jpg", "grupo": "assets/img/grupo.jpg", "marcelo": "assets/img/marcelo.jpg", "cao3": "assets/img/cao3.jpg", "cao4": "assets/img/cao4.jpg", "cao5": "assets/img/cao5.jpg", "obra": "assets/img/obra.jpg", "creche": "assets/img/creche.jpg", "tosa": "assets/img/tosa.jpg", "p0": "assets/img/p0.jpg", "pl": "assets/img/pl.jpg", "vista": "assets/img/espaco/vista-geral.jpg", "mural": "assets/img/espaco/mural-toras.jpg", "circuito": "assets/img/espaco/circuito-equilibrio.jpg", "convivio": "assets/img/espaco/convivio.jpg"},VID='assets/video/hero.mp4';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
IMG.logo=$('#ld img').src;
$$('img[data-k]').forEach(i=>i.src=IMG[i.dataset.k]);
$$('[data-agendar]').forEach(a=>{a.href=AGENDAR_URL;a.target='_blank';a.rel='noopener'});
const v=$('#hv');v.poster=calm?IMG.pl:IMG.p0;
if(!calm){v.src=VID;v.play().catch(()=>{})}
const go=()=>{$('#ld').classList.add('out');document.body.classList.add('ready')};
document.readyState==='complete'?go():addEventListener('load',go);setTimeout(go,3500);
const hd=$('#hd'),tr=$('#trail'),fl=$('.flow'),sts=$$('.st'),ps=$$('[data-par]');
const onS=()=>{hd.classList.toggle('s',scrollY>30);tr.style.transform='scaleX('+(scrollY/(document.body.scrollHeight-innerHeight||1))+')';
const r=fl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(innerHeight*.45)));fl.style.setProperty('--p',p);sts.forEach((s,i)=>s.classList.toggle('on',p>i/3+.04));
if(!calm)ps.forEach(e=>{const q=e.parentElement.getBoundingClientRect();e.style.transform='translateY('+((q.top+q.height/2-innerHeight/2)*e.dataset.par)+'px)'})};
addEventListener('scroll',onS,{passive:true});onS();
const mn=$('#menu'),nv=$('#nav');
mn.onclick=()=>{const o=mn.getAttribute('aria-expanded')!=='true';mn.setAttribute('aria-expanded',o);nv.classList.toggle('open',o)};
$$('#nav a').forEach(a=>a.onclick=()=>{mn.setAttribute('aria-expanded',false);nv.classList.remove('open')});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
const tabs=$$('.tab'),svs=$$('.sv');let cur=0;
const pick=n=>{if(n===cur)return;svs[cur].classList.remove('on');cur=n;tabs.forEach((t,i)=>{t.setAttribute('aria-selected',i===n);t.tabIndex=i===n?0:-1});svs[n].classList.add('on')};
tabs.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();const n=(cur+k+tabs.length)%tabs.length;pick(n);tabs[n].focus()}}});
$('#bone').onclick=()=>{const t=$('#toast');t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2200)};
