(function(){
const $=s=>document.querySelector(s),app=$('#app');
let S={done:{},stars:{},xp:0,streak:0,last:'',sound:true};
try{const j=localStorage.getItem('calcmental');if(j)S=Object.assign(S,JSON.parse(j))}catch(e){}
const save=()=>{try{localStorage.setItem('calcmental',JSON.stringify(S))}catch(e){}};
const dayStr=d=>{const z=new Date(d);return z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0')};
const COL=['#58cc02','#1cb0f6','#ff9600','#ce82ff','#ff4b4b','#00a98f'];
const OFF=[0,34,52,34,0,-34,-52,-34];
const flat=[];UNITS.forEach((u,ui)=>u.lessons.forEach((l,li)=>{l.unit=u;l.ui=ui;l.li=li;flat.push(l)}));
const unlocked=i=>i==0||!!S.done[flat[i-1].id];
let tab='ruta',G=null;

/* ---------- sonido y vibración ---------- */
let AC=null;
function tone(f,d,type,t0,v){
 if(!S.sound)return;
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(t0||0);o.type=type||'triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.12,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.03)}catch(e){}
}
const sfx={
 tap:()=>tone(540,.05,'triangle',0,.05),
 ok:()=>{tone(660,.12,'triangle',0,.12);tone(990,.2,'triangle',.09,.12)},
 no:()=>{tone(180,.3,'sawtooth',0,.07)},
 win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',i*.11,.12)),
 lose:()=>[392,330,262].forEach((f,i)=>tone(f,.3,'sine',i*.16,.12))
};
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};

/* ---------- confeti ---------- */
function confetti(){
 const c=$('#fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
 const cols=['#58cc02','#1cb0f6','#ffc800','#ff4b4b','#ce82ff','#ff9600'];
 const P=Array.from({length:120},()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,s:5+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.random()*6|0]}));
 const t0=performance.now();
 (function f(t){const k=t-t0;x.clearRect(0,0,c.width,c.height);
  P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=Math.max(0,1-k/2400);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
  if(k<2400)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})(t0);
}

/* ---------- vistas ---------- */
function head(){
 return `<div class="top"><div class="chip fire">🔥 ${S.streak}</div><div class="chip xp">⭐ ${S.xp} XP</div><div class="chip ok">✅ ${Object.keys(S.done).length}/${flat.length}</div><button class="chip snd" id="snd" aria-label="Sonido">${S.sound?'🔊':'🔇'}</button></div>`;
}
function bindTop(){const b=$('#snd');if(b)b.onclick=()=>{S.sound=!S.sound;save();b.textContent=S.sound?'🔊':'🔇';sfx.tap()}}
const starsHtml=n=>'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i>';

function home(){
 G=null;
 const cur=flat.findIndex(l=>!S.done[l.id]);
 let h=head()+`<div class="main"><h1 class="enter">Cálculo Mental</h1><p class="sub enter">Un truco a la vez. Termina una lección para abrir la siguiente.</p>
 <div class="tabs"><button class="${tab=='ruta'?'on':''}" data-tab="ruta">🗺️ Ruta</button><button class="${tab=='trucos'?'on':''}" data-tab="trucos">📒 Trucos</button></div>`;
 if(tab=='ruta'){
  UNITS.forEach((u,ui)=>{
   const c=COL[ui%COL.length],dn=u.lessons.filter(l=>S.done[l.id]).length;
   h+=`<section class="unit" style="--c:${c};--i:${ui}"><div class="uhead"><div><h2>${u.emoji} ${u.name}</h2><p>${u.desc}</p></div><div class="uprog">${dn}/${u.lessons.length}</div></div><div class="path">`;
   u.lessons.forEach((l,li)=>{
    const i=flat.indexOf(l),ok=unlocked(i),d=!!S.done[l.id],isCur=i===cur;
    h+=`<button class="node ${ok?'':'lock'} ${d?'done':''} ${isCur?'cur':''}" style="--o:${OFF[li%OFF.length]}px" data-l="${i}" ${ok?'':'disabled'}>${isCur?'<div class="bubble">¡EMPIEZA!</div>':''}<div class="circle">${!ok?'🔒':d?'✔️':l.emoji}</div><b>${l.name}</b><span class="stars">${d?starsHtml(S.stars[l.id]||1):''}</span></button>`});
   h+='</div></section>'});
 }else{
  flat.forEach((l,i)=>{h+=`<div class="tip" style="border-left-color:${COL[l.ui%COL.length]};animation-delay:${Math.min(i,8)*40}ms"><div class="t" style="color:${COL[l.ui%COL.length]}">${l.unit.name}</div><h2>${l.tip.t}</h2><p>${l.tip.p}</p><div class="ex">${l.tip.ex}</div></div>`});
 }
 app.innerHTML=h+'</div>';
 bindTop();
 app.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;sfx.tap();home()});
 app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{sfx.tap();showTip(+b.dataset.l)});
 const cn=$('.node.cur');if(cn&&tab=='ruta')setTimeout(()=>cn.scrollIntoView({block:'center',behavior:'smooth'}),150);
 else window.scrollTo(0,0);
}

