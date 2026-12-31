(function(){
const OL='#0e1a1f',ST=`stroke="${OL}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
function sh(h,p){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=p<0?0:255,t=Math.abs(p)/100;r=Math.round((f-r)*t+r);g=Math.round((f-g)*t+g);b=Math.round((f-b)*t+b);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
const eye=(x,y,r,col='#ffd34d')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.12}" fill="#fff" ${ST} stroke-width="3"/><circle cx="${x-r*.1}" cy="${y+r*.1}" r="${r*.56}" fill="${col}"/><circle cx="${x-r*.1}" cy="${y+r*.1}" r="${r*.28}" fill="#111"/><circle cx="${x+r*.15}" cy="${y-r*.3}" r="${r*.2}" fill="#fff"/>`;
const brow=(x1,y1,x2,y2,w=7)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${OL}" stroke-width="${w}" stroke-linecap="round"/>`;
const fang=(x,y,s=8)=>`<path d="M${x-s*.6} ${y}L${x} ${y+s*1.4}L${x+s*.6} ${y}Z" fill="#fff" ${ST} stroke-width="2"/>`;
const hl=(x,y,rx,ry,r=-20)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".22" transform="rotate(${r} ${x} ${y})"/>`;
const limb=(d,c,w=11)=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w-5}" stroke-linecap="round" stroke-linejoin="round"/>`;

const A={
blob(c,o){const ec=o.ec||'#ffd34d';
 let s=o.ghost?`<path d="M34 80C34 36 166 36 166 80L166 160q-13-16-26 0q-13 16-26 0q-13-16-26 0q-13 16-26 0q-13-16-26 0Z" fill="${c}" ${ST}/>`:`<path d="M26 160C10 100 48 54 100 54S190 100 174 160C140 174 60 174 26 160Z" fill="${c}" ${ST}/>`;
 s+=hl(70,86,22,10);
 s+=o.frog?`<circle cx="64" cy="70" r="21" fill="${c}" ${ST}/><circle cx="136" cy="70" r="21" fill="${c}" ${ST}/>${eye(64,70,12)}${eye(136,70,12)}<path d="M44 128Q100 176 156 128" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="92" cy="104" r="3" fill="${OL}"/><circle cx="108" cy="104" r="3" fill="${OL}"/>`
  :`${eye(76,104,13,ec)}${eye(124,104,13,ec)}${brow(56,86,90,98)}${brow(144,86,110,98)}<path d="M70 136L82 150L96 136L108 150L122 136L132 144" fill="#fff" ${ST} stroke-width="3"/>`;
 return s;},
beast(c,o){const d=sh(c,-28),l=sh(c,38),ec=o.ec||'#ffd34d';let s='';
 if(o.wings)s+=`<path d="M52 124C-2 92 2 34 14 18C42 40 60 52 64 92Z" fill="${d}" ${ST}/><path d="M148 124C202 92 198 34 186 18C158 40 140 52 136 92Z" fill="${d}" ${ST}/>`;
 s+=o.ears=='round'?`<circle cx="54" cy="58" r="22" fill="${c}" ${ST}/><circle cx="146" cy="58" r="22" fill="${c}" ${ST}/><circle cx="54" cy="60" r="11" fill="#f5a3b5"/><circle cx="146" cy="60" r="11" fill="#f5a3b5"/>`
  :`<path d="M44 80L48 16L92 54Z" fill="${c}" ${ST}/><path d="M156 80L152 16L108 54Z" fill="${c}" ${ST}/><path d="M54 64L55 36L76 54Z" fill="${d}"/><path d="M146 64L145 36L124 54Z" fill="${d}"/>`;
 if(o.horns)s+=`<path d="M64 60Q40 28 60 6Q64 38 86 54Z" fill="#e8e0c8" ${ST}/><path d="M136 60Q160 28 140 6Q136 38 114 54Z" fill="#e8e0c8" ${ST}/>`;
 s+=`<ellipse cx="100" cy="152" rx="56" ry="40" fill="${c}" ${ST}/><ellipse cx="100" cy="158" rx="33" ry="26" fill="${l}"/><ellipse cx="42" cy="156" rx="17" ry="22" fill="${c}" ${ST}/><ellipse cx="158" cy="156" rx="17" ry="22" fill="${c}" ${ST}/>`;
 for(const x of [32,42,52,148,158,168])s+=`<path d="M${x-4} 170L${x} 186L${x+4} 170Z" fill="#fff" ${ST} stroke-width="2"/>`;
 s+=`<ellipse cx="100" cy="96" rx="56" ry="46" fill="${c}" ${ST}/>${hl(72,70,20,9)}<ellipse cx="100" cy="114" rx="28" ry="19" fill="${l}" ${ST} stroke-width="3"/><ellipse cx="100" cy="104" rx="9" ry="6" fill="${OL}"/>`;
 s+=eye(72,86,11,ec)+eye(128,86,11,ec)+brow(52,68,90,84,8)+brow(148,68,110,84,8);
 s+=`<path d="M78 124Q100 138 122 124" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>${fang(86,126,9)}${fang(114,126,9)}`;
 if(o.tusks)s+=`<path d="M68 122Q52 140 62 158Q76 144 82 126Z" fill="#f4efd9" ${ST} stroke-width="3"/><path d="M132 122Q148 140 138 158Q124 144 118 126Z" fill="#f4efd9" ${ST} stroke-width="3"/>`;
 return s;},
bat(c){const d=sh(c,-30);
 return `<path d="M100 122C70 48 20 48 6 98C26 92 34 108 50 102C58 120 80 120 100 142Z" fill="${d}" ${ST}/><path d="M100 122C130 48 180 48 194 98C174 92 166 108 150 102C142 120 120 120 100 142Z" fill="${d}" ${ST}/>`
 +`<ellipse cx="100" cy="134" rx="30" ry="38" fill="${c}" ${ST}/><ellipse cx="100" cy="144" rx="16" ry="22" fill="${sh(c,35)}"/><path d="M74 80L68 30L96 62Z" fill="${c}" ${ST}/><path d="M126 80L132 30L104 62Z" fill="${c}" ${ST}/><circle cx="100" cy="94" r="30" fill="${c}" ${ST}/>${hl(88,82,12,6)}`
 +eye(88,92,8,'#ff4b4b')+eye(112,92,8,'#ff4b4b')+brow(74,80,94,88,6)+brow(126,80,106,88,6)+`<path d="M90 110Q100 116 110 110" fill="none" stroke="${OL}" stroke-width="3"/>`+fang(93,110,7)+fang(107,110,7);},
spider(c){const d=sh(c,-30);let s='';
 for(const [a,b,e] of [[[62,112],[22,84],[8,124]],[[66,126],[20,130],[10,168]],[[70,138],[28,160],[20,192]],[[64,100],[30,62],[12,84]]]){
  s+=limb(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${e[0]} ${e[1]}`,d,11)+limb(`M${200-a[0]} ${a[1]}L${200-b[0]} ${b[1]}L${200-e[0]} ${e[1]}`,d,11)}
 return s+`<ellipse cx="100" cy="130" rx="44" ry="40" fill="${c}" ${ST}/><path d="M100 106L88 130L100 156L112 130Z" fill="#ff4b4b" opacity=".85"/>${hl(82,114,14,8)}<circle cx="100" cy="86" r="28" fill="${d}" ${ST}/>`
 +eye(88,82,9,'#ff4b4b')+eye(112,82,9,'#ff4b4b')+`<circle cx="76" cy="96" r="4.5" fill="#ff4b4b"/><circle cx="124" cy="96" r="4.5" fill="#ff4b4b"/>`+brow(76,70,94,78,6)+brow(124,70,106,78,6)+fang(92,104,8)+fang(108,104,8);},
snake(c){const l=sh(c,40),p='M30 180C20 132 160 152 150 106C142 72 72 88 92 58';
 return `<path d="${p}" fill="none" stroke="${OL}" stroke-width="42" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${c}" stroke-width="34" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${l}" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 15" opacity=".85"/>`
 +`<path d="M96 70L96 96M96 96L88 108M96 96L104 108" fill="none" stroke="#ff4b4b" stroke-width="4" stroke-linecap="round"/><ellipse cx="96" cy="48" rx="34" ry="26" fill="${c}" ${ST}/>${hl(80,38,14,6)}`
 +eye(82,44,9)+eye(110,44,9)+brow(68,30,90,38,6)+brow(124,30,102,38,6)+fang(88,66,6)+fang(104,66,6);},
dragon(c,o){const d=sh(c,-30),l=sh(c,42);let s='';
 if(o.wings!==false)s+=`<path d="M52 112C-4 92 -2 26 20 6C40 36 64 42 72 72Z" fill="${d}" ${ST}/><path d="M148 112C204 92 202 26 180 6C160 36 136 42 128 72Z" fill="${d}" ${ST}/>`;
 s+=`<path d="M62 66Q44 22 70 4Q70 38 88 56Z" fill="#f4e7c0" ${ST}/><path d="M138 66Q156 22 130 4Q130 38 112 56Z" fill="#f4e7c0" ${ST}/><ellipse cx="100" cy="100" rx="58" ry="50" fill="${c}" ${ST}/>${hl(76,72,22,10)}<path d="M90 54L100 36L110 54Z" fill="${d}" ${ST} stroke-width="3"/>`;
 s+=`<path d="M52 130C52 112 148 112 148 130C148 168 120 184 100 184C80 184 52 168 52 130Z" fill="${l}" ${ST}/><ellipse cx="86" cy="136" rx="5" ry="7" fill="${OL}"/><ellipse cx="114" cy="136" rx="5" ry="7" fill="${OL}"/><path d="M66 154Q100 172 134 154" fill="none" stroke="${OL}" stroke-width="4"/>${fang(76,155,9)}${fang(124,155,9)}`;
 return s+eye(70,88,12,'#ff9a1f')+eye(130,88,12,'#ff9a1f')+brow(48,70,90,84,9)+brow(152,70,110,84,9);},
skull(c,o){const ec=o.ec||'#7dffb0';
 let s=limb('M72 152L62 192M128 152L138 192M100 156L100 194','#efe9d4',9)+`<ellipse cx="100" cy="164" rx="46" ry="26" fill="#d9d2b8" ${ST}/><path d="M62 158Q100 172 138 158M64 172Q100 186 136 172" fill="none" stroke="${OL}" stroke-width="4"/>`;
 s+=`<path d="M48 100C40 28 160 28 152 100C152 118 142 124 140 140L60 140C58 124 48 118 48 100Z" fill="${c}" ${ST}/>${hl(76,60,16,8)}<ellipse cx="76" cy="98" rx="17" ry="19" fill="${OL}"/><ellipse cx="124" cy="98" rx="17" ry="19" fill="${OL}"/><circle cx="78" cy="100" r="6" fill="${ec}"/><circle cx="122" cy="100" r="6" fill="${ec}"/><path d="M100 112L91 130L109 130Z" fill="${OL}"/><rect x="62" y="138" width="76" height="16" rx="4" fill="${c}" ${ST} stroke-width="3"/><path d="M75 138V154M88 138V154M100 138V154M112 138V154M125 138V154" stroke="${OL}" stroke-width="3"/>`;
 s+=brow(56,78,94,90,8)+brow(144,78,106,90,8);
 if(o.crown)s+=`<path d="M56 56L64 24L82 44L100 14L118 44L136 24L144 56Z" fill="#ffc800" ${ST}/><circle cx="100" cy="30" r="5.5" fill="#ff4b4b"/>`;
 return s;},
crab(c,o){const d=sh(c,-30);let s='';
 s+=limb('M64 142L24 158',d)+limb('M66 154L28 186',d)+limb('M136 142L176 158',d)+limb('M134 154L172 186',d);
 if(o.tail)s+=`<path d="M132 132C194 124 198 62 150 40" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M132 132C194 124 198 62 150 40" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"/><path d="M152 38L134 30L146 58Z" fill="#ff4b4b" ${ST} stroke-width="3"/>`;
 s+=limb('M70 128L40 104',c,13)+limb('M130 128L160 104',c,13)+`<circle cx="36" cy="94" r="27" fill="${c}" ${ST}/><path d="M36 94L14 66L42 66Z" fill="${OL}"/><circle cx="164" cy="94" r="27" fill="${c}" ${ST}/><path d="M164 94L186 66L158 66Z" fill="${OL}"/>`;
 s+=`<ellipse cx="100" cy="138" rx="52" ry="36" fill="${c}" ${ST}/>${hl(78,122,18,8)}`+limb('M84 108L80 84M116 108L120 84',d,7)+eye(80,80,11)+eye(120,80,11)+brow(64,64,90,74,6)+brow(136,64,110,74,6);
 return s+`<path d="M84 152Q100 164 116 152" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`;},
octo(c,o){const l=sh(c,40),n=o.n||5;let s='';
 for(let i=0;i<n;i++){const x=34+i*(132/(n-1)),w=(i%2?-1:1)*14,p=`M${x} 120C${x+w} 148 ${x-w} 170 ${x+w*.6} 194`;s+=limb(p,c,22)+`<circle cx="${x+w*.3}" cy="150" r="3" fill="${l}"/><circle cx="${x}" cy="170" r="2.5" fill="${l}"/>`}
 s+=`<path d="M32 130C18 28 182 28 168 130C140 144 60 144 32 130Z" fill="${c}" ${ST}/>${hl(68,64,22,10)}<circle cx="80" cy="60" r="5" fill="${l}" opacity=".6"/><circle cx="124" cy="52" r="4" fill="${l}" opacity=".6"/>`;
 return s+eye(74,102,13,'#ffd34d')+eye(126,102,13,'#ffd34d')+brow(52,84,90,96,8)+brow(148,84,110,96,8)+`<path d="M84 128Q100 138 116 128" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`;},
fish(c){const d=sh(c,-30),l=sh(c,55);let s=`<path d="M174 122L198 82L192 122L198 162Z" fill="${d}" ${ST}/><path d="M96 84L130 32L138 92Z" fill="${d}" ${ST}/><path d="M6 124C30 68 142 68 184 118C142 174 40 174 6 124Z" fill="${c}" ${ST}/><path d="M12 130C50 164 142 162 182 122C150 152 60 154 12 130Z" fill="${l}"/>${hl(84,94,28,8,-8)}`;
 s+=`<path d="M8 128Q50 146 94 136" fill="none" stroke="${OL}" stroke-width="4"/>`;for(const x of [22,36,50,64,78])s+=fang(x,132,7);
 return s+`<path d="M104 112Q112 126 104 140M116 112Q124 126 116 140" fill="none" stroke="${OL}" stroke-width="3"/><path d="M80 150L96 186L112 150Z" fill="${d}" ${ST}/>`+eye(48,104,10,'#ff4b4b')+brow(34,90,62,100,6);},
cloak(c,o){const d=sh(c,-35),l=sh(c,30),ec=o.ec||'#ffd34d';let s='';
 if(!o.vamp&&!o.genie)s+=`<path d="M168 60V196" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M168 60V196" stroke="#9a6a33" stroke-width="5" stroke-linecap="round"/><circle cx="168" cy="52" r="13" fill="${o.orb||'#7ad7ff'}" ${ST} stroke-width="3"/><circle cx="164" cy="48" r="4" fill="#fff" opacity=".85"/>`;
 s+=o.genie?`<path d="M58 124C36 152 70 170 92 186C100 198 114 190 108 176C138 170 162 150 142 124Z" fill="${c}" ${ST}/>`:`<path d="M38 194C42 124 64 92 100 92C136 92 158 124 162 194Z" fill="${c}" ${ST}/><path d="M100 124V194" stroke="${d}" stroke-width="5"/>${hl(70,134,12,26,20)}`;
 s+=`<ellipse cx="56" cy="148" rx="14" ry="12" fill="${l}" ${ST}/><ellipse cx="144" cy="148" rx="14" ry="12" fill="${l}" ${ST}/>`;
 if(o.vamp)s+=`<path d="M52 104L36 54L86 94Z" fill="${d}" ${ST}/><path d="M148 104L164 54L114 94Z" fill="${d}" ${ST}/><path d="M100 94L84 124L100 164L116 124Z" fill="#c0283a" ${ST} stroke-width="3"/>`;
 s+=o.vamp?`<ellipse cx="100" cy="82" rx="26" ry="30" fill="#e9dcd0" ${ST}/><path d="M74 72Q100 38 126 72Q112 58 100 62Q88 58 74 72Z" fill="#14181d" ${ST} stroke-width="3"/>${eye(90,84,6,ec)}${eye(110,84,6,ec)}${brow(80,74,95,80,4)}${brow(120,74,105,80,4)}${fang(94,100,6)}${fang(106,100,6)}<path d="M90 99Q100 104 110 99" fill="none" stroke="${OL}" stroke-width="2.5"/>`
  :`<ellipse cx="100" cy="82" rx="34" ry="38" fill="${d}" ${ST}/><ellipse cx="100" cy="86" rx="22" ry="22" fill="#12161c"/><ellipse cx="90" cy="86" rx="5" ry="7" fill="${ec}"/><ellipse cx="110" cy="86" rx="5" ry="7" fill="${ec}"/>`;
 if(o.hat)s+=`<path d="M56 62C70 40 92 26 112 2C108 30 130 44 144 62Z" fill="${o.hat}" ${ST}/><ellipse cx="100" cy="62" rx="50" ry="10" fill="${o.hat}" ${ST}/><path d="M94 38l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#ffd34d"/>`;
 if(o.horns)s+=`<path d="M72 60Q50 40 60 12Q74 36 90 52Z" fill="#2a1a1a" ${ST}/><path d="M128 60Q150 40 140 12Q126 36 110 52Z" fill="#2a1a1a" ${ST}/>`;
 if(o.turban)s+=`<path d="M62 64C56 26 144 26 138 64Q100 50 62 64Z" fill="#f1e6c8" ${ST}/><circle cx="100" cy="48" r="7" fill="#ff4b4b" ${ST} stroke-width="3"/>`;
 return s;},
bug(c,o){const k=o.k,d=sh(c,-40),l=sh(c,40);let s='';
 const wing=(x,r)=>`<ellipse cx="${x}" cy="96" rx="40" ry="18" transform="rotate(${r} ${x} 96)" fill="#d8ecff" opacity=".72" ${ST} stroke-width="3"/>`;
 const ant=`<path d="M90 52Q76 24 60 22M110 52Q124 24 140 22" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="22" r="4.5" fill="${OL}"/><circle cx="140" cy="22" r="4.5" fill="${OL}"/>`;
 if(k=='ant'){for(const y of [96,114,132])s+=limb(`M86 ${y}L50 ${y+10}L34 ${y+34}`,d,9)+limb(`M114 ${y}L150 ${y+10}L166 ${y+34}`,d,9);
  s+=ant+`<ellipse cx="100" cy="154" rx="34" ry="34" fill="${c}" ${ST}/><ellipse cx="100" cy="106" rx="20" ry="18" fill="${c}" ${ST}/><circle cx="100" cy="64" r="27" fill="${c}" ${ST}/>${hl(86,54,10,6)}<path d="M80 86L68 100M120 86L132 100" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`+eye(88,62,8,'#ff4b4b')+eye(112,62,8,'#ff4b4b')+brow(76,50,92,57,5)+brow(124,50,108,57,5)}
 else if(k=='mantis'){s+=ant+`<ellipse cx="100" cy="144" rx="26" ry="44" fill="${c}" ${ST}/><path d="M86 118L60 80L34 96L44 128Z" fill="${c}" ${ST}/><path d="M114 118L140 80L166 96L156 128Z" fill="${c}" ${ST}/><path d="M34 96L24 84M40 108L28 104M44 128L32 132" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M166 96L176 84M160 108L172 104M156 128L168 132" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M74 66L100 40L126 66L108 108L92 108Z" fill="${c}" ${ST}/>${hl(92,64,10,6)}`+eye(86,72,10,'#ff4b4b')+eye(114,72,10,'#ff4b4b')+brow(72,58,92,66,5)+brow(128,58,108,66,5)}
 else{s+=wing(52,-28)+wing(148,28)+`<ellipse cx="100" cy="132" rx="38" ry="48" fill="${c}" ${ST}/>`;
  if(k=='bee')s+=`<path d="M64 120Q100 132 136 120M62 142Q100 154 138 142" fill="none" stroke="${OL}" stroke-width="12"/><path d="M100 178L92 196L108 196Z" fill="#ff4b4b" ${ST} stroke-width="3"/>`;
  s+=hl(84,112,12,22,10)+ant+`<circle cx="100" cy="76" r="29" fill="${k=='fly'?d:c}" ${ST}/>`;
  s+=k=='fly'?`<ellipse cx="82" cy="74" rx="15" ry="18" fill="#c0392b" ${ST} stroke-width="3"/><ellipse cx="118" cy="74" rx="15" ry="18" fill="#c0392b" ${ST} stroke-width="3"/><circle cx="78" cy="68" r="4" fill="#fff" opacity=".6"/><circle cx="114" cy="68" r="4" fill="#fff" opacity=".6"/>`:eye(88,74,9,'#ff4b4b')+eye(112,74,9,'#ff4b4b')+brow(76,62,92,70,5)+brow(124,62,108,70,5);
  s+=fang(94,94,6)+fang(106,94,6)}
 return s;},
hydra(c){const d=sh(c,-30),l=sh(c,40);let s='';
 const heads=[[44,62],[100,36],[156,62]];
 for(const [x,y] of heads)s+=limb(`M100 172C${100+(x-100)*.2} 130 ${x} 120 ${x} ${y+8}`,c,26);
 s+=`<ellipse cx="100" cy="176" rx="62" ry="24" fill="${c}" ${ST}/>${hl(78,170,20,6,-10)}`;
 for(const [x,y] of heads){s+=`<ellipse cx="${x}" cy="${y}" rx="25" ry="19" fill="${c}" ${ST}/>${hl(x-8,y-6,8,4)}`+eye(x-9,y-3,6.5)+eye(x+9,y-3,6.5)+brow(x-18,y-14,x-4,y-9,4)+brow(x+18,y-14,x+4,y-9,4)+fang(x-6,y+13,5)+fang(x+6,y+13,5)}
 return s;},
robot(c,o){const d=sh(c,-35),l=sh(c,40),ec=o.ec||'#ff4b4b';let s='';
 s+=limb('M66 142L44 166',d,13)+limb('M134 142L156 166',d,13)+`<rect x="68" y="126" width="64" height="62" rx="12" fill="${c}" ${ST}/><rect x="84" y="140" width="32" height="22" rx="5" fill="${d}" ${ST} stroke-width="3"/><circle cx="94" cy="151" r="4" fill="${ec}"/><circle cx="106" cy="151" r="4" fill="#ffd34d"/><circle cx="62" cy="136" r="12" fill="${l}" ${ST}/><circle cx="138" cy="136" r="12" fill="${l}" ${ST}/>`;
 if(o.horns)s+=`<path d="M60 56Q34 40 44 10Q60 34 78 48Z" fill="#2a2f3a" ${ST}/><path d="M140 56Q166 40 156 10Q140 34 122 48Z" fill="#2a2f3a" ${ST}/>`;
 s+=`<path d="M100 52V30" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="26" r="8" fill="${ec}" ${ST} stroke-width="3"/><rect x="54" y="50" width="92" height="72" rx="18" fill="${c}" ${ST}/>${hl(72,64,16,7)}`;
 if(o.half)s+=`<path d="M54 68Q54 50 74 50L100 50L100 122L74 122Q54 122 54 104Z" fill="#e6b88c" ${ST}/>`;
 s+=`<rect x="64" y="72" width="72" height="30" rx="12" fill="#10161c" ${ST} stroke-width="3"/>`;
 s+=o.half?`<circle cx="82" cy="87" r="7" fill="#fff"/><circle cx="82" cy="87" r="3.5" fill="#222"/><circle cx="118" cy="87" r="9" fill="${ec}"/><circle cx="115" cy="84" r="3" fill="#fff"/>`:`<rect x="72" y="82" width="56" height="10" rx="5" fill="${ec}"/><rect x="72" y="82" width="56" height="4" rx="2" fill="#fff" opacity=".5"/>`;
 return s+`<path d="M74 110H126" stroke="${OL}" stroke-width="3" stroke-dasharray="4 5"/><circle cx="62" cy="58" r="3.5" fill="${l}"/><circle cx="138" cy="58" r="3.5" fill="${l}"/>`;},
drone(c){const d=sh(c,-35),l=sh(c,40);
 return `<path d="M30 64H96M104 64H170" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M30 64H96M104 64H170" stroke="#aab6c6" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="14 6"/><path d="M100 64V84" stroke="${OL}" stroke-width="8"/>`
 +`<path d="M74 142Q78 176 82 142Z M118 142Q122 176 126 142Z" fill="#ffb347" ${ST} stroke-width="3"/><ellipse cx="100" cy="122" rx="76" ry="28" fill="${c}" ${ST}/><ellipse cx="100" cy="132" rx="62" ry="14" fill="${d}" opacity=".6"/><path d="M62 112C62 70 138 70 138 112Z" fill="${l}" ${ST}/>${hl(84,92,14,6)}`
 +`<circle cx="100" cy="104" r="19" fill="#10161c" ${ST} stroke-width="3"/><circle cx="100" cy="104" r="11" fill="#ff4b4b"/><circle cx="96" cy="100" r="4" fill="#fff"/><circle cx="46" cy="124" r="5" fill="#ffd34d"/><circle cx="72" cy="136" r="4" fill="#7dffb0"/><circle cx="128" cy="136" r="4" fill="#7dffb0"/><circle cx="154" cy="124" r="5" fill="#ffd34d"/>`;},
alien(c){const d=sh(c,-30);
 return limb('M78 160L48 176M122 160L152 176',c,9)+`<ellipse cx="100" cy="170" rx="26" ry="22" fill="${c}" ${ST}/><path d="M100 26C38 26 38 128 100 152C162 128 162 26 100 26Z" fill="${c}" ${ST}/>${hl(78,56,16,9)}`
 +`<path d="M54 82Q76 64 94 96Q70 108 54 82Z" fill="#0b0f14" ${ST} stroke-width="3"/><path d="M146 82Q124 64 106 96Q130 108 146 82Z" fill="#0b0f14" ${ST} stroke-width="3"/><circle cx="76" cy="86" r="4" fill="#fff"/><circle cx="124" cy="86" r="4" fill="#fff"/><path d="M90 124Q100 130 110 124" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/><circle cx="94" cy="112" r="2" fill="${d}"/><circle cx="106" cy="112" r="2" fill="${d}"/>`
 +`<path d="M72 36Q60 14 48 12M128 36Q140 14 152 12" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle cx="48" cy="12" r="5" fill="#ffd34d" ${ST} stroke-width="2.5"/><circle cx="152" cy="12" r="5" fill="#ffd34d" ${ST} stroke-width="2.5"/>`;}
};

function hero(){
 const fur='#ff8a1f',fl='#ffb25c',wh='#fff6e8',ar='#5d7da8',arl='#8fb0dc',gold='#ffc800',cape='#d6384a';
 return `<svg viewBox="0 0 180 200" class="hsvg">
 <g class="tail"><path d="M64 152C14 156 4 112 20 94C28 120 50 128 70 128Z" fill="${fur}" ${ST}/><path d="M20 94C12 102 10 114 16 124C24 116 26 104 20 94Z" fill="${wh}"/></g>
 <path d="M72 92C44 112 38 162 50 180L104 180L98 96Z" fill="${cape}" ${ST}/>
 <rect x="74" y="152" width="22" height="34" rx="8" fill="#3b4660" ${ST}/><rect x="100" y="152" width="22" height="34" rx="8" fill="#3b4660" ${ST}/>
 <path d="M70 184H98V194H68Z" fill="#2a2f40" ${ST} stroke-width="3"/><path d="M98 184H126V194H96Z" fill="#2a2f40" ${ST} stroke-width="3"/>
 <path d="M72 94C66 130 70 156 84 158H112C126 156 130 130 124 94Z" fill="${ar}" ${ST}/><path d="M80 100C78 118 80 130 86 138" fill="none" stroke="${arl}" stroke-width="6" stroke-linecap="round" opacity=".8"/>
 <rect x="72" y="138" width="54" height="11" rx="4" fill="${gold}" ${ST} stroke-width="3"/><rect x="92" y="136" width="14" height="15" rx="3" fill="#ffe27a" ${ST} stroke-width="3"/>
 <g class="shield"><path d="M34 100L72 96L72 138Q72 160 53 170Q34 160 34 138Z" fill="${gold}" ${ST}/><path d="M42 106L64 104L64 136Q64 152 53 160Q42 152 42 136Z" fill="#2a64c8"/><path d="M53 112V150M44 128H62" stroke="${gold}" stroke-width="5" stroke-linecap="round"/></g>
 <path d="M118 104L148 114" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><path d="M118 104L148 114" stroke="${arl}" stroke-width="11" stroke-linecap="round"/>
 <g class="sword"><rect x="143" y="108" width="7" height="22" rx="3" fill="#6b3f1f" ${ST} stroke-width="3" transform="rotate(0)"/><rect x="132" y="102" width="30" height="8" rx="3" fill="${gold}" ${ST} stroke-width="3"/><path d="M140 102L146.5 -6L153 102Z" fill="#e8f0f8" ${ST}/><path d="M146.5 98V4" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/></g>
 <circle cx="150" cy="116" r="9" fill="${fl}" ${ST} stroke-width="3"/>
 <path d="M80 58L74 18L102 42Z" fill="${fur}" ${ST}/><path d="M84 50L80 28L96 42Z" fill="#7a3b12"/><path d="M110 42L134 16L136 56Z" fill="${fur}" ${ST}/><path d="M118 42L130 28L130 50Z" fill="#7a3b12"/>
 <ellipse cx="104" cy="72" rx="33" ry="28" fill="${fur}" ${ST}/>
 <path d="M116 80Q150 78 156 92Q148 104 118 98Z" fill="${wh}" ${ST}/><ellipse cx="155" cy="90" rx="5.5" ry="4.5" fill="${OL}"/>
 <path d="M128 98Q142 102 150 98" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
 <path d="M70 66Q104 42 138 62L136 70Q104 52 72 74Z" fill="${arl}" ${ST} stroke-width="3"/>
 <ellipse cx="124" cy="70" rx="8" ry="9" fill="#fff" ${ST} stroke-width="3"/><circle cx="127" cy="71" r="4.5" fill="#111"/><circle cx="128.5" cy="69" r="1.6" fill="#fff"/><path d="M112 58L134 66" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
 </svg>`;
}
window.ART={hero,mon:(def,boss)=>{const [n,k,c,o]=def;return `<svg viewBox="0 0 200 200" class="msvg${boss?' boss':''}">${A[k](c,o||{})}</svg>`},arch:Object.keys(A)};
})();
