# Proton 0.8 — Neutron Alpha 1

Experimental SDK based on Photon RC1. This is not a stable release.

## Photon runtime additions

- `world.scene(name, callback)` registers a scene setup function; `world.switchScene(name)` clears sprites, tiles, particles, and update/draw callbacks before calling the new setup. Register callbacks again in each setup. Nested transitions are rejected. Camera state is retained.
- Physics now resolves overlapping dynamic axis-aligned rectangles with equal mass, minimum-axis separation and restitution. This is discrete collision resolution, not continuous collision detection; dynamic circle contacts, rotation and mass are not solved.

## Neutron language additions

```proton
abstract class Animal {
    abstract func speak() -> string
}
class Dog extends Animal {
    func speak() -> string => "Woof!"
}
print(Dog().speak())

func greet(name = "Guest", times = 1) {
    repeat times { print("Hello {name}") }
}
greet(times: 2, name: "Alex")

var huge: bigint = bigint("9007199254740993")
print(huge + bigint(1))
```

Abstract classes cannot be instantiated. Concrete descendants must implement inherited abstract methods with matching parameter and return types. Named arguments are supported on Proton functions and constructors, including structs. Positional arguments must precede named ones. Duplicate and unknown arguments are errors. Native library functions still use positional arguments.

`bigint` is a separate, explicitly constructed type, with exact addition, subtraction, multiplication, floor division (`div`), remainder, exponentiation and comparisons. Mixed numeric arithmetic is not supported. Use decimal strings for numbers outside the safe JavaScript integer range. Values are capped at 10,000 decimal digits, with bounded exponentiation. Existing `int` still uses JavaScript numbers; bigint does not transparently serialize through JSON or browser host APIs.

## Verification and remaining work

Run all `test*.mjs` files under Node.js 22; `test-relay.mjs` additionally needs Python and websockets. The inherited 157 checks and 11 new scenarios passed in development. Browser/desktop/VS Code live verification is not certified. No full Photon final certification: nested GUI layouts, robust task cancellation, reconnect/rejoin, dynamic circle resolution and native installers remain pending. Neutron generics, true int64, custom exceptions, full null safety, remote registry and browser package management remain pending.
