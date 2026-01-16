
import { LabReport, HealthAlert, UserProfile } from '../types';

const STORAGE_KEYS = {
  REPORTS: 'medscan_reports',
  ALERTS: 'medscan_alerts',
  USER: 'medscan_user'
};

export const MockBackend = {
  saveReport: (report: LabReport) => {
    const reports = MockBackend.getReports();
    const updated = [report, ...reports];
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(updated));
    return updated;
  },

  getReports: (): LabReport[] => {
    const data = localStorage.getItem(STORAGE_KEYS.REPORTS);
    return data ? JSON.parse(data) : [];
  },

  saveAlerts: (alerts: HealthAlert[]) => {
    localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(alerts));
  },

  getAlerts: (): HealthAlert[] => {
    const data = localStorage.getItem(STORAGE_KEYS.ALERTS);
    return data ? JSON.parse(data) : [
      { id: '1', test_name: 'A1C', operator: '>', threshold: 7.0, enabled: true },
      { id: '2', test_name: 'Glucose', operator: '>', threshold: 100, enabled: true }
    ];
  },

  saveUser: (user: UserProfile | null) => {
    if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEYS.USER);
  },

  getUser: (): UserProfile | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  }
};
