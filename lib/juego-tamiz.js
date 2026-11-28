/* Minijuego "Detectives del suelo: el tamiz" — pixel art en canvas, sin dependencias.
   Uso: JuegoTamiz.montar(elementoContenedor) */
(function(){
const W=200,H=260,CX=100,CY=100,R=84,RM=78;
const K='#2a160e',ROSA='#ff8fa3';
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- sprites chibi 16x16 ---------- */
const S=16;
function lz(f){const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');f(x);return c}
const pp=(x,c,i,j)=>{x.fillStyle=c;x.fillRect(Math.round(i),Math.round(j),1,1)};
function el(x,c,cx,cy,rx,ry){for(let j=Math.floor(cy-ry-1);j<=cy+ry+1;j++)for(let i=Math.floor(cx-rx-1);i<=cx+rx+1;i++){const dx=(i+.5-cx)/rx,dy=(j+.5-cy)/ry;if(dx*dx+dy*dy<=1)pp(x,c,i,j)}}
function eb(x,c,cx,cy,rx,ry,b=K){el(x,b,cx,cy,rx+1,ry+1);el(x,c,cx,cy,rx,ry)}
function ln(x,c,x0,y0,x1,y1,g=1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let k=0;k<=n;k++){const i=x0+(x1-x0)*k/n,j=y0+(y1-y0)*k/n;for(let a=0;a<g;a++)for(let b=0;b<g;b++)pp(x,c,i+a,j+b)}}
const ojos=(x,i,j,sep=3)=>{[i,i+sep].forEach(a=>{pp(x,K,a,j);pp(x,K,a,j+1);pp(x,'#ffffff',a,j)})};
const mejillas=(x,i,j,sep=5)=>{pp(x,ROSA,i,j);pp(x,ROSA,i+sep,j)};
const COL_MP=['#2f7bff','#ff4f9a','#ffd21f','#ff7a1a','#9b5bff','#19c2b0'];
const SPR={
  fragmento:COL_MP.map(c=>lz(x=>{const P=[[4,5],[9,3],[12,6],[11,11],[6,12],[3,9]];
    for(let j=0;j<S;j++)for(let i=0;i<S;i++){let d=1e9;let inside=false;for(let a=0,b=P.length-1;a<P.length;b=a++){const[xa,ya]=P[a],[xb,yb]=P[b];if(((ya>j+.5)!==(yb>j+.5))&&(i+.5<(xb-xa)*(j+.5-ya)/(yb-ya)+xa))inside=!inside}if(inside)pp(x,c,i,j)}
    for(let a=0;a<P.length;a++){const[xa,ya]=P[a],[xb,yb]=P[(a+1)%P.length];ln(x,K,xa,ya,xb,yb)}pp(x,'#ffffff',6,6);pp(x,'#ffffff',7,6);pp(x,'#ffffff',6,7)})),
  fibra:COL_MP.map(c=>lz(x=>{for(let k=0;k<14;k++){const y=8+Math.sin(k*.75)*3;pp(x,K,k+1,y+2);pp(x,K,k+1,y-1);pp(x,c,k+1,y);pp(x,c,k+1,y+1)}})),
  pellet:[lz(x=>{eb(x,'#e9f4ff',8,8,4.5,4.5,'#6f8aa6');el(x,'#c9dcf0',9,9.5,2.6,2);pp(x,'#ffffff',6,5);pp(x,'#ffffff',7,5);pp(x,'#ffffff',6,6)})],
  espuma:[lz(x=>{for(let j=3;j<=12;j++)for(let i=3;i<=12;i++)pp(x,(i===3||i===12||j===3||j===12)?'#7d7d88':'#ffffff',i,j);[[5,6],[9,5],[7,9],[10,10],[5,11]].forEach(([i,j])=>pp(x,'#d4d4e2',i,j));pp(x,'#ffffff',2,2)})],
  vidrio:[lz(x=>{const P=[[3,13],[8,2],[13,12]];for(let j=0;j<S;j++)for(let i=0;i<S;i++){let inside=false;for(let a=0,b=2;a<3;b=a++){const[xa,ya]=P[a],[xb,yb]=P[b];if(((ya>j+.5)!==(yb>j+.5))&&(i+.5<(xb-xa)*(j+.5-ya)/(yb-ya)+xa))inside=!inside}if(inside)pp(x,'#aef1f2',i,j)}
    ln(x,'#2f7f8a',3,13,8,2);ln(x,'#2f7f8a',8,2,13,12);ln(x,'#2f7f8a',3,13,13,12);pp(x,'#ffffff',7,6);pp(x,'#ffffff',7,7);pp(x,'#ffffff',6,9);
    [[13,3],[2,5]].forEach(([i,j])=>{pp(x,'#ffffff',i,j);pp(x,'#d8fbff',i-1,j);pp(x,'#d8fbff',i+1,j);pp(x,'#d8fbff',i,j-1);pp(x,'#d8fbff',i,j+1)})})],
  hormiga:[0,1].map(f=>lz(x=>{const pies=f?[[5,15],[10,14]]:[[6,14],[10,15]];pies.forEach(([i,j])=>pp(x,K,i,j));
    eb(x,'#c4522c',8,12.5,2.4,1.8);ln(x,K,5,4,3,1);ln(x,K,10,4,12,1);pp(x,'#ff6f59',3,1);pp(x,'#ff6f59',12,1);
    eb(x,'#d9683a',8,7,4.6,3.8);pp(x,'#ffd0a8',6,5);ojos(x,6,6,3);mejillas(x,4,8,7);pp(x,K,7,9);pp(x,K,8,9)})),
  lombriz:[0,1].map(f=>lz(x=>{for(let k=0;k<12;k++){const yy=10+Math.sin(k*.6+f*1.5)*2;pp(x,'#b4566a',k+1,yy+2);pp(x,'#ff8fa3',k+1,yy);pp(x,'#ff8fa3',k+1,yy+1);if(k===5||k===6){pp(x,'#ffc2cf',k+1,yy)}}
    const hy=10+Math.sin(12*.6+f*1.5)*2;eb(x,'#ff8fa3',13,hy-1,2.4,2.4,'#b4566a');pp(x,K,12,hy-2);pp(x,K,14,hy-2);pp(x,'#ffffff',12,hy-3);pp(x,'#e05570',13,hy)})),
  catarina:[0,1].map(f=>lz(x=>{const p=f?[[3,13],[12,14]]:[[4,14],[11,13]];p.forEach(([i,j])=>pp(x,K,i,j));
    eb(x,'#e8322e',8,9.5,5,4.6,'#7a1010');for(let j=6;j<=14;j++)pp(x,K,8,j);[[5,8],[11,9],[5,12],[11,12]].forEach(([i,j])=>{pp(x,K,i,j);pp(x,K,i+1,j)});pp(x,'#ff9a90',4,7);
    eb(x,'#2a2a2a',8,4,3.2,2.4,K);pp(x,'#ffffff',6,3);pp(x,'#ffffff',10,3);pp(x,K,6,4);pp(x,K,10,4);mejillas(x,5,5,6)})),
  hoja:['#7cc04a','#c99a5c'].map(c=>lz(x=>{eb(x,c,8,8,4,6.4,c==='#7cc04a'?'#2f7a2a':'#7a5232');ln(x,c==='#7cc04a'?'#3f9a34':'#9a6a3a',8,3,8,13);pp(x,'#6b4a2a',8,15);
    pp(x,K,6,7);pp(x,K,10,7);pp(x,K,7,10);pp(x,K,8,10);pp(x,K,9,10);mejillas(x,5,8,6)})),
  semilla:[lz(x=>{eb(x,'#a8763e',8,8.5,3.6,5,'#5a3a1c');el(x,'#c99a5c',7,6,1.6,2);ln(x,K,6,9,7,9);ln(x,K,9,9,10,9);mejillas(x,5,11,6);pp(x,'#7cc04a',8,2);pp(x,'#7cc04a',9,1)})]
};
window.__SPR_TAMIZ=SPR;

function montar(raiz){
  raiz.innerHTML=`<div class="jh jt">
  <div class="jh-hud jt-hud"><b class="jt-vidas" aria-label="Vidas">❤❤❤</b><span title="Microplásticos"><canvas class="jt-i" data-i="fragmento"></canvas><b class="jt-mp">0/0</b></span><span title="Vidrio"><canvas class="jt-i" data-i="vidrio"></canvas><b class="jt-vd">0/0</b></span><span title="Nivel">⭐ <b class="jt-nivel">1</b></span><span title="Récord">🏆 <b class="jt-rec">0</b></span></div>
  <div class="jh-pantalla"><canvas width="${W}" height="${H}" aria-label="Juego del tamiz: agita el tamiz y retira solo los microplásticos y el vidrio"></canvas><div class="jh-msg" role="status"></div></div>
  <div class="jt-controles">
    <button type="button" class="jt-agitar"><span class="jt-flecha" aria-hidden="true">👆</span>¡Agita!</button>
    <div class="jt-herr" role="group" aria-label="Herramienta"><button type="button" data-h="pinzas" aria-pressed="true"><span class="jt-ico">🤏</span>Pinzas</button><button type="button" data-h="guante" aria-pressed="false"><span class="jt-ico">🧤</span>Guante<small>para el vidrio</small></button></div>
  </div>
  <p class="jh-ayuda jt-ayuda"></p></div>`;
  const $=s=>raiz.querySelector(s),cv=$('.jh-pantalla canvas'),ctx=cv.getContext('2d'),msg=$('.jh-msg');ctx.imageSmoothingEnabled=false;
  let rec=0;try{rec=+localStorage.getItem('jt-record')||0}catch(e){}
  let tierra0=1,nivel=1,vidas=3,total=0,fase='inicio',items=[],tierra=[],caen=[],efectos=[],herr='pinzas',agite=0,sx=0,charola=0,anim=0,ultimo=0,tRegreso=0,necesMp=0,necVd=0,okMp=0,okVd=0;

  /* ---------- escenario precalculado ---------- */
  const fondo=document.createElement('canvas');fondo.width=W;fondo.height=H;
  {const x=fondo.getContext('2d');const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe6f0');g.addColorStop(1,'#f3e6c9');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='#d9c39b';x.fillRect(0,214,W,H-214);for(let i=0;i<220;i++){x.fillStyle=Math.random()<.5?'#cbb38a':'#e6d3ae';x.fillRect(Math.random()*W|0,214+Math.random()*46|0,1,1)}
    for(let i=0;i<W;i+=7){x.fillStyle='#7fb24a';x.fillRect(i,212,1,2);x.fillRect(i+2,211,1,3)}}
  const malla=document.createElement('canvas');malla.width=malla.height=2*R+4;
  {const x=malla.getContext('2d'),c=R+2;
    for(let j=0;j<malla.height;j++)for(let i=0;i<malla.width;i++){const d=Math.hypot(i+.5-c,j+.5-c);
      if(d<=RM){x.fillStyle=(i%5===0||j%5===0)?'#8d8d9a':'#4a3a2e';if((i%5===0)&&(j%5===0))x.fillStyle='#c3c3d0';x.fillRect(i,j,1,1)}
      else if(d<=R){x.fillStyle=d>R-1.2?'#6b4220':d>R-3?'#b9783e':'#d99a5a';x.fillRect(i,j,1,1)}
      else if(d<=R+1.2){x.fillStyle=K;x.fillRect(i,j,1,1)}}
    for(let a=0;a<6;a++){const t=a/6*Math.PI*2;x.fillStyle='#8a5a30';x.fillRect(c+Math.cos(t)*(R-1.5)-1|0,c+Math.sin(t)*(R-1.5)-1|0,2,2)}}

  /* ---------- objetos ---------- */
  const COL_MP=['#2f7bff','#ff4f9a','#ffd21f','#ff7a1a','#9b5bff','#19c2b0'];
  const px=(c,x,y)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),1,1)};
  const rect=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
  function dibujarItem(it){const x=it.x+sx,y=it.y;ctx.save();
    if(it.sale)ctx.globalAlpha=it.sale/18;if(it.vuelta)ctx.globalAlpha=Math.max(0,1-it.vuelta);
    let e=1.55;if(it.sale)e*=1+(18-it.sale)/18*.5;if(it.susto)e*=1+Math.sin(it.susto)*.08;
    ctx.translate(x,y);if(it.t==='hormiga'||it.t==='catarina')ctx.rotate(Math.sin(anim/600+it.r)*.25);
    if(it.flip)ctx.scale(-1,1);ctx.scale(e,e);
    const set=SPR[it.t],fr=set.length===2&&!it.c?set[(anim/220|0)%2]:set[it.ci||0];
    ctx.drawImage(fr,-S/2,-S/2);ctx.restore()}
  const ES_MP=t=>t==='fragmento'||t==='fibra'||t==='pellet'||t==='espuma';
  const NOMBRE={hormiga:'una hormiga',lombriz:'una lombriz',catarina:'una catarina',hoja:'una hoja',semilla:'una semilla'};

  function generar(){items=[];tierra=[];caen=[];efectos=[];charola=0;sx=0;agite=0;okMp=okVd=0;
    necMp=Math.min(3+nivel,8);necVd=Math.min(1+Math.floor(nivel/2),3);const nOrg=Math.min(2+nivel,6);
    const libres=[];const lejos=(x,y)=>libres.every(p=>Math.hypot(p[0]-x,p[1]-y)>=26);
    function lugar(){for(let k=0;k<400;k++){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*(RM-14),x=CX+Math.cos(a)*r,y=CY+Math.sin(a)*r;if(lejos(x,y)){libres.push([x,y]);return[x,y]}}const a=Math.random()*6.28;return[CX+Math.cos(a)*40,CY+Math.sin(a)*40]}
    const tiposMp=['fragmento','fibra','pellet','espuma'];
    for(let i=0;i<necMp;i++){const[x,y]=lugar();items.push({t:tiposMp[i%4],x,y,c:1,ci:tiposMp[i%4]==='fragmento'||tiposMp[i%4]==='fibra'?Math.random()*COL_MP.length|0:0,r:rnd(0,6),flip:Math.random()<.5})}
    for(let i=0;i<necVd;i++){const[x,y]=lugar();items.push({t:'vidrio',x,y,c:1,ci:0,flip:Math.random()<.5})}
    const orgs=['hormiga','hoja','lombriz','catarina','semilla','hormiga','hoja','lombriz','hormiga'];
    for(let i=0;i<nOrg;i++){const[x,y]=lugar();const t=orgs[i];items.push({t,x,y,r:rnd(0,6.28),c:(t==='hoja'||t==='semilla')?1:0,ci:t==='hoja'?(Math.random()*2|0):0,flip:Math.random()<.5,v:t==='hormiga'?.012+nivel*.003:t==='catarina'?.008+nivel*.002:0})}
    tierra0=520;for(let i=0;i<520;i++){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*(RM-2);tierra.push({x:CX+Math.cos(a)*r,y:CY+Math.sin(a)*r,s:rnd(4,9),c:['#7a5232','#8f6240','#6a4428','#a3744c'][Math.random()*4|0]})}
    fase='tamizar';hud();ayuda()}
  function hud(){$('.jt-vidas').textContent='❤'.repeat(Math.max(0,vidas))+'♡'.repeat(3-Math.max(0,vidas));$('.jt-mp').textContent=okMp+'/'+necMp;$('.jt-vd').textContent=okVd+'/'+necVd;$('.jt-nivel').textContent=nivel;$('.jt-rec').textContent=rec;
    raiz.querySelector('.jt-agitar').hidden=!(fase==='tamizar'||fase==='inicio');raiz.querySelector('.jt-herr').hidden=fase!=='limpiar'}
  function ayuda(){$('.jt-ayuda').textContent=fase==='tamizar'?'¡Agita muchas veces!':fase==='limpiar'?'Toca solo la basura de colores ✨':''}
  function mostrar(h){msg.innerHTML=h;msg.hidden=false;pintarIcos()}
  const ico=(t,ci=0)=>`<canvas class="jt-i" data-i="${t}" data-ci="${ci}"></canvas>`;
  function pintarIcos(){raiz.querySelectorAll('canvas.jt-i').forEach(c=>{if(c.dataset.ok)return;c.width=c.height=S;const x=c.getContext('2d');x.imageSmoothingEnabled=false;const set=SPR[c.dataset.i];x.drawImage(set[+(c.dataset.ci||0)]||set[0],0,0);c.dataset.ok=1})}
  function pista(h){const b=raiz.querySelector(`[data-h=${h}]`);if(!b)return;b.classList.remove('jt-pista');void b.offsetWidth;b.classList.add('jt-pista')}
  function efecto(x,y,txt,col){efectos.push({x,y,txt,col,t:0})}

  function agitar(){if(fase==='inicio'||fase==='fin'){nueva();return}if(fase!=='tamizar')return;agite=Math.min(agite+1,3);
    let n=Math.ceil(tierra0*.06);while(n-->0&&tierra.length){const k=Math.random()*tierra.length|0,g=tierra.splice(k,1)[0];
      for(let q=0;q<3;q++)caen.push({x:g.x+rnd(-2,2),y:g.y+rnd(-2,2),vy:rnd(.02,.06),c:g.c});charola=Math.min(1,charola+1/tierra0)}
    if(!tierra.length){fase='limpiar';hud();ayuda();efecto(CX,CY-8,'¡A limpiar!','#ffffff')}}
  function tocar(lx,ly){if(fase==='inicio'||fase==='fin'){nueva();return}if(fase==='siguiente'){siguiente();return}if(fase!=='limpiar')return;
    let mejor=null,dm=16;for(const it of items){if(it.sale)continue;const d=Math.hypot(it.x+sx-lx,it.y-ly);if(d<dm){dm=d;mejor=it}}
    if(!mejor)return;
    if(ES_MP(mejor.t)){mejor.sale=18;okMp++;total++;efecto(mejor.x,mejor.y-10,'+1','#ffd21f')}
    else if(mejor.t==='vidrio'){if(herr==='guante'){mejor.sale=18;okVd++;efecto(mejor.x,mejor.y-10,'¡Bien!','#a8eef0')}
      else{vidas--;efecto(mejor.x,mejor.y-10,'¡Auch! 🧤','#ff8fa3');pista('guante')}}
    else{vidas--;efecto(mejor.x,mejor.y-10,'¡No! 💔','#ff8fa3');mejor.susto=40}
    if(total>rec){rec=total;try{localStorage.setItem('jt-record',rec)}catch(e){}}
    hud();
    if(vidas<=0){fase='fin';setTimeout(()=>mostrar(`<b>¡Buen intento!</b><span class="jt-grande">${ico('fragmento',1)} × ${total}</span><small>Toca para jugar otra vez</small>`),600);return}
    if(okMp>=necMp&&okVd>=necVd){fase='regresar';tRegreso=0;hud();ayuda()}}
  const DATOS=['Los microplásticos son pedacitos de plástico más pequeños que una lenteja.',
    'Las lombrices pueden tragarse microplásticos y moverlos entre las capas del suelo.',
    'Por los túneles de las lombrices, los microplásticos pueden bajar hasta el agua subterránea.',
    'Las fibras de la ropa sintética son microplásticos muy comunes.',
    'Un tamiz separa por tamaño: la tierra fina pasa y lo grande se queda arriba.',
    'Las hormigas, lombrices y hojas son parte del suelo: lo mantienen vivo y fértil.'];
  function terminarRegreso(){fase='siguiente';mostrar(`<b>¡Suelo limpio! 🌱</b><span>${DATOS[(nivel-1)%DATOS.length]}</span><small>Toca para seguir ⭐ ${nivel+1}</small>`)}
  function siguiente(){nivel++;msg.hidden=true;generar()}
  function nueva(){nivel=1;vidas=3;total=0;herr='pinzas';marcarHerr();msg.hidden=true;generar()}
  function marcarHerr(){raiz.querySelectorAll('[data-h]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===herr));cv.dataset.h=herr}

  /* ---------- bucle ---------- */
  function paso(dt){anim+=dt;agite=Math.max(0,agite-dt*.006);sx=Math.sin(anim/38)*agite*2.2;
    for(const p of caen){p.vy+=dt*.0004;p.y+=p.vy*dt}caen=caen.filter(p=>p.y<214);
    for(const it of items){if(it.sale){it.sale--;continue}if(it.susto)it.susto--;
      if(fase==='regresar'&&tRegreso<1000){it.x+=(100-it.x)*.04;it.y+=(228-it.y)*.04;it.vuelta=Math.min(1,(it.vuelta||0)+dt/900)}
      if(it.v&&fase!=='regresar'){it.r+=rnd(-.05,.05);const nx=it.x+Math.sin(it.r)*it.v*dt,ny=it.y-Math.cos(it.r)*it.v*dt;
        if(Math.hypot(nx-CX,ny-CY)<RM-8){it.x=nx;it.y=ny}else it.r+=Math.PI*.7}}
    items=items.filter(it=>!(it.sale===0));
    for(const e of efectos){e.t+=dt;e.y-=dt*.012}efectos=efectos.filter(e=>e.t<1100);
    if(fase==='regresar'){tRegreso+=dt;if(tRegreso>2900&&fase==='regresar')terminarRegreso()}}
  function dibujar(){ctx.drawImage(fondo,0,0);
    // hoyo de origen en el suelo
    {const hx=30,hy=240;ctx.fillStyle='#3a2414';ctx.fillRect(hx-14,hy-3,28,7);ctx.fillRect(hx-11,hy-5,22,11);
     const ll=fase==='regresar'?Math.min(1,Math.max(0,(tRegreso-1000)/1100)):0;if(ll>0){ctx.fillStyle='#7a5232';ctx.fillRect(hx-14,hy+4-Math.round(ll*9),28,Math.round(ll*9));ctx.fillRect(hx-11,hy+6-Math.round(ll*11),22,Math.round(ll*11))}
     if(fase==='regresar'&&tRegreso>2100){const g=Math.min(1,(tRegreso-2100)/450);const t=Math.round(g*8);for(let k=0;k<t;k++)px('#3f9a34',hx,hy-6-k);if(g>.6){rect('#6fcf4f',hx-4,hy-13,4,2);rect('#6fcf4f',hx+1,hy-15,4,2)}}}
    // charola
    const tilt=fase==='regresar'?Math.min(1,Math.max(0,(tRegreso-600)/500)):0,cyC=232-tilt*36,cxC=100-tilt*8;
    ctx.save();ctx.translate(cxC,cyC);ctx.rotate(-tilt*.45);
    rect(K,-62,-14,124,22);rect('#5a6d7a',-61,-13,122,20);rect('#7f97a6',-58,-11,116,16);
    const lv=Math.round(charola*(1-Math.min(1,Math.max(0,(tRegreso-1000)/1100)))*14);if(lv>0){rect('#7a5232',-58,5-lv,116,lv);for(let i=-56;i<56;i+=5)px('#a3744c',i,5-lv)}
    ctx.restore();
    if(fase==='regresar'&&tRegreso>1000&&tRegreso<2100){for(let i=0;i<6;i++){const xx=26+rnd(0,14),yy=222+rnd(0,16);rect(['#7a5232','#8f6240'][i%2],xx,yy,2,2)}}
    // tamiz
    ctx.drawImage(malla,CX-R-2+sx,CY-R-2);
    for(const it of items)dibujarItem(it);
    if(tierra.length){ctx.globalAlpha=Math.min(1,tierra.length/tierra0*1.3);for(let j=-RM;j<=RM;j++){const w=Math.floor(Math.sqrt(RM*RM-j*j));ctx.fillStyle=(j&3)?'#7a5232':'#835a38';ctx.fillRect(Math.round(CX-w+sx),CY+j,w*2,1)}ctx.globalAlpha=1}
    for(const g of tierra){ctx.fillStyle=g.c;const x=Math.round(g.x+sx-g.s/2),y=Math.round(g.y-g.s/2);ctx.fillRect(x,y,g.s,g.s);ctx.fillStyle='rgba(255,230,190,.25)';ctx.fillRect(x,y,Math.ceil(g.s/2),1)}
    for(const p of caen){ctx.fillStyle=p.c;ctx.fillRect(Math.round(p.x+sx),Math.round(p.y),1,2)}
    // frascos
    rect(K,4,4,30,22);rect('#e9f7ff',5,5,28,20);rect('#ffd21f',5,5+20-Math.min(20,okMp*2),28,Math.min(20,okMp*2));
    rect(K,10,1,18,4);rect('#ff4f9a',11,2,16,2);ctx.drawImage(SPR.fragmento[1],11,7,16,16);
    rect(K,166,4,30,22);rect('#e9f7ff',167,5,28,20);rect('#a8eef0',167,25-Math.min(20,okVd*5),28,Math.min(20,okVd*5));rect(K,172,1,18,4);rect('#3f8f9a',173,2,16,2);ctx.drawImage(SPR.vidrio[0],173,7,16,16);
    // herramienta
    for(const e of efectos){ctx.font='bold 9px sans-serif';ctx.textAlign='center';ctx.fillStyle=K;ctx.fillText(e.txt,e.x+1,e.y+1);ctx.fillStyle=e.col;ctx.fillText(e.txt,e.x,e.y);ctx.textAlign='left'}
    if(fase==='regresar'){ctx.font='bold 9px sans-serif';ctx.textAlign='center';ctx.fillStyle=K;ctx.fillText('¡De vuelta a casa!',101,201);ctx.fillStyle='#ffffff';ctx.fillText('¡De vuelta a casa!',100,200);ctx.textAlign='left'}}
  function bucle(t){const dt=Math.min(50,t-(ultimo||t));ultimo=t;if(document.body.contains(cv)){paso(dt);dibujar();requestAnimationFrame(bucle)}}

  /* ---------- controles ---------- */
  const btnAg=$('.jt-agitar');let rep=null;
  btnAg.addEventListener('pointerdown',e=>{e.preventDefault();agitar();clearInterval(rep);rep=setInterval(agitar,160)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>btnAg.addEventListener(ev,()=>clearInterval(rep)));
  btnAg.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();agitar()}});
  raiz.querySelectorAll('[data-h]').forEach(b=>b.addEventListener('click',()=>{herr=b.dataset.h;marcarHerr()}));
  cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();tocar((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H)});
  let sxPrev=null;cv.addEventListener('pointermove',e=>{if(fase!=='tamizar'||!e.buttons)return;if(sxPrev!==null&&Math.abs(e.clientX-sxPrev)>18){agitar();sxPrev=e.clientX}else if(sxPrev===null)sxPrev=e.clientX});
  cv.addEventListener('pointerup',()=>sxPrev=null);
  msg.addEventListener('click',()=>{if(fase==='siguiente')siguiente();else if(fase==='inicio'||fase==='fin')nueva()});
  const activo=()=>raiz.offsetParent!==null;
  addEventListener('keydown',e=>{if(!activo()||e.target.tagName==='INPUT')return;
    if(e.key===' '){if(fase==='tamizar'||fase==='inicio'||fase==='fin'){e.preventDefault();agitar()}else if(fase==='siguiente'){e.preventDefault();siguiente()}}
    if(e.key==='g'||e.key==='G'){herr='guante';marcarHerr()}if(e.key==='p'||e.key==='P'){herr='pinzas';marcarHerr()}});

  generar();fase='inicio';hud();pintarIcos();
  mostrar(`<b>Detectives del suelo</b><div class="jt-ley"><div class="si"><i>✔</i>${ico('fragmento',2)}${ico('fibra',1)}${ico('pellet')}${ico('espuma')}</div><div class="si"><i>🧤</i>${ico('vidrio')}</div><div class="no"><i>✖</i>${ico('hormiga')}${ico('lombriz')}${ico('catarina')}${ico('hoja')}</div></div><small>Toca para jugar</small>`);
  pintarIcos();
  marcarHerr();requestAnimationFrame(bucle);
}
window.JuegoTamiz={montar};
})();
