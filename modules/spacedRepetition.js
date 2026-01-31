/* =====================================================
   AlgoMath Trainer - Spaced Repetition System
   SM-2 Algorithmus für optimales Lernen
   ===================================================== */

(function() {
    'use strict';

    const STORAGE_KEY = 'algomath_srs_data';

    class SpacedRepetitionSystem {
        constructor() {
            this.data = this.loadData();
        }

        loadData() {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : {
                cards: {},
                stats: {
                    totalReviews: 0,
                    correctAnswers: 0,
                    streakDays: 0,
                    lastReviewDate: null,
                    totalXP: 0,
                    level: 1
                }
            };
        }

        saveData() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
        }

        // SM-2 Algorithmus
        calculateNextReview(card, quality) {
            // quality: 0-5 (0=komplett falsch, 5=perfekt)
            let { easeFactor, interval, repetitions } = card;

            if (quality >= 3) {
                // Richtige Antwort
                if (repetitions === 0) {
                    interval = 1;
                } else if (repetitions === 1) {
                    interval = 6;
                } else {
                    interval = Math.round(interval * easeFactor);
                }
                repetitions++;
            } else {
                // Falsche Antwort - zurück auf Anfang
                repetitions = 0;
                interval = 1;
            }

            // Ease Factor anpassen
            easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

            const nextReview = new Date();
            nextReview.setDate(nextReview.getDate() + interval);

            return {
                easeFactor,
                interval,
                repetitions,
                nextReview: nextReview.toISOString(),
                lastReview: new Date().toISOString()
            };
        }

        // Karte hinzufügen oder aktualisieren
        addCard(moduleId, cardId, cardData = {}) {
            const key = `${moduleId}_${cardId}`;
            if (!this.data.cards[key]) {
                this.data.cards[key] = {
                    moduleId,
                    cardId,
                    ...cardData,
                    easeFactor: 2.5,
                    interval: 0,
                    repetitions: 0,
                    nextReview: new Date().toISOString(),
                    lastReview: null,
                    totalAttempts: 0,
                    correctAttempts: 0
                };
            }
            this.saveData();
            return this.data.cards[key];
        }

        // Antwort verarbeiten
        processAnswer(moduleId, cardId, quality, difficulty = 'medium') {
            const key = `${moduleId}_${cardId}`;
            let card = this.data.cards[key];
            
            if (!card) {
                card = this.addCard(moduleId, cardId, {});
            }

            const updates = this.calculateNextReview(card, quality);
            this.data.cards[key] = { ...card, ...updates };
            
            // Stats aktualisieren
            this.data.cards[key].totalAttempts++;
            if (quality >= 3) {
                this.data.cards[key].correctAttempts++;
                this.data.stats.correctAnswers++;
                
                // XP vergeben
                const xpGain = this.calculateXP(quality, difficulty);
                this.addXP(xpGain);
            }
            this.data.stats.totalReviews++;
            this.updateStreak();
            
            this.saveData();
            return {
                card: this.data.cards[key],
                xpGained: quality >= 3 ? this.calculateXP(quality, difficulty) : 0,
                isCorrect: quality >= 3
            };
        }

        calculateXP(quality, difficulty) {
            const baseXP = { easy: 10, medium: 20, hard: 35 };
            const qualityBonus = (quality - 3) * 5; // 0, 5, 10 extra
            return (baseXP[difficulty] || 20) + qualityBonus;
        }

        addXP(amount) {
            this.data.stats.totalXP += amount;
            
            // Level berechnen (100 XP pro Level, exponentiell)
            const xpForLevel = (level) => Math.floor(100 * Math.pow(1.5, level - 1));
            
            while (this.data.stats.totalXP >= xpForLevel(this.data.stats.level)) {
                this.data.stats.totalXP -= xpForLevel(this.data.stats.level);
                this.data.stats.level++;
                
                // Level Up Event
                if (window.showToast) {
                    const t = window.t || ((k) => k);
                    showToast(`🎉 ${t('srs.levelUp')} ${this.data.stats.level}!`, 'success');
                }
            }
            
            this.saveData();
        }

        updateStreak() {
            const today = new Date().toDateString();
            const lastReview = this.data.stats.lastReviewDate;
            
            if (lastReview) {
                const lastDate = new Date(lastReview);
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                
                if (lastDate.toDateString() === yesterday.toDateString()) {
                    this.data.stats.streakDays++;
                } else if (lastDate.toDateString() !== today) {
                    this.data.stats.streakDays = 1;
                }
            } else {
                this.data.stats.streakDays = 1;
            }
            
            this.data.stats.lastReviewDate = today;
        }

        // Karten zum Wiederholen holen
        getDueCards(moduleId = null) {
            const now = new Date();
            return Object.values(this.data.cards).filter(card => {
                const isDue = new Date(card.nextReview) <= now;
                const matchesModule = moduleId ? card.moduleId === moduleId : true;
                return isDue && matchesModule;
            });
        }

        // Alle Karten eines Moduls
        getModuleCards(moduleId) {
            return Object.values(this.data.cards).filter(c => c.moduleId === moduleId);
        }

        // Statistiken für ein Modul
        getModuleStats(moduleId) {
            const moduleCards = this.getModuleCards(moduleId);
            const dueCards = this.getDueCards(moduleId);
            
            const totalAttempts = moduleCards.reduce((sum, c) => sum + c.totalAttempts, 0);
            const correctAttempts = moduleCards.reduce((sum, c) => sum + c.correctAttempts, 0);
            
            return {
                totalCards: moduleCards.length,
                dueCards: dueCards.length,
                masteredCards: moduleCards.filter(c => c.repetitions >= 5).length,
                learningCards: moduleCards.filter(c => c.repetitions > 0 && c.repetitions < 5).length,
                newCards: moduleCards.filter(c => c.repetitions === 0).length,
                averageEase: moduleCards.length > 0 
                    ? moduleCards.reduce((sum, c) => sum + c.easeFactor, 0) / moduleCards.length 
                    : 2.5,
                accuracy: totalAttempts > 0 ? (correctAttempts / totalAttempts * 100) : 0
            };
        }

        getGlobalStats() {
            const allCards = Object.values(this.data.cards);
            const totalAttempts = allCards.reduce((sum, c) => sum + c.totalAttempts, 0);
            const correctAttempts = allCards.reduce((sum, c) => sum + c.correctAttempts, 0);
            
            return {
                ...this.data.stats,
                totalCards: allCards.length,
                dueCards: this.getDueCards().length,
                masteredCards: allCards.filter(c => c.repetitions >= 5).length,
                accuracy: totalAttempts > 0 
                    ? (correctAttempts / totalAttempts * 100).toFixed(1)
                    : 0,
                xpToNextLevel: this.getXPToNextLevel()
            };
        }

        getXPToNextLevel() {
            const xpForLevel = (level) => Math.floor(100 * Math.pow(1.5, level - 1));
            return xpForLevel(this.data.stats.level) - this.data.stats.totalXP;
        }

        // Fortschritt exportieren
        exportProgress() {
            return JSON.stringify(this.data, null, 2);
        }

        // Fortschritt importieren
        importProgress(jsonString) {
            try {
                this.data = JSON.parse(jsonString);
                this.saveData();
                return true;
            } catch (e) {
                console.error('SRS Import failed:', e);
                return false;
            }
        }

        // Zurücksetzen
        reset() {
            this.data = {
                cards: {},
                stats: {
                    totalReviews: 0,
                    correctAnswers: 0,
                    streakDays: 0,
                    lastReviewDate: null,
                    totalXP: 0,
                    level: 1
                }
            };
            this.saveData();
        }

        // Empfehlung was als nächstes zu tun ist
        getRecommendation() {
            const dueCards = this.getDueCards();
            const t = window.t || ((k) => k);
            
            // Priorität 1: Fällige Karten
            if (dueCards.length > 0) {
                return {
                    type: 'review',
                    priority: 1,
                    message: t('srs.dueCardsMessage', { count: dueCards.length }),
                    action: t('srs.reviewNow'),
                    data: { count: dueCards.length }
                };
            }
            
            // Priorität 2: Schwache Themen (< 60% Genauigkeit)
            const modules = ['graphs', 'sorting', 'numerics', 'optimization', 'dataStructures'];
            const weakModules = modules
                .map(m => ({ id: m, stats: this.getModuleStats(m) }))
                .filter(m => m.stats.totalCards > 0 && m.stats.accuracy < 60)
                .sort((a, b) => a.stats.accuracy - b.stats.accuracy);
            
            if (weakModules.length > 0) {
                return {
                    type: 'improve',
                    priority: 2,
                    message: t('srs.weakTopicMessage', { 
                        topic: weakModules[0].id, 
                        accuracy: weakModules[0].stats.accuracy.toFixed(0) 
                    }),
                    action: t('srs.practiceNow'),
                    data: { moduleId: weakModules[0].id }
                };
            }
            
            // Priorität 3: Neue Themen
            const newModules = modules
                .map(m => ({ id: m, stats: this.getModuleStats(m) }))
                .filter(m => m.stats.totalCards === 0);
            
            if (newModules.length > 0) {
                return {
                    type: 'new',
                    priority: 3,
                    message: t('srs.newTopicMessage', { topic: newModules[0].id }),
                    action: t('srs.startLearning'),
                    data: { moduleId: newModules[0].id }
                };
            }
            
            // Priorität 4: Alles erledigt
            return {
                type: 'challenge',
                priority: 4,
                message: t('srs.allDoneMessage'),
                action: t('srs.randomChallenge'),
                data: {}
            };
        }

        // Dashboard Stats aktualisieren
        updateDashboardStats() {
            const stats = this.getGlobalStats();
            
            // Level & XP
            const levelBadge = document.getElementById('user-level');
            const xpBarFill = document.getElementById('xp-bar-fill');
            const xpText = document.getElementById('xp-text');
            
            if (levelBadge) levelBadge.textContent = stats.level;
            
            if (xpBarFill && xpText) {
                const xpForLevel = Math.floor(100 * Math.pow(1.5, stats.level - 1));
                const currentXP = stats.totalXP;
                const percentage = Math.min(100, (currentXP / xpForLevel) * 100);
                
                xpBarFill.style.width = `${percentage}%`;
                xpText.textContent = `${currentXP} / ${xpForLevel} XP`;
            }
            
            // Streak
            const streakEl = document.getElementById('streak-days');
            if (streakEl) streakEl.textContent = stats.streakDays;
            
            // Übungen
            const exercisesEl = document.getElementById('exercises-completed');
            if (exercisesEl) exercisesEl.textContent = stats.totalReviews;
            
            // Themen (Mastered Cards)
            const topicsEl = document.getElementById('topics-completed');
            if (topicsEl) topicsEl.textContent = stats.masteredCards;
        }

        // Suggestion anzeigen
        showSuggestion() {
            const resultContainer = document.getElementById('suggestion-result');
            if (!resultContainer) return;
            
            const lang = window.currentLanguage || 'de';
            
            // Modul-Namen für Anzeige (direkt ohne i18n keys)
            const moduleNames = {
                graphs: { de: 'Graphentheorie', en: 'Graph Theory' },
                sorting: { de: 'Sortieralgorithmen', en: 'Sorting Algorithms' },
                numerics: { de: 'Numerik & Lineare Algebra', en: 'Numerics & Linear Algebra' },
                optimization: { de: 'Optimierung (KKT)', en: 'Optimization (KKT)' }
            };
            
            // Übersetzungen direkt hier (um i18n-Probleme zu vermeiden)
            const texts = {
                de: {
                    reviewMode: 'Wiederholung fällig',
                    cardsToReview: 'Karten zur Wiederholung',
                    reviewNow: 'Jetzt wiederholen',
                    improveMode: 'Verbesserung empfohlen',
                    accuracy: 'Genauigkeit',
                    practiceNow: 'Jetzt üben',
                    newModule: 'Neues Thema entdecken',
                    startLearning: 'Lernen starten',
                    challengeMode: 'Herausforderung',
                    allDone: 'Alles gelernt! Zeit für eine Challenge.',
                    randomChallenge: 'Zufällige Übung',
                    noCardsToReview: 'Keine Karten zur Wiederholung!'
                },
                en: {
                    reviewMode: 'Review Due',
                    cardsToReview: 'cards to review',
                    reviewNow: 'Review Now',
                    improveMode: 'Improvement Suggested',
                    accuracy: 'Accuracy',
                    practiceNow: 'Practice Now',
                    newModule: 'Discover New Topic',
                    startLearning: 'Start Learning',
                    challengeMode: 'Challenge',
                    allDone: 'All done! Time for a challenge.',
                    randomChallenge: 'Random Exercise',
                    noCardsToReview: 'No cards to review!'
                }
            };
            
            const t = texts[lang] || texts.de;
            
            // Bestimme was vorgeschlagen werden soll
            const suggestion = this.getSmartSuggestion();
            
            const iconMap = {
                review: '🔄',
                improve: '📈',
                new: '✨',
                challenge: '🏆',
                random: '🎲'
            };
            
            const moduleName = suggestion.moduleId 
                ? (moduleNames[suggestion.moduleId]?.[lang] || suggestion.moduleId)
                : '';
            
            let html = '';
            
            switch(suggestion.type) {
                case 'review':
                    html = `
                        <div class="suggestion-module">${iconMap.review} ${t.reviewMode}</div>
                        <div class="suggestion-title">${suggestion.count} ${t.cardsToReview}</div>
                        <button class="suggestion-start-btn" onclick="startReviewSession()">
                            ${t.reviewNow} →
                        </button>
                    `;
                    break;
                    
                case 'improve':
                    html = `
                        <div class="suggestion-module">${iconMap.improve} ${t.improveMode}</div>
                        <div class="suggestion-title">${moduleName}</div>
                        <p style="color: #666; font-size: 14px; margin: 8px 0;">${t.accuracy}: ${suggestion.accuracy}%</p>
                        <button class="suggestion-start-btn" onclick="startExerciseSession('${suggestion.moduleId}')">
                            ${t.practiceNow} →
                        </button>
                    `;
                    break;
                    
                case 'new':
                    html = `
                        <div class="suggestion-module">${iconMap.new} ${t.newModule}</div>
                        <div class="suggestion-title">${moduleName}</div>
                        <button class="suggestion-start-btn" onclick="startExerciseSession('${suggestion.moduleId}')">
                            ${t.startLearning} →
                        </button>
                    `;
                    break;
                    
                case 'random':
                    html = `
                        <div class="suggestion-module">${iconMap.random} ${moduleName}</div>
                        <div class="suggestion-title">${lang === 'de' ? 'Übung zum Auffrischen' : 'Refresher Exercise'}</div>
                        <button class="suggestion-start-btn" onclick="startExerciseSession('${suggestion.moduleId}')">
                            ${lang === 'de' ? 'Los geht\'s' : 'Let\'s go'} →
                        </button>
                    `;
                    break;
                    
                default:
                    html = `
                        <div class="suggestion-module">${iconMap.challenge} ${t.challengeMode}</div>
                        <div class="suggestion-title">${t.allDone}</div>
                        <button class="suggestion-start-btn" onclick="startRandomChallenge()">
                            ${t.randomChallenge} →
                        </button>
                    `;
            }
            
            resultContainer.innerHTML = html;
            resultContainer.style.display = 'block';
            
            // Animation bei erneutem Klick
            resultContainer.classList.remove('refreshing');
            void resultContainer.offsetWidth; // Force reflow
            resultContainer.classList.add('refreshing');
            
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        
        // Intelligente Vorschläge die bei jedem Klick variieren
        getSmartSuggestion() {
            const modules = ['graphs', 'sorting', 'numerics', 'optimization'];
            const dueCards = this.getDueCards();
            
            // Sammle alle möglichen Vorschläge
            const suggestions = [];
            
            // 1. Fällige Karten (höchste Priorität)
            if (dueCards.length > 0) {
                suggestions.push({
                    type: 'review',
                    priority: 1,
                    count: dueCards.length
                });
            }
            
            // 2. Schwache Module (< 70% Genauigkeit)
            modules.forEach(moduleId => {
                const stats = this.getModuleStats(moduleId);
                if (stats.totalCards > 0 && stats.accuracy < 70) {
                    suggestions.push({
                        type: 'improve',
                        priority: 2,
                        moduleId,
                        accuracy: stats.accuracy.toFixed(0)
                    });
                }
            });
            
            // 3. Neue Module
            modules.forEach(moduleId => {
                const stats = this.getModuleStats(moduleId);
                if (stats.totalCards === 0) {
                    suggestions.push({
                        type: 'new',
                        priority: 3,
                        moduleId
                    });
                }
            });
            
            // 4. Zufälliges Modul zum Auffrischen
            const randomModule = modules[Math.floor(Math.random() * modules.length)];
            suggestions.push({
                type: 'random',
                priority: 4,
                moduleId: randomModule
            });
            
            // Wenn der selbe Vorschlag wie letztes Mal, nimm einen anderen
            if (suggestions.length > 1) {
                const lastSuggestion = this._lastSuggestion;
                let filtered = suggestions.filter(s => 
                    !(s.type === lastSuggestion?.type && s.moduleId === lastSuggestion?.moduleId)
                );
                
                // Falls nach Filter noch was übrig, zufällig aus den besten wählen
                if (filtered.length > 0) {
                    // Gruppiere nach Priorität
                    const minPriority = Math.min(...filtered.map(s => s.priority));
                    const topSuggestions = filtered.filter(s => s.priority === minPriority);
                    const chosen = topSuggestions[Math.floor(Math.random() * topSuggestions.length)];
                    this._lastSuggestion = chosen;
                    return chosen;
                }
            }
            
            // Fallback: besten Vorschlag nehmen
            suggestions.sort((a, b) => a.priority - b.priority);
            const chosen = suggestions[0] || { type: 'challenge' };
            this._lastSuggestion = chosen;
            return chosen;
        }

        // Übungssession starten
        startExerciseSession(moduleId) {
            // Mapping von internem moduleId zu section
            const sectionMap = {
                graphs: 'diskret',
                sorting: 'diskret', 
                numerics: 'numerik',
                optimization: 'optimierung'
            };
            
            const section = sectionMap[moduleId] || 'diskret';
            const lang = window.currentLanguage || 'de';
            
            // Modul-Namen
            const moduleNames = {
                graphs: { de: 'Graphentheorie', en: 'Graph Theory' },
                sorting: { de: 'Sortieralgorithmen', en: 'Sorting Algorithms' },
                numerics: { de: 'Numerik', en: 'Numerics' },
                optimization: { de: 'Optimierung', en: 'Optimization' }
            };
            
            const moduleName = moduleNames[moduleId]?.[lang] || moduleId;
            
            // Navigation zur Sektion
            if (typeof window.navigateToSection === 'function') {
                window.navigateToSection(section);
            } else {
                // Fallback: Direkte Navigation
                document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
                const targetSection = document.getElementById(section);
                if (targetSection) {
                    targetSection.classList.add('active');
                }
                // Nav-Link aktivieren
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.dataset.section === section) {
                        link.classList.add('active');
                    }
                });
            }
            
            // Toast zeigen
            if (typeof window.showToast === 'function') {
                const msg = lang === 'de' 
                    ? `${moduleName} - Viel Erfolg beim Lernen! 🚀`
                    : `${moduleName} - Good luck learning! 🚀`;
                window.showToast(msg, 'success');
            }
            
            // Suggestion-Box ausblenden
            const suggestionResult = document.getElementById('suggestion-result');
            if (suggestionResult) {
                suggestionResult.style.display = 'none';
            }
        }

        // Review Session für fällige Karten
        startReviewSession() {
            const dueCards = this.getDueCards();
            if (dueCards.length === 0) {
                if (window.showToast) {
                    const t = window.t || ((k) => k);
                    showToast(t('srs.noCardsToReview'), 'info');
                }
                return;
            }
            
            // Sortiere nach Modul und starte das erste
            const moduleId = dueCards[0].moduleId;
            this.startExerciseSession(moduleId);
        }

        // Random Challenge
        startRandomChallenge() {
            const modules = ['graphs', 'sorting', 'numerics', 'optimization'];
            const randomModule = modules[Math.floor(Math.random() * modules.length)];
            this.startExerciseSession(randomModule);
        }
    }

    // Globale Instanz und Klasse exportieren
    window.SpacedRepetitionSystem = SpacedRepetitionSystem;
    
    // Sofort eine globale Instanz erstellen
    window.AlgoMath = window.AlgoMath || {};
    window.AlgoMath.SRS = new SpacedRepetitionSystem();
    
    // Globale Funktionen für onclick in dynamisch erzeugtem HTML
    window.showSuggestion = function() {
        window.AlgoMath.SRS.showSuggestion();
    };
    
    window.startExerciseSession = function(moduleId) {
        window.AlgoMath.SRS.startExerciseSession(moduleId);
    };
    
    window.startReviewSession = function() {
        window.AlgoMath.SRS.startReviewSession();
    };
    
    window.startRandomChallenge = function() {
        window.AlgoMath.SRS.startRandomChallenge();
    };
    
    // Dashboard Stats updaten wenn DOM bereit
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            window.AlgoMath.SRS.updateDashboardStats();
        });
    } else {
        window.AlgoMath.SRS.updateDashboardStats();
    }

})();
