# Proton 0.3 Fusion Beta 2

Open Proton.html in a modern browser, choose an example, click Run. Click the canvas to focus keyboard controls. Stop terminates the interpreter worker. Export app creates a self-contained HTML runner containing the source, interpreter and imported assets. The recipient clicks Start. No server needed for this standalone build. SDK module imports need HTTP hosting.

## Callback blocks
`window.update(dt) { ... }` is shorthand for `window.update(dt => { ... })`. Only standalone method-call expressions support trailing callback syntax. Register callbacks before invoking run/show. Those calls block the Proton program until close() or Stop. Loops have a finite instruction budget (default one million steps in browser). Each program has one active output surface.

## Libraries (positional arguments)
- graphics.Window(width,height,title): update(dt), draw(canvas), run(), close(). Canvas: clear(color), rect(x,y,width,height,color), circle(x,y,radius,color), line(x1,y1,x2,y2,color,width), text(text,x,y,color,size), image(assetName,x,y,width,height). Coordinates in pixels, seconds for dt.
- game.World(width,height,title): same window methods; sprite(assetName,x,y,width,height,color). Empty asset name draws rectangle. Sprite fields x,y,width,height,color,visible,frames (list of image names),fps,frame; touches(other),remove(). Basic AABB overlap; animation is approximate 60-frame-based. Game and input: key(name), mouseX(), mouseY(), mouseDown(), axis(padIndex,axisIndex), button(padIndex,buttonIndex). Input updates at frames.
- ui.Window(title,width,height): add(control),show(),close(). ui.Label(text), ui.Button(text), ui.TextField(placeholder). Control fields text,value,enabled; onClick {}, onChange(value) {}. Vertical layout.
- physics.World(gx,gy): rectangle(x,y,w,h,fixed,bounce), circle(centerX,centerY,radius,fixed,bounce), step(dt). Body fields x,y (top-left),width,height,vx,vy,fixed,bounce; circle radius. Basic dynamic vs fixed AABB collision only, not a full rigid-body solver.
- audio.play(assetName,volume), tone(frequency,seconds), stop(). Browser autoplay rules may block audio.
- storage.get(key), set(key,string), remove(key): browser localStorage, namespace scoped. File URL storage behavior varies by browser. Exported apps get a unique namespace.
- fs.read(assetName): UTF-8 text from imported asset. fs.write(filename,text): downloads file, requires host opt-in. No arbitrary disk access. Exported apps disallow downloads by default.
- turtle.start(width,height), forward(distance), turn(degrees), color(color), penUp(), penDown().
- vector.vec2(x,y), length(vector); animation.lerp(a,b,t); color.rgb(r,g,b).

## Asset workflow
Use Add assets. Reference files by exact filename. PNG/JPEG/WebP/GIF, browser-supported audio, and text MIME types are supported. 10 MB per asset in playground. Export embeds assets as data URLs. Source saving only saves .ptn; export embeds assets. No project ZIP export UI yet.

## SDK integration
Copy proton.mjs, fusion.mjs, worker.mjs, plugin.mjs and host.mjs. Use `createProton({surface: document.querySelector('#output'), assets: {'name.png': 'data:image/png;base64,...'}, namespace:'my-project', onOutput:console.log, onInput:async q=>prompt(q), onDone:console.log})` then `engine.run(source)` and `engine.stop()`. Surface must be an element. Set allowDownloads:true only if wanted. A worker factory override is supported for bundled apps. Host operations are allowlisted, not arbitrary JavaScript.

## Scope and validation
Beta 2 subset: 56 existing tests plus 9 Fusion tests with mocked host. Browser integration, rendering, autoplay, gamepads and exported HTML execution not verified end-to-end. Source syntax checked with Node. Not a complete implementation of the proposed roadmap: no tilemaps, cameras, particles, gradients, scene manager, full physics, advanced UI layout, native export, or project ZIP export. Ion RC1 limitations remain. Worker limits are finite; avoid huge assets and untrusted programs. Storage quotas and browser policies apply.
