/* =====================================================
   AlgoMath Studio - English Translations
   ===================================================== */

window.AlgoMathTranslations = window.AlgoMathTranslations || {};
window.AlgoMathTranslations.en = {
    "meta": {
        "language": "English",
        "code": "en",
        "flag": "🇬🇧"
    },

    "nav": {
        "dashboard": "Dashboard",
        "discreteMath": "Discrete Math",
        "numerics": "Numerics",
        "optimization": "Optimization",
        "exercises": "Exercises",
        "flashcards": "Cards",
        "quiz": "Quiz",
        "kktTrainer": "KKT Trainer",
        "formulas": "Formulas",
        "havelHakimi": "Havel-Hakimi",
        "mindmap": "Mindmap",
        "settings": "Settings"
    },

    "hero": {
        "title": "Algorithmic",
        "title2": "Mathematics",
        "subtitle": "Interactive Learning Platform for CS & Mathematics",
        "description": "Interactive exercises, visualizations and step-by-step solutions for your exam preparation."
    },

    "stats": {
        "topics": "Topics",
        "exercises": "Exercises",
        "streak": "Day Streak"
    },

    "sections": {
        "learningAreas": "Learning Areas",
        "allCards": "All Cards"
    },

    "cards": {
        "discreteMath": {
            "title": "Discrete Mathematics",
            "description": "Graph theory, combinatorics, proof methods"
        },
        "numerics": {
            "title": "Numerics",
            "description": "Gaussian elimination, LU decomposition, Cholesky, condition"
        },
        "optimization": {
            "title": "Optimization",
            "description": "KKT conditions & Lagrange multipliers"
        },
        "exercises": {
            "title": "Exercise Bank",
            "description": "Exam exercises with solutions"
        },
        "flashcards": {
            "title": "Flashcards",
            "description": "Flip formulas & rules"
        },
        "quiz": {
            "title": "Quiz",
            "description": "Test multiple choice"
        },
        "interactiveSimulations": {
            "title": "Interactive Simulations",
            "description": "Algorithms step-by-step"
        },
        "mediaLibrary": {
            "title": "Media Library",
            "description": "Video tutorials & animations"
        },
        "kktTrainer": {
            "title": "KKT Trainer",
            "description": "Interactive KKT conditions quiz"
        },
        "formulas": {
            "title": "Formula Collection",
            "description": "All important formulas at a glance"
        },
        "havelHakimi": {
            "title": "Havel-Hakimi",
            "description": "Check graphic sequences"
        },
        "mindmap": {
            "title": "Mindmap",
            "description": "Explore topics visually"
        },
        "matrixTrainer": {
            "title": "Matrix Trainer",
            "description": "LU/R, Cholesky, Determinant"
        },
        "trainingMode": {
            "title": "Training Mode",
            "description": "Training + Simulations + Tools"
        },
        "settings": {
            "title": "Settings",
            "description": "Theme, font size, reset"
        },
        "progress": {
            "completed": "completed",
            "available": "Always available",
            "tags": {
                "graphs": "Graphs",
                "bfs_dfs": "BFS/DFS",
                "trees": "Trees",
                "euler": "Euler",
                "gauss": "Gauss",
                "lu": "LU",
                "cholesky": "Cholesky",
                "error": "Error",
                "kkt": "KKT",
                "lagrange": "Lagrange",
                "constraints": "Constraints",
                "quick": "Quick Access",
                "print": "Printable"
            }
        }
    },

    "modules": {
        "combinatorics": {
            "title": "Combinatorics",
            "subtitle": "Factorials & Binomial Coefficients",
            "factorial_btn": "Calculate n!",
            "calculate": "Calculate",
            "ready": "Ready"
        },
        "graphs": {
            "title": "Graph Theory",
            "status": "Interactive",
            "btn_reset": "Reset",
            "btn_bfs": "Run BFS",
            "btn_dfs": "Run DFS",
            "btn_euler": "Euler Tour",
            "hint": "Click on canvas to create nodes. Shift+Click on two nodes to create an edge."
        },
        "numerics": {
            "title": "Numerics & Linear Algebra",
            "gauss": {
                "title": "Gauss Algorithm",
                "status": "Step-by-step",
                "input_desc": "Enter matrix (rows separated by ;, elements by space)",
                "btn_start": "Start Gauss elimination",
                "placeholder": "1 2 3 4\n5 6 7 8\n9 10 11 12",
                "error_empty": "Please enter a matrix!",
                "start_matrix": "Initial Matrix",
                "swap_rows": "R{r1} ↔ R{r2}",
                "row_op": "R{r1} -= {f} × R{r2}",
                "finished": "✅ Row Echelon Form",
                "done": "Gauss elimination finished! 🎉"
            },
            "lu": {
                "title": "LU Decomposition",
                "status": "Visualization",
                "input_desc": "Enter square matrix",
                "btn_start": "Calculate LU decomposition",
                "placeholder": "2 1 1\n4 3 3\n8 7 9",
                "error_square": "Square matrix required!",
                "singular_warning": "⚠️ Matrix is singular or nearly singular! (Zero on diagonal)",
                "impossible": "⚠️ LU Decomposition not possible",
                "singular_desc": "Matrix is singular (Determinant = 0).",
                "pivot_hint": "📋 Note: Pivoting was used",
                "pivot_desc": "It holds: <strong>PA = LU</strong> (not A = LU)",
                "perm_order": "Permutation order: [{order}]",
                "success": "✅ A = LU",
                "no_pivot": "No pivoting needed.",
                "finished": "LU decomposition finished! 🎉",
                "l_matrix": "L (Lower triangular)",
                "u_matrix": "U (Upper triangular)"
            },
            "cholesky": {
                "title": "Cholesky Decomposition",
                "status": "For pos. def. matrices",
                "input_desc": "Symmetric positive definite matrix",
                "btn_start": "Calculate Cholesky",
                "placeholder": "4 12 -16\n12 37 -43\n-16 -43 98",
                "not_symmetric": "❌ Matrix is not symmetric",
                "sym_required": "Cholesky requires a <strong>symmetric</strong> matrix.",
                "not_pd": "❌ Matrix is not positive definite",
                "pd_fail": "At position ({i}, {j}), the root value is ≤ 0.",
                "pd_desc": "<strong>Positive definite means:</strong>",
                "pd_rules": "<li>All eigenvalues are positive</li><li>xᵀAx > 0 for all x ≠ 0</li><li>All leading principal minors are positive</li>",
                "success": "✅ A = L · Lᵀ",
                "finished": "Cholesky decomposition finished! ✅"
            }
        },
        "optimization": {
            "title": "Optimization",
            "status": "Optional",
            "exam_focus": "Exam Focus",
            "exam_tip": "Secure points from A1-A7 first. KKT is only worth it if you have time left.",
            "btn_open": "Open KKT Trainer"
        },
        "animations": {
            "pruefer": {
                "title": "Prüfer Code",
                "desc": "Tree ➜ Prüfer Code Encoding",
                "info_start": "Press start to begin",
                "start_step": "Start: Find leaf with smallest ID",
                "select_leaf": "Choose leaf {leaf} (smallest ID)",
                "remove_leaf": "Remove {leaf}, write neighbor {neighbor}",
                "finished": "Finished! Remaining nodes form last edge"
            },
            "kruskal": {
                "title": "Kruskal MST",
                "desc": "Minimum Spanning Tree (Greedy)",
                "info_start": "Sorting edges...",
                "sort_step": "Edges sorted by weight: {edges}",
                "check_edge": "Check edge {u}-{v} (weight {w})",
                "add_edge": "No cycle! Edge {u}-{v} added.",
                "reject_edge": "Cycle detected! Edge {u}-{v} discarded.",
                "finished": "MST finished with weight {weight}"
            },
            "search": {
                "title": "BFS & DFS",
                "desc": "Graph Traversal",
                "info_start": "Choose start node...",
                "start_step": "Start at node {node}. {struct} initialized.",
                "visit": "Visit node {node}.",
                "add_neighbors": "Add neighbors {neighbors} to {struct}.",
                "finished": "Finished! All reachable nodes visited."
            },
            "dijkstra": {
                "title": "Dijkstra",
                "desc": "Shortest Paths from A",
                "info_start": "Start node: A",
                "start_step": "Start at A. Initialize Dist array.",
                "select_node": "Choose {node} (smallest dist {dist}).",
                "relax": "Relax {v}: {distU} + {w} = {newDist} < {distV}. Update!",
                "finished": "Finished! All shortest paths found."
            }
        }
    },

    "tags": {
        "induction": "Induction",
        "probability": "Probability",
        "relations": "Relations",
        "graphs": "Graphs",
        "trees": "Trees",
        "matching": "Matching",
        "numerics": "Numerics",
        "optimization": "Optimization",
        "allTopics": "All Topics"
    },

    "training": {
        "title": "Training Mode",
        "yourExam": "Your Exam",
        "examLevel": "Exam Level",
        "duration": "Duration (Min)",
        "targetPoints": "Target Points",
        "status": "Status",
        "pointsNeeded": "Points needed",
        "points": "Points",
        "strategyTips": "Learning Tips",
        "timeManagement": "Time Management",
        "quickAccess": "Quick Access",
        "startSimulation": "Start simulation",
        "simulations": "Simulations",
        "tools": "Tools"
    },

    "buttons": {
        "back": "← Back",
        "next": "Next →",
        "start": "Start",
        "stop": "Stop",
        "reset": "Reset",
        "save": "Save",
        "cancel": "Cancel",
        "showSolution": "Show solution",
        "hint": "Hint",
        "solved": "Solved",
        "shuffle": "Shuffle",
        "knew": "Knew it!",
        "repeat": "Repeat",
        "randomExercise": "Random exercise",
        "examSimulation": "Exam simulation",
        "startQuiz": "Start quiz",
        "startLearning": "Start learning",
        "suggest": "Suggest something!"
    },

    "flashcards": {
        "title": "Flashcards",
        "cards": "Cards",
        "knew": "Knew ✓",
        "repeat": "Again ✗",
        "clickToFlip": "Click to flip",
        "roundComplete": "Round complete!",
        "repeatWrong": "Repeat wrong ones",
        "newRound": "New round"
    },

    "quiz": {
        "title": "Quiz",
        "topic": "Topic",
        "count": "Count",
        "questions": "Questions",
        "allTopics": "All Topics",
        "score": "Score",
        "correct": "Correct!",
        "wrong": "Wrong. Correct is",
        "finished": "Quiz finished!",
        "excellent": "Excellent! You're ready!",
        "good": "Good job! A bit more practice!",
        "okay": "OK, but review topics again.",
        "needMore": "More study needed. Try flashcards!",
        "attempts": "attempts"
    },

    "exercises": {
        "title": "Exercise Bank",
        "topic": "Topic",
        "difficulty": "Difficulty",
        "all": "All",
        "easy": "Easy",
        "medium": "Medium",
        "hard": "Hard",
        "tasks": "Exercises",
        "solved": "Solved",
        "streak": "Streak",
        "noResults": "No exercises found.",
        "hintShown": "Hint shown!",
        "markedSolved": "Marked as solved!",
        "alreadySolved": "Already solved!",
        "solution": "Solution",
        "step": "Step",
        "result": "Result",
        "learningHelp": "Learning Help",
        "formulas": "Important formulas",
        "rules": "Rules",
        "mistakes": "Common mistakes",
        "related": "Related",
        "backToList": "Back to list",
        "nextExercise": "Next exercise"
    },

    "formulas": {
        "title": "Formula Collection",
        "search": "Search formulas...",
        "combinatorics": "Combinatorics & Sequences",
        "probability": "Probability",
        "relations": "Relations & Sets",
        "graphs": "Graph Theory",
        "linearAlgebra": "Linear Algebra",
        "optimization": "Optimization",
        "basics": "Basics",
        "induction": "Induction",
        "ia": "1. IA: Show base case for n=1",
        "iv": "2. IV: Assumption for n",
        "is": "3. IS: Show n → n+1",
        "bayes_title": "Bayes' Theorem",
        "equiv_title": "Equivalence Relation",
        "equiv_desc": "Reflexive + Symmetric + Transitive",
        "graphs_title": "Graph Theory",
        "handshake": "Handshaking Lemma",
        "cayley": "Cayley's Formula",
        "cayley_desc": "Number of labeled trees: n^(n-2)",
        "euler_tour": "Euler Tour",
        "euler_desc": "Exists ⇔ All nodes have even degree",
        "hall": "Hall's Marriage Theorem",
        "hall_desc": "∀S⊆A: |N(S)| ≥ |S|",
        "numerics_title": "Numerics & LinAlg",
        "cond": "Condition Number",
        "lu": "LU Decomposition",
        "cholesky": "Cholesky",
        "cholesky_spd": "SPD",
        "opt_title": "Optimization (KKT)",
        "lagrange_func": "Lagrange Function",
        "kkt_title": "KKT Conditions",
        "stat": "1️⃣ ∇L = 0 (Stationarity)",
        "primal": "2️⃣ g(x*) ≤ 0 (Primal feasibility)",
        "dual": "3️⃣ λ ≥ 0 (Dual feasibility)",
        "slack": "4️⃣ λ·g(x*) = 0 (Complementary slackness)",
        "mnemonic": "Mnemonic",
        "mnemonic_active": "If constraint active (g=0) → λ can be > 0",
        "mnemonic_inactive": "If constraint inactive (g<0) → λ MUST be 0",
        "factorial": "Factorial",
        "factorial_note": "0! = 1 (by definition)",
        "binomial": "Binomial Coefficient",
        "binomial_note": "Number of ways to choose k from n",
        "catalan_rec": "Catalan Numbers (Recursive)",
        "catalan_rec_note": "Counts combinatorial structures like parentheses",
        "catalan_closed": "Catalan Numbers (Closed)",
        "catalan_closed_note": "Closed form formula for Catalan numbers",
        "fibonacci": "Fibonacci Numbers",
        "fibonacci_note": "Fundamental sequence for algorithms",
        "fibonacci_ident": "Fibonacci Identity",
        "fibonacci_ident_note": "For m ≥ 2, n ≥ 1 (Proof by induction)",
        "regions": "Regions by n Lines",
        "regions_note": "Max number of regions in the plane",
        "stirling": "Stirling Approximation",
        "expected_val": "Expected Value (Discrete)",
        "expected_val_note": "Weighted sum of all values",
        "expected_shift": "Expected Value (Shift)",
        "expected_shift_note": "Profit = Payout - Stake",
        "binomial_dist": "Binomial Distribution",
        "binomial_dist_note": "n independent trials with success prob p",
        "conditional": "Conditional Probability",
        "conditional_note": "Probability of A given B",
        "bayes": "Bayes' Theorem",
        "bayes_note": "Reversal of conditional probability",
        "binomial_stats": "Binomial: E[X] and Var[X]",
        "inverse_relation": "Inverse Relation",
        "inverse_relation_note": "Reverses direction of all pairs",
        "equiv_relation": "Equivalence Relation",
        "equiv_relation_note": "→ Partition into equivalence classes",
        "order_relation": "Order Relation",
        "order_relation_note": "Partial order → Hasse diagram",
        "handshake_note": "Sum of all degrees = 2 × Number of edges",
        "tree_edges": "Tree: Edge Count",
        "tree_edges_note": "A tree with n nodes has n-1 edges",
        "tree_deg": "Tree Degree Sequence",
        "tree_deg_note": "Condition for degree sequence (dᵢ > 0)",
        "hall_note": "Condition for perfect matching (bipartite)",
        "euler": "Euler Path/Tour",
        "euler_note": "Euler tour ⟺ all degrees even",
        "pruefer": "Prüfer Code",
        "pruefer_note": "Deg(v) = Frequency in code + 1",
        "cayley_note": "#Trees with n nodes = n^(n-2)",
        "lu_note": "L = lower, U = upper triangular matrix",
        "cholesky_note": "For symmetric positive definite matrices",
        "col_norm": "Column Sum Norm",
        "col_norm_note": "Maximum of column sums",
        "row_norm": "Row Sum Norm",
        "row_norm_note": "Maximum of row sums",
        "cond_num": "Condition Number",
        "cond_num_note": "Large κ = ill-conditioned",
        "newton": "Newton Step",
        "newton_note": "Minimization with Hessian H",
        "steepest": "Steepest Descent",
        "steepest_note": "Gradient Descent with step size λ",
        "lagrange_func": "Lagrangian Function",
        "lagrange_note": "For equality constraints: h(x) = 0",
        "kkt_title": "KKT Conditions",
        "kkt_note": "Gradient, Feasibility, Slack",
        "convexity": "Strict Convexity",
        "convexity_note": "Guarantees global minimum",
        "hessian_pos_def": "∇²f(x) > 0 (positive definite)",
        "jensen": "Jensen's Inequality",
        "jensen_note": "For convex functions f",
        "simplex": "Simplex Tableau",
        "simplex_note": "Solving linear programs",
        "simplex_basis": "[c̄ | A | b] with basis variables",
        "dual_prog": "Dual Program",
        "dual_prog_note": "Swapped roles of objective and constraints",
        "fib_search": "Fibonacci Search",
        "fib_search_note": "Minimizing unimodal functions"
    },
    "havel_hakimi": {
        "title": "📊 Havel-Hakimi Trainer",
        "intro": "Check if a degree sequence is graphical. Execute the algorithm step by step!",
        "solved": "Solved",
        "current_seq": "Current Sequence:",
        "instruction_start": "Click 'New Sequence' to start",
        "btn_sort": "1. Sort ↓",
        "btn_reduce": "2. Reduce",
        "steps": "Steps:",
        "new_seq": "🎲 New Sequence",
        "hint_btn": "💡 Hint",
        "algo_ref": "Algorithm Reference",
        "ref_1": "<strong>Sort:</strong> Sort sequence descending",
        "ref_2": "<strong>Check:</strong> If max degree > remaining count → not graphical",
        "ref_3": "<strong>Reduce:</strong> Remove first element k, decrement next k elements by 1",
        "ref_4": "<strong>Repeat:</strong> Until all zeros (graphical) or negative (not graphical)",
        "step_sort": "Step 1: Sort sequence descending",
        "step_reduce": "Step 2: Reduce (remove first element, decrement next k)",
        "step_repeat": "Next: Sort and repeat",
        "res_too_large": "Degree {k} > remaining nodes ({count}). Not graphical!",
        "res_neg": "Negative degree created. Not graphical!",
        "res_zeros": "Only zeros left. ✅ Graphical!",
        "res_empty": "Empty sequence. ✅ Graphical!",
        "res_neg_val": "Negative value. ❌ Not graphical!",
        "expected": "Expected: {status}",
        "graphical": "Graphical",
        "not_graphical": "Not graphical"
    },
    "exam": {
        "title": "📝 Practice Mode",
        "progress_title": "🎯 Learning Progress",
        "no_date": "No date set",
        "your_exam": "Your Exam",
        "date_label": "Exam Date:",
        "duration_label": "Duration (min):",
        "cur_points": "Current Points:",
        "target_points": "Target Points:",
        "tips_title": "💡 Learning Strategy Tips",
        "tips_list": "<li>Start with topics you already understand → Build confidence</li><li>Work on weak areas with step-by-step solutions</li><li>Use flashcards for formulas and definitions</li><li>Take regular breaks (Pomodoro: 25 min work, 5 min break)</li>",
        "time_title": "⏱️ Time Management",
        "time_list": "<li><strong>First 5 min:</strong> Skim all tasks, plan order</li><li><strong>Safe tasks first:</strong> Collect points, reduce stress</li><li><strong>8-Minute Rule:</strong> If stuck, write partial answer and move on</li><li><strong>Last 10 min:</strong> Review all answers</li>",
        "actions_title": "⚡ Quick Access",
        "sim_title": "Simulations",
        "sim_btn": "⏱️ Start Exam Simulation",
        "sim_desc": "Simulates a real exam situation with timer.",
        "drill_title": "Topic Drill",
        "tools_title": "Tools",
        "tool_matrix": "🧮 Matrix Trainer",
        "tool_numerics": "🔢 Gauss/LU/Cholesky",
        "tool_flashcards": "🎴 Flashcards",
        "status": "<strong>Status:</strong> {cur} / {target} Points",
        "missing": "<strong>To go:</strong> {miss} Points",
        "reached": "🎉 Goal reached!",
        "tempo": "<strong>Pace:</strong> ~{rate} Points/Day to reach goal",
        "today": "Exam is today!",
        "over": "Exam over",
        "days_left": "{days} Days left"
    },
    "matrix": {
        "title": "🧮 Matrix Decompositions",
        "size": "Size:",
        "input_label": "Input Matrix A",
        "btn_calc": "🚀 Decompose",
        "btn_rand": "🎲 Random",
        "results_title": "Calculation Steps",
        "mode_lu": "LU Decomposition",
        "mode_cholesky": "Cholesky Decomposition",
        "info_lu": "<p><strong>LU Decomposition:</strong> A = L · U</p><ul><li><strong>L:</strong> Lower triangular matrix (diagonals = 1)</li><li><strong>U:</strong> Upper triangular matrix</li></ul>",
        "info_cholesky": "<p><strong>Cholesky Decomposition:</strong> A = L · Lᵀ (for sym. pos. def. matrices)</p><ul><li>More efficient than LU.</li><li>L is lower triangular.</li></ul>",
        "err_pivot": "Pivot element U[{k}][{k}] is 0. Decomposition impossible.",
        "err_sym": "Matrix is not symmetric!",
        "err_posdef": "Matrix is not positive definite!",
        "step_start": "Start: L = I, U = A",
        "step_elim": "Eliminate row {i}, column {j}:",
        "step_diag": "Calculate diagonal l_{{i},{i}}:",
        "step_calc": "Calculate l_{{i},{j}}:"
    },
    "exercises": {
        "title": "📚 Exercise Bank",
        "topic": "Topic:",
        "difficulty": "Difficulty:",
        "all": "All Topics",
        "easy": "Easy",
        "medium": "Medium",
        "hard": "Hard",
        "tasks": "Tasks",
        "solved": "Solved",
        "streak": "Streak",
        "backToList": "← Back to List",
        "nextExercise": "Next Exercise →",
        "noResults": "No exercises found.",
        "hintShown": "Hint shown!",
        "learningHelp": "📚 Learning Help",
        "formulas": "Formulas",
        "rules": "Rules of Thumb",
        "mistakes": "Common Mistakes",
        "related": "Related",
        "solution": "Solution",
        "step": "Step",
        "result": "Result",
        "markedSolved": "Exercise marked as solved! 🎉",
        "alreadySolved": "Already solved!"
    },
    "learnbox": {
        "induction": {
            "formulas": ["∑(i=1 to n) i = n(n+1)/2", "∑i² = n(n+1)(2n+1)/6", "n! = n·(n-1)!"],
            "rules": ["BC: Show for n=1 (or 0)", "IH: Assume for arbitrary n", "IS: Show n → n+1 using IH", "ALWAYS use IH in IS!"],
            "mistakes": ["Did not use IH", "IS backwards (n+1 → n)", "Forgot BC", "Strong Induction: start with multiple BCs"],
            "related": ["Recursion", "Fibonacci", "Sum Formulas"]
        },
        "probability": {
            "formulas": ["P(A|B) = P(A∩B)/P(B)", "P(A∪B) = P(A)+P(B)-P(A∩B)", "Bayes: P(A|B) = P(B|A)·P(A)/P(B)", "E[X] = n·p (Binomial)", "Var[X] = n·p·(1-p)"],
            "rules": ["Total Prob: P(A) = ∑P(A|Bᵢ)·P(Bᵢ)", "Independent: P(A∩B) = P(A)·P(B)", "Conditional: Update after info"],
            "mistakes": ["Confusing P(A|B) ≠ P(B|A)", "Addition Rule: Forgot intersection", "No replacement: Adjust denominator"],
            "related": ["Combinatorics", "Tree Diagrams", "Expectation"]
        },
        "relations": {
            "formulas": ["Reflexive: ∀x: (x,x)∈R", "Symmetric: (a,b)∈R ⇒ (b,a)∈R", "Transitive: (a,b),(b,c)∈R ⇒ (a,c)∈R", "Antisymmetric: (a,b),(b,a)∈R ⇒ a=b"],
            "rules": ["Equivalence = refl + sym + trans", "Order = refl + antisym + trans", "Partition ↔ Equivalence Relation"],
            "mistakes": ["Antisymmetry ≠ not symmetric", "Transitivity: Check ALL combinations", "Closure: Add, don't remove"],
            "related": ["Equivalence Classes", "Hasse Diagrams", "Functions"]
        },
        "graphs": {
            "formulas": ["Handshake: ∑deg = 2|E|", "Tree: |E| = n-1", "Euler Formula: n-|E|+f = 2 (planar)", "χ(Kₙ) = n"],
            "rules": ["Euler Tour: all degrees even", "Euler Path: exactly 0 or 2 odd", "Bipartite ⟺ no odd cycles", "Planar: no K₅ or K₃,₃ minor"],
            "mistakes": ["Degree = edges at node, not neighbors", "Check connectivity before Euler", "BFS: Queue, DFS: Stack"],
            "related": ["Adjacency Matrix", "Coloring", "Spanning Trees"]
        },
        "trees": {
            "formulas": ["Cayley: #Trees = n^(n-2)", "Degree in Prüfer = Frequency + 1", "n nodes → Code length n-2"],
            "rules": ["Prüfer→Tree: Leaf = not in remaining code", "Kruskal: sort, add if no cycle", "Prim: grow from start node"],
            "mistakes": ["Prüfer: Remove leaf with SMALLEST label", "MST: Not unique if equal weights", "Rooted tree: Check direction"],
            "related": ["Spanning Trees", "MST", "Binary Trees"]
        },
        "matching": {
            "formulas": ["Hall: |N(S)| ≥ |S| ∀S⊆A", "König: max Matching = min Vertex Cover (bipartite)", "Perfect Matching: n/2 edges"],
            "rules": ["Augmenting Path: free→free, alternating", "Gale-Shapley: Proposer-optimal", "Check Hall: ALL subsets"],
            "mistakes": ["Hall: Only necessary for perfect matching", "Matching ≠ Vertex Cover", "Stable: no blocking pairs"],
            "related": ["Bipartite Graphs", "Assignment Problem", "Stable Marriage"]
        },
        "numerics": {
            "formulas": ["det(A) = ad-bc (2×2)", "A⁻¹ = 1/det · [[d,-b],[-c,a]]", "κ(A) = ||A||·||A⁻¹||", "Rank + dim(Kernel) = n"],
            "rules": ["LU: Store Gauss steps in L", "Cholesky: A symmetric + pos. def.", "Eigenvalues triangular = Diagonal"],
            "mistakes": ["Forgot pivoting → Division by 0", "Large κ = Isll-conditioned", "det(AB) = det(A)·det(B), not sum"],
            "related": ["Gauss", "Eigenvalues", "Condition Number"]
        },
        "optimization": {
            "formulas": ["L = f + λg (Lagrange)", "∇L = 0 (Stationarity)", "μᵢ ≥ 0, gᵢ ≤ 0, μᵢgᵢ = 0 (KKT)"],
            "rules": ["Equality: λ ∈ ℝ arbitrary", "Inequality: μ ≥ 0", "Complementarity: active ⟺ μ > 0 possible"],
            "mistakes": ["Signs: min vs max", "Check Constraint Qualification", "Check all KKT cases"],
            "related": ["Lagrange", "Convexity", "Duality"]
        }
    },
    "app": {
        "reset_warning": "⚠️ Really reset EVERYTHING?",
        "reset_details": "This will permanently delete simple all progress.",
        "factorial_neg": "Please enter a non-negative number",
        "factorial_max": "Too large! Maximum is 170",
        "binom_neg": "Please enter non-negative numbers",
        "binom_zero": "k > n, therefore result is 0",
        "binom_ways": "{count} ways to choose {k} from {n} elements"
    },
    "graphen": {
        "error_no_graph": "Please create a graph first!",
        "bfs_title": "=== BFS (Breadth First Search) ===",
        "start_node": "Start Node: {node}",
        "visiting": "Visiting: {node}",
        "queue": "Queue: [{q}]",
        "add_to_queue": "→ Add {node} to Queue",
        "bfs_finished": "=== BFS Completed ===",
        "order": "Order: {order}",
        "dfs_title": "=== DFS (Depth First Search) ===",
        "go_to": "→ Go to {node}",
        "back_to": "← Back to {node}",
        "dfs_finished": "=== DFS Completed ===",
        "euler_title": "=== Euler Tour Check ===",
        "degrees": "Node Degrees:",
        "deg_info": "{node}: Degree {deg} {status}",
        "odd": "(odd!)",
        "even": "(even)",
        "euler_tour_yes": "✅ Euler Tour exists!",
        "all_even": "All nodes have even degree.",
        "euler_path_yes": "✅ Euler Path exists!",
        "odd_count": "{count} nodes with odd degree.",
        "euler_path_desc": "(Start and end at odd nodes)",
        "euler_no": "❌ No Euler Tour possible!",
        "euler_no_desc": "(Must be 0 or 2)",
        "node_created": "Node {label} created",
        "edge_added": "Edge {n1} - {n2} added",
        "reset": "Graph reset."
    },

    "settings": {
        "title": "Settings",
        "appearance": "🎨 Appearance",
        "display": "Display",
        "theme": "Theme",
        "themeDesc": "Switch between Dark and Light Mode",
        "dark": "Dark",
        "light": "Light",
        "system": "System",
        "fontSize": "Font Size",
        "fontSizeDesc": "Adjust text size",
        "normal": "Normal",
        "large": "Large",
        "larger": "Very Large",
        "small": "Small",
        "language": "Language",
        "languageDesc": "Choose your preferred language",
        "progress": "📊 Progress",
        "data": "Data",
        "export": "Export",
        "exportDesc": "Save your progress as a file",
        "import": "Import",
        "importDesc": "Load a saved progress",
        "resetProgress": "Reset Progress",
        "resetAll": "Reset All",
        "resetAllDesc": "Deletes ALL saved data",
        "resetWarning": "⚠️ Really reset EVERYTHING?",
        "resetDetails": "This will delete all solved exercises and your streak. This cannot be undone!",
        "allReset": "Everything reset!",
        "about": "ℹ️ About",
        "aboutDesc": "Created for Algorithmic Mathematics exam preparation",
        "aboutFeatures": "Features: Quiz, Flashcards, KKT-Trainer, Animations",
        "learned": "learned",
        "noData": "No data",
        "resetKKTConfirm": "Really delete KKT Trainer progress?",
        "resetFCConfirm": "Really delete Flashcard progress?",
        "resetAllConfirm": "⚠️ Really delete ALL data?\n\nThis cannot be undone!",
        "resetKKT": "KKT progress deleted",
        "resetFC": "Flashcard progress deleted"
    },

    "toasts": {
        "exerciseDone": "Exercise completed! 🎉",
        "topicDone": "Topic completed! 🎯",
        "cardsShuffle": "Cards shuffled! 🔀",
        "roundComplete": "Round complete! 🎉",
        "noMoreHints": "No more hints!",
        "noWrongCards": "No wrong cards!",
        "quizComplete": "Quiz completed",
        "simulationEnd": "Simulation ended!",
        "sectionNotAvailable": "Section not available",
        "noExercisesFilter": "No exercises matching these filters!",
        "themeDark": "Dark 🌙",
        "themeLight": "Light ☀️",
        "backupCreated": "Backup created!",
        "dataImported": "Data imported!"
    },

    "common": {
        "loading": "Loading...",
        "error": "Error",
        "success": "Success",
        "info": "Info",
        "warning": "Warning",
        "yes": "Yes",
        "no": "No",
        "or": "or"
    }
};
