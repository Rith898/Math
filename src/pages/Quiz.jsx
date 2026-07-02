import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import QuizCard from "../components/QuizCard";
import { Trophy, RotateCcw, ChevronRight } from "lucide-react";

const quizData = [
  {
    id: 1,
    text: "2x + 4 = 10 ។ x = ?",
    options: ["x = 2", "x = 3", "x = 4", "x = 7"],
    correct: 1,
    explanation: "2x = 10 - 4 = 6 → x = 3",
    grade: 10,
    topic: "Algebra",
  },
  {
    id: 2,
    text: "ប្រភាគ sin(30°) = ?",
    options: ["1/2", "√2/2", "√3/2", "1"],
    correct: 0,
    explanation: "sin(30°) = 1/2 គឺជាតម្លៃស្តង់ដារ ក្នុង Unit Circle",
    grade: 11,
    topic: "Trigonometry",
  },
  {
    id: 3,
    text: "d/dx (x³) = ?",
    options: ["x²", "3x²", "3x", "x³"],
    correct: 1,
    explanation: "Power rule: d/dx(xⁿ) = n·xⁿ⁻¹ → d/dx(x³) = 3x²",
    grade: 12,
    topic: "Calculus",
  },
  {
    id: 4,
    text: "log₁₀(1000) = ?",
    options: ["2", "3", "4", "10"],
    correct: 1,
    explanation: "10³ = 1000 ដូចេ្នះ log₁₀(1000) = 3",
    grade: 11,
    topic: "Logarithm",
  },
  {
    id: 5,
    text: "∫ 2x dx = ?",
    options: ["x² + C", "2x² + C", "x + C", "2 + C"],
    correct: 0,
    explanation: "∫ 2x dx = 2·(x²/2) + C = x² + C",
    grade: 12,
    topic: "Integral",
  },
  {
    id: 6,
    text: "ប្រភាគ cos(60°) = ?",
    options: ["√3/2", "1/2", "√2/2", "0"],
    correct: 1,
    explanation: "cos(60°) = 1/2 គឺជាតម្លៃស្តង់ដារ",
    grade: 11,
    topic: "Trigonometry",
  },
  {
    id: 7,
    text: "A = {1,2,3}, B = {2,3,4} → A∩B = ?",
    options: ["{1,2,3,4}", "{2,3}", "{1,4}", "{}"],
    correct: 1,
    explanation: "Intersection = ធាតុដែលស្ថិតនៅក្នុងទាំង A និង B = {2,3}",
    grade: 10,
    topic: "Sets",
  },
  {
    id: 8,
    text: "lim(x→2) (x²-4)/(x-2) = ?",
    options: ["0", "2", "4", "∞"],
    correct: 2,
    explanation: "(x²-4)/(x-2) = (x+2)(x-2)/(x-2) = x+2 → 2+2 = 4",
    grade: 12,
    topic: "Limits",
  },
];

export default function Quiz() {
  const [current, setCurrent]   = useState(0);
  const [answers, setAnswers]   = useState({});
  const [showResult, setShowResult] = useState(false);
  const [done, setDone]         = useState(false);

  const question = quizData[current];
  const selected = answers[current];
  const isAnswered = selected !== undefined;

  const handleSelect = (i) => {
    if (isAnswered) return;
    setAnswers({ ...answers, [current]: i });
    setShowResult(true);
  };

  const handleNext = () => {
    if (current < quizData.length - 1) {
      setCurrent(current + 1);
      setShowResult(answers[current + 1] !== undefined);
    } else {
      setDone(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setAnswers({});
    setShowResult(false);
    setDone(false);
  };

  const score = quizData.reduce((acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0), 0);
  const pct   = Math.round((score / quizData.length) * 100);

  if (done) {
    const emoji  = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📚";
    const remark = pct >= 80 ? "ពូកែណាស់!" : pct >= 50 ? "ល្អ! រៀនបន្ថែមបន្តិចទៀត" : "ត្រូវការរៀនបន្ថែម";
    return (
      <div className="flex-col min-h-screen flex">
        <Navbar />
        <div className="flex-1 px-4 py-16 justify-center flex items-center">
          <div className="p-10 card text-center max-w-md w-full">
            <div className="mb-4 text-6xl">{emoji}</div>
            <h2 className="mb-1 text-2xl font-bold text-slate-800">{remark}</h2>
            <p className="mb-6 text-slate-500">អ្នកបានសម្រេច {score}/{quizData.length} ចំណុច</p>

            <div className="mb-6 w-32 h-32 mx-auto relative">
              <svg viewBox="0 0 36 36" className="rotate-[-90deg]">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15.9" fill="none"
                  stroke={pct >= 80 ? "#16a34a" : pct >= 50 ? "#d97706" : "#dc2626"}
                  strokeWidth="3"
                  strokeDasharray={`${pct} ${100 - pct}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex-col justify-center absolute inset-0 flex items-center">
                <span className="text-2xl font-bold text-slate-800">{pct}%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8 text-sm">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{score}</div>
                <div className="text-green-700">ត្រូវ</div>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-500">{quizData.length - score}</div>
                <div className="text-red-600">ខុស</div>
              </div>
            </div>

            <button onClick={handleRestart} className="gap-2 btn-primary mx-auto flex items-center">
              <RotateCcw size={16} /> ធ្វើម្តងទៀត
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex-col min-h-screen flex">
      <Navbar />

      <div className="flex-1 px-4 py-10 max-w-2xl mx-auto w-full">
        <div className="mb-6 justify-between flex items-center">
          <h1 className="gap-2 text-xl font-bold text-slate-800 flex items-center">
            <Trophy size={20} className="text-yellow-500" />
            Quiz
          </h1>
          <span className="px-3 py-1 text-sm text-slate-500 bg-slate-100 rounded-full">
            {current + 1} / {quizData.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / quizData.length) * 100}%` }}
          />
        </div>

        {/* Topic badge */}
        <div className="mb-4">
          <span className="px-3 py-1 text-xs bg-blue-50 text-blue-600 font-semibold rounded-full">
            {question.topic} · ថ្នាក់ {question.grade}
          </span>
        </div>

        <QuizCard
          question={question}
          selected={selected}
          onSelect={handleSelect}
          showResult={showResult}
        />

        {showResult && (
          <div className="mt-4 justify-end flex">
            <button onClick={handleNext} className="gap-1.5 btn-primary flex items-center">
              {current < quizData.length - 1 ? "សំណួរបន្ទាប់" : "មើលលទ្ធផល"}
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
