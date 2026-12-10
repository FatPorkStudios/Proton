# Neutron 0.8 Alpha 2

## Generic functions (inferred)

```proton
func identity<T>(value: T) -> T => value
print(identity(42))
print(identity("hello"))
```

Type parameters are inferred from directly annotated parameters on each call. Repeated occurrences are checked against the inferred type; returns are checked too. Explicit type arguments, generic classes, nested generic inference and bounds are not implemented.

## Signed 64-bit values

```proton
var counter: int64 = int64("9223372036854775806")
counter += int64(1)
print(counter)
```

`int64()` constructs a BigInt-backed value in the signed 64-bit range. Range checks apply at construction and typed assignment/argument/return boundaries. Intermediate arithmetic uses bigint semantics, not fixed-width overflow; ordinary int remains JavaScript Number. Keep the explicit annotation to retain range enforcement. Use strings for large literals. BigInts are not JSON-serializable by the existing JSON library.

## Custom exceptions

```proton
class InventoryError extends Error {}
class MissingItem extends InventoryError {}
try {
    throw MissingItem("Item missing")
} catch InventoryError as error {
    print(error)
}
```

Custom Error descendants support inherited message construction and matching ancestor catches. The catch variable is still a string; built-in ValueError, DivisionError and TypeError remain native factories.

## Union and nullable collections

```proton
var value: list<int> | string = [1, 2]
value = "done"
var maybe: list<int>? = none
maybe = [1]
```

Top-level unions can contain parameterized collection types. Existing collection mutation enforcement remains active. This is not a complete static null-safety system.

## Verification

168 inherited checks plus 14 new checks passed under Node 22.16.0. Browser behavior and extension installation remain unverified. The bundled extension is inherited from Quark. Generic classes, package registry hosting, project explorer, cross-file analysis and Photon backlog are still pending.
