import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { allLessons } from "./Lessons";
import { ArrowLeft, Clock, BookOpen, ChevronRight, FlaskConical, Lightbulb, PenLine, CheckCircle, XCircle } from "lucide-react";

// ============================================================
// មាតិកាមេរៀនពេញលេញ — Theory + Examples + Practice
// ============================================================
const lessonContent = {

  // ─────────────────────────────────────────
  // ថ្នាក់ទី ១០
  // ─────────────────────────────────────────

  1: {
    intro: "ពីជគណិត (Algebra) គឺជាមូលដ្ឋាននៃគណិតវិទ្យា ដែលប្រើអក្សរ (variables) ជំនួសសម្រាប់លេខ ដើម្បីតំណាងទំនាក់ទំនងទូទៅ។ ពីជគណិតត្រូវបានប្រើក្នុងវិទ្យាសាស្ត្រ វិស្វកម្ម សេដ្ឋកិច្ច និងច្រើនទៀត។",
    sections: [
      {
        title: "១. Linear Equations (សមីការដឺក្រេមួយ)",
        theory: "Linear equation មានទម្រង់ ax + b = 0 ។\n• a, b ជាថេរ (constants)\n• x ជា variable\n• ដំណោះស្រាយ: x = -b/a",
        formula: "ax + b = 0  →  x = -b/a",
        example: "ដោះស្រាយ: 3x - 9 = 0\n→ 3x = 9\n→ x = 9/3 = 3 ✓",
        practice: [
          { q: "ដោះស្រាយ: 2x + 8 = 0", a: "x = -4", hint: "2x = -8 → x = -4" },
          { q: "ដោះស្រាយ: 5x - 15 = 0", a: "x = 3",  hint: "5x = 15 → x = 3" },
          { q: "ដោះស្រាយ: -4x + 12 = 0", a: "x = 3", hint: "-4x = -12 → x = 3" },
        ],
      },
      {
        title: "២. Quadratic Equations (សមីការដឺក្រេពីរ)",
        theory: "Quadratic equation មានទម្រង់: ax² + bx + c = 0\n• Discriminant: Δ = b² - 4ac\n  — Δ > 0: ដំណោះស្រាយ ២\n  — Δ = 0: ដំណោះស្រាយ ១\n  — Δ < 0: គ្មានដំណោះស្រាយពិត",
        formula: "x = (-b ± √(b²-4ac)) / 2a",
        example: "ដោះស្រាយ: x² - 5x + 6 = 0\n→ Δ = 25 - 24 = 1\n→ x = (5 ± 1) / 2\n→ x₁ = 3,  x₂ = 2 ✓",
        practice: [
          { q: "ដោះស្រាយ: x² - 4 = 0",       a: "x = ±2",      hint: "x² = 4 → x = ±2" },
          { q: "ដោះស្រាយ: x² + 2x - 3 = 0",  a: "x = 1 ឬ x = -3", hint: "Δ = 4+12 = 16, x=(−2±4)/2" },
          { q: "ដោះស្រាយ: 2x² - 8 = 0",      a: "x = ±2",      hint: "x² = 4 → x = ±2" },
        ],
      },
      {
        title: "៣. Inequalities (អសមភាព)",
        theory: "Inequality ប្រើ <, >, ≤, ≥ ។\n• ច្បាប់ជាមូលដ្ឋាន:\n  — បន្ថែម/ដក ២ ខាងដូចគ្នា: sign មិនប្រែ\n  — គុណ/ចែក ២ ខាងដោយ ចំនួនអវិជ្ជមាន: sign វិប!",
        formula: "ax > b  →  x > b/a (ប្រសិនបើ a > 0)\nax > b  →  x < b/a (ប្រសិនបើ a < 0)",
        example: "ដោះស្រាយ: -3x + 6 > 0\n→ -3x > -6\n→ x < 2  (sign វិប ព្រោះ ÷ (-3))\n→ x ∈ (-∞, 2) ✓",
        practice: [
          { q: "ដោះស្រាយ: 2x - 4 > 0",  a: "x > 2",  hint: "2x > 4 → x > 2" },
          { q: "ដោះស្រាយ: -x + 5 ≥ 0",  a: "x ≤ 5",  hint: "-x ≥ -5 → x ≤ 5" },
          { q: "ដោះស្រាយ: 3x + 9 < 0",  a: "x < -3", hint: "3x < -9 → x < -3" },
        ],
      },
      {
        title: "៤. Systems of Equations (ប្រព័ន្ធសមីការ)",
        theory: "ប្រព័ន្ធសមីការ ២ ជាមួយ ២ variables:\n• វិធី Substitution: ស្ទួនតម្លៃ\n• វិធី Elimination: លប់ variable មួយ",
        formula: "{ ax + by = c\n{ dx + ey = f",
        example: "ដោះស្រាយ: { x + y = 5\n             { x - y = 1\n→ បន្ថែម: 2x = 6 → x = 3\n→ y = 5 - 3 = 2 ✓",
        practice: [
          { q: "{ x + y = 10\n  { x - y = 2",       a: "x=6, y=4",  hint: "2x=12 → x=6" },
          { q: "{ 2x + y = 7\n  { x + y = 4",        a: "x=3, y=1",  hint: "ដក: x=3" },
          { q: "{ x + 2y = 8\n  { x - y = 2",        a: "x=4, y=2",  hint: "ដក: 3y=6 → y=2" },
        ],
      },
    ],
  },

  2: {
    intro: "រូបមាត្រ (Geometry) សិក្សាអំពីទំហំ រូបរាង ទីតាំង និងលក្ខណៈនៃអង្គធាតុ។ រូបមាត្រ ២ វិមាត្រ (2D) ផ្តោតលើ ផ្ទៃ ខណៈ ៣ វិមាត្រ (3D) ផ្តោតលើ ទំហំ។",
    sections: [
      {
        title: "១. Triangle (ត្រីកោណ)",
        theory: "ត្រីកោណ ABC:\n• ផ្នូរ (perimeter) = a + b + c\n• ផ្ទៃ (area) = (base × height) / 2\n• ផ្ទៃ Heron: s=(a+b+c)/2, A=√(s(s-a)(s-b)(s-c))\n• ផ្ទៃ Right triangle: A = (leg1 × leg2) / 2",
        formula: "A = ½ × base × height",
        example: "ត្រីកោណ base=8, height=5:\n→ A = ½ × 8 × 5 = 20 cm² ✓",
        practice: [
          { q: "base=10, height=6 → Area?",    a: "30",   hint: "½×10×6=30" },
          { q: "base=7, height=4 → Area?",     a: "14",   hint: "½×7×4=14" },
          { q: "right legs 3,4 → Hypotenuse?", a: "5",    hint: "√(9+16)=5" },
        ],
      },
      {
        title: "២. Circle (រង្វង់)",
        theory: "រង្វង់ radius r:\n• Circumference = 2πr\n• Area = πr²\n• Diameter = 2r\n• π ≈ 3.14159",
        formula: "C = 2πr    A = πr²",
        example: "រង្វង់ r = 7:\n→ C = 2π(7) = 14π ≈ 43.98\n→ A = π(7²) = 49π ≈ 153.94 ✓",
        practice: [
          { q: "r=5 → Area?",          a: "25π ≈ 78.54",  hint: "π×25" },
          { q: "r=10 → Circumference?", a: "20π ≈ 62.83", hint: "2π×10" },
          { q: "diameter=14 → Area?",   a: "49π",          hint: "r=7, π×49" },
        ],
      },
      {
        title: "៣. Rectangle & Parallelogram",
        theory: "Rectangle (length l, width w):\n• Perimeter = 2(l + w)\n• Area = l × w\n\nParallelogram (base b, height h):\n• Area = b × h",
        formula: "A_rect = l × w    A_para = b × h",
        example: "Rectangle l=12, w=5:\n→ P = 2(12+5) = 34\n→ A = 12×5 = 60 cm² ✓",
        practice: [
          { q: "Rectangle 8×6 → Area?",         a: "48",   hint: "8×6" },
          { q: "Rectangle 4×9 → Perimeter?",    a: "26",   hint: "2×(4+9)" },
          { q: "Parallelogram base=10, h=4?",   a: "40",   hint: "10×4" },
        ],
      },
      {
        title: "៤. Volume of 3D Shapes",
        theory: "ទំហំរូប 3D:\n• Cube (a): V = a³\n• Rectangular prism: V = l×w×h\n• Cylinder (r,h): V = πr²h\n• Sphere (r): V = (4/3)πr³",
        formula: "V_cube = a³    V_cylinder = πr²h",
        example: "Cylinder r=3, h=10:\n→ V = π(3²)(10) = 90π ≈ 282.7 cm³ ✓",
        practice: [
          { q: "Cube a=5 → Volume?",           a: "125",       hint: "5³=125" },
          { q: "Box 4×5×6 → Volume?",          a: "120",       hint: "4×5×6" },
          { q: "Cylinder r=2, h=7 → Volume?",  a: "28π≈87.96", hint: "π×4×7" },
        ],
      },
    ],
  },

  3: {
    intro: "ស្ថិតិ (Statistics) គឺជាវិទ្យាសាស្ត្រនៃការប្រមូល វិភាគ និងបង្ហាញទិន្នន័យ ដើម្បីដកស្រង់ information និងធ្វើការសន្និដ្ឋាន។",
    sections: [
      {
        title: "១. Central Tendency (វត្ថុកណ្តាល)",
        theory: "Mean (មធ្យម): ផលបូក ÷ ចំនួនធាតុ\nMedian (មធ្យស្ថ): ធាតុកណ្តាលក្រោយតម្រៀប\nMode (ហ្វ្រេក): ធាតុដែលហ្វ្រេកជាងគេ",
        formula: "Mean = Σxᵢ / n",
        example: "Data: 4, 7, 2, 9, 3\n→ Mean = (4+7+2+9+3)/5 = 25/5 = 5\n→ Sorted: 2,3,4,7,9 → Median = 4\n→ Mode = គ្មាន (ហ្វ្រេកដូចគ្នា) ✓",
        practice: [
          { q: "Data: 3,5,7,5,8 → Mean?",    a: "5.6",  hint: "28/5=5.6" },
          { q: "Data: 2,4,6,8,10 → Median?", a: "6",    hint: "ធាតុទី ៣" },
          { q: "Data: 1,2,2,3,4 → Mode?",    a: "2",    hint: "2 ហ្វ្រេក ២ ដង" },
        ],
      },
      {
        title: "២. Variance & Standard Deviation",
        theory: "Variance (σ²): រំសាយទិន្នន័យ\n→ σ² = Σ(xᵢ - μ)² / n\n\nStandard Deviation (σ):\n→ σ = √(σ²)",
        formula: "σ² = Σ(xᵢ - μ)² / n    σ = √σ²",
        example: "Data: 2, 4, 6   (μ=4)\n→ σ² = [(2-4)²+(4-4)²+(6-4)²]/3\n→ σ² = (4+0+4)/3 = 8/3 ≈ 2.67\n→ σ ≈ 1.63 ✓",
        practice: [
          { q: "Data: 1,3,5 → Mean?",         a: "3",    hint: "9/3" },
          { q: "Data: 1,3,5 → Variance?",     a: "8/3",  hint: "(4+0+4)/3" },
          { q: "σ²=16 → σ=?",                a: "4",    hint: "√16=4" },
        ],
      },
      {
        title: "៣. Frequency Table & Chart",
        theory: "Frequency Table បង្ហាញចំនួនដង ធាតុម្តាយៗ\nRelative Frequency = f / n\nBar Chart, Histogram, Pie Chart\nCumulative Frequency = ផលបូករួម",
        formula: "Relative Frequency = f / n × 100%",
        example: "Grade: A(5), B(10), C(3)\n→ Total = 18\n→ A: 5/18 ≈ 27.8%\n→ B: 10/18 ≈ 55.6%\n→ C: 3/18 ≈ 16.7% ✓",
        practice: [
          { q: "Red:4, Blue:6 total=10. Red%?", a: "40%",  hint: "4/10×100" },
          { q: "n=20, f=5 → Relative freq?",   a: "25%",  hint: "5/20×100" },
          { q: "Cumulative: 3,5,7 → Total?",   a: "15",   hint: "3+5+7" },
        ],
      },
    ],
  },

  4: {
    intro: "ទ្រឹស្តីសំណុំ (Set Theory) ជាគ្រឹះនៃគណិតវិទ្យាទំនើប ដែលសិក្សាអំពី collection នៃ objects ដែលហៅថាធាតុ (elements)។",
    sections: [
      {
        title: "១. Basic Set Operations",
        theory: "Union (A∪B): ធាតុក្នុង A ឬ B ឬទាំងពីរ\nIntersection (A∩B): ធាតុដែលស្ថិតទាំង A និង B\nComplement (Aᶜ): ធាតុ NOT ក្នុង A\nDifference (A-B): ធាតុ A ដែលមិននៅ B",
        formula: "A∪B  A∩B  Aᶜ  A-B",
        example: "A={1,2,3,4}, B={3,4,5,6}\n→ A∪B = {1,2,3,4,5,6}\n→ A∩B = {3,4}\n→ A-B = {1,2} ✓",
        practice: [
          { q: "A={1,2,3}, B={2,3,4} → A∪B?", a: "{1,2,3,4}", hint: "ធាតុទាំងអស់" },
          { q: "A={1,2,3}, B={2,3,4} → A∩B?", a: "{2,3}",     hint: "ធាតុរួម" },
          { q: "A={1,2,3}, B={2,3,4} → A-B?",  a: "{1}",      hint: "A ដកចេញ B" },
        ],
      },
      {
        title: "២. Venn Diagrams",
        theory: "Venn Diagram បង្ហាញទំនាក់ទំនងរវាងសំណុំ:\n• ២ circles ត្រួតគ្នា = A∩B\n• |A∪B| = |A| + |B| - |A∩B|\n• De Morgan: (A∪B)ᶜ = Aᶜ∩Bᶜ",
        formula: "|A∪B| = |A| + |B| - |A∩B|",
        example: "|A|=10, |B|=8, |A∩B|=3\n→ |A∪B| = 10+8-3 = 15 ✓",
        practice: [
          { q: "|A|=7, |B|=5, |A∩B|=2 → |A∪B|?", a: "10",  hint: "7+5-2" },
          { q: "|A∪B|=12, |A|=8, |B|=7 → |A∩B|?", a: "3",  hint: "8+7-12" },
          { q: "|A|=5, |B|=5, A∩B={} → |A∪B|?",   a: "10", hint: "5+5-0" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // ថ្នាក់ទី ១១
  // ─────────────────────────────────────────

  5: {
    intro: "ត្រីកោណមាត្រ (Trigonometry) សិក្សាអំពីទំនាក់ទំនងរវាងមុំ និងផ្នែកនៃត្រីកោណ។ ត្រីកោណមាត្រប្រើនៅក្នុងរូបវិទ្យា ស្ថាបត្យកម្ម អ្នកចូលអវកាស និងច្រើនទៀត។",
    sections: [
      {
        title: "១. Basic Trigonometric Ratios",
        theory: "ក្នុង right triangle (hypotenuse=H, opposite=O, adjacent=A):\n• sin θ = O/H\n• cos θ = A/H\n• tan θ = O/A = sin/cos\n• SOH-CAH-TOA",
        formula: "sin=O/H   cos=A/H   tan=O/A",
        example: "Right triangle: O=3, A=4, H=5\n→ sin θ = 3/5 = 0.6\n→ cos θ = 4/5 = 0.8\n→ tan θ = 3/4 = 0.75 ✓",
        practice: [
          { q: "O=5, H=13 → sin θ?",   a: "5/13",  hint: "O/H" },
          { q: "A=12, H=13 → cos θ?",  a: "12/13", hint: "A/H" },
          { q: "O=7, A=7 → tan θ?",    a: "1",     hint: "7/7=1 → θ=45°" },
        ],
      },
      {
        title: "២. Standard Angles",
        theory: "តម្លៃស្តង់ដារ:\n• sin 0°=0, cos 0°=1\n• sin 30°=½, cos 30°=√3/2\n• sin 45°=√2/2, cos 45°=√2/2\n• sin 60°=√3/2, cos 60°=½\n• sin 90°=1, cos 90°=0",
        formula: "sin²θ + cos²θ = 1",
        example: "sin 60° = √3/2 ≈ 0.866\ncos 30° = √3/2 ≈ 0.866\ntan 45° = 1 ✓",
        practice: [
          { q: "sin 30° = ?",                   a: "1/2",    hint: "ស្តង់ដារ" },
          { q: "cos 60° = ?",                   a: "1/2",    hint: "ស្តង់ដារ" },
          { q: "sin²30° + cos²30° = ?",         a: "1",      hint: "Identity" },
        ],
      },
      {
        title: "៣. Trigonometric Identities",
        theory: "Identities ចំបង:\n• sin²θ + cos²θ = 1\n• tan θ = sin θ / cos θ\n• sin(A+B) = sinA cosB + cosA sinB\n• cos(A+B) = cosA cosB - sinA sinB\n• sin 2A = 2 sinA cosA\n• cos 2A = cos²A - sin²A",
        formula: "sin(A±B) = sinA cosB ± cosA sinB",
        example: "sin 75° = sin(45°+30°)\n= sin45°cos30° + cos45°sin30°\n= (√2/2)(√3/2) + (√2/2)(1/2)\n= √6/4 + √2/4\n= (√6+√2)/4 ✓",
        practice: [
          { q: "sin²θ=0.36 → cos²θ=?",         a: "0.64",  hint: "1-0.36" },
          { q: "sin 2θ = 2×0.5×0.866 = ?",      a: "0.866", hint: "sin60°" },
          { q: "cos 2θ if sinθ=0.6, cosθ=0.8?", a: "0.28",  hint: "0.64-0.36" },
        ],
      },
      {
        title: "៤. Unit Circle",
        theory: "Unit Circle: រង្វង់ radius=1\n• Point P(cos θ, sin θ)\n• Quadrant I: sin>0, cos>0\n• Quadrant II: sin>0, cos<0\n• Quadrant III: sin<0, cos<0\n• Quadrant IV: sin<0, cos>0",
        formula: "x = cos θ    y = sin θ",
        example: "θ = 120° (Quadrant II)\n→ sin 120° = sin 60° = √3/2 > 0\n→ cos 120° = -cos 60° = -1/2 < 0 ✓",
        practice: [
          { q: "sin 150° = ?",    a: "1/2",    hint: "= sin 30°" },
          { q: "cos 180° = ?",    a: "-1",     hint: "Unit circle" },
          { q: "sin 270° = ?",    a: "-1",     hint: "Unit circle bottom" },
        ],
      },
    ],
  },

  6: {
    intro: "វ៉ិចទ័រ (Vectors) គឺជាបរិមាណ ដែលមានទាំង magnitude (ទំហំ) និង direction (ទិសដៅ) ខុសពី scalar ដែលមានតែ magnitude ។",
    sections: [
      {
        title: "១. Vector Basics",
        theory: "Vector ⃗AB = B - A\n• Magnitude: |⃗v| = √(x² + y²)\n• Unit vector: ⃗v/|⃗v|\n• Zero vector: ⃗0 = (0,0)",
        formula: "|⃗v| = √(vₓ² + vᵧ²)",
        example: "⃗v = (3, 4)\n→ |⃗v| = √(9+16) = √25 = 5\n→ Unit vector = (3/5, 4/5) ✓",
        practice: [
          { q: "⃗v=(5,12) → magnitude?",   a: "13",      hint: "√(25+144)" },
          { q: "⃗v=(1,1) → magnitude?",    a: "√2",      hint: "√(1+1)" },
          { q: "⃗v=(6,8) → unit vector?",  a: "(0.6,0.8)", hint: "÷10" },
        ],
      },
      {
        title: "២. Vector Operations",
        theory: "Addition: ⃗u + ⃗v = (u₁+v₁, u₂+v₂)\nSubtraction: ⃗u - ⃗v = (u₁-v₁, u₂-v₂)\nScalar multiply: k⃗v = (kv₁, kv₂)\nDot product: ⃗u·⃗v = u₁v₁ + u₂v₂",
        formula: "⃗u·⃗v = u₁v₁ + u₂v₂ = |⃗u||⃗v|cosθ",
        example: "⃗u=(2,3), ⃗v=(4,1)\n→ ⃗u+⃗v = (6,4)\n→ ⃗u·⃗v = 2×4 + 3×1 = 11 ✓",
        practice: [
          { q: "⃗u=(1,2), ⃗v=(3,4) → ⃗u+⃗v?", a: "(4,6)",  hint: "(1+3,2+4)" },
          { q: "⃗u=(5,3), ⃗v=(2,1) → ⃗u·⃗v?",  a: "13",    hint: "10+3" },
          { q: "k=3, ⃗v=(2,4) → k⃗v?",         a: "(6,12)", hint: "3×each" },
        ],
      },
    ],
  },

  7: {
    intro: "ប្រូបាប (Probability) ជាការគណនាលទ្ធភាពនៃ events ។ ប្រូបាបមានតម្លៃ ០ ដល់ ១ ។ ប្រូបាប ០ = មិនអាចកើត, ១ = ប្រាកដ។",
    sections: [
      {
        title: "១. Basic Probability",
        theory: "P(A) = ចំនួន favorable outcomes / ចំនួន total outcomes\n• 0 ≤ P(A) ≤ 1\n• P(Aᶜ) = 1 - P(A)\n• P(A∪B) = P(A) + P(B) - P(A∩B)",
        formula: "P(A) = n(A) / n(S)",
        example: "ទុយ ១ គ្រាប់ (1-6):\n→ P(even) = 3/6 = 1/2\n→ P(>4) = 2/6 = 1/3 ✓",
        practice: [
          { q: "ថង់: 3 red, 5 blue. P(red)?",       a: "3/8",  hint: "3/(3+5)" },
          { q: "P(A)=0.4 → P(Aᶜ)?",                 a: "0.6",  hint: "1-0.4" },
          { q: "ទុយ: P(1) + P(2) + ... + P(6) = ?", a: "1",    hint: "total=1" },
        ],
      },
      {
        title: "២. Permutation & Combination",
        theory: "Permutation (ចំណាត់): nPr = n!/(n-r)!\n→ ចំណាត់ ដែល order ចំណែក\n\nCombination (ជ្រើស): nCr = n!/[r!(n-r)!]\n→ ជ្រើស ដែល order មិនចំណែក",
        formula: "nPr = n!/(n-r)!    nCr = n!/r!(n-r)!",
        example: "ជ្រើស ២ ពី ៤ (order មិនចំណែក):\n→ 4C2 = 4!/(2!2!) = 24/4 = 6 ways ✓",
        practice: [
          { q: "4P2 = ?",  a: "12",  hint: "4!/2!=12" },
          { q: "5C3 = ?",  a: "10",  hint: "120/12=10" },
          { q: "6C1 = ?",  a: "6",   hint: "6!/1!5!=6" },
        ],
      },
    ],
  },

  8: {
    intro: "លោការីត (Logarithm) គឺជា inverse function នៃ exponential ។ log_b(x)=y មានន័យថា b^y = x ។ លោការីតប្រើក្នុងវិទ្យាសាស្ត្រ ជីវវិទ្យា កុំព្យូទ័រ ។",
    sections: [
      {
        title: "១. Logarithm Definition",
        theory: "log_b(x) = y  ↔  b^y = x\n• Natural log: ln(x) = log_e(x)\n• Common log: log(x) = log₁₀(x)\n• log_b(b) = 1\n• log_b(1) = 0",
        formula: "log_b(x) = y  ↔  b^y = x",
        example: "log₂(8) = ?\n→ 2^y = 8 = 2³\n→ y = 3 ✓\n\nlog₁₀(1000) = 3 ✓",
        practice: [
          { q: "log₂(16) = ?",   a: "4",   hint: "2⁴=16" },
          { q: "log₃(27) = ?",   a: "3",   hint: "3³=27" },
          { q: "log₅(1) = ?",    a: "0",   hint: "5⁰=1" },
        ],
      },
      {
        title: "២. Laws of Logarithm",
        theory: "ច្បាប់លោការីត:\n• log(AB) = log A + log B\n• log(A/B) = log A - log B\n• log(Aⁿ) = n·log A\n• log_b(x) = log(x)/log(b) [Change of base]",
        formula: "log(AB)=logA+logB   log(Aⁿ)=n·logA",
        example: "log₂(32) = log₂(4×8)\n= log₂4 + log₂8\n= 2 + 3 = 5 ✓",
        practice: [
          { q: "log(100×10) = ?",      a: "3",   hint: "log100+log10=2+1" },
          { q: "log₂(2⁵) = ?",         a: "5",   hint: "5·log₂2=5" },
          { q: "log(1000/10) = ?",     a: "2",   hint: "3-1=2" },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // ថ្នាក់ទី ១២
  // ─────────────────────────────────────────

  9: {
    intro: "Limit (លីមីត) គឺជាគំនិតស្នូលនៃ Calculus ។ lim(x→a) f(x) = L មានន័យថា នៅពេល x ចូលទៅជិត a, f(x) ចូលទៅជិត L ។",
    sections: [
      {
        title: "១. Definition of Limit",
        theory: "lim(x→a) f(x) = L\n• Left limit: lim(x→a⁻)\n• Right limit: lim(x→a⁺)\n• Limit exists ⟺ left = right\n• Direct substitution: ដាក់ x=a (ប្រសិនមិន 0/0)",
        formula: "lim(x→a) f(x) = f(a)  [ប្រសិនបើ f continuous at a]",
        example: "lim(x→3) (x² + 1)\n= 3² + 1 = 10 ✓\n\nlim(x→2) (x²-4)/(x-2)\n= lim(x→2) (x+2) = 4 ✓",
        practice: [
          { q: "lim(x→2) (3x+1) = ?",        a: "7",  hint: "3(2)+1" },
          { q: "lim(x→1) (x²-1)/(x-1) = ?",  a: "2",  hint: "(x+1)→2" },
          { q: "lim(x→0) (x²+5x)/x = ?",     a: "5",  hint: "x+5→5" },
        ],
      },
      {
        title: "២. Limit Laws & L'Hôpital",
        theory: "Limit Laws:\n• lim[f+g] = lim f + lim g\n• lim[fg] = lim f × lim g\n• lim[f/g] = lim f / lim g (g≠0)\n\nL'Hôpital Rule (0/0 ឬ ∞/∞):\nlim f/g = lim f'/g'",
        formula: "lim f(x)/g(x) = lim f'(x)/g'(x)  [0/0 form]",
        example: "lim(x→0) sin(x)/x = ?\n→ 0/0 form → L'Hôpital\n→ lim cos(x)/1 = cos(0) = 1 ✓",
        practice: [
          { q: "lim(x→∞) 1/x = ?",             a: "0",   hint: "→ 0" },
          { q: "lim(x→0) (e^x-1)/x = ?",       a: "1",   hint: "L'Hopital: e^x/1=1" },
          { q: "lim(x→∞) (2x²)/(x²+1) = ?",   a: "2",   hint: "ចែក x²: 2/(1+0)" },
        ],
      },
      {
        title: "៣. Continuity",
        theory: "f continuous at x=a ប្រសិនបើ:\n1. f(a) defined\n2. lim(x→a) f(x) exists\n3. lim(x→a) f(x) = f(a)\n\nTypes of discontinuity:\n• Removable: lim exists ≠ f(a)\n• Jump: left ≠ right limit\n• Infinite: lim = ±∞",
        formula: "f continuous ⟺ lim(x→a) f(x) = f(a)",
        example: "f(x) = (x²-4)/(x-2) discontinuous at x=2\n→ Removable: fill in f(2)=4 ✓",
        practice: [
          { q: "f(x)=x² continuous at x=3?",   a: "Yes", hint: "poly ✓" },
          { q: "f(x)=1/x continuous at x=0?",  a: "No",  hint: "undefined" },
          { q: "Limit from both sides equal → ?", a: "Continuous", hint: "definition" },
        ],
      },
    ],
  },

  10: {
    intro: "ដេរីវេ (Derivative) វាស់វែង rate of change នៃ function ។ f'(x) = lim(h→0) [f(x+h)-f(x)]/h ។ ដេរីវេបង្ហាញ slope នៃ tangent line ។",
    sections: [
      {
        title: "១. Basic Differentiation Rules",
        theory: "ច្បាប់ derivative:\n• Constant: d/dx(c) = 0\n• Power: d/dx(xⁿ) = nxⁿ⁻¹\n• Sum: (f+g)' = f' + g'\n• Constant multiple: (cf)' = cf'\n• e^x: d/dx(eˣ) = eˣ\n• ln x: d/dx(ln x) = 1/x",
        formula: "d/dx(xⁿ) = nxⁿ⁻¹",
        example: "f(x) = 3x⁴ - 2x² + 5\n→ f'(x) = 12x³ - 4x + 0\n→ f'(x) = 12x³ - 4x ✓",
        practice: [
          { q: "f(x)=x⁵ → f'(x)?",        a: "5x⁴",     hint: "power rule" },
          { q: "f(x)=7 → f'(x)?",          a: "0",       hint: "constant" },
          { q: "f(x)=3x²+2x → f'(x)?",    a: "6x+2",    hint: "sum rule" },
        ],
      },
      {
        title: "២. Product & Quotient Rule",
        theory: "Product Rule: (fg)' = f'g + fg'\n\nQuotient Rule: (f/g)' = (f'g - fg') / g²\n\nChain Rule: d/dx[f(g(x))] = f'(g(x))·g'(x)",
        formula: "(fg)' = f'g + fg'    (f/g)' = (f'g-fg')/g²",
        example: "f(x) = x²·sin(x)\n→ f'(x) = 2x·sin(x) + x²·cos(x) ✓\n\ng(x) = x²/(x+1)\n→ g'(x) = [2x(x+1) - x²] / (x+1)²",
        practice: [
          { q: "f=x², g=x³ → (fg)'?",       a: "5x⁴",       hint: "2x·x³+x²·3x²" },
          { q: "f=eˣ·x → f'?",              a: "eˣ(x+1)",    hint: "eˣ·x+eˣ·1" },
          { q: "Chain: f(x)=(x²+1)³ → f'?", a: "6x(x²+1)²", hint: "3(x²+1)²·2x" },
        ],
      },
      {
        title: "៣. Trig Derivatives",
        theory: "d/dx(sin x) = cos x\nd/dx(cos x) = -sin x\nd/dx(tan x) = sec²x\nd/dx(cot x) = -csc²x\nd/dx(sec x) = sec x·tan x\nd/dx(csc x) = -csc x·cot x",
        formula: "d/dx(sin x)=cos x    d/dx(cos x)=-sin x",
        example: "f(x) = 3sin(x) + 2cos(x)\n→ f'(x) = 3cos(x) - 2sin(x) ✓",
        practice: [
          { q: "d/dx(sin x) = ?",          a: "cos x",   hint: "standard" },
          { q: "d/dx(cos 2x) = ?",         a: "-2sin 2x", hint: "chain rule" },
          { q: "f(x)=tan x → f'(x)?",     a: "sec²x",   hint: "standard" },
        ],
      },
      {
        title: "៤. Application — Max/Min",
        theory: "Critical points: f'(x) = 0\n• f''(x) > 0 → local minimum\n• f''(x) < 0 → local maximum\n• f''(x) = 0 → inflection point\n\nOptimization: រក max/min ក្នុង interval",
        formula: "Critical point: f'(x) = 0    Test: f''(x)",
        example: "f(x) = x³ - 3x\n→ f'(x) = 3x² - 3 = 0 → x = ±1\n→ f''(1)=6>0 → min at x=1\n→ f''(-1)=-6<0 → max at x=-1 ✓",
        practice: [
          { q: "f=x²-4x → critical point?",   a: "x=2",    hint: "f'=2x-4=0" },
          { q: "f=x²-4x → min or max?",       a: "min",    hint: "f''=2>0" },
          { q: "f=-x²+6x → max value?",       a: "9",      hint: "x=3, f(3)=9" },
        ],
      },
    ],
  },

  11: {
    intro: "អាំងតេក្រាល (Integral) គឺជា inverse operation នៃ derivative ។ Definite integral = ផ្ទៃ under curve ។ Indefinite integral = antiderivative + C ។",
    sections: [
      {
        title: "១. Indefinite Integral (Antiderivative)",
        theory: "∫f(x)dx = F(x) + C, ដែល F'(x) = f(x)\n\nច្បាប់ integration:\n• ∫xⁿdx = xⁿ⁺¹/(n+1) + C (n≠-1)\n• ∫eˣdx = eˣ + C\n• ∫1/x dx = ln|x| + C\n• ∫cos x dx = sin x + C\n• ∫sin x dx = -cos x + C",
        formula: "∫xⁿdx = xⁿ⁺¹/(n+1) + C",
        example: "∫(3x² + 2x) dx\n= x³ + x² + C ✓\n\n∫5x⁴ dx = x⁵ + C ✓",
        practice: [
          { q: "∫x³ dx = ?",        a: "x⁴/4 + C",   hint: "power rule" },
          { q: "∫6x² dx = ?",       a: "2x³ + C",    hint: "6·x³/3" },
          { q: "∫eˣ dx = ?",        a: "eˣ + C",     hint: "standard" },
        ],
      },
      {
        title: "២. Definite Integral",
        theory: "∫[a,b] f(x)dx = F(b) - F(a)\n\nFundamental Theorem of Calculus:\n∫[a,b] f(x)dx = F(b) - F(a)\n→ ផ្ទៃ under f(x) ពី x=a ដល់ x=b",
        formula: "∫[a,b] f(x)dx = F(b) - F(a)",
        example: "∫[0,3] x² dx\n= [x³/3]₀³\n= 27/3 - 0\n= 9 ✓",
        practice: [
          { q: "∫[0,2] x dx = ?",       a: "2",    hint: "[x²/2]₀²=2-0" },
          { q: "∫[1,3] 2x dx = ?",      a: "8",    hint: "[x²]₁³=9-1" },
          { q: "∫[0,1] eˣ dx = ?",      a: "e-1",  hint: "[eˣ]₀¹=e-1" },
        ],
      },
      {
        title: "៣. Area Between Curves",
        theory: "ផ្ទៃ between f(x) and g(x):\nA = ∫[a,b] |f(x) - g(x)| dx\n\nប្រសិនបើ f(x) ≥ g(x) ក្នុង [a,b]:\nA = ∫[a,b] [f(x) - g(x)] dx",
        formula: "A = ∫[a,b] [f(x) - g(x)] dx",
        example: "ផ្ទៃ between y=x² and y=x:\n→ Intersect: x²=x → x=0,1\n→ A = ∫[0,1](x-x²)dx\n= [x²/2 - x³/3]₀¹ = 1/6 ✓",
        practice: [
          { q: "Area under y=x from 0 to 4?",     a: "8",   hint: "∫[0,4]x dx=[x²/2]=8" },
          { q: "Area under y=x² from 0 to 3?",   a: "9",   hint: "[x³/3]₀³=9" },
          { q: "∫[0,2](4-x²)dx = ?",             a: "16/3", hint: "[4x-x³/3]₀²" },
        ],
      },
    ],
  },

  12: {
    intro: "ចំនួនកុំផ្លិច (Complex Numbers) គឺជាការពង្រីកនៃ real numbers ដោយបន្ថែម i = √(-1) ។ Complex number: z = a + bi ។",
    sections: [
      {
        title: "១. Complex Number Basics",
        theory: "z = a + bi\n• a = real part, b = imaginary part\n• i = √(-1),  i² = -1\n• Conjugate: z̄ = a - bi\n• Modulus: |z| = √(a² + b²)\n• Addition: (a+bi)+(c+di) = (a+c)+(b+d)i",
        formula: "z = a + bi    |z| = √(a²+b²)    i² = -1",
        example: "z = 3 + 4i\n→ z̄ = 3 - 4i\n→ |z| = √(9+16) = 5 ✓\n\n(2+3i)+(1+i) = 3+4i ✓",
        practice: [
          { q: "z=5+12i → |z|?",           a: "13",       hint: "√(25+144)" },
          { q: "z=3+4i → conjugate?",       a: "3-4i",     hint: "flip sign of i" },
          { q: "(1+i)+(2+3i) = ?",          a: "3+4i",     hint: "add separately" },
        ],
      },
      {
        title: "២. Multiplication & Division",
        theory: "Multiplication: (a+bi)(c+di) = (ac-bd)+(ad+bc)i\n  [use i²=-1]\n\nDivision: (a+bi)/(c+di)\n  = (a+bi)(c-di) / (c²+d²)\n  [គុណ conjugate]",
        formula: "(a+bi)(c+di) = (ac-bd)+(ad+bc)i",
        example: "(2+3i)(1+2i)\n= 2+4i+3i+6i²\n= 2+7i+6(-1)\n= -4+7i ✓",
        practice: [
          { q: "i² = ?",                    a: "-1",        hint: "definition" },
          { q: "(1+i)(1-i) = ?",            a: "2",         hint: "1+1=2, i²=-1" },
          { q: "(2+i)(3+2i) = ?",           a: "4+7i",      hint: "6+4i+3i+2i²=4+7i" },
        ],
      },
      {
        title: "៣. Polar Form & Euler's Formula",
        theory: "Polar form: z = r(cos θ + i sin θ)\n• r = |z| = modulus\n• θ = arg(z) = argument\n\nEuler's formula: e^(iθ) = cos θ + i sin θ\nDe Moivre: (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)",
        formula: "z = re^(iθ) = r(cosθ + i sinθ)",
        example: "z = 1 + i\n→ r = √2, θ = 45°\n→ z = √2(cos45° + i sin45°)\n→ z = √2·e^(iπ/4) ✓",
        practice: [
          { q: "z=1+i → modulus?",          a: "√2",    hint: "√(1+1)" },
          { q: "e^(iπ) = ?",                a: "-1",    hint: "Euler: cos π+i sin π" },
          { q: "z=√3+i → argument θ?",      a: "30°",   hint: "tan θ=1/√3" },
        ],
      },
    ],
  },
};

// ============================================================
// Practice Component
// ============================================================
function PracticeItem({ item }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="p-4 border border-slate-200 rounded-lg">
      <p className="mb-3 text-sm font-medium text-slate-700 whitespace-pre-line">🖊 {item.q}</p>
      {revealed ? (
        <div className="space-y-2">
          <div className="gap-2 px-3 py-2 bg-green-50 border border-green-100 rounded-lg flex items-start">
            <CheckCircle size={16} className="flex-shrink-0 mt-0.5 text-green-600" />
            <span className="text-sm text-green-800 font-semibold">{item.a}</span>
          </div>
          <p className="text-xs text-slate-500 pl-1">💡 {item.hint}</p>
        </div>
      ) : (
        <button
          onClick={() => setRevealed(true)}
          className="px-3 py-1.5 text-sm text-green-600 font-medium border border-green-300 rounded-lg hover:text-green-700 hover:bg-green-50 transition-colors"
        >
          បង្ហាញចម្លើយ
        </button>
      )}
    </div>
  );
}

// ============================================================
// Section Component
// ============================================================
function LessonSection({ section, index }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="px-6 py-4 w-full justify-between text-left flex items-center hover:bg-slate-50 transition-colors"
      >
        <h2 className="text-base font-semibold text-slate-800">{section.title}</h2>
        <span className={`text-slate-400 transition-transform ${open ? "rotate-90" : ""}`}>
          <ChevronRight size={18} />
        </span>
      </button>

      {open && (
        <div className="px-6 pb-6 pt-5 border-t border-slate-100 space-y-5">

          {/* Theory */}
          <div>
            <div className="gap-2 mb-2 text-sm font-semibold text-blue-700 flex items-center">
              <BookOpen size={15} /> ទ្រឹស្តី
            </div>
            <div className="px-4 py-3 bg-blue-50 border border-blue-100 rounded-lg">
              <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{section.theory}</p>
            </div>
          </div>

          {/* Formula */}
          <div>
            <div className="gap-2 mb-2 text-sm font-semibold text-purple-700 flex items-center">
              <FlaskConical size={15} /> រូបមន្ត
            </div>
            <div className="px-4 py-3 bg-purple-50 border border-purple-200 rounded-lg font-mono text-sm text-purple-900 whitespace-pre-line">
              {section.formula}
            </div>
          </div>

          {/* Example */}
          <div>
            <div className="gap-2 mb-2 text-sm font-semibold text-green-700 flex items-center">
              <Lightbulb size={15} /> ឧទាហរណ៍
            </div>
            <div className="px-4 py-3 bg-green-50 border border-green-100 rounded-lg font-mono text-sm text-green-800 whitespace-pre-line">
              {section.example}
            </div>
          </div>

          {/* Practice */}
          {section.practice?.length > 0 && (
            <div>
              <div className="gap-2 mb-3 text-sm font-semibold text-orange-700 flex items-center">
                <PenLine size={15} /> លំហាត់អនុវត្ត
              </div>
              <div className="space-y-3">
                {section.practice.map((item, i) => (
                  <PracticeItem key={i} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
// Main Page
// ============================================================
export default function LessonDetail() {
  const { id } = useParams();
  const lesson = allLessons.find((l) => l.id === parseInt(id));

  if (!lesson) {
    return (
      <div className="flex-col min-h-screen flex">
        <Navbar />
        <div className="flex-1 justify-center text-center flex items-center">
          <div>
            <p className="mb-4 text-5xl">😕</p>
            <p className="text-slate-600">រករកមើលមេរៀននេះ</p>
            <Link to="/lessons" className="mt-4 btn-primary inline-block">ត្រឡប់ទៅ Lessons</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const content   = lessonContent[lesson.id];
  const gradeLabel = { 10: "ថ្នាក់ទី ១០", 11: "ថ្នាក់ទី ១១", 12: "ថ្នាក់ទី ១២" };
  const totalSections = content?.sections?.length || 0;
  const totalPractice = content?.sections?.reduce((sum, s) => sum + (s.practice?.length || 0), 0) || 0;

  return (
    <div className="flex-col min-h-screen flex">
      <Navbar />

      {/* Breadcrumb */}
      <div className="py-3 px-4 bg-white border-b border-slate-100">
        <div className="gap-2 max-w-4xl mx-auto text-sm text-slate-500 flex items-center">
          <Link to="/lessons" className="gap-1 hover:text-green-600 flex items-center">
            <ArrowLeft size={14} /> មេរៀន
          </Link>
          <ChevronRight size={14} />
          <span className="text-slate-700">{lesson.title}</span>
        </div>
      </div>

      {/* Hero */}
      <div className="py-10 px-4 bg-gradient-to-r text-white from-green-700 to-green-600">
        <div className="max-w-4xl mx-auto">
          <span className="px-3 py-1 mb-3 text-xs font-semibold rounded-full inline-block"
            style={{ background: "rgba(255,255,255,0.2)" }}>
            {gradeLabel[lesson.grade]}
          </span>
          <h1 className="mb-2 text-3xl font-bold">{lesson.title}</h1>
          <p className="mb-4 text-green-100">{lesson.description}</p>
          <div className="flex-wrap gap-4 text-sm text-green-200 flex items-center">
            <span className="gap-1 flex items-center"><Clock size={14} /> {lesson.duration}</span>
            <span className="gap-1 flex items-center"><BookOpen size={14} /> {totalSections} topics</span>
            <span className="gap-1 flex items-center"><PenLine size={14} /> {totalPractice} លំហាត់</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-10 max-w-4xl mx-auto w-full">
        {content ? (
          <div className="space-y-4">
            <p className="mb-6 text-slate-600 text-base leading-relaxed">{content.intro}</p>
            {content.sections.map((sec, i) => (
              <LessonSection key={i} section={sec} index={i} />
            ))}
          </div>
        ) : (
          <div className="p-10 card text-center text-slate-400">
            <p className="mb-3 text-4xl">📝</p>
            <p>មាតិកាមេរៀននេះកំពុងរៀបចំ...</p>
          </div>
        )}

        <div className="mt-10 gap-3 flex">
          <Link to="/lessons" className="btn-secondary">← ត្រឡប់ Lessons</Link>
          <Link to="/quiz" className="btn-primary">ធ្វើ Quiz →</Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}