import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Sparkles, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  activeSection: string;
  currentUserEmail: string | null;
  onSignInClick: () => void;
  onSignOutClick: () => void;
}

export default function Navbar({
  darkMode,
  setDarkMode,
  activeSection,
  currentUserEmail,
  onSignInClick,
  onSignOutClick
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-slate-900/95 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            id="navbar-logo"
            href="#home"
            onClick={(e) => handleScrollTo(e, "#home")}
            className="flex items-center gap-2 group text-xl font-display font-bold tracking-tight text-slate-950 dark:text-white"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500 text-white shadow-brand transition-transform group-hover:scale-115">
              <Terminal className="w-5 h-5" />
              <motion.div
                className="absolute -top-1 -right-1"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
              </motion.div>
            </div>
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent group-hover:opacity-90">
              Harini Kayala
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = activeSection === item.href.slice(1);
              return (
                <a
                  id={`nav-item-${item.label.toLowerCase()}`}
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 font-sans ${
                    active
                      ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/30"
                      : "text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* Admin Dashboard shortcut button */}
            <a
              id="nav-item-admin"
              href="#admin"
              onClick={(e) => handleScrollTo(e, "#admin")}
              className={`ml-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all font-mono`}
            >
              /admin
            </a>

            {/* Visitor Sign In / Status Details */}
            {currentUserEmail ? (
              <div className="flex items-center gap-2 ml-3 pl-3 border-l border-slate-200 dark:border-slate-850">
                <span className="text-xs bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 font-medium px-2.5 py-1.5 rounded-lg max-w-[120px] truncate" title={currentUserEmail}>
                  👤 {currentUserEmail.split('@')[0]}
                </span>
                <button
                  id="nav-sign-out"
                  onClick={onSignOutClick}
                  className="px-2 py-1 text-[9px] uppercase font-mono font-bold tracking-wider text-rose-500 hover:bg-rose-550/5 rounded-lg border border-rose-500/15 transition-colors cursor-pointer"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <button
                id="nav-sign-in"
                onClick={onSignInClick}
                className="ml-3 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 hover:scale-103 transition-all font-sans cursor-pointer shadow-xs"
              >
                Visitor Sign-In
              </button>
            )}

            {/* Dark Mode Toggle */}
            <button
              id="desktop-dark-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="ml-4 p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />}
            </button>
          </div>

          {/* Mobile buttons */}
          <div className="flex items-center lg:hidden gap-2">
            <button
              id="mobile-dark-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-indigo-500" />}
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => {
                const active = activeSection === item.href.slice(1);
                return (
                  <a
                    id={`mobile-nav-${item.label.toLowerCase()}`}
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                      active
                        ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20 font-semibold"
                        : "text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-amber-400"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
                {currentUserEmail ? (
                  <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-indigo-50/40 dark:bg-indigo-950/20 border border-slate-150 dark:border-slate-800">
                    <span className="text-xs text-slate-800 dark:text-slate-200 truncate pr-2">
                      Acc: <strong className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{currentUserEmail}</strong>
                    </span>
                    <button
                      onClick={() => { setIsOpen(false); onSignOutClick(); }}
                      className="px-2.5 py-1 text-[10px] font-bold text-rose-500 font-mono uppercase bg-rose-50 dark:bg-rose-955 border border-rose-200/40 rounded-lg shrink-0 cursor-pointer"
                    >
                      Log Out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => { setIsOpen(false); onSignInClick(); }}
                    className="w-full text-center px-4 py-3 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors cursor-pointer"
                  >
                    Visitor Register & Sign-In
                  </button>
                )}

                <a
                  id="mobile-nav-admin"
                  href="#admin"
                  onClick={(e) => handleScrollTo(e, "#admin")}
                  className="flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-slate-100 dark:border-slate-800 font-mono"
                >
                  <span>Admin Dashboard Access</span>
                  <span className="text-xs text-slate-400">/admin</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
