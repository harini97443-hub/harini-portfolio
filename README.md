# Harini Kayala - Full Stack AI Portfolio Website

A highly responsive, modern, and distinctively designed full-stack developer portfolio for an AI/ML student. Features an adaptive theme, real-time project management via an authorized Admin Dashboard, and contact database submissions.

---

## Technical Stack
- **Frontend**: React (Vite, Tailwind CSS, Lucide, Motion)
- **Backend**: Express.js server on Node
- **Relational Fallback**: Local JSON database with live REST APIs (100% functional out-of-the-box!)
- **Production Target Database**: MongoDB (configured with transparent support files listed below)

---

## 💾 MongoDB Integration Schema (Models)

For production deployment, you can plug in a standard MongoDB instance with these `mongoose` schemas:

### 1. `Project` Model (`models/Project.js`)
```javascript
const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  githubUrl: { type: String, default: 'https://github.com/harini97443-hub' },
  imageUrl: { type: String, default: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe' },
  viewUrl: { type: String, default: '' },
  category: { type: String, enum: ['AI & ML', 'Web Development', 'Other'], default: 'AI & ML' }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
```

### 2. `Contact` Model (`models/Contact.js`)
```javascript
const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Contact', ContactSchema);
```

---

## 🛠️ Offline Installation & Running Locally

Follow these quick commands to load and execute the portfolio on your local computer:

1. **Clone the project & Go to directory**:
   ```bash
   cd react-example
   ```

2. **Install all packages**:
   ```bash
   npm install
   ```

3. **Start local developers server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your web browser!

4. **Build production static + server executable bundle**:
   ```bash
   npm run build
   ```

5. **Start standalone server**:
   ```bash
   npm run start
   ```

---

## 🚀 Deployment Instructions

### Deployment Option A: Render (Recommended for Full-Stack Node/Express)

Render works perfectly to compile both search clients and Express backends in one package.

1. Create a free account on [Render.com](https://render.com).
2. Connect your GitHub repository.
3. Click **New Web Service** and specify:
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
4. Under **Environment variables**, set:
   - `NODE_ENV`: `production`
   - `MONGODB_URI`: `your_mongodb_connection_uri`
5. Click **Deploy Web Service**!

---

### Deployment Option B: Vercel (Optimal for Serverless & Static Frontiers)

Vercel hosts the front-end statically with high speed, and processes Express as a Serverless function.

1. Add a `/api/index.js` serverless connector mapping Express endpoints:
   ```javascript
   const app = require('../server.ts');
   module.exports = app;
   ```
2. Set up `vercel.json` routing configuration:
   ```json
   {
     "version": 2,
     "builds": [
       { "src": "package.json", "use": "@vercel/static-build" }
     ],
     "routes": [
       { "src": "/api/(.*)", "dest": "/api/index.js" },
       { "src": "/(.*)", "dest": "/index.html" }
     ]
   }
   ```
3. Run `vercel deploy` or connect your GitHub repository directly on Vercel Dashboard.
4. Set necessary Environment Variables (`MONGODB_URI`) on your project settings panel.
