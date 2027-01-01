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
assert.equal(results.ja.length,54);
assert.equal(results.ja.reduce((n,row)=>n+row[1].length,0),115);
assert.equal(results.ja.reduce((n,row)=>n+row[2],0),251);
assert.deepEqual(JSON.parse(JSON.stringify(results.en)),JSON.parse(JSON.stringify(results.ja)));
console.log('Article IDs, question IDs, section counts, calculation counts and comparison counts agree.');
