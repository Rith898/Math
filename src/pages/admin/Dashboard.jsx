import { Link } from "react-router-dom";
import { BookOpen, Video, ClipboardList, Users, ArrowRight, TrendingUp } from "lucide-react";

const stats = [
  { icon: BookOpen,      label: "មេរៀន",         value: 12, sub: "+2 ខែនេះ",  color: "text-green-600 bg-green-50",  link: "/admin/lessons" },
  { icon: Video,         label: "វីដេអូ",         value: 24, sub: "+5 ខែនេះ",  color: "text-blue-600 bg-blue-50",    link: "/admin/videos" },
  { icon: ClipboardList, label: "សំណួរ Quiz",     value: 50, sub: "+10 ខែនេះ", color: "text-purple-600 bg-purple-50", link: "/admin/quiz" },
  { icon: Users,         label: "អ្នកប្រើប្រាស់", value: 320, sub: "+45 ខែនេះ", color: "text-orange-600 bg-orange-50", link: "#" },
];

const recent = [
  { title: "Algebra — ពីជគណិត",   type: "Lesson", grade: 10, status: "active" },
  { title: "Trigonometry Basics", type: "Video",  grade: 11, status: "active" },
  { title: "Quiz: Calculus Set 1",type: "Quiz",   grade: 12, status: "draft"  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Navbar */}
      <div className="bg-green-700 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl">📐</span>
          <span className="font-bold">MathLearn Admin</span>
        </div>
        <Link to="/" className="text-sm text-green-200 hover:text-white">← ចូល Website</Link>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-500 mt-1">ទិដ្ឋភាពទូទៅនៃ MathLearn</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map(({ icon: Icon, label, value, sub, color, link }) => (
            <Link
              key={label}
              to={link}
              className="card p-5 hover:shadow-md transition-shadow"
            >
              <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
                <Icon size={20} />
              </div>
              <div className="text-2xl font-bold text-slate-800">{value}</div>
              <div className="text-sm text-slate-500">{label}</div>
              <div className="text-xs text-green-600 mt-1 flex items-center gap-0.5">
                <TrendingUp size={11} /> {sub}
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <Link to="/admin/lessons" className="card p-5 flex items-center justify-between hover:shadow-md transition-shadow group">
            <div>
              <div className="font-semibold text-slate-800">គ្រប់គ្រងមេរៀន</div>
              <div className="text-sm text-slate-500">Add / Edit / Delete</div>
            </div>
            <ArrowRight size={18} className="text-slate-400 group-hover:text-green-600 transition-colors" />
          </Link>
          <Link to="/admin/videos" className="card p-5 flex items-center justify-between hover:shadow-md transition-shadow group">
            <div>
              <div className="font-semibold text-slate-800">គ្រប់គ្រងវីដេអូ</div>
              <div className="text-sm text-slate-500">Add YouTube links</div>
            </div>
            <ArrowRight size={18} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
          </Link>
          <Link to="/admin/quiz" className="card p-5 flex items-center justify-between hover:shadow-md transition-shadow group">
            <div>
              <div className="font-semibold text-slate-800">គ្រប់គ្រង Quiz</div>
              <div className="text-sm text-slate-500">Manage questions</div>
            </div>
            <ArrowRight size={18} className="text-slate-400 group-hover:text-purple-600 transition-colors" />
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">សកម្មភាពចុងក្រោយ</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {recent.map((item, i) => (
              <div key={i} className="px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-800">{item.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.type} · ថ្នាក់ {item.grade}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  item.status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-amber-100 text-amber-700"
                }`}>
                  {item.status === "active" ? "Active" : "Draft"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
