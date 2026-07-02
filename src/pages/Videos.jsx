import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import VideoCard from "../components/VideoCard";
import { X } from "lucide-react";

const videos = [
  { id: 1, grade: 10, title: "Linear Equations — វិធីដោះស្រាយ",           duration: "18 នាទី", youtubeId: "NybHckSEQBI" },
  { id: 2, grade: 10, title: "Quadratic Formula Step by Step",              duration: "22 នាទី", youtubeId: "i7idZfS8t8w" },
  { id: 3, grade: 10, title: "Geometry: Area & Perimeter",                  duration: "15 នាទី", youtubeId: "Mfk_L4Nx2ZI" },
  { id: 4, grade: 11, title: "Introduction to Trigonometry",                duration: "25 នាទី", youtubeId: "F21S9Wpi0y8" },
  { id: 5, grade: 11, title: "sin, cos, tan — Unit Circle",                 duration: "20 នាទី", youtubeId: "PUB0TaZ7bhA" },
  { id: 6, grade: 11, title: "Probability Basics",                          duration: "18 នាទី", youtubeId: "SkidyDQuupA" },
  { id: 7, grade: 12, title: "Limits — Introduction and Rules",             duration: "28 នាទី", youtubeId: "YNstP0ESndU" },
  { id: 8, grade: 12, title: "Derivative — Power Rule & Chain Rule",        duration: "30 នាទី", youtubeId: "rAof9Ld5sOg" },
  { id: 9, grade: 12, title: "Integration — Area Under Curve",              duration: "26 នាទី", youtubeId: "rfG8ce4nNh0" },
];

const grades = [
  { value: "all", label: "ទាំងអស់" },
  { value: 10,    label: "ថ្នាក់ ១០" },
  { value: 11,    label: "ថ្នាក់ ១១" },
  { value: 12,    label: "ថ្នាក់ ១២" },
];

export default function Videos() {
  const [selectedGrade, setSelectedGrade] = useState("all");
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered = selectedGrade === "all"
    ? videos
    : videos.filter((v) => v.grade === selectedGrade);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="bg-white border-b border-slate-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-slate-800 mb-1">វីដេអូមេរៀន</h1>
          <p className="text-slate-500">វីដេអូ YouTube {videos.length} clips | ថ្នាក់ ១០–១២</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 flex-1 w-full">

        {/* Grade filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {grades.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setSelectedGrade(value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedGrade === value
                  ? "bg-green-600 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-green-400"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {filtered.map((video) => (
            <VideoCard key={video.id} video={video} onClick={setActiveVideo} />
          ))}
        </div>
      </div>

      {/* Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-white rounded-2xl overflow-hidden w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <h3 className="font-semibold text-slate-800">{activeVideo.title}</h3>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ paddingTop: "56.25%", position: "relative" }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
