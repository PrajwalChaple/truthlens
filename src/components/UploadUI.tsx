import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UploadCloud, Link as LinkIcon, Image as ImageIcon, Video, Mic, CheckCircle, AlertTriangle, ShieldCheck, X, FileText } from 'lucide-react';
import { GoogleGenAI, Type } from '@google/genai';

type ScanState = 'idle' | 'selected' | 'scanning' | 'result' | 'error';

interface AnalysisResult {
  isAIGenerated: boolean;
  confidenceScore: number;
  reasoning: string;
  detectedAnomalies: string[];
  breakdown: {
    feature: string;
    score: number;
    description: string;
  }[];
}

export const UploadUI: React.FC = () => {
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [progress, setProgress] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelection(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelection = (selectedFile: File) => {
    // 5MB limit for inlineData API
    if (selectedFile.size > 5 * 1024 * 1024) {
      setErrorMsg("File is too large. Please upload a file smaller than 5MB for this demo.");
      setScanState('error');
      return;
    }
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setScanState('selected');
  };

  const handleUrlSubmit = () => {
    if (!inputValue) return;
    setPreviewUrl(inputValue);
    setScanState('selected');
  };

  const getMediaType = () => {
    if (file) {
      if (file.type.startsWith('image/')) return 'image';
      if (file.type.startsWith('video/')) return 'video';
      if (file.type.startsWith('audio/')) return 'audio';
      return 'unknown';
    }
    if (inputValue) {
      if (inputValue.match(/\.(jpeg|jpg|gif|png|webp)(\?.*)?$/i)) return 'image';
      if (inputValue.match(/\.(mp4|webm|ogg)(\?.*)?$/i)) return 'video';
      if (inputValue.match(/\.(mp3|wav|ogg)(\?.*)?$/i)) return 'audio';
      return 'url';
    }
    return 'unknown';
  };

  const analyzeMedia = async () => {
    if (!file && !inputValue) return;
    
    setScanState('scanning');
    setProgress(0);
    
    // Fake progress animation while API is calling
    const progressInterval = setInterval(() => {
      setProgress(p => (p < 90 ? p + Math.floor(Math.random() * 10) + 2 : p));
    }, 500);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
      const parts: any[] = [];

      if (file) {
        const base64 = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const res = reader.result as string;
            resolve(res.split(',')[1]);
          };
          reader.readAsDataURL(file);
        });
        parts.push({
          inlineData: {
            data: base64,
            mimeType: file.type
          }
        });
      } else if (inputValue) {
        try {
          const res = await fetch(inputValue);
          const blob = await res.blob();
          if (blob.type.startsWith('image/') || blob.type.startsWith('video/') || blob.type.startsWith('audio/')) {
            if (blob.size > 5 * 1024 * 1024) {
              throw new Error("Media at URL is too large (max 5MB).");
            }
            const base64 = await new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onloadend = () => {
                const result = reader.result as string;
                resolve(result.split(',')[1]);
              };
              reader.readAsDataURL(blob);
            });
            parts.push({
              inlineData: {
                data: base64,
                mimeType: blob.type
              }
            });
          } else {
            parts.push({ text: `Target Link to analyze: ${inputValue}` });
          }
        } catch (e) {
          console.warn("Could not fetch URL directly, passing as text.", e);
          parts.push({ text: `Target Link to analyze: ${inputValue}` });
        }
      }

      parts.push({ 
        text: `You are an advanced AI detection system (TruthLens AI). 
        Analyze the provided media file or the content at the provided link.
        Determine if the media is AI-generated or real.
        If you are not 100% sure, provide a probability percentage.
        
        Respond STRICTLY in JSON format matching the schema.
        - isAIGenerated: boolean (true if likely AI, false if likely real)
        - confidenceScore: number (0-100, where 100 is definitely AI, 0 is definitely real)
        - reasoning: string (A short paragraph explaining why you think it is AI or real)
        - detectedAnomalies: array of strings (list 2-4 specific anomalies found, e.g., "Unnatural Blinking", "Audio Glitch", "Perfect Symmetry". Empty if real.)
        - breakdown: array of 4 objects, each with 'feature' (string, e.g., "Facial Artifacts", "Lighting", "Audio Sync", "Background"), 'score' (number 0-100 indicating how anomalous/AI-like that specific feature is), and 'description' (string, 1 short sentence explaining the score).` 
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: { parts },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isAIGenerated: { type: Type.BOOLEAN },
              confidenceScore: { type: Type.INTEGER },
              reasoning: { type: Type.STRING },
              detectedAnomalies: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
              },
              breakdown: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    feature: { type: Type.STRING },
                    score: { type: Type.INTEGER },
                    description: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      });

      clearInterval(progressInterval);
      setProgress(100);
      
      const resultJson = JSON.parse(response.text || '{}') as AnalysisResult;
      setResult(resultJson);
      
      setTimeout(() => setScanState('result'), 600);

    } catch (err) {
      console.error(err);
      clearInterval(progressInterval);
      setErrorMsg("Failed to analyze media. Please try again or check your API key.");
      setScanState('error');
    }
  };

  const reset = () => {
    setScanState('idle');
    setProgress(0);
    setInputValue('');
    setFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setResult(null);
    setErrorMsg('');
  };

  return (
    <div className="w-full max-w-3xl relative z-10">
      <div className="glass-panel rounded-2xl p-1 overflow-hidden relative">
        {/* Animated gradient border effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-cyan-500/20 opacity-50 blur-xl"></div>
        
        <div className="relative bg-[#0A0A0F]/80 backdrop-blur-xl rounded-xl p-6 sm:p-8 border border-white/5">
          <AnimatePresence mode="wait">
            {scanState === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                {/* Drag & Drop Area */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept="image/*,video/*,audio/*"
                />
                <div 
                  className="dashed-border-animate rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/[0.02] transition-colors group"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <UploadCloud className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Drag & Drop Media</h3>
                  <p className="text-sm text-gray-400 mb-6">or click to browse files (Max 5MB)</p>
                  
                  <div className="flex gap-4 justify-center">
                    <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full">
                      <ImageIcon className="w-3 h-3" /> Image
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full">
                      <Video className="w-3 h-3" /> Video
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full">
                      <Mic className="w-3 h-3" /> Audio
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-px bg-white/10 flex-1"></div>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">OR</span>
                  <div className="h-px bg-white/10 flex-1"></div>
                </div>

                {/* Paste Link Input */}
                <div className="relative flex items-center">
                  <div className="absolute left-4 text-gray-400">
                    <LinkIcon className="w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Paste media link here..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-32 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all"
                  />
                  <button 
                    onClick={() => {
                      if(inputValue) handleUrlSubmit();
                    }}
                    disabled={!inputValue}
                    className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 rounded-lg font-medium transition-all shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                  >
                    Load
                  </button>
                </div>
              </motion.div>
            )}

            {scanState === 'selected' && (
              <motion.div
                key="selected"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="flex flex-col items-center justify-center"
              >
                <div className="w-full relative rounded-xl overflow-hidden bg-black/50 border border-white/10 mb-6 flex items-center justify-center min-h-[200px]">
                  <button 
                    onClick={reset}
                    className="absolute top-3 right-3 z-20 bg-black/60 hover:bg-red-500/80 p-2 rounded-full text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  
                  {getMediaType() === 'image' ? (
                    <img src={previewUrl!} alt="Preview" className="max-h-[300px] object-contain" />
                  ) : getMediaType() === 'video' ? (
                    <video src={previewUrl!} controls className="max-h-[300px] w-full" />
                  ) : getMediaType() === 'audio' ? (
                    <div className="p-8 w-full flex flex-col items-center">
                      <Mic className="w-16 h-16 text-cyan-400 mb-4" />
                      <audio src={previewUrl!} controls className="w-full" />
                    </div>
                  ) : (
                    <div className="p-8 flex flex-col items-center text-gray-400">
                      <LinkIcon className="w-16 h-16 mb-4" />
                      <p className="text-center break-all px-4">{file?.name || inputValue}</p>
                    </div>
                  )}
                </div>
                
                <button 
                  onClick={analyzeMedia}
                  className="w-full btn-glow bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-medium text-lg transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                >
                  Start AI Verification
                </button>
              </motion.div>
            )}

            {scanState === 'scanning' && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="py-12 flex flex-col items-center justify-center relative overflow-hidden rounded-xl"
              >
                <div className="scanning-line"></div>
                
                <div className="relative w-32 h-32 mb-8">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                    <motion.circle 
                      cx="50" cy="50" r="45" 
                      fill="none" 
                      stroke="url(#gradient)" 
                      strokeWidth="4"
                      strokeDasharray="283"
                      strokeDashoffset={283 - (283 * progress) / 100}
                      className="transition-all duration-300 ease-out"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="100%" stopColor="#06B6D4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                      {progress}%
                    </span>
                  </div>
                </div>
                
                <h3 className="text-xl font-medium text-white mb-2">Analyzing Media...</h3>
                <p className="text-sm text-gray-400">Running deep neural network verification</p>
                
                <div className="mt-8 flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-cyan-500 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </motion.div>
            )}

            {scanState === 'result' && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-6 flex flex-col items-center w-full"
              >
                <div className="flex flex-col md:flex-row gap-6 w-full mb-8">
                  {/* Left Column: Overall Score */}
                  <div className="flex-1 glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
                    <div className={`absolute inset-0 opacity-20 blur-3xl ${result.isAIGenerated ? 'bg-red-500' : 'bg-green-500'}`}></div>
                    
                    <div className="relative mb-4">
                      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                        <motion.circle 
                          cx="50" cy="50" r="45" 
                          fill="none" 
                          stroke={result.isAIGenerated ? "#EF4444" : "#10B981"} 
                          strokeWidth="8"
                          strokeDasharray="283"
                          strokeDashoffset={283 - (283 * result.confidenceScore) / 100}
                          className="transition-all duration-1000 ease-out"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className="text-3xl font-bold text-white">{result.confidenceScore}%</span>
                      </div>
                    </div>
                    
                    <h2 className={`text-2xl font-bold mb-2 ${result.isAIGenerated ? 'text-red-400' : 'text-green-400'}`}>
                      {result.isAIGenerated ? 'AI Generated' : 'Authentic Media'}
                    </h2>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className={`w-4 h-4 ${result.isAIGenerated ? 'text-red-400' : 'text-green-400'}`} />
                      <span className="text-gray-300 text-sm font-medium">
                        Confidence: {result.confidenceScore > 80 ? 'High' : result.confidenceScore > 50 ? 'Medium' : 'Low'}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Reasoning & Anomalies */}
                  <div className="flex-[2] flex flex-col gap-4">
                    <div className="glass-panel p-6 rounded-2xl h-full">
                      <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-purple-400" />
                        Analysis Summary
                      </h3>
                      <p className="text-sm text-gray-300 leading-relaxed mb-6">
                        {result.reasoning}
                      </p>
                      
                      {result.detectedAnomalies && result.detectedAnomalies.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Detected Anomalies</h4>
                          <div className="flex flex-wrap gap-2">
                            {result.detectedAnomalies.map((anomaly, idx) => (
                              <span key={idx} className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium flex items-center gap-1.5">
                                <AlertTriangle className="w-3 h-3" />
                                {anomaly}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Feature Breakdown Grid */}
                <div className="w-full mb-8">
                  <h3 className="text-lg font-bold text-white mb-4">Detailed Breakdown</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {result.breakdown.map((item, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-sm font-medium text-white">{item.feature}</span>
                          <span className={`text-xs font-bold px-2 py-1 rounded-md ${item.score > 70 ? 'bg-red-500/20 text-red-400' : item.score > 40 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                            {item.score}% Anomaly
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-black/50 rounded-full overflow-hidden mb-3">
                          <div 
                            className={`h-full rounded-full ${item.score > 70 ? 'bg-red-500' : item.score > 40 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                            style={{ width: `${item.score}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <button 
                  onClick={reset}
                  className="btn-glow bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl font-medium transition-all"
                >
                  Analyze Another File
                </button>
              </motion.div>
            )}

            {scanState === 'error' && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                  <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-xl font-medium text-white mb-2">Analysis Failed</h3>
                <p className="text-gray-400 mb-8 max-w-md">{errorMsg}</p>
                <button 
                  onClick={reset}
                  className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Try Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
