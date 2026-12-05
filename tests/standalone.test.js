import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../studio-desk-lite.html',import.meta.url),'utf8');
test('standalone build executes, loads fictional data and navigates with no network',async()=>{
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const nodes=new Map(),listeners=new Map(),store=new Map();
 function el(sel){if(!nodes.has(sel))nodes.set(sel,{innerHTML:'',textContent:'',classList:{toggle(){}},addEventListener(){},setAttribute(){},removeAttribute(){}});return nodes.get(sel)}
 const context=vm.createContext({document:{querySelector:el,querySelectorAll:()=>[],addEventListener:(kind,f)=>listeners.set(kind,f)},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},window:{scrollTo(){}},setTimeout:()=>1,clearTimeout(){},structuredClone,crypto:globalThis.crypto,console});
 vm.runInContext(script,context);
 assert.match(el('#view').innerHTML,/Make space for good work/);
 const click=async(dataset)=>listeners.get('click')({target:{closest:()=>({dataset})}});
 await click({action:'demo'});
 assert.match(el('#brand-filter').innerHTML,/Demo • Bloom Studio/);
 assert.equal(JSON.parse(store.values().next().value).posts.length,4);
 await click({page:'planner'});assert.match(el('#view').innerHTML,/calendar-card/);
 await click({page:'approvals'});assert.match(el('#view').innerHTML,/Behind the scenes/);
 await click({page:'analytics'});assert.match(el('#view').innerHTML,/1,?600|2,?750/);
 await click({page:'brands'});assert.match(el('#view').innerHTML,/Demo • Common Ground/);
 await click({page:'settings'});assert.match(el('#view').innerHTML,/Download backup/);
});
