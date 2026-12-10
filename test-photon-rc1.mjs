import assert from 'node:assert/strict';import {run} from './proton.mjs';
const cases=[[
`import physics
var w=physics.World(0,0)
var b=w.rectangle(20,0,10,10,true)
var h=w.raycast(0,5,100,5)
print(h.distance)
print(w.raycast(0,20,100,20)==none)`,['20','true']], [
`import physics
var w=physics.World(0,0)
var b=w.circle(30,10,5,true)
var h=w.raycast(0,10,100,10)
print(h.x)
print(w.raycast(0,5,10,5)==none)`,['25','true']], [
`import physics
var w=physics.World(0,0)
var b=w.circle(0,0,5)
var f=w.rectangle(4,4,10,10,true)
b.onCollision(other) { print("hit") }
w.step(0.01)
print("done")`,['done']]];
for(let [src,expected] of cases){let r=await run(src);assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,expected)}console.log('Photon RC1: 3 scenarios passed');
