/* =====================================================
   AlgoMath Trainer - Main Application JavaScript
   ===================================================== */

// Global namespace
const AlgoMath = {
    currentSection: 'dashboard',
    progress: {
        topics: 0,
        exercises: 0,
        streak: 0,
        lastVisit: null,
        completed: {}
    }
};

// =====================================================
// Navigation
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initTopicCards();
    loadProgress();
    updateProgressDisplay();
    updateStreak();
});

function initNavigation() {
    // Nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            navigateToSection(section);
        });
    });

    // Back buttons
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            navigateToSection(section);
        });
    });
}

function initTopicCards() {
    document.querySelectorAll('.topic-card').forEach(card => {
        card.addEventListener('click', () => {
            const topic = card.dataset.topic;
            navigateToSection(topic);
        });
    });
}

function navigateToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) {
        if (typeof showToast === 'function') {
            showToast(window.t ? t('toasts.sectionNotAvailable') + `: ${sectionId}` : `Bereich nicht verfügbar: ${sectionId}`, 'warning');
        } else {
            console.warn(`Section not found: ${sectionId}`);
        }
        return;
    }

    // Hide all sections
    document.querySelectorAll('.section').forEach(s => {
        s.classList.remove('active');
    });

    // Show target section
    target.classList.add('active');
    AlgoMath.currentSection = sectionId;

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.section === sectionId);
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update background theme based on section
    updateSectionBackground(sectionId);
}

// =====================================================
// Progress Tracking
// =====================================================

function loadProgress() {
    const saved = localStorage.getItem('algomath-progress');
    if (saved) {
        try {
            AlgoMath.progress = JSON.parse(saved);
        } catch (e) {
            console.error('Error loading progress:', e);
        }
    }
}

function saveProgress() {
    localStorage.setItem('algomath-progress', JSON.stringify(AlgoMath.progress));
    updateProgressDisplay();
}

function updateProgressDisplay() {
    document.getElementById('topics-completed').textContent = AlgoMath.progress.topics;
    document.getElementById('exercises-completed').textContent = AlgoMath.progress.exercises;
    document.getElementById('streak-days').textContent = AlgoMath.progress.streak;

    // Dynamischer Themen-Zähler basierend auf Aufgaben-Tags
    const solved = JSON.parse(localStorage.getItem('algomath-solved') || '[]');
    const totalTopics = 8; // 8 main topic areas
    const completedTopics = Object.keys(AlgoMath.progress.completed || {}).length;
    const percentage = Math.round((completedTopics / totalTopics) * 100);

    const progressBar = document.querySelector('.progress-bar');
    const progressText = document.querySelector('.progress-text');

    if (progressBar) {
        progressBar.style.strokeDasharray = `${percentage}, 100`;
    }
    if (progressText) {
        progressText.textContent = `${percentage}%`;
    }
}

function updateStreak() {
    const today = new Date().toDateString();
    const lastVisit = AlgoMath.progress.lastVisit;

    if (!lastVisit) {
        AlgoMath.progress.streak = 1;
    } else if (lastVisit === today) {
        // Same day, do nothing
    } else {
        const lastDate = new Date(lastVisit);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            AlgoMath.progress.streak++;
        } else if (diffDays > 1) {
            AlgoMath.progress.streak = 1;
        }
    }

    AlgoMath.progress.lastVisit = today;
    saveProgress();
}

function completeExercise() {
    AlgoMath.progress.exercises++;
    saveProgress();
    showToast(t('toasts.exerciseDone'), 'success');
}

function completeTopic(topicId) {
    if (!AlgoMath.progress.completed[topicId]) {
        AlgoMath.progress.completed[topicId] = true;
        AlgoMath.progress.topics++;
        saveProgress();
        showToast(t('toasts.topicDone'), 'success');
    }
}

// =====================================================
// Reset Funktionen
// =====================================================

function resetAllProgress() {
    const warning = t('app.reset_warning') + '\n\n' + t('app.reset_details');
    if (confirm(warning)) {
        localStorage.removeItem('algomath-progress');
        localStorage.removeItem('algomath-solved');

        AlgoMath.progress = {
            topics: 0,
            exercises: 0,
            streak: 0,
            lastVisit: null,
            completed: {}
        };

        updateProgressDisplay();
        showToast(t('settings.allReset'), 'info');

        // Seite neu laden für sauberen Zustand
        setTimeout(() => location.reload(), 1000);
    }
}

AlgoMath.resetAll = resetAllProgress;

// =====================================================
// Toast Notifications
// =====================================================

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// =====================================================
// Kombinatorik Functions
// =====================================================

AlgoMath.calculateFactorial = function () {
    const n = parseInt(document.getElementById('factorial-n').value);
    const resultDiv = document.getElementById('factorial-result');

    if (isNaN(n) || n < 0) {
        resultDiv.innerHTML = `<span style="color: var(--error)">${t('app.factorial_neg')}</span>`;
        return;
    }

    if (n > 170) {
        resultDiv.innerHTML = `<span style="color: var(--warning)">${t('app.factorial_max')}</span>`;
        return;
    }

    // Calculate factorial with steps
    let result = 1n;
    let steps = [];

    for (let i = n; i > 1; i--) {
        steps.push(i);
        result *= BigInt(i);
    }

    const stepStr = steps.length > 0 ? steps.join(' × ') + ' × 1' : '1';

    resultDiv.innerHTML = `
        <div style="margin-bottom: 8px; color: var(--text-secondary)">${n}! = ${stepStr}</div>
        <div style="font-size: 1.2rem; color: var(--success)">${n}! = ${result.toString()}</div>
    `;

    completeExercise();
};

