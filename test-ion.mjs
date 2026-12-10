import {run} from './proton.mjs'; import assert from 'node:assert/strict';
const cases=[
['let x = 2\nprint(x)',['2']],
['var x: int | string = 2\nx = "ok"\nprint(x)',['ok']],
['var i=0\nuntil i == 3 { i++ }\nprint(i)',['3']],
['for i in 0..6 step 2 { print(i) }',['0','2','4','6']],
['for i in 6..0 step -2 { print(i) }',['6','4','2','0']],
['print([n*n for n in 1..5 if n % 2 == 0])',['[4, 16]']],
['print([1,2,3].map(n => n*2))',['[2, 4, 6]']],
['print([1,2,3].reduce((a,b) => a+b, 0))',['6']],
['enum Difficulty { EASY = 1\n HARD = 3 }\nprint(Difficulty.HARD.value)',['3']],
['enum State { READY\n DONE }\nvar s = State.READY\nmatch s { case State.READY { print("yes") } default { print("no") } }',['yes']],
['var score=85\nvar grade=match score { case 80..89 => "B"\n default => "F" }\nprint(grade)',['B']],
['try { print(1/0) } catch DivisionError { print("caught") } finally { print("done") }',['caught','done']],
['var x: string? = none\nprint(x?.length ?? 0)',['0']],
['func f(x) { guard x > 0 else { return 0 }\nreturn x }\nprint(f(-1))',['0']],
['func double(x) => x*2\nfunc add(x,y) => x+y\nprint(5 |> double() |> add(2))',['12']],
['func f() { defer print("done")\nprint("start")\nreturn 1 }\nprint(f())',['start','done','1']],
['print(4 not in [1,2])',['true']],
['test "ignored" { print("no") }\nprint("yes")',['yes']]
]; for(const [s,o] of cases){let r=await run(s);try{assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,o)}catch(e){console.error(s,r);throw e}} for(const s of ['let x=1\nx=2','for i in 1..4 step 0 { print(i) }','func f(){ guard false else { print("bad") } }\nf()']) assert.equal((await run(s)).ok,false); console.log(`${cases.length+3} Ion tests passed`);
