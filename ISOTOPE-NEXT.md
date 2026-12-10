# Proton 1.1.1 Isotope — expanded development build

## PVM expression bytecode (experimental)
The default runtime compiles supported unary and binary expressions containing literals and variable reads into cached stack instructions. The original environment, operators, execution limits and error locations are retained. Calls, short-circuit operators, statements, object access, async operations and unsupported expressions remain on the AST interpreter. Debugging and profiling use the AST path. Node callers can pass `{engine:'ast'}` to run; CLI users can use `--ast`. This is not a complete statement/function bytecode VM, JIT or native compiler. Async scheduling parity is not comprehensively established. See PVM-BENCHMARK.json for alternating same-process measurements and NEXT-TESTS.txt for tests.

## Generic inheritance
```
class Box<T> {
    var value: T
    init(v: T) { self.value = v }
    func get() -> T => self.value
}
class IntBox extends Box<int> {}
class NamedBox<U> extends Box<U> {}
print(IntBox(42).get())
print(NamedBox<string>("hello").get())
```
Parameterized base classes must be declared before subclasses. Generic subclasses specialize their base when instantiated. Abstract method signatures are compared after resolving type aliases. Specializations are cached with a per-template cap of 256 entries. Generic class constructors require explicit types; basic numeric/exact constraints remain, not general subtype bounds or structural inference.

## Null safety
Reading an uninitialized explicitly non-nullable field now throws an error. The analyzer warns about literal `none` assigned to explicitly non-null primitive variables. Nullable declarations remain valid. This is not comprehensive static flow analysis or definite-assignment checking.

## Release limits
26 test scripts passed in Node 22 on Linux, including ten PVM parity scenarios and ten inheritance/null-safety checks. Native macOS and Windows, independent security review, full bytecode compilation, advanced constraints, task cancellation, reconnect and nested GUI remain incomplete. Existing license choice is unchanged. Earlier documentation is historical when it conflicts with this note.
