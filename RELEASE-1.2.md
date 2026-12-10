# Proton 1.2 — Window lifecycle update

`ui.Window.close()`, `graphics.Window.close()` and `atom.Scene.close()` now remove the active preview window, clear queued input and detach window-specific listeners. They do not close Studio or the browser tab. Code following show()/run() continues. Closing twice is safe; closing a UI before show() prevents it from opening. The preview remains a single-window surface.

Desktop archives are build kits requiring Node.js and Electron installation, not precompiled binaries.
