# VedaAI — AI Assessment Creator

A full-stack AI-powered assessment creation platform for teachers. Built for the VedaAI Full Stack Engineering Internship Assignment.

![VedaAI](https://img.shields.io/badge/VedaAI-Assignment-F05A28?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=flat-square)

---

## 🎯 Features

- **Assignment Creation** — Multi-step form with file upload, question types, marks configuration
- **AI Question Generation** — Powered by Google Gemini; generates structured sections with difficulty tags
- **Real-time Updates** — WebSocket notifications for generation progress
- **Background Jobs** — BullMQ queue for async AI processing
- **Output Page** — Formatted question paper with Answer Key, PDF download
- **Regenerate** — One-click regeneration of the question paper
- **Mobile Responsive** — Pixel-perfect implementation from Figma designs
- **Redis Caching** — Upstash Redis for API response caching

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     FRONTEND (Next.js 15)                 │
│  Assignments List → Create Flow → Output Page             │
│  Zustand Store + WebSocket Hook                           │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP + WebSocket
┌────────────────────▼────────────────────────────────────┐
│               BACKEND (Node.js + Express + TypeScript)    │
│                                                           │
│  REST API ──► BullMQ Queue ──► Worker                    │
│     │              │               │                      │
│  MongoDB        Redis Cache     Gemini AI                 │
│     │              │               │                      │
│  WebSocket ◄─────────────────────┘                       │
└─────────────────────────────────────────────────────────┘
```

### Flow
1. Teacher fills the Create Assignment form (Step 1: Basic Info, Step 2: Question Types)
2. `POST /api/assignments` saves to MongoDB and enqueues a BullMQ job
3. Worker picks up the job, calls Gemini API with a structured prompt
4. Parsed response is saved to `GeneratedPaper` collection
5. WebSocket notifies the frontend → navigates to Output page
6. Output page shows formatted question paper with PDF download

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS |
| State Management | Zustand |
| Real-time | WebSocket (ws) |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB (Mongoose) |
| Cache | Upstash Redis |
| Queue | BullMQ |
| AI | Google Gemini 1.5 Flash |
| PDF Export | html2pdf.js |

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Upstash Redis account (free tier)
- Google AI Studio API key

### 1. Clone the repository
```bash
git clone https://github.com/DMANOJKUMAR16/vedaai-assignment.git
cd vedaai-assignment
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Fill in your values in .env
npm install
npm run dev        # Start API server on :5000
# In a separate terminal:
npm run worker     # Start BullMQ worker
```

### 3. Frontend Setup
```bash
cd frontend
cp .env.local.example .env.local
# Set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_WS_URL
npm install
npm run dev        # Start Next.js on :3000
```

### 4. Environment Variables

**Backend `.env`:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/vedaai
GEMINI_API_KEY=AIza...
UPSTASH_REDIS_REST_URL=https://...upstash.io
UPSTASH_REDIS_REST_TOKEN=...
UPSTASH_REDIS_HOST=...upstash.io
UPSTASH_REDIS_PORT=6379
UPSTASH_REDIS_PASSWORD=...
FRONTEND_URL=http://localhost:3000
```

**Frontend `.env.local`:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_WS_URL=ws://localhost:5000/ws
```

---

## 📁 Project Structure

```
vedaai-assignment/
├── backend/
│   ├── src/
│   │   ├── config/         # DB, Redis, Queue
│   │   ├── models/         # Assignment, GeneratedPaper
│   │   ├── routes/         # Express routes
│   │   ├── services/       # AI service, WebSocket
│   │   ├── workers/        # BullMQ worker
│   │   └── index.ts        # Entry point
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── app/            # Next.js App Router pages
    │   │   ├── assignments/
    │   │   │   ├── page.tsx          # Assignments list
    │   │   │   ├── create/page.tsx   # Create flow
    │   │   │   └── [id]/output/      # Output page
    │   ├── components/     # UI components
    │   ├── store/          # Zustand store
    │   ├── hooks/          # WebSocket hook
    │   ├── lib/            # API client
    │   └── types/          # TypeScript types
    ├── package.json
    └── tailwind.config.js
```

---

## 🎨 Design

Pixel-perfect implementation of the provided Figma designs:
- VedaAI brand colors: `#F05A28` (orange), `#171717` (dark)
- Clean, minimal UI with subtle shadows and rounded corners
- Fully responsive: desktop sidebar + mobile bottom nav
- Smooth animations and loading states

---

## ✨ Bonus Features Implemented

- ✅ PDF export using html2pdf.js (proper A4 formatting)
- ✅ Regenerate action on output page
- ✅ Difficulty badges (Easy / Moderate / Challenging)
- ✅ Redis caching for assignments and generated papers
- ✅ WebSocket real-time progress tracking
- ✅ Proper error states and validation
- ✅ Mobile responsive with bottom nav

---

## 📝 Approach

1. **Prompt Engineering** — Structured JSON prompt ensures Gemini returns well-organized sections, never raw text
2. **Parser Safety** — Strips markdown fences, falls back to regex JSON extraction
3. **Queue Architecture** — BullMQ decouples API response from AI generation (long-running task)
4. **WebSocket** — Client subscribes per-assignment; server pushes progress updates
5. **Caching** — Assignment list cached 60s; output cached 1hr to reduce DB hits
