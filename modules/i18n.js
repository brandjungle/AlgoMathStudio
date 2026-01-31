/* =====================================================
   AlgoMath Studio - Internationalization (i18n) Module
   Handles multi-language support with automatic translation
   
   NOTE: This module uses pre-loaded translations from
   lang/de.js and lang/en.js which set window.AlgoMathTranslations
   ===================================================== */

(function () {
    'use strict';

    // =====================================================
    // Configuration
    // =====================================================

    const STORAGE_KEY = 'algomath-language';
    const DEFAULT_LANG = 'de';
    const SUPPORTED_LANGS = ['de', 'en'];

    // Reference to translations (loaded via script tags)
    let translations = {};
    let currentLang = DEFAULT_LANG;
    let isLoaded = false;

    // =====================================================
    // Core Functions
    // =====================================================

    /**
     * Initialize the i18n system
     * Detects language from: URL param > localStorage > browser > default
     */
    function init() {
        // Get translations from global object (loaded via script tags)
        if (window.AlgoMathTranslations) {
            translations = window.AlgoMathTranslations;
        } else {
            console.error('[i18n] Translation files not loaded! Make sure lang/de.js and lang/en.js are included before i18n.js');
            return;
        }

        // Priority: URL param > localStorage > browser preference > default
        const urlLang = new URLSearchParams(window.location.search).get('lang');
        const storedLang = localStorage.getItem(STORAGE_KEY);
        const browserLang = navigator.language.split('-')[0];

        let detectedLang = urlLang || storedLang || browserLang || DEFAULT_LANG;

        // Validate the detected language
        if (!SUPPORTED_LANGS.includes(detectedLang)) {
            detectedLang = DEFAULT_LANG;
        }

        currentLang = detectedLang;

        // Render language switcher
        renderLanguageSwitcher();

        // Apply initial translations
        applyTranslations();

        // Update HTML lang attribute
        document.documentElement.lang = currentLang;

        console.log(`[i18n] Initialized with language: ${currentLang}`);
        isLoaded = true;

        // Dispatch event when i18n is ready
        document.dispatchEvent(new CustomEvent('i18n:ready', { detail: { lang: currentLang } }));
    }

    /**
     * Set the current language and apply translations
     * @param {string} lang - Language code (e.g., 'de', 'en')
     * @param {boolean} save - Whether to save to localStorage
     */
    function setLanguage(lang, save = true) {
        if (!SUPPORTED_LANGS.includes(lang)) {
            console.warn(`[i18n] Unsupported language: ${lang}`);
            return;
        }

        if (!translations[lang]) {
            console.error(`[i18n] Translations for ${lang} not loaded!`);
            return;
        }

        currentLang = lang;

        // Save preference
        if (save) {
            localStorage.setItem(STORAGE_KEY, lang);
        }

        // Update HTML lang attribute
        document.documentElement.lang = lang;

        // Apply translations to all data-i18n elements
        applyTranslations();

        // Update language switcher active state
        updateLanguageSwitcher();

        // Dispatch language change event for dynamic content
        document.dispatchEvent(new CustomEvent('i18n:changed', { detail: { lang: currentLang } }));

        console.log(`[i18n] Language changed to: ${lang}`);
    }

    /**
     * Apply translations to all elements with data-i18n attribute
     */
    function applyTranslations() {
        // Standard text content
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = t(key);

            if (translation && translation !== key) {
                el.textContent = translation;
            }
        });

        // Handle placeholders
        const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
        placeholders.forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const translation = t(key);
            if (translation && translation !== key) {
                el.placeholder = translation;
            }
        });

        // Handle titles/tooltips
        const titles = document.querySelectorAll('[data-i18n-title]');
        titles.forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            const translation = t(key);
            if (translation && translation !== key) {
                el.title = translation;
            }
        });
    }

    /**
     * Get translation for a key
     * @param {string} key - Dot-notation key (e.g., 'nav.dashboard')
     * @param {object} params - Optional parameters for interpolation
     * @returns {string} - Translated string or key if not found
     */
    function t(key, params = {}) {
        if (!translations[currentLang]) {
            return key;
        }

        // Navigate nested object using dot notation
        const keys = key.split('.');
        let value = translations[currentLang];

        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                // Fallback to default language
                value = getNestedValue(translations[DEFAULT_LANG], keys);
                if (!value) {
                    // Return key if not found
                    return key;
                }
                break;
            }
        }

        // If we still have an object, return it (useful for arrays/nested structures)
        if (typeof value === 'object') {
            return value;
        }

        // Interpolate parameters
        if (typeof value === 'string' && Object.keys(params).length > 0) {
            value = interpolate(value, params);
        }

        return value;
    }

    /**
     * Get nested value from object
     */
    function getNestedValue(obj, keys) {
        if (!obj) return null;
        let value = obj;
        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                return null;
            }
        }
        return typeof value === 'string' ? value : null;
    }

    /**
     * Interpolate parameters in translation string
     * @param {string} str - String with {param} placeholders
     * @param {object} params - Parameters to interpolate
     */
    function interpolate(str, params) {
        return str.replace(/\{(\w+)\}/g, (match, key) => {
            return params.hasOwnProperty(key) ? params[key] : match;
        });
    }

    // =====================================================
    // Language Switcher UI
    // =====================================================

    /**
     * Render the language switcher in the header
     */
    function renderLanguageSwitcher() {
        // Find the nav-right container
        const navRight = document.querySelector('.nav-right');

        if (!navRight) {
            console.warn('[i18n] Could not find .nav-right container for language switcher');
            return;
        }

        // Check if switcher already exists
        if (document.querySelector('.language-switcher')) {
            return;
        }

        const switcher = document.createElement('div');
        switcher.className = 'language-switcher';
        switcher.innerHTML = `
            <button class="lang-btn${currentLang === 'de' ? ' active' : ''}" data-lang="de" title="Deutsch" aria-label="Deutsch">
                <span class="lang-flag">🇩🇪</span>
                <span class="lang-code">DE</span>
            </button>
            <button class="lang-btn${currentLang === 'en' ? ' active' : ''}" data-lang="en" title="English" aria-label="English">
                <span class="lang-flag">🇬🇧</span>
                <span class="lang-code">EN</span>
            </button>
        `;

        // Add click handlers
        switcher.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const lang = btn.getAttribute('data-lang');
                setLanguage(lang);
            });
        });

        navRight.appendChild(switcher);
    }

    /**
     * Update active state of language buttons
     */
    function updateLanguageSwitcher() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            const lang = btn.getAttribute('data-lang');
            if (lang === currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // =====================================================
    // Utility Functions
    // =====================================================

    /**
     * Get current language code
     */
    function getCurrentLanguage() {
        return currentLang;
    }

    /**
     * Check if i18n is loaded
     */
    function isReady() {
        return isLoaded;
    }

    /**
     * Get all translations for current language
     */
    function getAllTranslations() {
        return translations[currentLang] || {};
    }

    /**
     * Get supported languages
     */
    function getSupportedLanguages() {
        return SUPPORTED_LANGS.map(code => ({
            code,
            name: translations[code]?.meta?.language || code,
            flag: translations[code]?.meta?.flag || ''
        }));
    }

    // =====================================================
    // Initialize on DOM ready
    // =====================================================

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // DOM already loaded, init immediately
        init();
    }

    // =====================================================
    // Export to global scope
    // =====================================================

    window.AlgoMath = window.AlgoMath || {};
    window.AlgoMath.i18n = {
        init,
        setLanguage,
        t,
        getCurrentLanguage,
        isReady,
        getAllTranslations,
        getSupportedLanguages,
        applyTranslations
    };

    // Convenience global function
    window.t = t;
    window.setLanguage = setLanguage;

})();
