import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Key, Copy, Check, Plus, Eye, EyeOff, Trash2 } from 'lucide-react';

interface ApiKeysProps {
  showToast?: (msg: string) => void;
}

export const ApiKeys: React.FC<ApiKeysProps> = ({ showToast }) => {
  const [copied, setCopied] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const apiKey = "tl_live_9a8b7c6d5e4f3g2h1i0j";

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    if (showToast) showToast('API Key copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = () => {
    if (showToast) showToast('API Key deleted successfully.');
  };

  const handleCreate = () => {
    if (showToast) showToast('New API Key generated.');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="glass-panel p-6 rounded-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="hidden sm:block">
            <h2 className="text-xl font-bold text-white mb-1">API Keys</h2>
            <p className="text-gray-400 text-sm">Manage your API keys for programmatic access.</p>
          </div>
          <button 
            onClick={handleCreate}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium hover:opacity-90 transition-opacity sm:ml-auto"
          >
            <Plus className="w-4 h-4" />
            Create New Key
          </button>
        </div>

        <div className="space-y-4">
          <div className="p-5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Key className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-white font-medium text-sm">Production Key</h3>
                  <p className="text-gray-400 text-xs mt-0.5">Created on Mar 15, 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">
                  Active
                </span>
                <button 
                  onClick={handleDelete}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="flex-1 relative w-full">
                <input
                  type={showKey ? "text" : "password"}
                  value={apiKey}
                  readOnly
                  className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-4 pr-10 text-sm text-gray-300 font-mono focus:outline-none"
                />
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors w-full sm:w-auto"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
