import { CheckCircle, XCircle } from "lucide-react";

const optionLetters = ["A", "B", "C", "D"];

export default function QuizCard({ question, selected, onSelect, showResult }) {
  const { text, options, correct, explanation } = question;

  return (
    <div className="p-6 card">
      <p className="mb-5 text-base font-semibold text-slate-800 leading-relaxed">{text}</p>

      <div className="space-y-3">
        {options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect  = i === correct;

          let style = "border border-slate-200 bg-white hover:border-green-400 hover:bg-green-50 cursor-pointer";

          if (showResult) {
            if (isCorrect)   style = "border-2 border-green-500 bg-green-50 cursor-default";
            else if (isSelected) style = "border-2 border-red-400 bg-red-50 cursor-default";
            else                 style = "border border-slate-200 bg-white cursor-default opacity-60";
          } else if (isSelected) {
            style = "border-2 border-green-500 bg-green-50 cursor-pointer";
          }

          return (
            <button
              key={i}
              onClick={() => !showResult && onSelect(i)}
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${style}`}
            >
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                isSelected && !showResult ? "bg-green-500 text-white" : "bg-slate-100 text-slate-600"
              }`}>
                {optionLetters[i]}
              </span>
              <span className="text-sm">{opt}</span>
              {showResult && isCorrect   && <CheckCircle size={18} className="text-green-500 ml-auto" />}
              {showResult && isSelected && !isCorrect && <XCircle size={18} className="text-red-400 ml-auto" />}
            </button>
          );
        })}
      </div>

      {showResult && explanation && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-800">
          💡 <strong>ការពន្យល់:</strong> {explanation}
        </div>
      )}
    </div>
  );
}
