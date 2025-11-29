# Copilot / Pair-Programming Instructions

Purpose
- Help a beginner TypeScript developer build and learn a small web app: a determinant calculator that uses Laplace expansion and Gaussian elimination.
- Serve as guidance for how I (the AI) will assist you while coding (explain, write small pieces, test, and iterate).

How we'll work
1. I will explain each step in plain, beginner-friendly terms.
2. I will provide small, focused code snippets or edits.
3. You can ask me to (a) show the code here and copy it yourself, or (b) create/edit files directly in the project—your choice.
4. After edits I will guide you to compile and run locally and help debug any issues.

Project structure (what's already here)
- `index.html` — Minimal web page that loads `dist/index.js`.
- `styles.css` — Basic styling for the matrix UI.
- `src/matrix.ts` — Matrix utilities and two determinant algorithms:
  - `determinantExpansion` (Laplace expansion, recursive) — simple to understand but slow for large matrices.
  - `determinantElimination` (Gaussian elimination with partial pivoting) — O(n^3), efficient and stable.
- `src/index.ts` — UI wiring: generate matrix inputs, read matrix values, compute determinants and show timings.
- `tsconfig.json` and `package.json` — TypeScript config and build script.

Beginner-friendly notes (TypeScript basics used)
- Files in `src` use TypeScript modules (export / import).
- Types:
  - `type Matrix = number[][]` defines a matrix as array of arrays of numbers.
  - Function parameter/return type annotations make the code safer and clearer.
- Strict mode is enabled in `tsconfig.json` to help catch bugs early.
- The build output is in `dist/` (JS files compiled by `tsc`).
- The app runs in a browser by opening `index.html` which loads compiled JS.

Suggested workflow (one small step at a time)
- Step A: Build and run the app locally (I’ll provide commands).
- Step B: Try small matrices (2x2, 3x3) and compare results of both methods.
- Step C: Add console logs or small tests to validate correctness on random matrices.
- Step D: Add optional step-by-step trace for Gaussian elimination or expansion for learning.
- Step E: (Later) Allow arbitrary numeric types, fraction support, or BigInt for precise integer determinants.

Common beginner pitfalls to watch for
- Not running `npm install` or missing the `dist` after building.
- Confusing TypeScript compile errors vs. runtime errors — I'll help interpret them.
- Laplace recursion is slow: don't use it for > 7×7 matrices in practice.

How to ask for changes
- Be specific: which file, which function, and what behavior you want changed.
- Ask me to create the file automatically if you prefer — I won't do it without your permission.

Example requests you can make now
- "Show me how to run the app and see the UI."
- "Explain how `determinantElimination` works step-by-step."
- "Add unit tests for `matrix.det` functions" (I can create test files if you allow).
- "Please add better comments and a short README" (I can provide text or create the files).

Quick next steps — run the project locally (PowerShell)
If you'd like to run what we already have, these are the commands for Windows PowerShell. Run them in the project root (`B:\CodingProjects\TypeScript\LinearAlgebraCalc`):

```powershell
# install dependencies (typescript)
npm install

# compile TypeScript to dist/
npm run build

# then open index.html in your browser (manually double-click file or use the following to open in default browser)
Start-Process .\index.html
```

Notes
- If Node/npm is not installed, install Node.js first (LTS) from nodejs.org.
- `npm install` will create `node_modules` and install TypeScript per `package.json`.
- `npm run build` runs `tsc` which uses `tsconfig.json` and outputs to `dist/`.

How I’ll help next (pick one)
- Option A: I can make small edits or add features directly in the repo.
- Option B: I can walk you through building and running the app and verifying the two determinant functions.
- Option C: I can add small improvements (example: a basic README, unit tests, or clearer inline comments) — tell me which.

Which option do you want? If you want me to continue as your pair programmer, tell me the next small action and whether you want files created in the workspace or prefer to paste code yourself.