function showTip(i){
 G=null;const l=flat[i];
 app.innerHTML=head()+`<div class="main"><div class="qhead"><button class="x" id="bk" aria-label="Cerrar">✕</button></div><div class="hero">${l.emoji}</div><h1 style="text-align:center" class="enter">${l.name}</h1>
 <div class="tip"><div class="t">💡 ${l.tip.t}</div><p>${l.tip.p}</p><div class="ex">${l.tip.ex}</div></div>
 <div class="sp"></div><button class="btn" id="go">Practicar</button></div>`;
 bindTop();$('#bk').onclick=home;$('#go').onclick=()=>{sfx.tap();start(i)};window.scrollTo(0,0);
}

function start(i){G={i,l:flat[i],n:0,total:10,hearts:3,ok:0,combo:0,cur:null,inp:'',seen:{},busy:false,pct:0,mode:'q'};next()}

function next(){
 if(G.hearts<=0)return end(false);
 if(G.n>=G.total)return end(true);
 let q,t=0;do{q=G.l.gen();t++}while(G.seen[q.q]&&t<12);
 G.seen[q.q]=1;G.cur=q;G.inp='';G.busy=false;draw();
}

function draw(){
 const pct=G.n/G.total*100,from=G.pct;G.pct=pct;
 app.innerHTML=`<div class="main"><div class="qhead"><button class="x" id="bk" aria-label="Salir">✕</button><div class="bar"><i id="pb" style="width:${from}%"></i></div><div class="hearts" id="hr">❤️ ${G.hearts}</div></div>
 <div class="combo">${G.combo>=3?`<span>🔥 ${G.combo} seguidas</span>`:''}</div>
 <div class="q" id="q">${G.cur.q}${/=/.test(G.cur.q)?'':' ='}</div><div class="ans" id="a"></div>
 <div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="fn" data-k="b" aria-label="Borrar">⌫</button><button data-k="0">0</button><button class="fn" data-k="-" aria-label="Signo menos">−</button></div>
 <div class="sp"></div><button class="btn" id="chk" disabled>Comprobar</button></div>`;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const p=$('#pb');if(p)p.style.width=pct+'%'}));
 $('#bk').onclick=home;
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>key(b.dataset.k));
 $('#chk').onclick=check;
 window.scrollTo(0,0);
}

function showAns(){
 const a=$('#a');if(!a)return;
 a.innerHTML=G.inp?`<b>${G.inp.replace('-','−')}</b>`:'';
 a.classList.toggle('has',!!G.inp);
 const c=$('#chk');if(c)c.disabled=(G.inp===''||G.inp==='-');
}
function key(k){
 if(!G||G.busy)return;
 if(k=='b')G.inp=G.inp.slice(0,-1);
 else if(k=='-')G.inp=G.inp.startsWith('-')?G.inp.slice(1):'-'+G.inp;
 else if(G.inp.replace('-','').length<7)G.inp+=k;
 sfx.tap();buzz(5);showAns();
}

