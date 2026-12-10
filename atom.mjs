export function installAtom(vm,native){
 const map=o=>new Map(Object.entries(o)), fn=native, vec=(x=0,y=0,z=0)=>map({x,y,z});
 const rpc=(op,...args)=>{if(!vm.opts.host)throw Error('Atom requires a graphical host');return vm.opts.host(op,args)};
 const coords=v=>['x','y','z'].map(k=>v.get(k));
 vm.modules.set('atom',map({Scene:fn(async a=>{
  const windowId=await rpc('canvas',a[0]??640,a[1]??480,'Atom 0.2 Alpha');
  let objects=[],camera=vec(0,3,8),light=vec(3,5,4),update=null,alive=true,background='#172335',initial=null;const copy=v=>v instanceof Map?new Map([...v].map(([k,x])=>[k,copy(x)])):v;const saveInitial=()=>{if(!initial)initial={camera:copy(camera),light:copy(light),background,objects:objects.map(v=>[v,copy(v.o)])}};const reset=async()=>{if(!alive)return null;saveInitial();camera=copy(initial.camera);light=copy(initial.light);background=initial.background;objects=initial.objects.map(([v,state])=>{v.o.clear();for(let [k,x] of state)v.o.set(k,copy(x));return v});await rpc('resetViewport',windowId);return null};
  const primitive=(kind,size)=>{if(objects.length>=128)throw Error('Atom object limit reached');if(!size.every(n=>Number.isFinite(n)&&n>0&&n<=1000))throw Error('Invalid primitive dimensions');let o=map({position:vec(),rotation:vec(),scale:vec(1,1,1),color:'#4488ff',visible:true});objects.push({kind,size,o});o.set('remove',fn(()=>{objects=objects.filter(v=>v.o!==o);return null}));return o};
  const model=async a=>{let name=String(a[0]);await rpc('atomModel',name);let o=primitive('model',[1]);objects.at(-1).size=[name];return o};
  const render=()=>rpc('atomFrame',coords(camera),coords(light),background,objects.filter(v=>v.o.get('visible')).map(({kind,size,o})=>[kind,size,coords(o.get('position')),coords(o.get('rotation')),coords(o.get('scale')),o.get('color')]));
  return map({reset:fn(reset),model:fn(model),cube:fn(a=>primitive('cube',[a[0]??1,a[1]??1,a[2]??1])),sphere:fn(a=>primitive('sphere',[a[0]??1])),plane:fn(a=>primitive('plane',[a[0]??10,a[1]??10])),camera:fn(a=>{camera=vec(a[0]??0,a[1]??3,a[2]??8);return camera}),light:fn(a=>{light=vec(a[0]??3,a[1]??5,a[2]??4);return light}),background:fn(a=>{background=String(a[0]);return null}),onUpdate:fn(a=>{update=a[0];return null}),render:fn(()=>{saveInitial();return alive?render():null}),close:fn(async()=>{if(!alive)return null;alive=false;await rpc('closeWindow',windowId);return null}),run:fn(async()=>{saveInitial();while(alive){let frame=await rpc('frame');if(alive&&update)await vm.call(update,[frame.dt],{line:1,col:1});if(alive)await render()}return null})});
 })}));
}
