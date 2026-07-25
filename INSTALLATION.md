# AegisRecovery AI — Local Installation & Development Guide

Follow these steps to run AegisRecovery AI locally.

---

## Prerequisites
- **Node.js**: v18.0.0+
- **Python**: v3.10+
- **Git**

---

## 1. Clone & Install Dependencies

```bash
# Clone repository
git clone https://github.com/ilamathi001/aegis-recovery-ai.git
cd aegis-recovery-ai

# Install Node frontend dependencies
npm install

# Install Python backend dependencies
pip install -r requirements.txt
```

---

## 2. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Set your Google Gemini API key:
```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

---

## 3. Run Development Servers

```bash
# Run Frontend Web App (Vite / Next.js)
npm run dev

# Run FastAPI Backend Server (in a second terminal)
python -m uvicorn backend.main:app --reload --port 8000
```

Access the application at `http://localhost:3000`.
