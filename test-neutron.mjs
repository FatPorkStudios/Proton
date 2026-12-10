import {run} from './proton.mjs';import assert from 'node:assert/strict';
const cases=[
['abstract class Animal { abstract func speak() -> string }\nclass Dog extends Animal { func speak() -> string => "woof" }\nprint(Dog().speak())',['woof']],
['func add(a=1,b=2) => a+b\nprint(add(b: 5))\nprint(add(b: 7,a: 4))',['6','11']],
['struct Point { x: int=0\ny: int=0 }\nvar p=Point(y: 4)\nprint(p.x,p.y)',['0 4']],
['var n: bigint=bigint("9007199254740993")\nprint(n+bigint(1))',['9007199254740994']],
['import physics\nvar w=physics.World(0,0)\nvar a=w.rectangle(0,0,10,10)\nvar b=w.rectangle(8,0,10,10)\na.vx=10\nb.vx=-10\nw.step(0)\nprint(a.x,b.x,a.vx,b.vx)',['-1 9 -5 5']],
['import game\nvar w=game.World(100,100)\nw.scene("level",()=>print("loaded"))\nw.switchScene("level")',['loaded']]];
for(let [s,out] of cases){let r=await run(s,{host:async()=>null});assert.equal(r.ok,true,JSON.stringify({s,r}));assert.deepEqual(r.output,out)}
for(let s of ['abstract class A {}\nvar a=A()','abstract class A { abstract func f() }\nclass B extends A {}','func f(a)=>a\nf(a:1,a:2)','func f(a)=>a\nf(b:1)','var x: bigint=1'])assert.equal((await run(s)).ok,false,s);
console.log('Neutron: 11 checks passed');
