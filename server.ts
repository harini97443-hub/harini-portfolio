import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware to parse json body
app.use(express.json());

// Set up simple local database storage path
const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "db.json");

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Default prefilled project dataset as requested by the student
const DEFAULT_PROJECTS = [
  {
    id: "proj-1",
    title: "FUTURE_AI_01",
    description: "An exploratory AI research model focusing on forward-looking predictions, advanced pattern fitting, and multi-variable target metrics adjustments using deep neural layers.",
    technologies: ["Python", "TensorFlow", "Scikit-Learn", "Artificial Intelligence"],
    githubUrl: "https://github.com/harini97443-hub",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80",
    viewUrl: "https://github.com/harini97443-hub",
    category: "Artificial Intelligence"
  },
  {
    id: "proj-2",
    title: "FUTURE_AI_02",
    description: "Natural Language Processing (NLP) pipeline designed to cluster real-time user questions, gauge overall sentiment scores, and auto-generate text responses.",
    technologies: ["Python", "PyTorch", "NLP", "Problem Solving"],
    githubUrl: "https://github.com/harini97443-hub",
    imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=600&q=80",
    viewUrl: "https://github.com/harini97443-hub",
    category: "Artificial Intelligence"
  },
  {
    id: "proj-3",
    title: "FUTURE_AI_03",
    description: "Computer Vision and Object Detection framework using convolutional architectures to segment frame segments instantly and classify objects with confidence margins.",
    technologies: ["Python", "OpenCV", "AI", "Artificial Intelligence"],
    githubUrl: "https://github.com/harini97443-hub",
    imageUrl: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=600&q=80",
    viewUrl: "https://github.com/harini97443-hub",
    category: "Artificial Intelligence"
  },
  {
    id: "proj-4",
    title: "Smart Education",
    description: "Adaptive study portal presenting dynamic student level testing, adaptive progress indicators, quiz engines, and personalized recommendations for targeted subjects.",
    technologies: ["React", "Node.js", "Express", "HTML", "CSS"],
    githubUrl: "https://github.com/harini97443-hub",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    viewUrl: "https://github.com/harini97443-hub",
    category: "Artificial Intelligence"
  },
  {
    id: "proj-5",
    title: "Quiz Game",
    description: "A fast, engaging trivia game containing countdown transitions, scoreboard registers, soundless feedback, and category multipliers.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    githubUrl: "https://github.com/harini97443-hub",
    imageUrl: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=600&q=80",
    viewUrl: "https://github.com/harini97443-hub",
    category: "Web Development"
  },
  {
    id: "proj-6",
    title: "Quiz Application",
    description: "A secure, robust platform allowing teachers to compose customized quiz cards and view metrics, while students track accomplishments.",
    technologies: ["React.js", "Express.js", "Node.js", "CSS"],
    githubUrl: "https://github.com/harini97443-hub",
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
    viewUrl: "https://github.com/harini97443-hub",
    category: "Web Development"
  },
  {
    id: "proj-7",
    title: "Diabetes Prediction App",
    description: "Healthcare analytics interface feeding medical markers like glucose concentration levels into a gradient-boosted Artificial Intelligence classifier model.",
    technologies: ["Python", "Streamlit", "Scikit-Learn", "Data Science"],
    githubUrl: "https://github.com/harini97443-hub",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&w=600&q=80",
    viewUrl: "https://github.com/harini97443-hub",
    category: "Artificial Intelligence"
  }
];

// Read/Write DB Helpers
function loadDatabase() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const dataStr = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(dataStr);
    }
  } catch (error) {
    console.error("Failed to parse database, resetting.", error);
  }
  
  // Initial fallback if database file is empty or corrupted
  const initialDb = {
    projects: DEFAULT_PROJECTS,
    contacts: [
      {
        id: "msg-1",
        name: "Hrithik Sharma",
        email: "hrithik@example.com",
        message: "Hi Harini, I saw your awesome AI projects and am interested in scheduling an interview for our Artificial Intelligence internship starting this fall!",
        createdAt: new Date().toISOString()
      }
    ]
  };
  saveDatabase(initialDb);
  return initialDb;
}

