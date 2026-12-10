import {run} from './proton.mjs';
import assert from 'node:assert/strict';
const cases=[
['func identity<T>(x:T)->T => x\nprint(identity(4),identity("hello"))',['4 hello']],
['func pair<T>(a:T,b:T)->T => b\nprint(pair(1,2))',['2']],
['var x: int64 = int64("9223372036854775806")\nx += int64(1)\nprint(x)',['9223372036854775807']],
['var x: int64 = int64("-9223372036854775808")\nprint(x)',['-9223372036854775808']],
['class InventoryError extends Error {}\ntry { throw InventoryError("Missing item") } catch InventoryError as err { print(err) }',['Missing item']],
['class InventoryError extends Error {}\nclass MissingError extends InventoryError {}\ntry { throw MissingError("Missing") } catch InventoryError as err { print(err) }',['Missing']],
['var x: list<int>|string = [1,2]\nx = "yes"\nprint(x)',['yes']],
['var x: list<int>? = none\nx = [1]\nprint(x)',['[1]']]];
for(const [source,output] of cases){const r=await run(source);assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,output)}
for(const source of ['func pair<T>(a:T,b:T)->T => b\npair(1,"x")','func bad<T>(a:T)->T => "oops"\nbad(1)','var x: int64 = int64("9223372036854775808")','var x: int64 = int64("9223372036854775807")\nx += int64(1)','var x: list<int>|string = ["no"]','var x: list<int> = none'])assert.equal((await run(source)).ok,false,source);
console.log('Neutron Alpha 2: 14 checks passed');
