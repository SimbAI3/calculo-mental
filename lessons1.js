window.R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
window.UNITS=[];
(function(){
const R=window.R;
UNITS.push({id:'sum',emoji:'➕',name:'Suma relámpago',desc:'Sumar rápido sin lápiz',lessons:[
{id:'s1',emoji:'🔟',name:'Completa la decena',
 tip:{t:'Truco: completar a 10',p:'Para sumar 8 + 7, quítale 2 al 7 y dáselo al 8: se vuelve 10 + 5. Siempre busca llegar a un número redondo primero.',ex:'8 + 7 → 10 + 5 = 15<br>9 + 6 → 10 + 5 = 15<br>38 + 7 → 40 + 5 = 45'},
 gen(){const a=R(6,9),b=R(4,9);const c=10-a;return{q:`${a} + ${b}`,a:a+b,e:`Dale ${c} al ${a} para hacer 10. Quedan ${b-c}: 10 + ${b-c} = ${a+b}.`}}},
{id:'s2',emoji:'🧩',name:'Suma por partes',
 tip:{t:'Truco: separa decenas y unidades',p:'Suma primero las decenas (lo grande) y luego las unidades. Trabajar de izquierda a derecha es más natural para el cerebro.',ex:'47 + 36<br>40 + 30 = 70<br>7 + 6 = 13<br>70 + 13 = 83'},
 gen(){const a=R(21,69),b=R(12,38);const d=(Math.floor(a/10)+Math.floor(b/10))*10,u=a%10+b%10;return{q:`${a} + ${b}`,a:a+b,e:`Decenas: ${d}. Unidades: ${u}. Total: ${d} + ${u} = ${a+b}.`}}},
{id:'s3',emoji:'⚖️',name:'Compensación',
 tip:{t:'Truco: redondea y corrige',p:'Si un número está cerca de una decena redonda (como 49, 98, 199), súmalo redondeado y resta lo que te pasaste.',ex:'56 + 49 → 56 + 50 − 1 = 105<br>134 + 98 → 134 + 100 − 2 = 232'},
 gen(){const r=R(1,3),n=R(3,9)*10-r,a=R(31,88);return{q:`${a} + ${n}`,a:a+n,e:`${n} es casi ${n+r}. ${a} + ${n+r} = ${a+n+r}, menos ${r} = ${a+n}.`}}}
]});
UNITS.push({id:'res',emoji:'➖',name:'Resta inteligente',desc:'Restar sin pedir prestado',lessons:[
{id:'r0',emoji:'🧊',name:'Restas sin llevar',
 tip:{t:'Truco: resta decenas con decenas y unidades con unidades',p:'Cuando cada cifra de arriba es mayor que la de abajo, resta columna por columna. Sin pedir prestado, cero estrés.',ex:'68 − 23 → 60−20 = 40 y 8−3 = 5 → 45<br>97 − 51 → 90−50 = 40 y 7−1 = 6 → 46'},
 gen(){const t1=R(3,9),t2=R(1,t1-1),u1=R(2,9),u2=R(1,u1-1);const a=t1*10+u1,b=t2*10+u2;return{q:`${a} − ${b}`,a:a-b,e:`Decenas: ${t1*10} − ${t2*10} = ${(t1-t2)*10}. Unidades: ${u1} − ${u2} = ${u1-u2}. Juntas: ${a-b}.`}}},
{id:'r05',emoji:'🌉',name:'Pasando la decena',
 tip:{t:'Truco: baja hasta la decena y sigue',p:'Para 13 − 5: baja 3 para llegar a 10, y a lo que falta (2 más) réstalo de 10: queda 8. Es un puente en dos pasos.',ex:'13 − 5 → 13−3 = 10 → 10−2 = 8<br>16 − 9 → 16−6 = 10 → 10−3 = 7<br>42 − 7 → 42−2 = 40 → 40−5 = 35'},
 gen(){const big=R(0,1),u=R(1,8),a=big?R(2,8)*10+u:10+u,b=R(u+1,9);return{q:`${a} − ${b}`,a:a-b,e:`Baja ${u} para llegar a ${a-u}. Todavía faltan ${b-u}: ${a-u} − ${b-u} = ${a-b}.`}}},
{id:'r1',emoji:'🪜',name:'Cuenta hacia arriba',
 tip:{t:'Truco: restar es sumar al revés',p:'Para 52 − 47, no restes: pregunta «¿cuánto le falta a 47 para llegar a 52?». Sube de 47 a 50 (3) y de 50 a 52 (2): 5.',ex:'52 − 47 → 47→50 (+3), 50→52 (+2) = 5<br>100 − 63 → 63→70 (+7), 70→100 (+30) = 37'},
 gen(){const b=R(18,78),d=R(4,19);return{q:`${b+d} − ${b}`,a:d,e:`¿Cuánto falta de ${b} a ${b+d}? Faltan ${d}.`}}},
{id:'r2',emoji:'🎯',name:'Resta compensada',
 tip:{t:'Truco: restar redondo y devolver',p:'Para 83 − 29: resta 30 en vez de 29 (sobra 1) y luego devuelve ese 1.',ex:'83 − 29 → 83 − 30 + 1 = 54<br>145 − 98 → 145 − 100 + 2 = 47'},
 gen(){const r=R(1,3),n=R(3,8)*10-r,a=R(n+15,n+60);return{q:`${a} − ${n}`,a:a-n,e:`Resta ${n+r}: ${a-n-r}. Devuelve ${r}: ${a-n}.`}}},
{id:'r3',emoji:'💯',name:'Restar de 100 y 1000',
 tip:{t:'Truco: todo suma 9, el último suma 10',p:'Para 1000 − 346: cada cifra de 346 se completa a 9 (6→3, 4→5, 3→6… al revés) y la última a 10. Así sale rapidísimo.',ex:'100 − 37 → 9−3=6 y 10−7=3 → 63<br>1000 − 346 → 653 y 4 → 654<br>(9−3)(9−4)(10−6) = 654'},
 gen(){let n=R(11,98);if(n%10==0)n++;return{q:`100 − ${n}`,a:100-n,e:`Decenas: 9 − ${Math.floor(n/10)} = ${9-Math.floor(n/10)}. Unidad: 10 − ${n%10} = ${10-n%10}. Resultado ${100-n}.`}}}
]});
UNITS.push({id:'mul',emoji:'✖️',name:'Multiplicación mágica',desc:'Trucos para multiplicar en la cabeza',lessons:[
{id:'m1',emoji:'✋',name:'Tablas con atajos',
 tip:{t:'Truco: la tabla del 9 y del 5',p:'×9: multiplica por 10 y resta el número. ×5: multiplica por 10 y divide entre 2. ×4: doble del doble.',ex:'7 × 9 → 70 − 7 = 63<br>8 × 5 → 80 ÷ 2 = 40<br>6 × 4 → 12 → 24'},
 gen(){const k=[9,5,4,6,7,8][R(0,5)],n=R(3,12);return{q:`${n} × ${k}`,a:n*k,e:k==9?`${n}×10 − ${n} = ${n*k}.`:k==5?`${n}×10 = ${n*10}, mitad = ${n*5}.`:k==4?`Doble de ${n} = ${n*2}, doble otra vez = ${n*4}.`:`${n} × ${k} = ${n*k}.`}}},
{id:'m2',emoji:'🔪',name:'Distribuye y vencerás',
 tip:{t:'Truco: parte el número',p:'Para 14 × 6: haz 10 × 6 + 4 × 6. Separar en decenas y unidades convierte lo difícil en dos cuentas fáciles.',ex:'14 × 6 → 60 + 24 = 84<br>23 × 7 → 140 + 21 = 161'},
 gen(){const a=R(12,49),b=R(3,9);const t=Math.floor(a/10)*10,u=a%10;return{q:`${a} × ${b}`,a:a*b,e:`${t}×${b} = ${t*b}; ${u}×${b} = ${u*b}; suma = ${a*b}.`}}},
{id:'m3',emoji:'1️⃣',name:'El truco del 11',
 tip:{t:'Truco: multiplicar por 11',p:'Con un número de 2 cifras: separa las cifras y pon su suma en medio. Si la suma pasa de 9, lleva 1 a la izquierda.',ex:'23 × 11 → 2 (2+3) 3 → 253<br>67 × 11 → 6 (13) 7 → 737'},
 gen(){const a=R(12,89);return{q:`${a} × 11`,a:a*11,e:`${a}×10 + ${a} = ${a*10} + ${a} = ${a*11}.`}}},
{id:'m4',emoji:'🪙',name:'×25 y ×50',
 tip:{t:'Truco: piensa en dinero',p:'×25 es como monedas de 25: divide entre 4 y multiplica por 100. ×50 es dividir entre 2 y multiplicar por 100.',ex:'36 × 25 → 36÷4 = 9 → 900<br>46 × 50 → 46÷2 = 23 → 2300'},
 gen(){const k=R(0,1)?25:50,n=k==25?R(2,30)*4:R(3,40)*2;return{q:`${n} × ${k}`,a:n*k,e:k==25?`${n} ÷ 4 = ${n/4}, ×100 = ${n*25}.`:`${n} ÷ 2 = ${n/2}, ×100 = ${n*50}.`}}}
]});
})();
