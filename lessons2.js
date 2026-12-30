(function(){
const R=window.R;
UNITS.push({id:'div',emoji:'➗',name:'División sin miedo',desc:'Dividir con lógica, no con fuerza',lessons:[
{id:'d1',emoji:'✂️',name:'Mitades y cuartos',
 tip:{t:'Truco: dividir es partir por la mitad',p:'÷2 es la mitad. ÷4 es la mitad de la mitad. ÷8 es la mitad de la mitad de la mitad. Mucho más fácil que dividir de golpe.',ex:'72 ÷ 4 → 36 → 18<br>96 ÷ 8 → 48 → 24 → 12'},
 gen(){const k=[2,4,8][R(0,2)],n=R(3,15)*k;return{q:`${n} ÷ ${k}`,a:n/k,e:`Parte por la mitad ${k==2?'una vez':k==4?'dos veces':'tres veces'}: ${n/k}.`}}},
{id:'d2',emoji:'🔍',name:'Reglas de divisibilidad',
 tip:{t:'Truco: ¿se puede dividir exacto?',p:'÷2: termina en par. ÷3: sus cifras suman múltiplo de 3. ÷5: termina en 0 o 5. ÷9: sus cifras suman múltiplo de 9. ÷10: termina en 0.',ex:'562 → cifras 5+6+2 = 13 → no es múltiplo de 3<br>729 → 7+2+9 = 18 → ¡sí es de 9!'},
 gen(){const k=[3,9][R(0,1)],n=R(12,99)*k;return{q:`${n} ÷ ${k}`,a:n/k,e:`${n} ÷ ${k} = ${n/k}. Sus cifras suman ${String(n).split('').reduce((s,c)=>s+ +c,0)}, múltiplo de ${k}.`}}},
{id:'d3',emoji:'🔁',name:'Dividir entre 5 y 25',
 tip:{t:'Truco: duplica y mueve la coma',p:'÷5 = ×2 ÷10. ÷25 = ×4 ÷100. Multiplicar es más fácil que dividir.',ex:'135 ÷ 5 → 270 ÷ 10 = 27<br>350 ÷ 25 → 1400 ÷ 100 = 14'},
 gen(){const k=R(0,1)?5:25,r=k==5?R(7,60):R(3,30);const n=r*k;return{q:`${n} ÷ ${k}`,a:r,e:k==5?`${n}×2 = ${n*2}, ÷10 = ${r}.`:`${n}×4 = ${n*4}, ÷100 = ${r}.`}}}
]});
UNITS.push({id:'adv',emoji:'🚀',name:'Trucos avanzados',desc:'Cuadrados, productos especiales',lessons:[
{id:'a1',emoji:'5️⃣',name:'Cuadrados que acaban en 5',
 tip:{t:'Truco: n5² en un segundo',p:'Toma la decena n, multiplícala por (n+1) y pega 25 al final.',ex:'35² → 3×4 = 12 → 1225<br>75² → 7×8 = 56 → 5625'},
 gen(){const n=R(1,9),v=n*10+5;return{q:`${v}²`,a:v*v,e:`${n} × ${n+1} = ${n*(n+1)}, pega 25: ${v*v}.`}}},
{id:'a2',emoji:'🎭',name:'Diferencia de cuadrados',
 tip:{t:'Truco: (a−b)(a+b) = a² − b²',p:'Si dos números están a la misma distancia de uno redondo, usa el punto medio. 18 × 22 es (20−2)(20+2) = 400 − 4.',ex:'18 × 22 → 400 − 4 = 396<br>47 × 53 → 2500 − 9 = 2491'},
 gen(){const m=R(2,9)*10,d=R(1,4);return{q:`${m-d} × ${m+d}`,a:m*m-d*d,e:`${m}² − ${d}² = ${m*m} − ${d*d} = ${m*m-d*d}.`}}},
{id:'a3',emoji:'🧮',name:'Multiplica cerca de 100',
 tip:{t:'Truco: usa la distancia a 100',p:'97 × 94: restan 3 y 6. Resta en cruz: 97 − 6 = 91. Multiplica distancias: 3 × 6 = 18. Resultado: 9118.',ex:'96 × 93 → 96−7 = 89, 4×7 = 28 → 8928'},
 gen(){const a=R(1,9),b=R(1,9);return{q:`${100-a} × ${100-b}`,a:(100-a)*(100-b),e:`${100-a-b} y ${a*b<10?'0'+a*b:a*b} → ${(100-a)*(100-b)}.`}}}
]});
UNITS.push({id:'per',emoji:'％',name:'Porcentajes',desc:'Descuentos y propinas al instante',lessons:[
{id:'p1',emoji:'🏷️',name:'10%, 50% y 1%',
 tip:{t:'Truco: el 10% es la base',p:'10% = mueve la coma una vez. 50% = mitad. 1% = mueve dos veces. Con eso armas cualquier porcentaje: 15% = 10% + 5%.',ex:'10% de 340 = 34<br>15% de 80 → 8 + 4 = 12<br>20% = doble del 10%'},
 gen(){const p=[10,20,50,15,5,25][R(0,5)],n=R(2,20)*20;return{q:`${p}% de ${n}`,a:n*p/100,e:`10% de ${n} = ${n/10}. Con eso arma el ${p}%: ${n*p/100}.`}}},
{id:'p2',emoji:'🔄',name:'El truco del intercambio',
 tip:{t:'Truco: a% de b = b% de a',p:'8% de 50 es lo mismo que 50% de 8. Cambia el orden para quedarte con la cuenta fácil.',ex:'4% de 75 = 75% de 4 = 3<br>16% de 25 = 25% de 16 = 4'},
 gen(){const a=[4,8,12,16,20,24][R(0,5)],b=[25,50,75][R(0,2)];return{q:`${b}% de ${a}`,a:a*b/100,e:`${b}% es ${b==50?'la mitad':b==25?'un cuarto':'tres cuartos'}: ${a*b/100}.`}}}
]});
UNITS.push({id:'alg',emoji:'🔤',name:'Álgebra básica',desc:'Encuentra la x mentalmente',lessons:[
{id:'x1',emoji:'❓',name:'Una operación',
 tip:{t:'Truco: haz lo contrario',p:'Para despejar x, aplica la operación inversa. Suma ↔ resta, multiplicación ↔ división.',ex:'x + 7 = 15 → x = 15 − 7 = 8<br>4x = 36 → x = 36 ÷ 4 = 9'},
 gen(){const x=R(2,15);const t=R(0,3);return t==0?{q:`x + ${R(3,20)}`,a:0}:0}},
{id:'x2',emoji:'⛓️',name:'Dos pasos',
 tip:{t:'Truco: deshaz en orden inverso',p:'En 2x + 3 = 11 primero quita el +3 y luego divide entre 2.',ex:'2x + 3 = 11 → 2x = 8 → x = 4<br>3x − 5 = 16 → 3x = 21 → x = 7'},
 gen(){const x=R(2,12),m=R(2,6),c=R(1,15);return{q:`${m}x + ${c} = ${m*x+c}, x =`,a:x,e:`${m*x+c} − ${c} = ${m*x}, ÷ ${m} = ${x}.`}}}
]});
// arreglo de x1 (más legible)
UNITS[UNITS.length-1].lessons[0].gen=function(){const x=R(2,15),t=R(0,2);
 if(t==0){const c=R(3,20);return{q:`x + ${c} = ${x+c}, x =`,a:x,e:`${x+c} − ${c} = ${x}.`}}
 if(t==1){const c=R(2,12);return{q:`x − ${c} = ${x}, x =`,a:x+c,e:`${x} + ${c} = ${x+c}.`}}
 const m=R(2,9);return{q:`${m}x = ${m*x}, x =`,a:x,e:`${m*x} ÷ ${m} = ${x}.`}};
})();
