EMCC ?= emcc
CXXFLAGS ?= -std=c++17 -O3
EXPORTED_FUNCTIONS ?= ["_fib"]

all: fib.wasm

fib.wasm: fib.cpp
	$(EMCC) $< -o $@ --no-entry -s EXPORTED_FUNCTIONS='$(EXPORTED_FUNCTIONS)' $(CXXFLAGS)

clean:
	rm -f fib.wasm

serve:
	npx vite --host 0.0.0.0

.PHONY: all clean serve
