const fs=require('fs'),vm=require('vm');
const page=fs.readFileSync(__dirname+'/index.html','utf8');
const results={};
for(const lang of ['ja','en']){
const load=id=>page.split('id="'+id+'"')[1].split('</script>')[0].replace(/^[^>]*>/,'');
const state={};
function el(k){if(['#spot .primary','#miss0','#split36','#lookup'].includes(k))return null;return state[k]??={id:k,style:{},value:'0',innerHTML:'',dataset:{},querySelector:el,querySelectorAll(){return []},append(){},setAttribute(){},removeAttribute(){},getAttribute(){return ''},addEventListener(){},before(){},prepend(){},focus(){},scrollIntoView(){},getBoundingClientRect(){return {height:300,top:200}},classList:{toggle(){},contains(){return false}}}}
el('#data').textContent=load('data');el('#fullEnglish').textContent=load('fullEnglish');
let js="'use strict';"+page.split("<script>'use strict';")[1].split('</script>')[0];
const tester=`
readingLayout=()=>{};
const records=[];
for(const x of items){
 article(x);const html=main.innerHTML;
 const q=Array.from(html.matchAll(/<details[^>]*id="(NKR[^"]*)"/g),m=>m[1]);
 if(q.length!==x.claims.length)throw Error(x.key+' '+q);
 if(html.includes('undefined')||html.includes('[object Object]'))throw Error('article '+x.key+' '+html.match(/.{20}(?:undefined|\\[object Object\\]).{20}/)?.[0]);
 for(let i=0;i<plots[x.code][1].length;i++){plot(x.code,i);const v=$('#graph').innerHTML;if(!v||v.includes('undefined')||v.includes('NaN'))throw Error('plot '+x.key+' '+i)}
 records.push([x.key,q,x.calcs.length,x.sections.length,plots[x.code][1].length,Array.from(html.matchAll(/id="([^"]*)"/g),m=>m[1]).filter(v=>!v.startsWith('arithmetic-'))]);
}
panel=(t,h)=>{if(h.includes('undefined')||h.includes('[object Object]'))throw Error(t)}
for(const id of Object.keys(refs))ref(id);
returnResult(records);
`
js=js.replaceAll("$('#search').onclick=()=>",tester+"$('#search').onclick=()=>").replaceAll("window.addEventListener('hashchange',route);route();","")
vm.runInNewContext(js,{URLSearchParams,URL,location:new URL("https://nha6ki.github.io/demos/nekologia/?lang="+lang+'#home'),localStorage:{setItem(){}},document:{getElementById:id=>el('#'+id),documentElement:{},querySelector:el,querySelectorAll(){return []},addEventListener(){}},history:{},window:{addEventListener(){}},returnResult(records){console.log(lang,records.length,records.reduce((n,x)=>n+x[4],0));results[lang]=records}})
}
const assert=require('node:assert/strict');
assert.equal(results.ja.length,59);
assert.equal(results.ja.reduce((n,row)=>n+row[1].length,0),125);
assert.equal(results.ja.reduce((n,row)=>n+row[2],0),274);
assert.deepEqual(JSON.parse(JSON.stringify(results.en)),JSON.parse(JSON.stringify(results.ja)));
console.log('Article IDs, question IDs, section counts, calculation counts and comparison counts agree.');

