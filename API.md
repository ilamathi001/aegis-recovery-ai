# AegisRecovery AI — API Documentation

Interactive Swagger API documentation is available at `/docs` when running the backend server.

---

## Base Endpoints

- **Production**: `https://aegis-backend.onrender.com/api/v1`
- **Development**: `http://localhost:8000/api/v1`

---

## Core API Endpoints

### 1. Zero-Typing Emergency SOS Dispatch
`POST /api/v1/emergency/trigger`

#### Request Body
```json
{
  "user_id": "p104-alex-jenkins",
  "latitude": 37.7749,
  "longitude": -122.4194,
  "address": "Market St & 5th St, San Francisco, CA",
  "silent_mode": false
}
```

#### Response (200 OK)
```json
{
  "dispatch_id": "DISPATCH-988-8901",
  "patient_name": "Alex Jenkins",
  "emergency_service": "SAMHSA 988 Crisis Lifeline",
  "gps_coordinates": {
    "latitude": 37.7749,
    "longitude": -122.4194,
    "address": "Market St & 5th St, San Francisco, CA"
  },
  "caregiver_notified": true,
  "status": "DISPATCHED_ZERO_TYPING"
}
```

### 2. Google Gemini Recovery Chat
`POST /api/v1/chat`

#### Request Body
```json
{
  "message": "I felt a massive trigger passing my old neighborhood today.",
  "context": {
    "sobriety_days": 42,
    "substance": "Alcohol Disorder"
  }
}
```

#### Response (200 OK)
```json
{
  "model_used": "gemini-1.5-pro",
  "agent_name": "Google Gemini Recovery Coach",
  "response": "Thank you for recognizing that trigger. You have achieved 42 days of continuous recovery!",
  "guardrails_passed": true,
  "confidence_score": 0.98
}
```
