import React from "react";
import { GraduationCap, Award, Compass, Heart, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const learningTimeline = [
    {
      year: "Current",
      title: "B.Tech Student",
      institution: "Pragati Engineering College",
      description: "Focusing on Artificial Intelligence algorithms, Deep Learning models, Web Architectures, and continuous programming drills.",
      icon: <GraduationCap className="w-5 h-5" />
    },
    {
      year: "Practice",
      title: "Algorithm Specialist",
      institution: "LeetCode & GitHub Practice",
      description: "Solving hundreds of algorithmic structures. Designing robust prediction engines and client modules in Python and TypeScript.",
      icon: <Award className="w-5 h-5" />
    },
    {
      year: "Vision",
      title: "Future AI Professional",
      institution: "Artificial Intelligence & Web Deployment",
      description: "Aiming to build real-world AI applications that blend backend intelligence with performant and beautiful user interfaces.",
      icon: <Compass className="w-5 h-5" />
    }
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-slate-900 transition-colors relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-extrabold mb-3">
            01 / Professional Summary
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            About Me & Learning Journey
          </h3>
          <div className="w-12 h-1 bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Detailed Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <h4 className="text-2xl font-display font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span className="text-indigo-500">Studying Artificial</span> Intelligence
            </h4>
            
            <p className="text-slate-600 dark:text-slate-400 font-sans leading-relaxed text-sm sm:text-base">
              I am a passionate B.Tech student at <strong>Pragati Engineering College</strong> with a core focus on Artificial Intelligence, Web Development, and Problem Solving. I love turning theoretical algorithms into fully functioning interactive products.
            </p>

            <p className="text-slate-600 dark:text-slate-400 font-sans leading-relaxed text-sm sm:text-base">
              Ever since getting introduced to Python, my learning journey has revolved around crafting systems that learn from data. Whether it's training disease prediction pipelines or structuring reactive frontend quiz modules, my focus resides inside high-efficiency code execution and visually satisfying layout designs.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800">
                <span className="text-3xl font-display font-extrabold text-indigo-600 dark:text-indigo-400 block">PEC</span>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Pragati Engineering</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800">
                <span className="text-3xl font-display font-extrabold text-indigo-600 dark:text-indigo-400 block">3+</span>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Profiles Solved</span>
              </div>
            </div>

            {/* Quick Goals block */}
            <div className="bg-indigo-550/5 dark:bg-indigo-950/10 border border-indigo-100/60 dark:border-indigo-950 px-5 py-4 rounded-xl flex gap-3.5 items-start">
              <Heart className="w-5 h-5 text-indigo-500 mt-1 flex-shrink-0 animate-pulse" />
              <div>
                <h5 className="font-display font-semibold text-sm text-slate-800 dark:text-slate-200">Career Goals</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">
                  "Continuously refine coding proficiency through demanding internship roles, with the ultimate target of deploying human-aligned intelligent systems that automate critical healthcare and education operations."
                </p>
              </div>
            </div>
          </div>

          {/* Timeline Milestones Column */}
          <div className="lg:col-span-6 relative">
            <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-850" />
            
            <div className="space-y-8 pl-10 relative">
              {learningTimeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group bg-slate-55/70 dark:bg-slate-900 hover:bg-slate-50/50 dark:hover:bg-slate-850/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 transition-all shadow-sm"
                >
                  {/* Timeline Badge */}
                  <div className="absolute -left-[50px] top-6 w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border-2 border-indigo-500 text-indigo-550 flex items-center justify-center shadow-md dark:text-indigo-400">
                    {item.icon}
                  </div>

                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/40">
                    {item.year}
                  </span>

                  <h4 className="text-base font-display font-bold text-slate-800 dark:text-slate-200 mt-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 font-medium font-sans">
                    {item.institution}
                  </p>
                  
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-450 mt-2 font-sans font-light leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
