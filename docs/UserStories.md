# User Stories
## AI Conversational Wealth Coach

Format: *As a [user], I want to [action], so that [value].*

---

## Onboarding

### US-1: Capture Monthly Finances
**As a** first-time investor,  
**I want to** enter my monthly income and expenses,  
**so that** the app can calculate my surplus and personalize my experience.

**Acceptance Criteria:**
- [ ] Form accepts monthly income (₹) and monthly expenses (₹)
- [ ] Surplus is calculated and displayed (income − expenses)
- [ ] Validation prevents expenses > income
- [ ] Data is stored in session for later use

---

### US-2: Set Risk Tolerance
**As a** first-time investor,  
**I want to** select my risk tolerance (Low / Medium / High),  
**so that** the mentor can tailor explanations to my comfort level.

**Acceptance Criteria:**
- [ ] Dropdown or radio options for Low, Medium, High
- [ ] Selection is saved with onboarding data

---

### US-3: Define Investment Goal
**As a** first-time investor,  
**I want to** specify my investment goal (e.g., retirement, house, emergency fund),  
**so that** the mentor can give more relevant guidance.

**Acceptance Criteria:**
- [ ] Text input for investment goal
- [ ] Optional field; can be left blank

---

## Chat Mentor

### US-4: Ask Financial Questions
**As a** first-time investor,  
**I want to** ask financial questions in plain language,  
**so that** I can learn without reading complex articles.

**Acceptance Criteria:**
- [ ] Chat interface with input and send button
- [ ] User messages appear as bubbles
- [ ] Mentor responses appear with avatar/icon
- [ ] Loading indicator while waiting for response

---

### US-5: Get Personalized Answers
**As a** first-time investor,  
**I want to** receive answers that consider my income, surplus, and goals,  
**so that** the advice feels relevant to my situation.

**Acceptance Criteria:**
- [ ] Mentor uses onboarding data when available
- [ ] Responses use beginner-friendly language
- [ ] Examples use Indian Rupees (₹) when relevant

---

### US-6: See Educational Disclaimer
**As a** first-time investor,  
**I want to** see a clear disclaimer that this is not financial advice,  
**so that** I understand the educational nature of the product.

**Acceptance Criteria:**
- [ ] Every mentor response includes: *"This information is for educational purposes only and not financial advice."*

---

## Investment Visualization

### US-7: Calculate SIP Growth
**As a** first-time investor,  
**I want to** enter my monthly investment, expected return, and years,  
**so that** I can see how my money could grow over time.

**Acceptance Criteria:**
- [ ] Inputs: monthly investment (₹), expected return (%), investment years
- [ ] Backend calculates SIP future value using compound growth formula
- [ ] Results show yearly breakdown

---

### US-8: View Growth Chart
**As a** first-time investor,  
**I want to** see a line chart of my investment growth over time,  
**so that** I can visualize the power of compound interest.

**Acceptance Criteria:**
- [ ] Line chart displays future value vs. total invested by year
- [ ] Chart is responsive and readable
- [ ] Summary cards show final value, total invested, and estimated returns

---

## Navigation & UX

### US-9: Navigate Between Sections
**As a** first-time investor,  
**I want to** easily move between onboarding, chat, and dashboard,  
**so that** I can use the features I need without confusion.

**Acceptance Criteria:**
- [ ] Clear navigation (header or tabs) to Onboarding, Chat Mentor, Investment Growth
- [ ] Current page is visually indicated

---

### US-10: Use on Mobile
**As a** first-time investor,  
**I want to** use the app on my phone,  
**so that** I can learn on the go.

**Acceptance Criteria:**
- [ ] Layout adapts to smaller screens
- [ ] Chat and forms are usable on mobile
