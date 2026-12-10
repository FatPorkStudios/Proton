import {run} from './proton.mjs';import assert from 'node:assert/strict';
const cases=[
'var x=0\nrepeat 100 { x+=1 }\nprint(x)',
'func fib(n){if n<2 {return n}\nreturn fib(n-1)+fib(n-2)}\nprint(fib(10))',
'var x=0\nfor i in 1..10 {if i==3 {continue}\nif i==8 {break}\nx+=i}\nprint(x)',
'func f(){var x=1\nif true {var x=2\nreturn x}\nreturn x}\nprint(f())',
'func f(){defer print("cleanup")\nreturn 3}\nprint(f())',
'var x:int=1\nx=2.5',
'var x=0\nwhile x<20 {x+=1}\nprint(x)',
'var a=[1,2]\na[0]=3\nprint(a[0])',
'print(false and unknown)',
'var x=0\nrepeat 1000000 {x+=1}',
'func fail(){return 1/0}\nfail()',
'var x=0\nfor i in 1..5 {repeat 3 {x+=i}}\nprint(x)',
'func f(x:int)->int {return x+1}\nprint(f(9))',
'var x=0\nfor c in "abc" {x+=1}\nprint(x)',
'const x=1\nx=2',
'repeat -1 {print(1)}'
];
for(const source of cases){const a=await run(source,{engine:'ast',maxSteps:10000});for(const engine of ['pvm1','pvm'])assert.deepEqual(await run(source,{engine,maxSteps:10000}),a,source)}
const r=await run(cases[0],{vmStats:true});assert(r.ok);assert(r.vmStats.blocks>=101);assert.equal(r.vmStats.compiledBlocks,2);
const d=await run(cases[4],{vmStats:true});assert(d.ok);assert(d.vmStats.astFallbacks>=1);
const seen=[];const debug=await run(cases[0],{vmStats:true,onStatement:n=>seen.push(n)});assert(debug.ok);assert.equal(debug.vmStats.blocks,0);assert(seen.length>100);
console.log(`${cases.length} three-engine parity cases; compilation, cache, defer fallback and debugger checks passed`);
