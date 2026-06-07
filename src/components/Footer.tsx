import React from "react";
import { Linkedin, Github, Terminal, ArrowUp } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer
      id="main-footer"
      className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 transition-colors relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 rounded-lg bg-indigo-505 dark:bg-indigo-500 text-white flex items-center justify-center">
              <Terminal className="w-4 h-4" />
            </div>
            <span className="font-display font-bold uppercase tracking-wider text-sm">
              Harini Kayala Portfolio
            </span>
          </div>

          {/* Social Profiles */}
          <div className="flex items-center gap-4">
            <a
              id="footer-linkedin"
              href="https://www.linkedin.com/in/harini-kayala-baab5932a"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title="LinkedIn Profile Connection"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
            
            <a
              id="footer-github"
              href="https://github.com/harini97443-hub"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title="GitHub Organization Connection"
            >
              <Github className="w-4.5 h-4.5" />
            </a>

            <a
              id="footer-leetcode"
              href="https://leetcode.com/u/Harini3007/"
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-1 text-xs rounded-lg hover:bg-slate-800 text-slate-400 font-bold hover:text-white transition-colors"
              title="LeetCode Profile Verification"
            >
              LC
            </a>
          </div>

          {/* Scroll To Top action */}
          <button
            id="footer-scroll-to-top"
            onClick={handleScrollToTop}
            className="p-3 bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-300 rounded-xl transition-all cursor-pointer shadow-md"
            title="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-8 pt-8 border-t border-slate-805/70 text-center text-xs space-y-2">
          <p className="font-mono text-[10px]">
            COMPUTED IN CURRENT RUNTIME ENVIRONMENT HOST • ALL GATEWAYS LOADED
          </p>
          <p className="font-sans">
            &copy; 2026 Harini Kayala. All Rights Reserved. Prepared for Academic Engineering and Artificial Intelligence Internships.
          </p>
        </div>

      </div>
    </footer>
  );
}
