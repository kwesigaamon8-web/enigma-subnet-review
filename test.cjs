const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const page=fs.readFileSync(__dirname+'/index.html','utf8');
const scripts=[...page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
assert.equal(scripts.length,2);
class Element{
  constructor(){this.children=[];this.style={};this.value='';this.files=[]}
  append(...a){this.children.push(...a)}
  replaceChildren(...a){this.children=a}
  click(){return this.onclick?.()}
}
const nodes=new Map([...page.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element()]));
const get=id=>nodes.get(id);
const env=vm.createContext({document:{createElement:()=>new Element(),getElementById:get}});
const run=s=>vm.runInContext(s,env);
scripts.forEach(run);
(async()=>{
 assert.equal(run('runChecks()'),23);
 assert.equal(get('rows').children.length,27);
 get('tour').click();
 for(const expected of [8,1,2,2]){assert.equal(get('rows').children.length,expected);get('next').click()}
 get('tests').click();assert.match(get('result').textContent,/23 checks passed/);
 const file=value=>({size:1024,text:async()=>JSON.stringify(value)});
 const old=run('sample(false)'), now=run('sample(true)');
 old.meta.netuid=now.meta.netuid=113;
 get('before').files=[file(old)];get('after').files=[file(now)];
 await get('compare').click();assert.match(get('headline').textContent,/113/);
 get('after').files=[file(old)];await get('compare').click();
 assert.match(get('message').textContent,/Previous report unchanged/);
 assert.equal(run('current.to'),now.meta.at.height);
 get('demo').click();assert.equal(run('current.source'),'synthetic');
 console.log('23 engine checks passed. Demo, four walkthrough steps, checks button, file comparison, rejected input and reset passed with a DOM stub.');
})().catch(e=>{console.error(e);process.exitCode=1});

const a256=run('sample(false)'), b256=run('sample(true)');
for(const [i,s] of [a256,b256].entries()){
 s.data.neurons=Array.from({length:256},(_,uid)=>({uid,hotkey:'participant-'+((uid+i)%256),validator_permit:false,incentive_ratio:'0.080000'}));
 s.data.summary.neurons=256;
}
const rotated=run('review')(a256,b256);
assert.equal(rotated.summary.replaced,256);
assert.equal(rotated.summary.joined,0);
assert.equal(rotated.summary.absent,0);
assert.ok(rotated.rows.every(row=>row.identity==='Moved'&&row.deltaPP===0));
console.log('256-slot rotation passed.');
