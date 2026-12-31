(function(){
const $=s=>document.querySelector(s);
const FL=[
 {n:'Sótano de las Sumas',w:['#3a2a4f','#1d1530'],b:['Dragón Sumador','dragon','#e8503a',{}],e:[['Rata','beast','#9a8b7d',{ears:'round'}],['Murciélago','bat','#7a5ac0'],['Araña','spider','#5b2a3a'],['Serpiente','snake','#4fbf4a']]},
 {n:'Catacumbas de las Restas',w:['#2c3b4a','#141d27'],b:['Rey Esqueleto','skull','#efe9d4',{crown:1,ec:'#ff4b4b'}],e:[['Esqueleto','skull','#efe9d4',{}],['Fantasma','blob','#cfe6ff',{ghost:1}],['Slime','blob','#5bd05b',{}],['Duende','beast','#7cc24a',{ears:'point'}]]},
 {n:'Cueva de las Multiplicaciones',w:['#4a3426','#22160f'],b:['Rex Multiplicador','dragon','#5aa83c',{wings:false}],e:[['Orco','beast','#6fa84a',{ears:'point',tusks:1}],['Lobo','beast','#8a93a3',{ears:'point'}],['Escorpión','crab','#c9772a',{tail:1}],['Jabalí','beast','#8a5a3a',{ears:'round',tusks:1}]]},
 {n:'Pantano de las Divisiones',w:['#21463f','#0f221f'],b:['Kraken Divisor','octo','#2aa6a0',{n:6}],e:[['Cangrejo','crab','#e5503a',{}],['Pulpo','octo','#a56ad8',{}],['Tiburón','fish','#5a8fc4'],['Sapo','blob','#6fb04a',{frog:1}]]},
 {n:'Torre de los Trucos',w:['#3a3f66','#1a1c33'],b:['Conde Cuadrado','cloak','#2a2233',{vamp:1,ec:'#ff4b4b'}],e:[['Mago','cloak','#3b5bd0',{hat:'#3b5bd0'}],['Genio','cloak','#2ab5c9',{genie:1,turban:1}],['Gárgola','beast','#7a8190',{ears:'point',horns:1,wings:1}],['Demonio','cloak','#c0392b',{horns:1}]]},
 {n:'Mercado de los Porcentajes',w:['#5a4a24','#2a2210'],b:['Hidra del Descuento','hydra','#4fa84a',{}],e:[['Abeja','bug','#ffc800',{k:'bee'}],['Hormiga','bug','#7a2a20',{k:'ant'}],['Mosca','bug','#4a5560',{k:'fly'}],['Mantis','bug','#6fbf3a',{k:'mantis'}]]},
 {n:'Laboratorio del Álgebra',w:['#2a3a4f','#0f1722'],b:['Robot X','robot','#8794a8',{horns:1,ec:'#ff4b4b'}],e:[['Dron','drone','#7a8aa0'],['Alien','alien','#6fd46f'],['Cíborg','robot','#9aa6b8',{half:1}],['Androide','robot','#e8eef5',{ec:'#5ec8ff'}]]}
];
const mon=(d,b)=>ART.mon(d,b);
let D=null;
const stats=()=>{const d=CM.S.dg;return{max:100+20*d.hp,atk:25+5*d.atk}};
const unitInfo=f=>{const ls=CM.UNITS[f].lessons.filter(l=>!l.boss);return{ls,done:ls.filter(l=>CM.S.done[l.id])}};

/* ---------- pestaña: tienda y pisos ---------- */
function item(k,emoji,name,desc,price,can){return `<button class="item ${can?'':'off'}" data-buy="${k}"><div class="ie">${emoji}</div><b>${name}</b><span>${desc}</span><em>${price}</em></button>`}
function tabHtml(){
 const S=CM.S,d=S.dg,st=stats(),ca=30+25*d.atk,ch=30+25*d.hp;
 let h=`<p class="sub enter">Cada piso usa lo que ya aprendiste. Acierta exacto para pegar fuerte, y defiéndete de los monstruos.</p>
 <div class="shop enter"><div class="shophead"><b>🏪 Tienda</b><span class="coins">💰 ${d.coins}</span></div><div class="items">
 ${item('atk','🗡️','Espada',d.atk>=10?'Nivel máx.':`Daño ${st.atk} → ${st.atk+5}`,d.atk>=10?'MÁX':'💰 '+ca,d.atk<10&&d.coins>=ca)}
 ${item('hp','🛡️','Armadura',d.hp>=10?'Nivel máx.':`Vida ${st.max} → ${st.max+20}`,d.hp>=10?'MÁX':'💰 '+ch,d.hp<10&&d.coins>=ch)}
 ${item('pot','🧪','Poción',`Cura 40 · tienes ${d.pots}`,d.pots>=9?'MÁX':'💰 15',d.pots<9&&d.coins>=15)}
 </div></div>`;
 CM.UNITS.forEach((u,f)=>{
  const {ls,done}=unitInfo(f),ok=done.length>0,cl=d.clears[f]||0,F=FL[f];
  h+=`<button class="floor ${ok?'':'lock'}" style="--c:${CM.COL[f%CM.COL.length]};animation-delay:${f*50}ms" data-f="${f}" ${ok?'':'disabled'}><div class="fi">${ok?mon(F.b,0):'🔒'}</div><div><b>${F.n}</b><span>${ok?`${done.length}/${ls.length} lecciones aprendidas · ${cl?'Superado ×'+cl:'Sin superar'}`:`Completa una lección de «${u.name}» para abrirlo`}</span></div></button>`;
 });
 return h;
}
function buy(k){
 const d=CM.S.dg;let c=k=='atk'?30+25*d.atk:k=='hp'?30+25*d.hp:15;
 if(d.coins<c||(k!='pot'&&d[k]>=10)||(k=='pot'&&d.pots>=9)){CM.sfx.no();return}
 d.coins-=c;if(k=='pot')d.pots++;else d[k]++;
 CM.save();CM.sfx.ok();const y=scrollY;CM.home();requestAnimationFrame(()=>scrollTo(0,y));
}
function bind(root){
 root.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>buy(b.dataset.buy));
 root.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{CM.sfx.tap();intro(+b.dataset.f)});
}

