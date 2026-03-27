import React from 'react';
import { motion } from 'motion/react';
import { FileImage, FileVideo, FileAudio, CheckCircle, AlertTriangle, Clock } from 'lucide-react';

interface ScanHistoryProps {
  showToast?: (msg: string) => void;
}

export const ScanHistory: React.FC<ScanHistoryProps> = ({ showToast }) => {
  const history = [
    { id: 1, type: 'image', name: 'profile_pic_v2.jpg', date: '2 hours ago', status: 'Real', confidence: 98, icon: FileImage },
    { id: 2, type: 'video', name: 'deepfake_test.mp4', date: 'Yesterday', status: 'AI Generated', confidence: 92, icon: FileVideo },
    { id: 3, type: 'audio', name: 'voice_note_01.wav', date: '3 days ago', status: 'Uncertain', confidence: 55, icon: FileAudio },
    { id: 4, type: 'image', name: 'landscape_generated.png', date: '1 week ago', status: 'AI Generated', confidence: 99, icon: FileImage },
  ];

  const handleView = (name: string) => {
    if (showToast) {
      showToast(`Viewing details for ${name}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold text-white mb-6">Recent Scans</h2>
        <div className="space-y-4">
          {history.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  item.type === 'image' ? 'bg-blue-500/20 text-blue-400' :
                  item.type === 'video' ? 'bg-purple-500/20 text-purple-400' :
                  'bg-green-500/20 text-green-400'
                }`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-medium text-sm">{item.name}</h3>
                  <div className="flex items-center gap-2 text-gray-400 text-xs mt-1">
                    <Clock className="w-3 h-3" />
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-right hidden sm:block">
                  <div className={`text-sm font-medium flex items-center gap-1.5 justify-end ${
                    item.status === 'Real' ? 'text-green-400' :
                    item.status === 'AI Generated' ? 'text-red-400' :
                    'text-yellow-400'
                  }`}>
                    {item.status === 'Real' && <CheckCircle className="w-4 h-4" />}
                    {item.status === 'AI Generated' && <AlertTriangle className="w-4 h-4" />}
                    {item.status === 'Uncertain' && <AlertTriangle className="w-4 h-4" />}
                    {item.status}
                  </div>
                  <div className="text-gray-400 text-xs mt-1">
                    {item.confidence}% Confidence
                  </div>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleView(item.name);
                  }}
                  className="px-4 py-2 rounded-lg bg-white/5 text-white text-sm hover:bg-white/10 transition-colors"
                >
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
