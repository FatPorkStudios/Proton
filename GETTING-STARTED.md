# Getting started with Proton

## Run your first program
Extract the standalone ZIP and open Proton.html in a modern desktop browser. Select an example or replace the editor text with `print("Hello, Proton!")`. Click Run. Output appears in the console; Stop terminates the worker. Only run programs you trust. If the browser blocks local workers, use the SDK through a local static server (`python -m http.server 8000`, then open localhost:8000). No external dependencies are needed for the standalone editor.

## 1. Variables and input
```proton
var name = input("What is your name? ")
print("Hello, {name}!")
var score: int = 10
score += 5
print(score)
```
Expected: a personalized greeting and 15. `var` permits changes; `let` and `const` prevent reassignment.

## 2. Decisions and loops
```proton
var score = 75
if score >= 60 { print("Pass") } else { print("Try again") }
repeat 3 as i { print("Round {i}") }
```
Expected: Pass, then Round 1 through Round 3. Try changing score to 40.

## 3. Functions and lists
```proton
func double(n: int) -> int => n * 2
var values = [1, 2, 3]
values.add(4)
for value in values { print(double(value)) }
```
Expected: 2, 4, 6, 8. Try replacing the function with a square function.

## 4. A small class
```proton
class Counter {
    var value = 0
    func increase() { self.value++ }
}
var counter = Counter()
counter.increase()
print(counter.value)
```
Expected: 1. Add a reset method and call it.

## 5. Build an application
The example selector contains calculator, coin-game and notes. Calculator accepts two numbers, an operation and a Calculate button; Close ends the loop. Coin-game uses WASD; collect three coins and press Escape to end. Notes accepts add/list/quit, persists notes using local storage, and needs the storage capability. These examples are experimental and passed simulated-host scenarios, not live-browser tests. Browser storage behavior can vary on file URLs. Don't enter sensitive notes.

## 6. Save and share
Save .ptn stores your current source file. Save project stores a .ptproj archive with source and assets; browser package import is limited. Export app creates HTML containing the program and runtime. Exported applications request storage/network only when declared by the project. Browser compatibility of exported applications remains unverified.

## 7. CLI and developer tools
Extract the SDK, install Node.js 22+, open a terminal in the SDK and run `node proton-cli.mjs version`. To run a file, use `node proton-cli.mjs run examples/hello.ptn` (the hello example may request input). Use `node proton-cli.mjs check examples/hello.ptn` for syntax checking. The SDK includes Nucleus, an experimental package manager. Run `node verify.mjs` for the automated suite (Python with websockets is needed for the local relay test).

## Troubleshooting
If a program says Expected int, check the values being assigned. Check missing braces and quotation marks. Stop infinite loops. Network requests require an explicit permission grant and are subject to CORS. The CLI is intended for trusted code; the runtime is not a certified security sandbox. See SPECIFICATION.md and EQUILIBRIUM-RC2.md for scope and limitations.
