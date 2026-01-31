window.baseData = {
  "meta": {
    "version": "2.0",
    "lastUpdated": "2026-01-27",
    "totalExercises": 92
  },
  "exercises": [
    {
      "id": "ind-001",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 1,
      "source": "Grundlagen",
      "title": { "de": "Summenformel", "en": "Sum Formula" },
      "question": {
        "de": "Beweisen Sie durch vollständige Induktion:\n∑(i=1 bis n) i = n(n+1)/2",
        "en": "Prove by mathematical induction:\n∑(i=1 to n) i = n(n+1)/2"
      },
      "hints": {
        "de": ["IA: n=1 prüfen", "IV: Annahme für n", "IS: Zeige für n+1"],
        "en": ["BC: Check n=1", "IH: Assumption for n", "IS: Show for n+1"]
      },
      "solution": {
        "steps": {
          "de": [
            "**IA:** n=1: Links=1, Rechts=1·2/2=1 ✓",
            "**IV:** ∑(i=1 bis n) i = n(n+1)/2",
            "**IS:** ∑(i=1 bis n+1) i = n(n+1)/2 + (n+1) = (n+1)(n+2)/2 ✓"
          ],
          "en": [
            "**BC:** n=1: Left=1, Right=1·2/2=1 ✓",
            "**IH:** ∑(i=1 to n) i = n(n+1)/2",
            "**IS:** ∑(i=1 to n+1) i = n(n+1)/2 + (n+1) = (n+1)(n+2)/2 ✓"
          ]
        },
        "final": { "de": "Beweis vollständig. □", "en": "Proof complete. □" }
      }
    },
    {
      "id": "ind-002",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 1,
      "source": "Grundlagen",
      "title": { "de": "Quadratsumme", "en": "Sum of Squares" },
      "question": {
        "de": "Beweisen Sie: ∑(i=1 bis n) i² = n(n+1)(2n+1)/6",
        "en": "Prove: ∑(i=1 to n) i² = n(n+1)(2n+1)/6"
      },
      "hints": {
        "de": ["IA: n=1", "Beim IS: (n+1)² addieren"],
        "en": ["BC: n=1", "In IS: add (n+1)²"]
      },
      "solution": {
        "steps": {
          "de": [
            "**IA:** 1² = 1 und 1·2·3/6 = 1 ✓",
            "**IV:** ∑i² = n(n+1)(2n+1)/6",
            "**IS:** Zeige für n+1"
          ],
          "en": [
            "**BC:** 1² = 1 and 1·2·3/6 = 1 ✓",
            "**IH:** ∑i² = n(n+1)(2n+1)/6",
            "**IS:** Show for n+1"
          ]
        },
        "final": {
          "de": "Formel gilt für alle n ∈ ℕ. □",
          "en": "Formula holds for all n ∈ ℕ. □"
        }
      }
    },
    {
      "id": "ind-003",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 2,
      "source": "Altklausur",
      "title": { "de": "Teilbarkeit", "en": "Divisibility" },
      "question": {
        "de": "Beweisen Sie: 6 teilt n³-n für alle n ∈ ℕ",
        "en": "Prove: 6 divides n³-n for all n ∈ ℕ"
      },
      "hints": {
        "de": ["n³-n = n(n-1)(n+1)", "Produkt dreier aufeinanderfolgender Zahlen"],
        "en": ["n³-n = n(n-1)(n+1)", "Product of three consecutive numbers"]
      },
      "solution": {
        "steps": {
          "de": ["n³-n = n(n²-1) = (n-1)n(n+1)", "Produkt 3 aufeinanderfolgender Zahlen", "Mindestens einer durch 2, einer durch 3 teilbar"],
          "en": ["n³-n = n(n²-1) = (n-1)n(n+1)", "Product of 3 consecutive integers", "At least one divisible by 2, one by 3"]
        },
        "final": { "de": "6 | n³-n für alle n ∈ ℕ. □", "en": "6 | n³-n for all n ∈ ℕ. □" }
      }
    },
    {
      "id": "ind-004",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 2,
      "source": "Altklausur",
      "title": { "de": "Ungleichung", "en": "Inequality" },
      "question": {
        "de": "Beweisen Sie: 2^n > n für alle n ∈ ℕ",
        "en": "Prove: 2^n > n for all n ∈ ℕ"
      },
      "hints": {
        "de": ["IA: n=1: 2>1", "IS: 2^(n+1) = 2·2^n"],
        "en": ["BC: n=1: 2>1", "IS: 2^(n+1) = 2·2^n"]
      },
      "solution": {
        "steps": {
          "de": [
            "**IA:** n=1: 2¹=2 > 1 ✓",
            "**IV:** 2^n > n",
            "**IS:** 2^(n+1) = 2·2^n > 2n ≥ n+1 (für n≥1)"
          ],
          "en": [
            "**BC:** n=1: 2¹=2 > 1 ✓",
            "**IH:** 2^n > n",
            "**IS:** 2^(n+1) = 2·2^n > 2n ≥ n+1 (for n≥1)"
          ]
        },
        "final": { "de": "2^n > n für alle n ≥ 1. □", "en": "2^n > n for all n ≥ 1. □" }
      }
    },
    {
      "id": "ind-005",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Geometrische Summe", "en": "Geometric Sum" },
      "question": {
        "de": "Beweisen Sie: ∑(i=0 bis n) q^i = (q^(n+1)-1)/(q-1) für q≠1",
        "en": "Prove: ∑(i=0 to n) q^i = (q^(n+1)-1)/(q-1) for q≠1"
      },
      "hints": {
        "de": ["IA: n=0", "Beim IS: q^(n+1) addieren"],
        "en": ["BC: n=0", "In IS: add q^(n+1)"]
      },
      "solution": {
        "steps": {
          "de": [
            "**IA:** n=0: q⁰=1 und (q-1)/(q-1)=1 ✓",
            "**IV:** ∑q^i = (q^(n+1)-1)/(q-1)",
            "**IS:** Addiere q^(n+1) und vereinfache"
          ],
          "en": [
            "**BC:** n=0: q⁰=1 and (q-1)/(q-1)=1 ✓",
            "**IH:** ∑q^i = (q^(n+1)-1)/(q-1)",
            "**IS:** Add q^(n+1) and simplify"
          ]
        },
        "final": { "de": "Geometrische Summenformel. □", "en": "Geometric sum formula. □" }
      }
    },
    {
      "id": "ind-006",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Fibonacci-Ungleichung", "en": "Fibonacci Inequality" },
      "question": {
        "de": "Beweisen Sie: F_n ≤ 2^n für alle n ∈ ℕ₀\n(F_0=0, F_1=1, F_n=F_{n-1}+F_{n-2})",
        "en": "Prove: F_n ≤ 2^n for all n ∈ ℕ₀\n(F_0=0, F_1=1, F_n=F_{n-1}+F_{n-2})"
      },
      "hints": {
        "de": ["Starke Induktion verwenden", "IA für n=0,1"],
        "en": ["Use strong induction", "BC for n=0,1"]
      },
      "solution": {
        "steps": {
          "de": [
            "**IA:** F_0=0≤1, F_1=1≤2 ✓",
            "**IV:** F_k ≤ 2^k für alle k≤n",
            "**IS:** F_{n+1} = F_n + F_{n-1} ≤ 2^n + 2^{n-1} < 2^{n+1}"
          ],
          "en": [
            "**BC:** F_0=0≤1, F_1=1≤2 ✓",
            "**IH:** F_k ≤ 2^k for all k≤n",
            "**IS:** F_{n+1} = F_n + F_{n-1} ≤ 2^n + 2^{n-1} < 2^{n+1}"
          ]
        },
        "final": { "de": "F_n ≤ 2^n für alle n. □", "en": "F_n ≤ 2^n for all n. □" }
      }
    },
    {
      "id": "ind-007",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Binomische Formel", "en": "Binomial Theorem" },
      "question": {
        "de": "Beweisen Sie den Binomischen Lehrsatz:\n(a+b)^n = ∑(k=0 bis n) C(n,k) a^(n-k) b^k",
        "en": "Prove the Binomial Theorem:\n(a+b)^n = ∑(k=0 to n) C(n,k) a^(n-k) b^k"
      },
      "hints": {
        "de": ["Induktion über n", "Pascal-Regel verwenden"],
        "en": ["Induction over n", "Use Pascal's rule"]
      },
      "solution": {
        "steps": {
          "de": [
            "**IA:** n=1: (a+b)¹ = a+b ✓",
            "**IV:** Formel gilt für n",
            "**IS:** (a+b)^(n+1) = (a+b)·(a+b)^n"
          ],
          "en": [
            "**BC:** n=1: (a+b)¹ = a+b ✓",
            "**IH:** Formula holds for n",
            "**IS:** (a+b)^(n+1) = (a+b)·(a+b)^n"
          ]
        },
        "final": { "de": "Binomischer Lehrsatz. □", "en": "Binomial Theorem. □" }
      }
    },
    {
      "id": "ind-008",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Rekursive Folge", "en": "Recursive Sequence" },
      "question": {
        "de": "Sei a_1=1, a_{n+1}=a_n+2n. Beweisen Sie: a_n=n²-n+1",
        "en": "Let a_1=1, a_{n+1}=a_n+2n. Prove: a_n=n²-n+1"
      },
      "hints": {
        "de": ["IA: n=1", "IS: Rekursion einsetzen"],
        "en": ["BC: n=1", "IS: Substitute recursion"]
      },
      "solution": {
        "steps": {
          "de": [
            "**IA:** a_1=1 und 1²-1+1=1 ✓",
            "**IV:** a_n = n²-n+1",
            "**IS:** a_{n+1} = a_n+2n = n²-n+1+2n = n²+n+1 = (n+1)²-(n+1)+1 ✓"
          ],
          "en": [
            "**BC:** a_1=1 and 1²-1+1=1 ✓",
            "**IH:** a_n = n²-n+1",
            "**IS:** a_{n+1} = a_n+2n = n²-n+1+2n = n²+n+1 = (n+1)²-(n+1)+1 ✓"
          ]
        },
        "final": { "de": "a_n = n²-n+1 für alle n. □", "en": "a_n = n²-n+1 for all n. □" }
      }
    },
    {
      "id": "ind-009",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Summe ungerader Zahlen", "en": "Sum of Odd Numbers" },
      "question": {
        "de": "Beweisen Sie: 1+3+5+...+(2n-1) = n²",
        "en": "Prove: 1+3+5+...+(2n-1) = n²"
      },
      "hints": {
        "de": ["∑(i=1 bis n)(2i-1)", "IA: n=1"],
        "en": ["∑(i=1 to n)(2i-1)", "BC: n=1"]
      },
      "solution": {
        "steps": {
          "de": [
            "**IA:** n=1: 2·1-1=1=1² ✓",
            "**IV:** ∑(2i-1) = n²",
            "**IS:** n² + (2(n+1)-1) = n² + 2n+1 = (n+1)² ✓"
          ],
          "en": [
            "**BC:** n=1: 2·1-1=1=1² ✓",
            "**IH:** ∑(2i-1) = n²",
            "**IS:** n² + (2(n+1)-1) = n² + 2n+1 = (n+1)² ✓"
          ]
        },
        "final": { "de": "Summe = n². □", "en": "Sum = n². □" }
      }
    },
    {
      "id": "ind-010",
      "tag": "induction",
      "topic": { "de": "Induktion", "en": "Induction" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Potenzmenge", "en": "Power Set" },
      "question": {
        "de": "Beweisen Sie: |P(M)| = 2^|M| für endliche Mengen M",
        "en": "Prove: |P(M)| = 2^|M| for finite sets M"
      },
      "hints": {
        "de": ["Induktion über |M|", "Neues Element: entweder drin oder nicht"],
        "en": ["Induction over |M|", "New element: either in or not"]
      },
      "solution": {
        "steps": {
          "de": [
            "**IA:** |M|=0: |P(∅)|=|{∅}|=1=2⁰ ✓",
            "**IV:** |P(M)|=2^n für |M|=n",
            "**IS:** Sei M'=M∪{x}. Jede Teilmenge von M' enthält x oder nicht."
          ],
          "en": [
            "**BC:** |M|=0: |P(∅)|=|{∅}|=1=2⁰ ✓",
            "**IH:** |P(M)|=2^n for |M|=n",
            "**IS:** Let M'=M∪{x}. Each subset of M' either contains x or not."
          ]
        },
        "final": { "de": "|P(M)| = 2^|M|. □", "en": "|P(M)| = 2^|M|. □" }
      }
    },
    {
      "id": "prob-001",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 1,
      "source": "Grundlagen",
      "title": { "de": "Würfelwurf", "en": "Dice Roll" },
      "question": {
        "de": "Ein fairer Würfel wird zweimal geworfen.\nP(Summe = 7) = ?",
        "en": "A fair die is rolled twice.\nP(Sum = 7) = ?"
      },
      "hints": {
        "de": ["6×6=36 Möglichkeiten", "Welche Paare ergeben 7?"],
        "en": ["6×6=36 possibilities", "Which pairs sum to 7?"]
      },
      "solution": {
        "steps": {
          "de": ["Günstige: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1)", "6 günstige von 36 möglichen"],
          "en": ["Favorable: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1)", "6 favorable out of 36 possible"]
        },
        "final": { "de": "P = 6/36 = 1/6", "en": "P = 6/36 = 1/6" }
      }
    },
    {
      "id": "prob-002",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 2,
      "source": "Altklausur",
      "title": { "de": "Bedingte Wahrscheinlichkeit", "en": "Conditional Probability" },
      "question": {
        "de": "Urne: 3 rote, 2 blaue Kugeln.\n2 Kugeln ohne Zurücklegen.\nP(2. rot | 1. rot) = ?",
        "en": "Urn: 3 red, 2 blue balls.\nDraw 2 balls without replacement.\nP(2nd red | 1st red) = ?"
      },
      "hints": {
        "de": ["Nach 1. Zug: 2 rote, 2 blaue"],
        "en": ["After 1st draw: 2 red, 2 blue"]
      },
      "solution": {
        "steps": {
          "de": ["Nach rotem Zug: 4 Kugeln, davon 2 rot", "P(2.rot|1.rot) = 2/4 = 1/2"],
          "en": ["After red draw: 4 balls, 2 of them red", "P(2nd red|1st red) = 2/4 = 1/2"]
        },
        "final": { "de": "P = 1/2", "en": "P = 1/2" }
      }
    },
    {
      "id": "prob-003",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Satz von Bayes", "en": "Bayes' Theorem" },
      "question": {
        "de": "Test: 95% Sensitivität, 90% Spezifität.\nKrankheit: 1% Prävalenz.\nP(krank | positiv) = ?",
        "en": "Test: 95% sensitivity, 90% specificity.\nDisease: 1% prevalence.\nP(sick | positive) = ?"
      },
      "hints": {
        "de": ["Bayes: P(K|+) = P(+|K)·P(K)/P(+)", "P(+) = P(+|K)·P(K) + P(+|¬K)·P(¬K)"],
        "en": ["Bayes: P(D|+) = P(+|D)·P(D)/P(+)", "P(+) = P(+|D)·P(D) + P(+|¬D)·P(¬D)"]
      },
      "solution": {
        "steps": {
          "de": ["P(+) = 0.95·0.01 + 0.10·0.99 = 0.1085", "P(K|+) = 0.95·0.01/0.1085 ≈ 0.0876"],
          "en": ["P(+) = 0.95·0.01 + 0.10·0.99 = 0.1085", "P(D|+) = 0.95·0.01/0.1085 ≈ 0.0876"]
        },
        "final": { "de": "P ≈ 8.76%", "en": "P ≈ 8.76%" }
      }
    },
    {
      "id": "prob-004",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Geburtstagsproblem", "en": "Birthday Problem" },
      "question": {
        "de": "Wie groß ist P(mind. 2 haben gleichen Geburtstag) bei 23 Personen?",
        "en": "What is P(at least 2 share a birthday) with 23 people?"
      },
      "hints": {
        "de": ["P(alle verschieden) berechnen", "1 - P(alle verschieden)"],
        "en": ["Calculate P(all different)", "1 - P(all different)"]
      },
      "solution": {
        "steps": {
          "de": ["P(verschieden) = 365/365 · 364/365 · ... · 343/365", "P(verschieden) ≈ 0.493", "P(Kollision) = 1 - 0.493 ≈ 0.507"],
          "en": ["P(different) = 365/365 · 364/365 · ... · 343/365", "P(different) ≈ 0.493", "P(collision) = 1 - 0.493 ≈ 0.507"]
        },
        "final": { "de": "P ≈ 50.7%", "en": "P ≈ 50.7%" }
      }
    },
    {
      "id": "prob-005",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Erwartungswert", "en": "Expectation" },
      "question": {
        "de": "X = Anzahl Sechsen bei 3 Würfelwürfen.\nE[X] = ?",
        "en": "X = Number of sixes in 3 die rolls.\nE[X] = ?"
      },
      "hints": {
        "de": ["Binomialverteilung: n=3, p=1/6", "E[X] = n·p"],
        "en": ["Binomial distribution: n=3, p=1/6", "E[X] = n·p"]
      },
      "solution": {
        "steps": {
          "de": ["X ~ Bin(3, 1/6)", "E[X] = n·p = 3 · 1/6 = 1/2"],
          "en": ["X ~ Bin(3, 1/6)", "E[X] = n·p = 3 · 1/6 = 1/2"]
        },
        "final": { "de": "E[X] = 0.5", "en": "E[X] = 0.5" }
      }
    },
    {
      "id": "prob-006",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 2,
      "source": "Altklausur",
      "title": { "de": "Varianz", "en": "Variance" },
      "question": {
        "de": "X ~ Bin(10, 0.3).\nVar(X) = ?",
        "en": "X ~ Bin(10, 0.3).\nVar(X) = ?"
      },
      "hints": {
        "de": ["Var(X) = n·p·(1-p)"],
        "en": ["Var(X) = n·p·(1-p)"]
      },
      "solution": {
        "steps": {
          "de": ["Var(X) = n·p·(1-p)", "= 10 · 0.3 · 0.7 = 2.1"],
          "en": ["Var(X) = n·p·(1-p)", "= 10 · 0.3 · 0.7 = 2.1"]
        },
        "final": { "de": "Var(X) = 2.1", "en": "Var(X) = 2.1" }
      }
    },
    {
      "id": "prob-007",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Totale Wahrscheinlichkeit", "en": "Total Probability" },
      "question": {
        "de": "3 Urnen: U1(2r,3b), U2(4r,1b), U3(1r,4b).\nUrne zufällig gewählt, Kugel gezogen.\nP(rot) = ?",
        "en": "3 Urns: U1(2r,3b), U2(4r,1b), U3(1r,4b).\nUrn chosen randomly, ball drawn.\nP(red) = ?"
      },
      "hints": {
        "de": ["P(rot) = ∑P(rot|Ui)·P(Ui)", "Jede Urne gleich wahrscheinlich"],
        "en": ["P(red) = ∑P(red|Ui)·P(Ui)", "Each urn equally likely"]
      },
      "solution": {
        "steps": {
          "de": [
            "P(U1)=P(U2)=P(U3)=1/3",
            "P(r|U1)=2/5, P(r|U2)=4/5, P(r|U3)=1/5",
            "P(r) = (2/5+4/5+1/5)/3 = 7/15"
          ],
          "en": [
            "P(U1)=P(U2)=P(U3)=1/3",
            "P(r|U1)=2/5, P(r|U2)=4/5, P(r|U3)=1/5",
            "P(r) = (2/5+4/5+1/5)/3 = 7/15"
          ]
        },
        "final": { "de": "P = 7/15", "en": "P = 7/15" }
      }
    },
    {
      "id": "prob-008",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 1,
      "source": "Grundlagen",
      "title": { "de": "Additionssatz", "en": "Addition Rule" },
      "question": {
        "de": "P(A)=0.4, P(B)=0.3, P(A∩B)=0.1.\nP(A∪B) = ?",
        "en": "P(A)=0.4, P(B)=0.3, P(A∩B)=0.1.\nP(A∪B) = ?"
      },
      "hints": {
        "de": ["P(A∪B) = P(A)+P(B)-P(A∩B)"],
        "en": ["P(A∪B) = P(A)+P(B)-P(A∩B)"]
      },
      "solution": {
        "steps": {
          "de": ["P(A∪B) = 0.4 + 0.3 - 0.1 = 0.6"],
          "en": ["P(A∪B) = 0.4 + 0.3 - 0.1 = 0.6"]
        },
        "final": { "de": "P = 0.6", "en": "P = 0.6" }
      }
    },
    {
      "id": "prob-009",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Unabhängigkeit", "en": "Independence" },
      "question": {
        "de": "P(A)=0.5, P(B)=0.4.\nA,B unabhängig. P(A∩B) = ?",
        "en": "P(A)=0.5, P(B)=0.4.\nA,B independent. P(A∩B) = ?"
      },
      "hints": {
        "de": ["Unabhängig: P(A∩B)=P(A)·P(B)"],
        "en": ["Independent: P(A∩B)=P(A)·P(B)"]
      },
      "solution": {
        "steps": {
          "de": ["P(A∩B) = P(A)·P(B) = 0.5·0.4 = 0.2"],
          "en": ["P(A∩B) = P(A)·P(B) = 0.5·0.4 = 0.2"]
        },
        "final": { "de": "P = 0.2", "en": "P = 0.2" }
      }
    },
    {
      "id": "prob-010",
      "tag": "probability",
      "topic": { "de": "Wahrscheinlichkeit", "en": "Probability" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Markov-Kette", "en": "Markov Chain" },
      "question": {
        "de": "Übergangsmatrix P = [[0.7,0.3],[0.4,0.6]].\nStart in Zustand 1. P(Zustand 2 nach 2 Schritten)?",
        "en": "Transition matrix P = [[0.7,0.3],[0.4,0.6]].\nStart in state 1. P(State 2 after 2 steps)?"
      },
      "hints": {
        "de": ["P² berechnen", "(P²)₁₂ ablesen"],
        "en": ["Calculate P²", "Read (P²)₁₂"]
      },
      "solution": {
        "steps": {
          "de": ["P² = [[0.61,0.39],[0.52,0.48]]", "P(Z2 nach 2) = 0.39"],
          "en": ["P² = [[0.61,0.39],[0.52,0.48]]", "P(S2 after 2) = 0.39"]
        },
        "final": { "de": "P = 0.39", "en": "P = 0.39" }
      }
    },
    {
      "id": "rel-001",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 1,
      "source": "Grundlagen",
      "title": { "de": "Eigenschaften prüfen", "en": "Check Properties" },
      "question": {
        "de": "R = {(1,1),(1,2),(2,1),(2,2),(3,3)} auf M={1,2,3}.\nReflexiv? Symmetrisch? Transitiv?",
        "en": "R = {(1,1),(1,2),(2,1),(2,2),(3,3)} on M={1,2,3}.\nReflexive? Symmetric? Transitive?"
      },
      "hints": {
        "de": ["Reflexiv: ∀x:(x,x)∈R", "Symmetrisch: (a,b)∈R⇒(b,a)∈R"],
        "en": ["Reflexive: ∀x:(x,x)∈R", "Symmetric: (a,b)∈R⇒(b,a)∈R"]
      },
      "solution": {
        "steps": {
          "de": [
            "Reflexiv: (1,1),(2,2),(3,3)∈R ✓",
            "Symmetrisch: (1,2)↔(2,1) ✓",
            "Transitiv: (1,2),(2,1)→(1,1)∈R ✓"
          ],
          "en": [
            "Reflexive: (1,1),(2,2),(3,3)∈R ✓",
            "Symmetric: (1,2)↔(2,1) ✓",
            "Transitive: (1,2),(2,1)→(1,1)∈R ✓"
          ]
        },
        "final": { "de": "Äquivalenzrelation!", "en": "Equivalence relation!" }
      }
    },
    {
      "id": "rel-002",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Äquivalenzklassen", "en": "Equivalence Classes" },
      "question": {
        "de": "R aus voriger Aufgabe.\nBestimme Äquivalenzklassen.",
        "en": "R from previous exercise.\nDetermine equivalence classes."
      },
      "hints": {
        "de": ["[a] = {b | (a,b)∈R}"],
        "en": ["[a] = {b | (a,b)∈R}"]
      },
      "solution": {
        "steps": {
          "de": ["[1] = {1,2}", "[2] = {1,2} = [1]", "[3] = {3}"],
          "en": ["[1] = {1,2}", "[2] = {1,2} = [1]", "[3] = {3}"]
        },
        "final": { "de": "Klassen: {1,2}, {3}", "en": "Classes: {1,2}, {3}" }
      }
    },
    {
      "id": "rel-003",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 2,
      "source": "Altklausur",
      "title": { "de": "Teilbarkeitsrelation", "en": "Divisibility Relation" },
      "question": {
        "de": "R auf ℕ: aRb ⟺ a|b.\nReflexiv? Antisymmetrisch? Transitiv?",
        "en": "R on ℕ: aRb ⟺ a|b.\nReflexive? Antisymmetric? Transitive?"
      },
      "hints": {
        "de": ["a|a? a|b ∧ b|a → ?", "a|b ∧ b|c → a|c?"],
        "en": ["a|a? a|b ∧ b|a → ?", "a|b ∧ b|c → a|c?"]
      },
      "solution": {
        "steps": {
          "de": [
            "Reflexiv: a|a ✓",
            "Antisymmetrisch: a|b ∧ b|a → a=b ✓",
            "Transitiv: a|b ∧ b|c → a|c ✓"
          ],
          "en": [
            "Reflexive: a|a ✓",
            "Antisymmetric: a|b ∧ b|a → a=b ✓",
            "Transitive: a|b ∧ b|c → a|c ✓"
          ]
        },
        "final": { "de": "Ordnungsrelation!", "en": "Order relation!" }
      }
    },
    {
      "id": "rel-004",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Reflexiver Abschluss", "en": "Reflexive Closure" },
      "question": {
        "de": "R = {(1,2),(2,3)} auf M={1,2,3}.\nBestimme reflexiven Abschluss.",
        "en": "R = {(1,2),(2,3)} on M={1,2,3}.\nDetermine reflexive closure."
      },
      "hints": {
        "de": ["Füge (x,x) für alle x∈M hinzu"],
        "en": ["Add (x,x) for all x∈M"]
      },
      "solution": {
        "steps": {
          "de": [
            "r(R) = R ∪ {(1,1),(2,2),(3,3)}",
            "= {(1,1),(1,2),(2,2),(2,3),(3,3)}"
          ],
          "en": [
            "r(R) = R ∪ {(1,1),(2,2),(3,3)}",
            "= {(1,1),(1,2),(2,2),(2,3),(3,3)}"
          ]
        },
        "final": { "de": "5 Elemente", "en": "5 elements" }
      }
    },
    {
      "id": "rel-005",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Transitiver Abschluss", "en": "Transitive Closure" },
      "question": {
        "de": "R = {(1,2),(2,3),(3,1)} auf M={1,2,3}.\nBestimme transitiven Abschluss.",
        "en": "R = {(1,2),(2,3),(3,1)} on M={1,2,3}.\nDetermine transitive closure."
      },
      "hints": {
        "de": ["Warshall-Algorithmus", "Oder: t(R) = R∪R²∪R³∪..."],
        "en": ["Warshall algorithm", "Or: t(R) = R∪R²∪R³∪..."]
      },
      "solution": {
        "steps": {
          "de": ["R enthält Zyklus", "t(R) = M×M (alle Paare)"],
          "en": ["R contains cycle", "t(R) = M×M (all pairs)"]
        },
        "final": { "de": "9 Elemente", "en": "9 elements" }
      }
    },
    {
      "id": "rel-006",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Hasse-Diagramm", "en": "Hasse Diagram" },
      "question": {
        "de": "M={1,2,3,4,6,12}, R Teilbarkeit.\nZeichne Hasse-Diagramm.",
        "en": "M={1,2,3,4,6,12}, R divisibility.\nDraw Hasse diagram."
      },
      "hints": {
        "de": ["Ordne nach Größe", "Verbinde direkte Teilbarkeiten"],
        "en": ["Order by size", "Connect direct divisibilities"]
      },
      "solution": {
        "steps": {
          "de": ["12 oben", "↙4  6↘", "↙2→↗", "1 unten"],
          "en": ["12 top", "↙4  6↘", "↙2→↗", "1 bottom"]
        },
        "final": { "de": "Hasse-Diagramm", "en": "Hasse Diagram" }
      }
    },
    {
      "id": "rel-007",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 2,
      "source": "Altklausur",
      "title": { "de": "Funktionen als Relation", "en": "Functions as Relations" },
      "question": {
        "de": "f: M→N ist Funktion.\nWelche Eigenschaften hat f als Relation?",
        "en": "f: M→N is a function.\nWhat properties does f have as a relation?"
      },
      "hints": {
        "de": ["Rechtseindeutig = Funktion", "Linkseindeutig = injektiv"],
        "en": ["Right-unique = Function", "Left-unique = Injective"]
      },
      "solution": {
        "steps": {
          "de": [
            "Rechtseindeutig: ja (Definition)",
            "Linkstotal: ja (jedes x hat Bild)"
          ],
          "en": [
            "Right-unique: yes (definition)",
            "Left-total: yes (every x has image)"
          ]
        },
        "final": { "de": "Rechtseindeutig und linkstotal", "en": "Right-unique and left-total" }
      }
    },
    {
      "id": "rel-008",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Wohlordnung", "en": "Well-Ordering" },
      "question": {
        "de": "Ist (ℕ,≤) wohlgeordnet?\nBegründung.",
        "en": "Is (ℕ,≤) well-ordered?\nJustification."
      },
      "hints": {
        "de": ["Wohlordnung: jede nichtleere Teilmenge hat Minimum"],
        "en": ["Well-ordering: every non-empty subset has minimum"]
      },
      "solution": {
        "steps": {
          "de": [
            "≤ ist Ordnung auf ℕ",
            "Jede nichtleere Teilmenge hat kleinstes Element",
            "(Archimedisches Prinzip)"
          ],
          "en": [
            "≤ is order on ℕ",
            "Every non-empty subset has smallest element",
            "(Archimedean principle)"
          ]
        },
        "final": { "de": "Ja, wohlgeordnet!", "en": "Yes, well-ordered!" }
      }
    },
    {
      "id": "rel-009",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Partition", "en": "Partition" },
      "question": {
        "de": "M={1,2,3,4,5,6}.\nP={{1,3,5},{2,4},{6}} ist Partition?\nZugehörige Äquivalenzrelation?",
        "en": "M={1,2,3,4,5,6}.\nP={{1,3,5},{2,4},{6}} is a partition?\nCorresponding equivalence relation?"
      },
      "hints": {
        "de": ["Partition: disjunkt + Vereinigung=M", "R: aRb ⟺ a,b in gleicher Klasse"],
        "en": ["Partition: disjoint + union=M", "R: aRb ⟺ a,b in same class"]
      },
      "solution": {
        "steps": {
          "de": [
            "Disjunkt: ✓",
            "Vereinigung = M: ✓",
            "R = {(1,1),(1,3),(1,5),(3,1),(3,3),...}"
          ],
          "en": [
            "Disjoint: ✓",
            "Union = M: ✓",
            "R = {(1,1),(1,3),(1,5),(3,1),(3,3),...}"
          ]
        },
        "final": { "de": "Ja, gültige Partition", "en": "Yes, valid partition" }
      }
    },
    {
      "id": "rel-010",
      "tag": "relations",
      "topic": { "de": "Relationen", "en": "Relations" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Kongruenzrelation", "en": "Congruence Relation" },
      "question": {
        "de": "R auf ℤ: aRb ⟺ 3|(a-b).\nÄquivalenzrelation? Klassen?",
        "en": "R on ℤ: aRb ⟺ 3|(a-b).\nEquivalence relation? Classes?"
      },
      "hints": {
        "de": ["Reste bei Division durch 3", "Drei Klassen"],
        "en": ["Remainders when dividing by 3", "Three classes"]
      },
      "solution": {
        "steps": {
          "de": [
            "Reflexiv: 3|(a-a)=0 ✓",
            "Symmetrisch: 3|(a-b) → 3|(b-a) ✓",
            "Transitiv: ✓"
          ],
          "en": [
            "Reflexive: 3|(a-a)=0 ✓",
            "Symmetric: 3|(a-b) → 3|(b-a) ✓",
            "Transitive: ✓"
          ]
        },
        "final": { "de": "Klassen: [0]={...,-3,0,3,6,...}, [1], [2]", "en": "Classes: [0]={...,-3,0,3,6,...}, [1], [2]" }
      }
    },
    {
      "id": "graph-001",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 1,
      "source": "Grundlagen",
      "title": { "de": "Grad-Check", "en": "Degree Check" },
      "question": {
        "de": "Graph mit Graden (3,3,3,3,4).\nAnzahl Kanten?",
        "en": "Graph with degrees (3,3,3,3,4).\nNumber of edges?"
      },
      "hints": {
        "de": ["Handschlaglemma: ∑deg = 2|E|"],
        "en": ["Handshaking lemma: ∑deg = 2|E|"]
      },
      "solution": {
        "steps": {
          "de": ["∑deg = 3+3+3+3+4 = 16", "|E| = 16/2 = 8"],
          "en": ["∑deg = 3+3+3+3+4 = 16", "|E| = 16/2 = 8"]
        },
        "final": { "de": "|E| = 8", "en": "|E| = 8" }
      }
    },
    {
      "id": "graph-002",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Valenzsequenz", "en": "Degree Sequence" },
      "question": {
        "de": "Ist (4,3,3,2,2) realisierbar?",
        "en": "Is (4,3,3,2,2) graphical?"
      },
      "hints": {
        "de": ["Summe gerade?", "Erdős-Gallai oder konstruktiv"],
        "en": ["Sum even?", "Erdős-Gallai or constructive"]
      },
      "solution": {
        "steps": {
          "de": ["Summe = 14 (gerade ✓)", "Konstruktion möglich"],
          "en": ["Sum = 14 (even ✓)", "Construction possible"]
        },
        "final": { "de": "Ja, realisierbar", "en": "Yes, graphical" }
      }
    },
    {
      "id": "graph-003",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 2,
      "source": "Altklausur",
      "title": { "de": "Euler-Weg", "en": "Euler Path" },
      "question": {
        "de": "Graph: Grade (2,2,3,3,4,4).\nExistiert Eulerweg?",
        "en": "Graph: degrees (2,2,3,3,4,4).\nDoes Euler path exist?"
      },
      "hints": {
        "de": ["Eulerweg: 0 oder 2 ungerade Knoten", "Eulertour: alle gerade"],
        "en": ["Euler path: 0 or 2 odd nodes", "Euler tour: all even"]
      },
      "solution": {
        "steps": {
          "de": [
            "Ungerade Grade: 3,3 → 2 Knoten",
            "Eulerweg existiert (Start/Ende bei 3er)"
          ],
          "en": [
            "Odd degrees: 3,3 → 2 nodes",
            "Euler path exists (start/end at 3s)"
          ]
        },
        "final": { "de": "Ja, Eulerweg!", "en": "Yes, Euler path!" }
      }
    },
    {
      "id": "graph-004",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 1,
      "source": "Grundlagen",
      "title": { "de": "Zusammenhang", "en": "Connectivity" },
      "question": {
        "de": "Graph G hat 6 Knoten, 4 Kanten.\nZusammenhängend?",
        "en": "Graph G has 6 nodes, 4 edges.\nConnected?"
      },
      "hints": {
        "de": ["Baum braucht n-1 Kanten", "Weniger → nicht zusammenhängend"],
        "en": ["Tree needs n-1 edges", "Less → not connected"]
      },
      "solution": {
        "steps": {
          "de": ["Für Zusammenhang: mind. n-1=5 Kanten", "Nur 4 Kanten"],
          "en": ["For connectivity: at least n-1=5 edges", "Only 4 edges"]
        },
        "final": { "de": "Nicht zwingend zusammenhängend", "en": "Not necessarily connected" }
      }
    },
    {
      "id": "graph-005",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 2,
      "source": "Altklausur",
      "title": { "de": "Bipartit", "en": "Bipartite" },
      "question": {
        "de": "K₅ ist bipartit?",
        "en": "Is K₅ bipartite?"
      },
      "hints": {
        "de": ["Bipartit ⟺ keine ungeraden Kreise", "K₅ enthält Dreiecke"],
        "en": ["Bipartite ⟺ no odd cycles", "K₅ contains triangles"]
      },
      "solution": {
        "steps": {
          "de": ["K₅ enthält K₃ als Teilgraph", "Dreieck ist ungerader Kreis"],
          "en": ["K₅ contains K₃ as subgraph", "Triangle is odd cycle"]
        },
        "final": { "de": "Nein, nicht bipartit", "en": "No, not bipartite" }
      }
    },
    {
      "id": "graph-006",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Planarer Graph", "en": "Planar Graph" },
      "question": {
        "de": "K₃,₃ ist planar?",
        "en": "Is K₃,₃ planar?"
      },
      "hints": {
        "de": ["Kuratowski: K₅ oder K₃,₃ → nicht planar"],
        "en": ["Kuratowski: K₅ or K₃,₃ → not planar"]
      },
      "solution": {
        "steps": {
          "de": ["K₃,₃ ist einer der beiden verbotenen Minoren"],
          "en": ["K₃,₃ is one of the two forbidden minors"]
        },
        "final": { "de": "Nein, nicht planar", "en": "No, not planar" }
      }
    },
    {
      "id": "graph-007",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "Chromatische Zahl", "en": "Chromatic Number" },
      "question": {
        "de": "χ(K_n) = ?",
        "en": "χ(K_n) = ?"
      },
      "hints": {
        "de": ["Vollständiger Graph: je 2 adjazent", "Jeder Knoten braucht eigene Farbe"],
        "en": ["Complete graph: every 2 adjacent", "Each node needs own color"]
      },
      "solution": {
        "steps": {
          "de": ["Alle Knoten paarweise verbunden", "n Farben notwendig und hinreichend"],
          "en": ["All nodes pairwise connected", "n colors necessary and sufficient"]
        },
        "final": { "de": "χ(K_n) = n", "en": "χ(K_n) = n" }
      }
    },
    {
      "id": "graph-008",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "BFS-Reihenfolge", "en": "BFS Order" },
      "question": {
        "de": "Pfad P₅: 1-2-3-4-5.\nBFS ab Knoten 3?",
        "en": "Path P₅: 1-2-3-4-5.\nBFS from node 3?"
      },
      "hints": {
        "de": ["Breitensuche: Ebene für Ebene"],
        "en": ["Breadth-first: level by level"]
      },
      "solution": {
        "steps": {
          "de": ["Level 0: 3", "Level 1: 2, 4", "Level 2: 1, 5"],
          "en": ["Level 0: 3", "Level 1: 2, 4", "Level 2: 1, 5"]
        },
        "final": { "de": "Reihenfolge: 3,2,4,1,5", "en": "Order: 3,2,4,1,5" }
      }
    },
    {
      "id": "graph-009",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 2,
      "source": "Grundlagen",
      "title": { "de": "DFS-Reihenfolge", "en": "DFS Order" },
      "question": {
        "de": "Gleicher Graph P₅.\nDFS ab Knoten 3 (links zuerst)?",
        "en": "Same graph P₅.\nDFS from node 3 (left first)?"
      },
      "hints": {
        "de": ["Tiefensuche: so tief wie möglich"],
        "en": ["Depth-first: as deep as possible"]
      },
      "solution": {
        "steps": {
          "de": ["Start 3 → 2 → 1 (Sackgasse)", "Zurück → 4 → 5"],
          "en": ["Start 3 → 2 → 1 (dead end)", "Back → 4 → 5"]
        },
        "final": { "de": "Reihenfolge: 3,2,1,4,5", "en": "Order: 3,2,1,4,5" }
      }
    },
    {
      "id": "graph-010",
      "tag": "graphs",
      "topic": { "de": "Graphentheorie", "en": "Graph Theory" },
      "difficulty": 3,
      "source": "Altklausur",
      "title": { "de": "Adjazenzmatrix", "en": "Adjacency Matrix" },
      "question": {
        "de": "A = [[0,1,1],[1,0,1],[1,1,0]].\nWelcher Graph? χ = ?",
        "en": "A = [[0,1,1],[1,0,1],[1,1,0]].\nWhich graph? χ = ?"
      },
      "hints": {
        "de": ["A symmetrisch → ungerichtet", "Diagonal 0 → keine Schleifen"],
        "en": ["A symmetric → undirected", "Diagonal 0 → no loops"]
      },
      "solution": {
        "steps": {
          "de": ["Vollständiger Graph K₃", "χ(K₃) = 3"],
          "en": ["Complete graph K₃", "χ(K₃) = 3"]
        },
        "final": { "de": "K₃, χ=3", "en": "K₃, χ=3" }
      }
    }
  ],
  "tags": {
    "induction": {
      "name": "Induktion",
      "color": "#6366f1"
    },
    "probability": {
      "name": "Wahrscheinlichkeit",
      "color": "#8b5cf6"
    },
    "relations": {
      "name": "Relationen",
      "color": "#a855f7"
    },
    "graphs": {
      "name": "Graphen Basics",
      "color": "#22c55e"
    },
    "trees": {
      "name": "Bäume & Prüfer",
      "color": "#10b981"
    },
    "matching": {
      "name": "Matching",
      "color": "#f59e0b"
    },
    "numerics": {
      "name": "Lineare Algebra",
      "color": "#3b82f6"
    },
    "optimization": {
      "name": "KKT/Optimierung",
      "color": "#ec4899"
    }
  }
}
