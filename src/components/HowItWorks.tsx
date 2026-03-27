import React from 'react';
import { Upload, Cpu, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const steps = [
  {
    icon: <Upload className="w-6 h-6" />,
    title: "Upload / Paste Link",
    description: "Provide the media you want to verify."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "AI Analysis Engine",
    description: "Our models dissect the file at the pixel/wave level."
  },
  {
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "Get Authenticity Score",
    description: "Receive a detailed breakdown of the AI probability."
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 relative z-10 bg-black/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Three simple steps to uncover the truth.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-start gap-8 md:gap-0 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-purple-500/20 via-blue-500/50 to-cyan-500/20 z-0"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex-1 flex flex-col items-center text-center relative z-10"
            >
              <div className="w-24 h-24 rounded-full glass-panel flex items-center justify-center mb-6 relative group">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="text-white relative z-10">
                  {step.icon}
                </div>
                <div className="absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-xs font-bold border-2 border-[#0A0A0F]">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm max-w-[250px]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
