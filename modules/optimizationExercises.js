/* =====================================================
   AlgoMath Trainer - KKT/Optimierung Exercises
   Interaktive Übungen für Optimierung
   ===================================================== */

(function() {
    'use strict';

    function createOptimizationExercises(containerId) {
        const framework = new ExerciseFramework(containerId, 'optimization');

        // =====================================================
        // KKT Grundlagen
        // =====================================================

        framework.registerExercise({
            id: 'kkt-count',
            type: 'input',
            difficulty: 'easy',
            question: {
                de: 'Wie viele KKT-Bedingungen gibt es?',
                en: 'How many KKT conditions are there?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '4'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'Stationarität, Primal zulässig, Dual zulässig, ...',
                en: 'Stationarity, Primal feasibility, Dual feasibility, ...'
            },
            explanation: {
                de: '4 Bedingungen: 1) Stationarität (∇L=0), 2) Primale Zulässigkeit (g≤0), 3) Duale Zulässigkeit (λ≥0), 4) Komplementärer Schlupf (λg=0)',
                en: '4 conditions: 1) Stationarity (∇L=0), 2) Primal feasibility (g≤0), 3) Dual feasibility (λ≥0), 4) Complementary slackness (λg=0)'
            }
        });

        framework.registerExercise({
            id: 'kkt-stationarity',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Die Stationaritätsbedingung lautet:',
                en: 'The stationarity condition is:'
            },
            data: {
                options: [
                    '∇f(x*) = 0',
                    '∇f(x*) + λ∇g(x*) = 0',
                    '∇L(x*, λ) = 0',
                    'B und C sind äquivalent'
                ],
                correctIndex: 3
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'L(x,λ) = f(x) + λg(x)',
                en: 'L(x,λ) = f(x) + λg(x)'
            },
            explanation: {
                de: '∇L = ∇f + λ∇g = 0. Beide Schreibweisen sind korrekt und äquivalent.',
                en: '∇L = ∇f + λ∇g = 0. Both notations are correct and equivalent.'
            }
        });

        // =====================================================
        // Komplementärer Schlupf
        // =====================================================

        framework.registerExercise({
            id: 'kkt-slackness',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Komplementärer Schlupf λᵢgᵢ(x*) = 0 bedeutet:',
                en: 'Complementary slackness λᵢgᵢ(x*) = 0 means:'
            },
            data: {
                options: {
                    de: [
                        'λᵢ = 0 ODER gᵢ(x*) = 0 (oder beides)',
                        'λᵢ = 0 UND gᵢ(x*) = 0',
                        'λᵢ > 0 UND gᵢ(x*) < 0',
                        'λᵢ ≥ 0 UND gᵢ(x*) ≤ 0'
                    ],
                    en: [
                        'λᵢ = 0 OR gᵢ(x*) = 0 (or both)',
                        'λᵢ = 0 AND gᵢ(x*) = 0',
                        'λᵢ > 0 AND gᵢ(x*) < 0',
                        'λᵢ ≥ 0 AND gᵢ(x*) ≤ 0'
                    ]
                },
                correctIndex: 0
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Ein Produkt ist 0, wenn mindestens ein Faktor 0 ist.',
                en: 'A product is 0 when at least one factor is 0.'
            },
            explanation: {
                de: 'λᵢgᵢ = 0 heißt: mindestens einer muss 0 sein. Aktive NB (g=0) kann λ>0 haben; inaktive NB (g<0) muss λ=0 haben.',
                en: 'λᵢgᵢ = 0 means: at least one must be 0. Active constraint (g=0) can have λ>0; inactive (g<0) must have λ=0.'
            }
        });

        framework.registerExercise({
            id: 'kkt-active-constraint',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Eine Nebenbedingung gᵢ(x*) < 0 ist...',
                en: 'A constraint gᵢ(x*) < 0 is...'
            },
            data: {
                options: {
                    de: ['aktiv, λᵢ kann beliebig sein', 'aktiv, λᵢ = 0', 'inaktiv, λᵢ = 0', 'inaktiv, λᵢ > 0'],
                    en: ['active, λᵢ can be anything', 'active, λᵢ = 0', 'inactive, λᵢ = 0', 'inactive, λᵢ > 0']
                },
                correctIndex: 2
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'gᵢ < 0 bedeutet, die Lösung liegt strikt im zulässigen Bereich.',
                en: 'gᵢ < 0 means the solution is strictly in the feasible region.'
            },
            explanation: {
                de: 'gᵢ < 0 → NB ist inaktiv (wird nicht "ausgeschöpft"). Komplementärer Schlupf erfordert dann λᵢ = 0.',
                en: 'gᵢ < 0 → constraint is inactive (not "tight"). Complementary slackness then requires λᵢ = 0.'
            }
        });

        // =====================================================
        // Lagrange-Funktion
        // =====================================================

        framework.registerExercise({
            id: 'lagrangian-form',
            type: 'multiple-choice',
            difficulty: 'easy',
            question: {
                de: 'Für min f(x) mit g(x) ≤ 0 ist die Lagrange-Funktion:',
                en: 'For min f(x) with g(x) ≤ 0, the Lagrangian is:'
            },
            data: {
                options: [
                    'L(x,λ) = f(x) - λg(x)',
                    'L(x,λ) = f(x) + λg(x)',
                    'L(x,λ) = f(x) × λg(x)',
                    'L(x,λ) = f(x) / g(x)'
                ],
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Für Ungleichungen wird addiert (nicht subtrahiert wie bei Gleichungen).',
                en: 'For inequalities, we add (not subtract as with equalities).'
            },
            explanation: {
                de: 'L(x,λ) = f(x) + λg(x) für g(x) ≤ 0. Bei Gleichheitsbedingungen: L = f + μh.',
                en: 'L(x,λ) = f(x) + λg(x) for g(x) ≤ 0. For equality constraints: L = f + μh.'
            }
        });

        // =====================================================
        // Konvexität
        // =====================================================

        framework.registerExercise({
            id: 'kkt-sufficient',
            type: 'multiple-choice',
            difficulty: 'hard',
            question: {
                de: 'KKT-Bedingungen sind hinreichend für ein globales Minimum wenn:',
                en: 'KKT conditions are sufficient for a global minimum if:'
            },
            data: {
                options: {
                    de: [
                        'Das Problem konvex ist (f konvex, gᵢ konvex)',
                        'Die Hesse-Matrix positiv definit ist',
                        'Alle λᵢ > 0',
                        'Das Problem linear ist'
                    ],
                    en: [
                        'The problem is convex (f convex, gᵢ convex)',
                        'The Hessian is positive definite',
                        'All λᵢ > 0',
                        'The problem is linear'
                    ]
                },
                correctIndex: 0
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Bei konvexen Problemen ist jedes lokale Minimum auch global.',
                en: 'For convex problems, every local minimum is also global.'
            },
            explanation: {
                de: 'Bei konvexen Optimierungsproblemen sind die KKT-Bedingungen nicht nur notwendig, sondern auch hinreichend.',
                en: 'For convex optimization problems, KKT conditions are not only necessary but also sufficient.'
            }
        });

        framework.registerExercise({
            id: 'convex-function',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Welche Funktion ist konvex?',
                en: 'Which function is convex?'
            },
            data: {
                options: {
                    de: ['f(x) = -x²', 'f(x) = x²', 'f(x) = sin(x)', 'f(x) = -eˣ'],
                    en: ['f(x) = -x²', 'f(x) = x²', 'f(x) = sin(x)', 'f(x) = -eˣ']
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Konvex: Zweite Ableitung ≥ 0.',
                en: 'Convex: Second derivative ≥ 0.'
            },
            explanation: {
                de: 'f(x) = x² hat f\'\'(x) = 2 > 0, also konvex. -x² ist konkav, sin und -eˣ sind weder noch.',
                en: 'f(x) = x² has f\'\'(x) = 2 > 0, so convex. -x² is concave, sin and -eˣ are neither.'
            }
        });

        // =====================================================
        // Praktische Anwendung
        // =====================================================

        framework.registerExercise({
            id: 'kkt-example-1',
            type: 'input',
            difficulty: 'hard',
            question: {
                de: 'min x² mit x ≥ 1. Bei x* = 1 ist λ* = ?',
                en: 'min x² with x ≥ 1. At x* = 1, λ* = ?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '2'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'NB: g(x) = 1 - x ≤ 0. Stationarität: 2x + λ(-1) = 0',
                en: 'Constraint: g(x) = 1 - x ≤ 0. Stationarity: 2x + λ(-1) = 0'
            },
            explanation: {
                de: 'g(x) = 1-x ≤ 0. Bei x*=1: ∇f = 2x = 2, ∇g = -1. Stationarität: 2 + λ(-1) = 0 → λ = 2.',
                en: 'g(x) = 1-x ≤ 0. At x*=1: ∇f = 2x = 2, ∇g = -1. Stationarity: 2 + λ(-1) = 0 → λ = 2.'
            }
        });

        framework.registerExercise({
            id: 'kkt-feasibility',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'x* = 0 für min x² mit x ≥ 1. Welche KKT-Bedingung ist verletzt?',
                en: 'x* = 0 for min x² with x ≥ 1. Which KKT condition is violated?'
            },
            data: {
                options: {
                    de: ['Stationarität', 'Primale Zulässigkeit', 'Duale Zulässigkeit', 'Komplementärer Schlupf'],
                    en: ['Stationarity', 'Primal feasibility', 'Dual feasibility', 'Complementary slackness']
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Prüfe ob x* die Nebenbedingung erfüllt.',
                en: 'Check if x* satisfies the constraint.'
            },
            explanation: {
                de: 'Bei x=0: g(0) = 1-0 = 1 > 0, also g(x) ≤ 0 verletzt. x=0 ist nicht zulässig!',
                en: 'At x=0: g(0) = 1-0 = 1 > 0, so g(x) ≤ 0 is violated. x=0 is not feasible!'
            }
        });

        // =====================================================
        // Constraint Qualifications
        // =====================================================

        framework.registerExercise({
            id: 'licq',
            type: 'multiple-choice',
            difficulty: 'hard',
            question: {
                de: 'LICQ (Linear Independence Constraint Qualification) erfordert:',
                en: 'LICQ (Linear Independence Constraint Qualification) requires:'
            },
            data: {
                options: {
                    de: [
                        'Alle NB sind linear',
                        'Die Gradienten der aktiven NB sind linear unabhängig',
                        'λᵢ > 0 für alle i',
                        'Die Zielfunktion ist linear'
                    ],
                    en: [
                        'All constraints are linear',
                        'Gradients of active constraints are linearly independent',
                        'λᵢ > 0 for all i',
                        'Objective function is linear'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'LICQ ist eine Regularitätsbedingung.',
                en: 'LICQ is a regularity condition.'
            },
            explanation: {
                de: 'LICQ: Die Gradienten ∇gᵢ(x*) aller aktiven Nebenbedingungen müssen linear unabhängig sein.',
                en: 'LICQ: The gradients ∇gᵢ(x*) of all active constraints must be linearly independent.'
            }
        });

        // =====================================================
        // Dualität
        // =====================================================

        framework.registerExercise({
            id: 'weak-duality',
            type: 'multiple-choice',
            difficulty: 'hard',
            question: {
                de: 'Schwache Dualität besagt:',
                en: 'Weak duality states:'
            },
            data: {
                options: {
                    de: [
                        'Primaler Wert = Dualer Wert',
                        'Primaler Wert ≥ Dualer Wert (bei Minimierung)',
                        'Primaler Wert ≤ Dualer Wert (bei Minimierung)',
                        'Es gibt keine Dualitätslücke'
                    ],
                    en: [
                        'Primal value = Dual value',
                        'Primal value ≥ Dual value (for minimization)',
                        'Primal value ≤ Dual value (for minimization)',
                        'There is no duality gap'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Das duale Problem liefert eine untere Schranke.',
                en: 'The dual problem provides a lower bound.'
            },
            explanation: {
                de: 'Schwache Dualität: p* ≥ d* (Primal ≥ Dual bei Min). Bei Konvexität gilt starke Dualität: p* = d*.',
                en: 'Weak duality: p* ≥ d* (Primal ≥ Dual for min). For convex problems, strong duality holds: p* = d*.'
            }
        });

        return framework;
    }

    // Globale Funktion zum Initialisieren
    window.initOptimizationExercises = function(containerId) {
        const framework = createOptimizationExercises(containerId);
        window.optimizationExerciseFramework = framework;
        window.currentExerciseFramework = framework;
        return framework;
    };

})();
