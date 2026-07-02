import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BookOpen, Video, ClipboardList, FileText, LogIn, LogOut, LayoutDashboard, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { to: "/",        label: "ទំព័រដើម",   icon: null },
  { to: "/lessons", label: "មេរៀន",      icon: BookOpen },
  { to: "/videos",  label: "វីដេអូ",     icon: Video },
  { to: "/quiz",    label: "Quiz",        icon: ClipboardList },
  { to: "/pdfs",    label: "PDF",         icon: FileText },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-green-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <span className="text-2xl">📐</span>
          <span>Math<span className="text-green-300">Learn</span></span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-white/20 text-white"
                    : "text-green-100 hover:bg-white/10 hover:text-white"
                }`}
              >
                {Icon && <Icon size={15} />}
                {label}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm text-green-200">👋 {user.name}</span>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1 text-sm px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <LayoutDashboard size={15} />
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-sm px-3 py-2 rounded-lg bg-white/10 hover:bg-red-500 transition-colors"
              >
                <LogOut size={15} />
                ចេញ
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 bg-white text-green-700 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-green-50 transition-colors"
            >
              <LogIn size={15} />
              ចូលគណនី
            </Link>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-white/10"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-800 px-4 pb-4 space-y-1">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm text-green-100 hover:bg-white/10 hover:text-white transition-colors"
            >
              {label}
            </Link>
          ))}
          {!user ? (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm text-green-100 hover:bg-white/10"
            >
              ចូលគណនី
            </Link>
          ) : (
            <button
              onClick={() => { handleLogout(); setMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-green-100 hover:bg-white/10"
            >
              ចេញ
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
