# fib_wasm

A small browser demo comparing recursive Fibonacci performance between TypeScript/JavaScript and C++ compiled to WebAssembly.

![Preview](preview.png)

## Build Wasm

Requires [Emscripten](https://emscripten.org/) and `make`:

```sh
make
```

Equivalent raw command:

```sh
emcc fib.cpp -o fib.wasm --no-entry -s EXPORTED_FUNCTIONS='["_fib"]' -std=c++17 -O3
```

Remove the generated module with `make clean`.

## Run

Serve the project with Vite so `main.ts` is transpiled in the browser:

```sh
make serve
```

Equivalent raw command:

```sh
npx vite --host 0.0.0.0
```

Then open the printed local URL. Enter `N` (1–45), click **Calculate**, and compare the JS and Wasm timings.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
