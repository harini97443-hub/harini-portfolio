import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import ResumeSection from "./components/ResumeSection";
import Contact from "./components/Contact";
import AdminDashboard from "./components/AdminDashboard";
import Footer from "./components/Footer";
import VisitorAuthModal from "./components/VisitorAuthModal";
import { Project, ContactSubmission } from "./types";
import { Server, Sparkles, Database } from "lucide-react";

export default function App() {
  
  // Theme state synchronized with localStorage
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("portfolio-theme-harini-kayala");
    return saved ? saved === "dark" : true; // Default to dark mode for elegant look
  });

  // Visitor auth states for evaluators/guests
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(() => {
    return localStorage.getItem("portfolio-visitor-email");
  });
  
  const [bookmarkedProjectIds, setBookmarkedProjectIds] = useState<string[]>(() => {
    const savedEmail = localStorage.getItem("portfolio-visitor-email");
    if (savedEmail) {
      const savedBookmarks = localStorage.getItem(`portfolio-bookmarks-${savedEmail}`);
      return savedBookmarks ? JSON.parse(savedBookmarks) : [];
    }
    return [];
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMessage, setAuthModalMessage] = useState("");

  const handleSignInVisitor = (email: string) => {
    setCurrentUserEmail(email);
    localStorage.setItem("portfolio-visitor-email", email);
    
    // Load previously saved bookmarks for this email, if any
    const savedBookmarks = localStorage.getItem(`portfolio-bookmarks-${email}`);
    if (savedBookmarks) {
      setBookmarkedProjectIds(JSON.parse(savedBookmarks));
    } else {
      setBookmarkedProjectIds([]);
    }
  };

  const handleSignOutVisitor = () => {
    setCurrentUserEmail(null);
    localStorage.removeItem("portfolio-visitor-email");
    setBookmarkedProjectIds([]);
  };

  const toggleBookmarkProject = (projectId: string) => {
    if (!currentUserEmail) {
      setAuthModalMessage("Sign in with your email address to shortlist and bookmark Harini's projects!");
      setIsAuthModalOpen(true);
      return;
    }
    
    setBookmarkedProjectIds((prev) => {
      let updated;
      if (prev.includes(projectId)) {
        updated = prev.filter((id) => id !== projectId);
      } else {
        updated = [...prev, projectId];
      }
      localStorage.setItem(`portfolio-bookmarks-${currentUserEmail}`, JSON.stringify(updated));
      return updated;
    });
  };

  // Projects state
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState<string | null>(null);

  // Contacts state (requires login so we fetch when authenticated, but managed here)
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [contactsError, setContactsError] = useState<string | null>(null);

  // Scroll active section tracking
  const [activeSection, setActiveSection] = useState<string>("home");

  // Sync theme
  useEffect(() => {
    localStorage.setItem("portfolio-theme-harini-kayala", darkMode ? "dark" : "light");
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Fetch projects from the Express REST API
  const fetchProjects = async () => {
    setProjectsLoading(true);
    setProjectsError(null);
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      } else {
        throw new Error("Failed to collect dynamic records.");
      }
    } catch (err: any) {
      console.warn("Express backend connection offline or pending development setup. Activating demo datasets fallback.");
      // Standard fallback list in case port is pending or during static build
      setProjectsError("Express backend offline. Activating client fallback dataset.");
      setProjects([
        {
          id: "proj-fallback-1",
          title: "FUTURE_AI_01",
          description: "An exploratory AI research model focusing on forward-looking predictions, advanced pattern fitting, and multi-variable target metrics adjustments using deep neural layers.",
          technologies: ["Python", "TensorFlow", "Scikit-Learn", "Artificial Intelligence"],
          githubUrl: "https://github.com/harini97443-hub",
          imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80",
          category: "Artificial Intelligence"
        },
        {
          id: "proj-fallback-2",
          title: "FUTURE_AI_02",
          description: "Natural Language Processing (NLP) pipeline designed to cluster real-time user questions, gauge overall sentiment scores, and auto-generate text responses.",
          technologies: ["Python", "PyTorch", "NLP", "Problem Solving"],
          githubUrl: "https://github.com/harini97443-hub",
          imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=600&q=80",
          category: "Artificial Intelligence"
        },
        {
          id: "proj-fallback-3",
          title: "FUTURE_AI_03",
          description: "Computer Vision and Object Detection framework using convolutional architectures to segment frame segments instantly and classify objects with confidence margins.",
          technologies: ["Python", "OpenCV", "AI", "Artificial Intelligence"],
          githubUrl: "https://github.com/harini97443-hub",
          imageUrl: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=600&q=80",
          category: "Artificial Intelligence"
        },
        {
          id: "proj-fallback-4",
          title: "Smart Education",
          description: "Adaptive study portal presenting dynamic student level testing, adaptive progress indicators, quiz engines, and personalized recommendations for targeted subjects.",
          technologies: ["React", "Node.js", "Express", "HTML", "CSS"],
          githubUrl: "https://github.com/harini97443-hub",
          imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
          category: "Artificial Intelligence"
        },
        {
          id: "proj-fallback-5",
          title: "Quiz Game",
          description: "A fast, engaging trivia game containing countdown transitions, scoreboard registers, soundless feedback, and category multipliers.",
          technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
          githubUrl: "https://github.com/harini97443-hub",
          imageUrl: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=600&q=80",
          category: "Web Development"
        },
        {
          id: "proj-fallback-6",
          title: "Quiz Application",
          description: "A secure, robust platform allowing teachers to compose customized quiz cards and view metrics, while students track accomplishments.",
          technologies: ["React.js", "Express.js", "Node.js", "CSS"],
          githubUrl: "https://github.com/harini97443-hub",
          imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
          category: "Web Development"
        },
        {
          id: "proj-fallback-7",
          title: "Diabetes Prediction App",
          description: "Healthcare analytics interface feeding medical markers like glucose concentration levels into a gradient-boosted Artificial Intelligence classifier model.",
          technologies: ["Python", "Streamlit", "Scikit-Learn", "Data Science"],
          githubUrl: "https://github.com/harini97443-hub",
          imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&w=600&q=80",
          category: "Artificial Intelligence"
        }
      ]);
    } finally {
      setProjectsLoading(false);
    }
  };

  // Fetch contacts submitted in feedback backend
  const fetchContacts = async () => {
    setContactsLoading(true);
    setContactsError(null);
    try {
      const res = await fetch("/api/contacts");
      if (res.ok) {
        const data = await res.json();
        setContacts(data);
      } else {
        throw new Error("Failed to contact database list.");
      }
    } catch (err: any) {
      setContactsError("Express connection error. Database is active in backend port 3000.");
    } finally {
      setContactsLoading(false);
    }
  };

  // Run initial hook load
  useEffect(() => {
    fetchProjects();
  }, []);

  // Monitor scrolling to highlight correct navbar items dynamically
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "achievements", "resume", "contact", "admin"];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-850 dark:text-slate-100 font-sans transition-colors duration-350">
      
      {/* Dynamic Header & Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSection={activeSection}
        currentUserEmail={currentUserEmail}
        onSignInClick={() => {
          setAuthModalMessage("Check in with your email address to save favorites, leave feedback, and explore interactive features!");
          setIsAuthModalOpen(true);
        }}
        onSignOutClick={handleSignOutVisitor}
      />

      {/* Hero Presentation */}
      <Hero />

      {/* About Summary section */}
      <About />

      {/* Skill list stats */}
      <Skills />

      {/* Projects list with search filters */}
      <Projects
        projects={projects}
        loading={projectsLoading}
        error={projectsError}
        refreshProjects={fetchProjects}
        currentUserEmail={currentUserEmail}
        bookmarkedProjectIds={bookmarkedProjectIds}
        onBookmarkToggle={toggleBookmarkProject}
        onSignInClick={() => {
          setAuthModalMessage("Let's sign in with your email to shortlist and review our academic projects!");
          setIsAuthModalOpen(true);
        }}
      />

      {/* Achievements metrics grids */}
      <Achievements />

      {/* Integrated online curriculum vitae printable card sheet */}
      <ResumeSection />

      {/* Interactive Messaging contact system */}
      <Contact onNewContactAdded={fetchContacts} />

      {/* Full-Stack CRUD administrative console control deck */}
      <AdminDashboard
        projects={projects}
        refreshProjects={fetchProjects}
        contacts={contacts}
        refreshContacts={fetchContacts}
        loadingContacts={contactsLoading}
        contactsError={contactsError}
      />

      {/* Symmetrical Footings */}
      <Footer />

      {/* Visitor Session Sign-In Modal */}
      <VisitorAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMessage={authModalMessage}
        onSignInSuccess={handleSignInVisitor}
      />

    </div>
  );
}
