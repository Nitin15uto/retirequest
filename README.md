# ⚡ RetireQuest: Level Up Your Financial Future

**RetireQuest** is a premium, gamified financial planning application designed for Gen Z. It transforms boring retirement planning into an engaging journey with interactive quests, AI-driven coaching, and a dynamic "Future Avatar" that reacts to your saving habits.

## 🚀 Key Features

*   **RetireBot (AI Coach):** A Groq-powered AI companion that provides real-time financial advice using context from a custom-trained ML knowledge base.
*   **Future Avatar:** A visual representation of your future self that evolves based on your current saving streaks and XP.
*   **The Academy:** Bite-sized, Gen-Z friendly financial literacy modules.
*   **Quest Log:** Gamified financial tasks (e.g., "First SIP Starter", "Tax Saver Pro") with XP rewards.
*   **Live Simulation:** Multi-step onboarding that collects real identity, age, and income data to personalize your wealth-building path.

## 🛠️ Tech Stack

*   **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion (Animations), Lucide (Icons).
*   **Backend:** Next.js API Routes (Edge-ready), Supabase SSR (Auth & DB).
*   **AI Engine:** Groq (Llama 3.3 70B), Custom Python RAG Service.
*   **Database:** Supabase (PostgreSQL with RLS), Real-time sync.

## ⚙️ Setup & Installation

### 1. Prerequisites
*   Node.js (v18+)
*   NPM / Yarn
*   A Supabase Project
*   Groq API Key (Optional for Demo Mode)

### 2. Environment Configuration
Create a `.env.local` in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GROQ_API_KEY=your_groq_api_key
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```

---

## 🏗️ Project Structure

*   `/app`: Next.js pages and API routes.
*   `/components`: Reusable UI components and gamification elements.
*   `/lib`: Core logic, Supabase client, and AI integrations (Zustand stores).
*   `/ml_service`: Python-based RAG service for the AI knowledge base.

---
*Built with ❤️ for the Hackathon by AntiGray Team.*
