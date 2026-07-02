import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { Eye, EyeOff, LogIn } from "lucide-react";

export default function Login() {
  const { login } = useAuth();
  const navigate   = useNavigate();

  const [form, setForm]     = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("សូមបំពេញអ៊ីម៉ែល និងលេខសំងាត់!");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const ok = login(form.email, form.password);
      if (ok) navigate("/");
      else setError("អ៊ីម៉ែល ឬ លេខសំងាត់មិនត្រឹមត្រូវ");
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="card p-8 w-full max-w-sm">
          <div className="text-center mb-6">
            <span className="text-4xl">📐</span>
            <h2 className="text-2xl font-bold text-slate-800 mt-2">ចូលគណនី</h2>
            <p className="text-sm text-slate-500 mt-1">Welcome back to MathLearn</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">អ៊ីម៉ែល</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="input-field"
              />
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
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4" />
              ) : (
                <LogIn size={16} />
              )}
              ចូលគណនី
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-5">
            មិនទាន់មានគណនី?{" "}
            <Link to="/register" className="text-green-600 font-medium hover:underline">
              ចុះឈ្មោះ
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
