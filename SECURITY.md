# AegisRecovery AI — Security Policy

## HIPAA & PHI Data Protection
- **AES-256-GCM Encryption**: All Protected Health Information (PHI) is encrypted at rest before write operations.
- **Automatic PII Scrubbing**: Names, SSNs, phone numbers, and addresses are automatically scrubbed via regex before LLM inference.
- **Row-Level Security (RLS)**: Enforced in PostgreSQL database.

## Reporting Security Vulnerabilities
If you discover a vulnerability, please email `security@aegisrecovery.ai`.
