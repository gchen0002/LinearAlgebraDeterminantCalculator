import { randomMatrix, determinantElimination, determinantExpansion, inverseMatrix } from './matrix.js';
// Simple DOM helpers
function el(id) {
    const e = document.getElementById(id);
    if (!e)
        throw new Error('Missing element ' + id);
    return e;
}
function createMatrixInputs(n, initial) {
    const container = document.createElement('div');
    const table = document.createElement('table');
    table.className = 'matrix';
    for (let i = 0; i < n; i++) {
        const tr = document.createElement('tr');
        for (let j = 0; j < n; j++) {
            const td = document.createElement('td');
            const input = document.createElement('input');
            input.type = 'number';
            input.step = 'any';
            // Use initial value if provided, else 0
            let val = '0';
            if (initial && initial[i] && initial[i][j] !== undefined) {
                val = String(initial[i][j]);
            }
            input.value = val;
            input.dataset.row = String(i);
            input.dataset.col = String(j);
            td.appendChild(input);
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    container.appendChild(table);
    return container;
}
function readMatrixFromDOM(container) {
    const inputs = container.querySelectorAll('input');
    const first = inputs[0];
    if (!first)
        return [];
    const n = Math.sqrt(inputs.length);
    const mat = [];
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n; j++) {
            const idx = i * n + j;
            const inp = inputs[idx];
            const v = parseFloat(inp.value || '0');
            if (Number.isFinite(v)) {
                row.push(v);
            }
            else {
                row.push(0);
            }
        }
        mat.push(row);
    }
    return mat;
}
function setMatrixInDOM(container, mat) {
    const newNode = createMatrixInputs(mat.length, mat);
    container.innerHTML = '';
    container.appendChild(newNode);
}
function showResult(msg) {
    const result = el('result');
    result.innerText = msg;
    // Hide steps if any (simple version)
    const stepsEl = document.getElementById('steps');
    if (stepsEl)
        stepsEl.classList.add('hidden');
}
function showResultHTML(msg, element) {
    const result = el('result');
    result.innerHTML = '';
    const div = document.createElement('div');
    div.innerText = msg;
    result.appendChild(div);
    if (element) {
        result.appendChild(element);
    }
    const stepsEl = document.getElementById('steps');
    if (stepsEl)
        stepsEl.classList.add('hidden');
}
function renderMatrixTable(m) {
    const table = document.createElement('table');
    table.className = 'matrix result-matrix';
    for (const row of m) {
        const tr = document.createElement('tr');
        for (const val of row) {
            const td = document.createElement('td');
            td.textContent = val.toFixed(4);
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    return table;
}
function formatMatrix(m) {
    return m.map(row => row.map(v => v.toFixed(4)).join('\t')).join('\n');
}
window.addEventListener('DOMContentLoaded', () => {
    const sizeInp = el('size');
    const generateBtn = el('generate');
    const randomizeBtn = el('randomize');
    const clearBtn = el('clear');
    const matrixArea = el('matrix-area');
    const computeExpansion = el('compute-expansion');
    const computeElimination = el('compute-elimination');
    const computeInverse = el('compute-inverse');
    function generate() {
        let n = parseInt(sizeInp.value || '5', 10);
        if (n < 2)
            n = 2;
        if (n > 12)
            n = 12;
        const mat = [];
        for (let i = 0; i < n; i++) {
            const row = [];
            for (let j = 0; j < n; j++)
                row.push(0);
            mat.push(row);
        }
        setMatrixInDOM(matrixArea, mat);
    }
    generateBtn.addEventListener('click', () => generate());
    randomizeBtn.addEventListener('click', () => {
        let n = parseInt(sizeInp.value || '5', 10);
        if (n < 2)
            n = 2;
        if (n > 12)
            n = 12;
        const mat = randomMatrix(n, n, -5, 10); // using updated signature
        setMatrixInDOM(matrixArea, mat);
    });
    clearBtn.addEventListener('click', () => {
        generate();
    });
    computeExpansion.addEventListener('click', () => {
        const mat = readMatrixFromDOM(matrixArea);
        try {
            const t0 = performance.now();
            const det = determinantExpansion(mat);
            const t1 = performance.now();
            showResult(`Determinant (Expansion) = ${det}\nComputed in ${(t1 - t0).toFixed(2)} ms`);
        }
        catch (err) {
            showResult('Error: ' + err.message);
        }
    });
    computeElimination.addEventListener('click', () => {
        const mat = readMatrixFromDOM(matrixArea);
        try {
            const t0 = performance.now();
            const det = determinantElimination(mat);
            const t1 = performance.now();
            showResult(`Determinant (Elimination) = ${det}\nComputed in ${(t1 - t0).toFixed(2)} ms`);
        }
        catch (err) {
            showResult('Error: ' + err.message);
        }
    });
    computeInverse.addEventListener('click', () => {
        const mat = readMatrixFromDOM(matrixArea);
        try {
            const t0 = performance.now();
            const inv = inverseMatrix(mat);
            const t1 = performance.now();
            if (inv === null) {
                showResult(`Matrix is singular (Determinant is 0), Inverse does not exist.\nComputed in ${(t1 - t0).toFixed(2)} ms`);
            }
            else {
                showResultHTML(`Inverse Matrix (Computed in ${(t1 - t0).toFixed(2)} ms):`, renderMatrixTable(inv));
            }
        }
        catch (err) {
            showResult('Error: ' + err.message);
        }
    });
    // initialize
    generate();
});
