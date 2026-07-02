import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LessonCard from "../components/LessonCard";
import { BookOpen, Video, ClipboardList, FileText, ArrowRight, Users, Star } from "lucide-react";

const featuredLessons = [
  {
    id: 1,
    grade: 10,
    title: "Algebra — ពីជគណិត",
    description: "រៀនពី Linear Equations, Inequalities និង Quadratic Functions",
    duration: "4 ម៉ោង",
    topics: ["Linear Eq.", "Quadratic", "Inequalities"],
  },
  {
    id: 5,
    grade: 11,
    title: "Trigonometry — ត្រីកោណមាត្រ",
    description: "sin, cos, tan, Unit Circle, Trigonometric Identities",
    duration: "5 ម៉ោង",
    topics: ["sin/cos/tan", "Unit Circle", "Identities"],
  },
  {
    id: 9,
    grade: 12,
    title: "Calculus — ដេរីវេ",
    description: "Limits, Derivatives, Chain Rule, Applications",
    duration: "6 ម៉ោង",
    topics: ["Limits", "Derivative", "Chain Rule"],
  },
];

const stats = [
  { icon: BookOpen, value: "12+",  label: "មេរៀន",        color: "text-green-600 bg-green-50"  },
  { icon: Video,    value: "24+",  label: "វីដេអូ",       color: "text-blue-600 bg-blue-50"    },
  { icon: ClipboardList, value: "50+", label: "សំណួរ Quiz", color: "text-purple-600 bg-purple-50" },
  { icon: Users,    value: "500+", label: "សិស្ស",        color: "text-orange-600 bg-orange-50" },
];

const features = [
  { icon: BookOpen,     title: "មេរៀនលម្អិត",      desc: "មេរៀនគ្រប់主題ពី ថ្នាក់ ១០ ដល់ ១២ ជាភាសាខ្មែរ" },
  { icon: Video,        title: "វីដេអូសិក្សា",     desc: "វីដេអូ YouTube ជ្រើសរើសសម្រាប់គ្រប់ chapters" },
  { icon: ClipboardList, title: "Quiz Online",      desc: "សាកល្បងខ្លួនឯងបន្ទាប់ពីរៀនហើយ" },
  { icon: FileText,     title: "PDF ទាញយកបាន",    desc: "ឯកសារ PDF ក្នុងទម្រង់ formatted ទាញយកដោយឥតគិតថ្លៃ" },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-sm px-4 py-1.5 rounded-full mb-6">
            <Star size={14} className="text-yellow-300" />
            <span>ថ្នាក់ទី ១០ · ១១ · ១២</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            រៀន<span className="text-green-200">គណិតវិទ្យា</span><br />
            យ៉ាងងាយស្រួល
          </h1>

          <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            មេរៀន វីដេអូ Quiz និង PDF សម្រាប់ថ្នាក់ ១០–១២
            ជាភាសាខ្មែរ ដោយឥតគិតថ្លៃ
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/lessons" className="bg-white text-green-700 font-semibold px-6 py-3 rounded-lg hover:bg-green-50 transition-colors flex items-center gap-2">
              ចាប់ផ្តើមរៀន <ArrowRight size={18} />
            </Link>
            <Link to="/quiz" className="border-2 border-white/60 text-white font-medium px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              ធ្វើ Quiz
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, value, label, color }) => (
            <div key={label} className="card p-4 text-center">
              <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mx-auto mb-2`}>
                <Icon size={20} />
              </div>
              <div className="text-2xl font-bold text-slate-800">{value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Lessons */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">មេរៀនពេញនិយម</h2>
            <p className="text-slate-500 mt-1">ជ្រើសរើសមេរៀនដែលអ្នកចង់រៀន</p>
          </div>
          <Link to="/lessons" className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1 font-medium">
            មើលទាំងអស់ <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-2">មាននៅក្នុង MathLearn</h2>
          <p className="text-slate-500 text-center mb-10">ឧបករណ៍及びធនធានទាំងអស់ ដែលអ្នកត្រូវការ</p>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 card p-5">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-1">{title}</h3>
                  <p className="text-sm text-slate-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-700 text-white py-14 px-4 text-center">
        <h2 className="text-2xl font-bold mb-3">ត្រៀមរៀនហើយឬ?</h2>
        <p className="text-green-100 mb-6">ចូលរួមមួយនឹងសិស្សសរុបជាង ៥០០ នាក់</p>
        <Link to="/register" className="bg-white text-green-700 font-semibold px-7 py-3 rounded-lg hover:bg-green-50 transition-colors inline-flex items-center gap-2">
          ចុះឈ្មោះដោយឥតគិតថ្លៃ <ArrowRight size={18} />
        </Link>
      </section>

      <Footer />
    </div>
  );
}
