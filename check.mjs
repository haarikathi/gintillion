// node check.mjs: checks the answer lists using the game's own matching code.
import fs from 'fs';
const data=fs.readFileSync('data.js','utf8'), html=fs.readFileSync('index.html','utf8');
const logic=html.slice(html.indexOf('/* ---------- prompts'),html.indexOf('/* ---------- saved state'));
const {PROMPTS,match,norm,menuFor,DECKS}=new Function(data+';const EPOCH=0;'+logic+';return {PROMPTS,match,norm,menuFor,DECKS}')();
let bad=0; const say=(...m)=>{bad++;console.log(...m)};
if(new Set(PROMPTS.map(p=>p.id)).size!==PROMPTS.length)say('two prompts share an id');
for(const p of PROMPTS){
  const n=[0,0,0,0,0,0], seen={};
  for(const a of p.a){ if(!(a.t in n))say(p.id,'has more than six tiers'); n[a.t]++;
    for(const s of a.names){ const k=norm(s); if(!k)say(p.id,'empty answer near',a.names[0]);
      if(seen[k]&&seen[k]!==a)say(p.id,'lists twice:',s,`(${seen[k].names[0]} tier ${seen[k].t}, ${a.names[0]} tier ${a.t})`); seen[k]??=a;
      if(!match(p,s))say(p.id,'cannot match its own answer',s) } }
  if(n.some(x=>!x))say(p.id,'has an empty tier',n.join('/'));
  if(process.argv.includes('-v'))console.log(p.id,n.join('/'));
}
for(const d of DECKS){ const C=d.cards.length/7; if(C%1)say('deck from day',d.from,'is not a multiple of 7');
  const ids=Array.from({length:C},(_,i)=>menuFor(d.from+i)).flat(); if(d===DECKS.at(-1)&&new Set(ids).size!==d.cards.length)say('a prompt repeats within the cycle') }
console.log(PROMPTS.length,'prompts,',PROMPTS.reduce((s,p)=>s+p.a.length,0),'answers,',bad,'problems');