/* ---------- entrada al piso ---------- */
function intro(f){
 const F=FL[f],st=stats(),{done}=unitInfo(f);
 CM.app.innerHTML=CM.head()+`<div class="main"><div class="qhead"><button class="x" id="bk" aria-label="Cerrar">✕</button></div><div class="bossp" style="--w1:${F.w[0]};--w2:${F.w[1]}">${mon(F.b,1)}</div>
 <h1 style="text-align:center" class="enter">${F.n}</h1><p class="sub" style="text-align:center">Jefe del piso: ${F.b[0]}</p>
 <div class="tip"><div class="t">⚔️ Cómo se pelea</div><p>🎯 <b>Exacto</b> = 100% del daño (¡en menos de 6 s es crítico ×1.5!)<br>🪙 <b>Cerca</b> (±10%) = mitad del daño<br>❌ <b>Lejos</b> o sin tiempo = fallas<br>🛡️ Cuando el monstruo ataca, toca la respuesta correcta para bloquear.</p></div>
 <div class="stats"><div class="stat hr"><b>❤️ ${st.max}</b><span>Vida</span></div><div class="stat xp"><b>🗡️ ${st.atk}</b><span>Daño</span></div><div class="stat ac"><b>🧪 ${CM.S.dg.pots}</b><span>Pociones</span></div></div>
 <p class="sub" style="text-align:center">4 salas + jefe · preguntas de: ${done.map(l=>l.name).join(', ')}</p>
 <button class="btn" id="go">¡Entrar!</button></div>`;
 CM.bindTop();$('#bk').onclick=CM.home;$('#go').onclick=()=>{CM.sfx.tap();start(f)};scrollTo(0,0);
}

/* ---------- combate ---------- */
function start(f){
 CM.stopT();CM.clearG();const st=stats(),{done}=unitInfo(f);
 D={f,F:FL[f],pool:done,room:0,hp:st.max,max:st.max,atkv:st.atk,coins:0,ex:0,cl:0,mi:0,phase:'atk',busy:false,shH:100,shE:100,last:''};
 spawn();atkTurn();
}
function spawn(){
 const r=D.room,boss=r>=4,F=D.F;
 D.e=boss?{def:F.b,name:F.b[0],max:120+10*D.f,dmg:26+2*D.f,boss:true}
  :{def:F.e[r],name:F.e[r][0],max:[40,50,60,70][r]+5*D.f,dmg:12+3*r+2*D.f};
 D.e.hp=D.e.max;D.shE=100;
}
function nextQ(){const l=CM.pick(D.pool);let q,t=0;do{q=l.gen();t++}while(q.q===D.last&&t<8);D.last=q.q;q.tip=l.tip;return q}
function atkTurn(){D.phase='atk';D.cur=nextQ();D.inp='';D.busy=false;D.t=25;D.tmax=25;D.t0=performance.now();draw();CM.setT(tick,100)}
function defTurn(){D.phase='def';D.cur=nextQ();D.opts=CM.choices(D.cur.a);D.busy=false;D.t=8;D.tmax=8;draw();CM.setT(tick,100)}

