import React from "react";
import { Download, Printer, User, ArrowRight, Brain, Briefcase } from "lucide-react";
import { motion } from "motion/react";

export default function ResumeSection() {
  
  // Custom print handler for optimal high-contrast resume printing
  const handlePrint = () => {
    window.print();
  };

  const downloadTextResume = () => {
    const resumeText = `
HARINI KAYALA
Artificial Intelligence Student
Email: harini97443@gmail.com
LinkedIn: https://www.linkedin.com/in/harini-kayala-baab5932a
GitHub: https://github.com/harini97443-hub
LeetCode: https://leetcode.com/u/Harini3007/

==================================================
PROFESSIONAL SUMMARY
==================================================
I am a passionate Artificial Intelligence student with a strong interest in AI techniques, 
Web Development, and Problem Solving. I enjoy building real-world projects, learning new 
technologies, and continuously improving my coding skills.

==================================================
EDUCATION
==================================================
Pragati Engineering College
B.Tech Undergrad (Computer Science - Artificial Intelligence)

==================================================
SKILLS
==================================================
- Programming: Python, HTML5, CSS3, JavaScript ES6
- Artificial Intelligence: Convolutional Networks, Sentiment Classifier, AI Predictions, Scikit-Learn, OpenCV
- Core Skills: Complex Problem Solving, Data Structures & Algorithms (220+ Solved on LeetCode)
- Tooling: Git, Express.js APIs, React.js Frontend, Node, Interactive Study models

==================================================
HIGHLIGHTED PROJECTS
==================================================
1. FUTURE_AI_01 (Artificial Intelligence)
   An exploratory AI research model focusing on forward-looking predictions and advanced pattern testing.
   Link: https://github.com/harini97443-hub
   
2. FUTURE_AI_02 (Artificial Intelligence)
   Natural Language Processing (NLP) pipeline designed to cluster real-time user questions and sentiment scores.
   Link: https://github.com/harini97443-hub
   
3. Diabetes Prediction App (Artificial Intelligence)
   Clinical analyzer running patient physiological markers into a trained gradient prediction classifier.
   Link: https://github.com/harini97443-hub

4. Smart Education adaptive portal
   Adaptive study structure featuring dynamic level testing and content recommendation loops.
   Link: https://github.com/harini97443-hub

==================================================
ADDITIONAL ACHIEVEMENTS
==================================================
- Solved over 220 algorithmic problems on LeetCode under handle @Harini3007
- Built 12+ public repositories on GitHub containing full-stack codes
- Active member of Computer Science student chapter under Pragati Engineering College
    `;
    
    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Harini_Kayala_Resume.txt");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="resume"
      className="py-20 bg-white dark:bg-slate-900 transition-colors relative print:bg-white print:py-0"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (hidden on print) */}
        <div className="text-center max-w-3xl mx-auto mb-12 print:hidden">
          <h2 className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-extrabold mb-3">
            05 / Curriculum Vitae
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Professional Resume
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-sans">
            Inspect the interactive curriculum vitae or print a recruitment-ready copy directly.
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Download & Print Dashboard (hidden on print) */}
        <div className="flex flex-wrap gap-4 items-center justify-center mb-10 print:hidden">
          <button
            id="print-resume-cta-btn"
            onClick={handlePrint}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-semibold text-sm rounded-xl shadow-md flex items-center gap-2 cursor-pointer transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
          
          <button
            id="download-resume-txt-btn"
            onClick={downloadTextResume}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-205 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-800 dark:text-white font-semibold text-sm rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-2 cursor-pointer transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download Text CV</span>
          </button>
        </div>

        {/* Printable Resume Canvas Sheet (Dual Column styled) */}
        <div
          id="printable-resume-card"
          className="bg-slate-50 dark:bg-slate-950 p-6 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl print:shadow-none print:border-none print:p-0 print:bg-white print:text-black dark:print:bg-white dark:print:text-black"
        >
          {/* Resume Header */}
          <div className="border-b-2 border-indigo-550/80 dark:border-indigo-500 pb-6 mb-6 flex flex-col md:flex-row md:justify-between md:items-end gap-4 print:text-black">
            <div>
              <h3 className="text-3xl font-display font-bold text-slate-900 dark:text-white print:text-black">
                Harini Kayala
              </h3>
              <p className="text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-1 font-bold tracking-wider uppercase print:text-indigo-600">
                Artificial Intelligence Student
              </p>
            </div>
            
            {/* Contact details */}
            <div className="text-xs font-mono text-slate-550 dark:text-slate-400 space-y-1 text-left md:text-right print:text-slate-750">
              <p>Email: harini97443@gmail.com</p>
              <p>LinkedIn: <span className="underline select-all">linkedin.com/in/harini-kayala-baab5932a</span></p>
              <p>GitHub: <span className="underline select-all">github.com/harini97443-hub</span></p>
              <p>LeetCode: <span className="underline select-all">leetcode.com/u/Harini3007/</span></p>
            </div>
          </div>

          {/* Double Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 print:text-black">
            
            {/* Left Column: Education / Technical Skills */}
            <div className="md:col-span-4 space-y-6">
              
              {/* Summary Block */}
              <div>
                <h4 className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1.5 print:text-indigo-600">
                  <User className="w-4 h-4" />
                  <span>Profile Summary</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans print:text-slate-800">
                  Passionate Computer Science student with specialized study focusing on algorithmic problem-solving and neural structures. Active programmer seeking modern AI internships.
                </p>
              </div>

              {/* Education Block */}
              <div>
                <h4 className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1.5 print:text-indigo-600">
                  <Brain className="w-4 h-4" />
                  <span>Education</span>
                </h4>
                <div className="space-y-1 text-xs">
                  <h5 className="font-bold text-slate-800 dark:text-slate-205 print:text-black">Pragati Engineering College</h5>
                  <p className="text-slate-600 dark:text-slate-400 print:text-slate-700">B.Tech Student (UG Undergrad)</p>
                  <p className="text-slate-400 font-mono text-[10px]">Artificial Intelligence & Computational Foundations</p>
                </div>
              </div>

              {/* Skills list */}
              <div>
                <h4 className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1.5 print:text-indigo-600">
                  <span>Technical Skills</span>
                </h4>
                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 print:text-slate-850 list-disc list-inside">
                  <li>Python Programming</li>
                  <li>Artificial Intelligence</li>
                  <li>HTML & CSS Standards</li>
                  <li>Complex Problem Solving</li>
                  <li>Data Structures (DSA)</li>
                  <li>REST APIs (Express.js)</li>
                  <li>React.js / JavaScript</li>
                </ul>
              </div>

            </div>

            {/* Right Column: Projects & Profiles */}
            <div className="md:col-span-8 space-y-6 md:border-l md:border-slate-200 dark:md:border-slate-850 md:pl-8 print:border-l print:border-slate-300 print:pl-6">
              
              {/* Highlighted Projects */}
              <div>
                <h4 className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-3 flex items-center gap-1.5 print:text-indigo-600">
                  <Briefcase className="w-4 h-4" />
                  <span>Academic Projects</span>
                </h4>
                
                <div className="space-y-4 text-xs font-sans">
                  
                  <div>
                    <h5 className="font-bold text-slate-800 dark:text-slate-200 flex justify-between items-center print:text-black">
                      <span>FUTURE_AI Series (Prediction Systems)</span>
                      <span className="font-mono text-[9px] font-normal text-slate-400">Python / TF</span>
                    </h5>
                    <p className="text-slate-550 dark:text-slate-400 print:text-slate-750 font-light mt-1 text-xs">
                      Engineered advanced classification and sequential forecast models using Scikit-Learn pipelines. Deployed frame object detection metrics using convolutional arrays.
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-800 dark:text-slate-205 flex justify-between items-center print:text-black">
                      <span>Smart Education adaptive study portal</span>
                      <span className="font-mono text-[9px] font-normal text-slate-400">React / Express</span>
                    </h5>
                    <p className="text-slate-550 dark:text-slate-400 print:text-slate-755 font-light mt-1 text-xs">
                      Programmed adaptative test questions where student levels recalibrate feedback metrics following real-time accuracy scoring.
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-800 dark:text-slate-205 flex justify-between items-center print:text-black">
                      <span>Diabetes Prediction Application</span>
                      <span className="font-mono text-[9px] font-normal text-slate-400">Python / Streamlit</span>
                    </h5>
                    <p className="text-slate-550 dark:text-slate-400 print:text-slate-755 font-light mt-1 text-xs">
                      Trained standard diagnostic features representing glucose density models, offering 84% accuracy forecasting clinical risks.
                    </p>
                  </div>

                </div>
              </div>

              {/* Profiles & Accomplishment lines */}
              <div>
                <h4 className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2 print:text-indigo-600">
                  <span>Credentials & Milestones</span>
                </h4>
                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 print:text-slate-855 leading-relaxed font-sans list-disc list-inside">
                  <li>Maintained LeetCode problem solving under ID <strong className="font-bold">@Harini3007</strong>, solving over 220+ algorithm tests to improve OOP concepts.</li>
                  <li>Constructed 12+ public codebases containing automated artificial intelligence modules and Express.js REST backends on GitHub.</li>
                  <li>Aspirant certified in Artificial Intelligence Foundations by SWAYAM/NPTEL units.</li>
                </ul>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