function saveDatabase(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to write to database", error);
  }
}

// API: Auth Check
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  const adminPassword = process.env.ADMIN_PASSWORD || "harini2026";
  const adminUsername = process.env.ADMIN_USERNAME || "admin";
  
  if (username === adminUsername && password === adminPassword) {
    res.json({ success: true, token: "demo-jwt-token-harini-kayala" });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials." });
  }
});

// API: Get projects
app.get("/api/projects", (req, res) => {
  const db = loadDatabase();
  res.json(db.projects);
});

// API: Add project
app.post("/api/projects", (req, res) => {
  const { title, description, technologies, githubUrl, imageUrl, viewUrl, category } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: "Title and description are required" });
  }

  const db = loadDatabase();
  const newProject = {
    id: "proj-" + Date.now(),
    title,
    description,
    technologies: Array.isArray(technologies) ? technologies : String(technologies).split(",").map(s => s.trim()).filter(Boolean),
    githubUrl: githubUrl || "https://github.com/harini97443-hub",
    imageUrl: imageUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    viewUrl: viewUrl || "",
    category: category || "Artificial Intelligence"
  };

  db.projects.push(newProject);
  saveDatabase(db);
  res.status(210).json(newProject);
});

// API: Update project
app.put("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, technologies, githubUrl, imageUrl, viewUrl, category } = req.body;

  const db = loadDatabase();
  const idx = db.projects.findIndex((p: any) => p.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: "Project not found" });
  }

  db.projects[idx] = {
    ...db.projects[idx],
    title: title || db.projects[idx].title,
    description: description || db.projects[idx].description,
    technologies: Array.isArray(technologies) ? technologies : String(technologies).split(",").map(s => s.trim()).filter(Boolean),
    githubUrl: githubUrl || db.projects[idx].githubUrl,
    imageUrl: imageUrl || db.projects[idx].imageUrl,
    viewUrl: viewUrl !== undefined ? viewUrl : db.projects[idx].viewUrl,
    category: category || db.projects[idx].category
  };

  saveDatabase(db);
  res.json(db.projects[idx]);
});

// API: Delete project
app.delete("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  const db = loadDatabase();
  const initialLength = db.projects.length;
  db.projects = db.projects.filter((p: any) => p.id !== id);

  if (db.projects.length === initialLength) {
    return res.status(404).json({ error: "Project not found" });
  }

  saveDatabase(db);
  res.json({ success: true, message: "Project deleted successfully" });
});

// API: Get contacts (for admin dashboard viewing)
app.get("/api/contacts", (req, res) => {
  const db = loadDatabase();
  res.json(db.contacts);
});

// API: Submit contact form
app.post("/api/contacts", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const db = loadDatabase();
  const newContact = {
    id: "msg-" + Date.now(),
    name,
    email,
    message,
    createdAt: new Date().toISOString()
  };

  db.contacts.unshift(newContact); // Add to beginning of array
  saveDatabase(db);
  res.status(201).json({ success: true, data: newContact });
});

// API: Delete contact message (for admin review)
app.delete("/api/contacts/:id", (req, res) => {
  const { id } = req.params;
  const db = loadDatabase();
  const initialLength = db.contacts.length;
  db.contacts = db.contacts.filter((c: any) => c.id !== id);

  if (db.contacts.length === initialLength) {
    return res.status(404).json({ error: "Contact message not found" });
  }

  saveDatabase(db);
  res.json({ success: true, message: "Contact message deleted successfully" });
});


// Handle Vite dev server vs static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    
    app.use(vite.middlewares);
    console.log("Vite dev server middleware loaded.");
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server successfully running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
