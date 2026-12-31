# fib_wasm

A small browser demo comparing recursive Fibonacci performance between TypeScript/JavaScript, C++ compiled to WebAssembly, and hand-written WebAssembly Text (WAT).

![Preview](preview.png)

## Compiled Outputs

| Source | Output |
| --- | --- |
| `fib.cpp` | `build/fib.wasm` (C++ via Emscripten) |
| `fib.wat` | `build/fib_wat.wasm` (WAT via `wat2wasm`) |

All build artifacts go to `build/` and are ignored by Git.

## Build Wasm

Requires [Emscripten](https://emscripten.org/), [WABT](https://github.com/WebAssembly/wabt) (`wat2wasm`), and CMake 3.20+:

```sh
emcmake cmake -B build -DCMAKE_BUILD_TYPE=Release && cmake --build build
```

This produces `build/fib.wasm` and `build/fib_wat.wasm`. Remove `build/` to clean.

## Run

Serve the project with Vite so `main.ts` is transpiled in the browser:

```sh
npx vite --host 0.0.0.0
```

Then open the printed local URL. Enter `N` (1–45), click **Calculate**, and compare the JS, C++ (`build/fib.wasm`), and WAT (`build/fib_wat.wasm`) timings.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