const getData=id=>JSON.parse(page.split('id="'+id+'"')[1].split('</script>')[0].replace(/^[^>]*>/,''));
const ja=getData('data'),en=getData('fullEnglish');
for(const data of [ja,en]){
 assert.equal(Object.keys(data.refs).length,317);
 assert.equal(new Set(data.items.flatMap(x=>x.claims.map(t=>t.id))).size,125);
 const added=data.items.filter(x=>x.stage58);
 assert.equal(added.length,5);
 for(const x of added){
  const graph=data.analysis.stage58[x.code];
  assert.equal(graph[1].length,x.rechecked60?4:x.rechecked59?3:2);
  const ids=new Set([...x.leadRefs,...x.audit.refs,...x.sections.flatMap(v=>v.refs),...x.calcs.flatMap(v=>v.refs)]);
  x.claims.forEach((q,i)=>{
   assert.equal(graph[5][i].claim38,q.id);
   assert.ok(q.core.includes(graph[4][i]));
   assert.ok(q.core.every(k=>q.refs.includes(k)));
   assert.equal(q.plots53[0].href,'#'+x.key+'/compare?case='+i);
   for(const key of [...q.refs,...q.replication.refs]) ids.add(key);
  })
  for(const key of ids){
   assert.equal(ja.refs[key].parent,x.code);
   assert.ok(data.refs[key].loc&&data.refs[key].access&&Object.keys(data.refs[key].bias).length>=2);
  }
  assert.deepEqual([...ids].sort(),Object.keys(ja.refs).filter(k=>ja.refs[k].parent===x.code).sort());
 }
}
for(const cat of ['からだ','進化と生態']){
 const rows=ja.items.filter(x=>x.cat===cat);
 assert.equal(rows.length,5);
 assert.equal(rows.flatMap(x=>x.claims).length,10);
}
assert.equal((10**0.74).toFixed(2),'5.50');
assert.equal((981/2084*100).toFixed(2),'47.07');
assert.equal(5835+1124+43+10,7012);
assert.equal(5435+961+36+8,6440);
assert.equal(5835-1124,4711);
assert.equal((5835/7013*100).toFixed(2),'83.20');
console.log('Stage 58: bilingual questions, evidence records, comparisons and arithmetic checked.');

for(const data of [ja,en]){
 const revised=data.items.filter(x=>x.rechecked59);
 assert.equal(revised.length,3);
 for(const x of revised){
  const graph=data.analysis.stage58[x.code],tab=graph[5][2];
  const c=x.claims.find(v=>v.id===tab.claim38);
  assert.ok(c.refs.includes(graph[4][2]));
  assert.equal(c.plots53[1].href,'#'+x.key+'/compare?case=2');
  assert.ok(x.calcs[tab.calc53].refs.includes(graph[4][2]));
  assert.ok(x.audit.refs.includes(graph[4][2]));
  for(const record of results[data===ja?'ja':'en'].filter(z=>z[0]===x.key))
   x.calcs.forEach((v,k)=>assert.ok(record[5].includes('calc53-'+k)));
 }
}
const ratios=[5.59e-6/9.72e-7,6.94e-6/1.30e-6];
assert.deepEqual(ratios.map(r=>r.toFixed(2)),['5.75','5.34']);
assert.equal(Math.sqrt(ratios[0]*ratios[1]).toFixed(2),'5.54');
assert.equal(18-98,-80);
assert.equal(925-46-4-3,872);
assert.equal(928-46-4-3,875);
console.log('Stage 59: evidence links, calculation targets and revised arithmetic checked.');

for(const data of [ja,en]){
 const current=data.items.filter(x=>x.rechecked60);
 assert.deepEqual(current.map(x=>x.code),['O04','O05']);
 for(const x of current){
  const g=data.analysis.stage58[x.code];
  for(const [i,tab] of g[5].entries()){
   const c=x.claims.find(v=>v.id===tab.claim38);
   assert.ok(c.refs.includes(g[4][i]));
   assert.ok(c.plots53.some(p=>p.href==='#'+x.key+'/compare?case='+i));
   assert.equal(tab.calc53,i);
   assert.ok(x.calcs[i].refs.includes(g[4][i]));
   assert.ok(data.refs[g[4][i]].loc===tab.loc);
  }
  assert.ok(x.audit.refs.includes(g[4][2]));
  for(const record of results[data===ja?'ja':'en'].filter(z=>z[0]===x.key))
   x.calcs.forEach((v,k)=>assert.ok(record[5].includes('calc53-'+k)));
 }
}
assert.equal(7.5+88,95.5);
assert.equal(981+463+431+119+57+11+9+5+4+3+1,2084);
assert.equal(906+422+396+42,1766);
assert.equal(9852-3391,6461);
assert.equal(7837+2809+549+342,11537);
assert.equal(33+6+49,90-2);
assert.equal((5835/7012*100).toFixed(2),'83.21');
console.log('Stage 60: bilingual records, comparisons and arithmetic checked.');

