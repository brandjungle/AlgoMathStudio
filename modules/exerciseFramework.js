/* =====================================================
   AlgoMath Trainer - Exercise Framework
   Interaktives Übungssystem mit verschiedenen Fragetypen
   ===================================================== */

(function() {
    'use strict';

    class ExerciseFramework {
        constructor(containerId, moduleId) {
            this.container = document.getElementById(containerId);
            this.moduleId = moduleId;
            this.currentExercise = null;
            this.exercises = [];
            this.currentIndex = 0;
            this.sessionStats = {
                correct: 0,
                wrong: 0,
                startTime: null
            };
        }

        // Übung registrieren
        registerExercise(exercise) {
            this.exercises.push({
                id: exercise.id,
                type: exercise.type, // 'multiple-choice', 'input', 'ordering', 'matching', 'fill-sequence', 'interactive'
                question: exercise.question,
                data: exercise.data,
                validate: exercise.validate,
                hint: exercise.hint,
                explanation: exercise.explanation,
                difficulty: exercise.difficulty || 'medium'
            });
        }

        // Übung anzeigen
        renderExercise(index) {
            if (!this.container) {
                console.error('Exercise container not found');
                return;
            }

            if (index >= this.exercises.length) {
                this.showSummary();
                return;
            }

            if (this.sessionStats.startTime === null) {
                this.sessionStats.startTime = new Date();
            }

            this.currentIndex = index;
            this.currentExercise = this.exercises[index];
            const t = window.t || ((k) => k);
            
            const html = `
                <div class="exercise-card">
                    <div class="exercise-header">
                        <span class="exercise-progress">${index + 1} / ${this.exercises.length}</span>
                        <span class="exercise-difficulty ${this.currentExercise.difficulty}">
                            ${this.getDifficultyLabel(this.currentExercise.difficulty)}
                        </span>
                    </div>
                    
                    <div class="exercise-question">
                        <h3>${this.getLocalizedText(this.currentExercise.question)}</h3>
                    </div>
                    
                    <div class="exercise-content" id="exercise-content">
                        ${this.renderExerciseContent()}
                    </div>
                    
                    <div class="exercise-actions">
                        <button class="btn-hint" onclick="window.currentExerciseFramework.showHint()">
                            💡 ${t('exercise.hint')}
                        </button>
                        <button class="btn-check" onclick="window.currentExerciseFramework.checkAnswer()">
                            ✓ ${t('exercise.check')}
                        </button>
                    </div>
                    
                    <div class="exercise-feedback" id="exercise-feedback" style="display: none;"></div>
                    <div class="exercise-hint" id="exercise-hint" style="display: none;"></div>
                </div>
            `;
            
            this.container.innerHTML = html;
            this.initializeExerciseInteraction();
            
            // Globale Referenz für onclick Handler
            window.currentExerciseFramework = this;
        }

        getLocalizedText(text) {
            if (typeof text === 'string') return text;
            const lang = window.i18n?.getLanguage?.() || 'de';
            return text[lang] || text.de || text.en || text;
        }

        renderExerciseContent() {
            const ex = this.currentExercise;
            
            switch (ex.type) {
                case 'multiple-choice':
                    return this.renderMultipleChoice(ex.data);
                case 'input':
                    return this.renderInput(ex.data);
                case 'ordering':
                    return this.renderOrdering(ex.data);
                case 'matching':
                    return this.renderMatching(ex.data);
                case 'fill-sequence':
                    return this.renderFillSequence(ex.data);
                case 'interactive':
                    return this.renderInteractive(ex.data);
                default:
                    return '<p>Unbekannter Übungstyp</p>';
            }
        }

        renderMultipleChoice(data) {
            const options = this.getLocalizedText(data.options) || data.options;
            return `
                <div class="mc-options">
                    ${options.map((opt, i) => `
                        <label class="mc-option" data-index="${i}">
                            <input type="${data.multiple ? 'checkbox' : 'radio'}" name="mc-answer" value="${i}">
                            <span class="mc-label">${opt}</span>
                        </label>
                    `).join('')}
                </div>
            `;
        }

        renderInput(data) {
            const t = window.t || ((k) => k);
            return `
                <div class="input-exercise">
                    ${data.prefix ? `<span class="input-prefix">${data.prefix}</span>` : ''}
                    <input type="text" id="user-answer" class="exercise-input" 
                           placeholder="${data.placeholder || t('exercise.yourAnswer')}"
                           autocomplete="off"
                           ${data.pattern ? `pattern="${data.pattern}"` : ''}>
                    ${data.suffix ? `<span class="input-suffix">${data.suffix}</span>` : ''}
                </div>
            `;
        }

        renderOrdering(data) {
            const items = this.getLocalizedText(data.items) || data.items;
            const shuffled = [...items].sort(() => Math.random() - 0.5);
            const t = window.t || ((k) => k);
            return `
                <div class="ordering-exercise">
                    <p class="ordering-instruction">${t('exercise.dragToOrder')}</p>
                    <div class="ordering-list" id="ordering-list">
                        ${shuffled.map((item, i) => `
                            <div class="ordering-item" draggable="true" data-value="${item}">
                                <span class="drag-handle">⋮⋮</span>
                                <span>${item}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        renderMatching(data) {
            const left = this.getLocalizedText(data.left) || data.left;
            const right = this.getLocalizedText(data.right) || data.right;
            const shuffledRight = [...right].sort(() => Math.random() - 0.5);
            const t = window.t || ((k) => k);
            return `
                <div class="matching-exercise">
                    <p class="matching-instruction">${t('exercise.matchPairs')}</p>
                    <div class="matching-container">
                        <div class="matching-left">
                            ${left.map((item, i) => `
                                <div class="matching-item-left" data-index="${i}">${item}</div>
                            `).join('')}
                        </div>
                        <div class="matching-right">
                            ${shuffledRight.map((item) => `
                                <div class="matching-item-right" data-value="${item}">${item}</div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        renderFillSequence(data) {
            const sequence = data.sequence;
            const t = window.t || ((k) => k);
            return `
                <div class="sequence-exercise">
                    <p class="sequence-instruction">${this.getLocalizedText(data.instruction) || t('exercise.fillSequence')}</p>
                    <div class="sequence-container">
                        ${sequence.map((item, i) => {
                            if (item === null) {
                                return `<input type="text" class="sequence-input" data-index="${i}" placeholder="?">`;
                            }
                            return `<span class="sequence-fixed">${item}</span>`;
                        }).join('<span class="sequence-arrow">→</span>')}
                    </div>
                </div>
            `;
        }

        renderInteractive(data) {
            return `<div class="interactive-exercise" id="interactive-area"></div>`;
        }

        initializeExerciseInteraction() {
            const ex = this.currentExercise;
            
            // Click Handler für Multiple Choice
            document.querySelectorAll('.mc-option').forEach(option => {
                option.addEventListener('click', (e) => {
                    if (e.target.tagName !== 'INPUT') {
                        const input = option.querySelector('input');
                        input.checked = !input.checked;
                    }
                    option.classList.toggle('selected', option.querySelector('input').checked);
                });
            });
            
            if (ex.type === 'ordering') {
                this.initDragAndDrop();
            } else if (ex.type === 'matching') {
                this.initMatching();
            } else if (ex.type === 'interactive' && ex.data.init) {
                setTimeout(() => {
                    ex.data.init(document.getElementById('interactive-area'), this);
                }, 100);
            }

            // Enter-Taste für Input
            const inputField = document.getElementById('user-answer');
            if (inputField) {
                inputField.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        this.checkAnswer();
                    }
                });
                inputField.focus();
            }
        }

        initDragAndDrop() {
            const list = document.getElementById('ordering-list');
            if (!list) return;

            let draggedItem = null;

            list.querySelectorAll('.ordering-item').forEach(item => {
                item.addEventListener('dragstart', (e) => {
                    draggedItem = item;
                    item.classList.add('dragging');
                    e.dataTransfer.effectAllowed = 'move';
                });

                item.addEventListener('dragend', () => {
                    item.classList.remove('dragging');
                    draggedItem = null;
                });

                item.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                });

                item.addEventListener('drop', (e) => {
                    e.preventDefault();
                    if (draggedItem && draggedItem !== item) {
                        const allItems = [...list.querySelectorAll('.ordering-item')];
                        const draggedIdx = allItems.indexOf(draggedItem);
                        const targetIdx = allItems.indexOf(item);
                        
                        if (draggedIdx < targetIdx) {
                            item.parentNode.insertBefore(draggedItem, item.nextSibling);
                        } else {
                            item.parentNode.insertBefore(draggedItem, item);
                        }
                    }
                });
            });

            // Touch Support
            let touchItem = null;
            list.querySelectorAll('.ordering-item').forEach(item => {
                item.addEventListener('touchstart', (e) => {
                    touchItem = item;
                    item.classList.add('dragging');
                });

                item.addEventListener('touchmove', (e) => {
                    e.preventDefault();
                });

                item.addEventListener('touchend', (e) => {
                    if (touchItem) {
                        touchItem.classList.remove('dragging');
                        touchItem = null;
                    }
                });
            });
        }

        initMatching() {
            const leftItems = document.querySelectorAll('.matching-item-left');
            const rightItems = document.querySelectorAll('.matching-item-right');
            let selectedLeft = null;

            leftItems.forEach(item => {
                item.addEventListener('click', () => {
                    leftItems.forEach(i => i.classList.remove('selected'));
                    item.classList.add('selected');
                    selectedLeft = item;
                });
            });

            rightItems.forEach(item => {
                item.addEventListener('click', () => {
                    if (selectedLeft && !item.classList.contains('matched')) {
                        // Vorherige Zuordnung des linken Items entfernen
                        const prevMatch = document.querySelector(`.matching-item-right[data-matched-with="${selectedLeft.dataset.index}"]`);
                        if (prevMatch) {
                            prevMatch.classList.remove('matched');
                            delete prevMatch.dataset.matchedWith;
                        }

                        // Neue Zuordnung
                        item.dataset.matchedWith = selectedLeft.dataset.index;
                        selectedLeft.dataset.matchedWith = item.dataset.value;
                        
                        selectedLeft.classList.remove('selected');
                        selectedLeft.classList.add('matched');
                        item.classList.add('matched');
                        
                        selectedLeft = null;
                    }
                });
            });
        }

        getUserAnswer() {
            const ex = this.currentExercise;
            
            switch (ex.type) {
                case 'multiple-choice':
                    const checked = document.querySelectorAll('input[name="mc-answer"]:checked');
                    return Array.from(checked).map(c => parseInt(c.value));
                    
                case 'input':
                    return document.getElementById('user-answer')?.value?.trim() || '';
                    
                case 'ordering':
                    const items = document.querySelectorAll('.ordering-item');
                    return Array.from(items).map(i => i.dataset.value);
                    
                case 'matching':
                    const leftItems = document.querySelectorAll('.matching-item-left');
                    const matches = {};
                    leftItems.forEach(item => {
                        if (item.dataset.matchedWith) {
                            matches[item.textContent.trim()] = item.dataset.matchedWith;
                        }
                    });
                    return matches;
                    
                case 'fill-sequence':
                    const inputs = document.querySelectorAll('.sequence-input');
                    return Array.from(inputs).map(i => i.value.trim());
                    
                case 'interactive':
                    return ex.data.getAnswer ? ex.data.getAnswer() : null;
                    
                default:
                    return null;
            }
        }

        checkAnswer() {
            const userAnswer = this.getUserAnswer();
            const ex = this.currentExercise;
            const isCorrect = ex.validate(userAnswer, ex.data);
            
            // SRS aktualisieren
            const quality = isCorrect ? 5 : 2;
            if (window.SRS) {
                window.SRS.processAnswer(this.moduleId, ex.id, quality, ex.difficulty);
            }

            // Session Stats
            if (isCorrect) {
                this.sessionStats.correct++;
            } else {
                this.sessionStats.wrong++;
            }
            
            this.showFeedback(isCorrect, this.getLocalizedText(ex.explanation));
        }

        showFeedback(isCorrect, explanation) {
            const feedbackEl = document.getElementById('exercise-feedback');
            if (!feedbackEl) return;
            
            const t = window.t || ((k) => k);
            feedbackEl.style.display = 'block';
            feedbackEl.className = `exercise-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
            
            const xpGained = isCorrect ? window.SRS?.calculateXP(5, this.currentExercise.difficulty) || 20 : 0;
            
            feedbackEl.innerHTML = `
                <div class="feedback-icon">
                    ${isCorrect ? '✓' : '✗'}
                </div>
                <div class="feedback-text">
                    <strong>${isCorrect ? t('exercise.correct') : t('exercise.wrong')}</strong>
                    ${isCorrect ? `<span class="xp-gain">+${xpGained} XP</span>` : ''}
                    ${explanation ? `<p>${explanation}</p>` : ''}
                </div>
                <button class="btn-next" onclick="window.currentExerciseFramework.nextExercise()">
                    ${this.currentIndex < this.exercises.length - 1 ? t('exercise.next') : t('exercise.showResult')}
                    →
                </button>
            `;

            // Buttons deaktivieren
            document.querySelector('.btn-check')?.setAttribute('disabled', 'true');
            document.querySelector('.btn-hint')?.setAttribute('disabled', 'true');

            // Visuelle Rückmeldung bei MC
            if (this.currentExercise.type === 'multiple-choice') {
                const correctIndex = this.currentExercise.data.correctIndex;
                document.querySelectorAll('.mc-option').forEach((opt, i) => {
                    if (i === correctIndex) {
                        opt.classList.add('correct-answer');
                    } else if (opt.classList.contains('selected') && i !== correctIndex) {
                        opt.classList.add('wrong-answer');
                    }
                });
            }
        }

        showHint() {
            const hintEl = document.getElementById('exercise-hint');
            if (hintEl && this.currentExercise.hint) {
                hintEl.style.display = 'block';
                hintEl.innerHTML = `💡 ${this.getLocalizedText(this.currentExercise.hint)}`;
            }
        }

        nextExercise() {
            this.renderExercise(this.currentIndex + 1);
        }

        showSummary() {
            const t = window.t || ((k) => k);
            const stats = window.SRS?.getModuleStats(this.moduleId) || {};
            const globalStats = window.SRS?.getGlobalStats() || {};
            
            const totalTime = Math.round((new Date() - this.sessionStats.startTime) / 1000);
            const minutes = Math.floor(totalTime / 60);
            const seconds = totalTime % 60;
            
            const accuracy = this.sessionStats.correct + this.sessionStats.wrong > 0
                ? Math.round(this.sessionStats.correct / (this.sessionStats.correct + this.sessionStats.wrong) * 100)
                : 0;
            
            this.container.innerHTML = `
                <div class="exercise-summary">
                    <div class="summary-header">
                        <h2>🎉 ${t('exercise.completed')}</h2>
                    </div>
                    
                    <div class="summary-stats-grid">
                        <div class="summary-stat">
                            <span class="stat-value">${this.sessionStats.correct}</span>
                            <span class="stat-label">${t('exercise.correctAnswers')}</span>
                        </div>
                        <div class="summary-stat">
                            <span class="stat-value">${this.sessionStats.wrong}</span>
                            <span class="stat-label">${t('exercise.wrongAnswers')}</span>
                        </div>
                        <div class="summary-stat">
                            <span class="stat-value">${accuracy}%</span>
                            <span class="stat-label">${t('exercise.accuracy')}</span>
                        </div>
                        <div class="summary-stat">
                            <span class="stat-value">${minutes}:${seconds.toString().padStart(2, '0')}</span>
                            <span class="stat-label">${t('exercise.time')}</span>
                        </div>
                    </div>
                    
                    <div class="summary-level">
                        <div class="level-info">
                            <span class="level-badge">Level ${globalStats.level || 1}</span>
                            <span class="xp-info">${globalStats.totalXP || 0} XP</span>
                        </div>
                        <div class="xp-bar">
                            <div class="xp-fill" style="width: ${((globalStats.totalXP || 0) / (Math.floor(100 * Math.pow(1.5, (globalStats.level || 1) - 1)))) * 100}%"></div>
                        </div>
                        <span class="xp-next">${globalStats.xpToNextLevel || 100} XP ${t('exercise.toNextLevel')}</span>
                    </div>
                    
                    <div class="summary-actions">
                        <button class="btn-primary" onclick="window.currentExerciseFramework.restart()">
                            🔄 ${t('exercise.retry')}
                        </button>
                        <button class="btn-secondary" onclick="window.currentExerciseFramework.startDueReview()">
                            📚 ${t('exercise.reviewDue')}
                        </button>
                    </div>
                </div>
            `;
        }

        restart() {
            this.currentIndex = 0;
            this.sessionStats = { correct: 0, wrong: 0, startTime: null };
            // Shuffle exercises
            this.exercises = [...this.exercises].sort(() => Math.random() - 0.5);
            this.renderExercise(0);
        }

        getDifficultyLabel(diff) {
            const t = window.t || ((k) => k);
            const labels = {
                easy: t('difficulty.easy'),
                medium: t('difficulty.medium'),
                hard: t('difficulty.hard')
            };
            return labels[diff] || diff;
        }

        // Übungen starten
        start() {
            if (this.exercises.length === 0) {
                const t = window.t || ((k) => k);
                this.container.innerHTML = `<p class="no-exercises">${t('exercise.noExercises')}</p>`;
                return;
            }
            this.sessionStats = { correct: 0, wrong: 0, startTime: null };
            this.renderExercise(0);
        }

        // Zufällige Übungen auswählen
        startRandom(count = 5) {
            const shuffled = [...this.exercises].sort(() => Math.random() - 0.5);
            this.exercises = shuffled.slice(0, Math.min(count, shuffled.length));
            this.start();
        }

        // Fällige Karten wiederholen
        startDueReview() {
            const dueCards = window.SRS?.getDueCards(this.moduleId) || [];
            const t = window.t || ((k) => k);
            
            if (dueCards.length === 0) {
                this.container.innerHTML = `
                    <div class="no-due-cards">
                        <span class="check-icon">✓</span>
                        <h3>${t('exercise.allDone')}</h3>
                        <p>${t('exercise.noDueCards')}</p>
                        <button class="btn-primary" onclick="window.currentExerciseFramework.startRandom(5)">
                            🎲 ${t('exercise.practiceRandom')}
                        </button>
                    </div>
                `;
                return;
            }
            
            // Nur fällige Übungen
            const originalExercises = [...this.exercises];
            this.exercises = this.exercises.filter(ex => 
                dueCards.some(card => card.cardId === ex.id)
            );
            
            if (this.exercises.length === 0) {
                this.exercises = originalExercises;
                this.startRandom(5);
            } else {
                this.start();
            }
        }
    }

    // Globale Referenz
    window.ExerciseFramework = ExerciseFramework;

})();
