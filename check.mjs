import fs from 'fs';
const src=fs.readFileSync(process.argv[2],'utf8');
const [C,F,H]=new Function(src+';return [COCKTAILS,FROM_COCKTAILS,BY_HAND]')();
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/&/g,' and ').replace(/[’'.]/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/^(the|a|an) /,'').replace(/ /g,'');
const cs=C.trim().split('\n').map(l=>l.split('|'));
console.log(cs.length,'cocktails',F.length+H.length,'prompts');
for(const c of cs) if(c.length!=3||!/^[0-5]$/.test(c[1])) console.log('BAD',c);
for(const [id,q,tag] of F){const m=cs.filter(c=>tag[0]=='^'?c[0][0]==tag[1]:c[2].includes(tag));const n=[0,0,0,0,0,0];m.forEach(c=>n[c[1]]++);console.log(id,m.length,n.join('/'))}
let tot=0;
for(const [id,q,...t] of H){if(t.length!=6)console.log('TIERS',id,t.length);const seen={},n=[];t.forEach((s,i)=>{const e=s.split(',');n.push(e.length);e.forEach(x=>x.split('=').forEach(a=>{const k=norm(a);if(!k)console.log('EMPTY',id,x);if(seen[k]&&seen[k]!=i+x)console.log('DUP',id,a,'|',seen[k],'|',i+x);seen[k]=i+x}))});tot+=n.reduce((a,b)=>a+b);console.log(id,n.join('/'))}
console.log(tot);
const s={};cs.forEach(c=>c[0].split('=').forEach(a=>{const k=norm(a);if(s[k])console.log('CDUP',a);s[k]=1}));
