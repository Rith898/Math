import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Download, FileText } from "lucide-react";

const pdfs = [
  {
    id: 1,
    grade: 10,
    title: "ថ្នាក់ទី ១០ — គណិតវិទ្យា ពេញ",
    desc: "Algebra, Geometry, Statistics, Sets",
    pages: 120,
    size: "4.2 MB",
    file: "/pdfs/math-grade10.pdf",
    color: "border-l-emerald-500",
    badge: "grade-badge-10",
    label: "ថ្នាក់ ១០",
  },
  {
    id: 2,
    grade: 11,
    title: "ថ្នាក់ទី ១១ — គណិតវិទ្យា ពេញ",
    desc: "Trigonometry, Vectors, Probability, Logarithm",
    pages: 140,
    size: "5.1 MB",
    file: "/pdfs/math-grade11.pdf",
    color: "border-l-blue-500",
    badge: "grade-badge-11",
    label: "ថ្នាក់ ១១",
  },
  {
    id: 3,
    grade: 12,
    title: "ថ្នាក់ទី ១២ — គណិតវិទ្យា ពេញ",
    desc: "Limits, Derivatives, Integrals, Complex Numbers",
    pages: 160,
    size: "6.3 MB",
    file: "/pdfs/math-grade12.pdf",
    color: "border-l-purple-500",
    badge: "grade-badge-12",
    label: "ថ្នាក់ ១២",
  },
  {
    id: 4,
    grade: "all",
    title: "សំណួរប្រឡង បឆ ២០២០–២០២៤",
    desc: "ប្រឡងជាតិ ៥ ឆ្នាំ ជាមួយចម្លើយ",
    pages: 200,
    size: "8.5 MB",
    file: "/pdfs/exam-collection.pdf",
    color: "border-l-amber-500",
    badge: null,
    label: "ប.ឆ.ស",
  },
];

export default function PdfLibrary() {
  const handleDownload = (pdf) => {
    // In production, link to real files
    alert(`ទាញយក: ${pdf.title}\n(ភ្ជាប់ file ពិតប្រាកដ ក្នុង /public/pdfs/)`);
  };

  return (
    <div className="flex-col min-h-screen flex">
      <Navbar />

      <div className="py-8 px-4 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto">
          <h1 className="mb-1 text-2xl font-bold text-slate-800">បណ្ណាល័យ PDF</h1>
          <p className="text-slate-500">ឯកសារ PDF ទំនើបទាញយកដោយ​ឥតគិតថ្លៃ</p>
        </div>
      </div>

      <div className="flex-1 px-4 py-10 max-w-4xl mx-auto w-full">
        <div className="grid gap-5 sm:grid-cols-2">
          {pdfs.map((pdf) => (
            <div key={pdf.id} className={`card p-5 border-l-4 ${pdf.color} hover:shadow-md transition-shadow`}>
              <div className="gap-4 flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-slate-100 rounded-xl justify-center flex items-center">
                  <FileText size={24} className="text-slate-500" />
                </div>
                <div className="flex-1 min-w-0">
                  {pdf.badge ? (
                    <span className={`${pdf.badge} mb-2 inline-block`}>{pdf.label}</span>
                  ) : (
                    <span className="px-2.5 py-0.5 mb-2 text-xs font-semibold bg-amber-100 text-amber-700 rounded-full inline-block">
                      {pdf.label}
                    </span>
                  )}
                  <h3 className="mb-1 font-semibold text-slate-800 text-sm leading-snug">{pdf.title}</h3>
                  <p className="mb-3 text-xs text-slate-500">{pdf.desc}</p>
                  <div className="gap-3 mb-4 text-xs text-slate-400 flex items-center">
                    <span>{pdf.pages} ទំព័រ</span>
                    <span>•</span>
                    <span>{pdf.size}</span>
                  </div>
                  <button
                    onClick={() => handleDownload(pdf)}
                    className="gap-1.5 btn-primary text-sm w-full justify-center flex items-center"
                  >
                    <Download size={15} />
                    ទាញយក PDF
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 p-5 card bg-blue-50 border border-blue-100 text-sm text-blue-700">
          <strong>ចំណាំ:</strong> ដើម្បីប្រើ PDF Download ពិតប្រាកដ ដាក់ file PDF
          ក្នុង folder <code className="px-1 bg-blue-100 rounded">/public/pdfs/</code>{" "}
          ហើយ link href ត្រូវដូចឈ្មោះ file។
        </div>
      </div>

      <Footer />
    </div>
  );
}
