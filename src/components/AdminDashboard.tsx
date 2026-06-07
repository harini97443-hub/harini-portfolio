import React, { useState, useEffect } from "react";
import { Key, FolderPlus, MessageSquare, ListCollapse, Trash, Eye, CheckCircle2, Lock, Unlock, LogOut, ChevronRight, RefreshCw, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Project, ContactSubmission } from "../types";

interface AdminDashboardProps {
  projects: Project[];
  refreshProjects: () => void;
  contacts: ContactSubmission[];
  refreshContacts: () => void;
  loadingContacts: boolean;
  contactsError: string | null;
}

export default function AdminDashboard({
  projects,
  refreshProjects,
  contacts,
  refreshContacts,
  loadingContacts,
  contactsError
}: AdminDashboardProps) {
  
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [submittingAuth, setSubmittingAuth] = useState(false);
  const [showDemoTip, setShowDemoTip] = useState(false);

  // Tab state: "projects" | "contacts"
  const [activeTab, setActiveTab] = useState<"projects" | "contacts">("projects");

  // Project editor form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    technologies: "",
    githubUrl: "",
    imageUrl: "",
    viewUrl: "",
    category: "Artificial Intelligence"
  });
  
  const [projectActionStatus, setProjectActionStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [projectActionMsg, setProjectActionMsg] = useState("");

  // Check for existing token
  useEffect(() => {
    const savedToken = localStorage.getItem("admin-token-harini-kayala");
    if (savedToken) {
      setIsLoggedIn(true);
      refreshContacts();
    }
  }, []);

  // Handle Admin Auth Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setSubmittingAuth(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("admin-token-harini-kayala", data.token);
        setIsLoggedIn(true);
        refreshContacts();
        setUsername("");
        setPassword("");
      } else {
        const errData = await res.json();
        throw new Error(errData.message || "Invalid Credentials");
      }
    } catch (err: any) {
      setAuthError(err.message || "Login failed. Connect on port 3000.");
    } finally {
      setSubmittingAuth(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("admin-token-harini-kayala");
    setIsLoggedIn(false);
  };

  // Populate editor form for edit action
  const handleEditInit = (proj: Project) => {
    setEditingId(proj.id);
    setProjectForm({
      title: proj.title,
      description: proj.description,
      technologies: proj.technologies.join(", "),
      githubUrl: proj.githubUrl,
      imageUrl: proj.imageUrl,
      viewUrl: proj.viewUrl || "",
      category: proj.category
    });
    setProjectActionStatus("idle");
  };

  // Clear form
  const clearProjectForm = () => {
    setEditingId(null);
    setProjectForm({
      title: "",
      description: "",
      technologies: "",
      githubUrl: "",
      imageUrl: "",
      viewUrl: "",
      category: "Artificial Intelligence"
    });
  };

  // Submit Project Form (Create or Update)
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description) {
      setProjectActionStatus("error");
      setProjectActionMsg("Title and description parameters are required.");
      return;
    }

    setProjectActionStatus("submitting");

    const endpoint = editingId ? `/api/projects/${editingId}` : "/api/projects";
    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projectForm)
      });

      if (res.ok) {
        setProjectActionStatus("success");
        setProjectActionMsg(editingId ? "Project updated successfully!" : "New project card added dynamically!");
        clearProjectForm();
        refreshProjects();
        
        // Reset status alert after 3 seconds
        setTimeout(() => setProjectActionStatus("idle"), 3500);
      } else {
        throw new Error("Failed to write project database parameters.");
      }
    } catch (err: any) {
      setProjectActionStatus("error");
      setProjectActionMsg(err.message || "Project action failed.");
    }
  };

  // Delete project
  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project? This will save the database instantly.")) return;

    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "DELETE"
      });

      if (res.ok) {
        refreshProjects();
      } else {
        alert("Failed to delete project");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete contact form submission
  const handleDeleteContact = async (id: string) => {
    if (!confirm("Are you sure you want to delete this response message?")) return;

    try {
      const res = await fetch(`/api/contacts/${id}`, {
        method: "DELETE"
      });

      if (res.ok) {
        refreshContacts();
      } else {
        alert("Failed to remove contact submission");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section
      id="admin"
      className="py-20 bg-slate-100 dark:bg-slate-950 transition-colors border-t border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-extrabold mb-3">
            07 / Admin Control Deck
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Database Administration
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 font-sans font-light">
            An active full-stack dashboard allowing real-time CRUD manipulations of Harini’s portfolio cards and contact feedback registers.
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Dynamic Authenticated vs Guest Interface */}
        {!isLoggedIn ? (
          /* Guest Access Interface (Login Required) */
          <div className="max-w-md mx-auto">
            
            {/* Developer credentials visual tip (Collapsible & Secure) */}
            <div className="mb-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 text-center text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-350 font-medium flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Secure Project Mode</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowDemoTip(!showDemoTip)}
                  className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-mono bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 rounded-lg transition-colors border border-indigo-200/20"
                >
                  {showDemoTip ? "Hide Demo Credentials" : "Show Demo Credentials"}
                </button>
              </div>
              
              <AnimatePresence>
                {showDemoTip ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden text-left mt-3 pt-3 border-t border-slate-200/55 dark:border-slate-800/80 space-y-2 text-slate-500 dark:text-slate-400"
                  >
                    <p className="font-sans leading-relaxed">
                      This portfolio includes a dynamic Admin Dashboard for CRUD operations. To test creating projects, deleting projects, or reading messages, use:
                    </p>
                    <div className="text-[11px] font-mono bg-white dark:bg-slate-950 p-2 rounded-lg border border-slate-200 dark:border-slate-800 flex justify-between">
                      <div>
                        <span className="text-slate-400">User:</span>{" "}
                        <strong className="text-slate-800 dark:text-slate-200">admin</strong>
                      </div>
                      <div>
                        <span className="text-slate-450">Pass:</span>{" "}
                        <strong className="text-slate-800 dark:text-slate-200">harini2026</strong>
                      </div>
                    </div>
                    <p className="text-[10px] text-indigo-600 dark:text-indigo-400 italic">
                      💡 Tip for Harini: To secure this website for production, you can set the <code className="bg-slate-100 dark:bg-slate-950 px-1 py-0.5 rounded text-[9px]">ADMIN_USERNAME</code> and <code className="bg-slate-100 dark:bg-slate-955 px-1 py-0.5 rounded text-[9px]">ADMIN_PASSWORD</code> environment variables in your deployment dashboard!
                    </p>
                  </motion.div>
                ) : (
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 text-left mt-1.5 leading-relaxed font-sans">
                    The control deck is login-protected. Only authorized administrators with credentials can add/edit projects or view private contact form submissions.
                  </p>
                )}
              </AnimatePresence>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-205 dark:border-slate-800 shadow-xl">
              <div className="flex flex-col items-center justify-center pb-6 border-b border-slate-100 dark:border-slate-800 mb-6">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center shadow-inner">
                  <Lock className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-lg text-slate-850 dark:text-white mt-3">Admin Console authentication</h4>
                <p className="text-[11px] font-mono text-slate-400 mt-1">REST API gateway protected</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                {authError && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-350 border border-rose-100 dark:border-rose-905 rounded-xl text-xs text-center font-sans">
                    {authError}
                  </div>
                )}
                
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Username</label>
                  <input
                    id="admin-login-username"
                    type="text"
                    required
                    placeholder="E.g., admin"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-2 text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-200 dark:border-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-550/30"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Password</label>
                  <input
                    id="admin-login-password"
                    type="password"
                    required
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-200 dark:border-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-550/30"
                  />
                </div>

                <button
                  id="admin-login-submit"
                  type="submit"
                  disabled={submittingAuth}
                  className="w-full py-3 bg-indigo-650 dark:bg-indigo-500 text-white rounded-xl text-sm font-semibold hover:bg-indigo-705 cursor-pointer flex justify-center items-center gap-1.5"
                >
                  {submittingAuth ? (
                    <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  ) : (
                    <>
                      <Unlock className="w-4 h-4" />
                      <span>Authenticate Access</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Authenticated Dashboard deck */
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-202 dark:border-slate-800 shadow-xl overflow-hidden">
            
            {/* Header dashboard statusbar */}
            <div className="bg-slate-50 dark:bg-slate-850 px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
                  <Unlock className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-semibold text-slate-800 dark:text-white uppercase tracking-wider">HARINI KAYALA ADMIN SESSION</h4>
                  <p className="text-[10px] font-mono text-slate-400 uppercase">ACCESS TOKEN STATUS: ACTIVE CONSOLE</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Navigator tabs */}
                <div className="inline-flex rounded-xl bg-slate-200/55 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-350">
                  <button
                    id="admin-tab-projects"
                    onClick={() => setActiveTab("projects")}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${activeTab === "projects" ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm" : ""}`}
                  >
                    Manage Projects
                  </button>
                  <button
                    id="admin-tab-contacts"
                    onClick={() => setActiveTab("contacts")}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${activeTab === "contacts" ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm" : ""}`}
                  >
                    Form Responses ({contacts.length})
                  </button>
                </div>

                {/* Log out */}
                <button
                  id="admin-logout-btn"
                  onClick={handleLogout}
                  className="p-2 bg-rose-50 hover:bg-rose-500 hover:text-white text-rose-500 dark:bg-rose-950/25 dark:hover:bg-rose-600 rounded-xl transition-all"
                  title="Logout Session"
                >
                  <LogOut className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Main Tabs Content panels */}
            <div className="p-6 sm:p-8">
              
              {/* Tab Case A: Projects Management */}
              {activeTab === "projects" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Form Create / Edit card Column (Left pane) */}
                  <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-850">
                    <h5 className="font-display font-medium text-slate-800 dark:text-white text-base mb-4 flex items-center gap-1.5">
                      <FolderPlus className="w-5 h-5 text-indigo-500" />
                      <span>{editingId ? "Edit Project parameters" : "Create New Project Card"}</span>
                    </h5>

                    <form onSubmit={handleProjectSubmit} className="space-y-4 text-xs font-sans">
                      
                      {projectActionStatus !== "idle" && (
                        <div className={`p-3 rounded-lg text-center ${
                          projectActionStatus === "success" ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20" :
                          projectActionStatus === "error" ? "bg-rose-500/10 text-rose-800 dark:text-rose-300 border border-rose-500/20" :
                          "bg-indigo-550/15 text-indigo-600 font-medium"
                        }`}>
                          {projectActionMsg || "Writing database entry..."}
                        </div>
                      )}

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase uppercase">Project Name / Title</label>
                        <input
                          id="pform-title"
                          type="text"
                          required
                          placeholder="E.g., Chess Engine AI"
                          value={projectForm.title}
                          onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-hidden focus:border-indigo-505"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Category Tag</label>
                        <select
                          id="pform-category"
                          value={projectForm.category}
                          onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-lg focus:outline-hidden"
                        >
                          <option value="Artificial Intelligence">Artificial Intelligence</option>
                          <option value="Web Development">Web Development</option>
                          <option value="Other">Other Category</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Description narrative</label>
                        <textarea
                          id="pform-description"
                          required
                          rows={3}
                          placeholder="Provide a detailed developer report of the software components..."
                          value={projectForm.description}
                          onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-lg focus:outline-hidden resize-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Technologies used (Comma separated)</label>
                        <input
                          id="pform-tech"
                          type="text"
                          placeholder="Python, TensorFlow, Scikit-Learn"
                          value={projectForm.technologies}
                          onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-lg focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Image source URL (Optional)</label>
                        <input
                          id="pform-image"
                          type="text"
                          placeholder="Https://images.unsplash.com/..."
                          value={projectForm.imageUrl}
                          onChange={(e) => setProjectForm({ ...projectForm, imageUrl: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-lg focus:outline-hidden"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">GitHub link</label>
                          <input
                            id="pform-git"
                            type="text"
                            value={projectForm.githubUrl}
                            onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-202 dark:border-slate-800 rounded-lg focus:outline-hidden"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Live URL</label>
                          <input
                            id="pform-live"
                            type="text"
                            placeholder="Https://..."
                            value={projectForm.viewUrl}
                            onChange={(e) => setProjectForm({ ...projectForm, viewUrl: e.target.value })}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-202 dark:border-slate-800 rounded-lg focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex gap-2">
                        {editingId && (
                          <button
                            id="pform-cancel-edit-btn"
                            type="button"
                            onClick={clearProjectForm}
                            className="flex-1 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 rounded-lg font-bold"
                          >
                            Cancel Edit
                          </button>
                        )}
                        <button
                          id="pform-submit-btn"
                          type="submit"
                          className="flex-3 py-2 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white rounded-lg font-bold cursor-pointer"
                        >
                          {editingId ? "Save updates" : "Publish card"}
                        </button>
                      </div>

                    </form>
                  </div>

                  {/* Table listing column (Right pane) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <h5 className="font-display font-medium text-slate-805 dark:text-white text-base mb-4 flex items-center gap-1.5">
                        <ListCollapse className="w-5 h-5 text-indigo-500" />
                        <span>Available Portfolio cards database ({projects.length})</span>
                      </h5>

                      <div className="space-y-3 max-h-[480px] overflow-y-auto pr-2">
                        {projects.map((proj) => (
                          <div
                            id={`admin-list-proj-${proj.id}`}
                            key={proj.id}
                            className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-850 flex items-center justify-between gap-4 hover:border-indigo-200 dark:hover:border-indigo-900/40 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              {/* Visual Mini icon thumbnail */}
                              <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-200 border flex-shrink-0">
                                <img src={proj.imageUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&q=80"} alt="" className="w-full h-full object-cover" />
                              </div>
                              <div className="text-left">
                                <h6 className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-tight">
                                  {proj.title}
                                </h6>
                                <span className="inline-block mt-0.5 px-2 py-0.2 rounded text-[9px] font-mono font-semibold bg-slate-200 text-slate-650 dark:bg-slate-900 dark:text-slate-400">
                                  {proj.category}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                id={`admin-edit-btn-${proj.id}`}
                                onClick={() => handleEditInit(proj)}
                                className="px-2.5 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-650 text-indigo-650 hover:text-white dark:text-indigo-400 dark:hover:bg-indigo-500 rounded-lg text-xs font-semibold transition-colors"
                              >
                                Edit Settings
                              </button>
                              
                              <button
                                id={`admin-delete-btn-${proj.id}`}
                                onClick={() => handleDeleteProject(proj.id)}
                                className="p-1.5 bg-rose-50 hover:bg-rose-500 text-rose-500 hover:text-white dark:bg-rose-950/20 dark:hover:bg-rose-600 rounded-lg transition-colors"
                                title="Remove card entries"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* Tab Case B: Contacts message inspection database viewer */}
              {activeTab === "contacts" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h5 className="font-display font-medium text-slate-805 dark:text-white text-base flex items-center gap-1.5">
                      <MessageSquare className="w-5 h-5 text-indigo-500" />
                      <span>Contact Submission Feedbacks</span>
                    </h5>
                    
                    <button
                      id="admin-refresh-feedback-btn"
                      onClick={refreshContacts}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 dark:bg-slate-850 dark:border-slate-800 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-200 hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Sync Messages</span>
                    </button>
                  </div>

                  {loadingContacts ? (
                    <div className="flex justify-center items-center py-10">
                      <RefreshCw className="w-6 h-6 animate-spin text-indigo-500" />
                    </div>
                  ) : contactsError ? (
                    <div className="p-4 bg-rose-50 text-rose-600 text-xs rounded-xl text-center">
                      Failed to sync response messages. Ensure Node pipeline on port 3000 is open.
                    </div>
                  ) : contacts.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 dark:bg-slate-950 border border-dashed rounded-xl">
                      <p className="text-slate-550 dark:text-slate-400 text-sm">No contact forms have been saved yet.</p>
                      <p className="text-xs text-slate-400 mt-1">Submit responses on the form above to evaluate real data logging!</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                      {contacts.map((contact) => (
                        <div
                          id={`admin-feedback-msg-${contact.id}`}
                          key={contact.id}
                          className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/60 dark:border-slate-850 flex flex-col sm:flex-row justify-between items-start gap-4 hover:border-indigo-150 transition-colors"
                        >
                          <div className="space-y-2 text-left">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-display">{contact.name}</span>
                              <span className="text-slate-400 text-[10px]">•</span>
                              <a
                                href={`mailto:${contact.email}`}
                                className="text-xs font-mono text-indigo-650 dark:text-indigo-400 underline"
                              >
                                {contact.email}
                              </a>
                              <span className="text-slate-400 text-[10px]">•</span>
                              <span className="text-[10px] font-mono text-slate-400">
                                {new Date(contact.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-655 dark:text-slate-400 font-sans leading-relaxed">
                              {contact.message}
                            </p>
                          </div>

                          <button
                            id={`admin-delete-contact-btn-${contact.id}`}
                            onClick={() => handleDeleteContact(contact.id)}
                            className="p-2 text-rose-500 bg-rose-50 dark:bg-rose-950/20 hover:bg-rose-500 hover:text-white rounded-lg transition-colors flex-shrink-0"
                            title="Remove message log"
                          >
                            <Trash className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
