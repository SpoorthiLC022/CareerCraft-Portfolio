# CareerCraft — Resume Builder & Career Platform

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-4.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_%26_Firestore-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)](https://expressjs.com/)
[![Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?logo=vercel&logoColor=white)](https://career-craft-portfolio.vercel.app/)

CareerCraft is a full-stack web application for building structured resumes, exporting printable PDFs, evaluating resume completeness with rule-based scoring, matching skills against target roles or custom job descriptions, and sharing peer learning skills through SkillSwap.

---

## Live Deployment

| Component | Platform | Status | URL |
| :--- | :--- | :--- | :--- |
| **Live Application (Frontend)** | Vercel | Live | [https://career-craft-portfolio.vercel.app/](https://career-craft-portfolio.vercel.app/) |
| **Backend API** | Render | Live | [https://careercraft-portfolio.onrender.com](https://careercraft-portfolio.onrender.com) ([Health Check](https://careercraft-portfolio.onrender.com/api/health)) |
| **Authentication & Database** | Firebase (Auth + Cloud Firestore) | Configured | Managed via Firebase Console |

---

## Project Overview

### Problem Statement
Job seekers—especially students and early-career developers—often struggle with scattered tools when preparing applications: formatting resumes consistently, checking whether essential resume sections are complete, comparing their skills against target job descriptions, and finding peers for mutual skill exchange.

### Solution
CareerCraft brings these workflows into one authenticated web workspace:
- A structured multi-section **Resume Builder** with live template previews and client-side PDF export.
- A **Rule-Based Resume Analyzer** backed by an Express API (with local fallback when offline) that scores completeness and provides actionable suggestions.
- A **Job Match** workspace that compares saved resume skills against curated role templates and custom pasted job descriptions.
- A **SkillSwap** board for posting and discovering peer skill-exchange listings.

---

## Key Features

- **Firebase Authentication (`Login`, `Signup`, `ProtectedRoute`):**
  - Email/password registration and login via Firebase Authentication.
  - Automatic creation of user profile documents in Cloud Firestore (`users/{uid}`).
  - Protected routes for `/dashboard`, `/resume-builder`, `/job-matches`, `/skillswap`, and `/profile`, plus a `NotFound` (`*`) fallback route.
- **Resume Builder (`/resume-builder`):**
  - Six structured sections: **Personal Info**, **Summary**, **Experience**, **Education**, **Skills**, and **Projects**.
  - Live template switching across `modern`, `executive`, `creative`, and `minimal` layouts.
  - Cloud persistence in Cloud Firestore (`resumes/{uid}`) with automatic `localStorage` fallback.
  - Client-side **PDF Export** generated via `html2pdf.js`.
- **Rule-Based Resume Analysis:**
  - Evaluates resume completeness (`score` out of `100`) and generates targeted improvement suggestions via `POST /api/analyze-resume` on the Express backend (`careercraft-frontend/backend/server.cjs`).
  - Automatically falls back to deterministic local rule-based analysis (`analyzeResumeLocal`) if `VITE_API_URL` is not configured or the backend is unreachable.
- **User Dashboard (`/dashboard`):**
  - Displays the authenticated user's name/email, resume completeness score, skills count, experience count, saved roles count, and prioritized recommendations.
- **Job Match (`/job-matches`):**
  - Filters role benchmarks by skill or role type and computes skill-overlap percentages against the user's saved resume.
  - Includes a custom **Job Description Matcher** that extracts keywords from pasted job descriptions and highlights matched vs. missing skills.
  - Allows saving target roles locally.
- **SkillSwap (`/skillswap`) & Profile (`/profile`):**
  - Create, search, filter, and delete peer skill-exchange listings stored in Cloud Firestore (`skillswap/{listingId}`) with `localStorage` fallback.
  - Edit and persist user profile details (display name, target role, bio).

---

## Architecture

```text
+-------------------------------------------------------------------+
|                     React + Vite Frontend                         |
|                       (Hosted on Vercel)                          |
|                                                                   |
|  Home / Auth   Dashboard   ResumeBuilder   JobMatch   SkillSwap   |
+-------+-------------------------+-------------------------+-------+
        |                         |                         |
        v                         v                         v
+-------------------+   +-------------------+   +-------------------+
| Firebase Auth     |   | Express 5 API     |   | Cloud Firestore   |
| (Email/Password)  |   | (Hosted on Render)|   | users/{uid}       |
+-------------------+   | GET /api/health   |   | resumes/{uid}     |
                        | POST /api/        |   | skillswap/{id}    |
                        |   analyze-resume  |   +-------------------+
                        +-------------------+
                                  | (fallback when API offline)
                                  v
                        +-------------------+
                        | Client Rule-Based |
                        | Analyzer &        |
                        | localStorage      |
                        +-------------------+
```

---

## Technologies & Tools

| Category | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18, Vite 4, React Router DOM v6 |
| **Styling & UI** | Tailwind CSS 3, PostCSS, Autoprefixer, Framer Motion, Lucide React, React Hot Toast |
| **PDF Generation** | `html2pdf.js` |
| **Authentication & Database** | Firebase Authentication, Cloud Firestore, `react-firebase-hooks` |
| **Backend API** | Node.js, Express 5, `cors` |
| **Hosting & Routing** | Vercel (Frontend + SPA rewrites in `vercel.json`), Render (Backend API) |

---

## Project Folder Structure

```text
CareerCraft-Portfolio/
├── .gitignore
├── README.md
└── careercraft-frontend/
    ├── .env.example
    ├── .eslintrc.cjs
    ├── .gitignore
    ├── .prettierrc
    ├── firestore.rules
    ├── index.html
    ├── package.json
    ├── postcss.config.cjs
    ├── tailwind.config.cjs
    ├── vercel.json
    ├── vite.config.js
    ├── backend/
    │   └── server.cjs
    └── src/
        ├── App.jsx
        ├── firebase.js
        ├── index.css
        ├── main.jsx
        ├── components/
        │   ├── DashboardCard.jsx
        │   ├── Hero.jsx
        │   ├── Navbar.jsx
        │   ├── ProtectedRoute.jsx
        │   ├── Sidebar.jsx
        │   └── resume/
        │       ├── ResumeForm.jsx
        │       ├── ResumePreviewCard.jsx
        │       ├── ResumeStep.jsx
        │       └── ResumeTemplates.jsx
        ├── firebase/
        │   └── config.js
        ├── pages/
        │   ├── Dashboard.jsx
        │   ├── Home.jsx
        │   ├── JobMatch.jsx
        │   ├── NotFound.jsx
        │   ├── Profile.jsx
        │   ├── PublicProfile.jsx
        │   ├── ResumeBuilder.jsx
        │   ├── ResumePreview.jsx
        │   ├── SkillSwap.jsx
        │   ├── Welcome.jsx
        │   └── auth/
        │       ├── Login.jsx
        │       └── Signup.jsx
        └── utils/
            ├── aiAnalyzer.js
            ├── exportPDF.js
            └── resumeStorage.js
```

---

## Firebase Integration & Security Rules

- **Authentication:** Email/Password sign-in initialized in `careercraft-frontend/src/firebase/config.js` via `VITE_FIREBASE_*` environment variables.
- **Firestore Collections (`careercraft-frontend/firestore.rules`):**
  - `users/{userId}`: Authenticated owner-only `read` and `write`.
  - `resumes/{userId}`: Authenticated owner-only `read` and `write`.
  - `skillswap/{listingId}`: Authenticated `read` and `create` (enforcing `request.resource.data.uid == request.auth.uid`), with `update` and `delete` restricted to the listing author.
  - All other paths are denied by default.

---

## Installation & Local Setup

### Prerequisites
- Node.js 18+ and npm
- A Firebase project with **Email/Password Authentication** and **Cloud Firestore** enabled

### 1. Clone the Repository
```bash
git clone https://github.com/SpoorthiLC022/CareerCraft-Portfolio.git
cd CareerCraft-Portfolio/careercraft-frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your Firebase Web App credentials:

```bash
cp .env.example .env.local
```

| Variable | Required | Where Used | Description |
| :--- | :--- | :--- | :--- |
| `VITE_FIREBASE_API_KEY` | Yes | Frontend | Firebase Web App API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Yes | Frontend | Firebase Auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Yes | Frontend | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Yes | Frontend | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Yes | Frontend | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Yes | Frontend | Firebase Web App ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | Optional | Frontend | Firebase Analytics measurement ID |
| `VITE_API_URL` | Optional | Frontend | Express backend URL (`http://localhost:5000` locally) |
| `FRONTEND_URL` | Production | Backend | Allowed Vercel origin(s) for Express CORS |
| `PORT` | Optional | Backend | Server port (defaults to `5000`; set automatically by Render) |

> **Security Note:** `.env` and `.env.local` are excluded by `.gitignore`. Never commit credentials to Git.

### 4. Run Locally

Start the Express backend API (from `careercraft-frontend/`):
```bash
npm start
```
The API listens on `http://localhost:5000` with `GET /api/health` and `POST /api/analyze-resume`.

In a second terminal, start the Vite frontend dev server (from `careercraft-frontend/`):
```bash
npm run dev
```
The frontend runs at `http://localhost:3000`.

### 5. Production Build Check
```bash
npm run build
```

---

## Deployment Configuration

### Frontend (Vercel)
- **Root Directory:** `careercraft-frontend`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **SPA Routing:** Configured in `careercraft-frontend/vercel.json` (`/(.*) -> /index.html`).
- **Environment Variables:** Set `VITE_FIREBASE_*` and `VITE_API_URL` in Vercel Project Settings.
- **Firebase Console:** Add your Vercel domain under **Authentication → Settings → Authorized domains**.

### Backend API (Render — Live)
- **Hosting:** Render
- **Live Backend URL:** [https://careercraft-portfolio.onrender.com](https://careercraft-portfolio.onrender.com)
- **Health Check Endpoint:** [https://careercraft-portfolio.onrender.com/api/health](https://careercraft-portfolio.onrender.com/api/health)
- **Root Directory:** `careercraft-frontend`
- **Build Command:** `npm install`
- **Start Command:** `npm start` (`node backend/server.cjs`)
- **Health Check Path:** `/api/health`
- **Environment Variables:** Set `FRONTEND_URL` to `https://career-craft-portfolio.vercel.app`.

---

## Screenshots

> *Screenshots will be added once captured from the live deployment.*

- **Landing & Authentication:** *Placeholder*
- **Dashboard & Resume Builder:** *Placeholder*
- **Job Match & SkillSwap:** *Placeholder*

---

## Known Limitations

- **Rule-Based Resume Analysis:** Resume scoring (`POST /api/analyze-resume` and `analyzeResumeLocal`) uses deterministic section and completeness rules rather than an external LLM API.
- **Job Match Data Source:** Matches against curated role benchmarks and user-pasted Job Descriptions; external live job-board feeds (e.g., LinkedIn, Indeed) are not integrated.
- **SkillSwap Communication:** Supports creating, searching, and deleting listings; real-time peer chat and scheduling are not yet implemented.

---

## Contact

- **Author:** Spoorthi L C
- **GitHub:** [https://github.com/SpoorthiLC022](https://github.com/SpoorthiLC022)
- **Repository:** [https://github.com/SpoorthiLC022/CareerCraft-Portfolio](https://github.com/SpoorthiLC022/CareerCraft-Portfolio)
