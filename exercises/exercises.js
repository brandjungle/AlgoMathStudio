/* =====================================================
   AlgoMath Trainer - Aufgabenbank & Übungssystem
   ===================================================== */

(function () {
    'use strict';

    let exercises = [];
    let currentExercise = null;
    let exerciseHistory = [];
    let filters = { tag: 'all', difficulty: 'all' };

    // Load exercises on init
    document.addEventListener('DOMContentLoaded', () => {
        loadExercises();
        initExerciseUI();
    });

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

    function loadExercises() {
        try {
            // Fix für file:// Protokoll: Nutze JS-Objekte statt fetch
            if (window.baseData && window.baseData.exercises) {
                exercises = window.baseData.exercises;
                window.exerciseTags = window.baseData.tags || {};
            } else {
                exercises = [];
            }

            if (window.additionalExercises) {
                exercises = exercises.concat(window.additionalExercises);
            }
            if (window.examExercises) {
                exercises = exercises.concat(window.examExercises);
            }

            console.log(`Loaded ${exercises.length} exercises from JS bundles`);
        } catch (e) {
            console.error('Error loading exercises:', e);
            if (window.additionalExercises) exercises = exercises.concat(window.additionalExercises);
            if (window.examExercises) exercises = exercises.concat(window.examExercises);
        }
    }

    function initExerciseUI() {
        // Add exercise section if not exists
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('uebungen')) return;

        const section = document.createElement('section');
        section.id = 'uebungen';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard" data-i18n="buttons.back">← Zurück</button>
                <h1 data-i18n="exercises.title">📚 Aufgabenbank</h1>
            </div>
            
            <div class="exercise-controls">
                <div class="filter-group">
                    <label data-i18n="exercises.topic">Thema:</label>
                    <select id="filter-tag">
                        <option value="all" data-i18n="exercises.all">Alle Themen</option>
                        <option value="induction" data-i18n="tags.induction">Induktion & Logik</option>
                        <option value="probability" data-i18n="tags.probability">Wahrscheinlichkeit</option>
                        <option value="relations" data-i18n="tags.relations">Relationen & Mengen</option>
                        <option value="graphs" data-i18n="tags.graphs">Graphentheorie Basics</option>
                        <option value="trees" data-i18n="tags.trees">Bäume & Prüfer-Code</option>
                        <option value="matching" data-i18n="tags.matching">Matching-Theorie</option>
                        <option value="numerics" data-i18n="tags.numerics">Numerik & LinAlg</option>
                        <option value="optimization" data-i18n="tags.optimization">Optimierung (KKT)</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label data-i18n="exercises.difficulty">Schwierigkeit:</label>
                    <select id="filter-difficulty">
                        <option value="all" data-i18n="exercises.all">Alle</option>
                        <option value="1">⭐ <span data-i18n="exercises.easy">Leicht</span></option>
                        <option value="2">⭐⭐ <span data-i18n="exercises.medium">Mittel</span></option>
                        <option value="3">⭐⭐⭐ <span data-i18n="exercises.hard">Schwer</span></option>
                    </select>
                </div>
                <button class="btn-primary" onclick="AlgoMath.Exercises.random()" data-i18n="buttons.randomExercise">🎲 Zufällige Aufgabe</button>
                <button class="btn-accent" onclick="AlgoMath.Exercises.startSimulation()" data-i18n="buttons.examSimulation">⏱️ Klausur-Simulation</button>
            </div>
            
            <div class="exercise-stats">
                <div class="stat-box">
                    <span class="stat-number" id="ex-total">0</span>
                    <span class="stat-text" data-i18n="exercises.tasks">Aufgaben</span>
                </div>
                <div class="stat-box">
                    <span class="stat-number" id="ex-solved">0</span>
                    <span class="stat-text" data-i18n="exercises.solved">Gelöst</span>
                </div>
                <div class="stat-box">
                    <span class="stat-number" id="ex-streak">0</span>
                    <span class="stat-text" data-i18n="exercises.streak">Streak</span>
                </div>
            </div>
            
            <div class="exercise-list" id="exercise-list"></div>
            
            <div class="exercise-detail" id="exercise-detail" style="display:none;">
                <div class="exercise-card-large">
                    <div class="exercise-header">
                        <span class="exercise-tag" id="ex-tag"></span>
                        <span class="exercise-difficulty" id="ex-diff"></span>
                        <span class="exercise-source" id="ex-source"></span>
                    </div>
                    <h2 id="ex-title"></h2>
                    <div class="exercise-question" id="ex-question"></div>
                    
                    <div class="exercise-hints" id="ex-hints"></div>
                    
                    <div class="exercise-learnbox" id="ex-learnbox"></div>
                    
                    <div class="exercise-actions">
                        <button class="btn-secondary" onclick="AlgoMath.Exercises.showHint()"><span data-i18n="buttons.hint">💡 Hinweis</span></button>
                        <button class="btn-secondary" onclick="AlgoMath.Exercises.toggleLearnbox()"><span data-i18n="exercises.learningHelp">📚 Lernhilfe</span></button>
                        <button class="btn-primary" onclick="AlgoMath.Exercises.showSolution()"><span data-i18n="buttons.showSolution">📖 Lösung zeigen</span></button>
                        <button class="btn-accent" onclick="AlgoMath.Exercises.markSolved()"><span data-i18n="buttons.solved">✅ Gelöst</span></button>
                    </div>
                    
                    <div class="exercise-solution" id="ex-solution" style="display:none;"></div>
                    
                    <div class="exercise-nav">
                        <button class="btn-secondary" onclick="AlgoMath.Exercises.showList()"><span data-i18n="exercises.backToList">← Zurück zur Liste</span></button>
                        <button class="btn-primary" onclick="AlgoMath.Exercises.next()"><span data-i18n="exercises.nextExercise">Nächste Aufgabe →</span></button>
                    </div>
                </div>
            </div>
        `;
        main.appendChild(section);

        // Apply translations
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }

        // Add nav link
        addExerciseNavLink();
        addExerciseCard();

        // Init filters
        document.getElementById('filter-tag')?.addEventListener('change', (e) => {
            filters.tag = e.target.value;
            renderExerciseList();
        });
        document.getElementById('filter-difficulty')?.addEventListener('change', (e) => {
            filters.difficulty = e.target.value;
            renderExerciseList();
        });

        renderExerciseList();
        updateStats();
    }

    function addExerciseCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="uebungen"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'uebungen';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #f59e0b, #ef4444);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
                    <rect x="9" y="3" width="6" height="4" rx="2"/>
                    <path d="M9 12h6M9 16h6"/>
                </svg>
            </div>
            <h3 class="card-title" data-i18n="cards.exercises.title">Aufgabenbank</h3>
            <p class="card-description" data-i18n="cards.exercises.description">Klausuraufgaben mit Lösungen</p>
            <div class="card-progress">
                <div class="progress-bar-mini">
                    <div class="progress-fill" style="width: 0%"></div>
                </div>
                <span class="progress-label" id="ex-progress-label"></span>
            </div>
            <div class="card-topics">
                <span class="topic-tag" data-i18n="quiz.allTopics">Alle Themen</span>
                <span class="topic-tag">Hints</span>
                <span class="topic-tag" data-i18n="exercises.solution">Lösungen</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('uebungen'));
        container.insertBefore(card, container.lastElementChild);
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }
    }

    function addExerciseNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="uebungen"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'uebungen';
            link.dataset.i18n = 'nav.exercises';
            link.textContent = 'Aufgaben';
            navLinks.insertBefore(link, navLinks.lastElementChild);
            link.addEventListener('click', (e) => { e.preventDefault(); navigateToSection('uebungen'); });
            if (window.AlgoMath && AlgoMath.i18n) {
                AlgoMath.i18n.applyTranslations();
            }
        }
    }

    function renderExerciseList() {
        const list = document.getElementById('exercise-list');
        if (!list) return;

        let filtered = exercises;

        if (filters.tag !== 'all') {
            filtered = filtered.filter(ex => ex.tag === filters.tag);
        }
        if (filters.difficulty !== 'all') {
            filtered = filtered.filter(ex => ex.difficulty === parseInt(filters.difficulty));
        }

        if (filtered.length === 0) {
            list.innerHTML = `<p class="no-results" data-i18n="exercises.noResults">${t('exercises.noResults')}</p>`;
            return;
        }

        const lang = getLang();
        list.innerHTML = filtered.map(ex => {
            const solved = isSolved(ex.id);
            const diffStars = '⭐'.repeat(ex.difficulty);
            const tagInfo = window.exerciseTags?.[ex.tag] || { name: ex.tag, color: '#6366f1' };
            const title = typeof ex.title === 'object' ? ex.title[lang] : ex.title;

            return `
                <div class="exercise-item ${solved ? 'solved' : ''}" onclick="AlgoMath.Exercises.show('${ex.id}')">
                    <div class="exercise-item-left">
                        <span class="exercise-tag-mini" style="background: ${tagInfo.color}">${ex.tag}</span>
                        <span class="exercise-title">${title}</span>
                    </div>
                    <div class="exercise-item-right">
                        <span class="exercise-diff">${diffStars}</span>
                        ${solved ? '<span class="solved-badge">✅</span>' : ''}
                    </div>
                </div>
            `;
        }).join('');

        document.getElementById('ex-total').textContent = filtered.length;
    }

    function getLang() {
        return window.AlgoMath && AlgoMath.i18n ? AlgoMath.i18n.getCurrentLanguage() : 'de';
    }

    function show(id) {
        currentExercise = exercises.find(ex => ex.id === id);
        if (!currentExercise) return;

        const lang = getLang();
        document.getElementById('exercise-list').style.display = 'none';
        document.getElementById('exercise-detail').style.display = 'block';

        const tagInfo = window.exerciseTags?.[currentExercise.tag] || {};

        document.getElementById('ex-tag').textContent = currentExercise.tag + ' - ' + (tagInfo.name || '');
        document.getElementById('ex-tag').style.background = tagInfo.color || '#6366f1';
        document.getElementById('ex-diff').textContent = '⭐'.repeat(currentExercise.difficulty);
        document.getElementById('ex-source').textContent = currentExercise.source || '';

        const title = typeof currentExercise.title === 'object' ? currentExercise.title[lang] : currentExercise.title;
        const question = typeof currentExercise.question === 'object' ? currentExercise.question[lang] : currentExercise.question;

        document.getElementById('ex-title').textContent = title;
        document.getElementById('ex-question').innerHTML = renderRichText(question);

        // Reset hints and solution
        document.getElementById('ex-hints').innerHTML = '';
        document.getElementById('ex-solution').style.display = 'none';
        document.getElementById('ex-solution').innerHTML = '';

        currentExercise._hintIndex = 0;
    }

    function showList() {
        document.getElementById('exercise-list').style.display = 'block';
        document.getElementById('exercise-detail').style.display = 'none';
        currentExercise = null;
    }

    function showHint() {
        if (!currentExercise) return;
        const hints = currentExercise.hints;
        if (!hints) return;

        const lang = getLang();
        const hintList = Array.isArray(hints) ? hints : (hints[lang] || []);

        const idx = currentExercise._hintIndex || 0;
        if (idx >= hintList.length) {
            showToast(t('toasts.noMoreHints'), 'info');
            return;
        }

        const hintsDiv = document.getElementById('ex-hints');
        const hint = document.createElement('div');
        hint.className = 'hint-box';
        hint.innerHTML = `<strong>💡 ${window.t ? t('buttons.hint') : 'Hinweis'} ${idx + 1}:</strong> ${renderRichText(hintList[idx])}`;
        hintsDiv.appendChild(hint);

        currentExercise._hintIndex = idx + 1;
        showToast(t('exercises.hintShown'), 'info');
    }

    function showSolution() {
        if (!currentExercise || !currentExercise.solution) return;
        const solDiv = document.getElementById('ex-solution');
        solDiv.style.display = 'block';

        let html = `<h3>📖 ${t('exercises.solution')}</h3>`;
        const lang = getLang();
        const solution = currentExercise.solution;

        if (solution.steps) {
            const steps = Array.isArray(solution.steps) ? solution.steps : (solution.steps[lang] || []);
            html += '<div class="solution-steps">';
            steps.forEach((step, i) => {
                html += `<div class="solution-step"><strong>${t('exercises.step')} ${i + 1}:</strong><br>${renderRichText(step)}</div>`;
            });
            html += '</div>';
        }

        if (solution.final) {
            const final = typeof solution.final === 'object' ? solution.final[lang] : solution.final;
            html += `<div class="solution-final"><strong>${t('exercises.result')}:</strong> ${renderRichText(final)}</div>`;
        }

        solDiv.innerHTML = html;
    }

    function toggleLearnbox() {
        if (!currentExercise) return;

        const learnbox = document.getElementById('ex-learnbox');
        if (learnbox.style.display === 'block') {
            learnbox.style.display = 'none';
            return;
        }

        const resources = getLearnResources(currentExercise.tag);

        let html = '<div class="learnbox-content">';
        html += `<h3>📚 ${t('exercises.learningHelp')}</h3>`;

        if (resources.formulas && resources.formulas.length > 0) {
            html += `<div class="learnbox-section"><h4>📐 ${t('exercises.formulas')}</h4><ul>`;
            resources.formulas.forEach(f => html += `<li><code>${renderRichText(f)}</code></li>`);
            html += '</ul></div>';
        }

        if (resources.rules && resources.rules.length > 0) {
            html += `<div class="learnbox-section"><h4>💡 ${t('exercises.rules')}</h4><ul>`;
            resources.rules.forEach(r => html += `<li>${renderRichText(r)}</li>`);
            html += '</ul></div>';
        }

        if (resources.mistakes && resources.mistakes.length > 0) {
            html += `<div class="learnbox-section mistakes"><h4>⚠️ ${t('exercises.mistakes')}</h4><ul>`;
            resources.mistakes.forEach(m => html += `<li>${renderRichText(m)}</li>`);
            html += '</ul></div>';
        }

        if (resources.related && resources.related.length > 0) {
            html += `<div class="learnbox-section"><h4>🔗 ${t('exercises.related')}</h4><p>` + resources.related.join(', ') + '</p></div>';
        }

        html += '</div>';
        learnbox.innerHTML = html;
        learnbox.style.display = 'block';
    }

    function getLearnResources(tag) {
        // Use t() to get resources from translation files
        // Since we patched i18n.js, t() can return objects/arrays now
        const resources = t(`learnbox.${tag}`);

        // Check if it returned a translation object or just the key string
        if (typeof resources === 'string') {
            return { formulas: [], rules: [], mistakes: [], related: [] };
        }

        return resources;
    }

    function markSolved() {
        if (!currentExercise) return;

        const solved = JSON.parse(localStorage.getItem('algomath-solved') || '[]');
        if (!solved.includes(currentExercise.id)) {
            solved.push(currentExercise.id);
            localStorage.setItem('algomath-solved', JSON.stringify(solved));

            const progress = JSON.parse(localStorage.getItem('algomath-progress') || '{}');
            progress.exercises = (progress.exercises || 0) + 1;
            localStorage.setItem('algomath-progress', JSON.stringify(progress));

            showToast(t('exercises.markedSolved'), 'success');
            updateStats();
            renderExerciseList();
        } else {
            showToast(t('exercises.alreadySolved'), 'info');
        }
    }

    function isSolved(id) {
        const solved = JSON.parse(localStorage.getItem('algomath-solved') || '[]');
        return solved.includes(id);
    }

    function random() {
        let filtered = exercises;
        if (filters.tag !== 'all') {
            filtered = filtered.filter(ex => ex.tag === filters.tag);
        }
        if (filters.difficulty !== 'all') {
            filtered = filtered.filter(ex => ex.difficulty === parseInt(filters.difficulty));
        }

        if (filtered.length === 0) {
            if (filtered.length === 0) {
                showToast(t('toasts.noExercisesFilter') || 'No exercises found', 'error');
                return;
            }
            return;
        }

        const unsolved = filtered.filter(ex => !isSolved(ex.id));
        const pool = unsolved.length > 0 ? unsolved : filtered;
        const random = pool[Math.floor(Math.random() * pool.length)];
        show(random.id);
    }

    function next() {
        if (!currentExercise) {
            random();
            return;
        }

        const idx = exercises.findIndex(ex => ex.id === currentExercise.id);
        const nextIdx = (idx + 1) % exercises.length;
        show(exercises[nextIdx].id);
    }

    function updateStats() {
        const solved = JSON.parse(localStorage.getItem('algomath-solved') || '[]');
        const solvedEl = document.getElementById('ex-solved');
        if (solvedEl) solvedEl.textContent = solved.length;

        const progress = JSON.parse(localStorage.getItem('algomath-progress') || '{}');
        const streakEl = document.getElementById('ex-streak');
        if (streakEl) streakEl.textContent = progress.streak || 0;

        const label = document.getElementById('ex-progress-label');
        if (label) label.textContent = `${solved.length} ${t('common.or') || '/'} ${exercises.length} ${t('exercises.solved')}`;
    }

    function renderRichText(text) {
        if (window.AlgoMath && AlgoMath.RichText && typeof AlgoMath.RichText.render === 'function') {
            return AlgoMath.RichText.render(text);
        }
        return String(text ?? '');
    }

    // Export
    AlgoMath.Exercises = {
        show,
        showList,
        showHint,
        showSolution,
        toggleLearnbox,
        markSolved,
        random,
        next
    };

})();
