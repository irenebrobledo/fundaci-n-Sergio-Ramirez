import { Link } from "react-router-dom";
import { Trophy, Megaphone, Heart, Menu, X, Languages } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'es' ? 'en' : 'es');
  };

  const navLinks = [
    { to: "/athletes", label: t("nav.talents"), icon: Trophy },
    { to: "/blog", label: t("nav.news"), icon: Megaphone },
    { to: "/events", label: t("nav.events"), icon: Heart },
    { to: "/register", label: t("nav.join"), icon: Heart },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <Trophy className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-black uppercase tracking-tight">Fundación <span className="text-primary">Sergio Ramirez</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center space-x-1 text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors"
              >
                <span>{link.label}</span>
              </Link>
            ))}
            <Link
              to="/register"
              className="bg-primary text-white px-5 py-2 rounded-sm text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-all shadow-sm"
            >
              {t("nav.donate")}
            </Link>

            <button 
              onClick={toggleLanguage}
              className="flex items-center space-x-2 text-[10px] font-black bg-slate-100 px-3 py-1 rounded-sm uppercase tracking-widest"
            >
              <Languages className="w-3 h-3" />
              <span>{i18n.language}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-slate-200"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-base font-bold uppercase tracking-wider"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="w-full block bg-primary text-white text-center py-3 rounded-sm font-bold uppercase"
              >
                Donar Ahora
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
