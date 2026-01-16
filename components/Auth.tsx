
import React, { useState } from 'react';
import { Mail, Lock, Shield, ArrowRight } from 'lucide-react';

interface AuthProps {
  onSignIn: (email: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onSignIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) onSignIn(email);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="bg-blue-600 p-4 rounded-3xl shadow-xl shadow-blue-200 inline-block">
            <Shield size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">MedScan AI</h1>
          <p className="text-gray-500 text-sm">Your private lab analysis laboratory.</p>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
          <button 
            onClick={() => onSignIn('guest@medscan.ai')}
            className="w-full flex items-center justify-center gap-3 bg-white border border-gray-200 py-4 rounded-2xl font-semibold text-gray-700 hover:bg-gray-50 transition-all active:scale-[0.98]"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            Sign in with Google
          </button>

          <div className="relative flex items-center gap-4 py-2">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">OR</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="email" 
                placeholder="Medical Email"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-100 transition-all text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="password" 
                placeholder="Access Key"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-100 transition-all text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button 
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all active:scale-[0.98]"
            >
              Unlock Dashboard
              <ArrowRight size={18} />
            </button>
          </form>
        </div>

        <p className="text-[10px] text-gray-400 text-center px-8 leading-relaxed">
          This is a simulated secure environment. No medical data leaves your device except for AI analysis.
        </p>
      </div>
    </div>
  );
};

export default Auth;
