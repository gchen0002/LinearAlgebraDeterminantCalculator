// matrix is a 2D array of numbers
export type Matrix = number[][];

// helper function to create a matrix with given rows and columns, filled with a specified value
export function createMatrix(rows: number, cols: number, fillValue: number = 0): Matrix {
    const matrix: Matrix = [];
    for(let i = 0; i < rows; i++){
        const row: number[] = [];
        for(let j = 0; j < cols; j++){
            row.push(fillValue);
        }
        matrix.push(row);
    }
    return matrix;
}

// helper function to check if a matrix is square
export function isSquareMatrix(matrix: Matrix): boolean {
    return matrix.length > 0 && matrix.length === matrix[0].length;
}

// helper function to clone a matrix
export function cloneMatrix(matrix: Matrix): Matrix {
    return matrix.map(row => row.slice());
}

// helper function for random matrix for testing
export function randomMatrix(rows: number, cols: number, min: number = 0, numer = 10): Matrix {
    const matrix: Matrix = [];
    for(let i = 0; i < rows; i++){
        const row: number[] = [];
        for(let j = 0; j < cols; j++){
            row.push(Math.floor(Math.random() * (numer - min)) + min);
        }
        matrix.push(row);
    }
    return matrix;
}

// Laplace expansion / row expansion recursive function
export function determinantExpansion(matrix: Matrix): number {
    // Ensure the matrix is square
    if (!isSquareMatrix(matrix)) {
        throw new Error("Matrix must be square to compute determinant.");
    }
    const n = matrix.length;
    // base cases
    if (n === 1) {
        return matrix[0][0];
    }
    // 2x2 matrix equation
    if (n === 2) {
        return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    }

    let det = 0;
    for (let j = 0; j < n; j++) {
        // Create the minor matrix (submatrix)
        const minor: Matrix = [];
        for (let i = 1; i < n; i++) {
            const row: number[] = [];
            for (let k = 0; k < n; k++) {
                if (k !== j) {
                    row.push(matrix[i][k]);
                }
            }
            minor.push(row);
        }

        // Calculate sign
        let sign = 1;
        if (j % 2 !== 0) {
            sign = -1;
        }

        det = det + sign * matrix[0][j] * determinantExpansion(minor);
    }
    return det;
}

// Gaussian elimination (Row Elimination Method)
export function determinantElimination(matrix: Matrix): number {
    if (!isSquareMatrix(matrix)) {
        throw new Error("Matrix must be square.");
    }
    const n = matrix.length;
    const m = cloneMatrix(matrix);
    let detSign = 1;

    for (let i = 0; i < n; i++) {
        // Find pivot
        let pivotRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(m[k][i]) > Math.abs(m[pivotRow][i])) {
                pivotRow = k;
            }
        }

        // Swap rows if needed
        if (pivotRow !== i) {
            const temp = m[i];
            m[i] = m[pivotRow];
            m[pivotRow] = temp;
            detSign = detSign * -1;
        }

        // Check if pivot is zero (singular matrix)
        if (Math.abs(m[i][i]) < 1e-12) {
            return 0;
        }

        // Eliminate rows below
        for (let k = i + 1; k < n; k++) {
            const factor = m[k][i] / m[i][i];
            for (let j = i; j < n; j++) {
                m[k][j] = m[k][j] - factor * m[i][j];
            }
        }
    }

    let det = detSign;
    for (let i = 0; i < n; i++) {
        det = det * m[i][i];
    }
    return det;
}

// Inverse Matrix using Gauss-Jordan (Side by side A and I)
export function inverseMatrix(matrix: Matrix): Matrix | null {
    if (!isSquareMatrix(matrix)) {
        throw new Error("Matrix must be square.");
    }
    const n = matrix.length;
    const m = cloneMatrix(matrix);
    
    // Create Identity matrix
    const inv = createMatrix(n, n, 0);
    for (let i = 0; i < n; i++) {
        inv[i][i] = 1;
    }

    for (let i = 0; i < n; i++) {
        // Find pivot
        let pivotRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(m[k][i]) > Math.abs(m[pivotRow][i])) {
                pivotRow = k;
            }
        }

        // If pivot is zero, matrix is singular, no inverse
        if (Math.abs(m[pivotRow][i]) < 1e-12) {
            return null;
        }

        // Swap rows in both matrices
        if (pivotRow !== i) {
            const tempM = m[i];
            m[i] = m[pivotRow];
            m[pivotRow] = tempM;

            const tempInv = inv[i];
            inv[i] = inv[pivotRow];
            inv[pivotRow] = tempInv;
        }

        // Scale row so pivot becomes 1
        const pivot = m[i][i];
        for (let j = 0; j < n; j++) {
            m[i][j] = m[i][j] / pivot;
            inv[i][j] = inv[i][j] / pivot;
        }

        // Eliminate other rows (above and below)
        for (let k = 0; k < n; k++) {
            if (k !== i) {
                const factor = m[k][i];
                for (let j = 0; j < n; j++) {
                    m[k][j] = m[k][j] - factor * m[i][j];
                    inv[k][j] = inv[k][j] - factor * inv[i][j];
                }
            }
        }
    }
    return inv;
}
