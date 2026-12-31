(function(){
const $=s=>document.querySelector(s),app=$('#app');
let S={done:{},stars:{},xp:0,streak:0,last:'',sound:true,best:0,dg:{coins:0,atk:0,hp:0,pots:0,clears:{}}};
try{const j=localStorage.getItem('calcmental');if(j)S=Object.assign(S,JSON.parse(j))}catch(e){}
S.dg=Object.assign({coins:0,atk:0,hp:0,pots:0,clears:{}},S.dg||{});
const save=()=>{try{localStorage.setItem('calcmental',JSON.stringify(S))}catch(e){}};
const dayStr=d=>{const z=new Date(d);return z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0')};
const COL=['#58cc02','#1cb0f6','#ff9600','#ce82ff','#ff4b4b','#00a98f'];
const OFF=[0,34,52,34,0,-34,-52,-34];
const MON=['👾','🐉','🦖','🧟','🤖','👹'];
const pick=a=>a[Math.random()*a.length|0];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* un jefe al final de cada unidad */
UNITS.forEach((u,ui)=>u.lessons.push({id:'boss_'+u.id,boss:true,emoji:MON[ui%MON.length],name:'Jefe: '+u.name,
 tip:{t:'⚔️ ¡Batalla de jefe!',p:'Mezcla todo lo de esta unidad. Cada acierto le quita vida al monstruo y cada error te cuesta un corazón. Respira y a calcular.',ex:'Acierta 12 y lo derrotas'},
 gen(){const ls=u.lessons.filter(l=>!l.boss),l=ls[R(0,ls.length-1)],q=l.gen();q.tip=l.tip;return q}}));

const flat=[];UNITS.forEach((u,ui)=>u.lessons.forEach((l,li)=>{l.unit=u;l.ui=ui;l.li=li;flat.push(l)}));
const unlocked=i=>i==0||!!S.done[flat[i-1].id]||!!S.done[flat[i].id];
let tab='ruta',G=null,T=null;
const stopT=()=>{if(T){clearInterval(T);T=null}};

const SAY={
 start:['¡Vamos! Yo te ayudo 🦊','¡Calentando motores!','Tú puedes, ¡a darle!'],
 ok:['¡Eso es, crack!','¡Qué nivel!','¡Así se hace!','¡Cerebro en llamas! 🧠','¡Perfecto!'],
 combo:['¡Racha de fuego! 🔥','¡Nadie te frena!','¡Estás on fire!'],
 no:['¡Casi! Pasa hasta a los genios','Tranqui, el truco te salva 😉','Respira y otra vez 💪','Fallar también enseña']};
const BOSS={
 start:['¡Nadie me ha vencido!','Jajaja, ¡no podrás conmigo!','Prepárate…'],
 ok:['¡Auch!','¡Eso dolió!','¡No, mi vida!','¡Ugh!'],
 combo:['¡Me estás ganando!','¡Piedad!','¡Detenlo alguien!'],
 no:['¡Jajaja! ¡Fallaste!','¡Te toqué!','¡Más rápido!']};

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
 no:()=>tone(180,.3,'sawtooth',0,.07),
 hit:()=>tone(110,.18,'square',0,.09),
 win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',i*.11,.12)),
 lose:()=>[392,330,262].forEach((f,i)=>tone(f,.3,'sine',i*.16,.12))};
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

/* ---------- utilidades ---------- */
function choices(a){
 const set=new Set([a]);
 const pool=shuffle([a+1,a-1,a+2,a-2,a+10,a-10,a+5,a-5,a+9,a-9,a+11,a-11,a+20,a-20,a*10].filter(x=>Number.isInteger(x)&&x>=0&&x!==a));
 for(const x of pool){if(set.size>=4)break;set.add(x)}
 for(let k=1;set.size<4;k++)set.add(a+k*3);
 return shuffle([...set]);
}
function touchStreak(){const t=dayStr(Date.now());if(S.last!=t){S.streak=S.last==dayStr(Date.now()-864e5)?S.streak+1:1;S.last=t}}
function countUp(el,to,ms){if(!el)return;const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}
const starsHtml=n=>'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i>';
const bossPct=()=>(1-G.n/G.total)*100;

/* ---------- vistas ---------- */
function head(){
 return `<div class="top"><div class="chip fire">🔥 ${S.streak}</div><div class="chip xp">⭐ ${S.xp} XP</div><div class="chip ok">✅ ${Object.keys(S.done).length}/${flat.length}</div><button class="chip snd" id="snd" aria-label="Sonido">${S.sound?'🔊':'🔇'}</button></div>`;
}
function bindTop(){const b=$('#snd');if(b)b.onclick=()=>{S.sound=!S.sound;save();b.textContent=S.sound?'🔊':'🔇';sfx.tap()}}

function home(){
 stopT();G=null;window.DG&&DG.reset();
 const cur=flat.findIndex(l=>!S.done[l.id]),rushOk=Object.keys(S.done).length>0;
 let h=head()+`<div class="main"><h1 class="enter">Cálculo Mental</h1><p class="sub enter">Un truco a la vez. Termina una lección para abrir la siguiente.</p>
 <div class="tabs"><button class="${tab=='ruta'?'on':''}" data-tab="ruta">🗺️ Ruta</button><button class="${tab=='trucos'?'on':''}" data-tab="trucos">📒 Trucos</button><button class="${tab=='dg'?'on':''}" data-tab="dg">⚔️ Mazmorra</button></div>`;
 if(tab=='ruta'){
  h+=`<button class="rush ${rushOk?'':'off'}" id="rush" ${rushOk?'':'disabled'}><div class="ri">⚡</div><div><b>Modo Relámpago</b><span>${rushOk?`60 segundos · sin parar · récord ${S.best}`:'Termina tu primera lección para abrirlo'}</span></div></button>`;
  UNITS.forEach((u,ui)=>{
   const c=COL[ui%COL.length],dn=u.lessons.filter(l=>S.done[l.id]).length;
   h+=`<section class="unit" style="--c:${c};--i:${ui}"><div class="uhead"><div><h2>${u.emoji} ${u.name}</h2><p>${u.desc}</p></div><div class="uprog">${dn}/${u.lessons.length}</div></div><div class="path">`;
   u.lessons.forEach((l,li)=>{
    const i=flat.indexOf(l),ok=unlocked(i),d=!!S.done[l.id],isCur=i===cur;
    h+=`<button class="node ${ok?'':'lock'} ${d?'done':''} ${isCur?'cur':''} ${l.boss?'boss':''}" style="${l.boss?'--c:#ff4b4b;':''}--o:${OFF[li%OFF.length]}px" data-l="${i}" ${ok?'':'disabled'}>${isCur?`<div class="bubble">${l.boss?'¡JEFE!':'¡EMPIEZA!'}</div>`:''}<div class="circle">${!ok?'🔒':d?(l.boss?'🏆':'✔️'):l.emoji}</div><b>${l.name}</b><span class="stars">${d?starsHtml(S.stars[l.id]||1):''}</span></button>`});
   h+='</div></section>'});
 }else if(tab=='dg'){
  h+=window.DG?DG.tabHtml():'';
 }else{
  flat.filter(l=>!l.boss).forEach((l,i)=>{h+=`<div class="tip" style="border-left-color:${COL[l.ui%COL.length]};animation-delay:${Math.min(i,8)*40}ms"><div class="t" style="color:${COL[l.ui%COL.length]}">${l.unit.name}</div><h2>${l.tip.t}</h2><p>${l.tip.p}</p><div class="ex">${l.tip.ex}</div></div>`});
 }
 app.innerHTML=h+'</div>';
 bindTop();
 app.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;sfx.tap();home()});
 app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{sfx.tap();showTip(+b.dataset.l)});
 if(tab=='dg'&&window.DG)DG.bind(app);
 const r=$('#rush');if(r&&rushOk)r.onclick=()=>{sfx.tap();rushStart()};
 const cn=$('.node.cur');if(cn&&tab=='ruta')setTimeout(()=>cn.scrollIntoView({block:'center',behavior:'smooth'}),150);
 else window.scrollTo(0,0);
}

