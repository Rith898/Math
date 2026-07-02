import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Trash2, X, Check, ExternalLink } from "lucide-react";

const initialVideos = [
  { id: 1, grade: 10, title: "Linear Equations",        duration: "18 នាទី", youtubeId: "NybHckSEQBI" },
  { id: 2, grade: 10, title: "Quadratic Formula",       duration: "22 នាទី", youtubeId: "i7idZfS8t8w" },
  { id: 3, grade: 11, title: "Introduction to Trigonometry", duration: "25 នាទី", youtubeId: "F21S9Wpi0y8" },
  { id: 4, grade: 12, title: "Limits — Rules",          duration: "28 នាទី", youtubeId: "YNstP0ESndU" },
  { id: 5, grade: 12, title: "Derivative Rules",        duration: "30 នាទី", youtubeId: "rAof9Ld5sOg" },
];

export default function ManageVideos() {
  const [videos, setVideos] = useState(initialVideos);
  const [form, setForm]     = useState({ title: "", grade: 10, duration: "", youtubeId: "" });
  const [showForm, setShowForm] = useState(false);
  const [error, setError]   = useState("");

  const handleAdd = () => {
    if (!form.title || !form.youtubeId) { setError("សូមបំពេញ Title និង YouTube ID!"); return; }
    setVideos([...videos, { ...form, id: Date.now(), grade: parseInt(form.grade) }]);
    setForm({ title: "", grade: 10, duration: "", youtubeId: "" });
    setShowForm(false);
    setError("");
  };

  const handleDelete = (id) => {
    if (confirm("លុបវីដេអូនេះ?")) setVideos(videos.filter((v) => v.id !== id));
  };

  const gradeBadge = { 10: "grade-badge-10", 11: "grade-badge-11", 12: "grade-badge-12" };
  const gradeLabel = { 10: "ថ្នាក់ ១០", 11: "ថ្នាក់ ១១", 12: "ថ្នាក់ ១២" };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-green-700 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl">📐</span>
          <span className="font-bold">Admin — វីដេអូ</span>
        </div>
        <Link to="/admin" className="text-sm text-green-200 hover:text-white">← Dashboard</Link>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-slate-800">គ្រប់គ្រងវីដេអូ ({videos.length})</h1>
          <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-1.5">
            <Plus size={16} /> បន្ថែមវីដេអូ
          </button>
        </div>

        {showForm && (
          <div className="card p-6 mb-6 border-l-4 border-l-blue-500">
            <h3 className="font-semibold text-slate-800 mb-4">បន្ថែមវីដេអូថ្មី</h3>
            {error && <p className="text-sm text-red-500 mb-3">{error}</p>}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">ចំណងជើងវីដេអូ</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="Linear Equations" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">YouTube Video ID</label>
                <input value={form.youtubeId} onChange={(e) => setForm({ ...form, youtubeId: e.target.value })} className="input-field" placeholder="dQw4w9WgXcQ" />
                <p className="text-xs text-slate-400 mt-1">URL: youtube.com/watch?v=<strong>ID_HERE</strong></p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">ថ្នាក់</label>
                <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} className="input-field">
                  <option value={10}>ថ្នាក់ ១០</option>
                  <option value={11}>ថ្នាក់ ១១</option>
                  <option value={12}>ថ្នាក់ ១២</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">រយៈពេល</label>
                <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="input-field" placeholder="20 នាទី" />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={handleAdd} className="btn-primary flex items-center gap-1.5"><Check size={15} /> រក្សាទុក</button>
              <button onClick={() => { setShowForm(false); setError(""); }} className="btn-secondary flex items-center gap-1.5"><X size={15} /> បោះបង់</button>
            </div>
          </div>
        )}

        <div className="card overflow-hidden">
          <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-3 bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-100">
            <span>Preview</span><span>ចំណងជើង</span><span>ថ្នាក់</span><span>រយៈពេល</span><span>លុប</span>
          </div>
          {videos.map((v) => (
            <div key={v.id} className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-4 items-center border-b border-slate-50 hover:bg-slate-50">
              <img
                src={`https://img.youtube.com/vi/${v.youtubeId}/default.jpg`}
                alt={v.title}
                className="w-16 h-10 object-cover rounded"
              />
              <div>
                <p className="text-sm font-medium text-slate-800">{v.title}</p>
                <a href={`https://youtube.com/watch?v=${v.youtubeId}`} target="_blank" rel="noreferrer" className="text-xs text-blue-500 hover:underline flex items-center gap-0.5">
                  {v.youtubeId} <ExternalLink size={10} />
                </a>
              </div>
              <span className={gradeBadge[parseInt(v.grade)] || "grade-badge-10"}>{gradeLabel[parseInt(v.grade)] || "ថ្នាក់ ១០"}</span>
              <span className="text-sm text-slate-500">{v.duration}</span>
              <button onClick={() => handleDelete(v.id)} className="p-1.5 rounded hover:bg-red-50 text-red-400 hover:text-red-600"><Trash2 size={15} /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
