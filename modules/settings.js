/* =====================================================
   AlgoMath - Settings Module
   Theme, Font Size, Progress Reset, Export/Import, i18n
   ===================================================== */

(function () {
    'use strict';

    // Default settings
    const defaultSettings = {
        theme: 'dark',
        fontSize: 'normal',
        soundEffects: true
    };

    let settings = { ...defaultSettings };

    function initSettings() {
        loadSettings();
        applySettings();
        createSettingsSection();
        addSettingsNavLink();
        addSettingsCard();
    }

    function loadSettings() {
        const saved = localStorage.getItem('algomath-settings');
        if (saved) {
            settings = { ...defaultSettings, ...JSON.parse(saved) };
        }
    }

    function saveSettings() {
        localStorage.setItem('algomath-settings', JSON.stringify(settings));
    }

    function applySettings() {
        // Apply theme
        document.documentElement.setAttribute('data-theme', settings.theme);

        // Apply font size
        document.documentElement.setAttribute('data-font-size', settings.fontSize);

        // Update UI if settings panel exists
        updateSettingsUI();
    }

    function updateSettingsUI() {
        const themeToggle = document.getElementById('theme-toggle');
        const fontBtns = document.querySelectorAll('.font-size-btn');

        if (themeToggle) {
            themeToggle.checked = settings.theme === 'light';
        }

        fontBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.size === settings.fontSize);
        });
    }

    function createSettingsSection() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('settings')) return;

        const section = document.createElement('section');
        section.id = 'settings';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard" data-i18n="buttons.back">← Zurück</button>
                <h1 data-i18n="settings.title">⚙️ Einstellungen</h1>
            </div>

            <div class="settings-container">
                <!-- Appearance -->
                <div class="settings-group">
                    <h2 data-i18n="settings.appearance">🎨 Darstellung</h2>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <span class="setting-label" data-i18n="settings.theme">Theme</span>
                            <span class="setting-desc" data-i18n="settings.themeDesc">Wechsle zwischen Dark und Light Mode</span>
                        </div>
                        <label class="theme-switch">
                            <input type="checkbox" id="theme-toggle" onchange="AlgoMath.Settings.toggleTheme()">
                            <span class="slider">
                                <span class="icon-dark">🌙</span>
                                <span class="icon-light">☀️</span>
                            </span>
                        </label>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <span class="setting-label" data-i18n="settings.fontSize">Schriftgröße</span>
                            <span class="setting-desc" data-i18n="settings.fontSizeDesc">Passe die Textgröße an</span>
                        </div>
                        <div class="font-size-options">
                            <button class="font-size-btn" data-size="small" onclick="AlgoMath.Settings.setFontSize('small')">A</button>
                            <button class="font-size-btn" data-size="normal" onclick="AlgoMath.Settings.setFontSize('normal')">A</button>
                            <button class="font-size-btn" data-size="large" onclick="AlgoMath.Settings.setFontSize('large')">A</button>
                        </div>
                    </div>
                    
                    <!-- Language Selection in Settings -->
                    <div class="setting-item">
                        <div class="setting-info">
                            <span class="setting-label" data-i18n="settings.language">Sprache</span>
                            <span class="setting-desc" data-i18n="settings.languageDesc">Wähle deine bevorzugte Sprache</span>
                        </div>
                        <div class="language-options">
                            <button class="btn-secondary" onclick="AlgoMath.i18n.setLanguage('de')">🇩🇪 Deutsch</button>
                            <button class="btn-secondary" onclick="AlgoMath.i18n.setLanguage('en')">🇺🇸 English</button>
                        </div>
                    </div>
                </div>

                <!-- Progress -->
                <div class="settings-group">
                    <h2 data-i18n="settings.progress">📊 Fortschritt</h2>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <span class="setting-label" data-i18n="tags.optimization">KKT Trainer</span>
                            <span class="setting-desc" id="kkt-progress-info" data-i18n="common.loading">Lade...</span>
                        </div>
                        <button class="btn-danger" onclick="AlgoMath.Settings.resetKKT()"><span data-i18n="buttons.reset">🗑️ Reset</span></button>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <span class="setting-label" data-i18n="nav.flashcards">Flashcards</span>
                            <span class="setting-desc" id="fc-progress-info" data-i18n="common.loading">Lade...</span>
                        </div>
                        <button class="btn-danger" onclick="AlgoMath.Settings.resetFlashcards()"><span data-i18n="buttons.reset">🗑️ Reset</span></button>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <span class="setting-label" data-i18n="settings.resetAll">Alles zurücksetzen</span>
                            <span class="setting-desc" data-i18n="settings.resetAllDesc">Löscht ALLE gespeicherten Daten</span>
                        </div>
                        <button class="btn-danger btn-danger-full" onclick="AlgoMath.Settings.resetAll()">⚠️ <span data-i18n="settings.resetAll">Komplett Reset</span></button>
                    </div>
                </div>

                <!-- Data -->
                <div class="settings-group">
                    <h2 data-i18n="settings.data">💾 Daten</h2>
                    
                    <div class="setting-item">
                        <div class="setting-info">
                            <span class="setting-label" data-i18n="settings.export">Export</span>
                            <span class="setting-desc" data-i18n="settings.exportDesc">Speichere deinen Fortschritt als Datei</span>
                        </div>
                        <button class="btn-secondary" onclick="AlgoMath.Settings.exportData()">📥 Export JSON</button>
                    </div>

                    <div class="setting-item">
                        <div class="setting-info">
                            <span class="setting-label" data-i18n="settings.import">Import</span>
                            <span class="setting-desc" data-i18n="settings.importDesc">Lade einen gespeicherten Fortschritt</span>
                        </div>
                        <label class="btn-secondary import-btn">
                            📤 Import JSON
                            <input type="file" accept=".json" onchange="AlgoMath.Settings.importData(event)" hidden>
                        </label>
                    </div>
                </div>

                <!-- About -->
                <div class="settings-group">
                    <h2 data-i18n="settings.about">ℹ️ Info</h2>
                    <div class="about-info">
                        <p><strong>AlgoMath Trainer</strong> v2.1</p>
                        <p data-i18n="settings.aboutDesc">Erstellt für Algorithmische Mathematik Klausurvorbereitung</p>
                        <p data-i18n="settings.aboutFeatures">Features: Quiz, Flashcards, KKT-Trainer, Animationen</p>
                    </div>
                </div>
            </div>
        `;
        main.appendChild(section);

        // Apply translations
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }

        section.querySelector('.back-btn').addEventListener('click', () => navigateToSection('dashboard'));

        // Load progress info
        updateProgressInfo();
    }

    function updateProgressInfo() {
        // KKT Progress
        const kktState = localStorage.getItem('kkt-sr-state');
        const kktInfo = document.getElementById('kkt-progress-info');
        if (kktInfo) {
            if (kktState) {
                const data = JSON.parse(kktState);
                kktInfo.textContent = `${data.totalCorrect || 0} ${window.t ? t('quiz.correct') : 'richtig'}, ${data.totalAttempts || 0} ${window.t ? t('quiz.attempts') : 'versucht'}`;
            } else {
                kktInfo.textContent = window.t ? t('settings.noData') : 'Keine Daten';
            }
        }

        // Flashcard Progress
        const fcState = localStorage.getItem('algomath-flashcards');
        const fcInfo = document.getElementById('fc-progress-info');
        if (fcInfo) {
            if (fcState) {
                const data = JSON.parse(fcState);
                const learned = Object.values(data).filter(v => typeof v === 'number' && v >= 3).length;
                fcInfo.textContent = `${learned} ${window.t ? t('flashcards.cards') : 'Karten'} ${window.t ? t('settings.learned') : 'gelernt'}`;
            } else {
                fcInfo.textContent = window.t ? t('settings.noData') : 'Keine Daten';
            }
        }
    }

    // Theme
    function toggleTheme() {
        settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
        saveSettings();
        applySettings();
        const msg = settings.theme === 'dark' ? (window.t ? t('toasts.themeDark') : 'Dunkel 🌙') : (window.t ? t('toasts.themeLight') : 'Hell ☀️');
        showToast(`${window.t ? t('settings.theme') : 'Theme'}: ${msg}`, 'success');
    }

    // Font Size
    function setFontSize(size) {
        settings.fontSize = size;
        saveSettings();
        applySettings();
        const msg = size === 'small' ? (window.t ? t('settings.small') : 'Klein') : size === 'normal' ? (window.t ? t('settings.normal') : 'Normal') : (window.t ? t('settings.large') : 'Groß');
        showToast(`${window.t ? t('settings.fontSize') : 'Schriftgröße'}: ${msg}`, 'success');
    }

    // Reset Functions
    function resetKKT() {
        if (confirm(window.t ? t('settings.resetKKTConfirm') : 'KKT Trainer Fortschritt wirklich löschen?')) {
            localStorage.removeItem('kkt-sr-state');
            updateProgressInfo();
            showToast(window.t ? t('settings.resetKKT') : 'KKT Fortschritt gelöscht', 'info');
        }
    }

    function resetFlashcards() {
        if (confirm(window.t ? t('settings.resetFCConfirm') : 'Flashcard Fortschritt wirklich löschen?')) {
            localStorage.removeItem('algomath-flashcards');
            updateProgressInfo();
            showToast(window.t ? t('settings.resetFC') : 'Flashcard Fortschritt gelöscht', 'info');
        }
    }

    function resetAll() {
        if (confirm(window.t ? t('settings.resetAllConfirm') : '⚠️ ALLE Daten wirklich löschen?\n\nDies kann nicht rückgängig gemacht werden!')) {
            const keys = ['kkt-sr-state', 'algomath-flashcards', 'algomath-settings', 'algomath-progress', 'algomath-solved'];
            keys.forEach(k => localStorage.removeItem(k));
            settings = { ...defaultSettings };
            applySettings();
            updateProgressInfo();
            showToast(window.t ? t('settings.allReset') : 'Alle Daten gelöscht', 'warning');
        }
    }

    // Export/Import
    function exportData() {
        const data = {
            version: '2.1',
            exportDate: new Date().toISOString(),
            settings: settings,
            kkt: JSON.parse(localStorage.getItem('kkt-sr-state') || 'null'),
            flashcards: JSON.parse(localStorage.getItem('algomath-flashcards') || 'null'),
            progress: JSON.parse(localStorage.getItem('algomath-progress') || 'null'),
            solved: JSON.parse(localStorage.getItem('algomath-solved') || 'null')
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `algomath-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast(window.t ? t('toasts.backupCreated') : 'Backup erstellt!', 'success');
    }

    function importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);

                if (data.settings) {
                    settings = { ...defaultSettings, ...data.settings };
                    saveSettings();
                }
                if (data.kkt) {
                    localStorage.setItem('kkt-sr-state', JSON.stringify(data.kkt));
                }
                if (data.flashcards) {
                    localStorage.setItem('algomath-flashcards', JSON.stringify(data.flashcards));
                }
                if (data.progress) {
                    localStorage.setItem('algomath-progress', JSON.stringify(data.progress));
                }
                if (data.solved) {
                    localStorage.setItem('algomath-solved', JSON.stringify(data.solved));
                }

                applySettings();
                updateProgressInfo();
                showToast(window.t ? t('toasts.dataImported') : 'Daten importiert!', 'success');
            } catch (err) {
                showToast('Fehler beim Import: ' + err.message, 'error');
            }
        };
        reader.readAsText(file);
    }

    // Nav & Card
    function addSettingsNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="settings"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'settings';
            link.dataset.i18n = 'nav.settings';
            link.textContent = 'Einstellungen';
            navLinks.appendChild(link);
            link.addEventListener('click', (e) => { e.preventDefault(); navigateToSection('settings'); });
            if (window.AlgoMath && AlgoMath.i18n) {
                AlgoMath.i18n.applyTranslations();
            }
        }
    }

    function addSettingsCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="settings"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'settings';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #6b7280, #374151);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
            </div>
            <h3 class="card-title" data-i18n="settings.title">Einstellungen</h3>
            <p class="card-description" data-i18n="cards.settings.description">Theme, Schrift, Fortschritt</p>
            <div class="card-topics">
                <span class="topic-tag">⚙️ Config</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('settings'));
        container.appendChild(card);
        if (window.AlgoMath && AlgoMath.i18n) {
            AlgoMath.i18n.applyTranslations();
        }
    }

    // Helper: Toast (use existing or create simple one)
    function showToast(message, type = 'info') {
        if (window.showToast) {
            window.showToast(message, type);
        } else {
            console.log(`[${type}] ${message}`);
        }
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', initSettings);

    // Export
    window.AlgoMath = window.AlgoMath || {};
    AlgoMath.Settings = {
        toggleTheme,
        setFontSize,
        resetKKT,
        resetFlashcards,
        resetAll,
        exportData,
        importData,
        updateProgressInfo
    };

})();
