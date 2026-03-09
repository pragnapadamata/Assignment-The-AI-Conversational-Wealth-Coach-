# Product Requirements Document (PRD)
## AI Conversational Wealth Coach

**Version:** 1.0  
**Last Updated:** March 2025  
**Status:** MVP / Pitch-Ready Prototype

---

## 1. Problem Statement

First-time investors face a steep learning curve when entering the world of personal finance. Traditional financial dashboards and apps overwhelm them with complex charts, jargon, and decision fatigue. They need:

- **Simplified guidance** instead of raw data
- **Conversational learning** rather than reading lengthy articles
- **Personalized context** based on their actual financial situation
- **Low-friction entry** to start investing with small surplus amounts

---

## 2. Product Vision

Replace complex financial dashboards with a **chat-based AI mentor** that teaches users how to invest small surplus money. The product acts as an approachable, educational companion—not a trading platform—helping users build financial literacy and confidence before they make investment decisions.

---

## 3. Target Persona

**First-Time Investor** — A brief profile and pain points:

- **Profile:** Age 22–35, stable income, some monthly surplus. Limited or no prior investment experience. Prefers simple explanations over technical jargon; wants to learn before committing money.
- **Pain points:** Standard financial dashboards add cognitive load rather than clarity. Users prefer asking a friend for advice on saving extra cash or understanding investments. They find complex charts and jargon intimidating and need an intuitive, mentor-led way to learn.

---

## 4. Feature Logic

How the AI transitions from **Analysis** (reading user data) to **Education** (explaining asset classes):

| Phase | Purpose |
|-------|---------|
| **Analysis** | Onboarding collects income, expenses, risk tolerance, and goals. Backend calculates surplus. The system “reads” the user’s financial context. |
| **Education** | AI mentor answers questions in plain language, explains concepts (e.g. mutual funds vs fixed deposits), and provides examples. This is where the mentor explains asset classes and options. |
| **Visualization** | SIP calculator shows compound growth over time, helping users see the impact of surplus allocation. |

---

## 5. The “Mentor” Personality

**Tone and behaviour:** The AI acts as an educational guide, not a legal financial advisor. It uses beginner-friendly language, relatable examples (often with Indian Rupees ₹), and an encouraging, supportive tone. Responses are concise (2–4 paragraphs) with bullet points when helpful.

**Guardrails (ensuring it stays educational, not advisory):**

- Every response must include: *"This information is for educational purposes only and not financial advice."*
- The product does **not** provide: specific stock/fund recommendations, tax or legal advice, or guaranteed returns.
- Users are encouraged to consult licensed advisors for personalized advice.

---

## 7. Success Metrics (Post-MVP)

- User completion of onboarding
- Number of mentor chat messages per session
- Calculator usage (SIP calculations performed)
- User feedback on clarity and helpfulness

---

## 8. Out of Scope (MVP)

- User authentication
- Persistent database (JSON storage only)
- Real-time market data
- Actual brokerage or investment execution
