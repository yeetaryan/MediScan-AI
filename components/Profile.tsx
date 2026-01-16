
import React, { useState } from 'react';
import { User, Settings, LogOut, ShieldCheck, CreditCard, Bell, Plus, Trash2, BellRing, Eye, EyeOff } from 'lucide-react';
import { HealthAlert } from '../types';

interface ProfileProps {
  alerts: HealthAlert[];
  onAddAlert: (alert: Omit<HealthAlert, 'id'>) => void;
  onDeleteAlert: (id: string) => void;
  onToggleAlert: (id: string) => void;
  onSignOut: () => void;
}

const Profile: React.FC<ProfileProps> = ({ alerts, onAddAlert, onDeleteAlert, onToggleAlert, onSignOut }) => {
  const [showAddAlert, setShowAddAlert] = useState(false);
  const [newTest, setNewTest] = useState('');
  const [newOp, setNewOp] = useState<'>' | '<' | '==' | '!='>('>');
  const [newVal, setNewVal] = useState('');
  const [activeView, setActiveView] = useState<'main' | 'alerts' | 'security' | 'notifications'>('main');

  const handleAdd = () => {
    if (!newTest || !newVal) return;
    onAddAlert({
      test_name: newTest,
      operator: newOp,
      threshold: parseFloat(newVal),
      enabled: true
    });
    setNewTest('');
    setNewVal('');
    setShowAddAlert(false);
  };

  const renderMainView = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden text-blue-500">
            <User size={48} />
          </div>
          <div className="absolute bottom-0 right-0 bg-green-500 w-6 h-6 rounded-full border-4 border-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Health Advocate</h2>
          <p className="text-gray-500 text-sm">Verified Member</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest px-2">Health Controls</h3>
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
          <button 
            onClick={() => setActiveView('alerts')}
            className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors border-b border-gray-50"
          >
            <div className="bg-red-50 p-2 rounded-xl text-red-500"><BellRing size={20} /></div>
            <div className="flex-1 text-left">
              <span className="block font-bold text-gray-800">Custom Health Alerts</span>
              <span className="block text-xs text-gray-400">Manage thresholds for specific tests</span>
            </div>
            <Plus size={18} className="text-gray-300" />
          </button>
        </div>

        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest px-2 mt-6">Preferences</h3>
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
          {[
            { id: 'notifications', icon: <Bell size={20} />, label: 'Notifications', sub: 'Alert & report updates', color: 'bg-blue-50 text-blue-500' },
            { id: 'security', icon: <ShieldCheck size={20} />, label: 'Security & Privacy', sub: 'FaceID, RLS, Data control', color: 'bg-green-50 text-green-500' },
            { id: 'billing', icon: <CreditCard size={20} />, label: 'Subscription', sub: 'MedScan Pro features', color: 'bg-amber-50 text-amber-500' },
          ].map((item, i) => (
            <button 
              key={i} 
              onClick={() => item.id !== 'billing' && setActiveView(item.id as any)}
              className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors border-b last:border-b-0 border-gray-50"
            >
              <div className={`${item.color} p-2 rounded-xl`}>{item.icon}</div>
              <div className="flex-1 text-left">
                <span className="block font-bold text-gray-800">{item.label}</span>
                <span className="block text-xs text-gray-400">{item.sub}</span>
              </div>
            </button>
          ))}
        </div>

        <button 
          onClick={onSignOut}
          className="w-full flex items-center justify-center gap-3 p-5 mt-6 bg-slate-100 text-gray-600 rounded-2xl hover:bg-red-50 hover:text-red-600 transition-all font-bold"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );

  const renderAlertsView = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex items-center justify-between">
        <button onClick={() => setActiveView('main')} className="text-sm font-bold text-blue-600">← Back</button>
        <h2 className="text-lg font-bold">Health Alerts</h2>
        <div className="w-8" />
      </div>

      <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-100">
        <p className="text-sm opacity-90 font-medium leading-relaxed">
          Set thresholds for specific lab values. When a new report is processed, we'll notify you if any value meets these criteria.
        </p>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div key={alert.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => onToggleAlert(alert.id)}
                className={`w-12 h-6 rounded-full transition-colors relative ${alert.enabled ? 'bg-blue-600' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${alert.enabled ? 'translate-x-6' : ''}`} />
              </button>
              <div>
                <p className="font-bold text-gray-800">{alert.test_name}</p>
                <p className="text-xs text-gray-400">Alert if value {alert.operator} {alert.threshold}</p>
              </div>
            </div>
            <button 
              onClick={() => onDeleteAlert(alert.id)}
              className="p-2 text-gray-300 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        {showAddAlert ? (
          <div className="bg-white p-6 rounded-3xl border-2 border-blue-100 shadow-lg space-y-4 animate-in zoom-in-95 duration-200">
            <input 
              className="w-full p-3 bg-gray-50 rounded-xl border-none text-sm font-medium" 
              placeholder="Test Name (e.g., A1C)" 
              value={newTest}
              onChange={e => setNewTest(e.target.value)}
            />
            <div className="flex gap-2">
              <select 
                className="flex-1 p-3 bg-gray-50 rounded-xl border-none text-sm font-medium appearance-none"
                value={newOp}
                onChange={e => setNewOp(e.target.value as any)}
              >
                <option value=">">Above (&gt;)</option>
                <option value="<">Below (&lt;)</option>
                <option value="==">Equal (=)</option>
                <option value="!=">Not Equal (≠)</option>
              </select>
              <input 
                type="number"
                className="flex-1 p-3 bg-gray-50 rounded-xl border-none text-sm font-medium" 
                placeholder="Value"
                value={newVal}
                onChange={e => setNewVal(e.target.value)}
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button onClick={() => setShowAddAlert(false)} className="flex-1 py-3 text-sm font-bold text-gray-500">Cancel</button>
              <button onClick={handleAdd} className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100">Save Alert</button>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setShowAddAlert(true)}
            className="w-full py-5 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center gap-2 text-gray-400 hover:border-blue-200 hover:text-blue-500 transition-all font-bold"
          >
            <Plus size={20} />
            Add Custom Alert
          </button>
        )}
      </div>
    </div>
  );

  const renderSecurityView = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex items-center justify-between">
        <button onClick={() => setActiveView('main')} className="text-sm font-bold text-blue-600">← Back</button>
        <h2 className="text-lg font-bold">Security & Privacy</h2>
        <div className="w-8" />
      </div>

      <div className="space-y-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-gray-800">Biometric Login</p>
              <p className="text-xs text-gray-400">Use FaceID or Fingerprint</p>
            </div>
            <div className="w-12 h-6 bg-blue-600 rounded-full relative">
              <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
          <div className="h-px bg-gray-50" />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-gray-800">Hide Lab Values</p>
              <p className="text-xs text-gray-400">Censor sensitive values in lists</p>
            </div>
            <EyeOff size={20} className="text-gray-300" />
          </div>
        </div>

        <div className="p-6 bg-slate-100 rounded-3xl space-y-3">
          <p className="text-xs font-bold text-gray-600 flex items-center gap-2 uppercase tracking-widest">
            <ShieldCheck size={14} /> Data Policy
          </p>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Your data is stored using Supabase Row Level Security (RLS). This means even app developers cannot access your medical files without your direct encryption keys.
          </p>
          <button className="text-[11px] text-blue-600 font-bold underline">Request Data Export</button>
        </div>
      </div>
    </div>
  );

  const renderNotificationsView = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex items-center justify-between">
        <button onClick={() => setActiveView('main')} className="text-sm font-bold text-blue-600">← Back</button>
        <h2 className="text-lg font-bold">Notifications</h2>
        <div className="w-8" />
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
        {[
          { label: 'Push Notifications', sub: 'Instant mobile updates', enabled: true },
          { label: 'Email Reports', sub: 'Weekly health summaries', enabled: false },
          { label: 'Critical Alerts', sub: 'Immediate danger warnings', enabled: true },
          { label: 'Trend Analysis', sub: 'Monthly AI trend deep-dives', enabled: true },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between p-5 border-b last:border-b-0 border-gray-50">
            <div>
              <p className="font-bold text-gray-800">{item.label}</p>
              <p className="text-xs text-gray-400">{item.sub}</p>
            </div>
            <div className={`w-12 h-6 rounded-full relative transition-colors ${item.enabled ? 'bg-blue-600' : 'bg-gray-200'}`}>
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${item.enabled ? 'right-1' : 'left-1'}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCurrentView = () => {
    switch (activeView) {
      case 'alerts': return renderAlertsView();
      case 'security': return renderSecurityView();
      case 'notifications': return renderNotificationsView();
      default: return renderMainView();
    }
  };

  return (
    <div className="pb-12 min-h-[60vh]">
      {renderCurrentView()}
      
      {activeView === 'main' && (
        <div className="mt-12 p-6 bg-white rounded-3xl border border-gray-100 text-center">
          <p className="text-xs text-gray-400 mb-2">MedScan AI Pro v2.0.1</p>
          <p className="text-[10px] text-gray-300 leading-relaxed">
            All medical data is private and secured with industry-standard RLS protocols.
            Consult a medical professional for official diagnosis.
          </p>
        </div>
      )}
    </div>
  );
};

export default Profile;
