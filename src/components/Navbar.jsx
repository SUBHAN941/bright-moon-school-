import { useState, useEffect } from "react";
import React from "react";
import {
  GraduationCap,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  Phone,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar({ mobileMenuOpen, setMobileMenuOpen }) {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { href: "#home", label: "Home", icon: "🏠" },
    { href: "#about", label: "About", icon: "📖" },
    { href: "#services", label: "Services", icon: "⚡" },
    { href: "#staff", label: "Staff", icon: "👨‍🏫" },
    { href: "#achievements", label: "Achievements", icon: "🏆" },
    { href: "#gallery", label: "Gallery", icon: "🖼️" },
    { href: "#contact", label: "Contact", icon: "📞" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (currentScrollY / windowHeight) * 100;

      setScrollProgress(scrolled);
      setShowNavbar(currentScrollY < lastScrollY || currentScrollY < 100);
      setLastScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 20);

      // Update active section
      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(link.href.substring(1));
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: showNavbar ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 w-full z-50"
      >
        {/* Navbar Background - Balanced Semi-Dark */}
        <div
          className={`absolute inset-0 transition-all duration-500 ${
            isScrolled
              ? "bg-slate-800/95 backdrop-blur-xl shadow-lg shadow-slate-900/20"
              : "bg-slate-800/80 backdrop-blur-md"
          }`}
        />

        {/* Subtle Top Border Accent */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

        {/* Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 h-[3px] bg-slate-700/50 w-full">
          <motion.div
            className="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 shadow-sm shadow-orange-500/50"
            style={{ width: `${scrollProgress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Main Navbar Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-18">
            {/* Logo Section */}
            <a
              href="#home"
              className="flex items-center space-x-3 group cursor-pointer"
            >
              <div className="relative">
                {/* Logo Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl blur-md opacity-50 group-hover:opacity-80 transition-opacity duration-500" />

                {/* Logo Container */}
                <div className="relative w-11 h-11 bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-105 group-hover:rotate-3 transition-all duration-500">
                  <GraduationCap
                    className="text-white drop-shadow-sm"
                    size={24}
                    strokeWidth={2.5}
                  />
                </div>
              </div>

              {/* Logo Text */}
              <div className="flex flex-col">
                <h1 className="text-lg sm:text-xl font-black text-white leading-tight">
                  Bright Moon
                </h1>
                <p className="text-[10px] sm:text-xs text-slate-400 font-medium tracking-wide hidden sm:block">
                  Excellence Since 1990
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 group ${
                    activeSection === link.href.substring(1)
                      ? "text-orange-400"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {/* Active Background */}
                  {activeSection === link.href.substring(1) && (
                    <motion.div
                      layoutId="activeNavBg"
                      className="absolute inset-0 bg-slate-700/60 rounded-lg border border-slate-600/50"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}

                  {/* Hover Background */}
                  <span className="absolute inset-0 bg-slate-700/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Link Text */}
                  <span className="relative z-10">{link.label}</span>

                  {/* Active Indicator Dot */}
                  {activeSection === link.href.substring(1) && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full" />
                  )}
                </a>
              ))}

              {/* CTA Button */}
              <a
                href="#contact"
                className="ml-4 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg font-bold text-sm shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/40 hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Contact
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg bg-slate-700/60 border border-slate-600/50 hover:bg-slate-600/60 transition-all duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <Menu
                size={20}
                className={`absolute text-slate-300 transition-all duration-300 ${
                  mobileMenuOpen
                    ? "opacity-0 rotate-90 scale-0"
                    : "opacity-100 rotate-0 scale-100"
                }`}
              />
              <X
                size={20}
                className={`absolute text-slate-300 transition-all duration-300 ${
                  mobileMenuOpen
                    ? "opacity-100 rotate-0 scale-100"
                    : "opacity-0 -rotate-90 scale-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden"
            >
              <div className="relative bg-slate-800/98 backdrop-blur-xl border-t border-slate-700/50 px-4 pb-6 pt-4">
                {/* Mobile Nav Links */}
                <div className="space-y-1.5">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-all duration-300 group ${
                        activeSection === link.href.substring(1)
                          ? "bg-slate-700/60 text-orange-400 border border-slate-600/50"
                          : "text-slate-300 hover:bg-slate-700/40 hover:text-white"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-base">{link.icon}</span>
                        <span>{link.label}</span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform duration-300 ${
                          activeSection === link.href.substring(1)
                            ? "text-orange-500"
                            : "text-slate-500 group-hover:translate-x-1"
                        }`}
                      />
                    </motion.a>
                  ))}

                  {/* Mobile CTA Button */}
                  <motion.a
                    href="#contact"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="flex items-center justify-center gap-2 mt-4 px-5 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold shadow-lg shadow-orange-500/25 transition-all duration-300"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Sparkles className="w-5 h-5" />
                    Enroll Now
                  </motion.a>
                </div>

                {/* Contact Info in Mobile Menu */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-6 pt-4 border-t border-slate-700/50"
                >
                  <div className="flex items-center justify-center gap-4 text-slate-400 text-sm">
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-4 h-4" />
                      +92 300 1234567
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16 sm:h-18" />

      {/* Styles */}
      <style>{`
        .h-18 {
          height: 4.5rem;
        }
        .sm\\:h-18 {
          @media (min-width: 640px) {
            height: 4.5rem;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;