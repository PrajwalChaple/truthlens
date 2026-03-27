import React from 'react';
import { ScanFace, Image as ImageIcon, AudioWaveform, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: <ScanFace className="w-6 h-6 text-purple-400" />,
    title: "Deepfake Detection",
    description: "Advanced facial mapping to detect synthetic manipulations and face swaps with high accuracy."
  },
  {
    icon: <ImageIcon className="w-6 h-6 text-blue-400" />,
    title: "Image Authenticity",
    description: "Analyzes pixel-level noise patterns and metadata to identify GAN-generated or edited images."
  },
  {
    icon: <AudioWaveform className="w-6 h-6 text-cyan-400" />,
    title: "Audio Verification",
    description: "Detects AI voice cloning and synthetic speech by analyzing frequency anomalies and breath patterns."
  },
  {
    icon: <Zap className="w-6 h-6 text-violet-400" />,
    title: "Real-Time Analysis",
    description: "Lightning-fast processing engine delivers comprehensive results in seconds, not minutes."
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Unmatched Detection Capabilities</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Our proprietary neural networks are trained on millions of real and synthetic media samples to spot what the human eye misses.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
