// Regenerates core.js (shared game logic) from the client's index.html. Run: node sync-core.js [path/to/index.html]
const fs=require('fs');const f=process.argv[2]||'../app/src/main/assets/www/index.html';
const s=fs.readFileSync(f,'utf8');const cut=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
const pre=`const R=Math.random,PI=Math.PI;let G=null,J={x:0,y:0},FIRE=0,SUP=0,K2={};const S={lv:Array(32).fill(1),own:[]};const sfx=()=>{},$=()=>({classList:{toggle(){}}}),gc={width:800,height:400},z=1;function endGame(){}\n`;
const body=cut('const HE=','// ---- hero drawing')+'\n'+cut('const solid=','function endGame');
fs.writeFileSync('core.js',pre+body+`\nmodule.exports={HE,MAPS,gen,mk,upd,S,setG:g=>{G=g}};\n`);
