# Proton 1.0.0 — core language reference

This reference describes the implemented core, not every historical design proposal. The interpreter is the current executable reference. This is the frozen core reference for the 1.0 distribution; a full normative grammar remains outstanding. Advanced features listed below are experimental.

## Source and lexical structure
UTF-8 source files use `.ptn`. Identifiers are case-sensitive and match ASCII letters or underscore followed by letters, digits or underscores. Newlines and semicolons separate statements. Braces delimit blocks; indentation is cosmetic. `//` comments end at newline; `/* ... */` comments are not nested. Strings use single or double quotes, with `\n`, `\r`, `\t` and escaped quotes; `{expression}` interpolates simple expressions. Raw double-quoted strings (`raw"..."`) disable escapes and interpolation. Triple-quoted strings preserve line breaks. Decimal and exponent numeric literals are supported. No automatic `main()` invocation.

## Core grammar (readable subset)
```ebnf
program     = { separator | statement } ;
block       = "{" program "}" ;
separator   = newline | ";" ;
statement   = declaration | assignment | function | conditional | iteration
            | return | "break" | "continue" | expression ;
declaration = ("var" | "let" | "const") identifier [":" type] "=" expression ;
assignment  = target ("=" | "+=" | "-=" | "*=" | "/=") expression
            | target ("++" | "--") ;
function    = "func" identifier "(" [parameter {"," parameter}] ")"
              ["->" type] (block | "=>" expression) ;
parameter   = identifier [":" type] ["=" expression] ;
conditional = "if" expression block {"elif" expression block} ["else" block] ;
iteration   = "while" expression block | "until" expression block
            | "repeat" expression ["as" identifier] block
            | "for" identifier "in" expression ["step" expression] block
            | "loop" block ;
return      = "return" [expression] ;
type        = identifier ["<" type {"," type} ">"] ["?"] ["|" type] ;
```
Expressions include literals, variable references, function calls, indexing, member access, unary operators, binary operators, list/map literals, and parenthesized expressions. This grammar is intentionally a core subset; advanced parser rules are not a full normative grammar.

## Values, bindings and scope
`var` is mutable; `let` and `const` both prohibit reassignment but do not freeze referenced objects. `const` does not promise compile-time evaluation. Ordinary numbers use JavaScript Number; `int` represents integral values, `float` accepts numbers, and integer exactness is limited to the safe-integer range. `bool`, `string`, `list`, `map`, `any`, `number`, and `none` are available. Type inference and explicit annotations are checked at runtime, not by a complete static type checker. `any` permits different value types. `?` permits `none`. Type aliases and collection types have partial runtime enforcement. Use an explicit annotation when the desired type is wider than the initial value.

Blocks and functions have lexical scopes. Functions can capture enclosing bindings. Parameters without annotations accept any value; default arguments and named arguments for user-defined functions are supported. Return without a value yields none. Lists and maps are reference objects, indexed from zero for lists; negative list indices count from the end. Missing map keys return none. Classes are reference objects; structs have partial copy semantics. Conditionals use runtime truthiness.

## Operators (lower to higher precedence)
Pipeline `|>`; fallback `??`; `or`; `and`; equality/membership/type checks `== != in is` (also `not in`); comparisons `< <= > >=`; ranges `.. ..<`; addition/subtraction; multiplication/division/integer division/modulo `* / div %`; exponent `**`. Parentheses explicitly group expressions. Use parentheses when mixing unary operators and exponentiation. `/` is ordinary division; `div` rounds down. Ranges may descend; `..` is inclusive, `..<` excludes the endpoint. Stepped loops reject a zero step. Repeat indices are one-based for compatibility.

## Core examples
```proton
var total = 0
for n in 1..5 { total += n }
print(total)
func square(x: int) -> int => x*x
print(square(5))
```
`print` produces console output; `input` returns text. `int.tryParse` and `float.tryParse` return none for invalid input. Lists support add, insert, remove, removeAt, contains, clear, sort, reverse, join, map, filter and reduce. Maps support indexed access, keys(), values(), contains(), and length. Strings support length, upper(), lower(), trim(), contains(), split(), replace(), startsWith(), and endsWith().

## Classes and modules
Declare classes with `class`, fields with `var`/`let`, constructors with `init`, methods with `func`. Use `self` inside methods, instantiate with `ClassName(...)`, and use `extends` for single inheritance. Public is default; private access is checked. Basic inheritance is supported; do not assume full Java semantics. Local modules use `export` and `from "./path" import name`; modules initialize once per runtime and reject cycles. `import math` loads a built-in module. Imports are resolved relative to project source paths, not unrestricted disk access.

## Error handling and limits
`try { ... } catch Error as e { ... } finally { ... }` and `throw` are available; built-in errors include ValueError, DivisionError and TypeError. Errors carry source positions and may include stack frames. The runtime enforces step, source, output and certain string limits. These are not comprehensive memory, CPU or sandbox guarantees. Run trusted code only. Debugging and semantic diagnostics are experimental.

## Experimental/deferred scope
Generic functions, exact bigint/int64, abstract classes, interfaces, properties, events, extension functions, comprehensions, match, pipelines, async tasks and reactive bindings are implemented to varying degrees and not yet promised stable for 1.0. Generic classes, explicit generic arguments, full null safety, comprehensive struct and numeric semantics, guaranteed task interruption and automatic reconnection are deferred. Graphics, games, UI, networking, registry, packages, browser project management, debugger and desktop wrapper remain experimental until verified in their actual hosts. No bytecode VM is included. See the current release notes rather than treating historical proposals as implemented guarantees.

## Isotope generics
See ISOTOPE.md for generic classes, explicit generic calls and constraints.

## Isotope 1.1.1 supplement
See ISOTOPE-NEXT.md for generic inheritance, experimental expression bytecode and null-safety diagnostics. Historical 1.0 limitations do not supersede this supplement.
