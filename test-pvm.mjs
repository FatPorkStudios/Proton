import {run} from './proton.mjs';import assert from 'node:assert/strict';
const cases=['var x=0\nfor i in 1..1000 {x+=i*2-1}\nprint(x)','print((3+4)*5, -2, not false, 3<4)','print(1/0)','var x:int=1\nx=2.5','print("a"+"b")','var x=0\nwhile x<100 {x+=1}\nprint(x)','print(false and unknown)','print(unknown+2)','print(bigint(2)+bigint(3))','var n=0\nwhile n<1000 {n+=1}'];
for(const source of cases){const a=await run(source,{engine:'ast',maxSteps:500}),b=await run(source,{maxSteps:500});assert.deepEqual(b,a,source)}console.log(`${cases.length} AST/PVM parity checks passed`);