function showTip(i){
 stopT();G=null;const l=flat[i];
 app.innerHTML=head()+`<div class="main"><div class="qhead"><button class="x" id="bk" aria-label="Cerrar">✕</button></div><div class="hero">${l.emoji}</div><h1 style="text-align:center" class="enter">${l.name}</h1>
 <div class="tip"><div class="t">💡 ${l.tip.t}</div><p>${l.tip.p}</p><div class="ex">${l.tip.ex}</div></div>
 <div class="sp"></div><button class="btn ${l.boss?'red':''}" id="go">${l.boss?'¡A pelear!':'Practicar'}</button></div>`;
 bindTop();$('#bk').onclick=home;$('#go').onclick=()=>{sfx.tap();start(i)};window.scrollTo(0,0);
}

/* ---------- lección ---------- */
function start(i){
 stopT();const l=flat[i];
 G={i,l,n:0,total:l.boss?12:10,hearts:3,ok:0,combo:0,cur:null,inp:'',seen:{},busy:false,pct:l.boss?100:0,mode:'q',qi:0,fmt:'pad',opts:null,msg:pick((l.boss?BOSS:SAY).start)};
 next();
}
function next(){
 if(G.hearts<=0)return end(false);
 if(G.n>=G.total)return end(true);
 let q,t=0;do{q=G.l.gen();t++}while(G.seen[q.q]&&t<12);
 G.seen[q.q]=1;G.cur=q;G.inp='';G.busy=false;
 G.fmt=(G.l.boss||G.qi%2==0)?'choice':'pad';G.qi++;
 G.opts=G.fmt==='choice'?choices(q.a):null;
 draw();
}
function draw(){
 const L=G.l,boss=!!L.boss,pct=boss?bossPct():G.n/G.total*100,from=G.pct;G.pct=pct;
 const body=G.fmt==='choice'
  ?`<div class="opts">${G.opts.map(v=>`<button class="opt" data-v="${v}">${v}</button>`).join('')}</div>`
  :`<div class="ans" id="a"></div>
 <div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="fn" data-k="b" aria-label="Borrar">⌫</button><button data-k="0">0</button><button class="fn" data-k="-" aria-label="Signo menos">−</button></div>
 <div class="sp"></div><button class="btn" id="chk" disabled>Comprobar</button>`;
 app.innerHTML=`<div class="main"><div class="qhead"><button class="x" id="bk" aria-label="Salir">✕</button><div class="bar ${boss?'hp':''}"><i id="pb" style="width:${from}%"></i></div><button class="hintb" id="hb" aria-label="Ver el truco">💡</button><div class="hearts" id="hr">❤️ ${G.hearts}</div></div>
 <div class="coach"><div class="mas ${boss?'boss':''}" id="mas">${boss?L.emoji:'🦊'}</div><div class="say" id="say">${G.msg}</div></div>
 <div class="q" id="q">${G.cur.q}${/=/.test(G.cur.q)?'':' ='}</div>${body}</div>`;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const p=$('#pb');if(p)p.style.width=pct+'%'}));
 $('#bk').onclick=home;$('#hb').onclick=showHint;
 if(G.fmt==='choice')app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(G.busy)return;G.inp=b.dataset.v;sfx.tap();check(b)});
 else{app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>key(b.dataset.k));$('#chk').onclick=()=>check();}
 window.scrollTo(0,0);
}
function showHint(){
 if(!G||G.busy||G.mode!=='q')return;
 const tp=G.cur.tip||G.l.tip;sfx.tap();
 const ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<div class="panel"><div class="t">💡 ${tp.t}</div><p>${tp.p}</p><div class="ex">${tp.ex}</div><div class="sp"></div><button class="btn blue" id="hc">Entendido</button></div>`;
 ov.onclick=e=>{if(e.target===ov)ov.remove()};
 app.appendChild(ov);$('#hc').onclick=()=>ov.remove();
}
function showAns(){
 const a=$('#a');if(!a)return;
 a.innerHTML=G.inp?`<b>${G.inp.replace('-','−')}</b>`:'';
 a.classList.toggle('has',!!G.inp);
 const c=$('#chk');if(c)c.disabled=(G.inp===''||G.inp==='-');
}
function key(k){
 if(!G||G.busy||G.fmt!=='pad')return;
 if(k=='b')G.inp=G.inp.slice(0,-1);
 else if(k=='-')G.inp=G.inp.startsWith('-')?G.inp.slice(1):'-'+G.inp;
 else if(G.inp.replace('-','').length<7)G.inp+=k;
 sfx.tap();buzz(5);showAns();
}
function sayNow(kind){
 const s=$('#say'),m=$('#mas');if(s)s.textContent=G.msg;
 if(m){m.classList.remove('bn','hit');void m.offsetWidth;m.classList.add(kind)}
}
function check(btn){
 if(!G||G.busy||G.inp===''||G.inp==='-')return;G.busy=true;
 const L=G.l,boss=!!L.boss,ok=Number(G.inp)===G.cur.a,q=$('#q'),M=boss?BOSS:SAY;
 if(btn){
  btn.classList.add(ok?'right':'wrong');
  if(!ok){const r=document.querySelector(`.opt[data-v="${G.cur.a}"]`);if(r)r.classList.add('right')}
  document.querySelectorAll('.opt').forEach(b=>{if(!b.classList.contains('right')&&!b.classList.contains('wrong'))b.classList.add('dim')});
 }
 if(ok){
  G.n++;G.ok++;G.combo++;sfx.ok();if(boss)sfx.hit();buzz(15);q.classList.add('bounce');
  G.pct=boss?bossPct():G.n/G.total*100;const pb=$('#pb');if(pb)pb.style.width=G.pct+'%';
  G.msg=pick(M[G.combo>=3?'combo':'ok']);sayNow(boss?'hit':'bn');
 }else{
  G.hearts--;G.combo=0;sfx.no();buzz([30,40,30]);q.classList.add('shake');
  const h=$('#hr');h.textContent='❤️ '+G.hearts;h.classList.add('hit');
  G.msg=pick(M.no);sayNow('bn');
 }
 const praise=['¡Correcto!','¡Eso es!','¡Qué rápido!','¡Perfecto!','¡Imparable!'][G.ok%5];
 const fb=document.createElement('div');fb.className='fb '+(ok?'ok':'no');
 fb.innerHTML=`<div class="in"><h3>${ok?'✅ '+praise:'❌ Respuesta: '+G.cur.a}</h3><p>${ok?(G.combo>=3?'🔥 '+G.combo+' seguidas':(boss?'¡Le quitaste vida!':'Sigue así.')):(G.cur.e||'')}</p><button class="btn ${ok?'':'red'}" id="nx">Continuar</button></div>`;
 app.appendChild(fb);$('#nx').onclick=()=>{sfx.tap();next()};
}

function end(win){
 const L=G.l,boss=!!L.boss;
 let gain=0,stars=Math.max(1,G.hearts);
 if(win){
  gain=10+G.ok*2+(G.hearts==3?5:0)+(boss?20:0);S.xp+=gain;S.done[L.id]=1;S.stars[L.id]=Math.max(S.stars[L.id]||0,stars);
  touchStreak();save();
 }
 const nx=flat[G.i+1],acc=Math.round(G.ok/Math.max(1,G.ok+(3-G.hearts))*100),lastG=G;
 app.innerHTML=head()+`<div class="main"><div class="big">${win?'🏆':(boss?L.emoji:'💔')}</div>
 ${win?`<div class="rstars">${[1,2,3].map(n=>`<span class="${n<=stars?'':'off'}" style="animation-delay:${.3+n*.15}s">⭐</span>`).join('')}</div>`:''}
 <h1 style="text-align:center" class="enter">${win?(boss?'¡Derrotaste al jefe!':'¡Lección completada!'):(boss?'El jefe te ganó esta vez':'Te quedaste sin vidas')}</h1>
 <p class="sub enter" style="text-align:center">${win?'Cada repetición hace tu cálculo más automático.':'Repasa el truco y vuelve a intentarlo, sin presión.'}</p>
 <div class="stats"><div class="stat xp"><b id="s1">0</b><span>XP ganado</span></div><div class="stat ac"><b><span id="s2" style="font-size:inherit;color:inherit">0</span>%</b><span>Precisión</span></div><div class="stat hr"><b>❤️ ${G.hearts}</b><span>Vidas</span></div></div>
 ${win&&nx?`<button class="btn" id="n1">Siguiente</button><div class="sp"></div>`:''}
 <button class="btn ${win?'ghost':''}" id="r1">${win?'Repetir':'Reintentar'}</button><div class="sp"></div><button class="btn ghost" id="h1">Volver a la ruta</button></div>`;
 G.mode='end';bindTop();
 countUp($('#s1'),gain,900);countUp($('#s2'),acc,900);
 if(win){confetti();sfx.win();buzz([20,30,20,30,60])}else{sfx.lose();buzz(80)}
 if($('#n1'))$('#n1').onclick=()=>showTip(lastG.i+1);
 $('#r1').onclick=()=>win?start(lastG.i):showTip(lastG.i);
 $('#h1').onclick=home;
 window.scrollTo(0,0);
}

/* ---------- modo Relámpago ---------- */
function rushStart(){
 stopT();
 const pool=flat.filter(l=>!l.boss&&S.done[l.id]);
 G={rush:true,mode:'r',pool:pool.length?pool:[flat[0]],score:0,ok:0,miss:0,combo:0,maxc:0,t:60,busy:false,last:''};
 rushNext();T=setInterval(tick,100);
}
function tick(){
 if(!G||!G.rush){stopT();return}
 G.t-=.1;const b=$('#tb');if(b)b.style.width=Math.min(100,Math.max(0,G.t/60*100))+'%';
 if(b)b.parentNode.classList.toggle('low',G.t<10);
 if(G.t<=0)rushEnd();
}
function rushNext(){
 const l=pick(G.pool);let q,t=0;do{q=l.gen();t++}while(q.q===G.last&&t<8);
 G.last=q.q;G.cur=q;G.opts=choices(q.a);G.busy=false;
 app.innerHTML=`<div class="main"><div class="qhead"><button class="x" id="bk" aria-label="Salir">✕</button><div class="bar time"><i id="tb" style="width:${Math.min(100,Math.max(0,G.t/60*100))}%"></i></div><div class="chip xp" id="rs">⭐ ${G.score}</div></div>
 <div class="combo" id="rc">${G.combo>=3?`<span>🔥 ${G.combo} seguidas</span>`:'&nbsp;'}</div>
 <div class="q" id="q">${q.q}${/=/.test(q.q)?'':' ='}</div>
 <div class="opts">${G.opts.map(v=>`<button class="opt" data-v="${v}">${v}</button>`).join('')}</div></div>`;
 $('#bk').onclick=home;
 app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>rushPick(+b.dataset.v,b));
}
function rushPick(v,btn){
 if(!G||!G.rush||G.busy)return;G.busy=true;
 const ok=v===G.cur.a;
 if(ok){G.ok++;G.combo++;G.maxc=Math.max(G.maxc,G.combo);G.score+=10+Math.min(G.combo,10);G.t=Math.min(75,G.t+2);sfx.ok();buzz(10)}
 else{G.miss++;G.combo=0;G.t-=4;sfx.no();buzz([20,30,20])}
 btn.classList.add(ok?'right':'wrong');
 if(!ok){const r=document.querySelector(`.opt[data-v="${G.cur.a}"]`);if(r)r.classList.add('right')}
 document.querySelectorAll('.opt').forEach(b=>{if(!b.classList.contains('right')&&!b.classList.contains('wrong'))b.classList.add('dim')});
 const rs=$('#rs');if(rs)rs.textContent='⭐ '+G.score;
 setTimeout(()=>{if(G&&G.rush&&G.t>0)rushNext()},ok?260:850);
}
function rushEnd(){
 stopT();const R0=G;G=null;
 const gain=Math.round(R0.score/4),rec=R0.score>S.best;
 S.xp+=gain;if(rec)S.best=R0.score;touchStreak();save();
 app.innerHTML=head()+`<div class="main"><div class="big">${rec?'🏅':'⚡'}</div>
 <h1 style="text-align:center" class="enter">${rec?'¡Nuevo récord!':'¡Se acabó el tiempo!'}</h1>
 <p class="sub enter" style="text-align:center">${rec?'Superaste tu mejor marca.':'Récord actual: '+S.best+' puntos'}</p>
 <div class="stats"><div class="stat xp"><b id="s1">0</b><span>Puntos</span></div><div class="stat ac"><b id="s2">0</b><span>Aciertos</span></div><div class="stat hr"><b id="s3">0</b><span>Mejor racha</span></div></div>
 <p class="sub" style="text-align:center">+${gain} XP</p>
 <button class="btn" id="r1">Jugar de nuevo</button><div class="sp"></div><button class="btn ghost" id="h1">Volver a la ruta</button></div>`;
 bindTop();countUp($('#s1'),R0.score,900);countUp($('#s2'),R0.ok,900);countUp($('#s3'),R0.maxc,900);
 if(rec){confetti();sfx.win()}else sfx.lose();
 $('#r1').onclick=rushStart;$('#h1').onclick=home;window.scrollTo(0,0);
}

/* teclado físico (pruebas en computadora) */
addEventListener('keydown',e=>{
 if(!G||G.mode!=='q')return;
 if(e.key==='Enter'){const n=$('#nx');if(n)n.click();else if(G.fmt==='pad')check();return}
 if(G.fmt!=='pad')return;
 if(/^[0-9]$/.test(e.key))key(e.key);
 else if(e.key==='Backspace')key('b');
 else if(e.key==='-')key('-');
});

window.CM={S,save,sfx,buzz,confetti,pick,shuffle,choices,home,head,bindTop,stopT,setT:(f,ms)=>{stopT();T=setInterval(f,ms)},app,flat,UNITS,COL,countUp,touchStreak,clearG:()=>{G=null}};
home();
})();
