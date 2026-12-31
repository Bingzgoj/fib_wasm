# fib_wasm

A small browser demo comparing recursive Fibonacci performance between JavaScript, C++ compiled to WebAssembly, and hand-written WebAssembly Text (WAT).

![Preview](preview.png)

## Compiled Outputs

| Source | Output |
| --- | --- |
| `fib.cpp` | `build/fib.wasm` (C++ via Emscripten) |
| `fib.wat` | `build/fib_wat.wasm` (WAT via `wat2wasm`) |

All build artifacts go to `build/`. Only `build/fib.wasm` and `build/fib_wat.wasm` are tracked so the demo can be served from GitHub Pages; other artifacts are ignored by Git.

## Build Wasm

Requires [Emscripten](https://emscripten.org/), [WABT](https://github.com/WebAssembly/wabt) (`wat2wasm`), and CMake 3.20+:

```sh
emcmake cmake -B build -DCMAKE_BUILD_TYPE=Release && cmake --build build
```

This produces `build/fib.wasm` and `build/fib_wat.wasm`. Remove `build/` to clean.

## Run

Serve the project directory with any static HTTP server, for example:

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Then open `http://<LAN-IP>:8000/` from another device on the same network (or `http://localhost:8000/` locally). Enter `N` (1–45), click **Calculate**, and compare the JS, C++ (`build/fib.wasm`), and WAT (`build/fib_wat.wasm`) timings.

The page also works on GitHub Pages: `main.js` and `index.html` use only relative paths, `.nojekyll` disables Jekyll, and the two compiled wasm files are committed under `build/`.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
