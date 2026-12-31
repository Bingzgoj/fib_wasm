function jsFib(n: number): number {
    if (n <= 1) return n;
    return jsFib(n - 1) + jsFib(n - 2);
}

async function loadFib(url: string): Promise<Function> {
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();
    const { instance } = await WebAssembly.instantiate(buffer);
    return (instance.exports.fib || instance.exports._fib) as Function;
}

async function init() {
    const wasmFib = await loadFib('./build/fib.wasm');
    const watFib = await loadFib('./build/fib_wat.wasm');

    // Warm up JIT tiers so measured runs do not include baseline-only execution.
    wasmFib(25);
    watFib(25);
    jsFib(25);

    const runBtn = document.getElementById('runBtn') as HTMLButtonElement;
    const nInput = document.getElementById('nValue') as HTMLInputElement;
    const status = document.getElementById('status')!;

    runBtn.onclick = () => {
        const n = parseInt(nInput.value);

        if (isNaN(n) || n < 1 || n > 45) {
            alert("Please enter a number between 1 and 45.");
            return;
        }

        document.getElementById('jsTime')!.innerText = "Calculating...";
        document.getElementById('wasmTime')!.innerText = "Calculating...";
        document.getElementById('watTime')!.innerText = "Calculating...";
        document.getElementById('jsRes')!.innerText = "--";
        document.getElementById('wasmRes')!.innerText = "--";
        document.getElementById('watRes')!.innerText = "--";
        status.innerText = "Running...";
        runBtn.disabled = true;

        setTimeout(() => {
            const startWasm = performance.now();
            const resWasm = wasmFib(n);
            const endWasm = performance.now();
            document.getElementById('wasmTime')!.innerText = `${(endWasm - startWasm).toFixed(2)} ms`;
            document.getElementById('wasmRes')!.innerText = resWasm.toString();
            checkFinished();
        }, 10);

        setTimeout(() => {
            const startWat = performance.now();
            const resWat = watFib(n);
            const endWat = performance.now();
            document.getElementById('watTime')!.innerText = `${(endWat - startWat).toFixed(2)} ms`;
            document.getElementById('watRes')!.innerText = resWat.toString();
            checkFinished();
        }, 10);

        setTimeout(() => {
            const startJS = performance.now();
            const resJS = jsFib(n);
            const endJS = performance.now();
            document.getElementById('jsTime')!.innerText = `${(endJS - startJS).toFixed(2)} ms`;
            document.getElementById('jsRes')!.innerText = resJS.toString();
            checkFinished();
        }, 10);
    };

    function checkFinished() {
        const t1 = document.getElementById('jsTime')!.innerText;
        const t2 = document.getElementById('wasmTime')!.innerText;
        const t3 = document.getElementById('watTime')!.innerText;
        if (t1 !== "Calculating..." && t2 !== "Calculating..." && t3 !== "Calculating...") {
            status.innerText = "All Finished.";
            runBtn.disabled = false;
        }
    }
}

init();
