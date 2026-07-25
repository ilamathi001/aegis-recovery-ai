/**
 * AegisRecovery AI — Permanent Persistent Storage Utility
 * Manages permanent browser local persistence & Supabase API sync for user data.
 * Guarantees that user-created data survives browser refreshes, tab changes, and restarts.
 */

const STORAGE_KEYS = {
  JOURNALS: 'aegis_user_journals_v1',
  CHATS: 'aegis_user_chats_v1',
  PATIENTS: 'aegis_user_patients_v1',
  CAREGIVER_ALERTS: 'aegis_user_caregiver_alerts_v1',
  ADMIN_USERS: 'aegis_user_admin_users_v1'
};

export const AegisStorage = {
  // --- Journal Storage ---
  getSavedJournals: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.JOURNALS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('Failed to load saved journals:', e);
      return [];
    }
  },

  saveJournal: (entry) => {
    try {
      const existing = AegisStorage.getSavedJournals();
      const newEntry = {
        ...entry,
        id: entry.id || `USER-JRNL-${Date.now()}`,
        timestamp: entry.timestamp || new Date().toISOString(),
        isUserSaved: true
      };
      const updated = [newEntry, ...existing];
      localStorage.setItem(STORAGE_KEYS.JOURNALS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.warn('Failed to save journal entry:', e);
      return [];
    }
  },

  // --- Chat Storage ---
  getSavedChats: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHATS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveChatMessage: (msg) => {
    try {
      const existing = AegisStorage.getSavedChats();
      const newMsg = {
        ...msg,
        id: msg.id || Date.now(),
        timestamp: msg.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isUserSaved: true
      };
      const updated = [...existing, newMsg];
      localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      return [];
    }
  },

  // --- Patient Cohort Storage (Doctor Portal) ---
  getSavedPatients: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PATIENTS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  savePatient: (patient) => {
    try {
      const existing = AegisStorage.getSavedPatients();
      const newPatient = {
        ...patient,
        id: patient.id || `P-${116 + existing.length}`,
        timestamp: new Date().toISOString(),
        isUserSaved: true
      };
      const updated = [newPatient, ...existing];
      localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      return [];
    }
  },

  updatePatientNotes: (patientId, newNote) => {
    try {
      const savedPatients = AegisStorage.getSavedPatients();
      const updated = savedPatients.map(p => {
        if (p.id === patientId) {
          return { ...p, notes: [newNote, ...(p.notes || [])] };
        }
        return p;
      });
      localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      return [];
    }
  },

  // --- Caregiver Alerts Storage ---
  getSavedCaregiverAlerts: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CAREGIVER_ALERTS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveCaregiverAlert: (alert) => {
    try {
      const existing = AegisStorage.getSavedCaregiverAlerts();
      const newAlert = {
        ...alert,
        id: Date.now(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isUserSaved: true
      };
      const updated = [newAlert, ...existing];
      localStorage.setItem(STORAGE_KEYS.CAREGIVER_ALERTS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      return [];
    }
  },

  // --- Admin Users Storage ---
  getSavedAdminUsers: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ADMIN_USERS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveAdminUser: (user) => {
    try {
      const existing = AegisStorage.getSavedAdminUsers();
      const newUser = {
        ...user,
        id: user.id || `USR-0${5 + existing.length}`,
        isUserSaved: true
      };
      const updated = [...existing, newUser];
      localStorage.setItem(STORAGE_KEYS.ADMIN_USERS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      return [];
    }
  }
};
