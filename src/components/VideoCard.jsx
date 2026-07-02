import { PlayCircle, Clock } from "lucide-react";

export default function VideoCard({ video, onClick }) {
  const { title, grade, duration, thumbnail, youtubeId } = video;

  const gradeLabel = { 10: "ថ្នាក់ទី ១០", 11: "ថ្នាក់ទី ១១", 12: "ថ្នាក់ទី ១២" };
  const gradeColor = {
    10: "bg-emerald-100 text-emerald-700",
    11: "bg-blue-100 text-blue-700",
    12: "bg-purple-100 text-purple-700",
  };

  const thumbUrl = thumbnail || `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;

  return (
    <div
      className="card overflow-hidden cursor-pointer hover:shadow-lg transition-shadow group"
      onClick={() => onClick && onClick(video)}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden bg-slate-800" style={{ paddingTop: "56.25%" }}>
        <img
          src={thumbUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => { e.target.style.display = "none"; }}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
          <PlayCircle size={48} className="text-white drop-shadow-lg" />
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${gradeColor[grade] || gradeColor[10]}`}>
            {gradeLabel[grade] || "ថ្នាក់ទី ១០"}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Clock size={12} />
            {duration}
          </span>
        </div>
        <h3 className="text-sm font-semibold text-slate-800 leading-snug">{title}</h3>
      </div>
    </div>
  );
}
