/* =====================================================
   AlgoMath Studio - Matrix Decompositions
   LU (LR) & Cholesky Trainer
   ===================================================== */

(function () {
    'use strict';

    let state = {
        size: 3,
        matrix: [[4, 12, -16], [12, 37, -43], [-16, -43, 98]], // Default symmetric pos-def example
        mode: 'lu', // 'lu' or 'cholesky'
        steps: []
    };

    function initMatrixTrainer() {
        createMatrixSection();
        addMatrixNavLink();
        addMatrixCard();
    }

    function createMatrixSection() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('matrix-trainer')) return;

        const section = document.createElement('section');
        section.id = 'matrix-trainer';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard">← ${t('buttons.back')}</button>
                <h1>${t('matrix.title')}</h1>
            </div>

            <div class="matrix-controls-top">
                <div class="toggle-group">
                    <button class="toggle-btn active" data-mode="lu" onclick="AlgoMath.Matrix.setMode('lu')">${t('matrix.mode_lu')}</button>
                    <button class="toggle-btn" data-mode="cholesky" onclick="AlgoMath.Matrix.setMode('cholesky')">${t('matrix.mode_cholesky')}</button>
                </div>
                <div class="size-control">
                    <label>${t('matrix.size')}</label>
                    <select onchange="AlgoMath.Matrix.setSize(parseInt(this.value))">
                        <option value="2">2x2</option>
                        <option value="3" selected>3x3</option>
                        <option value="4">4x4</option>
                    </select>
                </div>
            </div>

            <div class="matrix-workspace">
                <div class="matrix-input-container">
                    <h3>${t('matrix.input_label')}</h3>
                    <div id="matrix-grid" class="matrix-grid"></div>
                    <div class="matrix-actions">
                        <button class="btn-primary" onclick="AlgoMath.Matrix.calculate()">${t('matrix.btn_calc')}</button>
                        <button class="btn-secondary" onclick="AlgoMath.Matrix.randomize()">${t('matrix.btn_rand')}</button>
                    </div>
                </div>

                <div class="matrix-result-container" id="matrix-result" style="display:none;">
                    <div class="result-matrices" id="result-matrices">
                        <!-- L and U/Lt matrices will go here -->
                    </div>
                    
                    <div class="calculation-steps">
                        <h3>${t('matrix.results_title')}</h3>
                        <div id="matrix-steps" class="step-list"></div>
                    </div>
                </div>
            </div>
            
            <div class="matrix-info-box" id="algo-info">
                <!-- Info text injected via JS -->
            </div>
        `;
        main.appendChild(section);

        section.querySelector('.back-btn').addEventListener('click', () => navigateToSection('dashboard'));

        renderGrid();
        updateInfo();
    }

    function setMode(mode) {
        state.mode = mode;
        document.querySelectorAll('.toggle-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));

        // Update default matrix for mode
        if (mode === 'cholesky') {
            state.matrix = [
                [4, 12, -16],
                [12, 37, -43],
                [-16, -43, 98]
            ].slice(0, state.size).map(row => row.slice(0, state.size));
            // Adjust if size changed
            if (state.size !== 3) randomize();
        } else {
            randomize();
        }

        renderGrid();
        updateInfo();
        document.getElementById('matrix-result').style.display = 'none';
    }

    function setSize(n) {
        state.size = n;
        randomize();
        renderGrid();
        document.getElementById('matrix-result').style.display = 'none';
    }

    function renderGrid() {
        const grid = document.getElementById('matrix-grid');
        grid.style.gridTemplateColumns = `repeat(${state.size}, 1fr)`;

        grid.innerHTML = '';
        for (let i = 0; i < state.size; i++) {
            for (let j = 0; j < state.size; j++) {
                const val = state.matrix[i] && state.matrix[i][j] !== undefined ? state.matrix[i][j] : 0;
                grid.innerHTML += `
                    <input type="number" 
                           class="matrix-cell" 
                           data-row="${i}" 
                           data-col="${j}" 
                           value="${val}" 
                           onchange="AlgoMath.Matrix.updateCell(${i}, ${j}, this.value)">
                `;
            }
        }
    }

    function updateCell(r, c, val) {
        if (!state.matrix[r]) state.matrix[r] = [];
        state.matrix[r][c] = parseFloat(val) || 0;
    }

    function randomize() {
        // Create random nice integer matrix
        const mat = [];
        for (let i = 0; i < state.size; i++) {
            mat[i] = [];
            for (let j = 0; j < state.size; j++) {
                mat[i][j] = Math.floor(Math.random() * 10) - 2;
            }
        }

        if (state.mode === 'cholesky') {
            // Make Symmetric Positive Definite: A = B * B^T
            // First create lower triangular B with positive diag
            const B = [];
            for (let i = 0; i < state.size; i++) {
                B[i] = [];
                for (let j = 0; j < state.size; j++) {
                    if (j > i) B[i][j] = 0;
                    else if (i === j) B[i][j] = Math.floor(Math.random() * 3) + 2; // diag > 0
                    else B[i][j] = Math.floor(Math.random() * 4) - 2;
                }
            }

            // Multiply B * B^T
            for (let i = 0; i < state.size; i++) {
                for (let j = 0; j < state.size; j++) {
                    let sum = 0;
                    for (let k = 0; k < state.size; k++) {
                        sum += (B[i][k] || 0) * (B[j][k] || 0);
                    }
                    mat[i][j] = sum;
                }
            }
        } else {
            // Ensure non-singular (mostly) by boosting diagonal
            for (let i = 0; i < state.size; i++) {
                mat[i][i] = Math.abs(mat[i][i]) + 5;
            }
        }

        state.matrix = mat;
        renderGrid();
    }

    function updateInfo() {
        const info = document.getElementById('algo-info');
        if (state.mode === 'lu') {
            info.innerHTML = t('matrix.info_lu');
        } else {
            info.innerHTML = t('matrix.info_cholesky');
        }
    }

    function calculate() {
        const mat = JSON.parse(JSON.stringify(state.matrix)); // deep copy
        const steps = [];
        const n = state.size;

        try {
            if (state.mode === 'lu') {
                calculateLU(mat, n, steps);
            } else {
                calculateCholesky(mat, n, steps);
            }
        } catch (e) {
            steps.push({ error: e.message });
            renderResult(null, null, steps);
        }
    }

    function calculateLU(A, n, steps) {
        // Initialize L as identity, U as copy of A
        let L = Array(n).fill(0).map((_, i) => Array(n).fill(0).map((_, j) => i === j ? 1 : 0));
        let U = JSON.parse(JSON.stringify(A));

        steps.push({ type: 'info', text: t('matrix.step_start') });

        for (let k = 0; k < n - 1; k++) {
            // Check pivot
            if (Math.abs(U[k][k]) < 1e-10) {
                throw new Error(t('matrix.err_pivot', { k: k + 1 }));
            }

            for (let i = k + 1; i < n; i++) {
                // Multiplier
                const factor = U[i][k] / U[k][k];
                L[i][k] = factor;

                steps.push({
                    type: 'step',
                    text: t('matrix.step_elim', { i: i + 1, j: k + 1 }),
                    math: `l_{${i + 1},${k + 1}} = \\frac{u_{${i + 1},${k + 1}}}{u_{${k + 1},${k + 1}}} = \\frac{${U[i][k].toFixed(2)}}{${U[k][k].toFixed(2)}} = ${factor.toFixed(2)}`
                });

                // Update row i of U
                for (let j = k; j < n; j++) {
                    const oldVal = U[i][j];
                    U[i][j] = U[i][j] - factor * U[k][j];
                    if (j >= k) { // Only log meaningful updates
                        // steps.push({ type: 'substep', text: `u[${i}][${j}] = ${oldVal} - ${factor}*${U[k][j]} = ${U[i][j]}` });
                    }
                }
            }
        }

        renderResult(L, U, steps);
    }

    function calculateCholesky(A, n, steps) {
        // Check symmetry roughly
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                if (Math.abs(A[i][j] - A[j][i]) > 1e-9) {
                    throw new Error(t('matrix.err_sym'));
                }
            }
        }

        let L = Array(n).fill(0).map(() => Array(n).fill(0));

        for (let i = 0; i < n; i++) {
            for (let j = 0; j <= i; j++) {
                let sum = 0;
                for (let k = 0; k < j; k++) {
                    sum += L[i][k] * L[j][k];
                }

                if (i === j) {
                    // Diagonal element
                    const temp = A[i][i] - sum;
                    if (temp <= 0) throw new Error(t('matrix.err_posdef'));
                    L[i][j] = Math.sqrt(temp);
                    steps.push({
                        type: 'step',
                        text: t('matrix.step_diag', { i: i + 1 }),
                        math: `\\sqrt{a_{${i + 1},${i + 1}} - \\sum l_{ik}^2} = \\sqrt{${A[i][i]} - ${sum.toFixed(2)}} = ${L[i][j].toFixed(2)}`
                    });
                } else {
                    // Off-diagonal
                    L[i][j] = (A[i][j] - sum) / L[j][j];
                    steps.push({
                        type: 'step',
                        text: t('matrix.step_calc', { i: i + 1, j: j + 1 }),
                        math: `\\frac{1}{l_{${j + 1},${j + 1}}} (a_{${i + 1},${j + 1}} - \\sum l_{ik}l_{jk}) = \\dots = ${L[i][j].toFixed(2)}`
                    });
                }
            }
        }

        // Transpose L to get Lt
        let Lt = Array(n).fill(0).map((_, i) => Array(n).fill(0).map((_, j) => L[j][i]));

        renderResult(L, Lt, steps);
    }

    function renderResult(Mat1, Mat2, steps) {
        const resContainer = document.getElementById('matrix-result');
        const matsDiv = document.getElementById('result-matrices');
        const stepsDiv = document.getElementById('matrix-steps');

        resContainer.style.display = 'block';
        matsDiv.innerHTML = '';
        stepsDiv.innerHTML = '';

        if (!Mat1) { // Error case
            matsDiv.innerHTML = `<div class="error-msg">${steps[0].error}</div>`;
            return;
        }

        // Render Matrices
        const label1 = state.mode === 'lu' ? 'L' : 'L';
        const label2 = state.mode === 'lu' ? 'U' : 'Lᵀ';

        matsDiv.appendChild(createMatrixDOM(Mat1, label1));
        matsDiv.innerHTML += `<div class="math-operator">·</div>`;
        matsDiv.appendChild(createMatrixDOM(Mat2, label2));

        // Render Steps
        stepsDiv.innerHTML = steps.map(s => `
            <div class="calc-step ${s.type}">
                ${s.text ? `<div class="step-text">${renderRichText(s.text)}</div>` : ''}
                ${s.math ? `<div class="step-math">${renderMath(s.math)}</div>` : ''}
            </div>
        `).join('');
    }

    function renderMath(latex) {
        if (window.AlgoMath && AlgoMath.RichText && typeof AlgoMath.RichText.renderMath === 'function') {
            return AlgoMath.RichText.renderMath(latex);
        }
        return String(latex ?? '');
    }

    function renderRichText(text) {
        if (window.AlgoMath && AlgoMath.RichText && typeof AlgoMath.RichText.render === 'function') {
            return AlgoMath.RichText.render(text);
        }
        return String(text ?? '');
    }

    function createMatrixDOM(data, label) {
        const wrapper = document.createElement('div');
        wrapper.className = 'matrix-display-wrapper';

        wrapper.innerHTML = `<div class="matrix-label">${label} =</div>`;

        const grid = document.createElement('div');
        grid.className = 'matrix-display';
        grid.style.gridTemplateColumns = `repeat(${state.size}, 1fr)`;

        data.forEach(row => {
            row.forEach(val => {
                const cell = document.createElement('div');
                cell.className = 'matrix-val';
                cell.textContent = Number.isInteger(val) ? val : val.toFixed(2);
                grid.appendChild(cell);
            });
        });

        wrapper.appendChild(grid);
        return wrapper;
    }

    function addMatrixNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="matrix-trainer"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'matrix-trainer';
            link.textContent = 'Matrizen';
            navLinks.insertBefore(link, navLinks.lastElementChild);
            link.addEventListener('click', (e) => { e.preventDefault(); navigateToSection('matrix-trainer'); });
        }
    }

    function addMatrixCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="matrix-trainer"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'matrix-trainer';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #f97316, #ea580c);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M7 7h.01M7 12h.01M7 17h.01M12 7h.01M12 12h.01M12 17h.01M17 7h.01M17 12h.01M17 17h.01" />
                </svg>
            </div>
            <h3 class="card-title">Matrix Trainer</h3>
            <p class="card-description">LU & Cholesky Zerlegung</p>
            <div class="card-topics">
                <span class="topic-tag">🧮 Linear Algebra</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('matrix-trainer'));
        container.insertBefore(card, container.lastElementChild);
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', initMatrixTrainer);

    // Export
    window.AlgoMath = window.AlgoMath || {};
    AlgoMath.Matrix = {
        setMode,
        setSize,
        updateCell,
        calculate,
        randomize
    };

})();
