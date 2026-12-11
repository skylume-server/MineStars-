// MineStars authoritative multiplayer server (WebSocket): lobby presence, parties, matchmaking, 30 Hz simulation.
const http=require('http'),{WebSocketServer}=require('ws'),C=require('./core.js');
for(let i=0;i<3;i++)C.MAPS.push(C.gen(i));
const srv=http.createServer((q,r)=>{r.writeHead(200);r.end('MineStars server OK')}),wss=new WebSocketServer({server:srv});
const ON=new Map(),ROOMS=new Set(),SP=[[1.5,1.5],[22.5,14.5],[22.5,1.5],[1.5,14.5]];let Q=[],timer=null,TID=1e6;
const send=(w,o)=>{if(w&&w.readyState==1)w.send(JSON.stringify(o))},clean=s=>String(s||'').replace(/[^\w .\-]/g,'').slice(0,12)||'Player',num=(v,a,b)=>Math.min(b,Math.max(a,v|0));
const pbc=P=>{const m=P.m.map(w=>({c:w.info.c,n:w.info.n,h:w.info.h,lv:w.info.lv}));P.m.forEach(w=>send(w,{t:'party',lead:P.lead.info.c,m}))};
const deq=ws=>{Q=Q.filter(t=>!t.ws.includes(ws))};
function leave(ws){const P=ws.party;if(!P)return;deq(ws);ws.party=null;send(ws,{t:'party',lead:'',m:[]});P.m=P.m.filter(w=>w!=ws);
if(P.m.length<=1){P.m.forEach(w=>{w.party=null;send(w,{t:'party',lead:'',m:[]})})}else{if(P.lead==ws)P.lead=P.m[0];pbc(P)}}
function start(tk){const mi=tk[0].mi%3,g=C.MAPS[mi].map(r=>r.slice()),pl=[],list=[];tk.forEach(t=>t.ws.forEach(w=>{w.tm=t.id;list.push(w)}));
list.forEach((w,i)=>{C.S.lv[w.info.h]=w.info.lv;const p=C.mk(w.info.h,SP[i][0]*48,SP[i][1]*48,0);p.tm=w.tm;p.inp={x:0,y:0,f:0,s:0};w.p=p;pl.push(p)});
for(let i=list.length;i<4;i++){const h=Math.floor(Math.random()*C.HE.length);C.S.lv[h]=1;pl.push(C.mk(h,SP[i][0]*48,SP[i][1]*48,1))}
const G={mi,g,hp:g.map(r=>r.map(v=>v==2?300:0)),pl,bl:[],pt:[],tx:[],fx:[],t:0,fin:0,net:1,cam:[0,0]},room={G,ws:list};ROOMS.add(room);
list.forEach(w=>send(w,{t:'m',mi,me:pl.indexOf(w.p),pl:pl.map(p=>p.h),tm:pl.map(p=>p.tm)}))}
function tryStart(force){let slots=4;const take=[];for(const t of Q){if(t.ws.length<=slots){take.push(t);slots-=t.ws.length}if(!slots)break}
if(take.length&&(slots==0||force)){Q=Q.filter(t=>!take.includes(t));start(take)}}
wss.on('connection',ws=>{ws.on('message',d=>{let m;try{m=JSON.parse(d)}catch(e){return}if(!m||typeof m!='object')return;
if(m.t=='h'){const old=ws.info&&ws.info.c;ws.info={c:String(m.c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8),n:clean(m.n),h:num(m.h,0,C.HE.length-1),lv:num(m.lv,1,10)};if(!ws.info.c)return;if(old&&old!=ws.info.c&&ON.get(old)==ws)ON.delete(old);ON.set(ws.info.c,ws);if(ws.party)pbc(ws.party)}
else if(!ws.info)return;
else if(m.t=='q'){if(ws.p||ws.party&&ws.party.lead!=ws||Q.some(t=>t.ws.includes(ws)))return;const mem=ws.party?ws.party.m:[ws];Q.push({ws:mem,mi:num(m.mi,0,2),id:++TID});tryStart();clearTimeout(timer);timer=setTimeout(()=>tryStart(true),4000)}
else if(m.t=='i'&&ws.p&&ws.p.inp){const i=ws.p.inp;i.x=Math.max(-1,Math.min(1,+m.x||0));i.y=Math.max(-1,Math.min(1,+m.y||0));i.f=m.f?1:0;if(m.s)i.s=1}
else if(m.t=='inv'){const t=ON.get(String(m.to));if(!t||t==ws||t.readyState!=1||t.party||ws.party&&ws.party.m.length>=3)send(ws,{t:'err',k:'notonline'});else send(t,{t:'inv',c:ws.info.c,n:ws.info.n})}
else if(m.t=='acc'){const f=ON.get(String(m.from));if(!f||f==ws||ws.party||f.readyState!=1)return;if(!f.party)f.party={lead:f,m:[f]};if(f.party.m.length>=3)return;f.party.m.push(ws);ws.party=f.party;pbc(f.party)}
else if(m.t=='leave')leave(ws);
else if(m.t=='lv'){if(ws.p){ws.p.bot=1;ws.p.inp=null;ws.p=null}}
else if(m.t=='w'&&Array.isArray(m.c))send(ws,{t:'w',on:m.c.slice(0,50).map(c=>{const w=ON.get(String(c));return w&&w.readyState==1?1:0})})});
ws.on('close',()=>{deq(ws);leave(ws);if(ws.info&&ON.get(ws.info.c)==ws)ON.delete(ws.info.c);if(ws.p){ws.p.bot=1;ws.p.inp=null}})});
let tk=0;setInterval(()=>{tk++;for(const r of ROOMS){const G=r.G;C.setG(G);C.upd(1/30);
if(tk%2==0){const o={t:'s',pl:G.pl.map(p=>[Math.round(p.x),Math.round(p.y),Math.round(p.hp),Math.round(p.mx),+p.ang.toFixed(2),p.st,+p.mv.toFixed(2),p.alive?1:0,p.ammo,Math.round(p.sc),+Math.max(0,p.hurt).toFixed(2),+Math.max(0,p.sl).toFixed(1),+Math.max(0,p.buf).toFixed(1)]),bl:G.bl.map(b=>[Math.round(b.x),Math.round(b.y),b.r,b.c]),g:G.g.map(r=>r.join('')).join('')};r.ws.forEach(w=>send(w,o))}
if(G.fin&&G.t>G.fin||r.ws.every(w=>w.readyState!=1)){r.ws.forEach(w=>{if(w.p){send(w,{t:'e',rank:w.p.rank||4});w.p=null}});ROOMS.delete(r)}}},33);
srv.listen(process.env.PORT||8080,()=>console.log('MineStars server on',process.env.PORT||8080));
