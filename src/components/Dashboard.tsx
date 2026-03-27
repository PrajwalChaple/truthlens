import React, { useState } from 'react';
import { UploadUI } from './UploadUI';
import { ScanHistory } from './ScanHistory';
import { ApiKeys } from './ApiKeys';
import { AccountSettings } from './AccountSettings';
import { LogOut, LayoutDashboard, History, Settings, User, Bell } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  onLogout: () => void;
  showToast: (msg: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onLogout, showToast }) => {
  const [activeTab, setActiveTab] = useState('analyze');

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row gap-8 pb-12">
      {/* Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="glass-panel rounded-2xl p-4 sticky top-28">
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
              U
            </div>
            <div>
              <h3 className="text-white font-medium text-sm">Demo User</h3>
              <p className="text-gray-400 text-xs">Pro Plan</p>
            </div>
          </div>

          <nav className="space-y-2">
            <button 
              onClick={() => handleTabClick('analyze')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${activeTab === 'analyze' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              New Analysis
            </button>
            <button 
              onClick={() => handleTabClick('history')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${activeTab === 'history' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <History className="w-4 h-4" />
              Scan History
            </button>
            <button 
              onClick={() => handleTabClick('api')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${activeTab === 'api' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <Settings className="w-4 h-4" />
              API Keys
            </button>
            <button 
              onClick={() => handleTabClick('account')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${activeTab === 'account' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <User className="w-4 h-4" />
              Account
            </button>
          </nav>

          <div className="mt-8 pt-8 border-t border-white/10">
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium text-red-400 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              {activeTab === 'analyze' && 'Dashboard'}
              {activeTab === 'history' && 'Scan History'}
              {activeTab === 'api' && 'API Management'}
              {activeTab === 'account' && 'Account Settings'}
            </h1>
            <p className="text-gray-400 text-sm">
              {activeTab === 'analyze' && 'Upload media to verify its authenticity.'}
              {activeTab === 'history' && 'View your past AI verification scans.'}
              {activeTab === 'api' && 'Manage your API keys for programmatic access.'}
              {activeTab === 'account' && 'Manage your personal information and billing.'}
            </p>
          </div>
          <button onClick={() => showToast('No new notifications')} className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
          </button>
        </div>

        {activeTab === 'analyze' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <UploadUI />
          </motion.div>
        )}
        {activeTab === 'history' && <ScanHistory showToast={showToast} />}
        {activeTab === 'api' && <ApiKeys showToast={showToast} />}
        {activeTab === 'account' && <AccountSettings showToast={showToast} />}
      </main>
    </div>
  );
};
