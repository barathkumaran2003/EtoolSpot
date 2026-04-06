import { useState, useCallback, useRef } from 'react';
import { useLocation } from 'wouter';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, Image as ImageIcon, Video, Mic, Type, Loader2, CheckCircle2 } from 'lucide-react';
import { useDocuments } from '@/hooks/use-documents';
import { extractFromImage, extractFromPdf, simulateAudioVideoExtraction, structureText } from '@/lib/extractor';
import { SourceType } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { pageTransitionVariants, itemVariants } from './dashboard';

function UploadCloudIcon({ className }: { className?: string }) {
  return <UploadCloud className={className} />;
}

export default function Upload() {
  const [, setLocation] = useLocation();
  const { createDocument } = useDocuments();
  
  const [activeTab, setActiveTab] = useState<'file' | 'dictate' | 'manual'>('file');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [manualText, setManualText] = useState('');
  
  // Dictation state
  const [isDictating, setIsDictating] = useState(false);
  const recognitionRef = useRef<any>(null);

  const processFile = async (file: File, type: SourceType) => {
    setIsProcessing(true);
    setProgress(0);
    setStatusText(`Initializing extractor for ${file.name}...`);
    
    try {
      let rawText = '';
      
      if (type === 'image') {
        setStatusText('Running OCR on image...');
        rawText = await extractFromImage(file, p => setProgress(p * 100));
      } else if (type === 'pdf') {
        setStatusText('Extracting text from PDF...');
        rawText = await extractFromPdf(file, p => setProgress(p * 100));
      } else {
        setStatusText('Processing media file...');
        rawText = await simulateAudioVideoExtraction(file, p => setProgress(p * 100));
      }

      setStatusText('Structuring document content...');
      setProgress(100);
      
      const structuredContent = structureText(rawText);
      const title = file.name.split('.')[0] || 'Untitled Document';
      
      const doc = createDocument(title, type, rawText, structuredContent);
      
      setTimeout(() => {
        setLocation(`/editor/${doc.id}`);
      }, 800);

    } catch (error) {
      console.error(error);
      setStatusText('Extraction failed. Please try a different file.');
      setIsProcessing(false);
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    let type: SourceType = 'manual';
    if (file.type.startsWith('image/')) type = 'image';
    else if (file.type === 'application/pdf') type = 'pdf';
    else if (file.type.startsWith('audio/')) type = 'audio';
    else if (file.type.startsWith('video/')) type = 'video';
    
    processFile(file, type);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    maxFiles: 1,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp'],
      'application/pdf': ['.pdf'],
      'audio/*': ['.mp3', '.wav', '.m4a'],
      'video/*': ['.mp4', '.mov']
    }
  });

  const handleManualSubmit = () => {
    if (!manualText.trim()) return;
    setIsProcessing(true);
    setStatusText('Structuring text...');
    
    setTimeout(() => {
      const structuredContent = structureText(manualText);
      const title = manualText.split('\n')[0].substring(0, 30) || 'Manual Entry';
      const doc = createDocument(title, 'manual', manualText, structuredContent);
      setLocation(`/editor/${doc.id}`);
    }, 800);
  };

  const toggleDictation = () => {
    if (isDictating) {
      recognitionRef.current?.stop();
      setIsDictating(false);
      return;
    }

    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser. Please use Chrome.');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    
    recognition.onresult = (event: any) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript + '\n';
        }
      }
      if (finalTranscript) {
        setManualText(prev => prev + finalTranscript);
      }
    };

    recognition.onerror = (event: any) => {
      console.error(event.error);
      setIsDictating(false);
    };

    recognition.onend = () => {
      setIsDictating(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsDictating(true);
  };

  return (
    <motion.div 
      variants={pageTransitionVariants} 
      initial="hidden" 
      animate="visible" 
      exit="exit" 
      className="max-w-4xl mx-auto space-y-10"
    >
      <motion.div variants={itemVariants} className="text-center pt-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Extract Content</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Upload a file, dictate, or paste text to generate a perfectly structured document.</p>
      </motion.div>

      <motion.div variants={itemVariants} className="flex justify-center">
        <div className="flex p-1.5 bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-full shadow-lg">
          {[
            { id: 'file', label: 'File Upload', icon: UploadCloudIcon },
            { id: 'dictate', label: 'Live Dictation', icon: Mic },
            { id: 'manual', label: 'Manual Entry', icon: Type },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'text-white' 
                  : 'text-muted-foreground hover:text-white'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTabUpload"
                  className="absolute inset-0 bg-primary/20 rounded-full border border-primary/30 shadow-[0_0_15px_rgba(124,92,252,0.2)]"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <tab.icon className={`w-4 h-4 relative z-10 ${activeTab === tab.id ? 'text-primary' : ''}`} />
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="glass rounded-[32px] p-8 md:p-12 min-h-[500px] flex flex-col relative overflow-hidden">
        <AnimatePresence mode="wait">
          {isProcessing ? (
            <motion.div 
              key="processing"
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 z-20"
            >
              <div className="w-24 h-24 relative mb-8">
                <svg className="w-full h-full text-white/10 drop-shadow-[0_0_15px_rgba(124,92,252,0.3)]" viewBox="0 0 100 100">
                  <circle className="stroke-current" cx="50" cy="50" r="44" strokeWidth="8" fill="none" />
                  <motion.circle 
                    className="stroke-primary" 
                    cx="50" cy="50" r="44" strokeWidth="8" fill="none"
                    strokeDasharray="276.46"
                    strokeDashoffset={276.46 - (276.46 * progress) / 100}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                    style={{ transition: "stroke-dashoffset 0.2s ease" }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xl font-bold font-mono">
                  {Math.round(progress)}%
                </div>
              </div>
              <motion.h3 
                key={statusText}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold mb-3 tracking-tight"
              >
                {statusText}
              </motion.h3>
              <p className="text-muted-foreground font-medium animate-pulse">Refining output...</p>
            </motion.div>
          ) : activeTab === 'file' ? (
            <motion.div 
              key="file"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 flex flex-col"
            >
              <div 
                {...getRootProps()} 
                className={`
                  flex-1 border-2 border-dashed rounded-[24px] flex flex-col items-center justify-center p-12 transition-all duration-300 cursor-pointer group
                  ${isDragActive ? 'border-primary bg-primary/5 shadow-[0_0_30px_rgba(124,92,252,0.15)] scale-[0.99]' : 'border-white/10 hover:border-primary/50 hover:bg-white/[0.02]'}
                `}
              >
                <input {...getInputProps()} />
                <motion.div 
                  animate={isDragActive ? { y: [0, -10, 0] } : { y: 0 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  className="w-24 h-24 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full flex items-center justify-center mb-8 shadow-inner"
                >
                  <UploadCloudIcon className="w-12 h-12 text-primary" />
                </motion.div>
                <h3 className="text-3xl font-bold mb-3 tracking-tight">
                  {isDragActive ? "Drop to extract" : "Drag & Drop File"}
                </h3>
                <p className="text-muted-foreground text-center max-w-sm mb-10 text-lg">
                  or click to browse from your computer
                </p>
                
                <div className="flex flex-wrap justify-center gap-3">
                  <Badge icon={ImageIcon} text="Images" color="text-blue-400" />
                  <Badge icon={File} text="PDFs" color="text-rose-400" />
                  <Badge icon={Video} text="Media" color="text-amber-400" />
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'dictate' ? (
            <motion.div 
              key="dictate"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 flex flex-col h-full"
            >
              <div className="flex justify-between items-center mb-6">
                <p className="text-muted-foreground text-lg">Speak clearly into your microphone.</p>
                <button 
                  onClick={toggleDictation}
                  className={`
                    px-8 py-3.5 rounded-full font-bold flex items-center gap-3 transition-all duration-300 shadow-lg
                    ${isDictating 
                      ? 'bg-destructive/20 text-destructive hover:bg-destructive/30 border border-destructive/30 shadow-[0_0_20px_rgba(248,113,113,0.3)]' 
                      : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_8px_20px_-8px_rgba(124,92,252,0.6)]'}
                  `}
                >
                  {isDictating ? (
                    <><span className="w-2.5 h-2.5 rounded-full bg-destructive animate-pulse" /> Stop Recording</>
                  ) : (
                    <><Mic className="w-5 h-5" /> Start Dictation</>
                  )}
                </button>
              </div>
              <div className="flex-1 bg-white/[0.02] border border-white/10 rounded-[20px] p-8 focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-transparent transition-all relative group">
                <textarea 
                  value={manualText}
                  onChange={(e) => setManualText(e.target.value)}
                  placeholder="Your speech will appear here..."
                  className="w-full h-full bg-transparent resize-none focus:outline-none text-lg leading-relaxed placeholder:text-white/20"
                />
              </div>
              <div className="mt-6 flex justify-end">
                <button 
                  onClick={handleManualSubmit}
                  disabled={!manualText.trim() || isDictating}
                  className="bg-white hover:bg-gray-100 text-black px-10 py-4 rounded-full font-bold shadow-xl disabled:opacity-50 transition-all hover:-translate-y-1"
                >
                  Generate Document
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="manual"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 flex flex-col h-full"
            >
              <div className="flex-1 bg-white/[0.02] border border-white/10 rounded-[20px] p-8 focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-transparent transition-all relative">
                <textarea 
                  value={manualText}
                  onChange={(e) => setManualText(e.target.value)}
                  placeholder="Paste or type your raw text here. We'll automatically structure it into headings and paragraphs."
                  className="w-full h-full bg-transparent resize-none focus:outline-none text-lg leading-relaxed placeholder:text-white/20 font-sans"
                />
              </div>
              <div className="mt-6 flex justify-end">
                <button 
                  onClick={handleManualSubmit}
                  disabled={!manualText.trim()}
                  className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-bold shadow-[0_8px_20px_-8px_rgba(124,92,252,0.6)] disabled:opacity-50 transition-all hover:-translate-y-1"
                >
                  Structure & Format
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function Badge({ icon: Icon, text, color }: { icon: any, text: string, color: string }) {
  return (
    <div className="flex items-center gap-2 bg-white/[0.04] border border-white/10 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
      <div className={`w-2 h-2 rounded-full ${color.replace('text-', 'bg-')}`} />
      <span className="text-foreground">{text}</span>
    </div>
  );
}
