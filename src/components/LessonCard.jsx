import { Link } from "react-router-dom";
import { Clock, ChevronRight } from "lucide-react";

const gradeConfig = {
  10: { badge: "grade-badge-10", label: "ថ្នាក់ទី ១០", accent: "border-l-emerald-500" },
  11: { badge: "grade-badge-11", label: "ថ្នាក់ទី ១១", accent: "border-l-blue-500" },
  12: { badge: "grade-badge-12", label: "ថ្នាក់ទី ១២", accent: "border-l-purple-500" },
};

export default function LessonCard({ lesson }) {
  const { id, title, description, grade, duration, topics = [] } = lesson;
  const cfg = gradeConfig[grade] || gradeConfig[10];

  return (
    <div className={`card p-5 border-l-4 ${cfg.accent} hover:shadow-md transition-shadow`}>
      <div className="mb-3 justify-between flex items-start">
        <span className={cfg.badge}>{cfg.label}</span>
        <span className="gap-1 text-xs text-slate-400 flex items-center">
          <Clock size={12} />
          {duration}
        </span>
      </div>

      <h3 className="mb-1 font-semibold text-slate-800">{title}</h3>
      <p className="mb-3 text-sm text-slate-500 leading-relaxed">{description}</p>

      {topics.length > 0 && (
        <div className="flex-wrap gap-1 mb-4 flex">
          {topics.map((t) => (
            <span key={t} className="px-2 py-0.5 text-xs bg-slate-100 text-slate-600 rounded-full">
              {t}
            </span>
          ))}
        </div>
      )}

      <Link
        to={`/lessons/${id}`}
        className="gap-1 text-sm font-medium text-green-600 inline-flex items-center hover:text-green-700 transition-colors"
      >
        រៀន <ChevronRight size={16} />
      </Link>
    </div>
  );
}
