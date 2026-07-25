/**
 * AegisRecovery AI — Core TypeScript Domain Schemas & Interfaces
 * Provides strict typing across React components, AI engines, and backend stores.
 */

export type UserRole = 'Patient' | 'Caregiver' | 'Doctor' | 'Counsellor' | 'Admin';

export interface BiometricVector {
  cravingIndex: number; // 0 - 100
  sleepHours: number; // 0 - 12
  hrvMs: number; // 20 - 120
  stressBurden: number; // 0 - 100
  triggerProximityPercent: number; // 0 - 100
}

export interface PatientRecord {
  id: string;
  name: string;
  risk: string;
  score: number;
  status: string;
  counsellor: string;
  lastActive: string;
  hrv: string;
  sleep: string;
  stress: string;
  craving: string;
  milestone: string;
  isDemo?: boolean;
  notes?: ClinicalNote[];
}

export interface ClinicalNote {
  date: string;
  author: string;
  note: string;
}

export interface JournalEntry {
  id: string | number;
  date: string;
  time: string;
  title: string;
  content: string;
  sentiment: string;
  tags: string[];
  forecast: string;
  isDemo?: boolean;
  isUserSaved?: boolean;
}

export interface ChatMessage {
  id: string | number;
  sender: 'ai' | 'user';
  agent?: string;
  text: string;
  timestamp: string;
  guardrailsPassed?: boolean;
  confidence?: number;
  actionButtons?: string[];
  isCrisisAlert?: boolean;
  attachment?: string | null;
  isDemo?: boolean;
  isUserSaved?: boolean;
}

export interface CaregiverAlert {
  id: number;
  type: 'info' | 'warning' | 'success';
  title: string;
  desc: string;
  time: string;
  isUserSaved?: boolean;
}

export interface EncouragementPing {
  id: string | number;
  sender: string;
  recipient: string;
  message: string;
  sticker?: string;
  audioUrl?: string;
  timestamp: string;
  isRead: boolean;
  isUserSaved?: boolean;
}

export interface PlatformHealth {
  service: string;
  status: 'Operational' | 'Degraded' | 'Offline';
  latencyMs: number;
  uptimePercent: number;
}

export interface AIUsageStat {
  model: string;
  totalTokens: number;
  requestsCount: number;
  avgLatencyMs: number;
  costEstimateUsd: number;
}

export interface UserManagementRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Suspended' | 'Pending';
  mfa: 'Enabled' | 'Disabled';
  isDemo?: boolean;
}

export interface RolePermission {
  role: UserRole;
  allowedActions: string[];
  restrictedRoutes: string[];
}

export interface CounsellorReport {
  id: string;
  patientName: string;
  counsellorName: string;
  sessionDate: string;
  keyInsights: string[];
  riskForecast: string;
  recommendedInterventions: string[];
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  timestamp: string;
  result: string;
}

export interface EmergencyPayload {
  patientId: string;
  gpsCoordinates: { lat: number; lng: number };
  timestamp: string;
  resilienceScoreAtTrigger: number;
  contactsNotified: string[];
}

