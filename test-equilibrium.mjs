import assert from 'node:assert/strict';
import {run} from './proton.mjs';
import {init,install,validatePackage,project} from './orbit.mjs';
import {registryServer} from './registry.mjs';
import {remotePublish,remoteCandidates} from './remote-registry.mjs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
let n=0;
const pkg={format:'ptpkg/1',name:'mathkit',version:'1.0.0',entry:'main.ptn',dependencies:{},files:{'main.ptn':'export func double(x) => x*2'}};
let r=await run(`async func load() {
 from "./lib" import value
 return value
}
var a=load()
var b=load()
print(await a,await b)`,{files:{'lib.ptn':'import time\nawait time.sleep(0.01)\nprint("loaded")\nexport const value=42'}});
assert.equal(r.ok,true,JSON.stringify(r));assert.deepEqual(r.output,['loaded','42 42']);n++;
r=await run('from "./a" import x',{files:{'a.ptn':'from "./b" import y\nexport var x=y','b.ptn':'from "./a" import x\nexport var y=x'}});assert.equal(r.ok,false);assert.match(r.error.message,/Circular/);n++;
assert.throws(()=>validatePackage({...pkg,dependencies:[]}));n++;
assert.throws(()=>validatePackage({...pkg,dependencies:123}));n++;
assert.equal((await run('import http\nhttp.get("https://example.com")')).ok,false);n++;
assert.equal((await run('loop {}',{maxSteps:100})).ok,false);n++;
const root=await fs.mkdtemp(path.join(os.tmpdir(),'equilibrium-'));let server;
try{let app=path.join(root,'app');await init(app,'demo');let archive=path.join(root,'mathkit.ptpkg');await fs.writeFile(archive,JSON.stringify(pkg));await install(app,archive);await fs.writeFile(path.join(app,'alternate.ptn'),'import mathkit\nprint(mathkit.double(21))');let cli=fileURLToPath(new URL('./proton-cli.mjs',import.meta.url));assert.equal(execFileSync(process.execPath,[cli,'run','alternate.ptn'],{cwd:app,encoding:'utf8'}).trim(),'42');n++;
let p=await project(app);assert.equal(p.manifest.proton,'0.9');n++;
server=registryServer({directory:path.join(root,'registry'),token:'test-secret'});await new Promise(r=>server.listen(0,'127.0.0.1',r));let url='http://127.0.0.1:'+server.address().port;let results=await Promise.allSettled([remotePublish(url,pkg,'test-secret'),remotePublish(url,pkg,'test-secret')]);assert.equal(results.filter(x=>x.status==='fulfilled').length,1);assert.match(results.find(x=>x.status==='rejected').reason.message,/409/);n++;
assert.deepEqual(await remoteCandidates(url),[pkg]);assert.deepEqual(await fs.readdir(path.join(root,'registry')),['mathkit-1.0.0.ptpkg']);n++;
}finally{if(server)await new Promise(r=>server.close(r));await fs.rm(root,{recursive:true,force:true})}
console.log(`${n} Equilibrium checks passed`);
