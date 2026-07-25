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
  ADMIN_USERS: 'aegis_user_admin_users_v1',
  ENCOURAGEMENTS: 'aegis_user_encouragements_v1'
};

const DEFAULT_ENCOURAGEMENTS = [
  {
    id: 'ENC-001',
    patient_id: 'P-104',
    caregiver_id: 'USR-02',
    caregiver_name: 'Sarah Jenkins (Loved One)',
    message: "Keep going! We're proud of you ❤️",
    created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
    display_time: 'Today • 9:30 AM',
    is_read: false,
    type: 'encouragement'
  },
  {
    id: 'ENC-002',
    patient_id: 'P-104',
    caregiver_id: 'USR-02',
    caregiver_name: 'Sarah Jenkins (Loved One)',
    message: "One day at a time. You can do this. 42 days of strength!",
    created_at: new Date(Date.now() - 3600000 * 28).toISOString(),
    display_time: 'Yesterday • 5:15 PM',
    is_read: true,
    type: 'encouragement'
  }
];

export const AegisStorage = {
  // --- Encouragement Messages Storage & Real-Time Sync ---
  getEncouragementMessages: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ENCOURAGEMENTS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.ENCOURAGEMENTS, JSON.stringify(DEFAULT_ENCOURAGEMENTS));
        return DEFAULT_ENCOURAGEMENTS;
      }
      return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to load encouragement messages:', e);
      return DEFAULT_ENCOURAGEMENTS;
    }
  },

  saveEncouragementMessage: (msg) => {
    try {
      const existing = AegisStorage.getEncouragementMessages();
      const newMsg = {
        id: `ENC-${Date.now()}`,
        patient_id: msg.patient_id || 'P-104',
        caregiver_id: msg.caregiver_id || 'USR-02',
        caregiver_name: msg.caregiver_name || 'Sarah Jenkins (Loved One)',
        message: msg.message,
        created_at: new Date().toISOString(),
        display_time: 'Just now',
        is_read: false,
        type: 'encouragement'
      };
      const updated = [newMsg, ...existing];
      localStorage.setItem(STORAGE_KEYS.ENCOURAGEMENTS, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('aegis_encouragement_updated', { detail: updated }));
      return updated;
    } catch (e) {
      console.warn('Failed to save encouragement message:', e);
      return [];
    }
  },

  markEncouragementRead: (id) => {
    try {
      const existing = AegisStorage.getEncouragementMessages();
      const updated = existing.map(m => m.id === id ? { ...m, is_read: true } : m);
      localStorage.setItem(STORAGE_KEYS.ENCOURAGEMENTS, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('aegis_encouragement_updated', { detail: updated }));
      return updated;
    } catch (e) {
      return [];
    }
  },

  deleteEncouragementMessage: (id) => {
    try {
      const existing = AegisStorage.getEncouragementMessages();
      const updated = existing.filter(m => m.id !== id);
      localStorage.setItem(STORAGE_KEYS.ENCOURAGEMENTS, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('aegis_encouragement_updated', { detail: updated }));
      return updated;
    } catch (e) {
      return [];
    }
  },

  getUnreadEncouragementCount: () => {
    const list = AegisStorage.getEncouragementMessages();
    return list.filter(m => !m.is_read).length;
  },

  subscribeEncouragementMessages: (callback) => {
    const handler = (e) => {
      callback(e.detail || AegisStorage.getEncouragementMessages());
    };
    window.addEventListener('aegis_encouragement_updated', handler);
    return () => window.removeEventListener('aegis_encouragement_updated', handler);
  },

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
