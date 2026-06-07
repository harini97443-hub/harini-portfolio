import React, { useState, useEffect } from "react";
import { ArrowRight, FileText, Sparkles, Github, Linkedin, Brain, Mail } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const words = ["Artificial Intelligence Student", "B.Tech Scholar", "Problem Solver", "Web Developer"];
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[currentWordIdx];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullWord.slice(0, currentText.length + 1));
        if (currentText === fullWord) {
          // Pause at full word
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullWord.slice(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIdx((prev) => (prev + 1) % words.length);
          setTypingSpeed(100);
          return;
        }
      }
      
      setTypingSpeed(isDeleting ? 40 : 100);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx]);

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center pt-24 pb-16 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      {/* Dynamic Background Grid Mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />
      
      {/* Decorative Radial Light Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-72 h-72 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Info Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Status Pill Indicator */}
            <motion.div
              id="hero-status-pill"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-semibold tracking-wide"
            >
              <Brain className="w-4.5 h-4.5 animate-pulse text-indigo-500 dark:text-indigo-400" />
              <span>ACTIVELY SEEKING INTERNSHIPS</span>
            </motion.div>

            {/* Main Greeting & Name */}
            <div className="space-y-3">
              <motion.h4
                id="hero-subheading"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-lg sm:text-xl font-display font-medium text-slate-500 dark:text-slate-400"
              >
                Hello, my name is
              </motion.h4>
              <motion.h1
                id="hero-heading"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-slate-900 dark:text-white leading-tight tracking-tight"
              >
                Harini Kayala
              </motion.h1>
              
              {/* Typewriter text container */}
              <motion.div
                id="hero-typewriter-container"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="h-10 sm:h-12 flex items-center"
              >
                <span className="text-xl sm:text-2xl font-mono text-indigo-600 dark:text-indigo-400 font-semibold flex items-center leading-none">
                  I'm a <span className="text-slate-900 dark:text-slate-100 ml-2 font-display">{currentText}</span>
                  <span className="typed-cursor text-indigo-600 dark:text-indigo-400 ml-1 inline-block font-sans font-light">|</span>
                </span>
              </motion.div>
            </div>

            {/* Concise professional summary focusing on recruit-friendliness */}
            <motion.p
              id="hero-description"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl font-sans font-light leading-relaxed"
            >
              I am a passionate Artificial Intelligence student with a strong interest in AI techniques, Web Development, and Problem Solving. I enjoy building real-world projects, learning new technologies, and continuously improving my coding skills to drive innovative solutions.
            </motion.p>

            {/* Call To Actions */}
            <motion.div
              id="hero-ctas"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-2 w-full sm:w-auto"
            >
              <button
                id="hero-cta-projects"
                onClick={() => handleScrollTo("#projects")}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-md shadow-indigo-600/10 hover:shadow-lg transition-all dark:bg-indigo-500 dark:hover:bg-indigo-600 cursor-pointer text-sm sm:text-base group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-cta-resume"
                onClick={() => handleScrollTo("#resume")}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-white dark:border-slate-800 font-medium shadow-sm transition-all cursor-pointer text-sm sm:text-base"
              >
                <FileText className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>My Resume</span>
              </button>
            </motion.div>

            {/* Quick social links */}
            <motion.div
              id="hero-socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-4 pt-4"
            >
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest font-semibold">Connections:</span>
              <div className="flex gap-2">
                <a
                  id="hero-linkedin-link"
                  href="https://www.linkedin.com/in/harini-kayala-baab5932a"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-900 dark:hover:bg-indigo-950/40 dark:text-slate-400 dark:hover:text-indigo-400 border border-slate-200/40 dark:border-slate-800/80 transition-all shadow-sm"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  id="hero-github-link"
                  href="https://github.com/harini97443-hub"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-900 dark:hover:bg-indigo-950/40 dark:text-slate-400 dark:hover:text-indigo-400 border border-slate-200/40 dark:border-slate-800/80 transition-all shadow-sm"
                  title="GitHub Organization"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  id="hero-leetcode-link"
                  href="https://leetcode.com/u/Harini3007/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-900 dark:hover:bg-indigo-950/40 dark:text-slate-400 dark:hover:text-amber-500 border border-slate-200/40 dark:border-slate-800/80 transition-all shadow-sm font-semibold flex items-center justify-center text-[10px] w-9 h-9"
                  title="LeetCode Profile"
                >
                  LC
                </a>
                <a
                  id="hero-mail-link"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo("#contact");
                  }}
                  className="p-2.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-900 dark:hover:bg-indigo-950/40 dark:text-slate-400 dark:hover:text-indigo-400 border border-slate-200/40 dark:border-slate-800/80 transition-all shadow-sm"
                  title="Email Address"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

          </div>

          {/* Profile Visual Column */}
          <div className="lg:col-span-5 flex justify-center relative mt-4 lg:mt-0">
            {/* Glowing border effects */}
            <div className="relative group w-72 sm:w-80 lg:w-85 aspect-square">
              
              {/* Outer double glow */}
              <div className="absolute -inset-1.5 opacity-75 blur bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 rounded-3xl transition duration-1000 group-hover:duration-200 group-hover:opacity-100 animate-tilt" />
              <div className="absolute -inset-4 opacity-20 blur-xl bg-indigo-500 rounded-3xl group-hover:opacity-30" />

              {/* Main Visual Content Container */}
              <div className="relative w-full h-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-250 dark:border-slate-800 flex flex-col justify-between p-6 shadow-2xl">
                
                {/* Header indicators */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">model_loaded.py</span>
                </div>

                {/* Simulated professional avatar visualization */}
                <div className="flex-1 flex flex-col items-center justify-center py-6 text-center">
                  <div className="relative w-28 h-28 rounded-full overflow-hidden border-3 border-indigo-500/80 p-1 bg-slate-50 dark:bg-slate-850 shadow-inner mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80"
                      alt="Harini Kayala Professional Profile"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white leading-none">Harini Kayala</h3>
                  <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 mt-1.5 font-semibold uppercase tracking-wider">AI Student @ PEC</p>
                  
                  {/* B.Tech Pragati Engineering College text */}
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">B.Tech Artificial Intelligence Aspirant</span>
                </div>

                {/* Footer specs */}
                <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4 text-left">
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="bg-slate-50 dark:bg-slate-950 p-2 rounded-lg border border-slate-200/40 dark:border-slate-800/50">
                      <span className="block text-slate-400 font-mono">PRIMARY</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200 font-sans">Python / AI</span>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-950 p-2 rounded-lg border border-slate-200/40 dark:border-slate-800/50">
                      <span className="block text-slate-400 font-mono">PROBLEM SOLVING</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200 font-sans">LeetCode </span>
                    </div>
                  </div>
                </div>

              </div>
              
              {/* Floating tech badge */}
              <div className="absolute -bottom-4 -right-4 bg-indigo-600 text-white dark:bg-indigo-500 px-3.5 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 border border-indigo-400 animate-bounce delay-1000">
                <Brain className="w-4 h-4 text-amber-300" />
                <span className="text-[11px] font-mono font-bold tracking-tight">AI</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
