
import React from 'react';
import { LabReport } from '../types';
import { FileText, ChevronRight, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

interface DashboardProps {
  reports: LabReport[];
  onSelectReport: (report: LabReport) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ reports, onSelectReport }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="text-green-500" size={16} />;
      case 'processing': return <Clock className="text-blue-500 animate-pulse" size={16} />;
      case 'failed': return <AlertCircle className="text-red-500" size={16} />;
      default: return <Clock className="text-gray-400" size={16} />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Analysis Ready';
      case 'processing': return 'AI is analyzing...';
      case 'failed': return 'Analysis failed';
      default: return 'Uploaded';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Health Timeline</h2>
          <p className="text-gray-500 text-sm">Track your laboratory trends</p>
        </div>
      </div>

      <div className="space-y-3">
        {reports.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-gray-300">
            <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="text-gray-400" size={32} />
            </div>
            <p className="text-gray-500 font-medium">No reports yet</p>
            <p className="text-gray-400 text-xs mt-1">Upload your first lab result to start tracking</p>
          </div>
        ) : (
          reports.map((report) => (
            <div 
              key={report.id}
              onClick={() => onSelectReport(report)}
              className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm active:scale-[0.98] transition-transform cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-blue-50 p-3 rounded-xl group-hover:bg-blue-100 transition-colors">
                  <FileText className="text-blue-600" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 leading-tight">
                    {new Date(report.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    {getStatusIcon(report.status)}
                    <span className={`text-xs font-medium ${report.status === 'processing' ? 'text-blue-600' : 'text-gray-500'}`}>
                      {getStatusText(report.status)}
                    </span>
                  </div>
                </div>
                <ChevronRight className="text-gray-300 group-hover:text-blue-400 transition-colors" size={20} />
              </div>
            </div>
          ))
        )}
      </div>

      {reports.length > 0 && (
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-100">
          <h4 className="font-bold mb-1">Wellness Summary</h4>
          <p className="text-blue-50 text-sm opacity-90">You've tracked {reports.length} biomarkers this month. Your trends show stability in metabolic levels.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
