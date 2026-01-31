/* =====================================================
   AlgoMath Studio - German Translations
   ===================================================== */

window.AlgoMathTranslations = window.AlgoMathTranslations || {};
window.AlgoMathTranslations.de = {
    "meta": {
        "language": "Deutsch",
        "code": "de",
        "flag": "🇩🇪"
    },

    "nav": {
        "dashboard": "Dashboard",
        "discreteMath": "Diskrete Mathe",
        "numerics": "Numerik",
        "optimization": "Optimierung",
        "exercises": "Übungen",
        "flashcards": "Karten",
        "quiz": "Quiz",
        "kktTrainer": "KKT Trainer",
        "formulas": "Formeln",
        "havelHakimi": "Havel-Hakimi",
        "mindmap": "Mindmap",
        "settings": "Einstellungen"
    },

    "hero": {
        "title": "Algorithmische",
        "title2": "Mathematik",
        "subtitle": "Interaktive Lernplattform für Informatik & Mathematik",
        "description": "Interaktive Übungen, Visualisierungen und Schritt-für-Schritt Lösungen für deine Klausurvorbereitung."
    },

    "stats": {
        "topics": "Themen",
        "exercises": "Übungen",
        "streak": "Tage Streak"
    },

    "sections": {
        "learningAreas": "Lernbereiche",
        "allCards": "Alle Karten"
    },

    "cards": {
        "discreteMath": {
            "title": "Diskrete Mathematik",
            "description": "Graphentheorie, Kombinatorik, Beweismethoden"
        },
        "numerics": {
            "title": "Numerik",
            "description": "Gauß, LU-Zerlegung, Cholesky, Kondition"
        },
        "optimization": {
            "title": "Optimierung",
            "description": "KKT-Bedingungen & Lagrange-Multiplikatoren"
        },
        "exercises": {
            "title": "Aufgabenbank",
            "description": "Klausuraufgaben mit Lösungen"
        },
        "flashcards": {
            "title": "Karteikarten",
            "description": "Formeln & Regeln flippen"
        },
        "quiz": {
            "title": "Quiz",
            "description": "Multiple Choice testen"
        },
        "interactiveSimulations": {
            "title": "Interaktive Simulationen",
            "description": "Algorithmen Schritt-für-Schritt"
        },
        "mediaLibrary": {
            "title": "Mediathek",
            "description": "Video-Tutorials & Animationen"
        },
        "kktTrainer": {
            "title": "KKT Trainer",
            "description": "Interaktives KKT-Bedingungen Quiz"
        },
        "formulas": {
            "title": "Formelsammlung",
            "description": "Alle wichtigen Formeln auf einen Blick"
        },
        "havelHakimi": {
            "title": "Havel-Hakimi",
            "description": "Graphische Sequenzen prüfen"
        },
        "mindmap": {
            "title": "Mindmap",
            "description": "Themenübersicht visuell erkunden"
        },
        "matrixTrainer": {
            "title": "Matrix Trainer",
            "description": "LU/R, Cholesky, Determinante"
        },
        "trainingMode": {
            "title": "Übungsmodus",
            "description": "Training + Simulations + Tools"
        },
        "settings": {
            "title": "Einstellungen",
            "description": "Theme, Schriftgröße, Zurücksetzen"
        },
        "progress": {
            "completed": "abgeschlossen",
            "available": "Immer verfügbar",
            "tags": {
                "graphs": "Graphen",
                "bfs_dfs": "BFS/DFS",
                "trees": "Bäume",
                "euler": "Euler",
                "gauss": "Gauß",
                "lu": "LU",
                "cholesky": "Cholesky",
                "error": "Fehler",
                "kkt": "KKT",
                "lagrange": "Lagrange",
                "constraints": "NBs",
                "quick": "Schnellzugriff",
                "print": "Druckbar"
            }
        }
    },

    "modules": {
        "combinatorics": {
            "title": "Kombinatorik",
            "subtitle": "Fakultäten & Binomialkoeffizienten",
            "factorial_btn": "n! berechnen",
            "calculate": "Berechnen",
            "ready": "Bereit"
        },
        "graphs": {
            "title": "Graphentheorie",
            "status": "Interaktiv",
            "btn_reset": "Reset",
            "btn_bfs": "BFS starten",
            "btn_dfs": "DFS starten",
            "btn_euler": "Eulertour",
            "hint": "Klicke auf die Leinwand um Knoten zu erstellen. Shift+Klick auf zwei Knoten um eine Kante zu erstellen."
        },
        "numerics": {
            "title": "Numerik & Lineare Algebra",
            "gauss": {
                "title": "Gauß-Algorithmus",
                "status": "Schritt-für-Schritt",
                "input_desc": "Matrix eingeben (Zeilen durch ; trennen, Elemente durch Leerzeichen)",
                "btn_start": "Gauß-Elimination starten",
                "placeholder": "1 2 3 4\n5 6 7 8\n9 10 11 12",
                "error_empty": "Bitte eine Matrix eingeben!",
                "start_matrix": "Ausgangsmatrix",
                "swap_rows": "Z{r1} ↔ Z{r2}",
                "row_op": "Z{r1} -= {f} × Z{r2}",
                "finished": "✅ Zeilenstufenform",
                "done": "Gauß-Elimination fertig! 🎉"
            },
            "lu": {
                "title": "LU-Zerlegung",
                "status": "Visualisierung",
                "input_desc": "Quadratische Matrix eingeben",
                "btn_start": "LU-Zerlegung berechnen",
                "placeholder": "2 1 1\n4 3 3\n8 7 9",
                "error_square": "Quadratische Matrix erforderlich!",
                "singular_warning": "⚠️ Matrix ist singulär oder nahezu singulär! (Null auf Diagonale)",
                "impossible": "⚠️ LU-Zerlegung nicht möglich",
                "singular_desc": "Matrix ist singulär (Determinante = 0).",
                "pivot_hint": "📋 Hinweis: Pivotisierung wurde verwendet",
                "pivot_desc": "Es gilt: <strong>PA = LU</strong> (nicht A = LU)",
                "perm_order": "Permutationsreihenfolge: [{order}]",
                "success": "✅ A = LU",
                "no_pivot": "Keine Pivotisierung notwendig.",
                "finished": "LU-Zerlegung fertig! 🎉",
                "l_matrix": "L (untere Dreiecksmatrix)",
                "u_matrix": "U (obere Dreiecksmatrix)"
            },
            "cholesky": {
                "title": "Cholesky-Zerlegung",
                "status": "Für pos. def. Matrizen",
                "input_desc": "Symmetrische positiv definite Matrix",
                "btn_start": "Cholesky berechnen",
                "placeholder": "4 12 -16\n12 37 -43\n-16 -43 98",
                "not_symmetric": "❌ Matrix ist nicht symmetrisch",
                "sym_required": "Cholesky-Zerlegung erfordert eine <strong>symmetrische</strong> Matrix.",
                "not_pd": "❌ Matrix ist nicht positiv definit",
                "pd_fail": "Bei Position ({i}, {j}) ist der Wert unter der Wurzel ≤ 0.",
                "pd_desc": "<strong>Positiv definit bedeutet:</strong>",
                "pd_rules": "<li>Alle Eigenwerte sind positiv</li><li>xᵀAx > 0 für alle x ≠ 0</li><li>Alle Hauptminoren sind positiv</li>",
                "success": "✅ A = L · Lᵀ",
                "finished": "Cholesky-Zerlegung fertig! ✅"
            }
        },
        "optimization": {
            "title": "Optimierung",
            "status": "Optional",
            "exam_focus": "Prüfungsfokus",
            "exam_tip": "Erst die sicheren Punkte aus A1–A7 holen. KKT lohnt sich nur, wenn du noch Zeit übrig hast.",
            "btn_open": "KKT Trainer öffnen"
        },
        "animations": {
            "pruefer": {
                "title": "Prüfer-Code",
                "desc": "Baum ➜ Prüfer-Code Codierung",
                "info_start": "Drücke Start um zu beginnen",
                "start_step": "Start: Suche Blatt mit kleinster Nummer",
                "select_leaf": "Wähle Blatt {leaf} (kleinste ID)",
                "remove_leaf": "Entferne {leaf}, schreibe Nachbar {neighbor} auf",
                "finished": "Fertig! Restknoten bilden letzte Kante"
            },
            "kruskal": {
                "title": "Kruskal MST",
                "desc": "Minimaler Spannbaum (Greedy)",
                "info_start": "Kanten werden sortiert...",
                "sort_step": "Kanten nach Gewicht sortiert: {edges}",
                "check_edge": "Prüfe Kante {u}-{v} (Gewicht {w})",
                "add_edge": "Kein Kreis! Kante {u}-{v} hinzugefügt.",
                "reject_edge": "Kreis erkannt! Kante {u}-{v} verworfen.",
                "finished": "MST fertig mit Gewicht {weight}"
            },
            "search": {
                "title": "BFS & DFS",
                "desc": "Graph Durchmusterung",
                "info_start": "Startknoten wählen...",
                "start_step": "Start bei Knoten {node}. {struct} initialisiert.",
                "visit": "Besuche Knoten {node}.",
                "add_neighbors": "Füge Nachbarn {neighbors} zu {struct} hinzu.",
                "finished": "Fertig! Alle erreichbaren Knoten besucht."
            },
            "dijkstra": {
                "title": "Dijkstra",
                "desc": "Kürzeste Wege von A",
                "info_start": "Startknoten: A",
                "start_step": "Start bei A. Initialisiere Dist-Array.",
                "select_node": "Wähle {node} (kleinste Distanz {dist}).",
                "relax": "Relaxiere {v}: {distU} + {w} = {newDist} < {distV}. Update!",
                "finished": "Fertig! Alle kürzesten Wege gefunden."
            }
        }
    },

    "tags": {
        "induction": "Induktion",
        "probability": "Wahrscheinlichkeit",
        "relations": "Relationen",
        "graphs": "Graphen",
        "trees": "Bäume",
        "matching": "Matching",
        "numerics": "Numerik",
        "optimization": "Optimierung",
        "allTopics": "Alle Themen"
    },

    "training": {
        "title": "Übungsmodus",
        "yourExam": "Deine Prüfung",
        "examLevel": "Prüfungsniveau",
        "duration": "Dauer (Min)",
        "targetPoints": "Zielpunkte",
        "status": "Status",
        "pointsNeeded": "Noch zu erreichen",
        "points": "Punkte",
        "strategyTips": "Lernstrategie-Tipps",
        "timeManagement": "Zeiteinteilung in der Prüfung",
        "quickAccess": "Schnellzugriff",
        "startSimulation": "Prüfungssimulation starten",
        "simulations": "Simulationen",
        "tools": "Werkzeuge"
    },

    "buttons": {
        "back": "← Zurück",
        "next": "Weiter →",
        "start": "Starten",
        "stop": "Stoppen",
        "reset": "Zurücksetzen",
        "save": "Speichern",
        "cancel": "Abbrechen",
        "showSolution": "Lösung zeigen",
        "hint": "Hinweis",
        "solved": "Gelöst",
        "shuffle": "Mischen",
        "knew": "Gewusst!",
        "repeat": "Nochmal lernen",
        "randomExercise": "Zufällige Aufgabe",
        "examSimulation": "Klausur-Simulation",
        "startQuiz": "Quiz starten",
        "startLearning": "Lernen starten",
        "suggest": "Schlag mir was vor!"
    },

    "flashcards": {
        "title": "Karteikarten",
        "cards": "Karten",
        "knew": "Gewusst ✓",
        "repeat": "Nochmal ✗",
        "clickToFlip": "Klicken zum Umdrehen",
        "roundComplete": "Runde geschafft!",
        "repeatWrong": "Falsche wiederholen",
        "newRound": "Neue Runde"
    },

    "quiz": {
        "title": "Quiz",
        "topic": "Thema",
        "count": "Anzahl",
        "questions": "Fragen",
        "allTopics": "Alle Themen",
        "score": "Score",
        "correct": "Richtig!",
        "wrong": "Falsch. Richtig wäre",
        "finished": "Quiz beendet!",
        "excellent": "Ausgezeichnet! Du bist bereit!",
        "good": "Gut gemacht! Noch ein bisschen üben!",
        "okay": "OK, aber wiederhole die Themen nochmal.",
        "needMore": "Mehr lernen nötig. Versuch es mit den Karteikarten!",
        "attempts": "versucht"
    },

    "exercises": {
        "title": "Aufgabenbank",
        "topic": "Thema",
        "difficulty": "Schwierigkeit",
        "all": "Alle",
        "easy": "Leicht",
        "medium": "Mittel",
        "hard": "Schwer",
        "tasks": "Aufgaben",
        "solved": "Gelöst",
        "streak": "Streak",
        "noResults": "Keine Aufgaben gefunden.",
        "hintShown": "Hinweis angezeigt!",
        "markedSolved": "Aufgabe als gelöst markiert!",
        "alreadySolved": "Bereits gelöst!",
        "solution": "Lösung",
        "step": "Schritt",
        "result": "Ergebnis",
        "learningHelp": "Lernhilfe",
        "formulas": "Wichtige Formeln",
        "rules": "Merkregeln",
        "mistakes": "Typische Fehler",
        "related": "Verwandt",
        "backToList": "Zurück zur Liste",
        "nextExercise": "Nächste Aufgabe"
    },

    "formulas": {
        "title": "Formelsammlung",
        "search": "Formel suchen...",
        "combinatorics": "Kombinatorik & Sequenzen",
        "probability": "Wahrscheinlichkeit",
        "relations": "Relationen & Mengen",
        "graphs": "Graphentheorie",
        "linearAlgebra": "Lineare Algebra",
        "optimization": "Optimierung",
        "basics": "Basics",
        "induction": "Vollständige Induktion",
        "ia": "1. IA: Zeige Aussage für n=1",
        "iv": "2. IV: Annahme für n",
        "is": "3. IS: Zeige n → n+1",
        "bayes_title": "Satz von Bayes",
        "equiv_title": "Äquivalenzrelation",
        "equiv_desc": "Reflexiv + Symmetrisch + Transitiv",
        "graphs_title": "Graphentheorie",
        "handshake": "Handschlaglemma",
        "cayley": "Cayley-Formel",
        "cayley_desc": "Anzahl markierter Bäume: n^(n-2)",
        "euler_tour": "Euler-Tour",
        "euler_desc": "Existiert ⇔ Alle Knoten gerader Grad",
        "hall": "Satz von Hall",
        "hall_desc": "∀S⊆A: |N(S)| ≥ |S|",
        "numerics_title": "Numerik & LinAlg",
        "cond": "Konditionszahl",
        "lu": "LU-Zerlegung",
        "cholesky": "Cholesky",
        "cholesky_spd": "SPD",
        "opt_title": "Optimierung (KKT)",
        "lagrange_func": "Lagrange-Funktion",
        "kkt_title": "KKT-Bedingungen",
        "stat": "1️⃣ ∇L = 0 (Stationarität)",
        "primal": "2️⃣ g(x*) ≤ 0 (Primal zulässig)",
        "dual": "3️⃣ λ ≥ 0 (Dual zulässig)",
        "slack": "4️⃣ λ·g(x*) = 0 (Schlupf)",
        "mnemonic": "Merksatz",
        "mnemonic_active": "Wenn NB aktiv (g=0) → λ kann > 0 sein",
        "mnemonic_inactive": "Wenn NB inaktiv (g<0) → λ MUSS=0 sein",
        "factorial": "Fakultät",
        "factorial_note": "0! = 1 (per Definition)",
        "binomial": "Binomialkoeffizient",
        "binomial_note": "Anzahl Möglichkeiten, k aus n zu wählen",
        "catalan_rec": "Catalan-Zahlen (rekursiv)",
        "catalan_rec_note": "Zählt kombinatorische Strukturen wie Klammerungen",
        "catalan_closed": "Catalan-Zahlen (geschlossen)",
        "catalan_closed_note": "Geschlossene Form der Catalan-Zahlen",
        "fibonacci": "Fibonacci-Zahlen",
        "fibonacci_note": "Fundamentale Sequenz für Algorithmen",
        "fibonacci_ident": "Fibonacci-Identität",
        "fibonacci_ident_note": "Für m ≥ 2, n ≥ 1 (Beweis durch Induktion)",
        "regions": "Regionen durch n Geraden",
        "regions_note": "Max. Anzahl Gebiete in der Ebene",
        "stirling": "Stirling-Approximation",
        "expected_val": "Erwartungswert (diskret)",
        "expected_val_note": "Gewichtete Summe aller Werte",
        "expected_shift": "Erwartungswert (Verschiebung)",
        "expected_shift_note": "Gewinn = Auszahlung - Einsatz",
        "binomial_dist": "Binomialverteilung",
        "binomial_dist_note": "n unabhängige Versuche mit Erfolgswahrscheinlichkeit p",
        "conditional": "Bedingte Wahrscheinlichkeit",
        "conditional_note": "Wahrscheinlichkeit von A gegeben B",
        "bayes": "Satz von Bayes",
        "bayes_note": "Umkehrung der bedingten Wahrscheinlichkeit",
        "binomial_stats": "Binomial: E[X] und Var[X]",
        "inverse_relation": "Umgekehrte Relation",
        "inverse_relation_note": "Vertauscht die Richtung aller Paare",
        "equiv_relation": "Äquivalenzrelation",
        "equiv_relation_note": "→ Partition in Äquivalenzklassen",
        "order_relation": "Ordnungsrelation",
        "order_relation_note": "Halbordnung → Hasse-Diagramm",
        "handshake_note": "Summe aller Grade = 2 × Anzahl Kanten",
        "tree_edges": "Baum: Kantenanzahl",
        "tree_edges_note": "Ein Baum mit n Knoten hat n-1 Kanten",
        "tree_deg": "Gradfolge eines Baums",
        "tree_deg_note": "Bedingung für Gradsequenz (dᵢ > 0)",
        "hall_note": "Bedingung für perfektes Matching (bipartit)",
        "euler": "Eulerweg/-tour",
        "euler_note": "Eulertour ⟺ alle Grade gerade",
        "pruefer": "Prüfer-Code",
        "pruefer_note": "Grad(v) = Häufigkeit im Code + 1",
        "cayley_note": "#Bäume mit n Knoten = n^(n-2)",
        "lu_note": "L = untere, U = obere Dreiecksmatrix",
        "cholesky_note": "Für symmetrische positiv definite Matrizen",
        "col_norm": "Spaltensummennorm",
        "col_norm_note": "Maximum der Spaltensummen",
        "row_norm": "Zeilensummennorm",
        "row_norm_note": "Maximum der Zeilensummen",
        "cond_num": "Konditionszahl",
        "cond_num_note": "κ groß = schlecht konditioniert",
        "newton": "Newton-Schritt",
        "newton_note": "Minimierung mit Hesse-Matrix H",
        "steepest": "Steilster Abstieg",
        "steepest_note": "Gradient Descent mit Schrittweite λ",
        "lagrange_func": "Lagrange-Funktion",
        "lagrange_note": "Für Gleichungs-NB: h(x) = 0",
        "kkt_title": "KKT-Bedingungen",
        "kkt_note": "Ableitung, Zulässigkeit, Schlupf",
        "convexity": "Strenge Konvexität",
        "convexity_note": "Garantiert globales Minimum",
        "hessian_pos_def": "∇²f(x) > 0 (positiv definit)",
        "jensen": "Jensen'sche Ungleichung",
        "jensen_note": "Für konvexe Funktionen f",
        "simplex": "Simplex-Tableau",
        "simplex_note": "Lösung linearer Programme",
        "simplex_basis": "[c̄ | A | b] mit Basisvariablen",
        "dual_prog": "Duales Programm",
        "dual_prog_note": "Vertauschte Rollen von Ziel und NBs",
        "fib_search": "Fibonacci-Suche",
        "fib_search_note": "Minimierung unimodaler Funktionen"
    },
    "havel_hakimi": {
        "title": "📊 Havel-Hakimi Trainer",
        "intro": "Prüfe, ob eine Gradfolge graphisch ist. Führe den Algorithmus Schritt für Schritt aus!",
        "solved": "Gelöst",
        "current_seq": "Aktuelle Sequenz:",
        "instruction_start": "Klicke 'Neue Sequenz' um zu starten",
        "btn_sort": "1. Sortieren ↓",
        "btn_reduce": "2. Reduzieren",
        "steps": "Schritte:",
        "new_seq": "🎲 Neue Sequenz",
        "hint_btn": "💡 Hinweis",
        "algo_ref": "Algorithmus-Referenz",
        "ref_1": "<strong>Sortieren:</strong> Sequenz absteigend sortieren",
        "ref_2": "<strong>Prüfen:</strong> Wenn größter Grad > Anzahl übrige → nicht graphisch",
        "ref_3": "<strong>Reduzieren:</strong> Erstes Element k entfernen, nächste k Elemente um 1 verringern",
        "ref_4": "<strong>Wiederholen:</strong> Bis nur Nullen (graphisch) oder negativ (nicht graphisch)",
        "step_sort": "Schritt 1: Sortiere die Sequenz absteigend",
        "step_reduce": "Schritt 2: Reduziere (entferne erstes Element, verringere nächste k)",
        "step_repeat": "Weiter: Sortieren und wiederholen",
        "res_too_large": "Grad {k} > übrige Knoten ({count}). Nicht graphisch!",
        "res_neg": "Negativer Grad entstanden. Nicht graphisch!",
        "res_zeros": "Nur Nullen übrig. ✅ Graphisch!",
        "res_empty": "Leere Sequenz. ✅ Graphisch!",
        "res_neg_val": "Negativer Wert. ❌ Nicht graphisch!",
        "expected": "Erwartet: {status}",
        "graphical": "Graphisch",
        "not_graphical": "Nicht graphisch"
    },
    "exam": {
        "title": "📝 Übungsmodus",
        "progress_title": "🎯 Lernfortschritt",
        "no_date": "Kein Datum gesetzt",
        "your_exam": "Deine Prüfung",
        "date_label": "Prüfungsdatum:",
        "duration_label": "Dauer (min):",
        "cur_points": "Aktuelle Punkte:",
        "target_points": "Zielpunkte:",
        "tips_title": "💡 Lernstrategie-Tipps",
        "tips_list": "<li>Beginne mit Themen, die du bereits verstehst → Selbstvertrauen aufbauen</li><li>Arbeite an schwachen Bereichen mit den Schritt-für-Schritt Lösungen</li><li>Nutze die Karteikarten für Formeln und Definitionen</li><li>Mache regelmäßige Pausen (Pomodoro: 25 min Arbeit, 5 min Pause)</li>",
        "time_title": "⏱️ Zeiteinteilung in der Prüfung",
        "time_list": "<li><strong>Erste 5 min:</strong> Alle Aufgaben überfliegen, Reihenfolge planen</li><li><strong>Sichere Aufgaben zuerst:</strong> Punkte sammeln, Stress reduzieren</li><li><strong>8-Minuten-Regel:</strong> Wenn du bei einer Aufgabe nicht weiterkommst, Teilantwort hinschreiben und zur nächsten</li><li><strong>Letzte 10 min:</strong> Alle Antworten nochmal durchlesen</li>",
        "actions_title": "⚡ Schnellzugriff",
        "sim_title": "Simulationen",
        "sim_btn": "⏱️ Prüfungssimulation starten",
        "sim_desc": "Simuliert eine echte Prüfungssituation mit Timer.",
        "drill_title": "Themen-Training",
        "tools_title": "Werkzeuge",
        "tool_matrix": "🧮 Matrix Trainer",
        "tool_numerics": "🔢 Gauß/LU/Cholesky",
        "tool_flashcards": "🎴 Karteikarten",
        "status": "<strong>Status:</strong> {cur} / {target} Punkte",
        "missing": "<strong>Noch zu erreichen:</strong> {miss} Punkte",
        "reached": "🎉 Ziel erreicht!",
        "tempo": "<strong>Tempo:</strong> ~{rate} Punkte/Tag um Ziel zu erreichen",
        "today": "Heute ist Prüfung!",
        "over": "Prüfung vorbei",
        "days_left": "Noch {days} Tage"
    },
    "matrix": {
        "title": "🧮 Matrix Zerlegungen",
        "size": "Größe:",
        "input_label": "Eingabe Matrix A",
        "btn_calc": "🚀 Zerlegen",
        "btn_rand": "🎲 Zufall",
        "results_title": "Rechenschritte",
        "mode_lu": "LU-Zerlegung (LR-Zerlegung)",
        "mode_cholesky": "Cholesky-Zerlegung",
        "info_lu": "<p><strong>LU-Zerlegung:</strong> A = L · U</p><ul><li><strong>L:</strong> Untere Dreiecksmatrix (1 auf Diagonale)</li><li><strong>U:</strong> Obere Dreiecksmatrix</li></ul>",
        "info_cholesky": "<p><strong>Cholesky-Zerlegung:</strong> A = L · Lᵀ (für sym. pos. def. Matrizen)</p><ul><li>Effizienter als LU.</li><li>L ist untere Dreiecksmatrix.</li></ul>",
        "err_pivot": "Pivot-Element U[{k}][{k}] ist 0. Zerlegung nicht möglich.",
        "err_sym": "Matrix ist nicht symmetrisch!",
        "err_posdef": "Matrix ist nicht positiv definit!",
        "step_start": "Start: L = I, U = A",
        "step_elim": "Eliminiere Zeile {i}, Spalte {j}:",
        "step_diag": "Berechne Diagonale l_{{i},{i}}:",
        "step_calc": "Berechne l_{{i},{j}}:"
    },
    "exercises": {
        "title": "📚 Aufgabenbank",
        "topic": "Thema:",
        "difficulty": "Schwierigkeit:",
        "all": "Alle Themen",
        "easy": "Leicht",
        "medium": "Mittel",
        "hard": "Schwer",
        "tasks": "Aufgaben",
        "solved": "Gelöst",
        "streak": "Streak",
        "backToList": "← Zurück zur Liste",
        "nextExercise": "Nächste Aufgabe →",
        "noResults": "Keine Aufgaben gefunden.",
        "hintShown": "Hinweis angezeigt!",
        "learningHelp": "📚 Lernhilfe",
        "formulas": "Formeln",
        "rules": "Merkregeln",
        "mistakes": "Typische Fehler",
        "related": "Verwandt",
        "solution": "Lösung",
        "step": "Schritt",
        "result": "Ergebnis",
        "markedSolved": "Aufgabe als gelöst markiert! 🎉",
        "alreadySolved": "Bereits gelöst!"
    },
    "learnbox": {
        "induction": {
            "formulas": ["∑(i=1 bis n) i = n(n+1)/2", "∑i² = n(n+1)(2n+1)/6", "n! = n·(n-1)!"],
            "rules": ["IA: Behauptung für n=1 (oder 0) zeigen", "IV: Annahme für beliebiges n", "IS: Zeige n → n+1 mit Hilfe der IV", "IV IMMER im IS verwenden!"],
            "mistakes": ["IV nicht verwendet", "IS falsch herum (n+1 → n)", "IA vergessen", "Starke Induktion: mehrere Vorgänger nötig"],
            "related": ["Rekursion", "Fibonacci", "Summenformeln"]
        },
        "probability": {
            "formulas": ["P(A|B) = P(A∩B)/P(B)", "P(A∪B) = P(A)+P(B)-P(A∩B)", "Bayes: P(A|B) = P(B|A)·P(A)/P(B)", "E[X] = n·p (Binomial)", "Var[X] = n·p·(1-p)"],
            "rules": ["Totale Wsk: P(A) = ∑P(A|Bᵢ)·P(Bᵢ)", "Unabhängig: P(A∩B) = P(A)·P(B)", "Bedingt: Nach Information updaten"],
            "mistakes": ["P(A|B) ≠ P(B|A) verwechselt", "Additionssatz: Schnittmenge vergessen", "Ziehen ohne Zurücklegen: Nenner anpassen"],
            "related": ["Kombinatorik", "Baumdiagramme", "Erwartungswert"]
        },
        "relations": {
            "formulas": ["Reflexiv: ∀x: (x,x)∈R", "Symmetrisch: (a,b)∈R ⇒ (b,a)∈R", "Transitiv: (a,b),(b,c)∈R ⇒ (a,c)∈R", "Antisymmetrisch: (a,b),(b,a)∈R ⇒ a=b"],
            "rules": ["Äquivalenz = reflexiv + symmetrisch + transitiv", "Ordnung = reflexiv + antisymmetrisch + transitiv", "Partition ↔ Äquivalenzrelation"],
            "mistakes": ["Antisymmetrie ≠ nicht symmetrisch", "Transitivität: ALLE Kombinationen prüfen", "Abschluss: Hinzufügen, nicht wegnehmen"],
            "related": ["Äquivalenzklassen", "Hasse-Diagramme", "Funktionen"]
        },
        "graphs": {
            "formulas": ["Handschlag: ∑deg = 2|E|", "Baum: |E| = n-1", "Euler-Formel: n-|E|+f = 2 (planar)", "χ(Kₙ) = n"],
            "rules": ["Eulertour: alle Grade gerade", "Eulerweg: genau 0 oder 2 ungerade", "Bipartit ⟺ keine ungeraden Kreise", "Planar: kein K₅ oder K₃,₃ als Minor"],
            "mistakes": ["Grad = Anzahl Kanten am Knoten, nicht Nachbarn", "Zusammenhang vor Euler prüfen", "BFS: Queue, DFS: Stack"],
            "related": ["Adjazenzmatrix", "Färbung", "Spannbäume"]
        },
        "trees": {
            "formulas": ["Cayley: #Bäume = n^(n-2)", "Grad im Prüfer = Häufigkeit + 1", "n Knoten → Code-Länge n-2"],
            "rules": ["Prüfer→Baum: Blatt = nicht im Rest-Code", "Kruskal: sortieren, hinzu wenn kein Kreis", "Prim: vom Startknoten wachsen"],
            "mistakes": ["Prüfer: Blatt mit KLEINSTEM Label entfernen", "MST: Bei gleichen Gewichten nicht eindeutig", "Wurzelbaum: Richtung beachten"],
            "related": ["Spannbäume", "MST", "Binärbäume"]
        },
        "matching": {
            "formulas": ["Hall: |N(S)| ≥ |S| ∀S⊆A", "König: max Matching = min Vertex Cover (bipartit)", "Perfektes Matching: n/2 Kanten"],
            "rules": ["Augmentierender Pfad: frei→frei, alternierend", "Gale-Shapley: Proposer-optimal", "Hall prüfen: ALLE Teilmengen"],
            "mistakes": ["Hall: Nur für perfektes Matching notwendig", "Matching ≠ Vertex Cover", "Stabil: keine blockierenden Paare"],
            "related": ["Bipartite Graphen", "Zuweisungsproblem", "Stabile Hochzeit"]
        },
        "numerics": {
            "formulas": ["det(A) = ad-bc (2×2)", "A⁻¹ = 1/det · [[d,-b],[-c,a]]", "κ(A) = ||A||·||A⁻¹||", "Rang + dim(Kern) = n"],
            "rules": ["LU: Gauß-Schritte in L speichern", "Cholesky: A symmetrisch + positiv definit", "Eigenwerte Dreiecksmatrix = Diagonale"],
            "mistakes": ["Pivotisierung vergessen → Division durch 0", "κ groß = schlecht konditioniert", "det(AB) = det(A)·det(B), nicht Summe"],
            "related": ["Gauß", "Eigenwerte", "Kondition"]
        },
        "optimization": {
            "formulas": ["L = f + λg (Lagrange)", "∇L = 0 (Stationarität)", "μᵢ ≥ 0, gᵢ ≤ 0, μᵢgᵢ = 0 (KKT)"],
            "rules": ["Gleichung: λ ∈ ℝ beliebig", "Ungleichung: μ ≥ 0", "Komplementarität: aktiv ⟺ μ > 0 möglich"],
            "mistakes": ["Vorzeichen: min vs max beachten", "Constraint Qualification prüfen", "Alle KKT-Fälle durchgehen"],
            "related": ["Lagrange", "Konvexität", "Dualität"]
        }
    },
    "app": {
        "reset_warning": "⚠️ Wirklich ALLES zurücksetzen?",
        "reset_details": "Dies löscht deinen gesamten Fortschritt unwiderruflich.",
        "factorial_neg": "Bitte eine nicht-negative Zahl eingeben",
        "factorial_max": "Zu groß! Maximum ist 170",
        "binom_neg": "Bitte nicht-negative Zahlen eingeben",
        "binom_zero": "k > n, daher ist das Ergebnis 0",
        "binom_ways": "{count} Möglichkeiten, {k} aus {n} Elementen zu wählen"
    },
    "graphen": {
        "error_no_graph": "Bitte erstelle zuerst einen Graphen!",
        "bfs_title": "=== BFS (Breitensuche) ===",
        "start_node": "Startknoten: {node}",
        "visiting": "Besuche: {node}",
        "queue": "Queue: [{q}]",
        "add_to_queue": "→ Füge {node} zur Queue hinzu",
        "bfs_finished": "=== BFS abgeschlossen ===",
        "order": "Reihenfolge: {order}",
        "dfs_title": "=== DFS (Tiefensuche) ===",
        "go_to": "→ Gehe zu {node}",
        "back_to": "← Zurück zu {node}",
        "dfs_finished": "=== DFS abgeschlossen ===",
        "euler_title": "=== Eulertour-Prüfung ===",
        "degrees": "Knotengrade:",
        "deg_info": "{node}: Grad {deg} {status}",
        "odd": "(ungerade!)",
        "even": "(gerade)",
        "euler_tour_yes": "✅ Eulertour existiert!",
        "all_even": "Alle Knoten haben geraden Grad.",
        "euler_path_yes": "✅ Eulerweg existiert!",
        "odd_count": "{count} Knoten mit ungeradem Grad.",
        "euler_path_desc": "(Start und Ende an den ungeraden Knoten)",
        "euler_no": "❌ Keine Eulertour möglich!",
        "euler_no_desc": "(Muss 0 oder 2 sein)",
        "node_created": "Knoten {label} erstellt",
        "edge_added": "Kante {n1} - {n2} hinzugefügt",
        "reset": "Graph zurückgesetzt."
    },

    "settings": {
        "title": "Einstellungen",
        "appearance": "🎨 Darstellung",
        "display": "Anzeige",
        "theme": "Farbschema",
        "themeDesc": "Wechsle zwischen Dark und Light Mode",
        "dark": "Dunkel",
        "light": "Hell",
        "system": "System",
        "fontSize": "Schriftgröße",
        "fontSizeDesc": "Passe die Textgröße an",
        "normal": "Normal",
        "large": "Groß",
        "larger": "Sehr groß",
        "small": "Klein",
        "language": "Sprache",
        "languageDesc": "Wähle deine bevorzugte Sprache",
        "progress": "📊 Fortschritt",
        "data": "Daten",
        "export": "Export",
        "exportDesc": "Speichere deinen Fortschritt als Datei",
        "import": "Import",
        "importDesc": "Lade einen gespeicherten Fortschritt",
        "resetProgress": "Fortschritt zurücksetzen",
        "resetAll": "Alles zurücksetzen",
        "resetAllDesc": "Löscht ALLE gespeicherten Daten",
        "resetWarning": "⚠️ Wirklich ALLES zurücksetzen?",
        "resetDetails": "Das löscht alle gelösten Aufgaben, deinen Streak und deinen Fortschritt. Diese Aktion kann nicht rückgängig gemacht werden!",
        "allReset": "Alles zurückgesetzt!",
        "about": "ℹ️ Info",
        "aboutDesc": "Erstellt für Algorithmische Mathematik Klausurvorbereitung",
        "aboutFeatures": "Features: Quiz, Flashcards, KKT-Trainer, Animationen",
        "learned": "gelernt",
        "noData": "Keine Daten",
        "resetKKTConfirm": "KKT Trainer Fortschritt wirklich löschen?",
        "resetFCConfirm": "Flashcard Fortschritt wirklich löschen?",
        "resetAllConfirm": "⚠️ ALLE Daten wirklich löschen?\n\nDies kann nicht rückgängig gemacht werden!",
        "resetKKT": "KKT Fortschritt gelöscht",
        "resetFC": "Flashcard Fortschritt gelöscht"
    },

    "toasts": {
        "exerciseDone": "Übung abgeschlossen! 🎉",
        "topicDone": "Thema abgeschlossen! 🎯",
        "cardsShuffle": "Karten gemischt! 🔀",
        "roundComplete": "Runde geschafft! 🎉",
        "noMoreHints": "Keine weiteren Hinweise!",
        "noWrongCards": "Keine falschen Karten!",
        "quizComplete": "Quiz beendet",
        "simulationEnd": "Simulation beendet!",
        "sectionNotAvailable": "Bereich nicht verfügbar",
        "noExercisesFilter": "Keine Aufgaben mit diesen Filtern!",
        "themeDark": "Dunkel 🌙",
        "themeLight": "Hell ☀️",
        "backupCreated": "Backup erstellt!",
        "dataImported": "Daten importiert!"
    },

    "common": {
        "loading": "Laden...",
        "error": "Fehler",
        "success": "Erfolg",
        "info": "Info",
        "warning": "Warnung",
        "yes": "Ja",
        "no": "Nein",
        "or": "oder"
    }
};
