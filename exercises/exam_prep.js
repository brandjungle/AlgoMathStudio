/* Klausur-Vorbereitungs-Aufgaben - Level "Schwer" */

const examExercises = [
    // === Graphentheorie (Komplex) ===
    {
        "id": "exam-graph-01", "tag": "graphs", "topic": "Graphen", "difficulty": 3, "source": "Klausur-Niveau",
        "title": "Havel-Hakimi Algorithmus",
        "question": "Ist die Sequenz s = (5, 5, 4, 3, 2, 2, 2, 1) graphisch?\nFühren Sie den Havel-Hakimi Algorithmus durch.",
        "hints": ["Sortieren (absteigend)", "Erstes Element k entfernen", "Folgende k Elemente um 1 reduzieren", "Neu sortieren"],
        "solution": {
            "steps": [
                "(5, 5, 4, 3, 2, 2, 2, 1) -> Entferne 5",
                "Reduziere nächste 5: (4, 3, 2, 1, 1, 2, 1) -> Sortieren: (4, 3, 2, 2, 1, 1, 1)",
                "Entferne 4 -> Reduziere: (2, 1, 1, 0, 1, 1) -> Sortieren: (2, 1, 1, 1, 1, 0)",
                "Entferne 2 -> (0, 0, 1, 1, 0) -> Sort: (1, 1, 0, 0, 0)",
                "Entferne 1 -> (0, 0, 0, 0) -> Nur Nullen!"
            ],
            "final": "Ja, ist graphisch (Endet mit Nullen)."
        }
    },
    {
        "id": "exam-graph-02", "tag": "graphs", "topic": "Graphen", "difficulty": 3, "source": "Klausur-Niveau",
        "title": "Dijkstra manuell",
        "question": "Knoten S,A,B,Z. Kanten: S->A(4), S->B(3), A->B(1), A->Z(2), B->Z(5).\nKürzester Weg von S nach Z?",
        "hints": ["Dijkstra-Tabelle aufstellen", "Immer Knoten mit min. Distanz wählen"],
        "solution": {
            "steps": [
                "Init: S=0, Rest=∞",
                "Wähle S(0). Nachbarn: A(4), B(3).",
                "Wähle B(3). Nachbarn von B: Z(3+5=8). A nicht verbessert.",
                "Wähle A(4). Nachbarn von A: Z(4+2=6). 6 < 8 -> Update Z!",
                "Wähle Z(6). Ziel erreicht."
            ],
            "final": "Weg: S -> A -> Z, Länge 6"
        }
    },
    {
        "id": "exam-graph-03", "tag": "trees", "topic": "Bäume", "difficulty": 3, "source": "Klausur-Niveau",
        "title": "Isomorphie von Bäumen",
        "question": "Sind zwei Bäume mit der gleichen Valenzsequenz immer isomorph?",
        "hints": ["Gegenbeispiel suchen", "Bäume mit Gradfolge (3, 1, 1, 1) vs ..."],
        "solution": {
            "steps": [
                "Nein. Beispiel Valenzsequenz (3,3,1,1,1,1).",
                "Kann als 'Doppelstern' oder 'Raupe' gezeichnet werden.",
                "Struktur ist unterschiedlich."
            ],
            "final": "Nein, Valenzsequenz reicht nicht."
        }
    },

    // === Wahrscheinlichkeit / Kombinatorik (Klausur-ROI) ===
    {
        "id": "exam-prob-01", "tag": "probability", "topic": "Wahrscheinlichkeit", "difficulty": 3, "source": "Klausur-Niveau",
        "title": "Drei Schützen (Komplement + bedingt)",
        "question": "Anton, Betti, Christine treffen unabhängig mit p_A=1/2, p_B=2/3, p_C=3/4.\n(a) P(mindestens ein Treffer)?\n(b) P(nur C trifft | getroffen)?",
        "hints": ["(a) Gegenereignis: keiner trifft", "(b) Definition bedingt: P(nur C)/P(getroffen)"],
        "solution": {
            "steps": [
                "(a) P(kein Treffer) = (1-1/2)(1-2/3)(1-3/4) = (1/2)(1/3)(1/4) = 1/24",
                "(a) P(mind. ein Treffer) = 1 - 1/24 = 23/24",
                "(b) P(nur C) = (1-1/2)(1-2/3)(3/4) = (1/2)(1/3)(3/4) = 1/8",
                "(b) P(nur C | getroffen) = (1/8) / (23/24) = 3/23"
            ],
            "final": "(a) 23/24, (b) 3/23"
        }
    },
    {
        "id": "exam-prob-02", "tag": "probability", "topic": "Wahrscheinlichkeit", "difficulty": 3, "source": "Klausur-Niveau",
        "title": "Unabhängigkeit rückwärts",
        "question": "P(Thema 1 alles richtig)=50%. P(Thema 1 UND Thema 2 alles richtig)=40%.\nThema 1 und Thema 2 seien unabhängig.\nWie groß ist P(Thema 2 alles richtig)?",
        "hints": ["Unabhängig: P(A∩B)=P(A)P(B)"],
        "solution": {
            "steps": [
                "P(T1∩T2)=P(T1)·P(T2)",
                "0.40 = 0.50 · P(T2)",
                "P(T2) = 0.40 / 0.50 = 0.80"
            ],
            "final": "80%"
        }
    },

    // === Matching (Klausur-ROI) ===
    {
        "id": "exam-match-01", "tag": "matching", "topic": "Matching", "difficulty": 3, "source": "Klausur-Niveau",
        "title": "Hall + konkretes perfektes Matching",
        "question": "Bipartiter Graph mit A={1,2,3,4}, B={a,b,c,d} und\nN(1)={a,b}, N(2)={b,c}, N(3)={c}, N(4)={c,d}.\nGibt es ein perfektes Matching? Wenn ja: gib eins an.",
        "hints": ["Hall prüfen (oder direkt Matching konstruieren)", "Starte mit dem 'engsten' Knoten: 3 hat nur {c}"],
        "solution": {
            "steps": [
                "Zwingend: 3 ↔ c (weil N(3)={c}).",
                "Dann 4 ↔ d (um c nicht doppelt zu belegen).",
                "Dann 2 ↔ b (möglich).",
                "Dann 1 ↔ a (möglich)."
            ],
            "final": "Ja. Perfektes Matching: {(3,c),(4,d),(2,b),(1,a)}"
        }
    },

    // === Numerik (Komplex) ===
    {
        "id": "exam-num-01", "tag": "numerics", "topic": "Numerik", "difficulty": 3, "source": "Klausur-Niveau",
        "title": "LU: 1. Eliminationsschritt (Multiplikatoren)",
        "question": "Gegeben A = [[2,1,1],[4,3,3],[8,7,9]].\nFühren Sie den 1. Eliminationsschritt (Pivot a₁₁=2) durch.\nGeben Sie l₂₁ und l₃₁ sowie die neuen Zeilen 2 und 3 an.",
        "hints": ["l₂₁ = a₂₁/a₁₁, l₃₁ = a₃₁/a₁₁", "Z₂ := Z₂ - l₂₁·Z₁, Z₃ := Z₃ - l₃₁·Z₁"],
        "solution": {
            "steps": [
                "l₂₁ = 4/2 = 2, l₃₁ = 8/2 = 4",
                "Z₂ := (4,3,3) - 2·(2,1,1) = (0,1,1)",
                "Z₃ := (8,7,9) - 4·(2,1,1) = (0,3,5)"
            ],
            "final": "l₂₁=2, l₃₁=4; neue Z₂=(0,1,1), neue Z₃=(0,3,5)"
        }
    },
    {
        "id": "exam-num-02", "tag": "numerics", "topic": "Numerik", "difficulty": 3, "source": "Klausur-Niveau",
        "title": "Gleitkomma-Fehler",
        "question": "Warum ist die Berechnung von 1 - cos(x) für kleine x problematisch?",
        "hints": ["Auslöschung", "Taylor-Entwicklung nutzen"],
        "solution": {
            "steps": [
                "Für x -> 0 geht cos(x) -> 1.",
                "Subtraktion fast gleicher Zahlen führt zu Auslöschung signifikanter Stellen.",
                "Lösung: Taylor 1 - (1 - x²/2) = x²/2 nutzen."
            ],
            "final": "Problem: Auslöschung"
        }
    },
    {
        "id": "exam-num-03", "tag": "numerics", "topic": "Numerik", "difficulty": 3, "source": "Klausur-Niveau",
        "title": "Konditionszahl Matrix",
        "question": "A = [[1, 1], [1, 1.0001]]. Ist dieses LGS gut konditioniert?",
        "hints": ["Determinante fast 0?", "Zeilen fast linear abhängig"],
        "solution": {
            "steps": [
                "det(A) = 1.0001 - 1 = 0.0001",
                "Kleine Änderung in b führt zu riesiger Änderung in x.",
                "Zeilen fast parallel."
            ],
            "final": "Schlecht konditioniert (Ill-conditioned)"
        }
    },

    // === Optimierung (Komplex) ===
    {
        "id": "exam-opt-01", "tag": "optimization", "topic": "Optimierung", "difficulty": 4, "source": "Klausur-Niveau",
        "title": "KKT System lösen",
        "question": "min x². NB: x ≥ 1. Bestimmen Sie das stationäre Punktepaar (x, μ).",
        "hints": ["Umformulieren: -x+1 ≤ 0", "L = x² + μ(-x+1)", "Fallunterscheidung μ=0 oder aktive NB"],
        "solution": {
            "steps": [
                "L = x² - μx + μ",
                "∂L/∂x = 2x - μ = 0 => μ = 2x",
                "Fall 1 (inaktiv): μ=0 => x=0. Aber x≥1 verletzt!",
                "Fall 2 (aktiv): -x+1=0 => x=1. Dann μ=2(1)=2. 2≥0 ✓"
            ],
            "final": "x* = 1, μ* = 2"
        }
    }
];

// Export
if (typeof window !== 'undefined') {
    window.examExercises = examExercises;
}

