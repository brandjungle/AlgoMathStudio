/* =====================================================
   AlgoMath - KKT Trainer
   Interaktives Prüfen der KKT-Bedingungen mit Spaced Repetition
   ===================================================== */

(function () {
    'use strict';

    // KKT Problem Templates - mit verschiedenen "Fallen"
    const kktProblems = [
        {
            id: 1,
            objective: "min f(x,y) = x² + y²",
            constraint: "g(x,y) = x + y - 2 ≤ 0",
            candidate: { x: 1, y: 1, lambda: 2 },
            gradF: [2, 2],
            gradG: [1, 1],
            gValue: 0,
            stationarity: false,
            primalFeasible: true,
            dualFeasible: true,
            complementary: true,
            isKKT: false,
            explanation: {
                de: "Stationarität verletzt: ∇L = (2+2, 2+2) = (4,4) ≠ 0",
                en: "Stationarity violated: ∇L = (2+2, 2+2) = (4,4) ≠ 0"
            }
        },
        {
            id: 2,
            objective: "min f(x,y) = x² + y²",
            constraint: "g(x,y) = x + y - 2 ≤ 0",
            candidate: { x: 1, y: 1, lambda: -2 },
            gradF: [2, 2],
            gradG: [1, 1],
            gValue: 0,
            stationarity: true,
            primalFeasible: true,
            dualFeasible: false,
            complementary: true,
            isKKT: false,
            explanation: {
                de: "Duale Zulässigkeit verletzt: λ = -2 < 0",
                en: "Dual feasibility violated: λ = -2 < 0"
            }
        },
        {
            id: 3,
            objective: "min f(x) = (x-3)²",
            constraint: "g(x) = x - 1 ≤ 0",
            candidate: { x: 1, lambda: 4 },
            gradF: [-4],
            gradG: [1],
            gValue: 0,
            stationarity: true,
            primalFeasible: true,
            dualFeasible: true,
            complementary: true,
            isKKT: true,
            explanation: {
                de: "Alle KKT erfüllt! x*=1 ist Minimum unter NB.",
                en: "All KKT satisfied! x*=1 is the minimum under constraint."
            }
        }
    ];

    let srState = {
        problems: [],
        currentProblem: null,
        streak: 0,
        totalCorrect: 0,
        totalAttempts: 0
    };

    function initKKTTrainer() {
        loadSRState();
        createKKTSection();
        addKKTNavLink();
        addKKTCard();
    }

    function loadSRState() {
        const saved = localStorage.getItem('kkt-sr-state');
        if (saved) {
            srState = JSON.parse(saved);
        } else {
            srState.problems = kktProblems.map(p => ({
                id: p.id,
                box: 0,
                nextReview: Date.now()
            }));
        }
    }

    function saveSRState() {
        localStorage.setItem('kkt-sr-state', JSON.stringify(srState));
    }

    function getNextProblem() {
        const now = Date.now();
        const due = srState.problems
            .filter(p => p.nextReview <= now)
            .sort((a, b) => a.box - b.box || a.nextReview - b.nextReview);

        if (due.length > 0) {
            const pick = due[0];
            return kktProblems.find(p => p.id === pick.id) || kktProblems[0];
        }
        const minBox = Math.min(...srState.problems.map(p => p.box));
        const candidates = srState.problems.filter(p => p.box === minBox);
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        return kktProblems.find(p => p.id === pick.id) || kktProblems[0];
    }

    function createKKTSection() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('kkt-trainer')) return;

        const section = document.createElement('section');
        section.id = 'kkt-trainer';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard" data-i18n="buttons.back">← Zurück</button>
                <h1 data-i18n="kkt.title">🎯 KKT Trainer</h1>
            </div>

            <div class="kkt-stats">
                <div class="stat-item">
                    <span class="stat-value" id="kkt-streak">0</span>
                    <span class="stat-label">🔥 Streak</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value" id="kkt-accuracy">0%</span>
                    <span class="stat-label" data-i18n="quiz.correct">Korrekt</span>
                </div>
            </div>

            <div class="kkt-problem-card" id="kkt-problem">
                <div class="problem-header">
                    <h3 data-i18n="kkt.problem">Optimierungsproblem</h3>
                    <span class="problem-badge" id="problem-badge">Problem #1</span>
                </div>
                <div class="problem-objective" id="problem-objective">min f(x) = ...</div>
                <div class="problem-constraint" id="problem-constraint">s.t. g(x) ≤ 0</div>
                <div class="problem-candidate">
                    <strong data-i18n="kkt.candidate">Kandidat:</strong> <span id="problem-candidate">x* = ?, λ = ?</span>
                </div>
            </div>

            <div class="kkt-checklist">
                <h3 data-i18n="kkt.checkTitle">Prüfe die KKT-Bedingungen:</h3>
                
                <div class="kkt-check-item" id="check-stationarity">
                    <div class="check-header">
                        <span class="check-icon">1️⃣</span>
                        <span class="check-title" data-i18n="kkt.stationarity">Stationarität</span>
                    </div>
                    <div class="check-formula">∇f(x*) + λ·∇g(x*) = 0 ?</div>
                    <div class="check-buttons">
                        <button class="check-btn yes" onclick="AlgoMath.KKT.answer('stationarity', true)"><span data-i18n="common.yes">✓ Ja</span></button>
                        <button class="check-btn no" onclick="AlgoMath.KKT.answer('stationarity', false)"><span data-i18n="common.no">✗ Nein</span></button>
                    </div>
                    <div class="check-result" id="result-stationarity"></div>
                </div>

                <div class="kkt-check-item" id="check-primal">
                    <div class="check-header">
                        <span class="check-icon">2️⃣</span>
                        <span class="check-title" data-i18n="kkt.primal">Primale Zulässigkeit</span>
                    </div>
                    <div class="check-formula">g(x*) ≤ 0 ?</div>
                    <div class="check-buttons">
                        <button class="check-btn yes" onclick="AlgoMath.KKT.answer('primalFeasible', true)"><span data-i18n="common.yes">✓ Ja</span></button>
                        <button class="check-btn no" onclick="AlgoMath.KKT.answer('primalFeasible', false)"><span data-i18n="common.no">✗ Nein</span></button>
                    </div>
                    <div class="check-result" id="result-primal"></div>
                </div>

                <div class="kkt-check-item" id="check-dual">
                    <div class="check-header">
                        <span class="check-icon">3️⃣</span>
                        <span class="check-title" data-i18n="kkt.dual">Duale Zulässigkeit</span>
                    </div>
                    <div class="check-formula">λ ≥ 0 ?</div>
                    <div class="check-buttons">
                        <button class="check-btn yes" onclick="AlgoMath.KKT.answer('dualFeasible', true)"><span data-i18n="common.yes">✓ Ja</span></button>
                        <button class="check-btn no" onclick="AlgoMath.KKT.answer('dualFeasible', false)"><span data-i18n="common.no">✗ Nein</span></button>
                    </div>
                    <div class="check-result" id="result-dual"></div>
                </div>

                <div class="kkt-check-item" id="check-complementary">
                    <div class="check-header">
                        <span class="check-icon">4️⃣</span>
                        <span class="check-title" data-i18n="kkt.complementary">Komplementärer Schlupf</span>
                    </div>
                    <div class="check-formula">λ · g(x*) = 0 ?</div>
                    <div class="check-buttons">
                        <button class="check-btn yes" onclick="AlgoMath.KKT.answer('complementary', true)"><span data-i18n="common.yes">✓ Ja</span></button>
                        <button class="check-btn no" onclick="AlgoMath.KKT.answer('complementary', false)"><span data-i18n="common.no">✗ Nein</span></button>
                    </div>
                    <div class="check-result" id="result-complementary"></div>
                </div>
            </div>

            <div class="kkt-verdict" id="kkt-verdict" style="display:none;">
                <div class="verdict-title" id="verdict-title">Ergebnis</div>
                <div class="verdict-explanation" id="verdict-explanation"></div>
                <button class="btn-primary" onclick="AlgoMath.KKT.nextProblem()"><span data-i18n="quiz.next">Nächstes Problem →</span></button>
            </div>

            <div class="kkt-hint-box" id="kkt-hint-box">
                <button class="hint-toggle" onclick="AlgoMath.KKT.toggleHint()"><span data-i18n="kkt.showHint">💡 Hilfe anzeigen</span></button>
                <div class="hint-content" id="hint-content" style="display:none;">
                    <p><strong data-i18n="kkt.calc">Berechnung für dieses Problem:</strong></p>
                    <div id="hint-details"></div>
                </div>
            </div>
        `;
        main.appendChild(section);

        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }

        section.querySelector('.back-btn').addEventListener('click', () => navigateToSection('dashboard'));

        loadProblem(getNextProblem());
        updateStats();
    }

    let userAnswers = {};
    let answeredCount = 0;

    function getLang() {
        return window.AlgoMath && AlgoMath.i18n ? AlgoMath.i18n.getCurrentLanguage() : 'de';
    }

    function loadProblem(problem) {
        if (!problem) return;
        srState.currentProblem = problem;
        userAnswers = {};
        answeredCount = 0;

        document.querySelectorAll('.kkt-check-item').forEach(el => {
            el.classList.remove('answered', 'correct', 'wrong');
        });
        document.querySelectorAll('.check-result').forEach(el => el.textContent = '');
        document.querySelectorAll('.check-btn').forEach(btn => btn.disabled = false);
        document.getElementById('kkt-verdict').style.display = 'none';
        document.getElementById('hint-content').style.display = 'none';

        document.getElementById('problem-badge').textContent = `Problem #${problem.id}`;
        document.getElementById('problem-objective').textContent = problem.objective;
        document.getElementById('problem-constraint').textContent = `s.t. ${problem.constraint}`;

        const candText = problem.candidate.y !== undefined ?
            `x* = (${problem.candidate.x}, ${problem.candidate.y}), λ = ${problem.candidate.lambda}` :
            `x* = ${problem.candidate.x}, λ = ${problem.candidate.lambda}`;
        document.getElementById('problem-candidate').textContent = candText;

        const gradFStr = problem.gradF.length > 1 ? `(${problem.gradF.join(', ')})` : problem.gradF[0];
        const gradGStr = problem.gradG.length > 1 ? `(${problem.gradG.join(', ')})` : problem.gradG[0];
        document.getElementById('hint-details').innerHTML = `
            <p>∇f(x*) = ${gradFStr}</p>
            <p>∇g(x*) = ${gradGStr}</p>
            <p>g(x*) = ${problem.gValue}</p>
            <p>λ = ${problem.candidate.lambda}</p>
        `;
    }

    function answer(condition, userSaysYes) {
        const problem = srState.currentProblem;
        const correct = problem[condition] === userSaysYes;

        userAnswers[condition] = { userSaysYes, correct };
        answeredCount++;

        const condKey = condition.replace('Feasible', '');
        const checkItem = document.getElementById(`check-${condKey}`);
        checkItem.classList.add('answered', correct ? 'correct' : 'wrong');
        checkItem.querySelectorAll('.check-btn').forEach(btn => btn.disabled = true);

        const resultDiv = document.getElementById(`result-${condKey}`);
        if (correct) {
            resultDiv.textContent = `✓ ${window.t ? t('quiz.correct') : 'Richtig!'}`;
            resultDiv.className = 'check-result correct';
        } else {
            resultDiv.textContent = `✗ ${window.t ? t('quiz.wrong') : 'Falsch!'}`;
            resultDiv.className = 'check-result wrong';
        }

        if (answeredCount >= 4) {
            showVerdict();
        }
    }

    function showVerdict() {
        const problem = srState.currentProblem;
        const allCorrect = Object.values(userAnswers).every(a => a.correct);
        const lang = getLang();

        srState.totalAttempts++;

        const srProblem = srState.problems.find(p => p.id === problem.id);
        if (srProblem) {
            if (allCorrect) {
                srState.totalCorrect++;
                srState.streak++;
                srProblem.box = Math.min(srProblem.box + 1, 5);
                const delays = [60000, 600000, 3600000, 86400000, 604800000];
                srProblem.nextReview = Date.now() + delays[srProblem.box];
            } else {
                srState.streak = 0;
                srProblem.box = 0;
                srProblem.nextReview = Date.now();
            }
        }

        saveSRState();
        updateStats();

        const verdictDiv = document.getElementById('kkt-verdict');
        const titleDiv = document.getElementById('verdict-title');
        const explDiv = document.getElementById('verdict-explanation');

        verdictDiv.style.display = 'block';

        if (allCorrect) {
            titleDiv.textContent = window.t ? t('quiz.excellent') : '🎉 Perfekt!';
            titleDiv.className = 'verdict-title success';
        } else {
            titleDiv.textContent = window.t ? t('quiz.needMore') : '❌ Nicht ganz...';
            titleDiv.className = 'verdict-title fail';
        }

        const explanationText = typeof problem.explanation === 'object' ? problem.explanation[lang] : problem.explanation;
        const resultLabel = problem.isKKT
            ? (window.t ? t('kkt.isKKT') : 'KKT erfüllt')
            : (window.t ? t('kkt.notKKT') : 'Kein KKT Punkt');

        explDiv.innerHTML = `
            <p><strong data-i18n="kkt.explanation">Erklärung:</strong></p>
            <p>${explanationText}</p>
            <p><strong data-i18n="kkt.conclusion">Fazit:</strong> ${resultLabel}</p>
        `;

        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }
    }

    function nextProblem() {
        loadProblem(getNextProblem());
    }

    function toggleHint() {
        const content = document.getElementById('hint-content');
        content.style.display = content.style.display === 'none' ? 'block' : 'none';
    }

    function updateStats() {
        if (!document.getElementById('kkt-streak')) return;
        document.getElementById('kkt-streak').textContent = srState.streak;
        const acc = srState.totalAttempts > 0
            ? Math.round((srState.totalCorrect / srState.totalAttempts) * 100)
            : 0;
        document.getElementById('kkt-accuracy').textContent = acc + '%';
    }

    function addKKTNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="kkt-trainer"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'kkt-trainer';
            link.dataset.i18n = 'nav.kkt';
            link.textContent = 'KKT Trainer';
            navLinks.insertBefore(link, navLinks.lastElementChild);
            link.addEventListener('click', (e) => { e.preventDefault(); navigateToSection('kkt-trainer'); });
            if (window.AlgoMath && AlgoMath.i18n) {
                AlgoMath.i18n.applyTranslations();
            }
        }
    }

    function addKKTCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="kkt-trainer"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'kkt-trainer';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #f59e0b, #dc2626);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12l2 2 4-4"/>
                    <circle cx="12" cy="12" r="10"/>
                </svg>
            </div>
            <h3 class="card-title" data-i18n="cards.kkt.title">KKT Trainer</h3>
            <p class="card-description" data-i18n="cards.kkt.description">Interaktives KKT-Bedingungen Quiz</p>
            <div class="card-topics">
                <span class="topic-tag" data-i18n="quiz.attempts">Prüfung</span>
                <span class="topic-tag">🔄 Spaced Rep.</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('kkt-trainer'));
        container.insertBefore(card, container.lastElementChild);
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }
    }

    // Export & Init
    document.addEventListener('DOMContentLoaded', initKKTTrainer);

    window.AlgoMath = window.AlgoMath || {};
    AlgoMath.KKT = {
        answer,
        nextProblem,
        toggleHint
    };

})();
