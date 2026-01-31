/* =====================================================
   AlgoMath - Interactive Mindmap
   Programmierte Mindmap mit klickbaren Knoten
   ===================================================== */

(function () {
    'use strict';

    // Mindmap-Struktur basierend auf User-Input
    const mindmapData = {
        title: { de: "Algo Math Prüfungsvorbereitung", en: "Algo Math Exam Prep" },
        branches: [
            {
                id: "graphen",
                name: { de: "Graphentheorie", en: "Graph Theory" },
                color: "#6366f1",
                icon: "🔗",
                children: [
                    { name: { de: "Grundlagen", en: "Basics" }, topics: { de: ["Knotengrade", "Pfade & Zyklen", "Havel-Hakimi"], en: ["Node Degrees", "Paths & Cycles", "Havel-Hakimi"] }, link: "havel-hakimi" },
                    { name: { de: "Bäume & Prüfer", en: "Trees & Prüfer" }, topics: { de: ["n Knoten → n-1 Kanten", "Prüfer-Algorithmus", "Cayley: n^(n-2)"], en: ["n nodes → n-1 edges", "Prüfer Algorithm", "Cayley: n^(n-2)"] }, link: "animationen" },
                    { name: { de: "Wege & Kreise", en: "Trails & Cycles" }, topics: { de: ["Eulertour vs. Eulerweg", "Hamiltonkreis (NP)", "Bipartit-Test"], en: ["Euler Tour vs. Path", "Hamilton Cycle (NP)", "Bipartite Check"] } },
                    { name: { de: "MST", en: "MST" }, topics: { de: ["Kruskal (Global)", "Prim (Lokal)"], en: ["Kruskal (Global)", "Prim (Local)"] }, link: "animationen" }
                ]
            },
            {
                id: "optimierung",
                name: { de: "Optimierung", en: "Optimization" },
                color: "#ec4899",
                icon: "📈",
                children: [
                    { name: { de: "Lagrange", en: "Lagrange" }, topics: { de: ["Gleichungs-NB", "∇L = 0"], en: ["Equality Constraints", "∇L = 0"] } },
                    { name: { de: "KKT", en: "KKT" }, topics: { de: ["Zulässigkeit", "μ ≥ 0", "Komplementarität", "Aktiv vs. Inaktiv"], en: ["Feasibility", "μ ≥ 0", "Complementarity", "Active vs. Inactive"] }, link: "kkt-trainer" }
                ]
            },
            {
                id: "numerik",
                name: { de: "Numerik & LGS", en: "Numerics & LinAlg" },
                color: "#3b82f6",
                icon: "🔢",
                children: [
                    { name: { de: "Fehler", en: "Errors" }, topics: { de: ["Auslöschung", "Konditionszahl κ(A)"], en: ["Cancellation", "Condition Number κ(A)"] } },
                    { name: { de: "Zerlegung", en: "Decomposition" }, topics: { de: ["LU-Zerlegung", "Pivotisierung", "Cholesky"], en: ["LU Decomposition", "Pivoting", "Cholesky"] } },
                    { name: { de: "Matrix Trainer", en: "Matrix Trainer" }, topics: { de: ["LU Schrittfolge", "Cholesky (SPD)", "Schnell-Checks"], en: ["LU Steps", "Cholesky (SPD)", "Quick Checks"] }, link: "matrix-trainer" }
                ]
            },
            {
                id: "beweise",
                name: { de: "Beweise & Logik", en: "Proofs & Logic" },
                color: "#22c55e",
                icon: "📐",
                children: [
                    { name: { de: "Induktion", en: "Induction" }, topics: { de: ["IA → IV → IS", "Starke Induktion"], en: ["BC → IH → IS", "Strong Induction"] } },
                    { name: { de: "Relationen", en: "Relations" }, topics: { de: ["Äquivalenz (R,S,T)", "Halbordnung (R,A,T)", "Hasse-Diagramm"], en: ["Equivalence (R,S,T)", "Partial Order (R,A,T)", "Hasse Diagram"] } }
                ]
            },
            {
                id: "stochastik",
                name: { de: "Stochastik & Matching", en: "Stochastics & Matching" },
                color: "#f59e0b",
                icon: "🎲",
                children: [
                    { name: { de: "Wahrscheinlichkeit", en: "Probability" }, topics: { de: ["Bayes", "E[X], Var[X]", "Binomial"], en: ["Bayes", "E[X], Var[X]", "Binomial"] } },
                    { name: { de: "Matching", en: "Matching" }, topics: { de: ["Bipartit", "Hall-Bedingung", "Gale-Shapley", "Augmentierende Pfade"], en: ["Bipartite", "Hall Condition", "Gale-Shapley", "Augmenting Paths"] } }
                ]
            }
        ]
    };

    let selectedBranch = null;

    function initMindmap() {
        createMindmapSection();
        addMindmapCard();
    }

    function renderRichText(text) {
        if (window.AlgoMath && AlgoMath.RichText && typeof AlgoMath.RichText.render === 'function') {
            return AlgoMath.RichText.render(text);
        }
        return String(text ?? '');
    }

    function createMindmapSection() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('mindmap')) return;

        const section = document.createElement('section');
        section.id = 'mindmap';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard">← ${t('buttons.back') || 'Zurück'}</button>
                <h1>🧠 ${t('cards.mindmap.title') || 'Interaktive Mindmap'}</h1>
            </div>

            <div class="mindmap-container">
                <div class="mindmap-center">
                    <div class="center-node">
                        <span class="center-icon">🎯</span>
                        <span class="center-text">Algo Math</span>
                    </div>
                </div>

                <div class="mindmap-branches" id="mindmap-branches"></div>

                <div class="mindmap-detail" id="mindmap-detail">
                    <div class="detail-placeholder">
                        <p>${t('mindmap.clickHint') || '👆 Klicke auf einen Bereich, um Details zu sehen'}</p>
                    </div>
                </div>
            </div>

            <div class="mindmap-legend">
                <p>${t('mindmap.legend') || '💡 <strong>Tipp:</strong> Klicke auf ein Thema mit 🔗 um direkt zum Trainer zu springen!'}</p>
            </div>
        `;
        main.appendChild(section);

        section.querySelector('.back-btn').addEventListener('click', () => navigateToSection('dashboard'));

        renderBranches();
    }

    function renderBranches() {
        const container = document.getElementById('mindmap-branches');
        if (!container) return;

        const angleStep = 360 / mindmapData.branches.length;
        const lang = window.AlgoMath && AlgoMath.i18n ? AlgoMath.i18n.getCurrentLanguage() : 'de';

        container.innerHTML = mindmapData.branches.map((branch, i) => {
            const angle = i * angleStep - 90; // Start from top
            const name = typeof branch.name === 'object' ? branch.name[lang] : branch.name;

            return `
                <div class="branch-node" 
                     data-branch="${branch.id}"
                     style="--angle: ${angle}deg; --color: ${branch.color}"
                     onclick="AlgoMath.Mindmap.selectBranch('${branch.id}')">
                    <span class="branch-icon">${branch.icon}</span>
                    <span class="branch-name">${name}</span>
                </div>
            `;
        }).join('');
    }

    function selectBranch(branchId) {
        const branch = mindmapData.branches.find(b => b.id === branchId);
        if (!branch) return;

        selectedBranch = branchId;

        // Update active state
        document.querySelectorAll('.branch-node').forEach(el => {
            el.classList.toggle('active', el.dataset.branch === branchId);
        });

        // Render detail
        renderDetail(branch);
    }

    function renderDetail(branch) {
        const container = document.getElementById('mindmap-detail');
        if (!container) return;

        const lang = window.AlgoMath && AlgoMath.i18n ? AlgoMath.i18n.getCurrentLanguage() : 'de';
        const brName = typeof branch.name === 'object' ? branch.name[lang] : branch.name;

        container.innerHTML = `
            <div class="detail-header" style="--color: ${branch.color}">
                <span class="detail-icon">${branch.icon}</span>
                <h2>${brName}</h2>
            </div>
            <div class="detail-children">
                ${branch.children.map(child => {
            const cName = typeof child.name === 'object' ? child.name[lang] : child.name;
            const cTopics = Array.isArray(child.topics) ? child.topics : (child.topics[lang] || []);

            return `
                    <div class="child-card" ${child.link ? `onclick="AlgoMath.Mindmap.goTo('${child.link}')"` : ''}>
                        <h3>${cName} ${child.link ? '🔗' : ''}</h3>
                        <ul>
                            ${cTopics.map(t => `<li>${renderRichText(t)}</li>`).join('')}
                        </ul>
                    </div>
                `}).join('')}
            </div>
        `;
    }

    function goTo(section) {
        if (typeof navigateToSection === 'function') {
            navigateToSection(section);
        }
    }

    function addMindmapCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="mindmap"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'mindmap';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #8b5cf6, #6366f1);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="3"/>
                    <circle cx="5" cy="5" r="2"/>
                    <circle cx="19" cy="5" r="2"/>
                    <circle cx="5" cy="19" r="2"/>
                    <circle cx="19" cy="19" r="2"/>
                    <path d="M9.5 9.5L6.5 6.5M14.5 9.5l3-3M9.5 14.5l-3 3M14.5 14.5l3 3"/>
                </svg>
            </div>
            <h3 class="card-title" data-i18n="cards.mindmap.title">Mindmap</h3>
            <p class="card-description" data-i18n="cards.mindmap.description">Themenübersicht interaktiv</p>
            <div class="card-topics">
                <span class="topic-tag">🧠 Navigation</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('mindmap'));
        container.insertBefore(card, container.lastElementChild);

        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', initMindmap);

    // Export
    window.AlgoMath = window.AlgoMath || {};
    AlgoMath.Mindmap = {
        selectBranch,
        goTo
    };

})();
