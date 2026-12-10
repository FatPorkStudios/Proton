# Proton 1.3.0 UI preview

Nested controls are now supported in UI windows and Fusion overlays. This is a foundation for ProtOS, not a multi-window OS runtime.

- `ui.Panel(style)` or `ui.Panel(x, y, width, height, style)` creates a container. All coordinates are relative to its parent, in CSS pixels.
- `ui.Row(...)` and `ui.Column(...)` use horizontal and vertical flex layouts. The same arguments as Panel are accepted.
- `ui.Scroll(...)` creates a scrolling panel; constrain its height or width to enable scrolling.
- `ui.Menu("File", style)` creates an expandable menu; add buttons using `add`. It is an inline disclosure, not a native popup menu.
- `ui.List(["One", "Two"], style)` provides a single-selection list. `onChange(value)` receives the selected string.
- `ui.NumberField(16, style)` provides a numeric input. `onChange(value)` receives a number.
- `ui.Password("Password", style)` provides masked text input. It does not encrypt its value.
- `ui.Separator(style)` creates a divider; `ui.Spacer(8)` creates flexible space with a minimum height.
- Panels support `add`, `remove`, `clear`, `count`, `move`, `resize`, `visible`, `enabled`, and `style`. A control may occur once in the visible tree. Cyclic layouts are rejected. Maximum depth 32, maximum 512 visible controls.
- New style keys: `flex`, `shrink`, `wrap`, `lineHeight`, `letterSpacing`, `alignSelf`, `whiteSpace`, `objectFit`, `borderStyle`. Flex is a grow factor; `wrap` takes `wrap` or `nowrap`. Existing styling remains supported.
- Window reset restores nested control membership and original object identities, including removed controls and callbacks. It does not restore arbitrary variables.
- A hidden or disabled parent prevents dispatch of child events. Existing one-active-viewport lifecycle remains unchanged.

Run `examples/ui-workspace.ptn` in Studio for a settings-page demonstration. `node verify.mjs` runs the SDK regression suite; `node test-ui-layout.mjs` runs the nested-layout test.

Not implemented: simultaneous independent windows, native compositor integration, drag/drop, tree widgets, rich text, native file dialogs, true popup/context menus, accessibility certification, Atom overlays. Native Electron and Safari unverified.
