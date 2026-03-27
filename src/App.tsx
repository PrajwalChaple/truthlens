/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BackgroundParticles } from './components/BackgroundParticles';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { TrustSection } from './components/TrustSection';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { Dashboard } from './components/Dashboard';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authModalConfig, setAuthModalConfig] = useState<{isOpen: boolean, mode: 'signin'|'signup'}>({isOpen: false, mode: 'signin'});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFooterLink = (name: string) => {
    showToast(`${name} page is coming soon!`);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white font-sans selection:bg-purple-500/30">
      <BackgroundParticles />
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-24 left-1/2 z-[200] glass-panel bg-[#0A0A0F]/90 border border-purple-500/30 px-6 py-3 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.2)]"
          >
            <p className="text-sm font-medium text-white">{toastMsg}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal 
        isOpen={authModalConfig.isOpen} 
        defaultMode={authModalConfig.mode}
        onClose={() => setAuthModalConfig(prev => ({...prev, isOpen: false}))}
        onLogin={() => setIsLoggedIn(true)}
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              T
            </div>
            <span className="font-bold text-xl tracking-tight">TruthLens AI</span>
          </div>
          
          {!isLoggedIn && (
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
              <button onClick={() => scrollTo('features')} className="hover:text-white transition-colors">Features</button>
              <button onClick={() => scrollTo('how-it-works')} className="hover:text-white transition-colors">How it Works</button>
              <button onClick={() => showToast('API Documentation is available for Pro users.')} className="hover:text-white transition-colors">API</button>
            </div>
          )}

          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                Sign Out
              </button>
            ) : (
              <>
                <button 
                  onClick={() => setAuthModalConfig({isOpen: true, mode: 'signin'})}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors hidden sm:block"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => setAuthModalConfig({isOpen: true, mode: 'signup'})}
                  className="bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors border border-white/10"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {isLoggedIn ? (
        <Dashboard onLogout={() => setIsLoggedIn(false)} showToast={showToast} />
      ) : (
        <>
          {/* Hero Section */}
          <main className="relative pt-32 pb-16 md:pt-48 md:pb-32 px-6 z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-purple-500/30 text-xs font-medium text-purple-300 mb-8">
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
                TruthLens Engine v2.0 is Live
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
                See Beyond the <span className="text-gradient">Fake</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                Upload or paste any media and let our advanced neural networks reveal the truth behind it. Detect AI-generated images, deepfakes, and synthetic audio instantly.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <button 
                  onClick={() => setAuthModalConfig({isOpen: true, mode: 'signup'})}
                  className="w-full sm:w-auto btn-glow bg-[#0A0A0F] border border-white/10 text-white px-8 py-4 rounded-xl font-medium text-lg transition-all hover:border-purple-500/50"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Create Free Account
                  </span>
                </button>
                <button 
                  onClick={() => scrollTo('how-it-works')}
                  className="w-full sm:w-auto glass-panel hover:bg-white/10 text-white px-8 py-4 rounded-xl font-medium text-lg transition-all"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          </main>

          <Features />
          <HowItWorks />
          <TrustSection />
          <Footer onLinkClick={handleFooterLink} />
        </>
      )}
    </div>
  );
}
