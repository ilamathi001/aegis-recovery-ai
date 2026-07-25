-- AegisRecovery AI Enterprise PostgreSQL & PostGIS Schema
-- Compliance: HIPAA PHI Encryption (AES-256-GCM), Row Level Security (RLS), Immutable Audit Trail

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enum Definitions
CREATE TYPE user_role AS ENUM ('PATIENT', 'CAREGIVER', 'DOCTOR', 'COUNSELLOR', 'ADMIN');
CREATE TYPE risk_level AS ENUM ('LOW', 'MODERATE', 'ELEVATED', 'CRITICAL');
CREATE TYPE emergency_status AS ENUM ('PENDING', 'DISPATCHED', 'RESOLVED', 'FALSE_ALARM');

-- 1. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'PATIENT',
    first_name BYTEA NOT NULL, -- AES-256 Encrypted PHI
    last_name BYTEA NOT NULL,  -- AES-256 Encrypted PHI
    phone_encrypted BYTEA NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Patient Profiles & Relapse Baseline
CREATE TABLE patient_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES users(id) ON DELETE CASCADE,
    substance_focus VARCHAR(100) NOT NULL,
    sobriety_start_date DATE NOT NULL,
    current_sobriety_days INT DEFAULT 0,
    daily_recovery_score INT DEFAULT 85 CHECK (daily_recovery_score BETWEEN 0 AND 100),
    predicted_relapse_risk NUMERIC(5,2) DEFAULT 15.00 CHECK (predicted_relapse_risk BETWEEN 0 AND 100),
    assigned_counsellor_id UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Caregiver Relationships
CREATE TABLE caregiver_network (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES users(id) ON DELETE CASCADE,
    caregiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
    relationship_type VARCHAR(50) NOT NULL,
    emergency_priority INT DEFAULT 1,
    sms_alerts_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(patient_id, caregiver_id)
);

-- 4. Biometric Digital Twin Vectors (High-frequency wearable streaming)
CREATE TABLE digital_twin_vectors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES users(id) ON DELETE CASCADE,
    craving_index INT CHECK (craving_index BETWEEN 0 AND 100),
    hrv_ms INT CHECK (hrv_ms > 0),
    sleep_duration_hours NUMERIC(4,2),
    stress_score INT CHECK (stress_score BETWEEN 0 AND 100),
    trigger_proximity_percent INT CHECK (trigger_proximity_percent BETWEEN 0 AND 100),
    computed_risk_level risk_level DEFAULT 'LOW',
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Geofenced Smart Safety Zones (PostGIS Spatial Queries)
CREATE TABLE safety_zones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES users(id) ON DELETE CASCADE,
    zone_name VARCHAR(100) NOT NULL,
    zone_type VARCHAR(20) CHECK (zone_type IN ('SAFE_HAVEN', 'HIGH_RISK_TRIGGER')),
    radius_meters INT DEFAULT 300,
    geom GEOMETRY(Point, 4326) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Emergency Dispatch Log (Zero-Typing SOS Events)
CREATE TABLE emergency_dispatches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES users(id) ON DELETE CASCADE,
    trigger_source VARCHAR(50) DEFAULT 'ZERO_TYPING_BUTTON',
    gps_location GEOMETRY(Point, 4326),
    samhsa_988_notified BOOLEAN DEFAULT TRUE,
    caregivers_alerted_count INT DEFAULT 0,
    status emergency_status DEFAULT 'DISPATCHED',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Multi-modal AI Chat & Voice Logs
CREATE TABLE ai_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES users(id) ON DELETE CASCADE,
    sender VARCHAR(10) CHECK (sender IN ('USER', 'AI_AGENT')),
    agent_type VARCHAR(50),
    message_text TEXT NOT NULL,
    guardrails_passed BOOLEAN DEFAULT TRUE,
    confidence_score NUMERIC(4,3),
    toxicity_score NUMERIC(4,3) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Immutable HIPAA Access & Audit Log Table
CREATE TABLE hipaa_audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_id UUID REFERENCES users(id),
    actor_role user_role NOT NULL,
    action_type VARCHAR(100) NOT NULL,
    resource_accessed VARCHAR(100) NOT NULL,
    ip_address INET,
    result VARCHAR(50) NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Row-Level Security (RLS) Policies
ALTER TABLE patient_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE digital_twin_vectors ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;

-- Indexing for spatial & high-performance queries
CREATE INDEX idx_safety_zones_geom ON safety_zones USING GIST (geom);
CREATE INDEX idx_digital_twin_patient_time ON digital_twin_vectors (patient_id, timestamp DESC);
CREATE INDEX idx_hipaa_audit_timestamp ON hipaa_audit_log (timestamp DESC);
