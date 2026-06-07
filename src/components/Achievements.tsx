import React from "react";
import { Award, Code2, Github, ExternalLink, Trophy, Cpu, Search, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Achievement } from "../types";

export default function Achievements() {
  const certifications: Achievement[] = [
    {
      id: "cert-1",
      title: "Python Essentials & Advanced Scripts",
      issuer: "Cognizant / HackerRank Academy",
      date: "Dec 2025",
      description: "Validated skill sets in Python data science libraries (Pandas, Numpy), object structures, and functional script automation.",
      category: "Certification"
    },
    {
      id: "cert-2",
      title: "Introduction to Artificial Intelligence",
      issuer: "Pragati Research Unit",
      date: "Aug 2025",
      description: "Thorough verification of regression formulas, classification ensembles, decision splits, and basic matrix operations.",
      category: "Certification"
    },
    {
      id: "cert-3",
      title: "Artificial Intelligence Foundations",
      issuer: "NPTEL / SWAYAM Online",
      date: "Mar 2025",
      description: "Rigorous certification covering clustering limits, support vector machines, and feed-forward neural networks.",
      category: "Certification"
    },
    {
      id: "cert-4",
      title: "Full Stack Web Development & Databases",
      issuer: "Great Learning Academy",
      date: "Nov 2024",
      description: "Foundational architectures focusing on HTML, CSS, JavaScript, and Node/Express integration with REST APIs.",
      category: "Certification"
    }
  ];

  return (
    <section
      id="achievements"
      className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-extrabold mb-3">
            04 / Achievements & Profiles
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Coding Profiles & Certifications
          </h3>
          <div className="w-12 h-1 bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Profiles Statistics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Card 1: LeetCode Solving Tracker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-sm">
                    LC
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-800 dark:text-white text-base">LeetCode Stat Summary</h4>
                    <span className="text-[10px] font-mono text-slate-400">@Harini3007</span>
                  </div>
                </div>
                <Trophy className="w-5 h-5 text-amber-500 animate-bounce" />
              </div>

              {/* Solved Problems progress rings & parameters */}
              <div className="py-2 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                
                {/* Stats indicators circles */}
                <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="54" className="stroke-slate-100 dark:stroke-slate-800 fill-none" strokeWidth="8"/>
                    <circle cx="64" cy="64" r="54" className="stroke-indigo-650 dark:stroke-indigo-400 fill-none" strokeWidth="8" strokeDasharray="339" strokeDashoffset="120" strokeLinecap="round"/>
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-2xl font-display font-black text-slate-800 dark:text-white">220+</span>
                    <span className="text-[10px] font-mono font-medium text-slate-400 uppercase">SOLVED</span>
                  </div>
                </div>

                {/* Categories */}
                <div className="space-y-3 font-sans text-xs">
                  <div className="flex justify-between items-center p-2 rounded-lg bg-emerald-50/40 dark:bg-emerald-950/20 border-l-4 border-emerald-500">
                    <span className="font-medium text-slate-600 dark:text-slate-300">Easy Algorithms</span>
                    <span className="font-mono font-bold text-slate-850 dark:text-slate-200">120 Solved</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-amber-50/40 dark:bg-amber-950/20 border-l-4 border-amber-500">
                    <span className="font-medium text-slate-600 dark:text-slate-300">Medium Algorithms</span>
                    <span className="font-mono font-bold text-slate-850 dark:text-slate-200">85 Solved</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-rose-50/40 dark:bg-rose-950/20 border-l-4 border-rose-500">
                    <span className="font-medium text-slate-600 dark:text-slate-300">Hard Algorithms</span>
                    <span className="font-mono font-bold text-slate-850 dark:text-slate-200">15 Solved</span>
                  </div>
                </div>

              </div>
              
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-sans">
                Solving problems regularly helps to strengthen data structures logic and computational complexity parameters. Highly focused on arrays, sliding windows, and greedy algorithm strategies.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850">
              <a
                id="leetcode-profile-action-link"
                href="https://leetcode.com/u/Harini3007/"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 inline-flex justify-center items-center gap-2 bg-slate-50 hover:bg-amber-50 text-slate-800 hover:text-amber-600 dark:bg-slate-850 dark:hover:bg-amber-950/40 dark:text-white dark:hover:text-amber-400 font-semibold text-sm rounded-xl border border-slate-200 dark:border-slate-800 transition-colors"
              >
                <span>Verify LeetCode Profile</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Card 2: GitHub Repository Metrics */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center font-bold">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-800 dark:text-white text-base">GitHub Repositories</h4>
                    <span className="text-[10px] font-mono text-slate-400">@harini97443-hub</span>
                  </div>
                </div>
                <Code2 className="w-5 h-5 text-indigo-500" />
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-4 py-3">
                <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl text-center border border-slate-100 dark:border-slate-800">
                  <h4 className="text-3xl font-display font-extrabold text-indigo-600 dark:text-indigo-400">12+</h4>
                  <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-1">REPOSITORIES</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl text-center border border-slate-105 dark:border-slate-800">
                  <h4 className="text-3xl font-display font-extrabold text-indigo-600 dark:text-indigo-400">180+</h4>
                  <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-1">DEV COMMITS</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl text-center border border-slate-105 dark:border-slate-800">
                  <h4 className="text-3xl font-display font-extrabold text-indigo-600 dark:text-indigo-400">7</h4>
                  <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-1">COMPLETED PROJECT APPS</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl text-center border border-slate-105 dark:border-slate-800">
                  <h4 className="text-3xl font-display font-extrabold text-indigo-600 dark:text-indigo-400">3</h4>
                  <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-1">CODING CAMPAIGNS</p>
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans mt-1">
                Committed to writing reusable modules. Main projects include FUTURE_AI sequences, full-stack educational portals, and clinical diagnostic analyzers in stream structures.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850">
              <a
                id="github-profile-action-link"
                href="https://github.com/harini97443-hub"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 inline-flex justify-center items-center gap-2 bg-slate-50 hover:bg-indigo-50 text-slate-800 hover:text-indigo-600 dark:bg-slate-850 dark:hover:bg-indigo-950/40 dark:text-white dark:hover:text-indigo-400 font-semibold text-sm rounded-xl border border-slate-200 dark:border-slate-800 transition-colors"
              >
                <span>Explore GitHub Repository</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

        </div>

        {/* Certifications Sub-Grid */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/45 text-indigo-500">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
              Professional Training & Certifications
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <motion.div
                key={cert.id}
                id={`achievement-${cert.id}`}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200/60 dark:border-slate-800/80 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-4">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 dark:text-indigo-455 dark:bg-indigo-950/30">
                      {cert.issuer}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{cert.date}</span>
                  </div>
                  <h5 className="font-display font-bold text-slate-850 dark:text-slate-100 text-sm sm:text-base leading-snug">
                    {cert.title}
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans font-light">
                    {cert.description}
                  </p>
                </div>
                
                {/* Visual indicator bar */}
                <div className="w-full h-1 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-full mt-4" />
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
