# AI Conversational Wealth Coach

A **chat-based AI mentor** for first-time investors that replaces complex financial dashboards with simple, educational conversations. Teaches users how to invest small surplus money through onboarding, conversational AI, and investment growth visualization.

---

## Project Overview

- **Frontend:** React (Vite) + TailwindCSS + Axios + Chart.js
- **Backend:** Python Flask + Flask-CORS
- **AI:** OpenAI API or Google Gemini API (with fallback when no key is set)
- **Storage:** JSON-based session storage (no database for MVP)

---

## Technologies Used

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite 5, TailwindCSS 3, Axios, Chart.js, React Router |
| Backend | Flask 3, Flask-CORS, python-dotenv |
| AI | OpenAI API (gpt-4o-mini) or Google Gemini API |
| Deployment | Frontend: Vercel \| Backend: Render |

---

## Architecture

```
wealth-coach/
├── frontend/                 # React SPA
│   ├── src/
│   │   ├── components/       # Onboarding, ChatMentor, InvestmentChart
│   │   ├── services/         # api.js (Axios)
│   │   └── styles/
│   └── package.json
├── backend/
│   ├── app.py                # Flask API routes
│   ├── mentor_service.py     # AI wrapper (OpenAI/Gemini/fallback)
│   ├── finance_calculator.py # SIP compound growth
│   └── data/                 # JSON session storage
└── docs/
    ├── PRD.md
    ├── UserStories.md
    └── Prioritization.md
```

**Flow:** Onboarding → Chat Mentor → Investment Growth Dashboard

---

## Setup Instructions

### Prerequisites

- Node.js 18+
- Python 3.10+
- (Optional) OpenAI or Google API key for AI responses

### Backend

```bash
cd wealth-coach/backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add OPENAI_API_KEY or GOOGLE_API_KEY (optional for fallback)
python app.py
```

Backend runs at **http://localhost:5000**

### Frontend

```bash
cd wealth-coach/frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**

---

## Environment Variables

### Backend (`.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | No* | OpenAI API key for mentor responses |
| `GOOGLE_API_KEY` | No* | Google Gemini API key (alternative to OpenAI) |
| `PORT` | No | Server port (default: 5000) |
| `CORS_ORIGINS` | No | Comma-separated allowed origins (default: localhost:5173) |

\* If neither key is set, fallback responses are used for demo purposes.

### Frontend

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | No | Backend API base URL (default: `/api` for proxy) |

For production, set `VITE_API_URL` to your deployed backend URL (e.g. `https://your-app.onrender.com/api`).

---

## How to Run

1. **Start backend:** `cd backend && python app.py`
2. **Start frontend:** `cd frontend && npm run dev`
3. Open **http://localhost:5173** in your browser
4. Complete onboarding → Chat with mentor → Use investment calculator

---

## Deployment

### Frontend (Vercel)

```bash
cd frontend
npm run build
# Deploy dist/ to Vercel (or connect GitHub repo)
```

Set `VITE_API_URL` in Vercel environment variables to your backend URL.

### Backend (Render)

1. Create a new **Web Service** on Render
2. Connect your repo and set root to `wealth-coach/backend`
3. Build command: `pip install -r requirements.txt`
4. Start command: `python app.py` or `gunicorn app:app`
5. Add `OPENAI_API_KEY` or `GOOGLE_API_KEY` in Environment

**Note:** For production, add `gunicorn` to `requirements.txt` and use `gunicorn app:app` as start command.

---

## Features

1. **Onboarding** — Income, expenses, surplus, risk tolerance, investment goal
2. **Chat Mentor** — Ask questions; get simple, educational AI responses with disclaimer
3. **Investment Chart** — SIP calculator with compound growth line chart

---

## Documentation

- [PRD](docs/PRD.md) — Problem, vision, persona, feature logic (Analysis → Education), mentor personality, guardrails
- [User Stories](docs/UserStories.md) — "As a [User], I want to [Action], so that [Value]" with acceptance criteria
- [Prioritization](docs/Prioritization.md) — MoSCoW (Must / Should / Could / Won't)

---

## Submission Guidelines (Assignment)

**Deadline:** March 15, 2026, 11:59 PM

- **Product Documentation (single PDF):** Combine PRD, User Stories, and Prioritization from `/docs` (export or print to PDF).
- **Live Prototype URL:** Deploy frontend (e.g. Vercel) and backend (e.g. Render), then share the frontend URL. Ensure the prototype demonstrates:
  - **Onboarding flow** — user enters income, expenses, risk, goal; surplus calculated.
  - **Conversational capability** — user can ask e.g. "Why should I choose a Mutual Fund over a Fixed Deposit?" and receive a logical, simple response with disclaimer.
  - **Visualization** — dynamic compounding chart for surplus allocation over time (Investment Growth page).

---

## License

MIT. For educational purposes only. Not financial advice.
