/* Minijuego "La hormiga arriera" — pixel art en canvas, sin dependencias.
   Uso: JuegoHormiga.montar(elementoContenedor) */
(function(){
const COLS=10,FILAS=15,T=24,W=COLS*T,H=FILAS*T;
/* ---------- pintor de pixel art ---------- */
function lienzo(f){const c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');f(x);return c}
const px=(x,c,i,j)=>{x.fillStyle=c;x.fillRect(Math.round(i),Math.round(j),1,1)};
function elipse(x,c,cx,cy,rx,ry){for(let j=Math.floor(cy-ry-1);j<=cy+ry+1;j++)for(let i=Math.floor(cx-rx-1);i<=cx+rx+1;i++){const dx=(i+.5-cx)/rx,dy=(j+.5-cy)/ry;if(dx*dx+dy*dy<=1)px(x,c,i,j)}}
function conBorde(x,c,cx,cy,rx,ry,b='#2a160e'){elipse(x,b,cx,cy,rx+1,ry+1);elipse(x,c,cx,cy,rx,ry)}
function linea(x,c,x0,y0,x1,y1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let k=0;k<=n;k++)px(x,c,x0+(x1-x0)*k/n,y0+(y1-y0)*k/n)}
const K='#2a160e',ROSA='#ff8fa3';
function ojo(x,i,j){px(x,K,i,j);px(x,K,i+1,j);px(x,K,i,j+1);px(x,K,i+1,j+1);px(x,K,i,j+2);px(x,K,i+1,j+2);px(x,'#ffffff',i,j)}

/* Hormiguita arriera chibi cargando su hoja (2 cuadros) */
function hormiga(f,conHoja=true){return lienzo(x=>{const y=f?1:0;
  // patitas
  const pies=f?[[8,22],[15,23]]:[[9,23],[14,22]];pies.forEach(([i,j])=>{px(x,K,i,j);px(x,K,i+1,j)});
  // abdomen y tórax
  conBorde(x,'#c4522c',12,19+y*.5,3.6,2.8);elipse(x,'#e07a48',11,18.4+y*.5,1.6,1);
  // antenitas
  linea(x,K,9,7+y,6,3+y);linea(x,K,15,7+y,18,3+y);elipse(x,'#ff6f59',5.5,2.6+y,1.4,1.4);elipse(x,'#ff6f59',18.5,2.6+y,1.4,1.4);
  // cabezota
  conBorde(x,'#d9683a',12,11+y,6.6,5.8);elipse(x,'#ef8c58',10,8.6+y,2.6,1.6);px(x,'#ffd0a8',9,8+y);
  ojo(x,8,10+y);ojo(x,14,10+y);
  px(x,ROSA,6,13+y);px(x,ROSA,7,13+y);px(x,ROSA,16,13+y);px(x,ROSA,17,13+y);
  px(x,K,11,14+y);px(x,K,12,15+y);px(x,K,13,14+y);
  if(conHoja){// bracitos y hoja sobre la cabeza
    linea(x,K,6,11+y,4,6+y);linea(x,K,18,11+y,20,6+y);
    conBorde(x,'#6fcf4f',12,3+y,8,3.2,'#2f7a2a');linea(x,'#3f9a34',5,3+y,19,3+y);
    for(let k=7;k<=17;k+=3){px(x,'#3f9a34',k,2+y);px(x,'#3f9a34',k+1,4+y)}px(x,'#d2f7a8',8,1+y);px(x,'#d2f7a8',9,1+y)}
  else{px(x,'#ffffff',3,4);px(x,'#9fd8ff',2,6);px(x,'#9fd8ff',21,5)}})}
const HORMIGA=[hormiga(0),hormiga(1)],SINHOJA=hormiga(0,false);

/* Pinacate chibi (escarabajo negro del altiplano), mira a la derecha */
function pinacate(f){return lienzo(x=>{
  const p=f?[[6,21],[11,22],[15,21]]:[[7,22],[11,21],[16,22]];p.forEach(([i,j])=>{linea(x,K,i,j-3,i-1,j)});
  conBorde(x,'#2d2d3d',10,15,8,5.6,'#0e0e16');for(let j=9;j<=20;j++)px(x,'#0e0e16',10,j);
  elipse(x,'#4a4a63',7,12,3,1.6);px(x,'#9a9ab8',6,11);px(x,'#9a9ab8',7,11);
  conBorde(x,'#2d2d3d',18.5,15,3.8,3.6,'#0e0e16');
  elipse(x,'#ffffff',18,14,1.8,2.1);elipse(x,'#ffffff',21,14,1.6,2);px(x,K,19,14);px(x,K,19,15);px(x,K,21,14);px(x,K,21,15);
  px(x,ROSA,17,17);px(x,ROSA,22,17);px(x,'#ffffff',18,13);
  linea(x,'#0e0e16',20,11,22,7);linea(x,'#0e0e16',21,11,23,8)})}
const PINACATE=[pinacate(0),pinacate(1)];

/* Piedra dormilona (tono según hábitat) */
const TONOS_PIEDRA=[['#8f9a86','#4a5246','#adb8a2','#6fb24a'],['#9d968c','#4f4a44','#b9b2a6',null],['#c08a62','#6e4528','#dcab82',null]];
function piedra(v,h){const[c,b,l,musgo]=TONOS_PIEDRA[h];return lienzo(x=>{conBorde(x,c,12,14,9-v,7.4,b);elipse(x,l,9,11,4,2.4);px(x,'#f1ebe0',7,10);px(x,'#f1ebe0',8,10);
  if(musgo){elipse(x,musgo,13,8.2,5,1.6);px(x,'#9fe07a',11,7);px(x,'#9fe07a',15,8)}
  linea(x,b,8,15,10,15);linea(x,b,14,15,16,15);px(x,ROSA,7,17);px(x,ROSA,17,17);
  if(v){px(x,b,12,18)}else{px(x,b,11,18);px(x,b,12,18)}})}
const PIEDRAS=[0,1,2].map(h=>[piedra(0,h),piedra(1,h)]);
/* Charco brillante */
const CHARCO=[0,1].map(f=>lienzo(x=>{conBorde(x,'#56b4f0',12,13,10.4,7.4,'#2a78c0');elipse(x,'#8fd2ff',9,11,4.6,2);
  px(x,'#ffffff',7,10);px(x,'#ffffff',8,10);px(x,'#ffffff',16+f,16);
  const sp=f?[[19,6],[4,18]]:[[20,8],[3,16]];sp.forEach(([i,j])=>{px(x,'#ffffff',i,j);px(x,'#cdeeff',i-1,j);px(x,'#cdeeff',i+1,j);px(x,'#cdeeff',i,j-1);px(x,'#cdeeff',i,j+1)})}));
/* Suelos por hábitat: 0 húmedo, 1 matorral, 2 muy seco */
function suelo(seed,h){return lienzo(x=>{const base=['#a9dc7f','#e9c995','#f2d39b'][h];x.fillStyle=base;x.fillRect(0,0,T,T);
  let s=seed*9301+49297+h*777;const r=()=>(s=(s*9301+49297)%233280)/233280;
  if(h===0){for(let n=0;n<12;n++){const i=r()*T|0,j=r()*T|0;px(x,r()<.5?'#8fcc63':'#c2eb98',i,j);px(x,'#8fcc63',i,j+1)}
    if(r()<.35){const i=3+r()*16|0,j=5+r()*14|0;[[0,0],[1,0],[0,1],[1,1]].forEach(([a,b])=>px(x,'#6fb24a',i+a,j+b));px(x,'#ffffff',i+2,j-1)}
    if(r()<.2){const i=4+r()*14|0,j=4+r()*14|0;px(x,'#d4f4ff',i,j);px(x,'#ffffff',i,j-1)}}
  if(h===1){for(let n=0;n<9;n++)px(x,r()<.5?'#dcb57e':'#f3dbb0',r()*T|0,r()*T|0);
    if(r()<.3){const i=3+r()*16|0,j=8+r()*12|0;[[0,0],[1,-1],[2,0],[1,0],[-1,-1]].forEach(([a,b])=>px(x,'#8cc85a',i+a,j+b))}
    if(r()<.12){const i=4+r()*14|0,j=4+r()*14|0;px(x,'#ffffff',i,j);px(x,'#ffd84a',i+1,j);px(x,'#ffffff',i+2,j);px(x,'#ffffff',i+1,j-1);px(x,'#ffffff',i+1,j+1)}}
  if(h===2){for(let n=0;n<8;n++)px(x,r()<.5?'#e3bd7e':'#fae3b6',r()*T|0,r()*T|0);
    if(r()<.55){let i=r()*T|0,j=r()*T|0;for(let k=0;k<9;k++){px(x,'#c4935a',i,j);i+=r()<.5?1:0;j+=r()<.6?1:-1;if(r()<.2){px(x,'#c4935a',i+1,j+1)}}}
    if(r()<.25){const i=4+r()*14|0,j=4+r()*14|0;px(x,'#d3a26c',i,j);px(x,'#d3a26c',i+1,j);px(x,'#fff0d0',i,j-1)}}})}
const SUELOS=[0,1,2].map(h=>[0,1,2,3,4,5].map(k=>suelo(k,h)));
/* Hormiguero con puertita */
const NIDO=lienzo(x=>{conBorde(x,'#d39a5c',12,16,11,8,'#8a5a30');elipse(x,'#e8b679',9,12,5,2.4);
  conBorde(x,'#3a2112',12,17,3.6,4.2,'#2a160e');for(let i=8;i<=16;i++)px(x,'#2a160e',i,21);
  px(x,'#f6d2a0',6,11);px(x,'#f6d2a0',17,10);[[4,19],[19,18],[20,13]].forEach(([i,j])=>{px(x,'#b07a46',i,j);px(x,'#b07a46',i+1,j)});
  linea(x,'#6b4a2a',18,4,18,10);[[19,4],[20,4],[21,4],[19,5],[20,5],[19,6]].forEach(([i,j])=>px(x,'#ff6f59',i,j))});
const HOJA=lienzo(x=>{conBorde(x,'#6fcf4f',12,12,6,3.4,'#2f7a2a');linea(x,'#3f9a34',7,12,17,12);px(x,'#d2f7a8',9,10);linea(x,'#2f7a2a',17,13,20,16)});
const PASTO=[['#6fc24f','#4f9e36','#a6e481'],['#8fd16a','#6ab348','#b4e890'],['#d8c66a','#b3a14a','#efe39a']].map(([c,d,l],h)=>lienzo(x=>{x.fillStyle=c;x.fillRect(0,0,T,T);
  for(let k=0;k<8;k++){const i=(k*7+3)%T,j=(k*11+5)%20;px(x,d,i,j+2);px(x,d,i,j+3);px(x,l,i,j+1)}
  if(h<2){px(x,'#ffffff',6,8);px(x,h?'#ff8fa3':'#b48cff',7,8);px(x,'#ffffff',8,8);px(x,'#ffffff',7,7);px(x,'#ffffff',7,9)}}));
/* Decoración (no estorba) */
const DECO=[
 [lienzo(x=>{/* helecho */for(let k=0;k<3;k++){const a=-0.9+k*.9;for(let t=0;t<9;t++){const i=12+Math.sin(a)*t*1.1,j=20-Math.cos(a)*t*1.2;px(x,'#3f9a34',i,j);if(t%2)px(x,'#6fcf4f',i+(a<0?-1:1),j)}}}),
  lienzo(x=>{/* hongo */conBorde(x,'#e8504a',12,12,6,3.4,'#8a2a26');[[9,11],[13,10],[15,12]].forEach(([i,j])=>px(x,'#ffffff',i,j));for(let j=15;j<=19;j++){px(x,'#f6ecd8',11,j);px(x,'#f6ecd8',12,j);px(x,'#f6ecd8',13,j)}}),
  lienzo(x=>{/* flor */linea(x,'#3f9a34',12,20,12,11);px(x,'#6fcf4f',11,16);px(x,'#6fcf4f',13,14);[[0,-2],[2,0],[0,2],[-2,0]].forEach(([a,b])=>elipse(x,'#b48cff',12+a,9+b,1.4,1.4));px(x,'#ffd84a',12,9)})],
 [lienzo(x=>{/* matita */[[-4,0],[-2,-1],[0,-2],[2,-1],[4,0]].forEach(([a,b])=>linea(x,'#7fb24a',12,20,12+a*1.4,12+b*2))}),
  lienzo(x=>{/* florecita amarilla */linea(x,'#6a9a3c',12,20,12,13);[[0,-2],[2,0],[0,2],[-2,0]].forEach(([a,b])=>elipse(x,'#ffd84a',12+a,11+b,1.3,1.3));px(x,'#d06a2a',12,11)}),
  lienzo(x=>{/* ramita */linea(x,'#8a5a30',6,18,18,15);linea(x,'#8a5a30',12,17,14,13);px(x,'#7fb24a',14,12)})],
 [lienzo(x=>{/* nopalito */conBorde(x,'#5fae55',12,15,4,5.4,'#2f6a2c');conBorde(x,'#6fbe62',16.5,9,2.6,3.4,'#2f6a2c');[[11,13],[13,16],[12,18],[16,8]].forEach(([i,j])=>px(x,'#f5f0d0',i,j));px(x,'#ff6f8a',16,5);px(x,'#ff6f8a',17,5)}),
  lienzo(x=>{/* pasto seco */[[-4,0],[-2,-1],[0,-2],[2,-1],[4,0]].forEach(([a,b])=>linea(x,'#c9a95a',12,20,12+a*1.5,11+b*2))}),
  lienzo(x=>{/* ramas secas */linea(x,'#9a7448',5,19,19,17);linea(x,'#9a7448',10,18,8,13);linea(x,'#9a7448',15,17,18,12);px(x,'#fff3d8',6,18)})]];
/* Animalitos de ambiente */
const MARIPOSA=[0,1].map(f=>[0,1,2].map(h=>lienzo(x=>{const c=['#5aa8ff','#ffb13d','#ffffff'][h];
  if(f){elipse(x,c,9,10,3,4);elipse(x,c,15,10,3,4)}else{elipse(x,c,10,10,1.6,4);elipse(x,c,14,10,1.6,4)}
  for(let j=7;j<=14;j++)px(x,K,12,j);px(x,K,11,6);px(x,K,13,6)})));
const RODADORA=lienzo(x=>{for(let k=0;k<26;k++){const a=k*2.4,r=3+(k%5)*1.3;px(x,'#b08850',12+Math.cos(a)*r,13+Math.sin(a)*r);px(x,'#8a6a3a',12+Math.cos(a+1)*r*.7,13+Math.sin(a+1)*r*.7)}});
const COLIBRI=lienzo(x=>{conBorde(x,'#3fb58a',11,12,4,2.6,'#1d5b45');elipse(x,'#ff6f8a',13,13.5,1.6,1);linea(x,K,15,11,21,11);px(x,'#ffffff',13,11);px(x,K,14,11);
  elipse(x,'#9be8cf',9,8,3,1.6);linea(x,'#1d5b45',6,13,3,15)});
function montar(raiz){
  raiz.innerHTML=`<div class="jh">
  <div class="jh-hud"><span>🍃 <b id="jh-hojas">0</b> hojas</span><span>Vidas <b id="jh-vidas">❤❤❤</b></span><span>Nivel <b id="jh-nivel">1</b></span><span>Récord <b id="jh-rec">0</b></span><span class="jh-hab" id="jh-hab">Zona húmeda</span></div>
  <div class="jh-pantalla"><canvas width="${W}" height="${H}" aria-label="Juego: lleva la hoja al hormiguero esquivando piedras, charcos y pinacates"></canvas><div class="jh-msg" role="status"></div></div>
  <div class="jh-pad" aria-label="Controles"><button data-d="0,-1" aria-label="Arriba">▲</button><button data-d="-1,0" aria-label="Izquierda">◀</button><button data-d="0,1" aria-label="Abajo">▼</button><button data-d="1,0" aria-label="Derecha">▶</button></div>
  <p class="jh-ayuda">Flechas o WASD para moverte · en celular usa los botones o desliza el dedo</p></div>`;
  const cv=raiz.querySelector('canvas'),ctx=cv.getContext('2d'),msg=raiz.querySelector('.jh-msg');ctx.imageSmoothingEnabled=false;
  const $=s=>raiz.querySelector(s);
  let rec=0;try{rec=+localStorage.getItem('jh-record')||0}catch(e){}
  let mapa,carriles,suelos,hx,hy,dir=0,hojas,vidas,nivel,estado='inicio',tPaso=0,inv=0,cuadro=0,parp=0,ultimo=0,anim=0,entregas=[];
  const NX=4+Math.floor(Math.random()*2);

  const HABS=[{nombre:'Zona húmeda',color:'#4cc06a',rocas:.08,charcos:.08,carr:1,vel:.4,max:4,carril:'rgba(120,80,30,.16)'},
    {nombre:'Matorral',color:'#e0a640',rocas:.12,charcos:.07,carr:2,vel:.6,max:6,carril:'rgba(150,100,50,.13)'},
    {nombre:'Zona muy seca',color:'#e06a3a',rocas:.16,charcos:.035,carr:3,vel:.82,max:7,carril:'rgba(160,90,30,.14)'}];
  const habDe=n=>Math.min(2,Math.floor((n-1)/5));let hab=0,deco=[],part=[];
  function generar(){hab=habDe(nivel);const Hb=HABS[hab],k=nivel-1-hab*5;
    for(let intento=0;intento<200;intento++){
      mapa=[...Array(FILAS)].map(()=>Array(COLS).fill(0));carriles=[];
      const filasCarril=[];const nCarr=Math.min(Hb.carr+Math.ceil(k*.7),Hb.max);
      const cand=[2,3,4,6,7,8,10,11,12];cand.sort(()=>Math.random()-.5);
      cand.slice(0,nCarr).forEach(f=>filasCarril.push(f));
      filasCarril.forEach(f=>{const n=1+(Math.random()<.2+k*.12?1:0)+(hab===2&&Math.random()<.25+k*.05?1:0);const v=(Hb.vel+Math.random()*.3+Math.min(k,8)*.07)*(Math.random()<.5?-1:1);
        const bichos=[];for(let k=0;k<n;k++)bichos.push({x:(k*COLS/n+Math.random()*2)*T});carriles.push({f,v,bichos})});
      for(let f=1;f<FILAS-1;f++){if(filasCarril.includes(f))continue;
        for(let c=0;c<COLS;c++){const r=Math.random();if(r<Hb.rocas+k*.008)mapa[f][c]=1;else if(r<Hb.rocas+Hb.charcos+k*.01)mapa[f][c]=2}}
      mapa[0]=Array(COLS).fill(1);mapa[0][NX]=3;
      mapa[FILAS-1]=Array(COLS).fill(0);
      // ¿hay camino? (BFS evitando piedras y charcos)
      const vis=new Set(),q=[[NX,FILAS-1]];vis.add(NX+','+(FILAS-1));let ok=false;
      while(q.length){const[x,y]=q.shift();if(mapa[y][x]===3){ok=true;break}
        for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy,k=a+','+b;if(a<0||b<0||a>=COLS||b>=FILAS||vis.has(k))continue;if(mapa[b][a]===1||mapa[b][a]===2)continue;vis.add(k);q.push([a,b])}}
      if(ok)break}
    suelos=[...Array(FILAS)].map(()=>[...Array(COLS)].map(()=>Math.random()*6|0));
    const fc=new Set(carriles.map(c=>c.f));deco=[];
    for(let f=1;f<FILAS-1;f++)if(!fc.has(f))for(let c=0;c<COLS;c++)if(mapa[f][c]===0&&Math.random()<.13)deco.push([c,f,Math.random()*3|0]);
    part=[];const nP=hab===0?7:hab===1?3:4;
    for(let i=0;i<nP;i++)part.push(nuevaPart(true));
  }
  function nuevaPart(ini){const p={x:Math.random()*W,y:Math.random()*H,t:Math.random()*1000};
    if(hab===0){p.tipo=Math.random()<.45?'mariposa':'luciernaga';p.vx=(Math.random()-.5)*.03;p.vy=(Math.random()-.5)*.02}
    else if(hab===1){p.tipo=Math.random()<.7?'mariposa':'colibri';p.vx=p.tipo==='colibri'?.09:(Math.random()-.5)*.03;p.vy=(Math.random()-.5)*.02;if(p.tipo==='colibri')p.x=ini?-T*Math.random()*20:-T}
    else{p.tipo=Math.random()<.5?'rodadora':'polvo';p.vx=p.tipo==='rodadora'?.05+Math.random()*.03:.02;p.vy=0;if(p.tipo==='rodadora'){p.x=ini?-Math.random()*W*2:-T;p.y=(2+Math.random()*11|0)*T}}
    return p}
  function inicioRonda(){hx=NX;hy=FILAS-1;dir=0;inv=0}
  function nuevaPartida(){hojas=0;vidas=3;nivel=1;entregas=[];generar();inicioRonda();estado='jugando';msg.hidden=true;hud()}
  function hud(){$('#jh-hojas').textContent=hojas;$('#jh-vidas').textContent='❤'.repeat(vidas)+'♡'.repeat(3-vidas);$('#jh-nivel').textContent=nivel;const hb=$('#jh-hab');hb.textContent=HABS[habDe(nivel)].nombre;hb.style.background=HABS[habDe(nivel)].color;$('#jh-rec').textContent=rec}
  function mostrar(html){msg.innerHTML=html;msg.hidden=false}
  function mover(dx,dy){if(estado==='inicio'||estado==='fin'){nuevaPartida();return}if(estado!=='jugando')return;
    dir=dx===1?1:dx===-1?3:dy===1?2:0;const a=hx+dx,b=hy+dy;if(a<0||b<0||a>=COLS||b>=FILAS)return;
    if(mapa[b][a]===1)return;hx=a;hy=b;cuadro^=1;
    if(mapa[b][a]===2)perder('¡Splash! La hoja se mojó en el charco');
    else if(mapa[b][a]===3)entregar()}
  function entregar(){hojas++;entregas.push(1);estado='pausa';
    if(hojas>rec){rec=hojas;try{localStorage.setItem('jh-record',rec)}catch(e){}}
    hud();const datos=['El hongo que cultivan necesita hojas frescas.','Una colonia grande puede tener millones de obreras.','Las hormigas marcan su camino con feromonas.','Las obreras más pequeñas viajan sobre la hoja para defenderla de moscas parásitas.','El hongo de las arrieras no crece en ningún otro lugar.'];
    const cambio=habDe(nivel+1)!==habDe(nivel),NH=HABS[habDe(nivel+1)];
    const intro=['','Aquí hay menos agua y más pinacates. ¡Cuidado!','Casi no hay agua y los pinacates corren rápido. ¡Solo para expertas!'];
    mostrar(cambio?`<b>¡Hoja entregada!</b><span>Ahora viajarás a un nuevo hábitat: <b style="color:${NH.color}">${NH.nombre}</b>. ${intro[habDe(nivel+1)]}</span><small>Toca o pulsa una tecla para el nivel ${nivel+1}</small>`
      :`<b>¡Hoja entregada!</b><span>${datos[(hojas-1)%datos.length]}</span><small>Toca o pulsa una tecla para el nivel ${nivel+1}</small>`);
    estado='siguiente'}
  function perder(t){vidas--;hud();estado='pausa';inv=1;
    if(vidas<=0){estado='fin';mostrar(`<b>Fin del juego</b><span>Llevaste <b>${hojas}</b> ${hojas===1?'hoja':'hojas'} al hormiguero.</span><small>Toca o pulsa una tecla para jugar otra vez</small>`)}
    else{mostrar(`<b>${t}</b><span>Te quedan ${vidas} ${vidas===1?'hoja':'hojas'}. ¡Vuelve a intentarlo!</span>`);setTimeout(()=>{if(estado==='pausa'){inicioRonda();estado='jugando';msg.hidden=true;inv=60}},1300)}}
  function continuar(){if(estado==='siguiente'){nivel++;generar();inicioRonda();estado='jugando';msg.hidden=true;hud()}}

  function paso(dt){anim+=dt;if(estado==='jugando'||estado==='pausa'||estado==='siguiente'||estado==='inicio'){
      carriles.forEach(c=>c.bichos.forEach(b=>{b.x+=c.v*dt*.06*T/16;if(b.x>W+T)b.x=-T;if(b.x<-T)b.x=W+T}))}
    for(let i=0;i<part.length;i++){const p=part[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt+(p.tipo==='mariposa'?Math.sin(p.t/300)*.15:0);
      if(p.tipo==='mariposa'||p.tipo==='luciernaga'){if(Math.random()<.01){p.vx=(Math.random()-.5)*.03;p.vy=(Math.random()-.5)*.02}if(p.x<-T)p.x=W;if(p.x>W)p.x=-T;if(p.y<0)p.y=H-T;if(p.y>H)p.y=0}
      else if(p.x>W+T*2)part[i]=nuevaPart(false);
      if(p.tipo==='polvo'&&p.x>W)p.x=-4}
    if(inv>0)inv--;
    if(estado==='jugando'&&inv===0){const ax=hx*T+T*.2,ay=hy*T+T*.2,aw=T*.6,ah=T*.6;
      for(const c of carriles){if(c.f!==hy)continue;for(const b of c.bichos){if(ax<b.x+T*.85&&ax+aw>b.x+T*.12&&ay<c.f*T+T*.9&&ay+ah>c.f*T+T*.3){perder('¡Un pinacate te tumbó la hoja!');return}}}}}
  function dibujar(){ctx.clearRect(0,0,W,H);
    for(let f=0;f<FILAS;f++)for(let c=0;c<COLS;c++){const v=mapa[f][c];
      ctx.drawImage(SUELOS[hab][suelos[f][c]],c*T,f*T);
      if(f===0&&v===1)ctx.drawImage(PASTO[hab],c*T,f*T);
      if(v===1&&f>0)ctx.drawImage(PIEDRAS[hab][(f+c)%2],c*T,f*T);
      if(v===2)ctx.drawImage(CHARCO[(anim/500|0)%2],c*T,f*T);
      if(v===3)ctx.drawImage(NIDO,c*T,f*T)}
    deco.forEach(([c,f,k])=>ctx.drawImage(DECO[hab][k],c*T,f*T));
    // carriles: rastro tenue
    carriles.forEach(c=>{ctx.fillStyle=HABS[hab].carril;ctx.fillRect(0,c.f*T+T*.4,W,T*.3)});
    // hojas apiladas junto al hormiguero
    for(let k=0;k<Math.min(entregas.length,6);k++)ctx.drawImage(HOJA,(NX+1)*T+k*T*.55,(k%2)*T*.25-T*.15);
    carriles.forEach(c=>c.bichos.forEach(b=>{ctx.save();ctx.translate(b.x+T/2,c.f*T+T/2);if(c.v<0)ctx.scale(-1,1);ctx.drawImage(PINACATE[(anim/150|0)%2],-T/2,-T/2);ctx.restore()}));
    if(estado!=='inicio'){if(!(inv>0&&(inv>>2)%2)){ctx.save();ctx.translate(hx*T+T/2,hy*T+T/2);if(dir===3)ctx.scale(-1,1);
      ctx.drawImage(estado==='pausa'&&inv?SINHOJA:HORMIGA[cuadro],-T/2,-T/2);ctx.restore()}}
    // ambiente
    part.forEach(p=>{if(p.tipo==='mariposa')ctx.drawImage(MARIPOSA[(p.t/140|0)%2][hab],p.x,p.y,T*.7,T*.7);
      else if(p.tipo==='luciernaga'){const a=.4+.6*Math.abs(Math.sin(p.t/400));ctx.fillStyle=`rgba(255,240,120,${a*.35})`;ctx.fillRect(p.x-2,p.y-2,5,5);ctx.fillStyle=`rgba(255,250,180,${a})`;ctx.fillRect(p.x,p.y,2,2)}
      else if(p.tipo==='colibri'){ctx.drawImage(COLIBRI,p.x,p.y+Math.sin(p.t/200)*6)}
      else if(p.tipo==='rodadora'){ctx.save();ctx.translate(p.x+T/2,p.y+T/2);ctx.rotate(p.t/300);ctx.drawImage(RODADORA,-T/2,-T/2);ctx.restore()}
      else if(p.tipo==='polvo'){ctx.fillStyle='rgba(255,240,210,.6)';ctx.fillRect(p.x,p.y,2,1)}});
    if(hab===2){ctx.fillStyle='rgba(255,150,60,.07)';ctx.fillRect(0,0,W,H)}
    if(hab===0){ctx.fillStyle='rgba(40,120,90,.05)';ctx.fillRect(0,0,W,H)}
  }
  function bucle(t){const dt=Math.min(50,t-(ultimo||t));ultimo=t;if(document.body.contains(cv)){paso(dt);dibujar();requestAnimationFrame(bucle)}}
  nivel=1;hojas=0;vidas=3;entregas=[];generar();inicioRonda();hud();
  mostrar(`<b>La hormiga arriera</b><span>Lleva la hoja al hormiguero sin mojarla en los charcos ni chocar con los pinacates. Las piedras no te dejan pasar. Viajarás por 3 hábitats: zona húmeda, matorral y zona muy seca.</span><small>Toca o pulsa una tecla para empezar</small>`);
  requestAnimationFrame(bucle);
  // controles
  const teclas={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],W:[0,-1],S:[0,1],A:[-1,0],D:[1,0]};
  const activo=()=>raiz.offsetParent!==null;
  addEventListener('keydown',e=>{if(!activo())return;const t=teclas[e.key];
    if(t){e.preventDefault();if(estado==='siguiente')continuar();else mover(...t)}
    else if((e.key===' '||e.key==='Enter')&&e.target===document.body){e.preventDefault();if(estado==='siguiente')continuar();else if(estado==='inicio'||estado==='fin')nuevaPartida()}});
  raiz.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('click',()=>{if(estado==='siguiente')continuar();else mover(...b.dataset.d.split(',').map(Number))}));
  msg.addEventListener('click',()=>{if(estado==='siguiente')continuar();else if(estado==='inicio'||estado==='fin')nuevaPartida()});
  let t0=null;const pant=raiz.querySelector('.jh-pantalla');
  pant.addEventListener('touchstart',e=>{t0=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
  pant.addEventListener('touchend',e=>{if(!t0)return;const dx=e.changedTouches[0].clientX-t0[0],dy=e.changedTouches[0].clientY-t0[1];t0=null;
    if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;e.preventDefault();if(estado==='siguiente'){continuar();return}
    if(Math.abs(dx)>Math.abs(dy))mover(dx>0?1:-1,0);else mover(0,dy>0?1:-1)});
}
window.JuegoHormiga={montar,sprites:{HORMIGA,SINHOJA,PINACATE,PIEDRAS,CHARCO,NIDO,HOJA,SUELOS,PASTO,DECO}};
})();
