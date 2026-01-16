
import React from 'react';
import { Shield, Activity, User, PlusCircle } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'dashboard' | 'profile' | 'upload';
  onTabChange: (tab: 'dashboard' | 'profile' | 'upload') => void;
  title: string;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange, title }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* iOS Style Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center max-w-2xl mx-auto">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">{title}</h1>
          <div className="bg-blue-100 p-2 rounded-full">
            <Shield size={20} className="text-blue-600" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 pt-6 pb-24 overflow-y-auto">
        {children}
      </main>

      {/* Persistent Mobile Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 glass-panel border-t border-gray-200 px-8 py-3 pb-6">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <button 
            onClick={() => onTabChange('dashboard')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'dashboard' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <Activity size={24} />
            <span className="text-[10px] font-medium">Dashboard</span>
          </button>
          
          <button 
            onClick={() => onTabChange('upload')}
            className={`flex flex-col items-center gap-1 -mt-8 bg-blue-600 p-4 rounded-full shadow-lg shadow-blue-200 transition-transform active:scale-95 ${activeTab === 'upload' ? 'ring-4 ring-blue-100' : ''}`}
          >
            <PlusCircle size={28} className="text-white" />
          </button>

          <button 
            onClick={() => onTabChange('profile')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <User size={24} />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Layout;
