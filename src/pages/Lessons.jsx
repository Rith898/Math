import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LessonCard from "../components/LessonCard";
import { Search } from "lucide-react";

export const allLessons = [
  { id: 1,  grade: 10, title: "Algebra — ពីជគណិត",          description: "Linear Equations, Quadratic, Polynomial Functions",       duration: "4 ម៉ោង", topics: ["Linear Eq.", "Quadratic", "Polynomial"] },
  { id: 2,  grade: 10, title: "Geometry — រូបមាត្រ",         description: "Circle, Triangle, Parallelogram, Area, Volume",           duration: "3 ម៉ោង", topics: ["Circle", "Triangle", "Area"] },
  { id: 3,  grade: 10, title: "Statistics — ស្ថិតិ",          description: "Mean, Median, Mode, Variance, Bar Chart",                 duration: "2 ម៉ោង", topics: ["Mean", "Median", "Mode"] },
  { id: 4,  grade: 10, title: "Sets — សំណុំ",                description: "Union, Intersection, Complement, Venn Diagram",           duration: "2 ម៉ោង", topics: ["Union", "Intersection", "Venn"] },
  { id: 5,  grade: 11, title: "Trigonometry — ត្រីកោណមាត្រ", description: "sin, cos, tan, Unit Circle, Identities",                  duration: "5 ម៉ោង", topics: ["sin/cos/tan", "Unit Circle", "Identities"] },
  { id: 6,  grade: 11, title: "Vectors — វ៉ិចទ័រ",           description: "Vector operations, Dot product, Cross product",           duration: "3 ម៉ោង", topics: ["Dot Product", "Magnitude", "Direction"] },
  { id: 7,  grade: 11, title: "Probability — ប្រូបាប",        description: "Events, Permutation, Combination, Binomial",             duration: "4 ម៉ោង", topics: ["Permutation", "Combination", "Events"] },
  { id: 8,  grade: 11, title: "Logarithm — លោការីត",         description: "Log Laws, Natural Log, Exponential Equations",           duration: "3 ម៉ោង", topics: ["log", "ln", "Exp Equation"] },
  { id: 9,  grade: 12, title: "Limits — លីមីត",              description: "Limits of functions, L'Hopital's Rule, Continuity",      duration: "3 ម៉ោង", topics: ["Limit", "Continuity", "L'Hopital"] },
  { id: 10, grade: 12, title: "Derivatives — ដេរីវេ",        description: "Differentiation Rules, Chain Rule, Implicit",            duration: "5 ម៉ោង", topics: ["Power Rule", "Chain Rule", "Implicit"] },
  { id: 11, grade: 12, title: "Integrals — អាំងតេក្រាល",    description: "Indefinite, Definite, Area under curve",                 duration: "5 ម៉ោង", topics: ["Indefinite", "Definite", "Area"] },
  { id: 12, grade: 12, title: "Complex Numbers",               description: "Real, Imaginary, Polar Form, Euler's Formula",           duration: "4 ម៉ោង", topics: ["Imaginary", "Polar", "Euler"] },
];

const grades = [
  { value: "all", label: "ទាំងអស់" },
  { value: 10,    label: "ថ្នាក់ ១០" },
  { value: 11,    label: "ថ្នាក់ ១១" },
  { value: 12,    label: "ថ្នាក់ ១២" },
];

export default function Lessons() {
  const [selectedGrade, setSelectedGrade] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = allLessons.filter((l) => {
    const matchGrade = selectedGrade === "all" || l.grade === selectedGrade;
    const matchSearch = l.title.toLowerCase().includes(search.toLowerCase());
    return matchGrade && matchSearch;
  });

  return (
    <div className="flex-col min-h-screen flex">
      <Navbar />

      {/* Header */}
      <div className="py-8 px-4 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto">
          <h1 className="mb-1 text-2xl font-bold text-slate-800">មេរៀន</h1>
          <p className="text-slate-500">
            មេរៀនគណិតវិទ្យា {allLessons.length} chapters | ថ្នាក់ ១០–១២
          </p>
        </div>
      </div>

      <div className="flex-1 px-4 py-8 max-w-6xl mx-auto w-full">

        {/* Filters */}
        <div className="flex-col gap-3 mb-8 flex sm:flex-row">
          {/* Grade filter */}
          <div className="flex-wrap gap-2 flex">
            {grades.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setSelectedGrade(value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedGrade === value
                    ? "bg-green-600 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-green-400"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative sm:ml-auto">
            <Search size={16} className="top-1/2 text-slate-400 absolute left-3 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ស្វែងរកមេរៀន..."
              className="w-64 input-field pl-9"
            />
          </div>
        </div>

        {/* Count */}
        <p className="mb-4 text-sm text-slate-400">
          បង្ហាញ {filtered.length} មេរៀន
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-slate-400">
            <span className="mb-3 text-5xl block">🔍</span>
            <p>រកមិនឃើញមេរៀននេះទេ</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}