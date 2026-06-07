import React from "react";
import { Brain, Code, Cpu, Network, Database, Layers, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { SkillCategory } from "../types";

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Artificial Intelligence",
      skills: [
        { name: "Python", percentage: 90, color: "from-blue-500 to-amber-505 bg-blue-500" },
        { name: "Artificial Intelligence & Algorithms", percentage: 85, color: "from-indigo-500 to-purple-500 bg-indigo-500" },
        { name: "Scikit-Learn (Classification / Prediction)", percentage: 80, color: "from-sky-500 to-indigo-500 bg-sky-500" },
        { name: "Deep Learning (TensorFlow / PyTorch)", percentage: 70, color: "from-orange-500 to-red-500 bg-orange-500" },
      ]
    },
    {
      title: "Web Development Frameworks",
      skills: [
        { name: "HTML & CSS Stylesheets", percentage: 95, color: "from-orange-500 to-orange-600 bg-orange-500" },
        { name: "Tailwind CSS Styling", percentage: 90, color: "from-teal-400 to-blue-500 bg-teal-400" },
        { name: "JavaScript / React.js Engine", percentage: 80, color: "from-yellow-400 to-amber-500 bg-yellow-400" },
        { name: "Node.js & Express REST APIs", percentage: 75, color: "from-green-500 to-emerald-600 bg-green-500" },
      ]
    },
    {
      title: "Engineering & Problem Solving",
      skills: [
        { name: "Problem Solving (LeetCode / Coding)", percentage: 88, color: "from-indigo-650 bg-indigo-600" },
        { name: "Data Structures & OOPs Design", percentage: 82, color: "from-purple-500 to-pink-500 bg-purple-550" },
        { name: "Relational Structures (SQL & JSON Storage)", percentage: 80, color: "from-emerald-400 to-teal-500 bg-teal-500" },
        { name: "Git & Version Control Workflow", percentage: 85, color: "from-purple-600 to-indigo-700 bg-indigo-750" },
      ]
    }
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-extrabold mb-3">
            02 / Skills & Capabilities
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Technical Skill Inventory
          </h3>
          <div className="w-12 h-1 bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/55 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
                  {catIdx === 0 && (
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <Brain className="w-5 h-5" />
                    </div>
                  )}
                  {catIdx === 1 && (
                    <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                      <Code className="w-5 h-5" />
                    </div>
                  )}
                  {catIdx === 2 && (
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Cpu className="w-5 h-5" />
                    </div>
                  )}
                  <h4 className="font-display font-bold text-slate-800 dark:text-white text-base">
                    {cat.title}
                  </h4>
                </div>

                {/* Progress Bars */}
                <div className="space-y-6">
                  {cat.skills.map((skill, skIdx) => (
                    <div key={skIdx} id={`skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`} className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-sans">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {skill.name}
                        </span>
                        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                          {skill.percentage}%
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: skIdx * 0.1 }}
                          className={`h-full rounded-full ${skill.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Badge Footer */}
              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                <span>ACTIVE PROJECT VERIFIED</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
