/* Gauß-Algorithmus Modul - Mit Fixes */
(function () {
    'use strict';

    async function startGauss() {
        const input = document.getElementById('gauss-matrix');
        const stepsDiv = document.getElementById('gauss-steps');
        if (!input || !stepsDiv) return;

        const matrix = parseMatrix(input.value);
        if (matrix.length === 0) {
            showToast(t('modules.numerics.gauss.error_empty'), 'error');
            return;
        }

        stepsDiv.innerHTML = '';
        const A = cloneMatrix(matrix);
        const n = A.length;
        const m = A[0].length;

        addStep(stepsDiv, t('modules.numerics.gauss.start_matrix'), A);

        let row = 0, col = 0;

        while (row < n && col < m - 1) {
            await sleep(400);

            let maxRow = row;
            for (let i = row + 1; i < n; i++) {
                if (Math.abs(A[i][col]) > Math.abs(A[maxRow][col])) maxRow = i;
            }

            if (Math.abs(A[maxRow][col]) < 1e-10) { col++; continue; }

            if (maxRow !== row) {
                [A[row], A[maxRow]] = [A[maxRow], A[row]];
                addStep(stepsDiv, t('modules.numerics.gauss.swap_rows', { r1: row + 1, r2: maxRow + 1 }), A);
                await sleep(400);
            }

            for (let i = row + 1; i < n; i++) {
                if (Math.abs(A[i][col]) > 1e-10) {
                    const f = A[i][col] / A[row][col];
                    for (let j = col; j < m; j++) A[i][j] -= f * A[row][j];
                    addStep(stepsDiv, t('modules.numerics.gauss.row_op', { r1: i + 1, f: f.toFixed(2), r2: row + 1 }), A);
                    await sleep(300);
                }
            }
            row++; col++;
        }

        addStep(stepsDiv, t('modules.numerics.gauss.finished'), A);
        showToast(t('modules.numerics.gauss.done'), 'success');
        if (typeof completeExercise === 'function') completeExercise();
    }

    function addStep(container, title, matrix) {
        const step = document.createElement('div');
        step.className = 'gauss-step';
        step.innerHTML = `<h4>${title}</h4>${formatMatrix(matrix)}`;
        container.appendChild(step);
        container.scrollTop = container.scrollHeight;
    }

    // =====================================================
    // LU-Zerlegung MIT PIVOT-CHECK
    // =====================================================
    function decomposeLU() {
        const input = document.getElementById('lu-matrix');
        const resultDiv = document.getElementById('lu-result');
        if (!input || !resultDiv) return;

        const A = parseMatrix(input.value);
        const n = A.length;

        // Validierung
        if (n === 0) {
            showToast(t('modules.numerics.gauss.error_empty'), 'error');
            return;
        }
        if (A[0].length !== n) {
            showToast(t('modules.numerics.lu.error_square'), 'error');
            return;
        }

        const L = Array(n).fill(0).map(() => Array(n).fill(0));
        const U = cloneMatrix(A);
        const P = Array(n).fill(0).map((_, i) => i); // Permutationsvektor

        for (let i = 0; i < n; i++) L[i][i] = 1;

        let pivotUsed = false;

        for (let k = 0; k < n - 1; k++) {
            // Pivot-Suche (Spaltenpivot)
            let maxRow = k;
            let maxVal = Math.abs(U[k][k]);

            for (let i = k + 1; i < n; i++) {
                if (Math.abs(U[i][k]) > maxVal) {
                    maxVal = Math.abs(U[i][k]);
                    maxRow = i;
                }
            }

            // Check für singuläre Matrix
            if (maxVal < 1e-10) {
                showToast(t('modules.numerics.lu.singular_warning'), 'warning');
                resultDiv.innerHTML = `
                    <div class="matrix-box" style="border-color: var(--error);">
                        <h4>${t('modules.numerics.lu.impossible')}</h4>
                        <p>${t('modules.numerics.lu.singular_desc')}</p>
                    </div>
                `;
                return;
            }

            // Zeilentausch wenn nötig
            if (maxRow !== k) {
                [U[k], U[maxRow]] = [U[maxRow], U[k]];
                // L-Einträge links vom Pivot auch tauschen
                for (let j = 0; j < k; j++) {
                    [L[k][j], L[maxRow][j]] = [L[maxRow][j], L[k][j]];
                }
                [P[k], P[maxRow]] = [P[maxRow], P[k]];
                pivotUsed = true;
            }

            // Elimination
            for (let i = k + 1; i < n; i++) {
                const f = U[i][k] / U[k][k];
                L[i][k] = f;
                for (let j = k; j < n; j++) {
                    U[i][j] -= f * U[k][j];
                }
            }
        }

        // Erstelle Permutationsmatrix für Anzeige
        const Pmat = Array(n).fill(0).map(() => Array(n).fill(0));
        for (let i = 0; i < n; i++) {
            Pmat[i][P[i]] = 1;
        }

        let html = `
            <div class="matrix-box"><h4>${t('modules.numerics.lu.l_matrix')}</h4>${formatMatrix(L)}</div>
            <div class="matrix-box"><h4>${t('modules.numerics.lu.u_matrix')}</h4>${formatMatrix(U)}</div>
        `;

        if (pivotUsed) {
            html += `
                <div class="matrix-box" style="grid-column: 1 / -1;">
                    <h4>${t('modules.numerics.lu.pivot_hint')}</h4>
                    <p>${t('modules.numerics.lu.pivot_desc')}</p>
                    <p>${t('modules.numerics.lu.perm_order', { order: P.map(i => i + 1).join(', ') })}</p>
                </div>
            `;
        } else {
            html += `
                <div class="matrix-box" style="grid-column: 1 / -1; border-color: var(--success);">
                    <h4>${t('modules.numerics.lu.success')}</h4>
                    <p>${t('modules.numerics.lu.no_pivot')}</p>
                </div>
            `;
        }

        resultDiv.innerHTML = html;
        showToast(t('modules.numerics.lu.finished'), 'success');
    }

    // =====================================================
    // Cholesky-Zerlegung MIT SPD-CHECK
    // =====================================================
    function decomposeCholesky() {
        const input = document.getElementById('cholesky-matrix');
        const resultDiv = document.getElementById('cholesky-result');
        if (!input || !resultDiv) return;

        const A = parseMatrix(input.value);
        const n = A.length;

        // Validierung
        if (n === 0) {
            showToast(t('modules.numerics.gauss.error_empty'), 'error');
            return;
        }
        if (A[0].length !== n) {
            showToast(t('modules.numerics.lu.error_square'), 'error');
            return;
        }

        // Symmetrie-Check
        let isSymmetric = true;
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < i; j++) {
                if (Math.abs(A[i][j] - A[j][i]) > 1e-10) {
                    isSymmetric = false;
                    break;
                }
            }
            if (!isSymmetric) break;
        }

        if (!isSymmetric) {
            showToast(t('modules.numerics.cholesky.not_symmetric'), 'error');
            resultDiv.innerHTML = `
                <div class="matrix-box" style="border-color: var(--error);">
                    <h4>${t('modules.numerics.cholesky.not_symmetric')}</h4>
                    <p>${t('modules.numerics.cholesky.sym_required')}</p>
                </div>
            `;
            return;
        }

        const L = Array(n).fill(0).map(() => Array(n).fill(0));
        let isPositiveDefinite = true;
        let failedAt = -1;

        for (let i = 0; i < n && isPositiveDefinite; i++) {
            for (let j = 0; j <= i && isPositiveDefinite; j++) {
                let sum = 0;
                for (let k = 0; k < j; k++) {
                    sum += L[i][k] * L[j][k];
                }

                if (i === j) {
                    const val = A[i][i] - sum;
                    if (val <= 0) {
                        isPositiveDefinite = false;
                        failedAt = i;
                    } else {
                        L[i][j] = Math.sqrt(val);
                    }
                } else {
                    if (Math.abs(L[j][j]) < 1e-10) {
                        isPositiveDefinite = false;
                        failedAt = j;
                    } else {
                        L[i][j] = (A[i][j] - sum) / L[j][j];
                    }
                }
            }
        }

        if (!isPositiveDefinite) {
            showToast(t('modules.numerics.cholesky.not_pd'), 'error');
            resultDiv.innerHTML = `
                <div class="matrix-box" style="border-color: var(--error);">
                    <h4>${t('modules.numerics.cholesky.not_pd')}</h4>
                    <p>${t('modules.numerics.cholesky.pd_fail', { i: failedAt + 1, j: failedAt + 1 })}</p>
                    <p>${t('modules.numerics.cholesky.pd_desc')}</p>
                    <ul style="margin-left: 20px; margin-top: 8px;">
                        ${t('modules.numerics.cholesky.pd_rules')}
                    </ul>
                </div>
            `;
            return;
        }

        // Erstelle Lᵀ
        const LT = Array(n).fill(0).map(() => Array(n).fill(0));
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                LT[i][j] = L[j][i];
            }
        }

        resultDiv.innerHTML = `
            <div class="matrix-box"><h4>L</h4>${formatMatrix(L)}</div>
            <div class="matrix-box"><h4>Lᵀ</h4>${formatMatrix(LT)}</div>
            <div class="matrix-box" style="grid-column: 1 / -1; border-color: var(--success);">
                <h4>${t('modules.numerics.cholesky.success')}</h4>
                <p>Cholesky-Zerlegung erfolgreich!</p>
            </div>
        `;
        showToast(t('modules.numerics.cholesky.finished'), 'success');
    }

    function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

    AlgoMath.Gauss = { start: startGauss };
    AlgoMath.LU = { decompose: decomposeLU };
    AlgoMath.Cholesky = { decompose: decomposeCholesky };
})();
