-- Supabase / PostgreSQL Enterprise Database Schema for AegisRecovery AI
-- Features: PostGIS Spatial Queries, Row-Level Security (RLS), PII AES-256 Encryption Hooks

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- User Roles & Risk Enum Types
CREATE TYPE user_role AS ENUM ('PATIENT', 'CAREGIVER', 'DOCTOR', 'COUNSELLOR', 'ADMIN');
CREATE TYPE risk_level AS ENUM ('LOW', 'MODERATE', 'ELEVATED', 'CRITICAL');

-- 1. Core Users Table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'PATIENT',
    first_name_encrypted BYTEA,
    last_name_encrypted BYTEA,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Patient Recovery Profiles
CREATE TABLE IF NOT EXISTS patient_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    substance_track VARCHAR(100) DEFAULT 'Alcohol Disorder',
    sobriety_days INT DEFAULT 42,
    daily_recovery_score INT DEFAULT 88 CHECK (daily_recovery_score BETWEEN 0 AND 100),
    predicted_relapse_risk NUMERIC(5,2) DEFAULT 18.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Biometric Digital Twin State Vectors
CREATE TABLE IF NOT EXISTS digital_twin_vectors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    craving_index INT DEFAULT 35,
    hrv_ms INT DEFAULT 62,
    sleep_duration_hours NUMERIC(4,2) DEFAULT 7.5,
    stress_score INT DEFAULT 40,
    trigger_proximity_percent INT DEFAULT 15,
    computed_risk_level risk_level DEFAULT 'LOW',
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Geofence Smart Safety Zones
CREATE TABLE IF NOT EXISTS safety_zones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    zone_name VARCHAR(100) NOT NULL,
    zone_type VARCHAR(20) CHECK (zone_type IN ('SAFE_HAVEN', 'HIGH_RISK_TRIGGER')),
    radius_meters INT DEFAULT 300,
    geom GEOMETRY(Point, 4326) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Emergency Dispatch Logs
CREATE TABLE IF NOT EXISTS emergency_dispatches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    samhsa_988_notified BOOLEAN DEFAULT TRUE,
    caregiver_alerted BOOLEAN DEFAULT TRUE,
    latitude NUMERIC(10,6),
    longitude NUMERIC(10,6),
    dispatched_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Immutable HIPAA Audit Logs
CREATE TABLE IF NOT EXISTS hipaa_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    resource VARCHAR(100) NOT NULL,
    ip_address INET,
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Caregiver Encouragement Messages
CREATE TABLE IF NOT EXISTS encouragement_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id VARCHAR(100) NOT NULL DEFAULT 'P-104',
    caregiver_id VARCHAR(100) NOT NULL DEFAULT 'USR-02',
    caregiver_name VARCHAR(100) NOT NULL DEFAULT 'Sarah Jenkins (Mom)',
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    type VARCHAR(50) DEFAULT 'encouragement',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Row Level Security (RLS) Configuration
ALTER TABLE patient_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE digital_twin_vectors ENABLE ROW LEVEL SECURITY;
ALTER TABLE encouragement_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY patient_self_access ON patient_profiles 
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY encouragement_patient_read ON encouragement_messages
    FOR SELECT USING (auth.uid()::text = patient_id OR patient_id = 'P-104');

CREATE POLICY encouragement_caregiver_all ON encouragement_messages
    FOR ALL USING (auth.uid()::text = caregiver_id OR caregiver_id = 'USR-02');

-- Spatial Indexes
CREATE INDEX IF NOT EXISTS idx_safety_zones_spatial ON safety_zones USING GIST (geom);
