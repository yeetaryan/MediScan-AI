
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import UploadReport from './components/UploadReport';
import ReportDetail from './components/ReportDetail';
import Profile from './components/Profile';
import Auth from './components/Auth';
import { LabReport, AnalysisResponse, HealthAlert, UserProfile } from './types';
import { analyzeLabReport } from './services/geminiService';
import { MockBackend } from './services/storageService';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(MockBackend.getUser());
  const [activeTab, setActiveTab] = useState<'dashboard' | 'profile' | 'upload'>('dashboard');
  const [reports, setReports] = useState<LabReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<LabReport | null>(null);
  const [alerts, setAlerts] = useState<HealthAlert[]>(MockBackend.getAlerts());
  const [notification, setNotification] = useState<{title: string, msg: string, type: 'alert' | 'success'} | null>(null);

  useEffect(() => {
    if (user) {
      setReports(MockBackend.getReports());
      setAlerts(MockBackend.getAlerts());
    }
  }, [user]);

  const checkAlerts = (results: any[], userAlerts: HealthAlert[]) => {
    if (!results) return [];
    const triggered: string[] = [];
    userAlerts.filter(a => a.enabled).forEach(alert => {
      results.forEach(res => {
        const testNameMatch = res.test_name.toLowerCase().includes(alert.test_name.toLowerCase());
        if (testNameMatch) {
          const val = parseFloat(res.value);
          if (isNaN(val)) return;
          let hit = false;
          switch(alert.operator) {
            case '>': hit = val > alert.threshold; break;
            case '<': hit = val < alert.threshold; break;
            case '==': hit = val === alert.threshold; break;
            case '!=': hit = val !== alert.threshold; break;
          }
          if (hit) triggered.push(`${res.test_name}: ${val} ${res.unit} (Target: ${alert.operator}${alert.threshold})`);
        }
      });
    });
    return triggered;
  };

  const handleUpload = async (file: File) => {
    const reader = new FileReader();
    const base64Promise = new Promise<string>((resolve) => {
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.readAsDataURL(file);
    });

    const base64Pdf = await base64Promise;

    try {
      const analysis: AnalysisResponse = await analyzeLabReport(base64Pdf);
      const triggeredAlerts = checkAlerts(analysis.results, alerts);
      
      const newReport: LabReport = {
        id: Math.random().toString(36).substr(2, 9),
        user_id: user?.id || 'demo',
        file_name: file.name,
        file_path: 'local_storage',
        status: 'completed',
        ai_summary: analysis.summary,
        suggestions: analysis.suggestions,
        results: analysis.results,
        created_at: new Date().toISOString(),
        triggered_alerts: triggeredAlerts
      };

      const updatedReports = MockBackend.saveReport(newReport);
      setReports(updatedReports);

      if (triggeredAlerts.length > 0) {
        setNotification({
          title: "Health Alert",
          msg: `${triggeredAlerts.length} tests crossed your custom thresholds.`,
          type: 'alert'
        });
      } else {
        setNotification({
          title: "Scan Successful",
          msg: "AI analysis complete. View your results in the dashboard.",
          type: 'success'
        });
      }

      setTimeout(() => setActiveTab('dashboard'), 800);
    } catch (err) {
      console.error("AI Analysis failed:", err);
      alert("Analysis failed. Please ensure the PDF is a valid lab report.");
    }
  };

  const handleSignOut = () => {
    MockBackend.saveUser(null);
    setUser(null);
  };

  const handleSignIn = (email: string) => {
    const newUser: UserProfile = {
      id: Math.random().toString(36).substr(2, 9),
      display_name: email.split('@')[0],
      last_activity: new Date().toISOString()
    };
    MockBackend.saveUser(newUser);
    setUser(newUser);
  };

  if (!user) {
    return <Auth onSignIn={handleSignIn} />;
  }

  const renderContent = () => {
    if (selectedReport) {
      return <ReportDetail report={selectedReport} onBack={() => setSelectedReport(null)} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard reports={reports} onSelectReport={setSelectedReport} />;
      case 'upload':
        return <UploadReport onUpload={handleUpload} onCancel={() => setActiveTab('dashboard')} />;
      case 'profile':
        return (
          <Profile 
            alerts={alerts} 
            onAddAlert={(a) => {
              const newAlerts = [...alerts, { ...a, id: Math.random().toString(36).substr(2, 9) }];
              setAlerts(newAlerts);
              MockBackend.saveAlerts(newAlerts);
            }} 
            onDeleteAlert={(id) => {
              const newAlerts = alerts.filter(a => a.id !== id);
              setAlerts(newAlerts);
              MockBackend.saveAlerts(newAlerts);
            }}
            onToggleAlert={(id) => {
              const newAlerts = alerts.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a);
              setAlerts(newAlerts);
              MockBackend.saveAlerts(newAlerts);
            }}
            onSignOut={handleSignOut}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
      title={selectedReport ? "Analysis" : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
    >
      {notification && (
        <div className={`mb-4 p-4 rounded-2xl flex items-center justify-between shadow-lg border animate-slide z-50 ${notification.type === 'alert' ? 'bg-red-50 border-red-100 text-red-800' : 'bg-blue-50 border-blue-100 text-blue-800'}`}>
          <div className="flex items-center gap-3">
            {notification.type === 'alert' ? <AlertTriangle className="text-red-500" size={20} /> : <CheckCircle2 className="text-blue-500" size={20} />}
            <div className="pr-4">
              <p className="font-bold text-xs">{notification.title}</p>
              <p className="text-[10px] opacity-75">{notification.msg}</p>
            </div>
          </div>
          <button onClick={() => setNotification(null)} className="p-1"><X size={14} /></button>
        </div>
      )}
      {renderContent()}
    </Layout>
  );
};

export default App;