function check(){
 if(!G||G.busy||G.inp===''||G.inp==='-')return;G.busy=true;
 const ok=Number(G.inp)===G.cur.a,q=$('#q');
 if(ok){G.n++;G.ok++;G.combo++;sfx.ok();buzz(15);q.classList.add('bounce');const pb=$('#pb');if(pb)pb.style.width=(G.n/G.total*100)+'%'}
 else{G.hearts--;G.combo=0;sfx.no();buzz([30,40,30]);q.classList.add('shake');const h=$('#hr');h.textContent='❤️ '+G.hearts;h.classList.add('hit')}
 const msg=['¡Correcto!','¡Eso es!','¡Qué rápido!','¡Perfecto!','¡Imparable!'][G.ok%5];
 const fb=document.createElement('div');fb.className='fb '+(ok?'ok':'no');
 fb.innerHTML=`<div class="in"><h3>${ok?'✅ '+msg:'❌ Respuesta: '+G.cur.a}</h3><p>${ok?(G.combo>=3?'🔥 '+G.combo+' seguidas':'Sigue así.'):(G.cur.e||'')}</p><button class="btn ${ok?'':'red'}" id="nx">Continuar</button></div>`;
 app.appendChild(fb);$('#nx').onclick=()=>{sfx.tap();next()};
}

function countUp(el,to,ms){const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}

function end(win){
 let gain=0,stars=Math.max(1,G.hearts);
 if(win){
  gain=10+G.ok*2+(G.hearts==3?5:0);S.xp+=gain;S.done[G.l.id]=1;S.stars[G.l.id]=Math.max(S.stars[G.l.id]||0,stars);
  const t=dayStr(Date.now());
  if(S.last!=t){S.streak=S.last==dayStr(Date.now()-864e5)?S.streak+1:1;S.last=t}
  save();
 }
 const nx=flat[G.i+1],acc=Math.round(G.ok/Math.max(1,G.ok+(3-G.hearts))*100),lastG=G;
 app.innerHTML=head()+`<div class="main"><div class="big">${win?'🏆':'💔'}</div>
 ${win?`<div class="rstars">${[1,2,3].map(n=>`<span class="${n<=stars?'':'off'}" style="animation-delay:${.3+n*.15}s">⭐</span>`).join('')}</div>`:''}
 <h1 style="text-align:center" class="enter">${win?'¡Lección completada!':'Te quedaste sin vidas'}</h1>
 <p class="sub enter" style="text-align:center">${win?'Cada repetición hace tu cálculo más automático.':'Repasa el truco y vuelve a intentarlo, sin presión.'}</p>
 <div class="stats"><div class="stat xp"><b id="s1">0</b><span>XP ganado</span></div><div class="stat ac"><b><span id="s2" style="font-size:inherit;color:inherit">0</span>%</b><span>Precisión</span></div><div class="stat hr"><b>❤️ ${G.hearts}</b><span>Vidas</span></div></div>
 ${win&&nx?`<button class="btn" id="n1">Siguiente lección</button><div class="sp"></div>`:''}
 <button class="btn ${win?'ghost':''}" id="r1">${win?'Repetir':'Reintentar'}</button><div class="sp"></div><button class="btn ghost" id="h1">Volver a la ruta</button></div>`;
 G.mode='end';bindTop();
 countUp($('#s1'),gain,900);countUp($('#s2'),acc,900);
 if(win){confetti();sfx.win();buzz([20,30,20,30,60])}else{sfx.lose();buzz(80)}
 if($('#n1'))$('#n1').onclick=()=>showTip(lastG.i+1);
 $('#r1').onclick=()=>win?start(lastG.i):showTip(lastG.i);
 $('#h1').onclick=home;
 window.scrollTo(0,0);
}

/* teclado físico (pruebas en computadora) */
addEventListener('keydown',e=>{
 if(!G||G.mode!=='q')return;
 if(/^[0-9]$/.test(e.key))key(e.key);
 else if(e.key==='Backspace')key('b');
 else if(e.key==='-')key('-');
 else if(e.key==='Enter'){const n=$('#nx');if(n)n.click();else check()}
});

home();
})();