AlgoMath.calculateBinomial = function () {
    const n = parseInt(document.getElementById('binom-n').value);
    const k = parseInt(document.getElementById('binom-k').value);
    const resultDiv = document.getElementById('binom-result');

    if (isNaN(n) || isNaN(k) || n < 0 || k < 0) {
        resultDiv.innerHTML = `<span style="color: var(--error)">${t('app.binom_neg')}</span>`;
        return;
    }

    if (k > n) {
        resultDiv.innerHTML = `
            <div style="color: var(--warning)">C(${n}, ${k}) = 0</div>
            <div style="color: var(--text-muted); font-size: 0.9rem">${t('app.binom_zero')}</div>
        `;
        return;
    }

    // Calculate using BigInt for large numbers
    function factorial(x) {
        let result = 1n;
        for (let i = 2n; i <= BigInt(x); i++) {
            result *= i;
        }
        return result;
    }

    const nFact = factorial(n);
    const kFact = factorial(k);
    const nkFact = factorial(n - k);
    const result = nFact / (kFact * nkFact);

    resultDiv.innerHTML = `
        <div style="margin-bottom: 8px; color: var(--text-secondary)">
            C(${n}, ${k}) = ${n}! / (${k}! × ${n - k}!)
        </div>
        <div style="font-size: 1.2rem; color: var(--success)">
            C(${n}, ${k}) = ${result.toString()}
        </div>
        <div style="margin-top: 8px; color: var(--text-muted); font-size: 0.85rem">
            ${t('app.binom_ways', { count: result, k: k, n: n })}
        </div>
    `;

    completeExercise();
};

// =====================================================
// Formula Search
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('formula-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            document.querySelectorAll('.formula-card').forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(query) ? 'block' : 'none';
            });
        });
    }
});

// =====================================================
// Utility Functions
// =====================================================

function parseMatrix(text) {
    // Parse matrix from text input
    const lines = text.trim().split('\n').filter(l => l.trim());
    const matrix = [];

    for (const line of lines) {
        // Handle | separator for augmented matrices
        const cleanLine = line.replace('|', ' ');
        const values = cleanLine.trim().split(/\s+/).map(v => parseFloat(v));
        matrix.push(values);
    }

    return matrix;
}

function formatMatrix(matrix, precision = 4) {
    let html = '<div class="matrix-display">';
    for (const row of matrix) {
        html += '<div class="matrix-row">';
        for (const val of row) {
            const formatted = Number.isInteger(val) ? val : val.toFixed(precision);
            html += `<span class="matrix-cell">${formatted}</span>`;
        }
        html += '</div>';
    }
    html += '</div>';
    return html;
}

function cloneMatrix(matrix) {
    return matrix.map(row => [...row]);
}

// Make functions globally available
window.AlgoMath = window.AlgoMath || {};
// Preserve i18n if it exists (from i18n.js loaded before app.js)
const existingI18n = window.AlgoMath.i18n;
Object.assign(window.AlgoMath, AlgoMath);
if (existingI18n) {
    window.AlgoMath.i18n = existingI18n;
}
window.showToast = showToast;
window.parseMatrix = parseMatrix;
window.formatMatrix = formatMatrix;
window.cloneMatrix = cloneMatrix;

// Formelsammlung Panel Toggle
window.toggleFormulaPanel = function () {
    const panel = document.getElementById('formula-panel');
    panel.classList.toggle('open');
};

window.toggleFormulaSection = function (btn) {
    const content = btn.nextElementSibling;
    const isOpen = content.style.display === 'block';

    // Close all
    document.querySelectorAll('.formula-accordion-content').forEach(c => c.style.display = 'none');
    document.querySelectorAll('.formula-accordion').forEach(b => b.classList.remove('active'));

    // Open clicked if was closed
    if (!isOpen) {
        content.style.display = 'block';
        btn.classList.add('active');
    }
};

