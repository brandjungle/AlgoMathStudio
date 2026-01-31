/* =====================================================
   AlgoMath - Rich Text + Math Rendering Helpers
   - Escapes HTML by default
   - Supports **bold**, `code`, newlines
   - Supports simple LaTeX-style subscripts/superscripts: x_i, x_{i}, x^(n+1), x^{n+1}
   - Supports full LaTeX rendering via KaTeX when available (renderMath)
   ===================================================== */

(function () {
    'use strict';

    const AlgoMath = window.AlgoMath || (window.AlgoMath = {});

    function escapeHtml(input) {
        return String(input)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function findMatching(text, openIndex, openChar, closeChar) {
        if (text[openIndex] !== openChar) return -1;
        let depth = 0;
        for (let i = openIndex; i < text.length; i++) {
            const ch = text[i];
            if (ch === openChar) depth++;
            if (ch === closeChar) {
                depth--;
                if (depth === 0) return i;
            }
        }
        return -1;
    }

    function convertScripts(text) {
        let out = '';
        let i = 0;

        while (i < text.length) {
            const ch = text[i];
            if (ch !== '_' && ch !== '^') {
                out += ch;
                i++;
                continue;
            }

            const tag = ch === '_' ? 'sub' : 'sup';
            const next = text[i + 1];
            if (!next) {
                out += ch;
                i++;
                continue;
            }

            if (next === '{') {
                const end = findMatching(text, i + 1, '{', '}');
                if (end !== -1) {
                    const content = text.slice(i + 2, end);
                    out += `<${tag}>${content}</${tag}>`;
                    i = end + 1;
                    continue;
                }
            }

            if (next === '(') {
                const end = findMatching(text, i + 1, '(', ')');
                if (end !== -1) {
                    const content = text.slice(i + 2, end);
                    out += `<${tag}>${content}</${tag}>`;
                    i = end + 1;
                    continue;
                }
            }

            out += `<${tag}>${next}</${tag}>`;
            i += 2;
        }

        return out;
    }

    function render(text) {
        if (text === null || text === undefined) return '';

        const escaped = escapeHtml(text);
        const codeSpans = [];

        // Extract `code` spans so we don't convert scripts inside code
        let html = escaped.replace(/`([^`]+?)`/g, (match, code) => {
            const token = `@@ALGOMATHCODE${codeSpans.length}@@`;
            codeSpans.push(code);
            return token;
        });

        // Basic Markdown-style formatting
        html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

        // Sub/Superscripts (LaTeX-like)
        html = convertScripts(html);

        // Newlines
        html = html.replace(/\r\n|\r|\n/g, '<br>');

        // Restore code spans
        for (let i = 0; i < codeSpans.length; i++) {
            const token = `@@ALGOMATHCODE${i}@@`;
            html = html.split(token).join(`<code>${codeSpans[i]}</code>`);
        }

        return html;
    }

    function renderMath(latex, options = {}) {
        if (latex === null || latex === undefined) return '';
        const expr = String(latex).trim();
        if (!expr) return '';

        const displayMode = !!options.displayMode;
        const katex = window.katex;

        if (katex && typeof katex.renderToString === 'function') {
            try {
                return katex.renderToString(expr, {
                    throwOnError: false,
                    displayMode
                });
            } catch (e) {
                // Fall through to plain rendering
            }
        }

        // Fallback: show as code-like text (still nicely formatted for ^ and _)
        return `<code>${render(expr)}</code>`;
    }

    function getCurrentLanguage() {
        if (window.AlgoMath && AlgoMath.i18n && typeof AlgoMath.i18n.getCurrentLanguage === 'function') {
            return AlgoMath.i18n.getCurrentLanguage();
        }
        return document.documentElement.lang || 'de';
    }

    function applyToElements(elements, options = {}) {
        const lang = getCurrentLanguage();
        const mode = options.mode || 'richtext';
        const normalizeWhitespace = options.normalizeWhitespace === true;

        elements.forEach(el => {
            if (!el) return;
            if (el.dataset.richtextSkip === 'true') return;
            if (el.childElementCount > 0) return;

            let raw = '';

            if (el.hasAttribute('data-i18n')) {
                if (el.dataset.richtextLang !== lang) {
                    raw = el.textContent || '';
                    el.dataset.richtextRaw = raw;
                    el.dataset.richtextLang = lang;
                } else {
                    raw = el.dataset.richtextRaw || '';
                }
            } else {
                raw = el.dataset.richtextRaw ?? el.textContent ?? '';
                el.dataset.richtextRaw = raw;
            }

            if (!raw) return;
            if (normalizeWhitespace) {
                raw = raw.replace(/\s+/g, ' ').trim();
            }
            el.innerHTML = mode === 'math' ? renderMath(raw) : render(raw);
        });
    }

    function applySiteMath() {
        const targets = Array.from(document.querySelectorAll([
            // Formula cards (Formeln section)
            '.formula',
            '.formula-note',
            // Slide-over formula panel
            '.formula-accordion-content p'
        ].join(',')));

        applyToElements(targets, { normalizeWhitespace: true });
    }

    AlgoMath.RichText = {
        render,
        renderMath,
        applySiteMath
    };

    // Auto-apply on i18n events so translated formula strings get rendered too
    document.addEventListener('i18n:ready', () => applySiteMath());
    document.addEventListener('i18n:changed', () => applySiteMath());
    document.addEventListener('DOMContentLoaded', () => applySiteMath());
})();
