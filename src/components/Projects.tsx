import React, { useState, useEffect } from "react";
import { Search, Github, ExternalLink, Lightbulb, RefreshCw, AlertTriangle, Cpu, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Project } from "../types";

interface ProjectsProps {
  // Shared state version so Admin Dashboard changes propagate instantly
  projects: Project[];
  loading: boolean;
  error: string | null;
  refreshProjects: () => void;
  currentUserEmail: string | null;
  bookmarkedProjectIds: string[];
  onBookmarkToggle: (projectId: string) => void;
  onSignInClick: () => void;
}

export default function Projects({
  projects,
  loading,
  error,
  refreshProjects,
  currentUserEmail,
  bookmarkedProjectIds,
  onBookmarkToggle,
  onSignInClick
}: ProjectsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Filter projects by both search query and current category tab
  const filteredProjects = projects.filter((proj) => {
    let matchesCategory = false;
    if (selectedCategory === "Bookmarks") {
      matchesCategory = bookmarkedProjectIds.includes(proj.id);
    } else {
      matchesCategory = selectedCategory === "All" || proj.category === selectedCategory;
    }
      
    const searchLower = searchQuery.toLowerCase();
    const titleMatch = proj.title.toLowerCase().includes(searchLower);
    const descMatch = proj.description.toLowerCase().includes(searchLower);
    const techMatch = proj.technologies.some((tech) =>
      tech.toLowerCase().includes(searchLower)
    );

    return matchesCategory && (titleMatch || descMatch || techMatch);
  });

  // Calculate counts for categories
  const getCategoryCount = (catCode: string) => {
    if (catCode === "All") return projects.length;
    if (catCode === "Bookmarks") return bookmarkedProjectIds.length;
    return projects.filter((p) => p.category === catCode).length;
  };

  const categories = [
    { label: "All Projects", code: "All" },
    { label: "Artificial Intelligence", code: "Artificial Intelligence" },
    { label: "Web Development", code: "Web Development" },
    { label: "⭐ Shortlisted", code: "Bookmarks" }
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-white dark:bg-slate-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-extrabold mb-3">
            03 / Portfolio Projects
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Selected Contributions
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-sans">
            Review live entries fetched from client-side Express.js and local relational data stores.
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Search & Filter Controls Panel */}
        <div className="max-w-4xl mx-auto mb-10 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-205/60 dark:border-slate-800 shadow-sm">
          {/* Tabs */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                id={`project-tab-${cat.code.toLowerCase().replace(/\s+/g, '-')}`}
                key={cat.code}
                onClick={() => setSelectedCategory(cat.code)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
                  selectedCategory === cat.code
                    ? "bg-indigo-600 text-white dark:bg-indigo-500 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                    selectedCategory === cat.code
                      ? "bg-indigo-700/60 text-indigo-100 dark:bg-indigo-400/30"
                      : "bg-slate-200/60 text-slate-650 dark:bg-slate-800 dark:text-slate-450"
                  }`}
                >
                  {getCategoryCount(cat.code)}
                </span>
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="project-search-input"
              type="text"
              placeholder="Search title, tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-slate-900 text-slate-850 dark:text-slate-100 rounded-xl border border-slate-250 dark:border-slate-800 placeholder-slate-400/95 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-sans"
            />
          </div>
        </div>

        {/* Live Loading & Error States */}
        <div id="projects-api-status-wrapper">
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <RefreshCw className="w-8 h-8 text-indigo-500 animate-spin" />
              <p className="text-xs font-mono text-slate-400 mt-4">Loading student project database...</p>
            </div>
          )}

          {error && (
            <div className="max-w-xl mx-auto p-4 rounded-xl bg-amber-50 dark:bg-red-950/20 border border-amber-200 dark:border-red-900 text-center mb-10 flex flex-col items-center">
              <AlertTriangle className="w-8 h-8 text-amber-550 dark:text-red-400 mb-2" />
              <h5 className="font-bold text-slate-850 dark:text-white text-sm">Offline Mock Database Active</h5>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {error}. Reconnecting to the full-stack container on port 3000.
              </p>
              <button
                id="projects-retry-btn"
                onClick={refreshProjects}
                className="mt-3 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-205 rounded-lg text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:bg-slate-50"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-Fetch DB
              </button>
            </div>
          )}

          {/* Cards Grid with transitions */}
          {!loading && (
            <div>
              {selectedCategory === "Bookmarks" && !currentUserEmail ? (
                <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/40 rounded-3xl border border-slate-205 dark:border-slate-800 max-w-lg mx-auto p-8 shadow-sm">
                  <Heart className="w-10 h-10 text-rose-500 mx-auto mb-3 animate-pulse" />
                  <h4 className="text-lg font-display font-bold text-slate-800 dark:text-white">Shortlist Portfolio Projects</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-sans max-w-sm mx-auto leading-relaxed">
                    Check in with your email address to save and shortlist Harini's top works. Great for academic assignment evaluators, reviewers, and recruiters!
                  </p>
                  <button
                    id="project-tab-bookmarks-signin"
                    onClick={onSignInClick}
                    className="mt-5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md transition-all cursor-pointer"
                  >
                    Check In / Sign In Now
                  </button>
                </div>
              ) : filteredProjects.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                  <Lightbulb className="w-8 h-8 text-amber-400 mx-auto mb-2 animate-bounce" />
                  <p className="text-slate-700 dark:text-slate-300 font-medium">No results found inside Category "{selectedCategory}"</p>
                  <p className="text-xs text-slate-400 mt-1">Try resetting the search parameter or creating a new card in the admin portal!</p>
                  <button
                    id="project-reset-search-btn"
                    onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                    className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProjects.map((proj, index) => (
                    <motion.div
                      layout
                      id={`project-card-${proj.id}`}
                      key={proj.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="group bg-slate-50 dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-850 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* Image Thumbnail Header with dynamic Fallback */}
                      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800 border-b border-slate-200/40 dark:border-slate-800">
                        <img
                          src={proj.imageUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"}
                          alt={proj.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {/* Category Tag pill */}
                        <span className="absolute top-3 left-3 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase text-white bg-slate-900/80 backdrop-blur-xs border border-white/10">
                          {proj.category}
                        </span>

                        {/* Bookmark heart action button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            onBookmarkToggle(proj.id);
                          }}
                          className={`absolute top-3 right-3 p-2 rounded-xl transition-all shadow-md focus:outline-hidden cursor-pointer ${
                            bookmarkedProjectIds.includes(proj.id)
                              ? "bg-rose-500 text-white hover:scale-110"
                              : "bg-white/85 text-slate-650 dark:bg-slate-900/85 dark:text-slate-350 hover:text-rose-500 hover:scale-105"
                          }`}
                          title={bookmarkedProjectIds.includes(proj.id) ? "Remove from shortlisted" : "Shortlist this project"}
                        >
                          <Heart className={`w-3.5 h-3.5 ${bookmarkedProjectIds.includes(proj.id) ? "fill-current" : ""}`} />
                        </button>
                      </div>

                      {/* Content Card Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div className="space-y-3">
                          {/* Heading */}
                          <h4 className="text-lg font-display font-bold text-slate-900 dark:text-white leading-snug group-hover:text-indigo-650 dark:group-hover:text-indigo-400 transition-colors">
                            {proj.title}
                          </h4>

                          {/* Description */}
                          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-sans font-light leading-relaxed line-clamp-3">
                            {proj.description}
                          </p>
                        </div>

                        {/* Technology List Tags */}
                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5 max-h-20 overflow-hidden">
                          {proj.technologies.map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className="px-2 py-0.5 rounded text-[10px] font-mono font-medium text-slate-600 bg-slate-150 dark:text-slate-400 dark:bg-slate-800"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-850">
                          <a
                            id={`project-github-lnk-${proj.id}`}
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-sans transition-colors"
                          >
                            <Github className="w-4 h-4" />
                            <span>Code Repo</span>
                          </a>

                          <a
                            id={`project-view-btn-${proj.id}`}
                            href={proj.viewUrl || proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-450 rounded-lg text-xs font-bold hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 transition-all font-sans"
                          >
                            <span>View Project</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
