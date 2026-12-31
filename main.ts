function jsFib(n: number): number {
    if (n <= 1) return n;
    return jsFib(n - 1) + jsFib(n - 2);
}

async function init() {
    const response = await fetch('./fib.wasm');
    const buffer = await response.arrayBuffer();
    const { instance } = await WebAssembly.instantiate(buffer);
    const wasmFib = (instance.exports.fib || instance.exports._fib) as Function;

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
        document.getElementById('jsRes')!.innerText = "--";
        document.getElementById('wasmRes')!.innerText = "--";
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
        if (t1 !== "Calculating..." && t2 !== "Calculating...") {
            status.innerText = "All Finished.";
            runBtn.disabled = false;
        }
    }
}

init();

