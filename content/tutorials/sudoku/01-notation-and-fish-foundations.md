---
title: "Notation & Fish Foundations: X-Wing and Swordfish"
date: "2026-12-08"
order: 1
difficulty: "Advanced"
excerpt: "Standard cell/candidate notation (rXcY, strong vs. weak links) and how basic fish patterns like X-Wing and Swordfish eliminate candidates across rows and columns."
tags: ["sudoku", "fish", "x-wing", "swordfish", "notation"]
---

*Welcome to the **Sudoku** tutorials folder — a growing collection of advanced solving techniques, structural patterns, and chain-based eliminations. Every guide uses standard `rXcY` notation so you can follow eliminations directly on any puzzle.*

---

## 1. Standard Notation

Before diving into advanced methods, we use a compact coordinate system:

- **Cells:** `rXcY` denotes the cell in **Row X** (1–9, top to bottom) and **Column Y** (1–9, left to right). Boxes are labeled `b1` through `b9` left-to-right, top-to-bottom.
- **Candidates:** `r2c5(7)` means digit `7` is a candidate in `r2c5`; `r2c5 <> 7` means we eliminate `7` from `r2c5`.
- **Strong Link (`==`):** Within a house (row, column, or box), digit $d$ appears in *exactly two* cells. If one is false, the other **must** be true.
- **Weak Link (`--`):** Two cells share a house and both contain candidate $d$. If one is true, the other **must** be false.

> Every strong link is also a weak link, and alternating strong/weak links is the engine behind almost all expert-level Sudoku techniques (X-Chains, XY-Chains, and AICs).

---

## 2. X-Wing (2-Fish)

An **X-Wing** occurs for a single digit $d$ when:

1. In two **base rows** ($r_a, r_b$), candidate $d$ is restricted to the **exact same two columns** ($c_1, c_2$).
2. Therefore, $d$ must occupy one of the two diagonals: `(r_a c_1, r_b c_2)` or `(r_a c_2, r_b c_1)`.
3. In either case, columns $c_1$ and $c_2$ already have their $d$ placed in rows $r_a$ and $r_b$ — so **$d$ can be eliminated from all other cells in $c_1$ and $c_2$**.

```
       c1  c2  c3  c4  c5  c6  c7  c8  c9
r1  |  ·   -   ·   ·   ·   ·   ·   -   ·  |
r2  |  ·  [7]  ·   ·   ·   ·   ·  [7]  ·  |  <-- Base Row 2 (7 only in c2, c8)
r3  |  ·   -   ·   ·   ·   ·   ·   -   ·  |
r4  |  ·   -   ·   ·   ·   ·   ·   -   ·  |
r5  |  ·   -   ·   ·   ·   ·   ·   -   ·  |
r6  |  ·  [7]  ·   ·   ·   ·   ·  [7]  ·  |  <-- Base Row 6 (7 only in c2, c8)
r7  |  ·   -   ·   ·   ·   ·   ·   -   ·  |
r8  |  ·   -   ·   ·   ·   ·   ·   -   ·  |
r9  |  ·   -   ·   ·   ·   ·   ·   -   ·  |
           ^                       ^
       Cover Col 2             Cover Col 8
       (eliminate 7 from all '-' cells)
```

The exact same logic applies transposed: two **base columns** restricted to the same two **cover rows** eliminate $d$ from the rest of those two rows.

---

## 3. Swordfish (3-Fish)

A **Swordfish** generalizes the X-Wing from $2 \times 2$ to $3 \times 3$:

- Pick $N = 3$ **base rows** where candidate $d$ appears **2 or 3 times** per row.
- The union of all columns containing $d$ across those 3 rows has size **at most 3** (the **cover columns**).
- Then $d$ can be eliminated from every other cell in those 3 cover columns.

Notice that each base row does *not* need all 3 cover columns present — a `2-2-2` or `2-3-2` pattern is still a valid Swordfish as long as every base row's candidates lie inside the same 3 cover columns!
