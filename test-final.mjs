import {run} from './proton.mjs';import assert from 'node:assert/strict';
const cases=[
['type Score = int\nvar x: Score = 4\nprint(x)',['4']],
['struct Point { x: int = 0\ny: int = 0 }\nvar a=Point(1,2)\nvar b=a\nb.x=4\nprint(a.x,b.x)',['1 4']],
['interface Alive { func alive() -> bool }\nclass P implements Alive { func alive() -> bool { return true } }\nvar p: Alive=P()\nprint(p.alive())',['true']],
['class P { private var hp=100\nproperty health: int { get { return self.hp } set(value) { self.hp=clamp(value,0,100) } } }\nvar p=P()\np.health=200\nprint(p.health)',['100']],
['event hit(amount: int)\nvar x=0\nhit.listen(n => { x += n })\nhit.emit(5)\nprint(x)',['5']],
['class P { event hit(n: int) }\nvar p=P()\np.hit.listen(n => print(n))\np.hit.emit(7)',['7']],
['extend string { func shout() => self.upper()+"!" }\nprint("hi".shout())',['HI!']],
['print(raw"{hello}\\path")',['{hello}\\path']],
['print("""first\nsecond""")',['first\nsecond']],
['var x=2.345\nprint("${x:.2f}")',['$2.35']],
['func twice(n) => n*2\nvar x=3\n |> twice()\n |> twice()\nprint(x)',['12']],
['try { throw ValueError("oops") } catch ValueError as e { print(e) }',['oops']],
['var b: byte=255\nvar c: char="A"\nprint(b,c)',['255 A']],
['class P { let name: string\ninit(name){ self.name=name } }\nprint(P("hi").name)',['hi']]
];for(let [s,o] of cases){let r=await run(s);assert.equal(r.ok,true,JSON.stringify({s,r}));assert.deepEqual(r.output,o)}
for(let s of ['interface A { func a() }\nclass B implements A {}','var b: byte=256','class P { property a: int { get { return 1 } } }\nvar p=P()\np.a=2'])assert.equal((await run(s)).ok,false,s);
let r=await run('test "addition" { expect(2+2).equals(4) }\ntest "exception" { expect(() => 1/0).throws(DivisionError) }',{testMode:true});assert.equal(r.ok,true,JSON.stringify(r));assert.equal(r.tests.length,2);assert.equal((await run('test "bad" { expect(1).equals(2) }',{testMode:true})).ok,false);console.log('19 final tests passed');
