/* =====================================================
   AlgoMath - Übungsmodus
   Fokus: Allgemeine Prüfungsvorbereitung
   ===================================================== */

(function () {
    'use strict';

    const STORAGE_KEY = 'algomath-exam';

    const defaultConfig = {
        examDate: '',
        examDurationMinutes: 120,
        currentPoints: 0,
        targetPoints: 50
    };

    let config = { ...defaultConfig };

    function initExamMode() {
        loadConfig();
        createExamSection();
        addExamNavLink();
        addExamCard();
        syncUI();
        startCountdownTicker();
    }

    function loadConfig() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return;
        try {
            const parsed = JSON.parse(saved);
            config = { ...defaultConfig, ...parsed };
        } catch (e) {
            console.warn('Could not parse exam config:', e);
        }
    }

    function saveConfig() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    }

    function daysUntil(dateIso) {
        if (!dateIso) return null;
        const exam = new Date(dateIso + 'T00:00:00');
        const now = new Date();
        const diffMs = exam.getTime() - now.getTime();
        return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    }

    function pointsMissing() {
        const cur = parseFloat(config.currentPoints);
        const target = parseFloat(config.targetPoints);
        if (!Number.isFinite(cur) || !Number.isFinite(target)) return null;
        return Math.max(0, target - cur);
    }

    function createExamSection() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('pruefung')) return;

        const section = document.createElement('section');
        section.id = 'pruefung';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard">← ${t('buttons.back')}</button>
                <h1>${t('exam.title')}</h1>
            </div>

            <div class="module-grid">
                <div class="module-card full-width" id="exam-overview">
                    <div class="module-header">
                        <h2>${t('exam.progress_title')}</h2>
                        <span class="module-status" id="exam-countdown">${t('exam.no_date')}</span>
                    </div>
                    <div class="module-content">
                        <div class="exercise-box">
                            <h3>${t('exam.your_exam')}</h3>
                            <div class="calc-input-group">
                                <label>${t('exam.date_label')}</label>
                                <input type="date" id="exam-date" />
                                <label>${t('exam.duration_label')}</label>
                                <input type="number" id="exam-duration" min="30" max="240" step="5" />
                            </div>
                            <div class="calc-input-group">
                                <label>${t('exam.cur_points')}</label>
                                <input type="number" id="exam-current" min="0" max="100" step="1" />
                                <label>${t('exam.target_points')}</label>
                                <input type="number" id="exam-target" min="0" max="100" step="1" />
                            </div>
                            <div class="calc-result" id="exam-summary"></div>
                        </div>

                        <div class="exercise-box">
                            <h3>${t('exam.tips_title')}</h3>
                            <ul style="margin-left: 18px; margin-top: 8px;">
                                ${t('exam.tips_list')}
                            </ul>
                        </div>

                        <div class="exercise-box">
                            <h3>${t('exam.time_title')}</h3>
                            <ul style="margin-left: 18px; margin-top: 8px;">
                                ${t('exam.time_list')}
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="module-card" id="exam-actions">
                    <div class="module-header">
                        <h2>${t('exam.actions_title')}</h2>
                        <span class="module-status">Training</span>
                    </div>
                    <div class="module-content">
                        <div class="exercise-box">
                            <h3>${t('exam.sim_title')}</h3>
                            <button class="btn-primary" onclick="AlgoMath.Exam.survivalSimulation()">${t('exam.sim_btn')}</button>
                            <p class="hint" style="margin-top: 10px;">${t('exam.sim_desc')}</p>
                        </div>

                        <div class="exercise-box">
                            <h3>${t('exam.drill_title')}</h3>
                            <button class="btn-secondary" onclick="AlgoMath.Exam.drill('probability')">🎲 ${t('nav.probability')}</button>
                            <button class="btn-secondary" onclick="AlgoMath.Exam.drill('graphs')">🔗 ${t('nav.discreteMath')}</button>
                            <button class="btn-secondary" onclick="AlgoMath.Exam.drill('numerics')">🔢 ${t('nav.numerics')}</button>
                        </div>

                        <div class="exercise-box">
                            <h3>${t('exam.tools_title')}</h3>
                            <button class="btn-secondary" onclick="navigateToSection('matrix-trainer')">${t('exam.tool_matrix')}</button>
                            <button class="btn-secondary" onclick="navigateToSection('numerik')">${t('exam.tool_numerics')}</button>
                            <button class="btn-secondary" onclick="navigateToSection('flashcards')">${t('exam.tool_flashcards')}</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        main.appendChild(section);

        section.querySelector('.back-btn')?.addEventListener('click', () => navigateToSection('dashboard'));

        // Wire inputs
        section.querySelector('#exam-date')?.addEventListener('change', (e) => {
            config.examDate = e.target.value || '';
            saveConfig();
            syncUI();
        });
        section.querySelector('#exam-duration')?.addEventListener('change', (e) => {
            config.examDurationMinutes = parseInt(e.target.value || defaultConfig.examDurationMinutes);
            saveConfig();
            syncUI();
        });
        section.querySelector('#exam-current')?.addEventListener('change', (e) => {
            config.currentPoints = parseInt(e.target.value || defaultConfig.currentPoints);
            saveConfig();
            syncUI();
        });
        section.querySelector('#exam-target')?.addEventListener('change', (e) => {
            config.targetPoints = parseInt(e.target.value || defaultConfig.targetPoints);
            saveConfig();
            syncUI();
        });
    }

    function syncUI() {
        const dateEl = document.getElementById('exam-date');
        if (dateEl) dateEl.value = config.examDate;

        const durEl = document.getElementById('exam-duration');
        if (durEl) durEl.value = String(config.examDurationMinutes);

        const curEl = document.getElementById('exam-current');
        if (curEl) curEl.value = String(config.currentPoints);

        const targetEl = document.getElementById('exam-target');
        if (targetEl) targetEl.value = String(config.targetPoints);

        updateCountdown();
        updateSummary();
    }

    function updateCountdown() {
        const days = daysUntil(config.examDate);
        const el = document.getElementById('exam-countdown');
        if (!el) return;

        if (days === null) {
            el.textContent = t('exam.no_date');
        } else if (days < 0) {
            el.textContent = t('exam.over');
        } else if (days === 0) {
            el.textContent = t('exam.today');
        } else {
            el.textContent = t('exam.days_left', { days });
        }
    }

    function updateSummary() {
        const el = document.getElementById('exam-summary');
        if (!el) return;

        const miss = pointsMissing();
        const days = daysUntil(config.examDate);

        const cur = parseInt(config.currentPoints);
        const target = parseInt(config.targetPoints);

        const parts = [];
        if (Number.isFinite(cur) && Number.isFinite(target)) {
            parts.push(`<div>${t('exam.status', { cur, target })}</div>`);
        }
        if (miss !== null && miss > 0) {
            parts.push(`<div>${t('exam.missing', { miss })}</div>`);
        } else if (miss === 0) {
            parts.push(`<div style="color: var(--success);">${t('exam.reached')}</div>`);
        }
        if (Number.isFinite(days) && days > 0) {
            const pointsPerDay = miss !== null && days > 0 ? (miss / days).toFixed(1) : 0;
            parts.push(`<div>${t('exam.tempo', { rate: pointsPerDay })}</div>`);
        }

        el.innerHTML = parts.join('');
    }

    function startCountdownTicker() {
        setInterval(() => {
            updateCountdown();
        }, 60_000);
    }

    function addExamNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks || document.querySelector('[data-section="pruefung"]')) return;

        const link = document.createElement('a');
        link.href = '#';
        link.className = 'nav-link';
        link.dataset.section = 'pruefung';
        link.textContent = 'Training';

        const dashboardLink = navLinks.querySelector('[data-section="dashboard"]');
        if (dashboardLink && dashboardLink.nextSibling) {
            navLinks.insertBefore(link, dashboardLink.nextSibling);
        } else {
            navLinks.appendChild(link);
        }

        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('pruefung');
        });
    }

    function addExamCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="pruefung"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'pruefung';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #22c55e, #16a34a);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 11l3 3L22 4"/>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                </svg>
            </div>
            <h3 class="card-title">Übungsmodus</h3>
            <p class="card-description">Training + Simulationen + Tools</p>
            <div class="card-topics">
                <span class="topic-tag">Timer</span>
                <span class="topic-tag">Drills</span>
                <span class="topic-tag">Fortschritt</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('pruefung'));
        container.insertBefore(card, container.lastElementChild);
    }

    function goToExercisesAndRun(fn) {
        if (typeof navigateToSection === 'function') {
            navigateToSection('uebungen');
        }

        if (typeof fn === 'function') {
            setTimeout(fn, 0);
        }
    }

    function survivalSimulation() {
        goToExercisesAndRun(() => {
            if (!AlgoMath?.Exercises?.startPresetSimulation) {
                showToast('Aufgabenbank noch nicht bereit.', 'warning');
                return;
            }

            AlgoMath.Exercises.startPresetSimulation({
                durationMinutes: parseInt(config.examDurationMinutes ?? 120),
                tagPlan: ['numerics', 'graphs', 'trees', 'probability', 'relations'],
                exerciseCount: 5,
                preferUnsolved: true
            });
        });
    }

    function drill(tag, minutes = 15, count = 2) {
        goToExercisesAndRun(() => {
            if (!AlgoMath?.Exercises?.startPresetSimulation) {
                showToast('Aufgabenbank noch nicht bereit.', 'warning');
                return;
            }

            AlgoMath.Exercises.startPresetSimulation({
                durationMinutes: minutes,
                tags: [tag],
                exerciseCount: count,
                preferUnsolved: true
            });
        });
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', initExamMode);

    // Export
    window.AlgoMath = window.AlgoMath || {};
    AlgoMath.Exam = {
        survivalSimulation,
        drill
    };
})();
