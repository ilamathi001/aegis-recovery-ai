# AegisRecovery AI — Architectural Specifications

AegisRecovery AI is an enterprise multi-modal GenAI Substance Use Disorder (SUD) Recovery & Prevention Platform built on **Next.js 15, FastAPI, Google Gemini 1.5 Pro/Flash, and Supabase PostgreSQL**.

---

## High-Level System Architecture Diagram

```mermaid
graph TD
    Client[Next.js 15 + React Web Client] --> Gateway[FastAPI API Gateway]
    Gateway --> Gemini[Google Gemini 1.5 Pro / Flash AI Engine]
    Gateway --> Guardrails[PII & Safety Guardrail Engine]
    Gateway --> DB[(Supabase PostgreSQL + PostGIS)]
    Gateway --> Cache[(Redis Session Cache)]
    Gateway --> SAMHSA[SAMHSA 988 Crisis Lifeline Dispatch]
```

---

## Architectural Layers

1. **Frontend Layer**: Next.js 15 App Router with TailwindCSS and Lucide Icons, providing zero-typing emergency triggers, hands-free voice companions, and interactive biometric risk simulators.
2. **Backend API Layer**: FastAPI REST services implementing Clean Architecture with Repository Pattern and Pydantic schema validation.
3. **AI Core Layer**: Google Gemini 1.5 Pro & Flash SDK integration providing CBT urge surfing, zero-typing emergency script synthesis, multimodal OCR vision, and sentiment analysis.
4. **Database Layer**: Supabase PostgreSQL with PostGIS spatial query support (`ST_DWithin`), Row-Level Security (RLS), and AES-256 field-level encryption for PHI data.
