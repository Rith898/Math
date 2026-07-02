import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";
import { allLessons as initial } from "../Lessons";

export default function ManageLessons() {
  const [lessons, setLessons] = useState(initial);
  const [editing, setEditing] = useState(null);
  const [form, setForm]       = useState({ title: "", description: "", grade: 10, duration: "" });
  const [showForm, setShowForm] = useState(false);

  const openNew = () => {
    setEditing(null);
    setForm({ title: "", description: "", grade: 10, duration: "" });
    setShowForm(true);
  };

  const openEdit = (lesson) => {
    setEditing(lesson.id);
    setForm({ title: lesson.title, description: lesson.description, grade: lesson.grade, duration: lesson.duration });
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.title || !form.duration) return;
    if (editing) {
      setLessons(lessons.map((l) => l.id === editing ? { ...l, ...form } : l));
    } else {
      setLessons([...lessons, { ...form, id: Date.now(), topics: [] }]);
    }
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (confirm("លុបមេរៀននេះ?")) setLessons(lessons.filter((l) => l.id !== id));
  };

  const gradeLabel = { 10: "ថ្នាក់ ១០", 11: "ថ្នាក់ ១១", 12: "ថ្នាក់ ១២" };
  const gradeBadge = { 10: "grade-badge-10", 11: "grade-badge-11", 12: "grade-badge-12" };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-green-700 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl">📐</span>
          <span className="font-bold">Admin — មេរៀន</span>
        </div>
        <Link to="/admin" className="text-sm text-green-200 hover:text-white">← Dashboard</Link>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-slate-800">គ្រប់គ្រងមេរៀន ({lessons.length})</h1>
          <button onClick={openNew} className="btn-primary flex items-center gap-1.5">
            <Plus size={16} /> បន្ថែមមេរៀន
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="card p-6 mb-6 border-l-4 border-l-green-500">
            <h3 className="font-semibold text-slate-800 mb-4">{editing ? "កែប្រែ" : "បន្ថែម​ថ្មី"}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">ចំណងជើង</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="Algebra — ពីជគណិត" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">ការពិពណ៌នា</label>
                <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" placeholder="Linear Equations, Quadratic..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">ថ្នាក់</label>
                <select value={form.grade} onChange={(e) => setForm({ ...form, grade: parseInt(e.target.value) })} className="input-field">
                  <option value={10}>ថ្នាក់ ១០</option>
                  <option value={11}>ថ្នាក់ ១១</option>
                  <option value={12}>ថ្នាក់ ១២</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">រយៈពេល</label>
                <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="input-field" placeholder="4 ម៉ោង" />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={handleSave} className="btn-primary flex items-center gap-1.5"><Check size={15} /> រក្សាទុក</button>
              <button onClick={() => setShowForm(false)} className="btn-secondary flex items-center gap-1.5"><X size={15} /> បោះបង់</button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="card overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-3 bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-100">
            <span>ចំណងជើង</span><span>ថ្នាក់</span><span>រយៈពេល</span><span>សកម្មភាព</span>
          </div>
          {lessons.map((l) => (
            <div key={l.id} className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-4 items-center border-b border-slate-50 hover:bg-slate-50 transition-colors">
              <div>
                <p className="text-sm font-medium text-slate-800">{l.title}</p>
                <p className="text-xs text-slate-400 mt-0.5 truncate">{l.description}</p>
              </div>
              <span className={gradeBadge[l.grade]}>{gradeLabel[l.grade]}</span>
              <span className="text-sm text-slate-500">{l.duration}</span>
              <div className="flex gap-1">
                <button onClick={() => openEdit(l)} className="p-1.5 rounded hover:bg-blue-50 text-blue-500 hover:text-blue-700 transition-colors"><Pencil size={15} /></button>
                <button onClick={() => handleDelete(l.id)} className="p-1.5 rounded hover:bg-red-50 text-red-400 hover:text-red-600 transition-colors"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
