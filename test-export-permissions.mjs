import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const html=readFileSync('runner-template.html','utf8');const expression=html.match(/permissions:(\[\.\.\.\(payload\.permissions[^;]+?\]\)),namespace:/)?.[1];
// Extract the exact permissions expression from the emitted runner.
const start=html.indexOf('permissions:[...('),end=html.indexOf(',namespace:payload.namespace',start);assert(start>=0&&end>start);const code=html.slice(start+'permissions:'.length,end);
for(const [requested,allow,expected] of [[[],true,[]],[['storage'],false,[]],[['storage'],true,['storage']],[['network'],true,['network']],[['network','storage'],true,['storage','network']]]){const out=vm.runInNewContext(code,{payload:{permissions:requested},confirm:()=>allow});assert.deepEqual(Array.from(out),expected)}
console.log('5 exported permission selection checks passed');
