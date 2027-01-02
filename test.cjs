const fs=require('fs'),vm=require('vm');
const page=fs.readFileSync(__dirname+'/index.html','utf8');
const results={};
for(const lang of ['ja','en']){
const load=id=>page.split('id="'+id+'"')[1].split('</script>')[0].replace(/^[^>]*>/,'');
const state={};
function el(k){if(['#spot .primary','#miss0','#split36','#lookup'].includes(k))return null;return state[k]??={id:k,style:{},value:'0',innerHTML:'',dataset:{},querySelector:el,querySelectorAll(){return []},append(){},setAttribute(){},removeAttribute(){},getAttribute(){return ''},addEventListener(){},before(){},prepend(){},focus(){},scrollIntoView(){},getBoundingClientRect(){return {height:300,top:200}},classList:{toggle(){},contains(){return false}}}}
el('#digitStyles').textContent=page.split('id="digitStyles">')[1].split('</style>')[0];
el('#data').textContent=load('data');el('#fullEnglish').textContent=load('fullEnglish');
let js="'use strict';"+page.split("<script>'use strict';")[1].split('</script>')[0];
const tester=`
readingLayout=()=>{};
const credits=about().split('id="credits"')[1]?.split('</section>')[0];
for(const fragment of [english?'Credits and licenses':'クレジットとライセンス','Haruki Niwa','href="#references"','Inter 4.001','SIL OPEN FONT LICENSE Version 1.1','OTHER DEALINGS IN THE FONT SOFTWARE.']){
 if(!credits?.includes(fragment))throw Error('Missing credit or license: '+fragment);
}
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
assert.equal(results.ja.length,74);
assert.equal(results.ja.reduce((n,row)=>n+row[1].length,0),155);
assert.equal(results.ja.reduce((n,row)=>n+row[2],0),334);
assert.deepEqual(JSON.parse(JSON.stringify(results.en)),JSON.parse(JSON.stringify(results.ja)));
console.log('Article IDs, question IDs, section counts, calculation counts and comparison counts agree.');

const getData=id=>JSON.parse(page.split('id="'+id+'"')[1].split('</script>')[0].replace(/^[^>]*>/,''));
const ja=getData('data'),en=getData('fullEnglish');
for(const data of [ja,en]){
 assert.equal(Object.keys(data.refs).length,378);
 assert.equal(new Set(data.items.flatMap(x=>x.claims.map(t=>t.id))).size,155);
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
assert.equal(results.en.reduce((n,x)=>n+x[4],0),305);
assert.equal(14+7+1,22);
assert.equal(3+11,14);
assert.ok(618<=706 && 728<772 && 883<=970);
assert.equal(5835-(1124+1),4710);
assert.equal(98-18,80);
console.log('Stage 61: bilingual summaries, labels, ten verdicts, sources and all 17 comparisons checked.');

for (const d of [ja,en]) {
 assert.equal(new Set(d.items.map(x=>x.key)).size,74);
 assert.equal(new Set(d.items.map(x=>x.code)).size,74);
 const news=d.items.filter(x=>x.stage63);
 assert.equal(news.length,5);
 for (const [n,x] of news.entries()){
 const graph=d.analysis.stage63[x.code];
 const count={P01:3,P02:4,P03:5,P04:3,P05:4}[x.code]||2;assert.equal(graph[1].length,count);assert.equal(x.calcs.length,count);
 const tags=results[d===ja?'ja':'en'].find(t=>t[0]===x.key)[5];
 assert.equal(localized[x.key][2].length,cards[x.key].match(/<text /g).length);
 for (const [i,c] of x.claims.entries()){
 const r=graph[4][i],meta=graph[5][i];
 assert.equal(graph[3][i].length,6);assert.ok(tags.includes('calc53-'+i));
 assert.equal(c.id,meta.claim38);assert.equal(meta.calc53,i);
 assert.equal(c.plots53[0].href,'#'+x.key+'/compare?case='+i);
 assert.ok(c.core.includes(r)&&x.calcs[i].refs.includes(r));
 assert.equal(meta.loc,d.refs[r].loc);
 assert.ok(localized[x.key][3][c.id].every(Boolean));
 if(d===ja)assert.equal(c.decision,i&&[0,3,4].includes(n)?'判断保留':'条件付き支持');
 else assert.equal(JSON.stringify(ja.items.find(y=>y.code===x.code).claims[i].refs),JSON.stringify(c.refs));
 for(const id of [...c.refs,...x.audit.refs,...x.leadRefs,...x.sections[i].refs,...c.replication.refs,...meta.more53]){
 assert.equal(ja.refs[id].parent,x.code);assert.ok(d.refs[id].access&&d.refs[id].loc&&Object.keys(d.refs[id].bias).length>=2)}
 }
 }
}
function wilson(x,n){
 const p=x/n,z=1.95996398454,k=z*z/n;
 return [-1,1].map(i=>((p+k/2+i*z*Math.sqrt((p*(1-p)+k/4)/n))/(1+k)*100).toFixed(1))
}
assert.deepEqual(wilson(35,84),['31.7','52.3']);
assert.deepEqual(wilson(37,174),['15.8','27.9']);
assert.doesNotMatch(en.refs.T6311.title+en.refs.T6311.journal,/[一-龥ぁ-ん]/);
assert.equal((35/(115-31)*100).toFixed(1),'41.7');assert.equal(35+4+45,84);
assert.equal(174-37,137);assert.equal(1.3-0.3,1);
assert.equal((78.9-36).toFixed(1),'42.9');assert.equal((2.50-3.73).toFixed(2),'-1.23');
assert.equal(15+14+18+32+18+16,113);assert.equal(31+42+73+88+84,318);
assert.equal(56*2,112);assert.equal(240+122,362);
console.log('Stage 63: bilingual dental reviews, ten verdicts, citations, comparison routes and arithmetic checked.');

for(const d of [ja,en]){
 const revised=d.items.filter(x=>x.rechecked64);
 assert.deepEqual(revised.map(x=>x.code),['P01','P02','P04']);
 for(const x of revised){
  const g=d.analysis.stage63[x.code],anchors=results[d===ja?'ja':'en'].find(r=>r[0]===x.key)[5];
  const ids=new Set([...x.leadRefs,...x.audit.refs,...x.sections.flatMap(w=>w.refs),...x.calcs.flatMap(w=>w.refs),...x.claims.flatMap(c=>c.refs)]);
  for(const id of ids){assert.ok(d.refs[id].loc);assert.equal(ja.refs[id].parent,x.code)}
  for(const [i,v] of g[5].entries()){
   let q=x.claims.find(q=>q.id===v.claim38);
   assert.equal(v.calc53,i);assert.ok(anchors.includes('calc53-'+i));
   assert.ok(q.plots53.some(p=>p.href==='#'+x.key+'/compare?case='+i));
   assert.equal(v.loc,d.refs[g[4][i]].loc);assert.ok(x.calcs[i].refs.includes(g[4][i]));
   for(const k of [g[4][i],...v.more53])assert.ok(q.refs.includes(k));
  }
  const other=d===ja?en:ja,match=other.items.find(v=>v.key===x.key);
  assert.deepEqual(x.claims.map(v=>[v.id,v.refs,v.core,v.plots53.map(p=>p.href)]),match.claims.map(v=>[v.id,v.refs,v.core,v.plots53.map(p=>p.href)]));
  assert.deepEqual(g[4],other.analysis.stage63[x.code][4]);
  for(const val of {P01:['0.89','1.00','0.11','0.28','0.06'],P02:['39.68','11.45','63.6','94.9','0.0013','17-Rech-1890'],P04:['72','56','52.3','53.5']}[x.code])assert.ok(JSON.stringify(x).includes(val),x.code+" missing "+val);
 }
}
assert.equal((39.6786/Math.sqrt(12)).toFixed(1),'11.5');
assert.equal((63.6167-94.9083).toFixed(1),'-31.3');
assert.equal(22+11+11+9,53);
assert.equal((23/53*100).toFixed(1),'43.4');
assert.equal((0.89-1).toFixed(2),'-0.11');
console.log('Stage 64: cross-study links, bilingual records, chart anchors and reported values checked.');
for(const d of [ja,en]){
 const revised=d.items.filter(x=>x.rechecked65);
 assert.deepEqual(revised.map(x=>x.code),['P03','P05']);
 for(const x of revised){
  const g=d.analysis.stage63[x.code],anchors=results[d===ja?'ja':'en'].find(r=>r[0]===x.key)[5];
  const ids=new Set([...x.leadRefs,...x.audit.refs,...x.sections.flatMap(w=>w.refs),...x.calcs.flatMap(w=>w.refs),...x.claims.flatMap(c=>c.refs)]);
  for(const id of ids){assert.ok(d.refs[id].loc);assert.equal(ja.refs[id].parent,x.code)}
  for(const [i,v] of g[5].entries()){
   let q=x.claims.find(q=>q.id===v.claim38);
   assert.equal(v.calc53,i);assert.ok(anchors.includes('calc53-'+i));
   assert.ok(q.plots53.some(p=>p.href==='#'+x.key+'/compare?case='+i));
   assert.equal(v.loc,d.refs[g[4][i]].loc);assert.ok(x.calcs[i].refs.includes(g[4][i]));
   for(const k of [g[4][i],...v.more53])assert.ok(q.refs.includes(k));
  }
  const other=d===ja?en:ja,match=other.items.find(v=>v.key===x.key);
  assert.deepEqual(x.claims.map(v=>[v.id,v.refs,v.core,v.plots53.map(p=>p.href)]),match.claims.map(v=>[v.id,v.refs,v.core,v.plots53.map(p=>p.href)]));
  assert.deepEqual(g[4],other.analysis.stage63[x.code][4]);

  const values=x.code==='P03'?['32.2','41.7','78.9','79.0','56.7','63.9','73','13','64','42','55']:['81.2','240','35.3','34.6','36.5','113','51','33','69','19'];
  for(const v of values)assert.ok(JSON.stringify(x).includes(v));
  assert.deepEqual(g[5].map(v=>v.claim38),g[5].map((_,i)=>x.claims[i===0||i===2?0:1].id));
  for(const k of Object.keys(ja.refs).filter(k=>k.startsWith('T65')&&ja.refs[k].parent===x.code)){
   assert.ok(ids.has(k));assert.ok(Object.keys(d.refs[k].bias).length>=2);
   assert.ok(Object.values(ja.refs[k].links).every(h=>h.startsWith('https://')));
  }
 }
}
const pct65=(v,n)=>(100*v/n).toFixed(1);
assert.equal(37+62+16,115);assert.equal(pct65(37,115),'32.2');
for(const [female,male,expected,n] of [
 [[11,31,7,1832],[40,42,6,1899],[51,73,13,3731],3868],
 [[10,24,7,1832],[39,40,6,1899],[49,64,13,3731],3857]]){
 assert.deepEqual(female.map((v,i)=>v+male[i]),expected);
 assert.equal(expected.reduce((a,b)=>a+b,0),n);
}
assert.equal(pct65(97-42,97),'56.7');assert.equal(pct65(19+21+22,97),'63.9');
assert.equal(462-55,192+215);assert.equal(pct65(15,113),'13.3');
assert.equal(18+9+8+6+5+3+2,51);
assert.deepEqual([pct65(18,51),pct65(18,52),pct65(19,52)],['35.3','34.6','36.5']);
assert.deepEqual([36+35-52,Math.min(36,35)],[19,35]);
assert.equal(pct65(240,318),'75.5');assert.notEqual(pct65(240,318),'81.2');
console.log('Stage 65: paired sites, cohort counts, survey bounds, reference links and bilingual navigation passed.');

// Stage 66. Keep the unit, source, question and calculation aligned across languages.
const dental66={
 P01:['T6300 T6301 T6400',[[5,100],[2.50,3.73],[0.89,1]], [1,2]],
 P02:['T6302 T6303 T6402 T6403',[[37,137],[0.3,1.3],[94.9,63.6],[23,23]], [2,3]],
 P03:['T6304 T6305 T6304 T6305 T6503',[[35,4,45],[36,78.9],[37,62,16],[73,13],[55,42]], [2,3,4]],
 P04:['T6306 T6307 T6401',[[56,56],[3,1],[6,72]], [0,1,2]],
 P05:['T6308 T6311 T6506 T6506',[[15,98],[240,122],[18,33],[36,35]], [1,2,3]]
};
assert.equal(Object.values(ja.refs).filter(r=>Object.hasOwn(dental66,r.parent)).length,26);
for(const d of [ja,en]){
 const rows=d.items.filter(x=>x.audit66);
 assert.deepEqual(rows.map(x=>x.code),Object.keys(dental66));
 assert.equal(rows.flatMap(x=>x.calcs).length,19);
 for(const x of rows){
  const [sources,values,related]=dental66[x.code],g=d.analysis.stage63[x.code];
  assert.deepEqual(g[4],sources.split(' '));
  assert.deepEqual(x.labels53,x.claims.map(c=>c.label));
  assert.equal(x.claims.length,2);
  assert.equal(x.claims.flatMap(c=>c.plots53).length,values.length);
  for(const c of x.claims){
   for(const id of c.core)assert.ok(x.leadRefs.includes(id));
   if(d===en)assert.equal(localized[x.key][3][c.id][1],c.synthesis);
  }
  for(const [i,m] of g[5].entries()){
   const row=g[3][i],q=x.claims.find(c=>c.id===m.claim38);
   const plot=q.plots53.find(p=>p.href==='#'+x.key+'/compare?case='+i);
   assert.equal(plot.name,g[1][i]);
   assert.equal(m.calc53,i);
   assert.equal(!!m.route43,related.includes(i));
   assert.equal(m.loc,d.refs[g[4][i]].loc);
   // Only the calculation for trial duration discusses the secondary report of sample size.
   const secondary=x.code==='P04'&&i===0?['T6310']:[];
   assert.deepEqual([g[4][i],...m.more53,...secondary],x.calcs[i].refs);
   assert.deepEqual([row[2],row[4],...m.extra.slice(1)].map(v=>parseFloat(v)),values[i]);
  }
 }
}
assert.equal(35+4+45,84);assert.equal(37+137,174);assert.equal(pct65(15,113),'13.3');
assert.equal(pct65(240,318),'75.5');assert.equal(36+35-52,19);
console.log('Stage 66 passed in both languages: 5 articles, 10 questions, 19 comparisons, 26 source records.');

const wet68=['wetwater','wetkidney','wetcystitis','wetweight','wetmix'];
const verdicts68=[0,0,1,1,0,1,0,1,0,0];
for(const d of [ja,en]){
 const wet=d.items.filter(x=>x.stage68);
 assert.deepEqual(wet.map(x=>x.key),wet68);
 for(const [i,x] of wet.entries()){
  const g=d.analysis.stage68[x.code];
  assert.equal(g[1].length,x.code==="Q01"?5:4);
  assert.equal(x.calcs.length,x.code==="Q01"?5:4);
  assert.equal(x.claims.length,2);
  assert.equal(localized[x.key][2].length,3);
  assert.equal(cards[x.key].match(/<text /g).length,3);
  const other=(d===en?ja:en).items.find(t=>t.code===x.code);
  assert.deepEqual(x.leadRefs,other.leadRefs);
  for(const k of x.leadRefs){assert.ok(d.refs[k].access && d.refs[k].loc && Object.keys(d.refs[k].bias).length>=2)}
  for(const [j,c] of x.claims.entries()){
   assert.equal(c.id,'NKR-q0'+(i+1)+'-0'+(j+1));
   assert.equal(g[5][j].claim38,c.id);
   assert.equal(g[5][j].calc53,j);
   assert.equal(g[5][j].loc,d.refs[g[4][j]].loc);
   assert.equal(x.labels53[j],c.label);
   assert.equal(c.plots53[0].href,'#'+x.key+'/compare?case='+j);
   assert.ok(c.core.includes(g[4][j]));
   assert.deepEqual(c.refs,other.claims[j].refs);
   assert.equal(g[5][j].extra.length,i===0||j===1&&i>=3?2:0);
   assert.equal(!!g[5][j].route43,!!verdicts68[i*2+j]);
   if(d===ja)assert.equal(c.decision,verdicts68[i*2+j]?'判断保留':'条件付き支持');
   else assert.equal(localized[x.key][3][c.id][1],c.synthesis);
   assert.deepEqual([g[4][j],...g[5][j].more53].sort(),[...x.calcs[j].refs].sort());
  }
 }
}
const rounded68=(n,d=1)=>Number(n.toFixed(d));
assert.equal(rounded68(43.3-62.1),-18.8);
assert.equal(rounded68(179.3-65.9),113.4);
function choose68(n,k){let c=1;for(let i=1;i<=k;i++)c=c*(n-i+1)/i;return c}
const mass68=Array.from({length:14},(_,k)=>choose68(13,k)*choose68(33,18-k)/choose68(46,18));
assert.equal(rounded68(mass68.filter(p=>p<=mass68[2]).reduce((n,p)=>n+p,0),4),0.0493);
assert.equal(rounded68(206.73-193.55,2),13.18);
assert.equal(rounded68(19*6/(23*80),3),0.062);
assert.equal(rounded68(100*(2/18-11/28)),-28.2);
assert.equal(rounded68(100*(8/24-11/30)),-3.3);
assert.equal(rounded68(100*(2/24-13/30)),-35);
assert.equal(rounded68((1053-1413.8)/4.184),-86.2);
assert.equal(rounded68(19000/265),71.7);
assert.equal(rounded68(222.6-138.1),84.5);
assert.equal(rounded68(263.7+182.6),446.3);
console.log('Stage 68: 69 articles, 145 questions, 360 references, 314 calculations and 285 comparisons in each language.');

const checks69={Q02:[24,24,408,424],Q03:[11.1,10.7,7,6],Q05:[446.3,445.2,156.2,139.2]};
for(const d of [ja,en]){
 const articles=d.items.filter(x=>x.rechecked69);
 assert.deepEqual(articles.map(x=>x.code),Object.keys(checks69));
 for(const x of articles){
  const g=d.analysis.stage68[x.code];
  assert.deepEqual(g[3].slice(2).flatMap(row=>[parseFloat(row[2]),parseFloat(row[4])]),checks69[x.code]);
  assert.equal(x.claims.flatMap(c=>c.plots53).length,4);
  for(const i of [2,3]){
   const m=g[5][i], r=g[4][i], c=x.claims.find(c=>c.id===m.claim38);
   assert.equal(m.calc53,i);
   assert.equal(m.loc,d.refs[r].loc);
   assert.ok(c.plots53.some(t=>t.href==='#'+x.key+'/compare?case='+i&&t.name===g[1][i]));
   assert.deepEqual([r,...m.more53],x.calcs[i].refs);
   for(const k of x.calcs[i].refs)assert.ok(c.refs.includes(k)&&x.leadRefs.includes(k));
  }
 }
}
assert.equal(261+19+128,408);assert.equal(280+19+125,424);
assert.equal(2460-408-424,1628);
assert.equal(rounded68(100*(2/18-3/28)),0.4);
assert.equal(rounded68(100*(1/18-11/28)),-33.7);
assert.equal(rounded68(100*(2/18-10/28)),-24.6);
assert.equal(rounded68(263.7+182.6-2*222.6),1.1);
assert.equal(rounded68(182.6*800/935),156.2);
assert.equal(rounded68(139.2-52.4),86.8);
console.log('Stage 69 passed in both languages. Three articles and six new comparisons checked.');

const checks70={Q01:[22.41,1.87,22.98,50.81,49.43,51.92],Q04:[1505,1518,2.7,2.1]};
for(const d of [ja,en]){
 const articles=d.items.filter(x=>x.rechecked70);
 assert.deepEqual(articles.map(x=>x.code),Object.keys(checks70));
 for(const x of articles){
  const g=d.analysis.stage68[x.code];
  assert.deepEqual(g[3].slice(2).flatMap(row=>[2,4].map(i=>Number(row[i].replace(',','')))),checks70[x.code]);
  assert.equal(x.claims.flatMap(c=>c.plots53).length,x.calcs.length);
  for(const [i,m] of g[5].entries()){
   const r=g[4][i], c=x.claims.find(c=>c.id===m.claim38);
   assert.equal(m.calc53,i);
   assert.equal(m.loc,d.refs[r].loc);
   assert.ok(c.plots53.some(t=>t.href==='#'+x.key+'/compare?case='+i&&t.name===g[1][i]));
   assert.deepEqual([r,...m.more53],x.calcs[i].refs);
   for(const k of x.calcs[i].refs)assert.ok(c.refs.includes(k)&&x.leadRefs.includes(k));
   if(i>=2)assert.equal(c.id,x.claims[i===2?0:1].id);
  }
 }
}
assert.equal(rounded68((1505-1518)/4.184),-3.1);
assert.equal(rounded68((51.92*9-71.84)/8,2),49.43);
console.log('Stage 70 passed. Two bilingual articles and five new comparisons checked.');

const audit71={
 Q01:['W322 W322 W2 W2 W2', [1,2,1,2,2], [[62.1,52.4,43.3],[65.9,139.2,179.3],[22.41,1.87],[22.98,50.81],[49.43,51.92]]],
 Q02:['T6801 T6802 T6900 T6902',[1,2,1,2], [[1,1.30],['19/99','23/29'],[24,24],['408/1230','424/1230']]],
 Q03:['W7 T6803 T6803 W7',[1,2,1,2],[['2/18','11/28'],['6/24','2/30'],[11.1,10.7],[7,6]]],
 Q04:['T6805 T6806 RW T7003',[1,2,1,2],[[252,338],[193.55,221,206.73],[1505,1518],[2.7,2.1]]],
 Q05:['T6807 W322 W322 W322',[1,2,2,2],[[71.7,87],[262.6,222.6,138.1],[446.3,445.2],[156.2,139.2]]]
};
const num71=s=>String(s).replaceAll(',','').match(/[0-9]+(?:[.][0-9]+)?(?:[/][0-9]+)?/g)||[];
const val71=s=>{const v=num71(s)[0];return v.includes('/')?v:Number(v)};
for(const d of [ja,en]){
 const items=d.items.filter(x=>x.audit71);
 assert.deepEqual(items.map(x=>x.code),Object.keys(audit71));
 assert.equal(items.flatMap(x=>x.claims).length,10);
 assert.equal(items.flatMap(x=>x.calcs).length,21);
 assert.equal(new Set(items.flatMap(x=>x.leadRefs)).size,22);
 for(const x of items){
  const [sources,links,nums]=audit71[x.code],g=d.analysis.stage68[x.code];
  assert.deepEqual(g[4],sources.split(' '));
  assert.deepEqual(g[1].slice(0,2),x.labels53);
  for(const [i,c] of x.claims.entries()){
   assert.ok(c.audit71);
   assert.equal(c.id,'NKR-'+x.code.toLowerCase()+'-0'+(i+1));
   if(d===en)assert.equal(localized[x.key][3][c.id][1],c.synthesis);
  }
  for(const [i,row] of g[3].entries()){
   const z=g[5][i],t=x.claims[links[i]-1];
   assert.equal(z.claim38,t.id);
   assert.equal(z.calc53,i);
   assert.equal(z.loc,d.refs[g[4][i]].loc);
   assert.ok(t.plots53.some(p=>p.name===g[1][i]&&p.href==='#'+x.key+'/compare?case='+i));
   assert.deepEqual([g[4][i],...z.more53],x.calcs[i].refs);
   assert.deepEqual([row[2],row[4],...z.extra.slice(1)].map(val71),nums[i]);
  }
  for(const el of [...x.sections,...x.calcs,...x.claims,x.audit])for(const k of el.refs)assert.ok(x.leadRefs.includes(k)&&d.refs[k].loc);
 }
}
assert.equal(343-148,195);assert.equal(9+3+14+32+30+59,147);
assert.equal(34-2-1,31);assert.deepEqual([0+2,2+9,3],[2,11,3]);
assert.equal(rounded68(190*3.03*100/(190*3.03+75*16.33)),32);
const reported71=s=>(s.match(/[0-9]+(?:[.][0-9]+)?/g)||[]).filter(v=>v.includes('.')||Number(v)>15).map(Number).sort((a,b)=>a-b);
for(const x of ja.items.filter(t=>t.audit71)){
 const y=en.items.find(t=>t.key===x.key);
 const pair=(a,b)=>{assert.equal(a.length,b.length);return a.map((z,i)=>[z,b[i]])};
 for(const [a,b] of [[x,y],[x.audit,y.audit],...pair(x.sections,y.sections),...pair(x.claims,y.claims),...pair(x.calcs,y.calcs)]){
  if(a.refs)assert.deepEqual(a.refs,b.refs);
  for(const k of ['lead','boundary','text','result','synthesis','precision','review23','publication_bias','alternative']){
   if(a[k])assert.deepEqual(reported71(a[k]),reported71(b[k]),x.key+' '+k);
  }
 }
}
console.log('Stage 71 passed in both languages: 10 question routes, 21 comparisons, 22 distinct records.');

const bshKeys=['britishheart','britishpkd','britishweight','britishcontact','britishlife'];
for (const d of [ja,en]){
 const bsh=d.items.filter(x=>x.stage73);
 assert.deepEqual(bsh.map(x=>x.key),bshKeys);
 assert.equal(new Set(bsh.flatMap(x=>x.leadRefs)).size,18);
 for(const [i,x] of bsh.entries()){
  const g=d.analysis.stage73[x.code];
  assert.equal(g[3].length,[4,4,4,4,4][i]);assert.equal(x.claims.length,2);
  assert.equal(cards[x.key].match(/<text /g).length,3);
  assert.equal(localized[x.key][2].length,3);
  for(const id of x.leadRefs){const r=d.refs[id];assert.ok(r.access&&r.loc&&r.disclosure&&r.observation&&Object.keys(r.bias).length===2)}
  for(const [j,c] of x.claims.entries()){
   assert.equal(c.id,'NKR-r0'+(i+1)+'-0'+(j+1));
   assert.deepEqual([g[4][j],...g[5][j].more53],x.calcs[j].refs);
   assert.equal(g[5][j].claim38,c.id);assert.equal(g[5][j].calc53,j);
   assert.equal(c.plots53[0].href,'#'+x.key+'/compare?case='+j);
   if(d===ja)assert.equal(c.decision,j?'判断保留':i===2?'定義・計算の確認':'条件付き支持');
   assert.deepEqual(g[3][j].filter((_,k)=>k===2||k===4),[['20.0%','2.3%'],['28/329','81/180'],['0.99%','1.05%'],['7/9','2/9'],['810','1,519'],['65.4%','47.2%'],['0.338','0.732'],['4,316','108'],['5.8','16.3'],['11.8','9.58']][i*2+j]);
  }
 }
}
assert.equal(((23/115-5/214)*100).toFixed(1),'17.7');
assert.equal(((17/26-331/701)*100).toFixed(1),'18.2');
assert.equal((100*(16+14+10+14)/(1613+1771+1764+1329)).toFixed(3),'0.834');
for(const d of [ja,en]){
 const articles=d.items.filter(x=>x.rechecked74);
 assert.deepEqual(articles.map(x=>x.key),bshKeys.slice(0,3));
 for(const [i,x] of articles.entries()){
  const g=d.analysis.stage73[x.code],r='T740'+i;
  assert.equal(x.labels53.length,2);
  assert.equal(g[1].length,x.calcs.length);
  assert.equal(g[3].length,x.calcs.length);
  for(let j=2;j<(i===0?4:3);j++){
   const c=x.claims[j===3?0:1];
   assert.equal(g[4][j],r);
   assert.equal(g[5][j].calc53,j);
   assert.equal(g[5][j].claim38,c.id);
   assert.ok(c.core.includes(r)&&c.refs.includes(r)&&(x.audit.refs.includes(r)||x.sections.some(s=>s.refs.includes(r))));
   assert.deepEqual(x.calcs[j].refs,[r]);
   assert.ok(c.plots53.some(p=>p.href==='#'+x.key+'/compare?case='+j));
   assert.deepEqual([g[3][j][2],g[3][j][4]],[['6/87','13/87'],['255/300','45/300'],['5.92','5.52'],['21.4%','0%']][j===3?3:i]);
  }
 }
 assert.match(articles[0].audit.text,/77/);assert.match(articles[0].audit.result,/79/);
 assert.match(articles[1].calcs[2].text,/48\/62/);
 assert.match(articles[2].sections.at(-1).text,/2,540/);
}
assert.equal(3+6+19+1+57+1,87);assert.equal(12+1-6,7);
assert.equal(56+21+3+6+18,79+7+18);assert.notEqual(56+21,79);
assert.equal(313-3-10,255+9+2+34);assert.equal(48+6+8,62);
assert.equal((5.92-5.52).toFixed(2),'0.40');assert.equal((5.92-6.27).toFixed(2),'-0.35');
assert.notEqual(1189+1351,1947);
for (const d of [ja,en]){
 const updates=d.items.filter(x=>x.rechecked75);
 assert.deepEqual(updates.map(x=>x.key),bshKeys.slice(3));
 for(const [i,x] of updates.entries()){
  const g=d.analysis.stage73[x.code];
  assert.equal(x.labels53.length,2);
  assert.equal(g[1].length,4);
  assert.equal(x.calcs.length,4);
  for(const j of [2,3]){
   let claim=x.claims[i===0&&j===3?0:1];
   assert.equal(g[5][j].claim38,claim.id);
   assert.equal(g[5][j].calc53,j);
   assert.ok(claim.plots53.some(p=>p.href==='#'+x.key+'/compare?case='+j));
   assert.deepEqual([g[4][j],...g[5][j].more53],x.calcs[j].refs);
   assert.deepEqual(x.calcs[j].refs,[['T7307'],['T7306'],['T7503','T7502'],['T7501']][i*2+j-2]);
   assert.ok(x.calcs[j].refs.every(r=>claim.core.includes(r)&&claim.refs.includes(r)));
   assert.deepEqual([g[3][j][2],g[3][j][4]],[['0.83','0.73'],['17/18','16/18'],['14.2','14.1'],['72%','82%']][i*2+j-2]);
  }
 }
 assert.match(updates[0].calcs[2].text,/ICC\(1,1\)/);
 assert.match(updates[1].calcs[3].text,/46%|46％/);
}
assert.equal((14.1-14.2).toFixed(1),'-0.1');
assert.equal(82-72,10);assert.equal(54-46,8);
// Supplementary Tables S1 and S2, British Shorthair as numerator, FDR-adjusted p rounded to 7 decimal places
const contrasts75=[[[3,"ABY",0.1262,0.0002286],[20,"BEN",0.0995,0.0002286],[37,"BUR",0.233,0.0002286],[38,"CRX",0.096,0.0002286],[39,"DRX",0.191,0.0002286],[40,"EUR",0.426,0.0002286],[41,"HCS",0.338,0.0002286],[42,"KOR",0.097,0.0002286],[43,"MCO",0.363,0.0002286],[44,"NFO",0.441,0.0002286],[45,"ORI",0.198,0.0002286],[46,"PER",0.463,0.0002286],[47,"RAG",0.732,0.1220757],[48,"RUS",0.278,0.0002286],[49,"SBI",0.654,0.0359811],[50,"SIB",0.51,0.00064],[51,"TUV",0.173,0.0002286],[52,"other",0.325,0.0002286]],[[3,"ABY",3.663,0.0004811],[20,"BEN",2.849,0.0004811],[37,"BUR",3.212,0.0004811],[38,"CRX",3.425,0.0004811],[39,"DRX",4.597,0.0004811],[40,"EUR",1.517,0.0923726],[41,"HCS",2.814,0.0004811],[42,"KOR",5.65,0.0004811],[43,"MCO",3.497,0.0004811],[44,"NFO",2.13,0.0004811],[45,"ORI",4.03,0.0004811],[46,"PER",1.646,0.0332579],[47,"RAG",1.993,0.0015478],[48,"RUS",3.576,0.0004811],[49,"SBI",1.325,0.2084922],[50,"SIB",1.951,0.0018542],[51,"TUV",2.771,0.0004811],[52,"other",2.961,0.0004811]]];
for(const [i,rows] of contrasts75.entries()){
 assert.equal(rows.length,18);
 assert.ok(rows.every(([,name,or])=>i?or>1:or<1));
 assert.equal(rows.filter(([,name,or,p])=>p<0.05).length,17-i);
 assert.deepEqual(rows.filter(([,name,or,p])=>p>=0.05).map(row=>row[1]),i?['EUR','SBI']:['RAG']);
}
for(const d of [ja,en]){
 const review=d.items.filter(x=>x.audit76);
 assert.deepEqual(review.map(x=>x.key),bshKeys);
 for(const [i,x] of review.entries()){
  const g=d.analysis.stage73[x.code];
  assert.deepEqual(x.claims.map(c=>c.replication.refs),[[['T7300','T7400'],['T7300','T7301']],[['T7303'],['T7303']],[['T7304','T7310'],['T7305','T7304']],[['T7307'],['T7307','T7500']],[['T7308','T7309'],['T7501','T7502','T7503']]][i]);
  assert.equal(x.labels53.length,2);
  for(const arr of [x.calcs,g[1],g[3],g[4],g[5],x.claims.flatMap(c=>c.plots53)])assert.equal(arr.length,4);
  for(const [j,meta] of g[5].entries()){
   const c=x.claims.find(c=>c.id===meta.claim38);
   assert.equal(meta.calc53,j);
   const links=c.plots53.filter(p=>p.href==='#'+x.key+'/compare?case='+j);
   assert.equal(links.length,1);
   assert.equal(links[0].name,g[1][j]);
   assert.deepEqual(x.calcs[j].refs,[g[4][j],...meta.more53]);
   assert.ok(x.calcs[j].refs.every(id=>d.refs[id]&&c.refs.includes(id)));
  }
  if(i===1||i===2)assert.deepEqual([g[3][3][2],g[3][3][4]],i===1?['212/400','314/400']:['6–7','8–9']);
 }
 assert.equal(review[1].audit76calc,3);
 assert.match(review[1].calcs[3].text,/212/);
 assert.match(review[1].calcs[3].text,/314/);
 for(const n of ['5,935','4,778','1,157','1,072'])assert.ok((review[2].sections[1].text+review[2].calcs[1].text).includes(n),n);
 for(const n of ['90','87','12,012','4,009'])assert.ok(review[4].sections[0].text.includes(n),n);
}
assert.equal(10+88+114,212);assert.equal(212+102,314);assert.equal(314+82+4,400);
assert.equal(212/400*100,53);assert.equal(314/400*100,78.5);
assert.equal(33167+400+2+7,33576);
assert.equal((7/407*100).toFixed(2),'1.72');assert.equal((7/9*100).toFixed(1),'77.8');
assert.equal(5935-4778,1157);assert.equal(1157-14-71,1072);
assert.equal((108/4316*100).toFixed(2),'2.50');
// Independent-binomial intervals for the unadjusted differences only (Newcombe 1998).
function interval76(a,n,b,m){
 const z=1.959963984540054;
 function bounds(x,k){
  const p=x/k,d=1+z*z/k,c=(p+z*z/(2*k))/d,h=z*Math.sqrt(p*(1-p)/k+z*z/(4*k*k))/d;
  return [p,c-h,c+h];
 }
 const [p,l,u]=bounds(a,n),[q,r,s]=bounds(b,m);
 return [p-q-Math.hypot(p-l,s-q),p-q+Math.hypot(u-p,q-r)].map(x=>(100*x).toFixed(1));
}
assert.deepEqual(interval76(23,115,5,214),['10.7','26.0']);
assert.deepEqual(interval76(17,26,331,701),['-1.4','33.8']);
assert.ok(cards.britishlife.includes('M-105 0H-47 M58 0H105'));
assert.ok(cards.britishlife.includes('M13 -34V34'));
assert.deepEqual([0,5.8,11.8,16.3,21].map(y=>Math.round(y*10)-105),[-105,-47,13,58,105]);
console.log('Stage 76 passed for 74 articles, 155 questions, 334 calculation records, 305 comparisons and 378 references per language.');
