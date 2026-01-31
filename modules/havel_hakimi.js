/* =====================================================
   AlgoMath - Havel-Hakimi Trainer
   Interaktiver Schritt-für-Schritt Algorithmus
   ===================================================== */

(function () {
    'use strict';

    // Vordefinierte Sequenzen (mix aus graphisch/nicht-graphisch)
    const sequences = [
        { seq: [5, 5, 4, 3, 2, 2, 2, 1], graphical: true, name: "Standard 8-Knoten" },
        { seq: [4, 3, 2, 2, 1], graphical: true, name: "Einfacher Graph" },
        { seq: [3, 3, 3, 3], graphical: true, name: "3-regulär K4" },
        { seq: [5, 3, 3, 3, 2, 2], graphical: true, name: "Unregelmäßig" },
        { seq: [4, 4, 3, 2, 1], graphical: true, name: "Absteigende Folge" },
        { seq: [6, 1, 1, 1, 1, 1, 1], graphical: true, name: "Stern-Graph" },
        { seq: [3, 3, 3, 1], graphical: false, name: "Nicht realisierbar" },
        { seq: [5, 5, 5, 1, 1, 1], graphical: false, name: "Zu viele 5er" },
        { seq: [4, 4, 4, 4, 4], graphical: false, name: "5 Knoten Grad 4" },
        { seq: [3, 2, 1, 0], graphical: true, name: "Mit isoliertem Knoten" },
        { seq: [2, 2, 2, 2, 2, 2], graphical: true, name: "2-regulär C6" },
        { seq: [4, 3, 3, 2, 2], graphical: true, name: "Mittelgroß" }
    ];

    let state = {
        currentSeq: null,
        originalSeq: null,
        history: [],
        step: 0,
        isComplete: false,
        score: { correct: 0, total: 0 }
    };

    function initHavelHakimi() {
        createHHSection();
        addHHNavLink();
        addHHCard();
    }

    function createHHSection() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('havel-hakimi')) return;

        const section = document.createElement('section');
        section.id = 'havel-hakimi';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard">← ${t('buttons.back')}</button>
                <h1>${t('havel_hakimi.title')}</h1>
            </div>

            <div class="hh-intro">
                <p>${t('havel_hakimi.intro')}</p>
            </div>

            <div class="hh-stats">
                <div class="stat-item">
                    <span class="stat-value" id="hh-score">0/0</span>
                    <span class="stat-label">${t('havel_hakimi.solved')}</span>
                </div>
            </div>

            <div class="hh-container">
                <div class="hh-sequence-display">
                    <h3>${t('havel_hakimi.current_seq')}</h3>
                    <div class="sequence-boxes" id="sequence-boxes"></div>
                    <div class="sequence-name" id="sequence-name"></div>
                </div>

                <div class="hh-controls" id="hh-controls">
                    <p id="hh-instruction">${t('havel_hakimi.instruction_start')}</p>
                    <div class="hh-buttons">
                        <button class="btn-primary" id="btn-sort" onclick="AlgoMath.HavelHakimi.sort()" disabled>${t('havel_hakimi.btn_sort')}</button>
                        <button class="btn-primary" id="btn-reduce" onclick="AlgoMath.HavelHakimi.reduce()" disabled>${t('havel_hakimi.btn_reduce')}</button>
                    </div>
                </div>

                <div class="hh-history" id="hh-history">
                    <h3>${t('havel_hakimi.steps')}</h3>
                    <div class="history-list" id="history-list"></div>
                </div>

                <div class="hh-result" id="hh-result" style="display:none;">
                    <div class="result-icon" id="result-icon"></div>
                    <div class="result-text" id="result-text"></div>
                    <button class="btn-primary" onclick="AlgoMath.HavelHakimi.newSequence()">${t('buttons.next') || 'Weiter'}</button>
                </div>

                <div class="hh-new">
                    <button class="btn-secondary" onclick="AlgoMath.HavelHakimi.newSequence()">${t('havel_hakimi.new_seq')}</button>
                    <button class="btn-secondary" onclick="AlgoMath.HavelHakimi.showHint()">${t('havel_hakimi.hint_btn')}</button>
                </div>
            </div>

            <div class="hh-algorithm-info">
                <h3>${t('havel_hakimi.algo_ref')}</h3>
                <ol>
                    <li>${t('havel_hakimi.ref_1')}</li>
                    <li>${t('havel_hakimi.ref_2')}</li>
                    <li>${t('havel_hakimi.ref_3')}</li>
                    <li>${t('havel_hakimi.ref_4')}</li>
                </ol>
            </div>
        `;
        main.appendChild(section);

        section.querySelector('.back-btn').addEventListener('click', () => navigateToSection('dashboard'));

        loadScore();
        updateScoreDisplay();
    }

    function loadScore() {
        const saved = localStorage.getItem('hh-score');
        if (saved) {
            state.score = JSON.parse(saved);
        }
    }

    function saveScore() {
        localStorage.setItem('hh-score', JSON.stringify(state.score));
    }

    function updateScoreDisplay() {
        const el = document.getElementById('hh-score');
        if (el) el.textContent = `${state.score.correct}/${state.score.total}`;
    }

    function newSequence() {
        // Pick random sequence
        const pick = sequences[Math.floor(Math.random() * sequences.length)];
        state.currentSeq = [...pick.seq];
        state.originalSeq = { seq: [...pick.seq], graphical: pick.graphical, name: pick.name };
        state.history = [{ seq: [...pick.seq], action: 'Start' }];
        state.step = 0;
        state.isComplete = false;

        // Update UI
        renderSequence();
        renderHistory();
        document.getElementById('sequence-name').textContent = pick.name;
        document.getElementById('hh-instruction').textContent = t('havel_hakimi.step_sort');
        document.getElementById('btn-sort').disabled = false;
        document.getElementById('btn-reduce').disabled = true;
        document.getElementById('hh-result').style.display = 'none';
    }

    function renderSequence() {
        const container = document.getElementById('sequence-boxes');
        if (!container) return;

        container.innerHTML = state.currentSeq.map((val, i) =>
            `<div class="seq-box ${val === 0 ? 'zero' : ''} ${val < 0 ? 'negative' : ''}">${val}</div>`
        ).join('');
    }

    function renderHistory() {
        const list = document.getElementById('history-list');
        if (!list) return;

        list.innerHTML = state.history.map((h, i) =>
            `<div class="history-item">
                <span class="history-step">Schritt ${i}:</span>
                <span class="history-seq">(${h.seq.join(', ')})</span>
                <span class="history-action">${h.action}</span>
            </div>`
        ).join('');
    }

    function sort() {
        // Check if already sorted
        const sorted = [...state.currentSeq].sort((a, b) => b - a);
        const alreadySorted = JSON.stringify(state.currentSeq) === JSON.stringify(sorted);

        state.currentSeq = sorted;
        state.history.push({ seq: [...sorted], action: 'Sortiert ↓' });

        renderSequence();
        renderHistory();

        // Check termination conditions
        if (checkTermination()) return;

        document.getElementById('hh-instruction').textContent = t('havel_hakimi.step_reduce');
        document.getElementById('btn-sort').disabled = true;
        document.getElementById('btn-reduce').disabled = false;
    }

    function reduce() {
        if (state.currentSeq.length === 0) return;

        const k = state.currentSeq[0];
        const rest = state.currentSeq.slice(1);

        // Check if k > rest.length
        if (k > rest.length) {
            showResult(false, t('havel_hakimi.res_too_large', { k, count: rest.length }));
            return;
        }

        // Reduce next k elements by 1
        for (let i = 0; i < k; i++) {
            rest[i]--;
            if (rest[i] < 0) {
                showResult(false, t('havel_hakimi.res_neg'));
                return;
            }
        }

        state.currentSeq = rest;
        state.history.push({ seq: [...rest], action: `Entferne ${k}, reduziere` });

        renderSequence();
        renderHistory();

        // Check termination
        if (checkTermination()) return;

        document.getElementById('hh-instruction').textContent = t('havel_hakimi.step_repeat');
        document.getElementById('btn-sort').disabled = false;
        document.getElementById('btn-reduce').disabled = true;
    }

    function checkTermination() {
        // All zeros?
        if (state.currentSeq.every(x => x === 0)) {
            showResult(true, t('havel_hakimi.res_zeros'));
            return true;
        }

        // Empty?
        if (state.currentSeq.length === 0) {
            showResult(true, t('havel_hakimi.res_empty'));
            return true;
        }

        // Any negative?
        if (state.currentSeq.some(x => x < 0)) {
            showResult(false, t('havel_hakimi.res_neg_val'));
            return true;
        }

        return false;
    }

    function showResult(isGraphical, message) {
        state.isComplete = true;
        state.score.total++;

        const wasCorrectGuess = (isGraphical === state.originalSeq.graphical);
        if (wasCorrectGuess) {
            state.score.correct++;
        }
        saveScore();
        updateScoreDisplay();

        const resultDiv = document.getElementById('hh-result');
        const iconDiv = document.getElementById('result-icon');
        const textDiv = document.getElementById('result-text');

        resultDiv.style.display = 'block';
        iconDiv.textContent = isGraphical ? '✅' : '❌';
        iconDiv.className = `result-icon ${isGraphical ? 'success' : 'fail'}`;
        textDiv.innerHTML = `
            <strong>${message}</strong>
            <p>Original: (${state.originalSeq.seq.join(', ')})</p>
            <p>${t('havel_hakimi.expected', { status: state.originalSeq.graphical ? t('havel_hakimi.graphical') : t('havel_hakimi.not_graphical') })}</p>
        `;

        document.getElementById('btn-sort').disabled = true;
        document.getElementById('btn-reduce').disabled = true;
    }

    function showHint() {
        const hint = `
Havel-Hakimi Schritte:
1. Sortiere absteigend
2. Entferne erstes Element (k)
3. Reduziere nächste k Elemente um 1
4. Wiederhole bis nur 0en oder Fehler

Tipp: Eine Folge ist graphisch gdw. die reduced Folge graphisch ist.
        `;
        alert(hint);
    }

    function addHHNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="havel-hakimi"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'havel-hakimi';
            link.textContent = 'Havel-Hakimi';
            navLinks.insertBefore(link, navLinks.lastElementChild);
            link.addEventListener('click', (e) => { e.preventDefault(); navigateToSection('havel-hakimi'); });
        }
    }

    function addHHCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="havel-hakimi"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'havel-hakimi';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #22c55e, #16a34a);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 3v18h18"/>
                    <path d="M7 16l4-8 4 4 4-6"/>
                </svg>
            </div>
            <h3 class="card-title">Havel-Hakimi</h3>
            <p class="card-description">Graphische Sequenzen prüfen</p>
            <div class="card-topics">
                <span class="topic-tag">📊 Interaktiv</span>
                <span class="topic-tag">Graph Theory</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('havel-hakimi'));
        container.insertBefore(card, container.lastElementChild);
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', initHavelHakimi);

    // Export
    window.AlgoMath = window.AlgoMath || {};
    AlgoMath.HavelHakimi = {
        newSequence,
        sort,
        reduce,
        showHint
    };

})();

