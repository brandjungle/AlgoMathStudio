/* =====================================================
   AlgoMath - Flashcards System
   Flip-Animation, Spaced Repetition, i18n
   ===================================================== */

(function () {
    'use strict';

    // Flashcard data for all topics (multilingual DE/EN)
    const flashcards = [
        // A1 - Induction
        {
            id: 'fc-a1-01', tag: 'induction',
            front: { de: 'Vollständige Induktion: 3 Schritte?', en: 'Mathematical Induction: 3 steps?' },
            back: { de: '1. Induktionsanfang (IA): Zeige für n=1\n2. Induktionsvoraussetzung (IV): Annahme für n\n3. Induktionsschritt (IS): Zeige n → n+1', en: '1. Base Case (BC): Show for n=1\n2. Inductive Hypothesis (IH): Assumption for n\n3. Inductive Step (IS): Show n → n+1' }
        },
        {
            id: 'fc-a1-02', tag: 'induction',
            front: { de: '∑(i=1 bis n) i = ?', en: '∑(i=1 to n) i = ?' },
            back: { de: 'n(n+1)/2\n\n(Gaußsche Summenformel)', en: 'n(n+1)/2\n\n(Gaussian sum formula)' }
        },
        {
            id: 'fc-a1-03', tag: 'induction',
            front: { de: '∑(i=1 bis n) i² = ?', en: '∑(i=1 to n) i² = ?' },
            back: { de: 'n(n+1)(2n+1)/6', en: 'n(n+1)(2n+1)/6' }
        },
        {
            id: 'fc-a1-04', tag: 'induction',
            front: { de: 'Geometrische Reihe:\n∑(i=0 bis n) q^i = ?', en: 'Geometric Series:\n∑(i=0 to n) q^i = ?' },
            back: { de: '(q^(n+1) - 1) / (q - 1)\n\nfür q ≠ 1', en: '(q^(n+1) - 1) / (q - 1)\n\nfor q ≠ 1' }
        },
        {
            id: 'fc-a1-05', tag: 'induction',
            front: { de: 'Wann starke Induktion?', en: 'When to use strong induction?' },
            back: { de: 'Wenn IS mehrere Vorgänger braucht\n\nz.B. Fibonacci: F_n = F_{n-1} + F_{n-2}', en: 'When the IS needs multiple previous steps\n\ne.g. Fibonacci: F_n = F_{n-1} + F_{n-2}' }
        },

        // A2 - Probability
        { id: 'fc-a2-01', tag: 'probability', front: { de: 'Bedingte Wahrscheinlichkeit\nP(A|B) = ?', en: 'Conditional Probability\nP(A|B) = ?' }, back: { de: 'P(A ∩ B) / P(B)\n\n"A gegeben B"', en: 'P(A ∩ B) / P(B)\n\n"A given B"' } },
        { id: 'fc-a2-02', tag: 'probability', front: { de: 'Satz von Bayes', en: 'Bayes\' Theorem' }, back: { de: 'P(A|B) = P(B|A) · P(A) / P(B)', en: 'P(A|B) = P(B|A) · P(A) / P(B)' } },
        { id: 'fc-a2-03', tag: 'probability', front: { de: 'Totale Wahrscheinlichkeit', en: 'Total Probability' }, back: { de: 'P(A) = ∑ P(A|Bᵢ) · P(Bᵢ)', en: 'P(A) = ∑ P(A|Bᵢ) · P(Bᵢ)' } },
        { id: 'fc-a2-04', tag: 'probability', front: { de: 'Binomial: E[X] und Var[X]\nX ~ Bin(n,p)', en: 'Binomial: E[X] and Var[X]\nX ~ Bin(n,p)' }, back: { de: 'E[X] = n·p\nVar[X] = n·p·(1-p)', en: 'E[X] = n·p\nVar[X] = n·p·(1-p)' } },
        { id: 'fc-a2-05', tag: 'probability', front: { de: 'Wann sind A,B unabhängig?', en: 'When are A,B independent?' }, back: { de: 'P(A ∩ B) = P(A) · P(B)\n\noder: P(A|B) = P(A)', en: 'P(A ∩ B) = P(A) · P(B)\n\nor: P(A|B) = P(A)' } },

        // A3 - Relations
        { id: 'fc-a3-01', tag: 'relations', front: { de: 'Reflexiv?', en: 'Reflexive?' }, back: { de: '∀x: (x,x) ∈ R\n\nJedes Element in Relation zu sich selbst', en: '∀x: (x,x) ∈ R\n\nEvery element related to itself' } },
        { id: 'fc-a3-02', tag: 'relations', front: { de: 'Symmetrisch?', en: 'Symmetric?' }, back: { de: '(a,b) ∈ R ⇒ (b,a) ∈ R', en: '(a,b) ∈ R ⇒ (b,a) ∈ R' } },
        { id: 'fc-a3-03', tag: 'relations', front: { de: 'Transitiv?', en: 'Transitive?' }, back: { de: '(a,b) ∈ R ∧ (b,c) ∈ R ⇒ (a,c) ∈ R', en: '(a,b) ∈ R ∧ (b,c) ∈ R ⇒ (a,c) ∈ R' } },
        { id: 'fc-a3-05', tag: 'relations', front: { de: 'Äquivalenzrelation =\n? + ? + ?', en: 'Equivalence Relation =\n? + ? + ?' }, back: { de: 'Reflexiv + Symmetrisch + Transitiv', en: 'Reflexive + Symmetric + Transitive' } },

        // A4 - Graphs
        { id: 'fc-a4-01', tag: 'graphs', front: { de: 'Handschlaglemma', en: 'Handshaking Lemma' }, back: { de: '∑ deg(v) = 2|E|', en: '∑ deg(v) = 2|E|' } },
        { id: 'fc-a4-02', tag: 'graphs', front: { de: 'Eulerweg existiert gdw...?', en: 'Eulerian Path exists iff...?' }, back: { de: 'Graph zusammenhängend UND\ngenau 0 oder 2 Knoten mit ungeradem Grad', en: 'Graph connected AND\nexactly 0 or 2 nodes with odd degree' } },
        { id: 'fc-a4-04', tag: 'graphs', front: { de: 'Baum: |E| = ?', en: 'Tree: |E| = ?' }, back: { de: '|E| = n - 1', en: '|E| = n - 1' } },

        // A7 - Numerics
        { id: 'fc-a7-03', tag: 'numerics', front: { de: 'Konditionszahl κ(A) = ?', en: 'Condition Number κ(A) = ?' }, back: { de: 'κ(A) = ||A|| · ||A⁻¹||', en: 'κ(A) = ||A|| · ||A⁻¹||' } },
        { id: 'fc-a7-05', tag: 'numerics', front: { de: 'Cholesky-Zerlegung:\nVoraussetzung?', en: 'Cholesky Decomposition:\nRequirement?' }, back: { de: 'A symmetrisch UND positiv definit', en: 'A symmetric AND positive definite' } },

        // A9 - Optimization
        { id: 'fc-a9-02', tag: 'optimization', front: { de: 'KKT-Bedingungen\nmin f, g(x)≤0', en: 'KKT Conditions\nmin f, g(x)≤0' }, back: { de: '1. ∇f + μ∇g = 0 (Stationarität)\n2. μ ≥ 0 (Dual zulässig)\n3. g(x) ≤ 0 (Primal zulässig)\n4. μ·g(x) = 0 (Komplementarität)', en: '1. ∇f + μ∇g = 0 (Stationarity)\n2. μ ≥ 0 (Dual feasibility)\n3. g(x) ≤ 0 (Primal feasibility)\n4. μ·g(x) = 0 (Complementary slackness)' } }
    ];

    let currentCards = [];
    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;

    // LocalStorage for Spaced Repetition
    const STORAGE_KEY = 'algomath-flashcards';

    function initFlashcards() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('karteikarten')) return;

        const section = document.createElement('section');
        section.id = 'karteikarten';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard" data-i18n="buttons.back">← Zurück</button>
                <h1 data-i18n="flashcards.title">📇 Karteikarten</h1>
            </div>
            
            <div class="flashcard-controls">
                <div class="filter-group">
                    <label data-i18n="quiz.topic">Thema:</label>
                    <select id="fc-filter-tag">
                        <option value="all" data-i18n="quiz.allTopics">Alle Themen</option>
                        <option value="induction" data-i18n="tags.induction">Induktion & Logik</option>
                        <option value="probability" data-i18n="tags.probability">Wahrscheinlichkeit</option>
                        <option value="relations" data-i18n="tags.relations">Relationen & Mengen</option>
                        <option value="graphs" data-i18n="tags.graphs">Graphen</option>
                        <option value="trees" data-i18n="tags.trees">Bäume & Prüfer</option>
                        <option value="matching" data-i18n="tags.matching">Matching</option>
                        <option value="numerics" data-i18n="tags.numerics">Numerik & LinAlg</option>
                        <option value="optimization" data-i18n="tags.optimization">Optimierung (KKT)</option>
                    </select>
                </div>
                <button class="btn-primary" onclick="AlgoMath.Flashcards.start()" data-i18n="buttons.startLearning">🎴 Lernen starten</button>
                <button class="btn-secondary" onclick="AlgoMath.Flashcards.shuffle()" data-i18n="buttons.shuffle">🔀 Mischen</button>
                <button class="btn-secondary" onclick="AlgoMath.Flashcards.reset()" data-i18n="buttons.reset">🔄 Zurücksetzen</button>
            </div>
            
            <div class="flashcard-stats">
                <div class="stat-box">
                    <span class="stat-number" id="fc-total">${flashcards.length}</span>
                    <span class="stat-text" data-i18n="flashcards.cards">Karten</span>
                </div>
                <div class="stat-box correct">
                    <span class="stat-number" id="fc-correct">0</span>
                    <span class="stat-text" data-i18n="flashcards.knew">Gewusst ✓</span>
                </div>
                <div class="stat-box wrong">
                    <span class="stat-number" id="fc-wrong">0</span>
                    <span class="stat-text" data-i18n="flashcards.repeat">Nochmal ✗</span>
                </div>
            </div>
            
            <div class="flashcard-container" id="fc-container" style="display: none;">
                <div class="flashcard-progress">
                    <span id="fc-progress-text">1 / 10</span>
                    <div class="fc-progress-bar">
                        <div class="fc-progress-fill" id="fc-progress-fill"></div>
                    </div>
                </div>
                
                <div class="flashcard" id="flashcard" onclick="AlgoMath.Flashcards.flip()">
                    <div class="flashcard-inner" id="flashcard-inner">
                        <div class="flashcard-front">
                            <div class="fc-tag" id="fc-tag">A1</div>
                            <div class="fc-content" id="fc-front-content">Frage</div>
                            <div class="fc-hint" data-i18n="flashcards.clickToFlip">Klicken zum Umdrehen</div>
                        </div>
                        <div class="flashcard-back">
                            <div class="fc-content" id="fc-back-content">Antwort</div>
                        </div>
                    </div>
                </div>
                
                <div class="flashcard-actions">
                    <button class="btn-wrong" onclick="AlgoMath.Flashcards.answer(false)" data-i18n="buttons.repeat">✗ Nochmal lernen</button>
                    <button class="btn-correct" onclick="AlgoMath.Flashcards.answer(true)" data-i18n="buttons.knew">✓ Gewusst!</button>
                </div>
            </div>
            
            <div class="flashcard-done" id="fc-done" style="display: none;">
                <h2 data-i18n="flashcards.roundComplete">🎉 Runde geschafft!</h2>
                <div class="fc-summary">
                    <div class="fc-summary-item correct">
                        <span class="fc-summary-num" id="fc-final-correct">0</span>
                        <span data-i18n="flashcards.knew">Gewusst</span>
                    </div>
                    <div class="fc-summary-item wrong">
                        <span class="fc-summary-num" id="fc-final-wrong">0</span>
                        <span data-i18n="flashcards.repeat">Wiederholen</span>
                    </div>
                </div>
                <div class="fc-done-actions">
                    <button class="btn-primary" onclick="AlgoMath.Flashcards.repeatWrong()" data-i18n="flashcards.repeatWrong">🔄 Falsche wiederholen</button>
                    <button class="btn-secondary" onclick="AlgoMath.Flashcards.start()" data-i18n="flashcards.newRound">🎴 Neue Runde</button>
                </div>
            </div>
            
            <div class="flashcard-overview" id="fc-overview">
                <h3 data-i18n="sections.allCards">Alle Karten</h3>
                <div class="fc-grid" id="fc-grid"></div>
            </div>
        `;
        main.appendChild(section);

        // Apply translations
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }

        // Back button handler
        section.querySelector('.back-btn').addEventListener('click', () => {
            navigateToSection('dashboard');
        });

        // Filter
        document.getElementById('fc-filter-tag')?.addEventListener('change', (e) => {
            renderOverview(e.target.value);
        });

        // Add nav link and topic card
        addFlashcardNavLink();
        addFlashcardCard();
        renderOverview('all');
    }

    function addFlashcardNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="karteikarten"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'karteikarten';
            link.dataset.i18n = 'nav.flashcards';
            link.textContent = 'Karten';
            navLinks.insertBefore(link, navLinks.lastElementChild);
            link.addEventListener('click', (e) => {
                e.preventDefault();
                navigateToSection('karteikarten');
            });
            if (window.AlgoMath && AlgoMath.i18n) {
                AlgoMath.i18n.applyTranslations();
            }
        }
    }

    function addFlashcardCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="karteikarten"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'karteikarten';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #ec4899, #8b5cf6);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M12 8v8M8 12h8"/>
                </svg>
            </div>
            <h3 class="card-title" data-i18n="cards.flashcards.title">Karteikarten</h3>
            <p class="card-description" data-i18n="cards.flashcards.description">Formeln & Regeln flippen</p>
            <div class="card-progress">
                <div class="progress-bar-mini">
                    <div class="progress-fill" style="width: 0%"></div>
                </div>
                <span class="progress-label">${flashcards.length} <span data-i18n="flashcards.cards">Karten</span></span>
            </div>
            <div class="card-topics">
                <span class="topic-tag">Flip</span>
                <span class="topic-tag" data-i18n="quiz.allTopics">Alle Themen</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('karteikarten'));
        container.insertBefore(card, container.lastElementChild);
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }
    }

    function renderOverview(filter) {
        const grid = document.getElementById('fc-grid');
        if (!grid) return;

        let cards = flashcards;
        if (filter !== 'all') {
            cards = flashcards.filter(c => c.tag === filter);
        }

        document.getElementById('fc-total').textContent = cards.length;

        const lang = getLang();
        grid.innerHTML = cards.map((card, i) => {
            const front = typeof card.front === 'object' ? card.front[lang] : card.front;
            return `
                <div class="fc-mini" onclick="AlgoMath.Flashcards.showSingle(${flashcards.indexOf(card)})">
                    <span class="fc-mini-tag" style="background: ${getTagColor(card.tag)}">${card.tag}</span>
                    <span class="fc-mini-text">${front.substring(0, 40)}...</span>
                </div>
            `;
        }).join('');
    }

    function getTagColor(tag) {
        const colors = {
            'induction': '#6366f1', 'probability': '#8b5cf6', 'relations': '#a855f7',
            'graphs': '#22c55e', 'trees': '#10b981', 'matching': '#f59e0b',
            'numerics': '#3b82f6', 'optimization': '#ec4899'
        };
        return colors[tag] || '#6366f1';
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
        const filter = document.getElementById('fc-filter-tag')?.value || 'all';
        currentCards = filter === 'all'
            ? [...flashcards]
            : flashcards.filter(c => c.tag === filter);

        shuffle();
        currentIndex = 0;
        correctCount = 0;
        wrongCount = 0;

        document.getElementById('fc-overview').style.display = 'none';
        document.getElementById('fc-done').style.display = 'none';
        document.getElementById('fc-container').style.display = 'block';

        showCard();
        updateStats();
    }

    function shuffle() {
        for (let i = currentCards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [currentCards[i], currentCards[j]] = [currentCards[j], currentCards[i]];
        }
        showToast(window.t ? t('toasts.cardsShuffle') : 'Karten gemischt! 🔀', 'info');
    }

    function showCard() {
        if (currentIndex >= currentCards.length) {
            showDone();
            return;
        }

        const lang = getLang();
        const card = currentCards[currentIndex];
        document.getElementById('fc-tag').textContent = card.tag;
        document.getElementById('fc-tag').style.background = getTagColor(card.tag);

        // Get localized content
        const front = typeof card.front === 'object' ? card.front[lang] : card.front;
        const back = typeof card.back === 'object' ? card.back[lang] : card.back;

        document.getElementById('fc-front-content').innerHTML = renderRichText(front);
        document.getElementById('fc-back-content').innerHTML = renderRichText(back);

        // Reset flip
        document.getElementById('flashcard-inner').classList.remove('flipped');

        // Update progress
        document.getElementById('fc-progress-text').textContent =
            `${currentIndex + 1} / ${currentCards.length}`;
        document.getElementById('fc-progress-fill').style.width =
            `${((currentIndex + 1) / currentCards.length) * 100}%`;
    }

    function flip() {
        document.getElementById('flashcard-inner').classList.toggle('flipped');
    }

    function answer(correct) {
        if (correct) {
            correctCount++;
        } else {
            wrongCount++;
            // Add to end for repeat
            currentCards.push(currentCards[currentIndex]);
        }

        currentIndex++;
        updateStats();
        showCard();
    }

    function updateStats() {
        document.getElementById('fc-correct').textContent = correctCount;
        document.getElementById('fc-wrong').textContent = wrongCount;
    }

    function showDone() {
        document.getElementById('fc-container').style.display = 'none';
        document.getElementById('fc-done').style.display = 'block';
        document.getElementById('fc-final-correct').textContent = correctCount;
        document.getElementById('fc-final-wrong').textContent = wrongCount;

        showToast(window.t ? t('toasts.roundComplete') : 'Runde geschafft! 🎉', 'success');
    }

    function repeatWrong() {
        if (wrongCount === 0) {
            showToast(window.t ? t('toasts.noWrongCards') : 'Keine falschen Karten!', 'info');
            return;
        }
        currentCards = currentCards.slice(-wrongCount);
        currentIndex = 0;
        correctCount = 0;
        wrongCount = 0;

        document.getElementById('fc-done').style.display = 'none';
        document.getElementById('fc-container').style.display = 'block';

        showCard();
        updateStats();
    }

    function showSingle(index) {
        currentCards = [flashcards[index]];
        currentIndex = 0;
        correctCount = 0;
        wrongCount = 0;

        document.getElementById('fc-overview').style.display = 'none';
        document.getElementById('fc-done').style.display = 'none';
        document.getElementById('fc-container').style.display = 'block';

        showCard();
    }

    function reset() {
        document.getElementById('fc-container').style.display = 'none';
        document.getElementById('fc-done').style.display = 'none';
        document.getElementById('fc-overview').style.display = 'block';

        correctCount = 0;
        wrongCount = 0;
        currentIndex = 0;
        currentCards = [];

        updateStats();
        renderOverview(document.getElementById('fc-filter-tag')?.value || 'all');
        showToast(window.t ? t('settings.allReset') : 'Karteikarten zurückgesetzt! 🔄', 'success');
    }

    // Init on load
    document.addEventListener('DOMContentLoaded', initFlashcards);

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
    AlgoMath.Flashcards = {
        start,
        shuffle,
        flip,
        answer,
        repeatWrong,
        showSingle,
        reset
    };
})();