function draw(){
 const e=D.e,atk=D.phase==='atk',hp=D.hp/D.max*100,ep=e.hp/e.max*100;
 const body=atk
  ?`<div class="ans" id="a"></div><div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="fn" data-k="b" aria-label="Borrar">⌫</button><button data-k="0">0</button><button class="fn" data-k="-" aria-label="Signo menos">−</button></div><div class="sp"></div><button class="btn" id="chk" disabled>¡Atacar!</button>`
  :`<div class="opts">${D.opts.map(v=>`<button class="opt" data-v="${v}">${v}</button>`).join('')}</div>`;
 CM.app.innerHTML=`<div class="main dg"><div class="qhead"><button class="x" id="bk" aria-label="Salir">✕</button><div class="dgtitle">${D.F.n} · Sala ${D.room+1}/5</div><button class="hintb" id="pot" aria-label="Usar poción">🧪 ${CM.S.dg.pots}</button></div>
 <div class="arena" style="--w1:${D.F.w[0]};--w2:${D.F.w[1]}"><div class="torch l"></div><div class="torch r"></div><div class="flr"></div><div class="fxl" id="fxl"></div>
 <div class="fighter" id="hero"><div class="hpw"><div class="hpbar"><i id="hh" style="width:${D.shH}%"></i></div><small id="ht">❤️ ${D.hp}/${D.max}</small></div><div class="fe">${ART.hero()}</div><div class="shd"></div></div>
 <div class="fighter foe${e.boss?' boss':''}" id="foe"><div class="hpw"><div class="hpbar red"><i id="eh" style="width:${D.shE}%"></i></div><small>${e.name}</small></div><div class="fe">${mon(e.def,e.boss)}</div><div class="shd"></div></div></div>
 <div class="bar time" id="tbw"><i id="tb" style="width:100%"></i></div>
 <div class="phase ${D.phase}">${atk?'⚔️ ¡Ataca! Resuelve para golpear':'🛡️ ¡Defiéndete!'}</div>
 <div class="q" id="q">${D.cur.q}${/=/.test(D.cur.q)?'':' ='}</div><div class="dfb" id="dfb"></div>${body}</div>`;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const a=$('#hh'),b=$('#eh');if(a)a.style.width=hp+'%';if(b)b.style.width=ep+'%';D.shH=hp;D.shE=ep}));
 $('#bk').onclick=()=>{CM.stopT();D=null;CM.home()};
 $('#pot').onclick=usePot;
 if(atk){CM.app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>key(b.dataset.k));$('#chk').onclick=attack}
 else CM.app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(!D.busy)resolveDef(+b.dataset.v===D.cur.a,b)});
 scrollTo(0,0);
}
function tick(){
 if(!D||D.busy)return;
 D.t-=.1;const b=$('#tb');
 if(b){b.style.width=Math.max(0,D.t/D.tmax*100)+'%';b.parentNode.classList.toggle('low',D.t<D.tmax*.3)}
 if(D.t<=0){if(D.phase==='atk')resolveAtk('miss',0,true);else resolveDef(false,null,true)}
}
function anim(sel,cls){const el=$(sel);if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function float(sel,txt,cls){const el=$(sel);if(!el)return;const s=document.createElement('span');s.className='float '+cls;s.textContent=txt;el.appendChild(s);setTimeout(()=>s.remove(),1100)}
function fx(sel,kind){
 const el=$(sel);if(!el)return;const w=document.createElement('div');w.className='ifx '+kind;
 if(kind=='slash')w.innerHTML='<i></i>';
 else if(kind=='ring')w.innerHTML='<i></i>';
 else{let h='';for(let i=0;i<9;i++){const an=i/9*6.283+Math.random()*.5,r=34+Math.random()*34;h+=`<i style="--dx:${Math.cos(an)*r}px;--dy:${Math.sin(an)*r}px"></i>`}w.innerHTML=h}
 el.appendChild(w);setTimeout(()=>w.remove(),700);
}
function setBars(){
 const a=$('#hh'),b=$('#eh'),t=$('#ht');
 D.shH=D.hp/D.max*100;D.shE=D.e.hp/D.e.max*100;
 if(a)a.style.width=D.shH+'%';if(b)b.style.width=D.shE+'%';if(t)t.textContent=`❤️ ${D.hp}/${D.max}`;
}
function key(k){
 if(!D||D.busy||D.phase!=='atk')return;
 if(k=='b')D.inp=D.inp.slice(0,-1);
 else if(k=='-')D.inp=D.inp.startsWith('-')?D.inp.slice(1):'-'+D.inp;
 else if(D.inp.replace('-','').length<7)D.inp+=k;
 CM.sfx.tap();const a=$('#a');
 if(a){a.innerHTML=D.inp?`<b>${D.inp.replace('-','−')}</b>`:'';a.classList.toggle('has',!!D.inp)}
 const c=$('#chk');if(c)c.disabled=(D.inp===''||D.inp==='-');
}
function attack(){
 if(!D||D.busy||D.inp===''||D.inp==='-')return;
 const a=D.cur.a,v=Number(D.inp),tol=Math.max(1,Math.round(Math.abs(a)*.1)),took=(performance.now()-D.t0)/1000;
 if(v===a)resolveAtk(took<6?'crit':'exact',took<6?1.5:1);
 else if(Math.abs(v-a)<=tol)resolveAtk('close',.5);
 else resolveAtk('miss',0);
}
function resolveAtk(kind,mult,to){
 D.busy=true;CM.stopT();
 const a=D.cur.a,dmg=Math.round(D.atkv*mult),e=D.cur.e||'';
 D.e.hp=Math.max(0,D.e.hp-dmg);
 if(kind=='crit'||kind=='exact')D.ex++;else if(kind=='close')D.cl++;else D.mi++;
 anim('#hero .fe','lunge');anim('#hero','swing');
 if(dmg>0){setTimeout(()=>{anim('#foe .fe','hitm');fx('#foe',kind=='close'?'spark':'slash');if(kind!='close')fx('#foe','spark')},200);CM.sfx.hit();if(kind!='close')CM.sfx.ok();CM.buzz(15)}else{CM.sfx.no();CM.buzz([30,40,30])}
 float('#foe',kind=='miss'?(to?'¡Sin tiempo!':'¡Fallaste!'):'-'+dmg+(kind=='crit'?' ⚡':kind=='close'?' ½':''),kind=='miss'?'mi':kind=='close'?'cl':'ex');
 setBars();
 const L=$('#dfb');
 if(L)L.textContent=kind=='crit'?'⚡ ¡CRÍTICO! Rápido y exacto':kind=='exact'?'🎯 ¡Exacto!':kind=='close'?`🪙 ¡Casi! Era ${a}`:'';
 if(D.e.hp<=0){setTimeout(()=>{const f=$('#foe');if(f)f.classList.add('die')},420);return setTimeout(kill,1250)}
 if(kind=='miss'){
  const fb=document.createElement('div');fb.className='fb no';
  fb.innerHTML=`<div class="in"><h3>❌ ${to?'Se acabó el tiempo. ':''}Respuesta: ${a}</h3><p>${e}</p><button class="btn red" id="nx">Continuar</button></div>`;
  CM.app.appendChild(fb);$('#nx').onclick=()=>{CM.sfx.tap();defTurn()};
 }else setTimeout(defTurn,kind=='close'?1400:1000);
}
function vignette(){const v=document.createElement('div');v.className='vig';CM.app.appendChild(v);setTimeout(()=>v.remove(),650)}
function resolveDef(ok,btn,to){
 if(!D||D.busy)return;D.busy=true;CM.stopT();
 const a=D.cur.a;
 if(btn)btn.classList.add(ok?'right':'wrong');
 if(!ok){const r=document.querySelector(`.opt[data-v="${a}"]`);if(r)r.classList.add('right')}
 document.querySelectorAll('.opt').forEach(b=>{if(!b.classList.contains('right')&&!b.classList.contains('wrong'))b.classList.add('dim')});
 anim('#foe .fe','lunge2');
 if(ok){setTimeout(()=>{anim('#hero','blk');fx('#hero','ring')},200);float('#hero','🛡️ ¡Bloqueo!','bk');CM.sfx.ok()}
 else{const dm=D.e.dmg;D.hp=Math.max(0,D.hp-dm);setTimeout(()=>{float('#hero','-'+dm,'mi');anim('#hero .fe','hitm');fx('#hero','spark');vignette();setBars()},220);CM.sfx.no();CM.buzz([40,40,40])}
 const L=$('#dfb');if(L)L.textContent=ok?'🛡️ ¡Bloqueaste el ataque!':`💥 ${to?'Sin tiempo. ':''}Era ${a}. ${D.cur.e||''}`;
 setTimeout(()=>{if(D.hp<=0)die();else atkTurn()},ok?950:1900);
}
function usePot(){
 const d=CM.S.dg;
 if(!D||D.busy||D.phase!=='atk'||d.pots<1||D.hp>=D.max){CM.sfx.no();return}
 d.pots--;D.hp=Math.min(D.max,D.hp+40);CM.save();CM.sfx.win();
 float('#hero','+40 💚','hl');setBars();const p=$('#pot');if(p)p.textContent='🧪 '+d.pots;
}

/* ---------- resultados ---------- */
function kill(){
 const boss=D.e.boss,c=boss?40:5+D.room*3,d=CM.S.dg;
 D.coins+=c;d.coins+=c;
 let drop='';if(!boss&&Math.random()<.2&&d.pots<9){d.pots++;drop=' y 🧪 una poción'}
 CM.save();CM.sfx.win();
 if(boss)return victory();
 D.room++;const heal=Math.round(D.max*.25);D.hp=Math.min(D.max,D.hp+heal);
 const ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<div class="panel"><div class="t">⚔️ ¡Sala superada!</div><div class="dead">${mon(D.e.def,0)}</div><h2 style="margin:6px 0">${D.e.name} derrotado</h2><p>+${c} 💰${drop}<br>Descansas y recuperas ${heal} de vida.</p><div class="sp"></div><button class="btn" id="nr">Siguiente sala (${D.room+1}/5)</button></div>`;
 CM.app.appendChild(ov);
 $('#nr').onclick=()=>{CM.sfx.tap();ov.remove();spawn();atkTurn()};
}
function endScreen(win){
 CM.stopT();const R=D,f=R.f;D=null;
 CM.app.innerHTML=CM.head()+`<div class="main"><div class="big">${win?'🏆':'💀'}</div>
 <h1 style="text-align:center" class="enter">${win?`¡${R.F.b[0]} derrotado!`:`Caíste en la sala ${R.room+1}`}</h1>
 <p class="sub enter" style="text-align:center">${win?'Piso superado. Tu cerebro y tu espada están más fuertes.':'Las monedas que ganaste son tuyas. ¡Compra mejoras y vuelve!'}</p>
 <div class="stats"><div class="stat xp"><b id="s1">0</b><span>Monedas</span></div><div class="stat ac"><b id="s2">0</b><span>Exactos</span></div><div class="stat hr"><b id="s3">0</b><span>Cerca / fallos</span></div></div>
 <button class="btn" id="r1">${win?'Jugar otra vez':'Reintentar'}</button><div class="sp"></div><button class="btn ghost" id="h1">Volver a la mazmorra</button></div>`;
 CM.bindTop();CM.countUp($('#s1'),R.coins,900);CM.countUp($('#s2'),R.ex,900);$('#s3').textContent=R.cl+' / '+R.mi;
 if(win){CM.confetti();CM.sfx.win()}else CM.sfx.lose();
 $('#r1').onclick=()=>start(f);$('#h1').onclick=CM.home;scrollTo(0,0);
}
function victory(){
 const d=CM.S.dg;d.clears[D.f]=(d.clears[D.f]||0)+1;d.coins+=30;D.coins+=30;if(d.pots<9)d.pots++;
 CM.S.xp+=25;CM.touchStreak();CM.save();endScreen(true);
}
function die(){CM.save();const h=$('#hero');if(h)h.classList.add('die');setTimeout(()=>endScreen(false),900)}

addEventListener('keydown',e=>{
 if(!D||D.busy||D.phase!=='atk')return;
 if(/^[0-9]$/.test(e.key))key(e.key);
 else if(e.key==='Backspace')key('b');
 else if(e.key==='-')key('-');
 else if(e.key==='Enter')attack();
});
window.DG={tabHtml,bind,reset:()=>{D=null}};
})();
