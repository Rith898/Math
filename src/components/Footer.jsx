import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">

        <div>
          <h3 className="text-white font-bold text-lg mb-3">📐 MathLearn</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            វេទិការៀនគណិតវិទ្យាសម្រាប់សិស្សថ្នាក់ទី ១០–១២ 
            ក្នុងប្រទេសកម្ពុជា។
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">ផ្នែកនានា</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/lessons" className="hover:text-green-400 transition-colors">មេរៀន</Link></li>
            <li><Link to="/videos"  className="hover:text-green-400 transition-colors">វីដេអូ</Link></li>
            <li><Link to="/quiz"    className="hover:text-green-400 transition-colors">Quiz</Link></li>
            <li><Link to="/pdfs"    className="hover:text-green-400 transition-colors">PDF Library</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">ថ្នាក់</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
              ថ្នាក់ទី ១០
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block"></span>
              ថ្នាក់ទី ១១
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 inline-block"></span>
              ថ្នាក់ទី ១២
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} MathLearn Cambodia. រក្សាសិទ្ធិគ្រប់យ៉ាង។
      </div>
    </footer>
  );
}
