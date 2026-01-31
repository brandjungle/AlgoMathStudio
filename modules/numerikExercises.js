/* =====================================================
   AlgoMath Trainer - Numerik Exercises
   Interaktive Übungen für Numerik & Lineare Algebra
   ===================================================== */

(function() {
    'use strict';

    function createNumerikExercises(containerId) {
        const framework = new ExerciseFramework(containerId, 'numerics');

        // =====================================================
        // Gauß-Elimination
        // =====================================================

        framework.registerExercise({
            id: 'gauss-next-step',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Gauß-Elimination: Matrix [2 4 | 6; 1 3 | 5]. Welche Operation eliminiert das Element a₂₁?',
                en: 'Gaussian Elimination: Matrix [2 4 | 6; 1 3 | 5]. Which operation eliminates element a₂₁?'
            },
            data: {
                options: {
                    de: [
                        'Z₂ = Z₂ - 0.5 × Z₁',
                        'Z₂ = Z₂ - 2 × Z₁',
                        'Z₁ = Z₁ - Z₂',
                        'Z₂ = Z₂ + Z₁'
                    ],
                    en: [
                        'R₂ = R₂ - 0.5 × R₁',
                        'R₂ = R₂ - 2 × R₁',
                        'R₁ = R₁ - R₂',
                        'R₂ = R₂ + R₁'
                    ]
                },
                correctIndex: 0
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Faktor = a₂₁ / a₁₁ = 1/2 = 0.5',
                en: 'Factor = a₂₁ / a₁₁ = 1/2 = 0.5'
            },
            explanation: {
                de: 'Um a₂₁=1 zu eliminieren: Faktor = 1/2 = 0.5. Also Z₂ = Z₂ - 0.5 × Z₁',
                en: 'To eliminate a₂₁=1: Factor = 1/2 = 0.5. So R₂ = R₂ - 0.5 × R₁'
            }
        });

        framework.registerExercise({
            id: 'gauss-complexity',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Was ist die Zeitkomplexität der Gauß-Elimination für eine n×n Matrix?',
                en: 'What is the time complexity of Gaussian elimination for an n×n matrix?'
            },
            data: {
                options: ['O(n)', 'O(n²)', 'O(n³)', 'O(2ⁿ)'],
                correctIndex: 2
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Für jede der n Spalten werden bis zu n Zeilen bearbeitet, mit je n Operationen.',
                en: 'For each of the n columns, up to n rows are processed, with n operations each.'
            },
            explanation: {
                de: 'Gauß-Elimination hat O(n³) Komplexität: n Spalten × n Zeilen × n Operationen pro Zeile.',
                en: 'Gaussian elimination has O(n³) complexity: n columns × n rows × n operations per row.'
            }
        });

        // =====================================================
        // LU-Zerlegung
        // =====================================================

        framework.registerExercise({
            id: 'lu-property',
            type: 'multiple-choice',
            difficulty: 'easy',
            question: {
                de: 'Bei der LU-Zerlegung ist L eine...',
                en: 'In LU decomposition, L is a...'
            },
            data: {
                options: {
                    de: [
                        'obere Dreiecksmatrix',
                        'untere Dreiecksmatrix mit 1en auf der Diagonale',
                        'Diagonalmatrix',
                        'orthogonale Matrix'
                    ],
                    en: [
                        'upper triangular matrix',
                        'lower triangular matrix with 1s on diagonal',
                        'diagonal matrix',
                        'orthogonal matrix'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'L steht für "Lower" (untere).',
                en: 'L stands for "Lower".'
            },
            explanation: {
                de: 'L ist eine untere Dreiecksmatrix mit Einsen auf der Diagonale. U ist die obere Dreiecksmatrix.',
                en: 'L is a lower triangular matrix with ones on the diagonal. U is the upper triangular matrix.'
            }
        });

        framework.registerExercise({
            id: 'lu-diagonal',
            type: 'input',
            difficulty: 'medium',
            question: {
                de: 'LU-Zerlegung: Wenn A = LU und L hat 1en auf der Diagonale, wo stehen die Pivot-Elemente?',
                en: 'LU decomposition: If A = LU and L has 1s on diagonal, where are the pivot elements?'
            },
            data: {
                placeholder: 'L oder U?',
                correctAnswer: 'U'
            },
            validate: (answer, data) => answer.toUpperCase() === data.correctAnswer,
            hint: {
                de: 'Die Diagonale von L ist immer 1...',
                en: 'The diagonal of L is always 1...'
            },
            explanation: {
                de: 'Die Pivot-Elemente stehen auf der Diagonale von U, da L nur 1en auf der Diagonale hat.',
                en: 'The pivot elements are on the diagonal of U, since L only has 1s on the diagonal.'
            }
        });

        // =====================================================
        // Cholesky
        // =====================================================

        framework.registerExercise({
            id: 'cholesky-condition',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Cholesky-Zerlegung A = LLᵀ existiert nur wenn A...',
                en: 'Cholesky decomposition A = LLᵀ exists only if A is...'
            },
            data: {
                options: {
                    de: [
                        'symmetrisch ist',
                        'positiv definit ist',
                        'symmetrisch UND positiv definit ist',
                        'eine Diagonalmatrix ist'
                    ],
                    en: [
                        'symmetric',
                        'positive definite',
                        'symmetric AND positive definite',
                        'a diagonal matrix'
                    ]
                },
                correctIndex: 2
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Zwei Bedingungen müssen erfüllt sein.',
                en: 'Two conditions must be met.'
            },
            explanation: {
                de: 'Cholesky benötigt: 1) A = Aᵀ (symmetrisch) und 2) xᵀAx > 0 für alle x ≠ 0 (positiv definit).',
                en: 'Cholesky requires: 1) A = Aᵀ (symmetric) and 2) xᵀAx > 0 for all x ≠ 0 (positive definite).'
            }
        });

        framework.registerExercise({
            id: 'cholesky-advantage',
            type: 'multiple-choice',
            difficulty: 'easy',
            question: {
                de: 'Vorteil von Cholesky gegenüber LU-Zerlegung?',
                en: 'Advantage of Cholesky over LU decomposition?'
            },
            data: {
                options: {
                    de: [
                        'Funktioniert für alle Matrizen',
                        'Etwa halb so viele Operationen',
                        'Keine Pivotisierung nötig',
                        'B und C'
                    ],
                    en: [
                        'Works for all matrices',
                        'About half as many operations',
                        'No pivoting needed',
                        'B and C'
                    ]
                },
                correctIndex: 3
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Symmetrie kann ausgenutzt werden.',
                en: 'Symmetry can be exploited.'
            },
            explanation: {
                de: 'Cholesky braucht ~n³/6 statt ~n³/3 Operationen (halb so viele). Bei SPD-Matrizen ist keine Pivotisierung nötig.',
                en: 'Cholesky needs ~n³/6 instead of ~n³/3 operations (half as many). For SPD matrices, no pivoting is needed.'
            }
        });

        // =====================================================
        // Konditionszahl
        // =====================================================

        framework.registerExercise({
            id: 'condition-definition',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Die Konditionszahl κ(A) einer Matrix ist definiert als...',
                en: 'The condition number κ(A) of a matrix is defined as...'
            },
            data: {
                options: {
                    de: [
                        '||A|| + ||A⁻¹||',
                        '||A|| × ||A⁻¹||',
                        '||A|| / ||A⁻¹||',
                        'det(A)'
                    ],
                    en: [
                        '||A|| + ||A⁻¹||',
                        '||A|| × ||A⁻¹||',
                        '||A|| / ||A⁻¹||',
                        'det(A)'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Es ist ein Produkt.',
                en: 'It is a product.'
            },
            explanation: {
                de: 'κ(A) = ||A|| × ||A⁻¹||. Eine hohe Konditionszahl bedeutet ein schlecht konditioniertes Problem.',
                en: 'κ(A) = ||A|| × ||A⁻¹||. A high condition number means an ill-conditioned problem.'
            }
        });

        framework.registerExercise({
            id: 'condition-interpretation',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'κ(A) = 10⁸ bedeutet...',
                en: 'κ(A) = 10⁸ means...'
            },
            data: {
                options: {
                    de: [
                        'Gut konditioniert, stabil',
                        'Schlecht konditioniert, bis zu 8 Stellen Genauigkeitsverlust',
                        'Die Matrix hat 8 Eigenwerte',
                        'Die Matrix ist singulär'
                    ],
                    en: [
                        'Well-conditioned, stable',
                        'Ill-conditioned, up to 8 digits precision loss',
                        'The matrix has 8 eigenvalues',
                        'The matrix is singular'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'log₁₀(10⁸) = 8',
                en: 'log₁₀(10⁸) = 8'
            },
            explanation: {
                de: 'Bei κ(A) ≈ 10^k können etwa k signifikante Stellen bei der Berechnung verloren gehen.',
                en: 'With κ(A) ≈ 10^k, approximately k significant digits can be lost in computation.'
            }
        });

        // =====================================================
        // Determinante
        // =====================================================

        framework.registerExercise({
            id: 'det-triangular',
            type: 'input',
            difficulty: 'easy',
            question: {
                de: 'Determinante der Dreiecksmatrix [[2,3,1],[0,4,2],[0,0,5]]?',
                en: 'Determinant of triangular matrix [[2,3,1],[0,4,2],[0,0,5]]?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '40'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'Bei Dreiecksmatrizen: det = Produkt der Diagonalelemente.',
                en: 'For triangular matrices: det = product of diagonal elements.'
            },
            explanation: {
                de: 'det = 2 × 4 × 5 = 40. Bei Dreiecksmatrizen ist die Determinante das Produkt der Diagonale.',
                en: 'det = 2 × 4 × 5 = 40. For triangular matrices, the determinant is the product of the diagonal.'
            }
        });

        framework.registerExercise({
            id: 'det-row-swap',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Was passiert mit det(A) wenn zwei Zeilen vertauscht werden?',
                en: 'What happens to det(A) when two rows are swapped?'
            },
            data: {
                options: {
                    de: [
                        'Bleibt gleich',
                        'Ändert das Vorzeichen',
                        'Wird verdoppelt',
                        'Wird 0'
                    ],
                    en: [
                        'Stays the same',
                        'Changes sign',
                        'Doubles',
                        'Becomes 0'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Zeilenvertauschung ist eine der drei elementaren Zeilenoperationen.',
                en: 'Row swapping is one of the three elementary row operations.'
            },
            explanation: {
                de: 'Zeilenvertauschung ändert das Vorzeichen der Determinante. Daher: det(PA) = ±det(A).',
                en: 'Row swapping changes the sign of the determinant. Hence: det(PA) = ±det(A).'
            }
        });

        // =====================================================
        // Eigenwerte
        // =====================================================

        framework.registerExercise({
            id: 'eigenvalue-sum',
            type: 'input',
            difficulty: 'medium',
            question: {
                de: 'Matrix A = [[3,1],[0,2]]. Summe der Eigenwerte?',
                en: 'Matrix A = [[3,1],[0,2]]. Sum of eigenvalues?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '5'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'Spur(A) = Summe der Eigenwerte = Summe der Diagonalelemente.',
                en: 'Trace(A) = Sum of eigenvalues = Sum of diagonal elements.'
            },
            explanation: {
                de: 'Die Summe der Eigenwerte = Spur(A) = 3 + 2 = 5. (Bei Dreiecksmatrizen sind die Diagonalelemente die Eigenwerte.)',
                en: 'Sum of eigenvalues = Trace(A) = 3 + 2 = 5. (For triangular matrices, diagonal elements are the eigenvalues.)'
            }
        });

        framework.registerExercise({
            id: 'eigenvalue-product',
            type: 'input',
            difficulty: 'medium',
            question: {
                de: 'Matrix A = [[3,1],[0,2]]. Produkt der Eigenwerte?',
                en: 'Matrix A = [[3,1],[0,2]]. Product of eigenvalues?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '6'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'det(A) = Produkt der Eigenwerte.',
                en: 'det(A) = Product of eigenvalues.'
            },
            explanation: {
                de: 'Produkt der Eigenwerte = det(A) = 3×2 - 1×0 = 6.',
                en: 'Product of eigenvalues = det(A) = 3×2 - 1×0 = 6.'
            }
        });

        // =====================================================
        // Fehleranalyse
        // =====================================================

        framework.registerExercise({
            id: 'floating-point',
            type: 'multiple-choice',
            difficulty: 'hard',
            question: {
                de: 'Maschinengenauigkeit ε ≈ 10⁻¹⁶ bei double precision bedeutet...',
                en: 'Machine epsilon ε ≈ 10⁻¹⁶ for double precision means...'
            },
            data: {
                options: {
                    de: [
                        'Zahlen kleiner als 10⁻¹⁶ können nicht dargestellt werden',
                        '1 + ε wird als 1 gespeichert',
                        'Relative Rundungsfehler sind etwa 10⁻¹⁶',
                        'Es gibt 16 Stellen Genauigkeit'
                    ],
                    en: [
                        'Numbers smaller than 10⁻¹⁶ cannot be represented',
                        '1 + ε is stored as 1',
                        'Relative rounding errors are about 10⁻¹⁶',
                        'There are 16 digits of precision'
                    ]
                },
                correctIndex: 2
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'ε ist der relative Fehler, nicht die kleinste darstellbare Zahl.',
                en: 'ε is the relative error, not the smallest representable number.'
            },
            explanation: {
                de: 'ε ist die kleinste Zahl, sodass 1 + ε ≠ 1 im Rechner. Sie gibt den relativen Rundungsfehler an.',
                en: 'ε is the smallest number such that 1 + ε ≠ 1 in the computer. It indicates the relative rounding error.'
            }
        });

        return framework;
    }

    // Globale Funktion zum Initialisieren
    window.initNumerikExercises = function(containerId) {
        const framework = createNumerikExercises(containerId);
        window.numerikExerciseFramework = framework;
        window.currentExerciseFramework = framework;
        return framework;
    };

})();