const stage61 = [
 ['dimvision', ['Z571a','Z571a'], [0,0], ['5.75','5.34']],
 ['outdoorrange', ['Z572a','Z572c'], [0,1], ['50','79','884','89','2 km']],
 ['sweettaste', ['Z573a','Z573b'], [0,1], ['T1R2','T1R3']],
 ['quanhucun', ['Z574b','Z574c'], [0,1], ['FS12','FS18','618','970','772','883']],
 ['preyrichness', ['Z575a','Z575b'], [0,0], ['981','2,084','5,835','1,124','467','475','2.4']]
];
const getObject=name=>JSON.parse(page.split('const '+name+'=')[1].split(', enLinks=')[0].split('\n')[0].trim().replace(/;$/,''));
const cards=getObject('covers40'), localized=getObject('enData');
for (const [key,core,hold,terms] of stage61){
 const article=ja.items.find(x=>x.key===key);
 assert.equal(article.headline,article.title);
 const card=cards[key], [head,desc,labels,qa]=localized[key];
 assert.ok(head && desc && card.includes('aria-label='));
 assert.equal(labels.length,card.match(/<text /g).length);
 assert.ok(labels.every(v=>v && !/[ぁ-んァ-ヶ一-龥]/.test(v)));
 assert.deepEqual(article.claims.map(c=>c.decision),hold.map(h=>h?'判断保留':'条件付き支持'));
 const snapshots=[];
 for(const lang of [ja,en]){
  const item=lang.items.find(x=>x.key===key);
  const g=lang.analysis.stage58[item.code];
  const combined=JSON.stringify([item,g]);
  for(const term of terms)assert.ok(combined.includes(term),key+' missing '+term);
  assert.ok(item.labels53.length===2 && item.lead && item.boundary);
  snapshots.push(JSON.stringify([item.leadRefs,item.claims.map(c=>[c.id,c.core,c.refs,c.plots53.map(p=>p.href)]),item.calcs.map(c=>c.refs),item.sections.map(s=>s.refs),g[4],g[5].map(t=>[t.claim38,t.more53,t.calc53])]));
  item.claims.forEach((claim,i)=>{
   assert.ok(qa[claim.id].every(v=>v.length>0));
   assert.ok(item.leadRefs.includes(core[i]) && claim.core.includes(core[i]));
   for(const [idx,detail] of g[5].entries()){
    if(detail.claim38!==claim.id)continue;
    assert.ok(claim.plots53.some(p=>p.href==='#'+key+'/compare?case='+idx));
    assert.equal(detail.loc,lang.refs[g[4][idx]].loc);
    assert.ok(item.calcs[detail.calc53].refs.includes(g[4][idx]));
    for(const id of [g[4][idx],...detail.more53])assert.ok(claim.refs.includes(id));
   }
  });
 }
 assert.equal(snapshots[0],snapshots[1],key+' translation reference mismatch');
}
assert.equal(ja.items.filter(x=>x.stage58).flatMap(x=>x.claims).length,10);
assert.equal(results.en.reduce((n,x)=>n+x[4],0),245);
assert.equal(14+7+1,22);
assert.equal(3+11,14);
assert.ok(618<=706 && 728<772 && 883<=970);
assert.equal(5835-(1124+1),4710);
assert.equal(98-18,80);
console.log('Stage 61: bilingual summaries, labels, ten verdicts, sources and all 17 comparisons checked.');
