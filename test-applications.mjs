import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {run} from './proton.mjs';
const source=n=>readFileSync('applications/'+n+'.ptn','utf8');
const frame=(events=[],keys=[])=>({dt:.05,keys,events,mouse:[0,0,false],pads:[]});
let frames=0,labels=[];
let r=await run(source('calculator'),{host:async(op,a)=>{
 if(op==='controls')labels.push(a[0].find(c=>c[0]===4)?.[2]);
 if(op==='frame'){
  const actions=[[{id:1,type:'change',value:'6'},{id:2,type:'change',value:'7'},{id:3,type:'change',value:'Multiply'},{id:5,type:'click'}],[{id:2,type:'change',value:'0'},{id:3,type:'change',value:'Divide'},{id:5,type:'click'}],[{id:1,type:'change',value:'bad'},{id:5,type:'click'}],[{id:6,type:'click'}]];
  if(frames>=actions.length)throw Error('Unexpected frame');return frame(actions[frames++]);
 }return null;
}});assert.equal(r.ok,true,JSON.stringify(r));assert(labels.includes('Result: 42'));assert(labels.includes('Cannot divide by zero'));assert(labels.includes('Invalid number'));console.log('Calculator scenario passed');
frames=0;let texts=[];r=await run(source('coin-game'),{host:async(op,a)=>{if(op==='frame')return frame([],++frames<=15?['d']:['escape']);if(op==='draw'&&a[0]==='text')texts.push(a[1]);return null;}});assert.equal(r.ok,true,JSON.stringify(r));assert(texts.includes('You win! Escape to quit'));console.log('Coin game scenario passed');
const store=new Map();const opts={permissions:['storage'],host:async(op,a)=>op==='storageGet'?store.get(a[0]):(store.set(...a),null)};
let inputs=['add','Hello Proton','quit'];r=await run(source('notes'),{...opts,input:()=>inputs.shift()});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['Saved']);inputs=['list','quit'];r=await run(source('notes'),{...opts,input:()=>inputs.shift()});assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['Hello Proton']);console.log('Notes persistence scenario passed');
