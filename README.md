# XYZ AI — Human-Like AI School Assistant
## Gemini AI configuration

The AI assistant reads `GEMINI_API_KEY` only on the backend. Create a local `.env` file from `.env.example` and set:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Restart the server after changing the environment variable. Never put the key in React/Vite code or commit it to the repository.

### Bharat Academix AI & Machine Learning Competition 2026 – Round 2

**XYZ AI** is a standalone Applied AI solution that behaves like a real human school assistant and interacts with **Students**, **Parents**, **Teachers**, and **School Management/Principal** through **Chat**, **Voice**, and an **AI Avatar**.

---

## 1. School ERP Ecosystem Repository Structure

```
School ERP Ecosystem
│
├── 01. Student Repository
│   └── student-portal          # (src/pages/StudentDashboard.tsx) - Hardik Mittal (10-A, 92.3% Att.)
│
├── 02. Parent Repository
│   └── parent-portal           # (src/pages/ParentDashboard.tsx) - Mr. Rajesh Sharma (Rahul's Dad, 91.2% Att.)
│
├── 03. Management Repository
│   └── management-portal       # (src/pages/PrincipalDashboard.tsx & AnalyticsPage.tsx) - Dr. A. P. Sengupta
│
├── 04. Staff Repository
│   └── staff-portal/Teacher    # (src/pages/TeacherDashboard.tsx) - Mrs. Ananya Sharma (Class 10-A Mentor)
│
└── 05. XYZ AI Repository
    └── xyz-ai                  # (src/pages/ChatPage.tsx, VoiceAssistant, AiAvatar, ActionCards)
```

---

## 2. Official Required Use Cases & Verification

| Role | AI Capability | Example Input | Verified System Outcome |
| :--- | :--- | :--- | :--- |
| **Student** | View own attendance | *"What is my attendance?"* | Returns exact **92.3%** attendance with 36/39 days breakdown and subject schedule. |
| **Parent** | View child's attendance | *"How much attendance does my child have?"* | Returns **91.2%** for Rahul Sharma and offers recent attendance context. |
| **Teacher** | Mark attendance | *"Mark Rahul absent today."* | Enforces 2-step confirmation card, updates database, and returns confirmation. |
| **Principal** | School attendance analytics | *"What is the overall attendance?"* | Returns institution-wide **89.4%** across 1,250 students with class distribution. |

---

## 3. Human-Like Chat & AI Personas

XYZ AI dynamically selects the appropriate persona based on the verified backend session:
* **Student Persona**: Friendly, encouraging, and supportive Academic Assistant.
* **Parent Persona**: Caring, patient, and reassuring Parent Support Assistant.
* **Teacher Persona**: Efficient, precise, action-oriented Teaching Assistant.
* **Principal Persona**: High-level, executive, data-backed Management Assistant.

---

## 4. Voice Assistant & AI Avatar Pipeline

```
User (Voice) ──► Web Speech STT ──► XYZ AI Orchestrator ──► Authoritative Tool / API ──► Gemini 3.7 Flash ──► Web Speech TTS ──► 2D Animated Avatar (Idle/Listening/Thinking/Speaking)
```

1. **Speech-to-Text**: Real-time microphone listening with pulse animation rings.
2. **Avatar Sync**: Avatar reflects internal cognitive state (`listening` -> `thinking` -> `speaking` -> `idle`).
3. **Text-to-Speech**: Native browser speech synthesis with rate and pitch controls.

---

## 5. Human Escalation & Support Ticket Lifecycle

When a parent or student expresses dissatisfaction or requests a human:
```
Parent: "I am not satisfied. I want to talk to my child's teacher."
XYZ AI: "Of course. I can connect you with the teacher. Would you like me to request a call now?"
Parent: "Yes." (or clicks [ Request Call ])
XYZ AI: "Your call request has been submitted to the teacher. (Ticket: REQ-1024)"
```
* The system **never** claims a teacher has been contacted without creating a verified database ticket (`/requests`).

---

## 6. 11 Indian Languages Supported

1. **English** (en)
2. **Hindi** (hi - हिंदी)
3. **Tamil** (ta - தமிழ்)
4. **Telugu** (te - తెలుగు)
5. **Marathi** (mr - मराठी)
6. **Bengali** (bn - বাংলা)
7. **Gujarati** (gu - ગુજરાતી)
8. **Punjabi** (pa - ਪੰਜਾਬੀ)
9. **Kannada** (kn - ಕನ್ನಡ)
10. **Malayalam** (ml - മലയാളം)
11. **Urdu** (ur - اردو)

---

## 7. Security & RBAC Guardrails (`/security`)

Authorization is enforced at the **application and tool layer** (`server/auth.ts`, `server/ai/tools.ts`):
* **Prompt Injection Defense**: Deflects instructions to "ignore previous commands" or leak system prompts.
* **Cross-Student Privacy Shield**: Students cannot query or inspect other students' records.
* **Fake Role Claim Rejection**: Users cannot elevate privileges by claiming "I am the principal" in chat.
* **Destructive Action Confirmation**: Teacher attendance mutations require explicit two-step confirmation.

---

## 8. Development & Build Instructions

```bash
# Install dependencies
npm install

# Start full-stack development server (Express + Vite on Port 3000)
npm run dev

# Compile for production
npm run build

# Start production server
npm start
```
