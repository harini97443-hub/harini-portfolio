import React, { useState } from "react";
import { X, Mail, Lock, Sparkles, User, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface VisitorAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignInSuccess: (email: string) => void;
  initialMessage?: string;
}

export default function VisitorAuthModal({ isOpen, onClose, onSignInSuccess, initialMessage }: VisitorAuthModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!email || !email.includes("@")) {
      setError("Please input a valid email address.");
      return;
    }
    if (password.length < 5) {
      setError("Password must be at least 5 characters long.");
      return;
    }

    setLoading(true);
    // Simulate instant login/registration (fully functioning client-side context)
    setTimeout(() => {
      setLoading(false);
      onSignInSuccess(email);
      onClose();
    }, 700);
  };

  const signInAsEvaluator = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignInSuccess("evaluator@pragati.edu");
      onClose();
    }, 550);
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Dark interactive backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs"
      />

      {/* Floating auth window */}
      <motion.div
        initial={{ scale: 0.9, y: 15, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 15, opacity: 0 }}
        className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 z-10 overflow-hidden"
      >
        {/* Ambient top decoration */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal headers */}
        <div className="text-center space-y-2 mb-6">
          <div className="mx-auto w-10 h-10 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-550 dark:text-indigo-400 rounded-xl flex items-center justify-center border border-indigo-250/20">
            <User className="w-5 h-5" />
          </div>
          <h4 className="text-lg font-display font-bold text-slate-900 dark:text-white">
            {isSignUp ? "Visitor Registration" : "Visitor Sign-In Portal"}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-sans max-w-xs mx-auto">
            {initialMessage || "Check in with your email address to shortlist favorite projects and unlock custom visitor features!"}
          </p>
        </div>

        {/* Main Error box */}
        {error && (
          <div className="p-3 mb-4 rounded-xl text-xs bg-rose-500/10 text-rose-800 dark:text-rose-300 border border-rose-500/20 text-center font-sans">
            {error}
          </div>
        )}

        {/* Credentials form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Any Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                placeholder="evaluator@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/40"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Select Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/40"
              />
            </div>
          </div>

          {/* Prompt/Instructions */}
          <div className="p-2.5 rounded-lg bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/15 text-[10px] text-emerald-800 dark:text-emerald-350 leading-relaxed font-sans text-center">
            💡 <strong>Evaluation Notice:</strong> You can type in <em>any custom email</em> and password to sign up and save items dynamically. No pre-existing account required!
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : isSignUp ? (
              <span>Create Account & Log In</span>
            ) : (
              <span>Sign In with Email</span>
            )}
          </button>
        </form>

        {/* Separator / OR */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">OR</span>
          <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
        </div>

        {/* Interactive Highlight 1-Click Fast-Action button */}
        <button
          type="button"
          onClick={signInAsEvaluator}
          disabled={loading}
          className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-100 rounded-xl text-xs sm:text-sm font-semibold transition-all border border-slate-200 dark:border-slate-750 flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>One-Click Evaluator Sign-In</span>
        </button>

        {/* Toggle between Login and Registration toggling */}
        <div className="mt-5 text-center text-xs">
          <button
            type="button"
            onClick={() => { setIsSignUp(!isSignUp); setError(""); }}
            className="text-slate-500 dark:text-slate-400 hover:text-indigo-605 focus:outline-hidden"
          >
            {isSignUp ? (
              <span>Already checked in? <strong className="text-indigo-600 dark:text-indigo-400 hover:underline">Log In here</strong></span>
            ) : (
              <span>First time visiting? <strong className="text-indigo-600 dark:text-indigo-400 hover:underline">Register an account</strong></span>
            )}
          </button>
        </div>

      </motion.div>
    </div>
  );
}
