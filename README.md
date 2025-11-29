# Linear Algebra Calculator

This project is a simple web-based calculator built with TypeScript that performs linear algebra operations on square matrices. It runs entirely in the browser without external libraries.

## Features & Methods

### 1. Determinant by Laplace Expansion
**Theory:**  
Laplace expansion (or cofactor expansion) calculates the determinant of an $n \times n$ matrix by breaking it down into smaller $(n-1) \times (n-1)$ matrices recursively.
- For a matrix $A$, the determinant is the sum of the products of the elements of any row (or column) and their corresponding cofactors.
- **Formula:** $\det(A) = \sum_{j=1}^{n} (-1)^{i+j} a_{ij} \det(M_{ij})$
- This method is simple to understand but computationally expensive ($O(n!)$), making it slow for large matrices.

**Code Implementation:**
The function `determinantExpansion` uses recursion:
- **Base Case:** If $n=1$, return the value. If $n=2$, return $ad - bc$.
- **Recursive Step:** Loop through the first row, create submatrices (minors), and sum the results with alternating signs.

### 2. Determinant by Gaussian Elimination
**Theory:**  
Gaussian elimination transforms the matrix into an **upper triangular matrix** (where all elements below the main diagonal are zero) using row operations.
- Once in this form, the determinant is simply the product of the diagonal elements.
- We use **Partial Pivoting** (swapping rows to move the largest absolute value to the pivot position) to avoid division by zero and improve numerical stability.
- **Complexity:** $O(n^3)$, which is much faster than expansion for larger matrices.

**Code Implementation:**
The function `determinantElimination`:
1. Iterates through each column to find the best pivot.
2. Swaps rows if necessary (flipping the sign of the determinant).
3. Eliminates values below the pivot by subtracting multiples of the pivot row.
4. Multiplies the diagonal elements to get the final result.

### 3. Inverse Matrix (Gauss-Jordan Elimination)
**Theory:**  
To find the inverse of matrix $A$, we augment it with the Identity matrix $I$ to form $[A | I]$.
- We apply row operations to transform $A$ into the Identity matrix $I$.
- The same operations transform $I$ into $A^{-1}$.
- If the determinant is zero (singular matrix), no inverse exists.

**Code Implementation:**
The function `inverseMatrix`:
1. Creates an augmented system (conceptually side-by-side).
2. Performs row operations to get 1s on the diagonal and 0s everywhere else.
3. Returns the transformed right-side matrix as the inverse.

---

## Helper Functions
- `createMatrix`: Generates a matrix filled with a default value.
- `randomMatrix`: Generates a matrix with random integers for testing.
- `cloneMatrix`: Creates a deep copy of a matrix to prevent modifying the original input.
- `isSquareMatrix`: Validates that the input has equal rows and columns.

---

## Example Usage

### Input Matrix (3x3)
$$
A = \begin{bmatrix} 
2 & -1 & 0 \\
-1 & 2 & -1 \\
0 & -1 & 2 
\end{bmatrix}
$$

### 1. Determinant
**Result:** `4`

### 2. Inverse Matrix
**Result:**
$$
A^{-1} = \begin{bmatrix} 
0.75 & 0.50 & 0.25 \\
0.50 & 1.00 & 0.50 \\
0.25 & 0.50 & 0.75 
\end{bmatrix}
$$

---

## How to Run
1. Install dependencies: `npm install`
2. Build the project: `npm run build`
3. Start a local server (browsers block modules on local files):
   ```powershell
   npx serve
   ```
4. Open the provided URL (e.g., `http://localhost:3000`) in your browser.
