/* =====================================================
   AlgoMath - Newton-Iteration Visualizer
   Grafische Darstellung des Newton-Verfahrens
   ===================================================== */

(function () {
    'use strict';

    // Vordefinierte Funktionen
    const functions = [
        {
            id: 'quadratic',
            name: 'x² - 2 (√2 finden)',
            f: x => x * x - 2,
            df: x => 2 * x,
            root: Math.SQRT2,
            range: [-1, 3, -2, 4]
        },
        {
            id: 'cubic',
            name: 'x³ - x - 1',
            f: x => x * x * x - x - 1,
            df: x => 3 * x * x - 1,
            root: 1.3247,
            range: [-1, 2.5, -2, 3]
        },
        {
            id: 'sine',
            name: 'sin(x) - 0.5',
            f: x => Math.sin(x) - 0.5,
            df: x => Math.cos(x),
            root: Math.PI / 6,
            range: [-0.5, 2, -1.5, 1.5]
        },
        {
            id: 'exp',
            name: 'e^x - 3',
            f: x => Math.exp(x) - 3,
            df: x => Math.exp(x),
            root: Math.log(3),
            range: [-1, 2, -2, 5]
        }
    ];

    let state = {
        currentFunc: functions[0],
        x0: 1.0,
        iterations: [],
        currentStep: 0,
        maxIterations: 10,
        tolerance: 1e-10
    };

    function initNewton() {
        createNewtonSection();
        addNewtonNavLink();
        addNewtonCard();
    }

    function createNewtonSection() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('newton')) return;

        const section = document.createElement('section');
        section.id = 'newton';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard">← Zurück</button>
                <h1>🔢 Newton-Iteration</h1>
            </div>

            <div class="newton-container">
                <div class="newton-controls">
                    <div class="control-group">
                        <label>Funktion:</label>
                        <select id="newton-func" onchange="AlgoMath.Newton.selectFunction(this.value)">
                            ${functions.map(f => `<option value="${f.id}">${f.name}</option>`).join('')}
                        </select>
                    </div>
                    <div class="control-group">
                        <label>Startwert x₀:</label>
                        <input type="number" id="newton-x0" value="1.0" step="0.1" onchange="AlgoMath.Newton.setX0(this.value)">
                    </div>
                    <div class="control-group buttons">
                        <button class="btn-primary" onclick="AlgoMath.Newton.start()">▶ Start</button>
                        <button class="btn-secondary" onclick="AlgoMath.Newton.step()">→ Schritt</button>
                        <button class="btn-secondary" onclick="AlgoMath.Newton.reset()">⟲ Reset</button>
                    </div>
                </div>

                <div class="newton-formula">
                    <div class="formula-display">
                        x<sub>n+1</sub> = x<sub>n</sub> - <span class="frac"><span class="num">f(x<sub>n</sub>)</span><span class="den">f'(x<sub>n</sub>)</span></span>
                    </div>
                </div>

                <div class="newton-canvas-container">
                    <canvas id="newton-canvas" width="600" height="400"></canvas>
                </div>

                <div class="newton-table-container">
                    <h3>Iterationen:</h3>
                    <table class="newton-table" id="newton-table">
                        <thead>
                            <tr>
                                <th>n</th>
                                <th>x<sub>n</sub></th>
                                <th>f(x<sub>n</sub>)</th>
                                <th>f'(x<sub>n</sub>)</th>
                                <th>|x<sub>n+1</sub> - x<sub>n</sub>|</th>
                            </tr>
                        </thead>
                        <tbody id="newton-tbody"></tbody>
                    </table>
                </div>

                <div class="newton-info" id="newton-info">
                    <p>Wähle eine Funktion und Startwert, dann klicke "Start" oder "Schritt".</p>
                </div>
            </div>
        `;
        main.appendChild(section);

        section.querySelector('.back-btn').addEventListener('click', () => navigateToSection('dashboard'));

        // Initial draw
        setTimeout(() => drawGraph(), 100);
    }

    function selectFunction(id) {
        state.currentFunc = functions.find(f => f.id === id) || functions[0];
        reset();
    }

    function setX0(val) {
        state.x0 = parseFloat(val) || 1.0;
    }

    function reset() {
        state.iterations = [];
        state.currentStep = 0;
        updateTable();
        drawGraph();
        document.getElementById('newton-info').innerHTML = '<p>Bereit. Klicke "Start" oder "Schritt".</p>';
    }

    function start() {
        reset();
        // Run all iterations at once
        let x = state.x0;
        state.iterations = [{ n: 0, x: x, fx: state.currentFunc.f(x), dfx: state.currentFunc.df(x), delta: null }];

        for (let i = 0; i < state.maxIterations; i++) {
            const fx = state.currentFunc.f(x);
            const dfx = state.currentFunc.df(x);

            if (Math.abs(dfx) < 1e-12) {
                document.getElementById('newton-info').innerHTML = '<p class="error">⚠️ Ableitung nahe 0 - Division nicht möglich!</p>';
                break;
            }

            const xNew = x - fx / dfx;
            const delta = Math.abs(xNew - x);

            state.iterations.push({
                n: i + 1,
                x: xNew,
                fx: state.currentFunc.f(xNew),
                dfx: state.currentFunc.df(xNew),
                delta: delta
            });

            if (delta < state.tolerance) {
                document.getElementById('newton-info').innerHTML =
                    `<p class="success">✅ Konvergiert nach ${i + 1} Iterationen!</p>
                     <p>Nullstelle: x ≈ ${xNew.toFixed(10)}</p>
                     <p>Exakt: ${state.currentFunc.root.toFixed(10)}</p>`;
                break;
            }

            x = xNew;
        }

        state.currentStep = state.iterations.length - 1;
        updateTable();
        drawGraph();
    }

    function step() {
        if (state.iterations.length === 0) {
            // First step - initialize
            const x = state.x0;
            state.iterations = [{ n: 0, x: x, fx: state.currentFunc.f(x), dfx: state.currentFunc.df(x), delta: null }];
            state.currentStep = 0;
        } else if (state.currentStep < state.maxIterations) {
            // Next step
            const prev = state.iterations[state.iterations.length - 1];
            const x = prev.x;
            const fx = state.currentFunc.f(x);
            const dfx = state.currentFunc.df(x);

            if (Math.abs(dfx) < 1e-12) {
                document.getElementById('newton-info').innerHTML = '<p class="error">⚠️ Ableitung nahe 0!</p>';
                return;
            }

            const xNew = x - fx / dfx;
            const delta = Math.abs(xNew - x);

            state.iterations.push({
                n: state.iterations.length,
                x: xNew,
                fx: state.currentFunc.f(xNew),
                dfx: state.currentFunc.df(xNew),
                delta: delta
            });

            state.currentStep++;

            if (delta < state.tolerance) {
                document.getElementById('newton-info').innerHTML =
                    `<p class="success">✅ Konvergiert!</p><p>x ≈ ${xNew.toFixed(10)}</p>`;
            }
        }

        updateTable();
        drawGraph();
    }

    function updateTable() {
        const tbody = document.getElementById('newton-tbody');
        if (!tbody) return;

        tbody.innerHTML = state.iterations.map(it => `
            <tr class="${it.n === state.currentStep ? 'current' : ''}">
                <td>${it.n}</td>
                <td>${it.x.toFixed(8)}</td>
                <td>${it.fx.toFixed(8)}</td>
                <td>${it.dfx.toFixed(8)}</td>
                <td>${it.delta !== null ? it.delta.toExponential(2) : '-'}</td>
            </tr>
        `).join('');
    }

    function drawGraph() {
        const canvas = document.getElementById('newton-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        const [xMin, xMax, yMin, yMax] = state.currentFunc.range;

        // Clear
        ctx.fillStyle = '#1a1a25';
        ctx.fillRect(0, 0, w, h);

        // Transform functions
        const toCanvasX = x => (x - xMin) / (xMax - xMin) * w;
        const toCanvasY = y => h - (y - yMin) / (yMax - yMin) * h;

        // Draw grid
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;

        // Vertical lines
        for (let x = Math.ceil(xMin); x <= xMax; x++) {
            ctx.beginPath();
            ctx.moveTo(toCanvasX(x), 0);
            ctx.lineTo(toCanvasX(x), h);
            ctx.stroke();
        }

        // Horizontal lines
        for (let y = Math.ceil(yMin); y <= yMax; y++) {
            ctx.beginPath();
            ctx.moveTo(0, toCanvasY(y));
            ctx.lineTo(w, toCanvasY(y));
            ctx.stroke();
        }

        // Draw axes
        ctx.strokeStyle = '#666';
        ctx.lineWidth = 2;
        if (yMin < 0 && yMax > 0) {
            ctx.beginPath();
            ctx.moveTo(0, toCanvasY(0));
            ctx.lineTo(w, toCanvasY(0));
            ctx.stroke();
        }
        if (xMin < 0 && xMax > 0) {
            ctx.beginPath();
            ctx.moveTo(toCanvasX(0), 0);
            ctx.lineTo(toCanvasX(0), h);
            ctx.stroke();
        }

        // Draw function
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        let first = true;
        for (let px = 0; px < w; px++) {
            const x = xMin + (px / w) * (xMax - xMin);
            const y = state.currentFunc.f(x);
            const cy = toCanvasY(y);

            if (cy > -100 && cy < h + 100) {
                if (first) {
                    ctx.moveTo(px, cy);
                    first = false;
                } else {
                    ctx.lineTo(px, cy);
                }
            } else {
                first = true;
            }
        }
        ctx.stroke();

        // Draw iterations and tangents
        if (state.iterations.length > 0) {
            for (let i = 0; i < state.iterations.length - 1; i++) {
                const it = state.iterations[i];
                const nextIt = state.iterations[i + 1];

                // Point on curve
                const px = toCanvasX(it.x);
                const py = toCanvasY(it.fx);

                // Draw tangent line from (x, f(x)) to (x_new, 0)
                ctx.strokeStyle = i === state.currentStep - 1 ? '#f59e0b' : 'rgba(245, 158, 11, 0.3)';
                ctx.lineWidth = i === state.currentStep - 1 ? 2 : 1;
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(toCanvasX(nextIt.x), toCanvasY(0));
                ctx.stroke();

                // Vertical line down
                ctx.strokeStyle = 'rgba(34, 197, 94, 0.5)';
                ctx.setLineDash([5, 5]);
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(px, toCanvasY(0));
                ctx.stroke();
                ctx.setLineDash([]);

                // Point marker
                ctx.fillStyle = '#22c55e';
                ctx.beginPath();
                ctx.arc(px, py, 5, 0, Math.PI * 2);
                ctx.fill();
            }

            // Current point
            const last = state.iterations[state.iterations.length - 1];
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(toCanvasX(last.x), toCanvasY(last.fx), 7, 0, Math.PI * 2);
            ctx.fill();

            // Label
            ctx.fillStyle = '#fff';
            ctx.font = '12px sans-serif';
            ctx.fillText(`x${state.iterations.length - 1} = ${last.x.toFixed(4)}`, toCanvasX(last.x) + 10, toCanvasY(last.fx) - 10);
        }
    }

    function addNewtonNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="newton"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'newton';
            link.textContent = 'Newton';
            navLinks.insertBefore(link, navLinks.lastElementChild);
            link.addEventListener('click', (e) => { e.preventDefault(); navigateToSection('newton'); });
        }
    }

    function addNewtonCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="newton"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'newton';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 12h18M12 3v18"/>
                    <path d="M5 19l7-14 7 14"/>
                </svg>
            </div>
            <h3 class="card-title">Newton-Iteration</h3>
            <p class="card-description">Nullstellen grafisch finden</p>
            <div class="card-topics">
                <span class="topic-tag">🔢 Visualisierung</span>
                <span class="topic-tag">Numerics</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('newton'));
        container.insertBefore(card, container.lastElementChild);
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', initNewton);

    // Export
    window.AlgoMath = window.AlgoMath || {};
    AlgoMath.Newton = {
        selectFunction,
        setX0,
        start,
        step,
        reset
    };

})();

