# Learn Proton 0.2

## 1. Your first program

```proton
print("Hello, world!")
var name = input("Your name? ")
print("Hello, {name}!")
```

Statements are separated by newlines or semicolons. Blocks use braces. Comments start with `//` or use `/* ... */`. Names are case-sensitive.

## 2. Store information

```proton
var score = 0
score += 10
const MAX_SCORE = 100
var name: string = "Alex"
var value: any = 42
value = "changed"
var optional: int? = none
```

Variables normally retain their inferred type. `any` allows changes of type. `const` prevents reassignment, not mutation of a collection. Basic types: int, float, string, bool, list, map, any, and none. `?` allows none. List/map generic annotations are checked at binding time. Explicit float accepts integer values. Top-level variables need initializers.

## 3. Make decisions

```proton
var score = 75
if score >= 90 {
    print("Excellent")
} elif score >= 60 {
    print("Pass")
} else {
    print("Try again")
}
```

Operators: `+ - * / div % **`, comparisons `== != < <= > >=`, logical `and or not`, membership `in`, type check `is`, and fallback `??`. `unless condition { ... }` means if not condition. `div` rounds down. `/` performs ordinary division. Conditions currently use runtime truthiness.

## 4. Repeat actions

```proton
repeat 3 as i {
    print("Round {i}")
}
for n in 1..5 {
    print(n)
}
var count = 0
while count < 5 {
    count++
}
```

`repeat` counts from 1. `..` includes the endpoint; `..<` excludes it. Descending ranges work too. `loop { ... }` repeats indefinitely until `break` or execution limit. `continue` skips to the next iteration.

## 5. Functions

```proton
func greet(name: string = "Guest") {
    print("Hello, {name}!")
}
func square(n: int) -> int => n * n
func add(a, b) {
    return a + b
}
greet()
print(square(5))
```

Type annotations are optional. Parameters without annotations accept any type. Functions may return values or none. A main function must be called explicitly. Functions can recurse and capture enclosing variables. Arguments are positional in 0.2.

## 6. Collections

```proton
var fruits = ["Apple", "Pear"]
fruits.add("Orange")
for fruit in fruits {
    print(fruit)
}
print(fruits[0])
print(fruits[-1])
var player = {"name": "Alex", "hp": 100}
player["hp"] -= 20
print(player["hp"])
```

Lists use zero-based indexing. Negative indexes count from the end. Methods: add, insert, remove, removeAt, contains, clear, sort, reverse, join, map, filter. Pass a named function to map/filter. Maps support bracket access, keys(), values(), contains(), length. Missing map keys return none. Iterating a map yields keys. String methods: upper, lower, trim, contains, split, replace, startsWith, endsWith. Lists and strings have length.

## 7. Classes

```proton
class Player {
    var name: string
    private var health = 100
    init(name: string) {
        self.name = name
    }
    func damage(amount: int) {
        self.health -= amount
    }
    func describe() {
        print("{self.name}: {self.health} HP")
    }
}
var player = Player("Alex")
player.damage(25)
player.describe()
```

Fields may be initialized in `init`. Methods use self to access fields. Public is default; private members are accessible within their declaring class. `class Dog extends Animal` inherits fields and methods; overriding is supported, but super calls are not yet supported.

## 8. Built-in functions and modules

`print`, `input`, `len`, `int`, `float`, `string`, `bool`, `min`, `max`, `abs`, `round`. `int.tryParse(text)` and `float.tryParse(text)` return none on invalid input. Input always returns a string.

```proton
import math
import random as rng
print(math.sqrt(25))
print(rng.int(1, 6))
```

Modules: math (PI, E, sqrt, sin, cos, tan, floor, ceil, pow, abs, min, max), random (float, int, choice), time (now, seconds since epoch), json (parse, stringify).

## 9. Errors

```proton
var score = 10
score = "oops"
```

The interpreter reports expected versus actual types. `throw "message"` stops a program with an error. Error catching is planned. Use the Stop button or execution limit to halt infinite loops.

## 10. Practice projects

Try a temperature converter, times table, number guessing game, inventory system, and simple text adventure. Begin with variables and loops, then move on to functions and classes.

