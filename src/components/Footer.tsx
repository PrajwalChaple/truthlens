import React from 'react';
import { Twitter, Github, Linkedin } from 'lucide-react';

export const Footer: React.FC<{ onLinkClick?: (name: string) => void }> = ({ onLinkClick }) => {
  const handleClick = (e: React.MouseEvent, name: string) => {
    e.preventDefault();
    if (onLinkClick) onLinkClick(name);
  };

  return (
    <footer className="py-12 border-t border-white/5 relative z-10 bg-[#0A0A0F]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-bold text-white">
            T
          </div>
          <span className="font-bold text-xl tracking-tight">TruthLens AI</span>
        </div>
        
        <div className="flex gap-8 text-sm text-gray-400">
          <a href="#" onClick={(e) => handleClick(e, 'About')} className="hover:text-white transition-colors">About</a>
          <a href="#" onClick={(e) => handleClick(e, 'API')} className="hover:text-white transition-colors">API</a>
          <a href="#" onClick={(e) => handleClick(e, 'Privacy Policy')} className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" onClick={(e) => handleClick(e, 'Contact')} className="hover:text-white transition-colors">Contact</a>
        </div>
        
        <div className="flex gap-4">
          <a href="#" onClick={(e) => handleClick(e, 'Twitter')} className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="#" onClick={(e) => handleClick(e, 'Github')} className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <Github className="w-4 h-4" />
          </a>
          <a href="#" onClick={(e) => handleClick(e, 'LinkedIn')} className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
      <div className="text-center mt-12 text-xs text-gray-600">
        &copy; {new Date().getFullYear()} TruthLens AI. All rights reserved.
      </div>
    </footer>
  );
};
