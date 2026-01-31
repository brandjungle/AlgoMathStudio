/* =====================================================
   AlgoMath - Multiple Choice Quiz
   Schnelle Wissensabfrage mit i18n
   ===================================================== */

(function () {
    'use strict';

    // Quiz questions (multilingual DE/EN)
    const quizQuestions = [
        // A1 - Induction
        {
            id: 'q-a1-01', tag: 'induction',
            question: { de: 'Was ist der erste Schritt bei vollständiger Induktion?', en: 'What is the first step of mathematical induction?' },
            answers: {
                de: ['Induktionsanfang (n=1 zeigen)', 'Induktionsschritt', 'Induktionsvoraussetzung', 'Grenzwert berechnen'],
                en: ['Base Case (show for n=1)', 'Inductive Step', 'Inductive Hypothesis', 'Calculate limit']
            },
            correct: 0
        },
        {
            id: 'q-a1-02', tag: 'induction',
            question: { de: '∑(i=1 bis n) i = ?', en: '∑(i=1 to n) i = ?' },
            answers: {
                de: ['n²', 'n(n+1)/2', '2n', 'n!'],
                en: ['n²', 'n(n+1)/2', '2n', 'n!']
            },
            correct: 1
        },

        // A2 - Probability
        {
            id: 'q-a2-01', tag: 'probability',
            question: { de: 'P(A|B) = ?', en: 'P(A|B) = ?' },
            answers: {
                de: ['P(A) + P(B)', 'P(A∩B) / P(B)', 'P(A) · P(B)', 'P(B|A)'],
                en: ['P(A) + P(B)', 'P(A∩B) / P(B)', 'P(A) · P(B)', 'P(B|A)']
            },
            correct: 1
        },

        // A4 - Graphs
        {
            id: 'q-a4-01', tag: 'graphs',
            question: { de: 'Handschlaglemma: ∑deg(v) = ?', en: 'Handshaking Lemma: ∑deg(v) = ?' },
            answers: {
                de: ['|V|', '|E|', '2|E|', '|V|·|E|'],
                en: ['|V|', '|E|', '2|E|', '|V|·|E|']
            },
            correct: 2
        },

        // A7 - Numerics
        {
            id: 'q-a7-02', tag: 'numerics',
            question: { de: 'Konditionszahl κ(A) = ?', en: 'Condition Number κ(A) = ?' },
            answers: {
                de: ['det(A)', '||A||·||A⁻¹||', 'Rang(A)', 'Spur(A)'],
                en: ['det(A)', '||A||·||A⁻¹||', 'Rank(A)', 'Trace(A)']
            },
            correct: 1
        },

        // A9 - Optimization
        {
            id: 'q-a9-01', tag: 'optimization',
            question: { de: 'KKT-Komplementarität: μ·g(x) = ?', en: 'KKT Complementarity: μ·g(x) = ?' },
            answers: {
                de: ['1', '0', 'μ', 'g(x)'],
                en: ['1', '0', 'μ', 'g(x)']
            },
            correct: 1
        }
    ];

    let currentQuiz = [];
    let currentQIndex = 0;
    let score = 0;
    let answered = false;

    function initQuiz() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('quiz')) return;

        const section = document.createElement('section');
        section.id = 'quiz';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard" data-i18n="buttons.back">← Zurück</button>
                <h1 data-i18n="quiz.title">❓ Quiz</h1>
            </div>
            
            <div class="quiz-controls">
                <div class="filter-group">
                    <label data-i18n="quiz.topic">Thema:</label>
                    <select id="quiz-filter-tag">
                        <option value="all" data-i18n="quiz.allTopics">Alle Themen</option>
                        <option value="induction" data-i18n="tags.induction">Induktion & Logik</option>
                        <option value="probability" data-i18n="tags.probability">Wahrscheinlichkeit</option>
                        <option value="relations" data-i18n="tags.relations">Relationen & Mengen</option>
                        <option value="graphs" data-i18n="tags.graphs">Graphen</option>
                        <option value="trees" data-i18n="tags.trees">Bäume & Prüfer</option>
                        <option value="matching" data-i18n="tags.matching">Matching</option>
                        <option value="numerics" data-i18n="tags.numerics">Numerik</option>
                        <option value="optimization" data-i18n="tags.optimization">Optimierung (KKT)</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label data-i18n="quiz.count">Anzahl:</label>
                    <select id="quiz-count">
                        <option value="5">5 <span data-i18n="quiz.questions">Fragen</span></option>
                        <option value="10" selected>10 <span data-i18n="quiz.questions">Fragen</span></option>
                        <option value="20">20 <span data-i18n="quiz.questions">Fragen</span></option>
                        <option value="all" data-i18n="exercises.all">Alle</option>
                    </select>
                </div>
                <button class="btn-primary" onclick="AlgoMath.Quiz.start()" data-i18n="buttons.startQuiz">🎯 Quiz starten</button>
            </div>
            
            <div class="quiz-container" id="quiz-container" style="display: none;">
                <div class="quiz-progress">
                    <div class="quiz-progress-bar">
                        <div class="quiz-progress-fill" id="quiz-progress-fill"></div>
                    </div>
                    <span id="quiz-progress-text">1 / 10</span>
                    <span class="quiz-score"><span data-i18n="quiz.score">Score</span>: <span id="quiz-score">0</span></span>
                </div>
                
                <div class="quiz-card">
                    <div class="quiz-tag" id="quiz-tag">A1</div>
                    <div class="quiz-question" id="quiz-question">Frage?</div>
                    <div class="quiz-answers" id="quiz-answers"></div>
                </div>
                
                <div class="quiz-feedback" id="quiz-feedback" style="display: none;">
                    <div class="quiz-feedback-icon" id="quiz-feedback-icon"></div>
                    <div class="quiz-feedback-text" id="quiz-feedback-text"></div>
                    <button class="btn-primary" onclick="AlgoMath.Quiz.next()" data-i18n="buttons.next">Weiter →</button>
                </div>
            </div>
            
            <div class="quiz-result" id="quiz-result" style="display: none;">
                <h2 data-i18n="quiz.finished">🏆 Quiz beendet!</h2>
                <div class="quiz-final-score">
                    <span class="quiz-score-big" id="quiz-final-score">0</span>
                    <span class="quiz-score-max">/ <span id="quiz-max">10</span></span>
                </div>
                <div class="quiz-percentage" id="quiz-percentage">0%</div>
                <div class="quiz-message" id="quiz-message"></div>
                <div class="quiz-result-actions">
                    <button class="btn-primary" onclick="AlgoMath.Quiz.start()" data-i18n="buttons.repeat">🔄 Nochmal</button>
                    <button class="btn-secondary" onclick="navigateToSection('dashboard')" data-i18n="nav.dashboard">← Dashboard</button>
                </div>
            </div>
            
            <div class="quiz-overview" id="quiz-overview">
                <h3><span data-i18n="quiz.questions">Verfügbare Fragen</span>: <span id="quiz-total">${quizQuestions.length}</span></h3>
                <div class="quiz-overview-grid" id="quiz-overview-grid"></div>
            </div>
        `;
        main.appendChild(section);

        // Apply translations
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }

        section.querySelector('.back-btn').addEventListener('click', () => {
            navigateToSection('dashboard');
        });

        addQuizNavLink();
        addQuizCard();
        renderOverview();
    }

    function renderOverview() {
        const grid = document.getElementById('quiz-overview-grid');
        if (!grid) return;

        const grouped = quizQuestions.reduce((acc, q) => {
            (acc[q.tag] = acc[q.tag] || []).push(q);
            return acc;
        }, {});

        grid.innerHTML = Object.entries(grouped).map(([tag, qs]) => `
            <div class="quiz-tag-card" style="border-left-color: ${getTagColor(tag)}">
                <span class="quiz-tag-name">${tag}</span>
                <span class="quiz-tag-count">${qs.length} <span data-i18n="quiz.questions">Fragen</span></span>
            </div>
        `).join('');

        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }
    }

    function getTagColor(tag) {
        const colors = {
            'induction': '#6366f1', 'probability': '#8b5cf6', 'relations': '#a855f7',
            'graphs': '#22c55e', 'trees': '#10b981', 'matching': '#f59e0b',
            'numerics': '#3b82f6', 'optimization': '#ec4899'
        };
        return colors[tag] || '#6366f1';
    }

    function addQuizNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="quiz"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'quiz';
            link.dataset.i18n = 'nav.quiz';
            link.textContent = 'Quiz';
            navLinks.insertBefore(link, navLinks.lastElementChild);
            link.addEventListener('click', (e) => {
                e.preventDefault();
                navigateToSection('quiz');
            });
            if (window.AlgoMath && AlgoMath.i18n) {
                AlgoMath.i18n.applyTranslations();
            }
        }
    }

    function addQuizCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="quiz"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'quiz';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #10b981, #3b82f6);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
            </div>
            <h3 class="card-title" data-i18n="cards.quiz.title">Quiz</h3>
            <p class="card-description" data-i18n="cards.quiz.description">Multiple Choice testen</p>
            <div class="card-progress">
                <div class="progress-bar-mini">
                    <div class="progress-fill" style="width: 0%"></div>
                </div>
                <span class="progress-label">${quizQuestions.length} <span data-i18n="quiz.questions">Fragen</span></span>
            </div>
            <div class="card-topics">
                <span class="topic-tag">MC</span>
                <span class="topic-tag">8 <span data-i18n="stats.topics">Themen</span></span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('quiz'));
        container.insertBefore(card, container.lastElementChild);
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }
    }

    function getLang() {
        return window.AlgoMath && AlgoMath.i18n ? AlgoMath.i18n.getCurrentLanguage() : 'de';
    }

    function renderRichText(text) {
        if (window.AlgoMath && AlgoMath.RichText && typeof AlgoMath.RichText.render === 'function') {
            return AlgoMath.RichText.render(text);
        }
        return String(text ?? '');
    }

    function start() {
        const filter = document.getElementById('quiz-filter-tag')?.value || 'all';
        const countVal = document.getElementById('quiz-count')?.value || '10';

        let questions = filter === 'all'
            ? [...quizQuestions]
            : quizQuestions.filter(q => q.tag === filter);

        // Shuffle
        for (let i = questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [questions[i], questions[j]] = [questions[j], questions[i]];
        }

        const count = countVal === 'all' ? questions.length : parseInt(countVal);
        currentQuiz = questions.slice(0, Math.min(count, questions.length));

        currentQIndex = 0;
        score = 0;

        document.getElementById('quiz-overview').style.display = 'none';
        document.getElementById('quiz-result').style.display = 'none';
        document.getElementById('quiz-container').style.display = 'block';

        showQuestion();
        updateProgress();
    }

    function showQuestion() {
        if (currentQIndex >= currentQuiz.length) {
            showResult();
            return;
        }

        answered = false;
        const q = currentQuiz[currentQIndex];
        const lang = getLang();

        document.getElementById('quiz-tag').textContent = q.tag;
        document.getElementById('quiz-tag').style.background = getTagColor(q.tag);

        const questionText = typeof q.question === 'object' ? q.question[lang] : q.question;
        const answerList = typeof q.answers === 'object' && !Array.isArray(q.answers) ? q.answers[lang] : q.answers;

        document.getElementById('quiz-question').innerHTML = renderRichText(questionText);

        const answersDiv = document.getElementById('quiz-answers');
        answersDiv.innerHTML = answerList.map((a, i) => `
            <button class="quiz-answer-btn" onclick="AlgoMath.Quiz.answer(${i})">
                <span class="answer-letter">${String.fromCharCode(65 + i)}</span>
                <span class="answer-text">${renderRichText(a)}</span>
            </button>
        `).join('');

        document.getElementById('quiz-feedback').style.display = 'none';
    }

    function answer(index) {
        if (answered) return;
        answered = true;

        const lang = getLang();
        const q = currentQuiz[currentQIndex];
        const answerList = typeof q.answers === 'object' && !Array.isArray(q.answers) ? q.answers[lang] : q.answers;
        const correct = index === q.correct;

        if (correct) score++;

        const buttons = document.querySelectorAll('.quiz-answer-btn');
        buttons.forEach((btn, i) => {
            btn.classList.add(i === q.correct ? 'correct' : (i === index ? 'wrong' : 'disabled'));
            btn.disabled = true;
        });

        const feedback = document.getElementById('quiz-feedback');
        const icon = document.getElementById('quiz-feedback-icon');
        const text = document.getElementById('quiz-feedback-text');

        if (correct) {
            icon.textContent = '✓';
            icon.className = 'quiz-feedback-icon correct';
            text.textContent = t('quiz.correct');
        } else {
            icon.textContent = '✗';
            icon.className = 'quiz-feedback-icon wrong';
            text.innerHTML = renderRichText(`${t('quiz.wrong')}: ${answerList[q.correct]}`);
        }

        feedback.style.display = 'block';
        document.getElementById('quiz-score').textContent = score;
    }

    function next() {
        currentQIndex++;
        updateProgress();
        showQuestion();
    }

    function updateProgress() {
        const progress = ((currentQIndex + 1) / currentQuiz.length) * 100;
        document.getElementById('quiz-progress-fill').style.width = `${progress}%`;
        document.getElementById('quiz-progress-text').textContent =
            `${currentQIndex + 1} / ${currentQuiz.length}`;
    }

    function showResult() {
        document.getElementById('quiz-container').style.display = 'none';
        document.getElementById('quiz-result').style.display = 'block';

        const percentage = Math.round((score / currentQuiz.length) * 100);

        document.getElementById('quiz-final-score').textContent = score;
        document.getElementById('quiz-max').textContent = currentQuiz.length;
        document.getElementById('quiz-percentage').textContent = `${percentage}%`;

        let message = '';
        if (percentage >= 90) message = t('quiz.excellent');
        else if (percentage >= 70) message = t('quiz.good');
        else if (percentage >= 50) message = t('quiz.okay');
        else message = t('quiz.needMore');

        document.getElementById('quiz-message').textContent = message;

        showToast(`${t('quiz.finished')}: ${percentage}%`, percentage >= 70 ? 'success' : 'info');
    }

    // Init
    document.addEventListener('DOMContentLoaded', initQuiz);

    // Re-apply translations when i18n is ready or changed
    function applyTranslationsWhenReady() {
        if (window.AlgoMath && AlgoMath.i18n && AlgoMath.i18n.isReady && AlgoMath.i18n.isReady()) {
            AlgoMath.i18n.applyTranslations();
        }
    }
    document.addEventListener('i18n:ready', applyTranslationsWhenReady);
    document.addEventListener('i18n:changed', applyTranslationsWhenReady);
    // Also try immediately in case i18n is already ready
    setTimeout(applyTranslationsWhenReady, 100);

    // Export
    AlgoMath.Quiz = {
        start,
        answer,
        next
    };
})();
