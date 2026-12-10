#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline/promises';
import {format,lint} from './quark.mjs';
import {run,parse,createSession} from './proton.mjs';
import {exportZip,importProject} from './project-archive.mjs';
import {build,bundleProject} from './distribution.mjs';
import {project,version,collect} from './orbit.mjs';
const argv=process.argv.slice(2),flags=argv.filter(x=>x.startsWith('--')),[cmd='help',arg,dest]=argv.filter(x=>!x.startsWith('--'));let rl;
try{
 if(cmd==='version')console.log(version);
 else if(cmd==='build'){console.log(await build(process.cwd(),arg||'app.html'))}
 else if(cmd==='zip'){console.log(await exportZip(process.cwd(),arg||'project.zip'))}
 else if(cmd==='import'){if(!arg||!dest)throw Error('Usage: import FILE NEW_DIRECTORY');console.log(await importProject(arg,dest))}
 else if(cmd==='bundle'){await fs.writeFile(arg||'project.ptproj',JSON.stringify(await bundleProject(process.cwd())));console.log('Project bundled')}
 else if(cmd==='repl'){rl=readline.createInterface({input:process.stdin,output:process.stdout});let session=createSession({onOutput:console.log,input:q=>rl.question(q+' ')});try{while(true){let line=await rl.question('ptn> ');if(line.trim()===':quit')break;let r=await session.run(line);if(!r.ok)console.error(r.error.message)}}finally{session.close()}} 
 else if(['run','test','check','format','lint','profile','debug'].includes(cmd)){
  let root=process.cwd(),p;if(arg){let entry=path.relative(root,path.resolve(arg)).split(path.sep).join('/');let hasManifest=await fs.stat(path.join(root,"proton.json")).then(()=>true,e=>{if(e.code==="ENOENT")return false;throw e});p=hasManifest?await project(root):{manifest:{permissions:[]},files:await collect(root),aliases:{}};p.manifest={...p.manifest,entry}}else p=await project(root);
  let source=p.files[p.manifest.entry];if(typeof source!=='string')throw Error('Entry not found (must be inside project)');
  if(cmd==='format'){console.log(format(source));}else if(cmd==='lint'){for(let [name,s] of Object.entries(p.files))for(let d of lint(s)){console.log(`${name}:${d.line}:${d.column}: ${d.severity}: ${d.message}`);if(d.severity==='error')process.exitCode=1}}else if(cmd==='check'){for(let [name,s] of Object.entries(p.files)){try{parse(s)}catch(e){throw Error(name+': '+e.message)}}console.log('Syntax OK: '+Object.keys(p.files).length+' files');}
  else{rl=readline.createInterface({input:process.stdin,output:process.stdout});let mode='step',breaks=new Set();let r=await run(source,{engine:flags.includes('--ast')?'ast':flags.includes('--pvm1')?'pvm1':'pvm',vmStats:flags.includes('--vm-stats'),profile:cmd==='profile',onStatement:cmd==='debug'?async info=>{if(mode==='continue'&&!breaks.has(info.line))return;console.log('Paused at '+info.line+':'+info.column);while(true){let q=(await rl.question('debug> ')).trim();if(q==='step'||q==='s'||!q){mode='step';break}if(q==='continue'||q==='c'){mode='continue';break}if(q==='locals'){console.log(info.locals);continue}if(q.startsWith('break ')){breaks.add(Number(q.slice(6)));continue}if(q==='quit')throw Error('Debugging stopped');console.log('step | continue | locals | break LINE | quit')}}:undefined,entry:p.manifest.entry,files:p.files,packageAliases:p.aliases,testMode:cmd==='test',onOutput:console.log,input:q=>rl.question(q+' '),permissions:flags.includes('--network')&&p.manifest.permissions.includes('network')?['network']:[]});if(r.vmStats)console.log(JSON.stringify(r.vmStats,null,2));if(r.profile)console.log(JSON.stringify(r.profile,null,2));if(!r.ok){for(let f of r.error.stack||[])console.error('  at '+f.name+' ('+f.line+':'+f.column+')');throw Error(`${r.error.line}:${r.error.column}: ${r.error.message}`)}if(cmd==='test'){console.log(JSON.stringify(r.tests));if(r.tests?.some(t=>t.ok===false||t.passed===false))process.exitCode=1}}
 }else console.log('proton-cli.mjs version | run [file] | check [file] | test [file]\nRun with Node.js 22+. build [html] | bundle [ptproj] | zip [zip] | import FILE NEW_DIRECTORY | repl (persistent snippets). Network requires manifest permission and --network; graphics are browser only.');
}catch(e){console.error(e.message);process.exitCode=1}finally{rl?.close()}
