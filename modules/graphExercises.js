/* =====================================================
   AlgoMath Trainer - Graph Theory Exercises
   Interaktive Übungen für Graphentheorie
   ===================================================== */

(function() {
    'use strict';

    // Click tracking für interaktive Übungen
    let clickedNodes = [];

    function createGraphExercises(containerId) {
        const framework = new ExerciseFramework(containerId, 'graphs');

        // =====================================================
        // BFS Übungen
        // =====================================================

        framework.registerExercise({
            id: 'bfs-order-1',
            type: 'ordering',
            difficulty: 'medium',
            question: {
                de: 'In welcher Reihenfolge besucht BFS die Knoten, beginnend bei A?<br><small>Graph: A→B, A→C, B→D, C→E</small>',
                en: 'In which order does BFS visit the nodes, starting from A?<br><small>Graph: A→B, A→C, B→D, C→E</small>'
            },
            data: {
                items: ['A', 'B', 'C', 'D', 'E'],
                correctOrder: ['A', 'B', 'C', 'D', 'E']
            },
            validate: (answer, data) => JSON.stringify(answer) === JSON.stringify(data.correctOrder),
            hint: {
                de: 'BFS besucht erst alle direkten Nachbarn, bevor es tiefer geht. Verwendet Queue (FIFO).',
                en: 'BFS visits all direct neighbors before going deeper. Uses Queue (FIFO).'
            },
            explanation: {
                de: 'BFS besucht Level für Level: A (Start) → B, C (Nachbarn von A) → D, E (Nachbarn von B und C)',
                en: 'BFS visits level by level: A (Start) → B, C (neighbors of A) → D, E (neighbors of B and C)'
            }
        });

        framework.registerExercise({
            id: 'bfs-queue-state',
            type: 'fill-sequence',
            difficulty: 'hard',
            question: {
                de: 'BFS startet bei A im Graph A→B, A→C, B→D. Was ist in der Queue NACH dem Besuchen von A?',
                en: 'BFS starts at A in graph A→B, A→C, B→D. What is in the Queue AFTER visiting A?'
            },
            data: {
                sequence: [null, null],
                correctAnswers: ['B', 'C'],
                instruction: {
                    de: 'Trage die Knoten in der Queue ein (Reihenfolge beachten):',
                    en: 'Enter the nodes in the queue (order matters):'
                }
            },
            validate: (answer, data) => {
                const normalized = answer.map(a => a.toUpperCase());
                return JSON.stringify(normalized) === JSON.stringify(data.correctAnswers);
            },
            hint: {
                de: 'Wenn ein Knoten besucht wird, werden alle seine unbesuchten Nachbarn zur Queue hinzugefügt.',
                en: 'When a node is visited, all its unvisited neighbors are added to the queue.'
            },
            explanation: {
                de: 'Nach dem Besuchen von A werden dessen Nachbarn B und C zur Queue hinzugefügt: [B, C]',
                en: 'After visiting A, its neighbors B and C are added to the queue: [B, C]'
            }
        });

        // =====================================================
        // DFS Übungen
        // =====================================================

        framework.registerExercise({
            id: 'dfs-order-1',
            type: 'ordering',
            difficulty: 'medium',
            question: {
                de: 'In welcher Reihenfolge besucht DFS die Knoten, beginnend bei A?<br><small>Graph: A→B, A→C, B→D, C→E (alphabetisch bei Auswahl)</small>',
                en: 'In which order does DFS visit the nodes, starting from A?<br><small>Graph: A→B, A→C, B→D, C→E (alphabetical selection)</small>'
            },
            data: {
                items: ['A', 'B', 'C', 'D', 'E'],
                correctOrder: ['A', 'B', 'D', 'C', 'E']
            },
            validate: (answer, data) => JSON.stringify(answer) === JSON.stringify(data.correctOrder),
            hint: {
                de: 'DFS geht so tief wie möglich, bevor es zurückgeht. Verwendet Stack (LIFO).',
                en: 'DFS goes as deep as possible before backtracking. Uses Stack (LIFO).'
            },
            explanation: {
                de: 'DFS: A → B (erster Nachbar) → D (tiefer) → zurück → C → E',
                en: 'DFS: A → B (first neighbor) → D (deeper) → backtrack → C → E'
            }
        });

        framework.registerExercise({
            id: 'dfs-stack-state',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'DFS verwendet welche Datenstruktur?',
                en: 'DFS uses which data structure?'
            },
            data: {
                options: {
                    de: ['Queue (Warteschlange)', 'Stack (Stapel)', 'Priority Queue', 'Array'],
                    en: ['Queue', 'Stack', 'Priority Queue', 'Array']
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'LIFO = Last In, First Out',
                en: 'LIFO = Last In, First Out'
            },
            explanation: {
                de: 'DFS verwendet einen Stack. Der zuletzt hinzugefügte Knoten wird als erstes bearbeitet.',
                en: 'DFS uses a Stack. The last added node is processed first.'
            }
        });

        // =====================================================
        // Algorithmus erkennen
        // =====================================================

        framework.registerExercise({
            id: 'identify-algorithm-queue',
            type: 'multiple-choice',
            difficulty: 'easy',
            question: {
                de: 'Welcher Graph-Algorithmus verwendet eine Queue?',
                en: 'Which graph algorithm uses a Queue?'
            },
            data: {
                options: ['DFS', 'BFS', 'Dijkstra', 'Prim'],
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'FIFO = First In, First Out. Level-Order Traversierung.',
                en: 'FIFO = First In, First Out. Level-order traversal.'
            },
            explanation: {
                de: 'BFS (Breitensuche) verwendet eine Queue. Dijkstra verwendet eine Priority Queue.',
                en: 'BFS (Breadth-First Search) uses a Queue. Dijkstra uses a Priority Queue.'
            }
        });

        // =====================================================
        // Komplexität
        // =====================================================

        framework.registerExercise({
            id: 'complexity-bfs',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Was ist die Zeitkomplexität von BFS für einen Graphen mit V Knoten und E Kanten?',
                en: 'What is the time complexity of BFS for a graph with V vertices and E edges?'
            },
            data: {
                options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V × E)', 'O(V²)'],
                correctIndex: 2
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Jeder Knoten und jede Kante wird genau einmal betrachtet.',
                en: 'Each vertex and each edge is examined exactly once.'
            },
            explanation: {
                de: 'BFS besucht jeden Knoten einmal (V) und prüft jede Kante einmal (E), daher O(V + E).',
                en: 'BFS visits each vertex once (V) and checks each edge once (E), hence O(V + E).'
            }
        });

        framework.registerExercise({
            id: 'complexity-adjacency',
            type: 'multiple-choice',
            difficulty: 'hard',
            question: {
                de: 'Was ist der Speicherbedarf einer Adjazenzmatrix für V Knoten?',
                en: 'What is the space complexity of an adjacency matrix for V vertices?'
            },
            data: {
                options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)', 'O(E²)'],
                correctIndex: 3
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Eine Matrix hat Zeilen und Spalten...',
                en: 'A matrix has rows and columns...'
            },
            explanation: {
                de: 'Eine V×V Matrix benötigt O(V²) Speicher, unabhängig von der Anzahl der Kanten.',
                en: 'A V×V matrix requires O(V²) space, regardless of the number of edges.'
            }
        });

        // =====================================================
        // Euler
        // =====================================================

        framework.registerExercise({
            id: 'euler-path-condition',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Wann existiert ein Euler-PFAD in einem ungerichteten Graphen?',
                en: 'When does an Euler PATH exist in an undirected graph?'
            },
            data: {
                options: {
                    de: [
                        'Alle Knoten haben geraden Grad',
                        'Genau 2 Knoten haben ungeraden Grad',
                        'Mindestens 2 Knoten haben ungeraden Grad',
                        'Der Graph ist vollständig'
                    ],
                    en: [
                        'All vertices have even degree',
                        'Exactly 2 vertices have odd degree',
                        'At least 2 vertices have odd degree',
                        'The graph is complete'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Start- und Endknoten sind besonders...',
                en: 'Start and end vertices are special...'
            },
            explanation: {
                de: 'Ein Euler-Pfad existiert, wenn genau 0 oder 2 Knoten ungeraden Grad haben. Bei 2 sind das Start und Ende.',
                en: 'An Euler path exists when exactly 0 or 2 vertices have odd degree. With 2, those are start and end.'
            }
        });

        framework.registerExercise({
            id: 'euler-circuit-condition',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Wann existiert ein Euler-KREIS (Euler Circuit)?',
                en: 'When does an Euler CIRCUIT exist?'
            },
            data: {
                options: {
                    de: [
                        'Alle Knoten haben geraden Grad',
                        'Genau 2 Knoten haben ungeraden Grad',
                        'Alle Knoten haben ungeraden Grad',
                        'Der Graph ist ein Baum'
                    ],
                    en: [
                        'All vertices have even degree',
                        'Exactly 2 vertices have odd degree',
                        'All vertices have odd degree',
                        'The graph is a tree'
                    ]
                },
                correctIndex: 0
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Bei einem Kreis kommt man zum Startpunkt zurück...',
                en: 'In a circuit, you return to the starting point...'
            },
            explanation: {
                de: 'Ein Euler-Kreis existiert genau dann, wenn ALLE Knoten geraden Grad haben (und der Graph zusammenhängend ist).',
                en: 'An Euler circuit exists if and only if ALL vertices have even degree (and the graph is connected).'
            }
        });

        // =====================================================
        // Handschlaglemma
        // =====================================================

        framework.registerExercise({
            id: 'handshake-lemma',
            type: 'input',
            difficulty: 'easy',
            question: {
                de: 'Ein Graph hat 5 Knoten mit den Graden [2, 3, 3, 4, 2]. Wie viele Kanten hat er?',
                en: 'A graph has 5 vertices with degrees [2, 3, 3, 4, 2]. How many edges does it have?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '7'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'Handschlaglemma: Σ deg(v) = 2|E|',
                en: 'Handshake Lemma: Σ deg(v) = 2|E|'
            },
            explanation: {
                de: 'Summe der Grade = 2+3+3+4+2 = 14. Nach dem Handschlaglemma: |E| = 14/2 = 7 Kanten.',
                en: 'Sum of degrees = 2+3+3+4+2 = 14. By the handshake lemma: |E| = 14/2 = 7 edges.'
            }
        });

        framework.registerExercise({
            id: 'degree-sum-even',
            type: 'multiple-choice',
            difficulty: 'easy',
            question: {
                de: 'Die Summe aller Knotengrade in einem Graphen ist immer...',
                en: 'The sum of all vertex degrees in a graph is always...'
            },
            data: {
                options: {
                    de: ['gerade', 'ungerade', 'eine Primzahl', 'gleich der Knotenanzahl'],
                    en: ['even', 'odd', 'a prime number', 'equal to the vertex count']
                },
                correctIndex: 0
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Jede Kante trägt wie viel zur Gesamtsumme bei?',
                en: 'How much does each edge contribute to the total sum?'
            },
            explanation: {
                de: 'Jede Kante erhöht die Gradsumme um 2 (beide Endpunkte). Daher ist die Summe immer gerade.',
                en: 'Each edge increases the degree sum by 2 (both endpoints). Therefore, the sum is always even.'
            }
        });

        // =====================================================
        // Bäume
        // =====================================================

        framework.registerExercise({
            id: 'tree-edges',
            type: 'input',
            difficulty: 'easy',
            question: {
                de: 'Ein Baum hat 10 Knoten. Wie viele Kanten hat er?',
                en: 'A tree has 10 vertices. How many edges does it have?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '9'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'Ein Baum mit n Knoten hat immer n-1 Kanten.',
                en: 'A tree with n vertices always has n-1 edges.'
            },
            explanation: {
                de: 'Ein Baum mit n Knoten hat genau n-1 Kanten. Also 10-1 = 9 Kanten.',
                en: 'A tree with n vertices has exactly n-1 edges. So 10-1 = 9 edges.'
            }
        });

        framework.registerExercise({
            id: 'tree-definition',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Welche Aussage definiert einen Baum NICHT korrekt?',
                en: 'Which statement does NOT correctly define a tree?'
            },
            data: {
                options: {
                    de: [
                        'Zusammenhängender Graph ohne Zyklen',
                        'Zusammenhängender Graph mit n-1 Kanten',
                        'Minimaler zusammenhängender Graph',
                        'Graph mit genau einem Euler-Pfad'
                    ],
                    en: [
                        'Connected graph without cycles',
                        'Connected graph with n-1 edges',
                        'Minimal connected graph',
                        'Graph with exactly one Euler path'
                    ]
                },
                correctIndex: 3
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Euler-Pfade hängen von den Knotengraden ab, nicht von der Baumstruktur.',
                en: 'Euler paths depend on vertex degrees, not tree structure.'
            },
            explanation: {
                de: 'Ein Baum muss keinen Euler-Pfad haben. Ein Pfad-Graph (lineare Kette) hat einen, aber ein Stern-Graph nicht.',
                en: 'A tree does not necessarily have an Euler path. A path graph has one, but a star graph does not.'
            }
        });

        // =====================================================
        // Prüfer-Code
        // =====================================================

        framework.registerExercise({
            id: 'pruefer-length',
            type: 'input',
            difficulty: 'medium',
            question: {
                de: 'Ein Baum hat 7 Knoten. Wie lang ist sein Prüfer-Code?',
                en: 'A tree has 7 vertices. What is the length of its Prüfer code?'
            },
            data: {
                placeholder: '?',
                correctAnswer: '5'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'Der Prüfer-Code eines Baums mit n Knoten hat Länge n-2.',
                en: 'The Prüfer code of a tree with n vertices has length n-2.'
            },
            explanation: {
                de: 'Prüfer-Code Länge = n-2 = 7-2 = 5',
                en: 'Prüfer code length = n-2 = 7-2 = 5'
            }
        });

        // =====================================================
        // Cayley
        // =====================================================

        framework.registerExercise({
            id: 'cayley-trees',
            type: 'input',
            difficulty: 'hard',
            question: {
                de: 'Wie viele verschiedene markierte Bäume (labeled trees) gibt es mit 4 Knoten? (Cayley)',
                en: 'How many different labeled trees are there with 4 vertices? (Cayley)'
            },
            data: {
                placeholder: '?',
                correctAnswer: '16'
            },
            validate: (answer, data) => answer === data.correctAnswer,
            hint: {
                de: 'Cayley-Formel: n^(n-2)',
                en: 'Cayley formula: n^(n-2)'
            },
            explanation: {
                de: 'Nach der Cayley-Formel: 4^(4-2) = 4² = 16 verschiedene markierte Bäume.',
                en: 'By Cayley\'s formula: 4^(4-2) = 4² = 16 different labeled trees.'
            }
        });

        // =====================================================
        // Shortest Path
        // =====================================================

        framework.registerExercise({
            id: 'dijkstra-vs-bfs',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Wann findet BFS den kürzesten Pfad?',
                en: 'When does BFS find the shortest path?'
            },
            data: {
                options: {
                    de: [
                        'Immer',
                        'Nur bei ungewichteten Graphen',
                        'Nur bei gewichteten Graphen',
                        'Nie'
                    ],
                    en: [
                        'Always',
                        'Only for unweighted graphs',
                        'Only for weighted graphs',
                        'Never'
                    ]
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'BFS zählt Kanten, nicht Gewichte.',
                en: 'BFS counts edges, not weights.'
            },
            explanation: {
                de: 'BFS findet den kürzesten Pfad nur bei ungewichteten Graphen (alle Kanten = 1). Für gewichtete Graphen braucht man Dijkstra.',
                en: 'BFS finds the shortest path only for unweighted graphs (all edges = 1). For weighted graphs, use Dijkstra.'
            }
        });

        // =====================================================
        // Adjazenzliste vs Matrix
        // =====================================================

        framework.registerExercise({
            id: 'adjacency-sparse',
            type: 'multiple-choice',
            difficulty: 'medium',
            question: {
                de: 'Für einen dünn besetzten Graphen (sparse graph) ist welche Darstellung effizienter?',
                en: 'For a sparse graph, which representation is more efficient?'
            },
            data: {
                options: {
                    de: ['Adjazenzmatrix', 'Adjazenzliste', 'Beide gleich', 'Kantenliste'],
                    en: ['Adjacency Matrix', 'Adjacency List', 'Both equal', 'Edge List']
                },
                correctIndex: 1
            },
            validate: (answer, data) => answer.length === 1 && answer[0] === data.correctIndex,
            hint: {
                de: 'Bei wenigen Kanten verschwendet eine Matrix viel Platz.',
                en: 'With few edges, a matrix wastes a lot of space.'
            },
            explanation: {
                de: 'Adjazenzliste: O(V+E) Speicher. Bei sparse graphs (E << V²) ist das viel besser als O(V²) der Matrix.',
                en: 'Adjacency List: O(V+E) space. For sparse graphs (E << V²), this is much better than O(V²) of the matrix.'
            }
        });

        return framework;
    }

    // Globale Funktion zum Initialisieren
    window.initGraphExercises = function(containerId) {
        const framework = createGraphExercises(containerId);
        window.graphExerciseFramework = framework;
        window.currentExerciseFramework = framework;
        return framework;
    };

    // Helper für interaktive Graph-Übungen
    window.graphExerciseHelpers = {
        clickedNodes: [],
        
        resetClicks: function() {
            this.clickedNodes = [];
            document.querySelectorAll('.graph-node circle').forEach(el => {
                el.setAttribute('fill', '#1a1a2e');
            });
            const orderEl = document.getElementById('clicked-order');
            if (orderEl) orderEl.textContent = '';
        },
        
        clickNode: function(node) {
            if (this.clickedNodes.includes(node)) return;
            this.clickedNodes.push(node);
            
            const nodeEl = document.querySelector(`[data-node="${node}"] circle`);
            if (nodeEl) {
                nodeEl.setAttribute('fill', '#22c55e');
            }
            
            const orderEl = document.getElementById('clicked-order');
            if (orderEl) {
                orderEl.textContent = this.clickedNodes.join(' → ');
            }
        },
        
        getClickedOrder: function() {
            return [...this.clickedNodes];
        }
    };

})();
