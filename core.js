const R=Math.random,PI=Math.PI;let G=null,J={x:0,y:0},FIRE=0,SUP=0,K2={};const S={lv:Array(32).fill(1),own:[]};const sfx=()=>{},$=()=>({classList:{toggle(){}}}),gc={width:800,height:400},z=1;function endGame(){}
const HE=[{n:'Star',hp:1000,spd:210,col:'#26263a',acc:'#ffd23a',hair:'#5b3a1e',eye:'#3aa0ff',gem:0,c:0,f:{n:1,sp:.03,v:520,d:90,rg:520,r:6,rl:.9}},
{n:'Blaze',hp:1300,spd:195,col:'#c0262d',acc:'#ff8a1f',hair:'#3a0d10',eye:'#ffcf3a',c:500,f:{n:5,sp:.55,v:440,d:45,rg:300,r:5,rl:1.1}},
{n:'Frost',hp:900,spd:220,col:'#dff1ff',acc:'#2d8cff',hair:'#1c2a55',eye:'#7ae7ff',c:800,f:{n:1,sp:0,v:380,d:110,rg:600,r:9,rl:1.3,pi:1}},
{n:'Leaf',hp:1000,spd:235,col:'#2fbf4a',acc:'#b6ff5a',hair:'#1c5a2a',eye:'#fff',gem:40,f:{n:1,sp:.08,v:560,d:50,rg:420,r:5,rl:.55}},
{n:'Nova',sk:'nova',col:'#888',hair:'#333',eye:'#39f',hp:1000,spd:225,acc:'#ff7ab8',c:600,f:{n:2,sp:.14,v:540,d:60,rg:450,r:5,rl:.8}},
{n:'Raven',sk:'raven',col:'#888',hair:'#333',eye:'#39f',hp:850,spd:215,acc:'#b06bff',c:900,f:{n:1,sp:.02,v:620,d:130,rg:650,r:6,rl:1.5}},
{n:'Lilac',sk:'lilac',col:'#888',hair:'#333',eye:'#39f',hp:1100,spd:205,acc:'#d58bff',c:1200,f:{n:3,sp:.4,v:480,d:55,rg:380,r:5,rl:1}},
{n:'Pixel',sk:'pixel',col:'#888',hair:'#333',eye:'#39f',hp:950,spd:240,acc:'#ff4d7a',gem:30,f:{n:1,sp:.2,v:620,d:40,rg:400,r:4,rl:.45}},
{n:'Blu',sk:'blu',col:'#888',hair:'#333',eye:'#39f',hp:1050,spd:215,acc:'#4db0ff',gem:50,f:{n:1,sp:0,v:430,d:100,rg:520,r:8,rl:1,pi:1}},
{n:'Kai',sk:'kai',col:'#888',hair:'#333',eye:'#39f',hp:1250,spd:200,acc:'#ffd23a',c:1500,f:{n:7,sp:.9,v:400,d:38,rg:260,r:4,rl:1.2}}];
while(S.own.length<HE.length)S.own.push(0);while(S.lv.length<HE.length)S.lv.push(1);
const MW=24,MH=16,TS=48,MP=[{g:['#7566d8','#6b5ccc'],c:'#ffd23a',p:[.1,.06,.1,.04,.03,.03]},{g:['#4a74dc','#436ad0'],c:'#c06bff',p:[.14,.05,.08,.02,.07,.02]},{g:['#5c6b58','#536250'],c:'#9fe870',p:[.09,.08,.05,.09,.06,.03]}];
const MAPS=[];function gen(i){let s=i*7919+13;const r=()=>(s=s*16807%2147483647)/2147483647,P=MP[i].p,g=[];for(let y=0;y<MH;y++)g.push(Array(MW).fill(0));
for(let y=0;y<MH/2;y++)for(let x=0;x<MW/2;x++){if(x<3&&y<3||x>=9&&y>=5)continue;let v=r(),a=0,ty=0;for(let k=0;k<6;k++){a+=P[k];if(v<a){ty=[1,2,3,4,5,6][k];break}}
g[y][x]=g[y][MW-1-x]=g[MH-1-y][x]=g[MH-1-y][MW-1-x]=ty}return g}

