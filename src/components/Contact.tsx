import React, { useState } from "react";
import { Mail, MapPin, Send, AlertCircle, Linkedin, Github, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactProps {
  onNewContactAdded?: () => void;
}

export default function Contact({ onNewContactAdded }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setFeedbackMsg("Please double check that all fields are filled.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        if (onNewContactAdded) {
          onNewContactAdded(); // Update contact list in admin panel
        }
      } else {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to submit message to the Express server");
      }
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setFeedbackMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-extrabold mb-3">
            06 / Connect Now
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Get In Touch
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-sans font-light">
            Have an open internship opportunity or want to work together? Drop a message directly to my database counter!
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Left: Contact Specs info */}
          <div className="lg:col-span-5 space-y-6">
            <h4 className="text-xl font-display font-bold text-slate-800 dark:text-white">
              Contact Handlers
            </h4>
            
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-405 font-sans leading-relaxed">
              I am interested in student developer positions, machine learning training, algorithmic research, or problem-solving collaborations. Let me know what you are looking for!
            </p>

            <div className="space-y-4">
              
              {/* Box: Location */}
              <div className="flex gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">LOCATION</h5>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-semibold mt-0.5 font-sans">PEC Hostel, Pragati College, India</p>
                </div>
              </div>

              {/* Box: Email */}
              <a
                href="mailto:harini97443@gmail.com"
                className="block flex gap-4 p-4 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-850/50 border border-slate-205 dark:border-slate-850 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/45 text-indigo-500 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">EMAIL ADDRESS</h5>
                  <p className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5 font-sans underline select-all">harini97443@gmail.com</p>
                </div>
              </a>

            </div>

            {/* Coding profiles card shortcut buttons */}
            <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-205 dark:border-slate-850 space-y-3">
              <h5 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">Connect with me online</h5>
              <div className="flex gap-2">
                <a
                  id="contact-linkedin-btn"
                  href="https://www.linkedin.com/in/harini-kayala-baab5932a"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2 px-3 bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all dark:bg-indigo-950/30 dark:text-indigo-400 dark:hover:bg-indigo-500/80 dark:hover:text-white"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  id="contact-github-btn"
                  href="https://github.com/harini97443-hub"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right: Message inputs panel */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative">
              <div className="flex items-center gap-2 mb-6 text-slate-800 dark:text-white font-display font-medium text-lg">
                <MessageSquare className="w-5 h-5 text-indigo-500" />
                <span>Write a Message</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Visual success notice */}
                <AnimatePresence>
                  {status === "success" && (
                    <motion.div
                      id="contact-success-banner"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 text-xs sm:text-sm flex gap-3"
                    >
                      <MessageSquare className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      <div>
                        <strong className="font-bold">Message saved!</strong>
                        <p className="text-[11px] font-sans text-slate-500 dark:text-slate-400 mt-0.5">
                          Thank you so much. Your submission was written directly to the database. You can instantly view it in the <strong>Admin Dashboard</strong> below!
                        </p>
                      </div>
                    </motion.div>
                  )}
                  
                  {status === "error" && (
                    <motion.div
                      id="contact-error-banner"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl bg-rose-500/10 text-rose-800 dark:text-rose-300 border border-rose-500/30 text-xs sm:text-sm flex gap-3"
                    >
                      <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                      <div>
                        <strong className="font-bold">Failed to submit</strong>
                        <p className="text-[11px] font-sans mt-0.5">{feedbackMsg}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Input 1: Name */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-form-name" className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                    Your Name
                  </label>
                  <input
                    id="contact-form-name"
                    name="name"
                    type="text"
                    required
                    placeholder="E.g., John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-205 dark:border-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-sans"
                    disabled={status === "submitting"}
                  />
                </div>

                {/* Input 2: Email */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-form-email" className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    id="contact-form-email"
                    name="email"
                    type="email"
                    required
                    placeholder="E.g., recruiter@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-205 dark:border-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-sans"
                    disabled={status === "submitting"}
                  />
                </div>

                {/* Input 3: Message */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-form-message" className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                    Message Body
                  </label>
                  <textarea
                    id="contact-form-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Hi Harini, I reviewed your project portfolio..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-205 dark:border-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-sans resize-none"
                    disabled={status === "submitting"}
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    id="contact-form-submit-btn"
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-3 bg-indigo-650 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white font-semibold text-sm rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {status === "submitting" ? (
                      <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
