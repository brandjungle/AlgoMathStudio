/* =====================================================
   AlgoMath - Algorithmen Animationen (Interaktiv)
   State-Machine basiert für Schritt-für-Schritt Steuerung
   ===================================================== */

(function () {
    'use strict';

    // Globaler State für alle Animationen
    const animState = {
        pruefer: { steps: [], current: 0, total: 0 },
        kruskal: { steps: [], current: 0, total: 0 },
        search: { steps: [], current: 0, total: 0 },
        dijkstra: { steps: [], current: 0, total: 0 }
    };

    function initAnimations() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('animationen')) return;

        const section = document.createElement('section');
        section.id = 'animationen';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard">← Zurück</button>
                <h1>🎬 Interaktive Algorithmen</h1>
            </div>
            
            <div class="animation-grid">
                <!-- Prüfer-Code -->
                <div class="animation-card">
                    <h2 data-i18n="modules.animations.pruefer.title">🌳 Prüfer-Code</h2>
                    <p data-i18n="modules.animations.pruefer.desc">Baum ➜ Prüfer-Code Codierung</p>
                    <div class="anim-viewport">
                        <svg width="300" height="220" id="pruefer-svg"></svg>
                    </div>
                    <div class="anim-info" id="pruefer-info" data-i18n="modules.animations.pruefer.info_start">Drücke Start um zu beginnen</div>
                    <div class="anim-code-display"><span data-i18n="common.code">Code</span>: <span id="pruefer-code-val">[]</span></div>
                    <div class="anim-controls">
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('pruefer', 'first')">⏮</button>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('pruefer', 'prev')">◀</button>
                        <span class="step-count" id="pruefer-step">0 / 0</span>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('pruefer', 'next')">▶</button>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('pruefer', 'last')">⏭</button>
                        <button class="btn-secondary btn-sm" onclick="AlgoMath.Animations.initPruefer()"><span data-i18n="buttons.new">Neu</span></button>
                    </div>
                </div>
                
                <!-- Kruskal MST -->
                <div class="animation-card">
                    <h2 data-i18n="modules.animations.kruskal.title">🔗 Kruskal MST</h2>
                    <p data-i18n="modules.animations.kruskal.desc">Minimaler Spannbaum (Greedy)</p>
                    <div class="anim-viewport">
                        <svg width="300" height="220" id="kruskal-svg"></svg>
                    </div>
                    <div class="anim-info" id="kruskal-info" data-i18n="modules.animations.kruskal.info_start">Kanten werden sortiert...</div>
                    <div class="anim-code-display" id="kruskal-status">MST Gewicht: 0</div>
                    <div class="anim-controls">
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('kruskal', 'first')">⏮</button>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('kruskal', 'prev')">◀</button>
                        <span class="step-count" id="kruskal-step">0 / 0</span>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('kruskal', 'next')">▶</button>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('kruskal', 'last')">⏭</button>
                        <button class="btn-secondary btn-sm" onclick="AlgoMath.Animations.initKruskal()"><span data-i18n="buttons.new">Neu</span></button>
                    </div>
                </div>
                
                <!-- BFS/DFS -->
                <div class="animation-card">
                    <h2 data-i18n="modules.animations.search.title">🔍 BFS & DFS</h2>
                    <p data-i18n="modules.animations.search.desc">Graph Durchmusterung</p>
                    <div class="anim-viewport">
                        <svg width="300" height="220" id="search-svg"></svg>
                    </div>
                    <div class="anim-type-select">
                        <button class="btn-sm active" id="btn-bfs" onclick="AlgoMath.Animations.initSearch('BFS')">BFS</button>
                        <button class="btn-sm" id="btn-dfs" onclick="AlgoMath.Animations.initSearch('DFS')">DFS</button>
                    </div>
                    <div class="anim-info" id="search-info" data-i18n="modules.animations.search.info_start">Startknoten wählen...</div>
                    <div class="anim-code-display" id="search-queue">Queue: []</div>
                    <div class="anim-controls">
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('search', 'first')">⏮</button>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('search', 'prev')">◀</button>
                        <span class="step-count" id="search-step">0 / 0</span>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('search', 'next')">▶</button>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('search', 'last')">⏭</button>
                    </div>
                </div>
                
                <!-- Dijkstra -->
                <div class="animation-card">
                    <h2 data-i18n="modules.animations.dijkstra.title">🛤️ Dijkstra</h2>
                    <p data-i18n="modules.animations.dijkstra.desc">Kürzeste Wege von A</p>
                    <div class="anim-viewport">
                        <svg width="300" height="220" id="dijkstra-svg"></svg>
                    </div>
                    <div class="anim-info" id="dijkstra-info" data-i18n="modules.animations.dijkstra.info_start">Startknoten: A</div>
                    <div class="anim-code-display" id="dijkstra-dist">Dist: A=0, B=∞, C=∞, D=∞</div>
                    <div class="anim-controls">
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('dijkstra', 'first')">⏮</button>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('dijkstra', 'prev')">◀</button>
                        <span class="step-count" id="dijkstra-step">0 / 0</span>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('dijkstra', 'next')">▶</button>
                        <button class="btn-icon" onclick="AlgoMath.Animations.control('dijkstra', 'last')">⏭</button>
                        <button class="btn-secondary btn-sm" onclick="AlgoMath.Animations.initDijkstra()"><span data-i18n="buttons.new">Neu</span></button>
                    </div>
                </div>
            </div>
        `;
        main.appendChild(section);

        section.querySelector('.back-btn').addEventListener('click', () => navigateToSection('dashboard'));
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }
        addAnimationsNavLink();
        addAnimationsCard();

        // Init all
        setTimeout(() => {
            initPrueferAlgorithm();
            initKruskalAlgorithm();
            initSearchAlgorithm('BFS');
            initDijkstraAlgorithm();
        }, 100);
    }

    // --- Helper: Control Dispatcher ---
    function control(algo, action) {
        const state = animState[algo];
        if (!state || state.steps.length === 0) return;

        if (action === 'next' && state.current < state.total - 1) state.current++;
        if (action === 'prev' && state.current > 0) state.current--;
        if (action === 'first') state.current = 0;
        if (action === 'last') state.current = state.total - 1;

        updateUI(algo);
    }

    function updateUI(algo) {
        const state = animState[algo];
        const step = state.steps[state.current];

        // Update Counter
        document.getElementById(`${algo}-step`).textContent = `${state.current + 1} / ${state.total}`;

        // Render
        if (step.render) step.render();

        // Info Text with i18n
        if (step.msgKey) {
            const msg = window.t ? t(step.msgKey, step.msgParams) : step.msgKey;
            document.getElementById(`${algo}-info`).textContent = msg;
        } else if (step.msg) {
            document.getElementById(`${algo}-info`).textContent = step.msg;
        }

        // Update specific UI elems
        if (algo === 'pruefer') {
            document.getElementById('pruefer-code-val').textContent = `[${step.code.join(', ')}]`;
        }
        if (algo === 'kruskal') {
            document.getElementById('kruskal-status').textContent = `MST ${window.t ? t('modules.graphs.weight') || 'Gewicht' : 'Gewicht'}: ${step.weight}`;
        }
        if (algo === 'search') {
            const label = step.type === 'BFS' ? 'Queue' : 'Stack';
            document.getElementById('search-queue').textContent = `${label}: [${step.structure.join(', ')}]`;
        }
        if (algo === 'dijkstra') {
            const d = step.dist;
            document.getElementById('dijkstra-dist').textContent =
                `Dist: A=${d.A}, B=${d.B === Infinity ? '∞' : d.B}, C=${d.C === Infinity ? '∞' : d.C}, D=${d.D === Infinity ? '∞' : d.D}`;
        }
    }

    // =====================================================
    // 1. Prüfer-Code Logic
    // =====================================================
    function initPrueferAlgorithm() {
        const nodes = [
            { id: 1, x: 150, y: 30 }, { id: 2, x: 80, y: 100 },
            { id: 3, x: 220, y: 100 }, { id: 4, x: 40, y: 170 },
            { id: 5, x: 120, y: 170 }
        ];
        // Kanten: 1-2, 1-3, 2-4, 2-5
        const initialEdges = [[1, 2], [1, 3], [2, 4], [2, 5]];

        const steps = [];

        // Simulation der Schritte
        let currentEdges = [...initialEdges];
        let remainingNodes = [1, 2, 3, 4, 5];
        let code = [];

        // Step 0: Start
        steps.push({
            msgKey: 'modules.animations.pruefer.start_step',
            code: [],
            edges: [...currentEdges],
            nodes: [...remainingNodes],
            highlight: [],
            render: () => drawPruefer(nodes, currentEdges, remainingNodes, [])
        });

        // Loop n-2 times
        for (let i = 0; i < 3; i++) {
            // Finde Blatt (Grad 1)
            const degrees = {};
            remainingNodes.forEach(n => degrees[n] = 0);
            currentEdges.forEach(([u, v]) => { degrees[u]++; degrees[v]++; });

            const leaves = remainingNodes.filter(n => degrees[n] === 1).sort((a, b) => a - b);
            const leaf = leaves[0];

            // Finde Nachbar
            const edge = currentEdges.find(e => e.includes(leaf));
            const neighbor = edge[0] === leaf ? edge[1] : edge[0];

            // Step: Markiere Blatt
            steps.push({
                msgKey: 'modules.animations.pruefer.select_leaf',
                msgParams: { leaf },
                code: [...code],
                edges: [...currentEdges],
                nodes: [...remainingNodes],
                highlight: [leaf],
                render: () => drawPruefer(nodes, currentEdges, remainingNodes, [leaf]) // Highlight leaf
            });

            // Entferne Blatt und füge Nachbar zu Code hinzu
            code.push(neighbor);
            currentEdges = currentEdges.filter(e => e !== edge);
            remainingNodes = remainingNodes.filter(n => n !== leaf);

            // Step: Entfernt
            const currentCodeCapture = [...code];
            const currentEdgesCapture = [...currentEdges];
            const currentNodesCapture = [...remainingNodes];

            steps.push({
                msgKey: 'modules.animations.pruefer.remove_leaf',
                msgParams: { leaf, neighbor },
                code: currentCodeCapture,
                edges: currentEdgesCapture,
                nodes: currentNodesCapture,
                highlight: [],
                render: () => drawPruefer(nodes, currentEdgesCapture, currentNodesCapture, [])
            });
        }

        // Finale
        steps.push({
            msgKey: 'modules.animations.pruefer.finished',
            code: [...code],
            edges: currentEdges,
            nodes: remainingNodes,
            highlight: [],
            render: () => drawPruefer(nodes, currentEdges, remainingNodes, [], true)
        });

        animState.pruefer.steps = steps;
        animState.pruefer.total = steps.length;
        animState.pruefer.current = 0;
        updateUI('pruefer');
    }

    function drawPruefer(allNodes, edges, activeNodes, highlight, success = false) {
        const svg = document.getElementById('pruefer-svg');
        if (!svg) return;
        let html = '';

        // Edges
        edges.forEach(([u, v]) => {
            const n1 = allNodes.find(n => n.id === u);
            const n2 = allNodes.find(n => n.id === v);
            html += `<line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="${success ? '#10b981' : '#4b5563'}" stroke-width="3"/>`;
        });

        // Nodes
        allNodes.forEach(n => {
            if (!activeNodes.includes(n.id) && !highlight.includes(n.id)) return; // Don't draw removed
            const color = highlight.includes(n.id) ? '#ef4444' : (success ? '#10b981' : '#6366f1');
            html += `<circle cx="${n.x}" cy="${n.y}" r="18" fill="${color}" stroke="white" stroke-width="2"/>`;
            html += `<text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="white" font-weight="bold">${n.id}</text>`;
        });
        svg.innerHTML = html;
    }

    // =====================================================
    // 2. Kruskal Logic
    // =====================================================
    function initKruskalAlgorithm() {
        const nodes = [
            { id: 'A', x: 50, y: 110 }, { id: 'B', x: 150, y: 40 },
            { id: 'C', x: 250, y: 110 }, { id: 'D', x: 150, y: 180 }
        ];
        const allEdges = [
            { u: 'A', v: 'B', w: 1 }, { u: 'B', v: 'C', w: 2 },
            { u: 'A', v: 'D', w: 3 }, { u: 'B', v: 'D', w: 4 },
            { u: 'C', v: 'D', w: 5 }
        ]; // Bereits sortiert für Demo

        const steps = [];
        let mst = [];
        let weight = 0;
        const parent = { A: 'A', B: 'B', C: 'C', D: 'D' };
        function find(i) { return parent[i] === i ? i : find(parent[i]); }
        function union(i, j) { parent[find(i)] = find(j); }

        // Start
        steps.push({
            msgKey: "modules.animations.kruskal.sort_step",
            msgParams: { edges: "1, 2, 3, 4, 5" },
            weight: 0,
            render: () => drawKruskal(nodes, allEdges, [], null)
        });

        for (let edge of allEdges) {
            // Highlight checking
            const currentMST = [...mst];
            const currentWeight = weight;

            steps.push({
                msgKey: "modules.animations.kruskal.check_edge",
                msgParams: { u: edge.u, v: edge.v, w: edge.w },
                weight: currentWeight,
                render: () => drawKruskal(nodes, allEdges, currentMST, edge, '#f59e0b') // yellow
            });

            if (find(edge.u) !== find(edge.v)) {
                union(edge.u, edge.v);
                mst.push(edge);
                weight += edge.w;

                // Added
                steps.push({
                    msgKey: "modules.animations.kruskal.add_edge",
                    msgParams: { u: edge.u, v: edge.v },
                    weight: weight,
                    render: () => drawKruskal(nodes, allEdges, [...mst], null)
                });
            } else {
                // Rejected
                steps.push({
                    msgKey: "modules.animations.kruskal.reject_edge",
                    msgParams: { u: edge.u, v: edge.v },
                    weight: weight,
                    render: () => drawKruskal(nodes, allEdges, currentMST, edge, '#ef4444') // red
                });
            }
        }

        // Finish
        steps.push({
            msgKey: "modules.animations.kruskal.finished",
            msgParams: { weight: weight },
            weight: weight,
            render: () => drawKruskal(nodes, allEdges, [...mst], null, true)
        });

        animState.kruskal = { steps, total: steps.length, current: 0 };
        updateUI('kruskal');
    }

    function drawKruskal(nodes, allEdges, mst, activeEdge, activeColor) {
        const svg = document.getElementById('kruskal-svg');
        if (!svg) return;
        let html = '';

        // Draw all edges grey first
        allEdges.forEach(e => {
            const n1 = nodes.find(n => n.id === e.u);
            const n2 = nodes.find(n => n.id === e.v);
            let color = '#374151'; // default grey
            let width = 2;

            if (mst.includes(e)) { color = '#10b981'; width = 4; } // Green MST
            if (activeEdge === e) { color = activeColor; width = 4; } // Active

            html += `<line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="${color}" stroke-width="${width}"/>`;
            html += `<text x="${(n1.x + n2.x) / 2}" y="${(n1.y + n2.y) / 2 - 5}" fill="white" font-size="12" text-anchor="middle">${e.w}</text>`;
        });

        nodes.forEach(n => {
            html += `<circle cx="${n.x}" cy="${n.y}" r="15" fill="#6366f1" stroke="white" stroke-width="2"/>`;
            html += `<text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="white" font-weight="bold">${n.id}</text>`;
        });
        svg.innerHTML = html;
    }

    // =====================================================
    // 3. Search Logic (BFS/DFS)
    // =====================================================
    function initSearchAlgorithm(type) {
        // Toggle Buttons
        document.getElementById('btn-bfs').className = type === 'BFS' ? 'btn-sm active' : 'btn-sm';
        document.getElementById('btn-dfs').className = type === 'DFS' ? 'btn-sm active' : 'btn-sm';

        const nodes = [
            { id: 1, x: 150, y: 30 }, { id: 2, x: 80, y: 100 },
            { id: 3, x: 220, y: 100 }, { id: 4, x: 40, y: 170 },
            { id: 5, x: 120, y: 170 }, { id: 6, x: 260, y: 170 }
        ];
        const edges = [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]];
        const adj = { 1: [2, 3], 2: [1, 4, 5], 3: [1, 6], 4: [2], 5: [2], 6: [3] };

        const steps = [];
        let visited = [];
        let structure = [1]; // Queue or Stack

        steps.push({
            msgKey: "modules.animations.search.start_step",
            msgParams: { node: 1, struct: type === 'BFS' ? 'Queue' : 'Stack' },
            visited: [],
            structure: [1],
            active: null,
            type: type,
            render: () => drawSearch(nodes, edges, [], 1)
        });

        while (structure.length > 0) {
            // Get node
            let currentStr = [...structure];
            let u;
            if (type === 'BFS') u = structure.shift(); // Dequeue
            else u = structure.pop(); // Pop

            if (visited.includes(u)) continue;

            // Just visited
            let justVisited = [...visited, u];
            steps.push({
                msgKey: "modules.animations.search.visit",
                msgParams: { node: u },
                visited: justVisited,
                structure: [...structure],
                active: u,
                type: type,
                render: () => drawSearch(nodes, edges, justVisited, u)
            });
            visited = justVisited;

            // Add neighbors
            let neighbors = adj[u];
            // Sort for deterministic behavior
            if (type === 'BFS') neighbors.sort((a, b) => a - b);
            else neighbors.sort((a, b) => b - a); // Reverse for Stack

            let added = [];
            for (let v of neighbors) {
                if (!visited.includes(v)) { // Simplified: In real DFS we check visited on pop, but this visualizes better
                    if (type === 'BFS' && !structure.includes(v)) {
                        structure.push(v);
                        added.push(v);
                    } else if (type === 'DFS' && !structure.includes(v)) { // Simplified DFS
                        structure.push(v);
                        added.push(v);
                    }
                }
            }

            if (added.length > 0) {
                steps.push({
                    msgKey: "modules.animations.search.add_neighbors",
                    msgParams: { neighbors: added.join(', '), struct: type === 'BFS' ? 'Queue' : 'Stack' },
                    visited: [...visited],
                    structure: [...structure],
                    active: u,
                    type: type,
                    render: () => drawSearch(nodes, edges, visited, u)
                });
            }
        }

        steps.push({
            msgKey: "modules.animations.search.finished",
            visited: [...visited],
            structure: [],
            active: null,
            type: type,
            render: () => drawSearch(nodes, edges, visited, null, true)
        });

        animState.search = { steps, total: steps.length, current: 0 };
        updateUI('search');
    }

    function drawSearch(nodes, edges, visited, active, done = false) {
        const svg = document.getElementById('search-svg');
        if (!svg) return;
        let html = '';

        edges.forEach(([u, v]) => {
            html += `<line x1="${nodes[u - 1].x}" y1="${nodes[u - 1].y}" x2="${nodes[v - 1].x}" y2="${nodes[v - 1].y}" stroke="#4b5563" stroke-width="2"/>`;
        });

        nodes.forEach(n => {
            let color = '#6366f1';
            let stroke = 'white';
            if (visited.includes(n.id)) color = '#10b981'; // Green visited
            if (n.id === active) { color = '#f59e0b'; stroke = '#fef3c7'; } // Active

            html += `<circle cx="${n.x}" cy="${n.y}" r="18" fill="${color}" stroke="${stroke}" stroke-width="2"/>`;
            html += `<text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="white" font-weight="bold">${n.id}</text>`;
        });
        svg.innerHTML = html;
    }

    // Boilerplate for Navigation etc.
    function addAnimationsNavLink() { /* ... existing ... */
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="animationen"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'animationen';
            link.textContent = 'Animationen';
            navLinks.insertBefore(link, navLinks.lastElementChild);
            link.addEventListener('click', (e) => { e.preventDefault(); navigateToSection('animationen'); });
        }
    }

    function addAnimationsCard() { /* ... existing ... */
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="animationen"]')) return;
        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'animationen';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #f59e0b, #ef4444);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
            </div>
            <h3 class="card-title">Interaktive Simulationen</h3>
            <p class="card-description">Algorithmen Schritt-für-Schritt steuern</p>
            <div class="card-topics"><span class="topic-tag">Prüfer</span><span class="topic-tag">Kruskal</span></div>
        `;
        card.addEventListener('click', () => navigateToSection('animationen'));
        container.insertBefore(card, container.lastElementChild);
    }

    // =====================================================
    // 4. Dijkstra Logic
    // =====================================================
    function initDijkstraAlgorithm() {
        const nodes = [
            { id: 'A', x: 50, y: 110 }, { id: 'B', x: 150, y: 40 },
            { id: 'C', x: 250, y: 110 }, { id: 'D', x: 150, y: 180 }
        ];
        const edges = [
            { u: 'A', v: 'B', w: 1 }, { u: 'B', v: 'C', w: 3 },
            { u: 'A', v: 'D', w: 4 }, { u: 'B', v: 'D', w: 2 },
            { u: 'D', v: 'C', w: 1 }
        ];
        const adj = {
            'A': [['B', 1], ['D', 4]],
            'B': [['A', 1], ['C', 3], ['D', 2]],
            'C': [['B', 3], ['D', 1]],
            'D': [['A', 4], ['B', 2], ['C', 1]]
        };

        const steps = [];
        let dist = { A: 0, B: Infinity, C: Infinity, D: Infinity };
        let prev = { A: null, B: null, C: null, D: null };
        let visited = [];
        let pq = ['A', 'B', 'C', 'D'];

        // Step 0
        steps.push({
            msgKey: 'modules.animations.dijkstra.start_step',
            dist: { ...dist },
            visited: [],
            active: 'A',
            render: () => drawDijkstra(nodes, edges, { ...dist }, [], 'A')
        });

        while (pq.length > 0) {
            // Pick min unvisited
            pq.sort((a, b) => dist[a] - dist[b]);
            const u = pq.shift();
            if (dist[u] === Infinity) break;

            visited.push(u);
            const currentDist = { ...dist };
            const currentVisited = [...visited];

            steps.push({
                msgKey: 'modules.animations.dijkstra.select_node',
                msgParams: { node: u, dist: dist[u] },
                dist: currentDist,
                visited: currentVisited,
                active: u,
                render: () => drawDijkstra(nodes, edges, currentDist, currentVisited, u)
            });

            // Relax neighbors
            for (let [v, w] of adj[u]) {
                if (visited.includes(v)) continue;
                const newDist = dist[u] + w;
                if (newDist < dist[v]) {
                    dist[v] = newDist;
                    prev[v] = u;

                    const updatedDist = { ...dist };
                    steps.push({
                        msgKey: 'modules.animations.dijkstra.relax',
                        msgParams: { v, distU: dist[u], w, newDist, distV: dist[v] === Infinity ? '∞' : dist[v] },
                        dist: updatedDist,
                        visited: [...visited],
                        active: v,
                        render: () => drawDijkstra(nodes, edges, updatedDist, [...visited], v)
                    });
                }
            }
        }

        // Final
        steps.push({
            msgKey: 'modules.animations.dijkstra.finished',
            dist: { ...dist },
            visited: [...visited],
            active: null,
            render: () => drawDijkstra(nodes, edges, dist, visited, null, true)
        });

        animState.dijkstra = { steps, total: steps.length, current: 0 };
        updateDijkstraUI();
    }

    function updateDijkstraUI() {
        const state = animState.dijkstra;
        if (!state || state.steps.length === 0) return;
        const step = state.steps[state.current];

        document.getElementById('dijkstra-step').textContent = `${state.current + 1} / ${state.total}`;

        if (step.msgKey) {
            const msg = window.t ? t(step.msgKey, step.msgParams) : step.msgKey;
            document.getElementById('dijkstra-info').textContent = msg;
        } else if (step.msg) {
            document.getElementById('dijkstra-info').textContent = step.msg;
        }

        const d = step.dist;
        document.getElementById('dijkstra-dist').textContent =
            `Dist: A=${d.A}, B=${d.B === Infinity ? '∞' : d.B}, C=${d.C === Infinity ? '∞' : d.C}, D=${d.D === Infinity ? '∞' : d.D}`;

        if (step.render) step.render();
    }

    function drawDijkstra(nodes, edges, dist, visited, active, done = false) {
        const svg = document.getElementById('dijkstra-svg');
        if (!svg) return;
        let html = '';

        // Edges
        edges.forEach(e => {
            const n1 = nodes.find(n => n.id === e.u);
            const n2 = nodes.find(n => n.id === e.v);
            html += `<line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="#4b5563" stroke-width="2"/>`;
            html += `<text x="${(n1.x + n2.x) / 2}" y="${(n1.y + n2.y) / 2 - 5}" fill="#9ca3af" font-size="11" text-anchor="middle">${e.w}</text>`;
        });

        // Nodes with labels
        nodes.forEach(n => {
            let color = '#6366f1';
            if (visited.includes(n.id)) color = '#10b981';
            if (n.id === active) color = '#f59e0b';
            if (done) color = '#10b981';

            html += `<circle cx="${n.x}" cy="${n.y}" r="20" fill="${color}" stroke="white" stroke-width="2"/>`;
            html += `<text x="${n.x}" y="${n.y - 3}" text-anchor="middle" fill="white" font-weight="bold" font-size="12">${n.id}</text>`;
            html += `<text x="${n.x}" y="${n.y + 10}" text-anchor="middle" fill="white" font-size="10">${dist[n.id] === Infinity ? '∞' : dist[n.id]}</text>`;
        });
        svg.innerHTML = html;
    }

    // Export
    AlgoMath.Animations = {
        control,
        initPruefer: initPrueferAlgorithm,
        initKruskal: initKruskalAlgorithm,
        initSearch: initSearchAlgorithm,
        initDijkstra: initDijkstraAlgorithm
    };

    // Init
    document.addEventListener('DOMContentLoaded', initAnimations);

})();