## New in Ion (0.2 preview)

```proton
// Proton 0.2 Ion
let values = [n * n for n in 1..10 if n % 2 == 0]
print(values)
func double(x) => x * 2
print(5 |> double())
enum State {
    READY
    DONE
}
var state = State.READY
match state {
    case State.READY { print("Ready!") }
    default { print("Done!") }
}
```

- `let` binds a value once; like 0.1 `const`, it does not freeze collection contents. Compile-time constant evaluation is not implemented.
- Simple union annotations (`int | string`), `number` and `void` are supported. Nested unions are not.
- `until condition { ... }` loops while condition is false. `for i in 0..10 step 2` uses a stepped range.
- List comprehensions, single and multi-parameter lambdas, `map`, `filter` and `reduce(callback, initial)` are supported.
- `enum` members expose `.name` and `.value`; enums are currently map-backed.
- `match` supports literal, enum and range cases, with no fallthrough. Expression cases use `=>`.
- `?.` supports a single nullable member access; chain optional accesses explicitly. `??` provides a fallback.
- `guard condition else { return }`, `defer statement`, `not in`, `clamp` and `|>` are available. Keep pipelines on one line.
- `try`/`catch`/`finally` supports basic Error, ValueError and DivisionError matching. Custom typed exceptions are not implemented.
- `test` blocks parse and are skipped during ordinary execution; a language-level test runner is not yet available.

### Compatibility and limitations
The 0.1 repeat index remains one-based, unlike the proposed zero-based 0.2 specification. Numeric storage is still JavaScript Number. Full int64/bigint, type aliases, structs, interfaces, properties, extensions, events, file modules, map comprehensions, raw/formatted strings, and new graphics/UI libraries are pending. This is an implementation preview, not complete specification compliance.

## Ion RC1 additions

```proton
type Score = int
struct Point {
    x: int = 0
    y: int = 0
}
var a = Point(1, 2)
var b = a
b.x = 3
print(a.x, b.x)

interface Alive {
    func alive() -> bool
}
class Player implements Alive {
    let name: string
    private var hp = 100
    event hit(amount: int)
    init(name) { self.name = name }
    property health: int {
        get { return self.hp }
        set(value) { self.hp = clamp(value, 0, 100) }
    }
    func alive() -> bool { return self.hp > 0 }
}
var player = Player("Alex")
player.hit.listen(n => print(n))
player.hit.emit(10)
player.health = 50
print(player.health)

extend string {
    func shout() => self.upper() + "!"
}
print("hello".shout())
print(raw"{literal}")
print("""first
second""")
print("${2.345:.2f}")

func twice(n) => n*2
var result = 3
    |> twice()
    |> twice()
print(result)

try { throw ValueError("Oops") } catch ValueError as error { print(error) }

test "addition" { expect(2+2).equals(4) }
```

Structs have positional field constructors and copy on variable assignment and parameter binding; nested reference collections remain shared. Interfaces check method signatures at class declaration. Events dispatch synchronously in registration order; `remove(listener)` unregisters a listener. Extensions are lexical and cannot replace built-in methods. Types `byte` and `char` are checked at assignment, not distinct runtime representations. `let` fields can be initialized once from their declaring class. Triple strings preserve whitespace; raw double-quoted strings do not interpolate. Fixed decimal formatting uses `.Nf`. Built-in typed errors are Error, ValueError, DivisionError and TypeError.

Test mode: `run(source, {testMode: true})` runs test declarations and reports passed names in `result.tests`; ordinary execution skips tests. Tests stop at first failure and currently share top-level state.

### Remaining limitations
This release candidate is not full specification conformance. Generics for custom classes/functions, abstract classes, user-defined modules and custom exception subclasses, bigint/64-bit integer semantics, named constructor arguments, map comprehensions, deep collection type enforcement and full nullable/static checks remain pending. Structs have partial value semantics, interface matching is basic, and runtime numbers remain JavaScript numbers. Repeat indices stay one-based for compatibility. Browser UI has not been tested end-to-end.

## Fusion 0.3
See [FUSION.md](FUSION.md) for new libraries and trailing callback blocks.
