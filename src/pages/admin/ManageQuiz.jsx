import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Trash2, X, Check, ChevronDown, ChevronUp } from "lucide-react";

const initial = [
  { id: 1, text: "2x + 4 = 10 ។ x = ?", options: ["x=2","x=3","x=4","x=7"], correct: 1, grade: 10, topic: "Algebra", explanation: "2x=6 → x=3" },
  { id: 2, text: "sin(30°) = ?",          options: ["1/2","√2/2","√3/2","1"], correct: 0, grade: 11, topic: "Trigonometry", explanation: "sin(30°)=1/2" },
  { id: 3, text: "d/dx(x³) = ?",          options: ["x²","3x²","3x","x³"],   correct: 1, grade: 12, topic: "Calculus", explanation: "Power rule: 3x²" },
];

const blank = { text: "", options: ["","","",""], correct: 0, grade: 10, topic: "", explanation: "" };

export default function ManageQuiz() {
  const [questions, setQuestions] = useState(initial);
  const [form, setForm]           = useState({ ...blank });
  const [showForm, setShowForm]   = useState(false);
  const [expanded, setExpanded]   = useState(null);

  const setOpt = (i, val) => setForm({ ...form, options: form.options.map((o, idx) => idx === i ? val : o) });

  const handleAdd = () => {
    if (!form.text || form.options.some((o) => !o)) return;
    setQuestions([...questions, { ...form, id: Date.now(), grade: parseInt(form.grade) }]);
    setForm({ ...blank });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (confirm("លុបសំណួរ?")) setQuestions(questions.filter((q) => q.id !== id));
  };

  const gradeBadge = { 10: "grade-badge-10", 11: "grade-badge-11", 12: "grade-badge-12" };
  const letters    = ["A", "B", "C", "D"];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-green-700 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3"><span className="text-xl">📐</span><span className="font-bold">Admin — Quiz</span></div>
        <Link to="/admin" className="text-sm text-green-200 hover:text-white">← Dashboard</Link>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-slate-800">គ្រប់គ្រងសំណួរ ({questions.length})</h1>
          <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-1.5">
            <Plus size={16} /> បន្ថែមសំណួរ
          </button>
        </div>

        {showForm && (
          <div className="card p-6 mb-6 border-l-4 border-l-purple-500">
            <h3 className="font-semibold text-slate-800 mb-4">សំណួរថ្មី</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">សំណួរ</label>
                <input value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} className="input-field" placeholder="2 + 2 = ?" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[0,1,2,3].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${form.correct === i ? "bg-green-500 text-white" : "bg-slate-100 text-slate-600"}`}>
                      {letters[i]}
                    </span>
                    <input value={form.options[i]} onChange={(e) => setOpt(i, e.target.value)} className="input-field" placeholder={`ចម្លើយ ${letters[i]}`} />
                    <input type="radio" name="correct" checked={form.correct === i} onChange={() => setForm({ ...form, correct: i })} title="ជ្រើសចម្លើយត្រូវ" />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">ថ្នាក់</label>
                  <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} className="input-field">
                    <option value={10}>ថ្នាក់ ១០</option>
                    <option value={11}>ថ្នាក់ ១១</option>
                    <option value={12}>ថ្នាក់ ១២</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Topic</label>
                  <input value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} className="input-field" placeholder="Algebra" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">ការពន្យល់</label>
                <input value={form.explanation} onChange={(e) => setForm({ ...form, explanation: e.target.value })} className="input-field" placeholder="ពន្យល់ចម្លើយ..." />
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={handleAdd} className="btn-primary flex items-center gap-1.5"><Check size={15}/> រក្សាទុក</button>
              <button onClick={() => setShowForm(false)} className="btn-secondary flex items-center gap-1.5"><X size={15}/> បោះបង់</button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {questions.map((q, idx) => (
            <div key={q.id} className="card overflow-hidden">
              <div
                className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-slate-50"
                onClick={() => setExpanded(expanded === q.id ? null : q.id)}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center text-xs font-bold">{idx + 1}</span>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{q.text}</p>
                    <span className={`text-xs ${gradeBadge[q.grade] || "grade-badge-10"} mr-2`}>{q.grade === 10 ? "ថ្នាក់ ១០" : q.grade === 11 ? "ថ្នាក់ ១១" : "ថ្នាក់ ១២"}</span>
                    <span className="text-xs text-slate-400">{q.topic}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(q.id); }} className="p-1.5 rounded hover:bg-red-50 text-red-400"><Trash2 size={15}/></button>
                  {expanded === q.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                </div>
              </div>
              {expanded === q.id && (
                <div className="px-5 pb-4 border-t border-slate-100 pt-4 space-y-2">
                  {q.options.map((opt, i) => (
                    <div key={i} className={`flex items-center gap-2 text-sm ${i === q.correct ? "text-green-700 font-medium" : "text-slate-600"}`}>
                      <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold ${i === q.correct ? "bg-green-500 text-white" : "bg-slate-100"}`}>{letters[i]}</span>
                      {opt} {i === q.correct && "✓"}
                    </div>
                  ))}
                  {q.explanation && (
                    <div className="bg-blue-50 text-blue-700 text-sm px-3 py-2 rounded-lg mt-2">💡 {q.explanation}</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