// Dynamic background theming per section
function updateSectionBackground(sectionId) {
    const bgGradient = document.querySelector('.bg-gradient');
    if (!bgGradient) return;

    // Section-specific gradient themes - each section gets a unique color personality
    const themes = {
        // Dashboard - Classic indigo/purple (home base)
        'dashboard': `
            radial-gradient(ellipse at 20% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(168, 85, 247, 0.05) 0%, transparent 70%)
        `,
        // Diskrete Mathematik - Fresh green (graphs, trees)
        'diskret': `
            radial-gradient(ellipse at 25% 30%, rgba(34, 197, 94, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 70%, rgba(22, 163, 74, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(74, 222, 128, 0.1) 0%, transparent 60%)
        `,
        // Numerik - Cool blue (matrices, calculations)
        'numerik': `
            radial-gradient(ellipse at 30% 25%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 75%, rgba(37, 99, 235, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(96, 165, 250, 0.1) 0%, transparent 60%)
        `,
        // Optimierung - Warm rose/pink (KKT, constraints)
        'optimierung': `
            radial-gradient(ellipse at 20% 35%, rgba(244, 63, 94, 0.18) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 65%, rgba(236, 72, 153, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(251, 113, 133, 0.08) 0%, transparent 60%)
        `,
        // Formeln - Warm orange (reference, lookup)
        'formeln': `
            radial-gradient(ellipse at 25% 25%, rgba(249, 115, 22, 0.18) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 75%, rgba(234, 88, 12, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(251, 146, 60, 0.08) 0%, transparent 60%)
        `,
        // Quiz - Vibrant purple (testing, challenge)
        'quiz': `
            radial-gradient(ellipse at 20% 30%, rgba(139, 92, 246, 0.25) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 70%, rgba(99, 102, 241, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(168, 85, 247, 0.15) 0%, transparent 60%)
        `,
        // Exercises/Übungen - Teal/cyan (practice, work)
        'exercises': `
            radial-gradient(ellipse at 30% 20%, rgba(20, 184, 166, 0.22) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 60%, rgba(6, 182, 212, 0.16) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, rgba(34, 211, 238, 0.1) 0%, transparent 60%)
        `,
        // Flashcards/Karten - Golden amber (memory, learning)
        'flashcards': `
            radial-gradient(ellipse at 25% 25%, rgba(245, 158, 11, 0.22) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 75%, rgba(251, 191, 36, 0.16) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(252, 211, 77, 0.1) 0%, transparent 60%)
        `,
        // KKT Trainer - Deep magenta
        'kkt-trainer': `
            radial-gradient(ellipse at 30% 30%, rgba(192, 38, 211, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 70%, rgba(168, 85, 247, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(217, 70, 239, 0.1) 0%, transparent 60%)
        `,
        // Animations - Electric cyan
        'animations': `
            radial-gradient(ellipse at 25% 35%, rgba(6, 182, 212, 0.22) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 65%, rgba(14, 165, 233, 0.16) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(34, 211, 238, 0.1) 0%, transparent 60%)
        `,
        // Settings - Neutral slate
        'settings': `
            radial-gradient(ellipse at 30% 30%, rgba(100, 116, 139, 0.18) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 70%, rgba(71, 85, 105, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(148, 163, 184, 0.08) 0%, transparent 60%)
        `,
        // Mediathek - Rich violet
        'mediathek': `
            radial-gradient(ellipse at 20% 25%, rgba(124, 58, 237, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 75%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(167, 139, 250, 0.1) 0%, transparent 60%)
        `,
        // Havel-Hakimi - Lime green
        'havel-hakimi': `
            radial-gradient(ellipse at 25% 30%, rgba(132, 204, 22, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 70%, rgba(101, 163, 13, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(163, 230, 53, 0.1) 0%, transparent 60%)
        `,
        // Mindmap - Sky blue
        'mindmap': `
            radial-gradient(ellipse at 30% 25%, rgba(14, 165, 233, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 75%, rgba(2, 132, 199, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(56, 189, 248, 0.1) 0%, transparent 60%)
        `,
        // Übungen (alias for exercises) - Teal/cyan
        'uebungen': `
            radial-gradient(ellipse at 30% 20%, rgba(20, 184, 166, 0.22) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 60%, rgba(6, 182, 212, 0.16) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, rgba(34, 211, 238, 0.1) 0%, transparent 60%)
        `,
        // Karteikarten (alias for flashcards) - Golden amber
        'karteikarten': `
            radial-gradient(ellipse at 25% 25%, rgba(245, 158, 11, 0.22) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 75%, rgba(251, 191, 36, 0.16) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(252, 211, 77, 0.1) 0%, transparent 60%)
        `,
        // Prüfung / Training mode - Emerald green
        'pruefung': `
            radial-gradient(ellipse at 25% 30%, rgba(16, 185, 129, 0.22) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 70%, rgba(5, 150, 105, 0.16) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(52, 211, 153, 0.1) 0%, transparent 60%)
        `,
        // Matrix Trainer - Blue/indigo blend
        'matrix-trainer': `
            radial-gradient(ellipse at 25% 30%, rgba(79, 70, 229, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 70%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(129, 140, 248, 0.1) 0%, transparent 60%)
        `,
        // Interactive Simulations - Electric pink/purple
        'interaktiv': `
            radial-gradient(ellipse at 20% 30%, rgba(236, 72, 153, 0.22) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(219, 39, 119, 0.16) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(244, 114, 182, 0.1) 0%, transparent 60%)
        `,
        // Default fallback
        'default': `
            radial-gradient(ellipse at 20% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(168, 85, 247, 0.05) 0%, transparent 70%)
        `
    };

    bgGradient.style.background = themes[sectionId] || themes['default'];
    bgGradient.style.transition = 'background 0.5s ease-in-out';
}

window.updateSectionBackground = updateSectionBackground;

