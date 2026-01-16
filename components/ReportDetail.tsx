
import React, { useState } from 'react';
import { LabReport, RiskLevel } from '../types';
import { ArrowLeft, Brain, Stethoscope, ClipboardList, Info, AlertTriangle, Bell } from 'lucide-react';

interface ReportDetailProps {
  report: LabReport;
  onBack: () => void;
}

const ReportDetail: React.FC<ReportDetailProps> = ({ report, onBack }) => {
  const [activeTab, setActiveTab] = useState<'results' | 'summary' | 'notes'>('summary');

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case 'high': return 'bg-red-50 text-red-700 border-red-100';
      case 'medium': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'low': return 'bg-blue-50 text-blue-700 border-blue-100';
      default: return 'bg-green-50 text-green-700 border-green-100';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">Back to Dashboard</span>
      </button>

      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Lab Analysis
        </h2>
        <p className="text-gray-500 text-sm">
          {new Date(report.created_at).toLocaleDateString(undefined, { dateStyle: 'full' })}
        </p>
      </div>

      <div className="flex bg-gray-100 p-1 rounded-xl">
        {(['summary', 'results', 'notes'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg capitalize transition-all ${
              activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'summary' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {report.triggered_alerts && report.triggered_alerts.length > 0 && (
            <div className="bg-red-50 border border-red-100 rounded-3xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-red-600">
                <Bell size={20} />
                <h3 className="font-bold">Custom Threshold Alerts</h3>
              </div>
              <ul className="space-y-2">
                {report.triggered_alerts.map((alert, i) => (
                  <li key={i} className="text-sm text-red-800 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                    {alert}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-blue-600">
              <Brain size={20} />
              <h3 className="font-bold">AI Insight</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-sm italic">
              "{report.ai_summary || "Processing summary..."}"
            </p>
          </div>

          <div className="bg-blue-50 rounded-3xl p-6 border border-blue-100">
            <div className="flex items-center gap-2 text-blue-700 mb-4">
              <Stethoscope size={20} />
              <h3 className="font-bold">Doctor's Suggestions</h3>
            </div>
            <ul className="space-y-3">
              {report.suggestions?.map((s, i) => (
                <li key={i} className="flex gap-3 text-sm text-blue-800">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  {s}
                </li>
              )) || <li className="text-sm text-blue-600 italic">No suggestions available</li>}
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'results' && (
        <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {report.results?.map((res, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-gray-900">{res.test_name}</h4>
                <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${getRiskColor(res.risk_level)}`}>
                  {res.risk_level} Risk
                </div>
              </div>
              <div className="flex items-end gap-1 mb-3">
                <span className="text-2xl font-bold text-slate-800">{res.value}</span>
                <span className="text-gray-400 text-sm mb-1">{res.unit}</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg text-xs">
                <Info size={14} className="text-gray-400" />
                <span className="text-gray-500 font-medium">Ref Range: {res.reference_range}</span>
              </div>
              <p className="text-gray-600 text-xs mt-3 leading-relaxed">
                {res.interpretation}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <ClipboardList size={18} className="text-gray-400" />
              Your Private Notes
            </h3>
            <textarea 
              className="w-full min-h-[150px] p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-100 text-sm resize-none"
              placeholder="Add personal context (e.g., how you felt on this day)..."
              defaultValue={report.notes}
            />
            <button className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl font-bold active:scale-95 transition-transform">
              Save Notes
            </button>
          </div>
          <div className="flex gap-2 p-4 bg-amber-50 rounded-2xl border border-amber-100 text-amber-800 text-xs leading-relaxed">
            <AlertTriangle size={24} className="shrink-0" />
            <p>Notes are private and encrypted. Only you can view this information. Never use this app as a primary diagnostic tool.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportDetail;
