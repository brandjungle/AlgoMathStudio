/* =====================================================
   AlgoMath Trainer - Sortier-Algorithmen Exercises
   Interaktive Übungen für Sortierverfahren
   ===================================================== */

(function() {
    'use strict';

    function createSortingExercises(containerId) {
        const framework = new ExerciseFramework(containerId, 'sorting');

        // =====================================================
        // Komplexitäten
        // =====================================================

        framework.registerExercise({
            id: 'quicksort-avg',
            type: 'multiple-choice',
            difficulty: 'easy',
            question: {
                de: 'Was ist die durchschnittliche Zeitkomplexität von Quicksort?',
                en: 'What is the average time complexity of Quicksort?'
            },
            data: {
                options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Divide and Conquer mit Log-Tiefe.',
                en: 'Divide and Conquer with log depth.'
            },
            explanation: {
                de: 'Quicksort hat im Durchschnitt O(n log n), worst-case O(n²) bei schlechter Pivot-Wahl.',
                en: 'Quicksort has average O(n log n), worst-case O(n²) with bad pivot choice.'
            }
        });

        framework.registerExercise({
            id: 'quicksort-worst',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Wann tritt der Worst-Case von Quicksort auf?',
                en: 'When does the worst-case of Quicksort occur?'
            },
            data: {
                options: {
                    de: [
                        'Bei zufälligen Daten',
                        'Bei bereits sortierter Eingabe (mit ungünstiger Pivot-Wahl)',
                        'Bei vielen Duplikaten',
                        'Bei großen Arrays'
                    ],
                    en: [
                        'With random data',
                        'With already sorted input (with bad pivot choice)',
                        'With many duplicates',
                        'With large arrays'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Das Pivot sollte das Array möglichst gleich teilen.',
                en: 'The pivot should split the array as evenly as possible.'
            },
            explanation: {
                de: 'Bei sortierter Eingabe mit erstem Element als Pivot: Eine Partition hat n-1 Elemente, die andere 0.',
                en: 'With sorted input and first element as pivot: One partition has n-1 elements, the other 0.'
            }
        });

        framework.registerExercise({
            id: 'mergesort-space',
            type: 'input',
            difficulty: 'medium',
            question: {
                de: 'Welche Platzkomplexität hat Mergesort? (O-Notation, z.B. "O(n)")',
                en: 'What is the space complexity of Mergesort? (O-notation, e.g. "O(n)")'
            },
            data: {
                placeholder: 'O(...)',
                correctAnswer: 'O(n)'
            },
            validate: (answer, data) => answer.toLowerCase().replace(/\s/g, '') === data.correctAnswer.toLowerCase(),
            hint: {
                de: 'Mergesort braucht Hilfsarrays beim Zusammenführen.',
                en: 'Mergesort needs auxiliary arrays for merging.'
            },
            explanation: {
                de: 'Mergesort benötigt O(n) zusätzlichen Speicher für die Hilfsliste beim Merge.',
                en: 'Mergesort needs O(n) additional space for the auxiliary list during merge.'
            }
        });

        framework.registerExercise({
            id: 'heapsort-complexity',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Heapsort hat:',
                en: 'Heapsort has:'
            },
            data: {
                options: {
                    de: [
                        'O(n log n) immer, O(1) Platz',
                        'O(n log n) im Schnitt, O(n²) worst-case',
                        'O(n log n) immer, O(n) Platz',
                        'O(n) best-case, O(n log n) worst-case'
                    ],
                    en: [
                        'O(n log n) always, O(1) space',
                        'O(n log n) average, O(n²) worst-case',
                        'O(n log n) always, O(n) space',
                        'O(n) best-case, O(n log n) worst-case'
                    ]
                },
                correctIndex: 0
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Heapsort sortiert in-place mit einem Heap.',
                en: 'Heapsort sorts in-place using a heap.'
            },
            explanation: {
                de: 'Heapsort: O(n log n) garantiert, O(1) zusätzlicher Speicher (in-place). Kein Worst-Case Problem!',
                en: 'Heapsort: O(n log n) guaranteed, O(1) extra space (in-place). No worst-case problem!'
            }
        });

        // =====================================================
        // Sortierablauf nachvollziehen
        // =====================================================

        framework.registerExercise({
            id: 'bubble-steps',
            type: 'input',
            difficulty: 'medium',
            question: {
                de: 'Bubblesort auf [5, 1, 4, 2]: Wie oft wird in der ersten Runde getauscht?',
                en: 'Bubblesort on [5, 1, 4, 2]: How many swaps in the first pass?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '3'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'Vergleiche benachbarte Paare von links nach rechts.',
                en: 'Compare adjacent pairs from left to right.'
            },
            explanation: {
                de: '[5,1,4,2] → [1,5,4,2] (Tausch 1) → [1,4,5,2] (Tausch 2) → [1,4,2,5] (Tausch 3). Die 5 "bubbelt" nach rechts.',
                en: '[5,1,4,2] → [1,5,4,2] (swap 1) → [1,4,5,2] (swap 2) → [1,4,2,5] (swap 3). The 5 "bubbles" to the right.'
            }
        });

        framework.registerExercise({
            id: 'insertion-comparisons',
            type: 'multiple-choice',
            difficulty: 'hard',
            question: {
                de: 'Insertionsort auf vorsortiertem Array [1,2,3,4,5]. Wie viele Vergleiche?',
                en: 'Insertion sort on pre-sorted array [1,2,3,4,5]. How many comparisons?'
            },
            data: {
                options: ['4', '5', '10', '20'],
                correctIndex: 0
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Bei vorsortierter Eingabe ist Insertionsort optimal.',
                en: 'With pre-sorted input, Insertion sort is optimal.'
            },
            explanation: {
                de: 'Jedes Element wird einmal mit seinem Vorgänger verglichen und ist schon an der richtigen Stelle. n-1 = 4 Vergleiche.',
                en: 'Each element is compared once with its predecessor and is already in the right place. n-1 = 4 comparisons.'
            }
        });

        // =====================================================
        // Pivot-Partitionierung
        // =====================================================

        framework.registerExercise({
            id: 'partition-result',
            type: 'ordering',
            difficulty: 'hard',
            question: {
                de: 'Quicksort-Partition von [3,6,2,7,1,4] mit Pivot=3. Ordne die Elemente nach der Partition (Pivot in der Mitte):',
                en: 'Quicksort partition of [3,6,2,7,1,4] with pivot=3. Order elements after partition (pivot in middle):'
            },
            data: {
                items: ['< Pivot: 2,1', 'Pivot: 3', '> Pivot: 6,7,4']
            },
            validate: (answer, data) => answer.join(',') === data.items.join(','),
            hint: {
                de: 'Elemente kleiner als 3 kommen links, größer rechts.',
                en: 'Elements less than 3 go left, greater go right.'
            },
            explanation: {
                de: 'Partition: [2,1] | 3 | [6,7,4]. Links alle < 3, rechts alle > 3.',
                en: 'Partition: [2,1] | 3 | [6,7,4]. Left all < 3, right all > 3.'
            }
        });

        // =====================================================
        // Stabilität
        // =====================================================

        framework.registerExercise({
            id: 'stable-sort',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Welcher dieser Algorithmen ist stabil?',
                en: 'Which of these algorithms is stable?'
            },
            data: {
                options: ['Heapsort', 'Quicksort', 'Mergesort', 'Keiner davon'],
                correctIndex: 2
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Stabil = Relative Reihenfolge gleicher Elemente bleibt erhalten.',
                en: 'Stable = Relative order of equal elements is preserved.'
            },
            explanation: {
                de: 'Mergesort ist stabil. Quicksort und Heapsort sind nicht stabil (Elemente können "springen").',
                en: 'Mergesort is stable. Quicksort and Heapsort are not stable (elements can "jump").'
            }
        });

        framework.registerExercise({
            id: 'stability-meaning',
            type: 'multiple-choice',
            difficulty: 'easy',
            question: {
                de: 'Was bedeutet "stabiles Sortieren"?',
                en: 'What does "stable sorting" mean?'
            },
            data: {
                options: {
                    de: [
                        'Der Algorithmus stürzt nicht ab',
                        'Gleiche Elemente behalten ihre relative Reihenfolge',
                        'Die Komplexität ist immer gleich',
                        'Der Algorithmus funktioniert für alle Datentypen'
                    ],
                    en: [
                        'The algorithm does not crash',
                        'Equal elements keep their relative order',
                        'The complexity is always the same',
                        'The algorithm works for all data types'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Denke an Sortierung nach mehreren Kriterien.',
                en: 'Think about sorting by multiple criteria.'
            },
            explanation: {
                de: 'Stabil: Bei gleichen Schlüsseln bleibt die ursprüngliche Reihenfolge. Wichtig bei mehrstufigem Sortieren.',
                en: 'Stable: With equal keys, original order is preserved. Important for multi-key sorting.'
            }
        });

        // =====================================================
        // Heap-Operationen
        // =====================================================

        framework.registerExercise({
            id: 'heapify-down',
            type: 'input',
            difficulty: 'hard',
            question: {
                de: 'Max-Heap [8,3,5,1,2]. Wir entfernen 8 und ersetzen mit 2: [2,3,5,1]. Nach Heapify-Down, was ist die Wurzel?',
                en: 'Max-Heap [8,3,5,1,2]. We remove 8 and replace with 2: [2,3,5,1]. After Heapify-Down, what is the root?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '5'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'Das größte Kind wird nach oben getauscht.',
                en: 'The largest child is swapped up.'
            },
            explanation: {
                de: '[2,3,5,1] → 2 vergleicht mit Kindern 3,5 → tausche mit 5 → [5,3,2,1]. Wurzel ist jetzt 5.',
                en: '[2,3,5,1] → 2 compares with children 3,5 → swap with 5 → [5,3,2,1]. Root is now 5.'
            }
        });

        framework.registerExercise({
            id: 'build-heap',
            type: 'input',
            difficulty: 'medium',
            question: {
                de: 'BuildHeap für n Elemente hat welche Zeitkomplexität? (z.B. "O(n log n)")',
                en: 'BuildHeap for n elements has what time complexity? (e.g. "O(n log n)")'
            },
            data: {
                placeholder: 'O(...)',
                correctAnswer: 'O(n)'
            },
            validate: (answer, data) => answer.toLowerCase().replace(/\s/g, '') === data.correctAnswer.toLowerCase(),
            hint: {
                de: 'Überraschend gut! Nicht O(n log n).',
                en: 'Surprisingly good! Not O(n log n).'
            },
            explanation: {
                de: 'BuildHeap ist O(n)! Obwohl jeder Heapify O(log n) ist, summiert sich das durch die Struktur nur zu O(n).',
                en: 'BuildHeap is O(n)! Although each Heapify is O(log n), due to the structure it sums to only O(n).'
            }
        });

        // =====================================================
        // Untere Schranken
        // =====================================================

        framework.registerExercise({
            id: 'comparison-lower-bound',
            type: 'multiple-choice',
            difficulty: 'hard',
            question: {
                de: 'Die untere Schranke für vergleichsbasiertes Sortieren ist:',
                en: 'The lower bound for comparison-based sorting is:'
            },
            data: {
                options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(n log log n)'],
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Entscheidungsbaum-Argument mit n! möglichen Permutationen.',
                en: 'Decision tree argument with n! possible permutations.'
            },
            explanation: {
                de: 'Ω(n log n) ist die untere Schranke. Ein Entscheidungsbaum für n! Permutationen braucht Tiefe log(n!) ≈ n log n.',
                en: 'Ω(n log n) is the lower bound. A decision tree for n! permutations needs depth log(n!) ≈ n log n.'
            }
        });

        framework.registerExercise({
            id: 'linear-sort',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Welcher Algorithmus sortiert in O(n)?',
                en: 'Which algorithm sorts in O(n)?'
            },
            data: {
                options: {
                    de: ['Quicksort', 'Countingsort', 'Mergesort', 'Keiner kann unter O(n log n)'],
                    en: ['Quicksort', 'Counting sort', 'Mergesort', 'None can beat O(n log n)']
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Es gibt nicht-vergleichsbasierte Algorithmen.',
                en: 'There are non-comparison-based algorithms.'
            },
            explanation: {
                de: 'Countingsort, Radixsort, Bucketsort arbeiten in O(n) aber nur für bestimmte Eingaben (Integers, beschränkte Werte).',
                en: 'Counting sort, Radix sort, Bucket sort work in O(n) but only for specific inputs (integers, bounded values).'
            }
        });

        return framework;
    }

    // Globale Funktion zum Initialisieren
    window.initSortingExercises = function(containerId) {
        const framework = createSortingExercises(containerId);
        window.sortingExerciseFramework = framework;
        window.currentExerciseFramework = framework;
        return framework;
    };

})();
