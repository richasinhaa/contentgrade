# 🌟 ContentGrade — Your AI-Powered Instagram Growth Assistant

**ContentGrade** is a smart AI web app that analyzes your Instagram content, scores it for virality, and helps you plan 30 days of high-performing post ideas.  
It’s built to help creators and businesses grow their audience with **data-driven content strategy** — no social media expert required.

---

## 🚀 Features

- 🔍 **Virality Score:** Instantly get a score (0–100) for any post you write  
- 🧠 **AI-Powered Feedback:** See what makes your post good or bad (hooks, hashtags, tone, CTA)  
- 🗓️ **30-Day Content Calendar:** Automatically generate 30 post ideas tailored to your niche  
- ⚡ **Fast & Beautiful UI:** Minimal, responsive design using React + TailwindCSS  
- 🔐 **Ready for Monetization:** Stripe-ready backend for premium plans  
- 🌍 **Deployable on Vercel + Render/Railway in minutes**

---

## 🧩 Tech Stack

**Frontend:** React + Vite + TailwindCSS + Axios  
**Backend:** Node.js + Express + SQLite (local)  
**AI:** OpenAI GPT API  
**Hosting:** Vercel (frontend) + Render/Railway (backend)  

---

## 📁 Folder Structure

contentgrade/
│
├── backend/
│ ├── server.js # Express server entry point
│ ├── routes/
│ │ └── analysis.js # Handles virality + content generation
│ ├── db/
│ │ └── database.js # SQLite setup (lightweight)
│ ├── utils/
│ │ └── openai.js # OpenAI API configuration
│ ├── package.json
│ └── .env.example # Environment variables template
│
├── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ ├── components/
│ │ │ ├── ViralityForm.jsx
│ │ │ ├── ScoreCard.jsx
│ │ │ ├── Calendar.jsx
│ │ │ └── Loader.jsx
│ │ ├── api.js
│ │ └── index.css
│ ├── package.json
│ ├── vite.config.js
│ └── tailwind.config.js
│
└── README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repo

```bash
git clone https://github.com/richasinhaa/contentgrade.git
cd contentgrade

2️⃣ Setup backend
cd backend
cp .env.example .env
npm install

Edit .env and add your OpenAI API key:
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
PORT=5000

Run the backend:
npm start

It’ll start on http://localhost:5000

3️⃣ Setup frontend

In a new terminal:
cd ../frontend
npm install
npm run dev

It’ll start on http://localhost:5173

Frontend connects automatically to backend on port 5000.

🧠 How It Works

User enters their Instagram handle or post idea

App sends text to backend (/analyze route)

Backend uses OpenAI API to:

Generate a Virality Score (0–100)

Give feedback on content quality

Suggest a 30-day content calendar based on niche

Frontend displays everything beautifully with Tailwind UI cards

🌍 Deployment
Frontend (Vercel)

Push your repo to GitHub

Go to https://vercel.com/new
Import frontend folder and click Deploy

Backend (Render or Railway)

Go to https://render.com
Create new web service → connect GitHub repo → set root directory as backend
Add environment variables (OPENAI_API_KEY, PORT)
Deploy

💡 Example Prompt
Instagram post: "Starting your day with gratitude changes everything ✨"
Niche: Motivation

Virality Score: 84/100
Feedback: Great hook, short and shareable. Try adding a question at the end to boost comments.
Next Post Idea: “What’s one thing you’re grateful for this morning? Comment below 👇”

💰 Future Plans

User authentication (Google / Instagram login)

Saved analytics dashboard

Stripe-powered subscription model

Trend-based content generator (Reels + Carousel templates)

👩‍💻 Author

Richa Sinha
Founder, Ouria Digital
