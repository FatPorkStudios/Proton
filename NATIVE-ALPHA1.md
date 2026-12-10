# Proton 1.5 Alpha 1 native host preview

This SDK preserves the 1.4 RC2 runtime and adds an experimental Tk host. GTK 4 was unavailable in the build environment. No Chromium or Electron is required for the native demo. This is not a 1.4 final release.

Requirements: Node.js 22+, Python 3 with tkinter/Tk, and a graphical display. On Debian install `python3-tk` if needed. Use `PROTON_PYTHON` to select a Python executable.

Run `node native/run.mjs native/examples/hello.ptn`. Each invocation has a separate Node runtime and Python GUI process. `xvfb-run -a node native/run.mjs native/examples/hello.ptn --self-test` invokes the actual Tk button and checks the callback output.

Supported: labels, buttons, checkboxes, text/password/numeric entry, text area, slider, dropdown/list (both combo boxes), progress, separators, nested panels, row/column, vertical scroll, basic placement, hide/show/reset/close. Menus are label frames. Styling support is limited. Window-manager close ends execution with a diagnostic. Only the entry file is loaded. Graphics, Atom, images, audio, native system API grants, package supervisor integration and concurrent windows within one runtime are not implemented. Do not run untrusted code. Tk is not a GTK or GPU-accelerated backend.
