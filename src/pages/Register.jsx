import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { Eye, EyeOff, UserPlus } from "lucide-react";

export default function Register() {
  const { register } = useAuth();
  const navigate     = useNavigate();

  const [form, setForm]     = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("សូមបំពេញព័ត៌មានទាំងអស់!");
      return;
    }
    if (form.password !== form.confirm) {
      setError("លេខសំងាត់មិនដូចគ្នា!");
      return;
    }
    if (form.password.length < 6) {
      setError("លេខសំងាត់ត្រូវការ ៦ តួ ឬ ច្រើនជាងនេះ!");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const ok = register(form.name, form.email, form.password);
      if (ok) navigate("/");
      else setError("មានកំហុស សូម​ព្យាយាម​ម្តង​ទៀត");
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="card p-8 w-full max-w-sm">
          <div className="text-center mb-6">
            <span className="text-4xl">✏️</span>
            <h2 className="text-2xl font-bold text-slate-800 mt-2">ចុះឈ្មោះ</h2>
            <p className="text-sm text-slate-500 mt-1">បង្កើតគណនីថ្មី — ឥតគិតថ្លៃ</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">ឈ្មោះ</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="ឈ្មោះពេញ" className="input-field" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">អ៊ីម៉ែល</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="input-field" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">លេខសំងាត់</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPw ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input-field pr-10"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">បញ្ជាក់លេខសំងាត់</label>
              <input name="confirm" type="password" value={form.confirm} onChange={handleChange} placeholder="••••••••" className="input-field" />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
              {loading ? <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4" /> : <UserPlus size={16} />}
              ចុះឈ្មោះ
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-5">
            មានគណនីហើយ?{" "}
            <Link to="/login" className="text-green-600 font-medium hover:underline">ចូល</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