const solid=(g,x,y)=>x<0||y<0||x>=MW||y>=MH||[1,2,4,5,6].includes(g[y][x]);
function hit(g,x,y,r){for(let ty=Math.floor((y-r)/TS);ty<=Math.floor((y+r)/TS);ty++)for(let tx=Math.floor((x-r)/TS);tx<=Math.floor((x+r)/TS);tx++)if(solid(g,tx,ty)){const cx=Math.max(tx*TS,Math.min(x,tx*TS+TS)),cy=Math.max(ty*TS,Math.min(y,ty*TS+TS));if((x-cx)**2+(y-cy)**2<r*r)return 1}return 0}
let TMC=0;function mk(h,x,y,bot){const H=HE[h],m=bot?1:1+.1*(S.lv[h]-1);return{h,x,y,hp:H.hp*m,mx:H.hp*m,m,ang:0,ammo:3,rt:0,cd:0,sc:0,alive:1,hurt:0,st:'idle',stt:0,mv:0,bot,sl:0,buf:0,lock:0,rv:0,tm:++TMC}}
function setSt(p,s,d){p.st=s;p.stt=0;p.lock=d||.25}
function startGame(){sfx('click');ac();const mi=S.mi%3,g=MAPS[mi].map(r=>r.slice()),sp=[[1.5,1.5],[MW-1.5,MH-1.5],[MW-1.5,1.5],[1.5,MH-1.5]],o=HE.map((_,i)=>i).filter(i=>i!=S.sel).sort(()=>R()-.5);
G={mi,g,hp:g.map(r=>r.map(v=>v==2?300:0)),pl:[mk(S.sel,sp[0][0]*TS,sp[0][1]*TS)],bl:[],pt:[],tx:[],fx:[],t:0,fin:0,rank:0,cam:[0,0]};
for(let i=1;i<4;i++)G.pl.push(mk(o[i-1],sp[i][0]*TS,sp[i][1]*TS,1));show('gm');cv();if(R3){G.sc3=1;build3(G)}}
const inbush=e=>{const r=G.g[Math.floor(e.y/TS)];return r&&r[Math.floor(e.x/TS)]==3};
const near=(p)=>{let b=null,d=1e9;G.pl.forEach(e=>{if(e!=p&&e.alive){const k=Math.hypot(e.x-p.x,e.y-p.y);if(e.tm!=p.tm&&k<d&&(k<150||!inbush(e)||e.rv>0)){d=k;b=e}}});return[b,d]};
function shoot(p,ang){const f=HE[p.h].f;if(p.ammo<1||p.cd>0)return;p.ammo--;p.cd=.28;p.rv=.8;sfx('shoot');setSt(p,'shoot',.2);p.ang=ang;
for(let i=0;i<f.n;i++){const a=ang+(f.n>1?(i/(f.n-1)-.5)*f.sp:(R()-.5)*f.sp);G.bl.push({x:p.x,y:p.y-22,vx:Math.cos(a)*f.v,vy:Math.sin(a)*f.v,d:f.d*p.m,r:f.r,l:f.rg/f.v,o:p,pi:f.pi,h:[],c:HE[p.h].acc})}}
function dmg(p,d,src){if(!p.alive||src&&src!==p&&src.tm===p.tm)return;p.hp-=d;p.hurt=.2;sfx('hit');G.tx.push({x:p.x,y:p.y-70,v:Math.round(d),t:.7});if(src)src.sc=Math.min(100,src.sc+d/5);
if(p.hp<=0){p.alive=0;setSt(p,'lose',99);sfx('boom');ring(p.x,p.y,60,'#fff');const al=G.pl.filter(e=>e.alive),tms=new Set(al.map(e=>e.tm));p.rank=tms.size+1;if(tms.size<=1){al.forEach(e=>{e.rank=1;setSt(e,'win',99)});sfx('win');G.fin=G.fin||G.t+2.2}else if(G.pl.every(e=>!e.alive||e.bot))G.fin=G.fin||G.t+1.6}}
const ring=(x,y,r,c)=>G.fx.push({x,y,r:5,m:r,c});
function sup(p){if(p.sc<100||!p.alive)return;p.sc=0;sfx('sup');setSt(p,'sup',.5);const n=p.h%4;
if(n==0){for(let i=0;i<12;i++){const a=i*PI/6;G.bl.push({x:p.x,y:p.y-22,vx:Math.cos(a)*420,vy:Math.sin(a)*420,d:120*p.m,r:8,l:1,o:p,h:[],c:'#ffd23a'})}}
if(n==1){for(let i=0;i<8;i++){const nx=p.x+Math.cos(p.ang)*20,ny=p.y+Math.sin(p.ang)*20;if(!hit(G.g,nx,ny,14)){p.x=nx;p.y=ny}}ring(p.x,p.y,130,'#f60');G.pl.forEach(e=>{if(e!=p&&e.alive&&e.tm!=p.tm&&Math.hypot(e.x-p.x,e.y-p.y)<130)dmg(e,200*p.m,p)})}
if(n==2){ring(p.x,p.y,170,'#7cf');G.pl.forEach(e=>{if(e!=p&&e.alive&&e.tm!=p.tm&&Math.hypot(e.x-p.x,e.y-p.y)<170){dmg(e,150*p.m,p);e.sl=2.5}})}
if(n==3){ring(p.x,p.y,80,'#6f6');p.hp=Math.min(p.mx,p.hp+p.mx*.4);p.buf=3.5}}
function move(p,jx,jy,dt){const H=HE[p.h],s=H.spd*(p.buf>0?1.4:1)*(p.sl>0?.5:1)*dt;let nx=p.x+jx*s,ny=p.y+jy*s;if(!hit(G.g,nx,p.y,14))p.x=nx;if(!hit(G.g,p.x,ny,14))p.y=ny}
function ai(p,dt){const[e,d]=near(p);if(!e||G.fin)return;const a=Math.atan2(e.y-p.y,e.x-p.x),f=HE[p.h].f;let mx=0,my=0;if(d>240){mx=Math.cos(a);my=Math.sin(a)}else if(d<130){mx=-Math.cos(a);my=-Math.sin(a)}else{const q=Math.sin(G.t+p.h)>0?1:-1;mx=-Math.sin(a)*q;my=Math.cos(a)*q}
p.mv=.8;move(p,mx*.8,my*.8,dt);p.ang=a;if(d<f.rg*.9&&R()<dt*2.5)shoot(p,a+(R()-.5)*.25);if(p.sc>=100&&d<200)sup(p)}
function tick(p,dt){p.cd-=dt;p.rv-=dt;p.stt+=dt;p.hurt-=dt;p.sl-=dt;p.buf-=dt;if(p.alive){if(p.ammo<3){p.rt+=dt;if(p.rt>=HE[p.h].f.rl){p.ammo++;p.rt=0}}if(p.lock>0){p.lock-=dt;if(p.lock<=0)p.st='idle'}}}
function ctl(p,jx,jy,fi,su,dt){const m=Math.hypot(jx,jy);if(m>1){jx/=m;jy/=m}p.mv=Math.min(1,m);if(m>.1){move(p,jx,jy,dt);p.ang=Math.atan2(jy,jx)}if(fi){const[e,d]=near(p);shoot(p,e&&d<HE[p.h].f.rg+80?Math.atan2(e.y-p.y,e.x-p.x):p.ang)}if(su)sup(p)}
function upd(dt){const g=G,P=g.pl[0];g.t+=dt;g.sto=(g.sto||0)+dt;if(g.t>75&&g.sto>.5&&!g.fin){g.sto=0;g.pl.forEach(p=>dmg(p,30))}
g.pl.forEach(p=>{if(p.alive&&!g.fin){if(p.inp){ctl(p,p.inp.x,p.inp.y,p.inp.f,p.inp.s,dt);p.inp.s=0}else if(p==P&&!g.net){ctl(p,J.x+(K2.d?1:0)-(K2.a?1:0),J.y+(K2.s?1:0)-(K2.w?1:0),FIRE||K2.f,SUP,dt);SUP=0}else if(p.bot)ai(p,dt)}else if(!p.alive)p.mv=0;tick(p,dt)});
for(const b of g.bl){b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;const tx=Math.floor(b.x/TS),ty=Math.floor(b.y/TS);
if(solid(g.g,tx,ty)&&!(g.g[ty]&&g.g[ty][tx]==6)){b.l=0;if(g.g[ty]&&g.g[ty][tx]==2&&(g.hp[ty][tx]-=b.d)<=0){g.g[ty][tx]=0;sfx('boom')}for(let i=0;i<4;i++)g.pt.push({x:b.x,y:b.y,vx:(R()-.5)*160,vy:(R()-.5)*160,t:.4,c:b.c})}
else for(const p of g.pl)if(p!=b.o&&p.alive&&p.tm!=b.o.tm&&!b.h.includes(p)&&Math.hypot(p.x-b.x,p.y-22-b.y)<b.r+16){dmg(p,b.d,b.o);b.h.push(p);if(!b.pi)b.l=0;for(let i=0;i<5;i++)g.pt.push({x:b.x,y:b.y,vx:(R()-.5)*200,vy:(R()-.5)*200,t:.4,c:'#fff'})}}
g.bl=g.bl.filter(b=>b.l>0);g.pt.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.t-=dt});g.pt=g.pt.filter(p=>p.t>0);g.tx.forEach(x=>{x.t-=dt;x.y-=40*dt});g.tx=g.tx.filter(x=>x.t>0);g.fx.forEach(f=>f.r+=(f.m-f.r)*dt*8);g.fx=g.fx.filter(f=>f.m-f.r>3);
if(g.fin&&g.t>g.fin)endGame(P.rank||4);
const W=gc.width/z,Hh=gc.height/z;g.cam=[Math.max(0,Math.min(MW*TS-W,P.x-W/2)),Math.max(-30,Math.min(MH*TS-Hh+30,P.y-Hh/2))];if(MW*TS<W)g.cam[0]=(MW*TS-W)/2;
$('h1').innerHTML='❤️ '+Math.ceil(P.hp)+'  '+'●'.repeat(P.ammo)+'○'.repeat(3-P.ammo);$('h2').textContent='👥 '+g.pl.filter(p=>p.alive).length+'/4';$('sb').classList.toggle('rdy',P.sc>=100)}

module.exports={HE,MAPS,gen,mk,upd,S,setG:g=>{G=g}};
