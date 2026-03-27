import React from 'react';
import { Shield, Lock, Activity } from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <section className="py-20 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6">Trusted by Researchers & Journalists Worldwide</h2>
            <p className="text-gray-400 mb-8">
              In an era of synthetic media, TruthLens AI provides the definitive layer of trust. Our models are continuously updated to detect the latest generative AI techniques.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-full text-sm">
                <Shield className="w-4 h-4 text-purple-400" />
                <span>AI Powered</span>
              </div>
              <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-full text-sm">
                <Lock className="w-4 h-4 text-blue-400" />
                <span>Secure Analysis</span>
              </div>
              <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-full text-sm">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>99.8% Uptime</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center md:justify-end">
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-6 rounded-2xl text-center">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-2">1M+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Files Analyzed</div>
              </div>
              <div className="glass-panel p-6 rounded-2xl text-center">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">99%</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Accuracy Rate</div>
              </div>
              <div className="glass-panel p-6 rounded-2xl text-center col-span-2">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">&lt; 2s</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Average Processing Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
