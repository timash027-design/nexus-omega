import { useEffect, useState, useCallback } from 'react';
import { Mic, MicOff, MessageSquareText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function VoiceCommandLayer() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState('');
  const navigate = useNavigate();

  const handleCommand = useCallback((cmd: string) => {
    const cleanCmd = cmd.toLowerCase();
    console.log('Voice Command Received:', cleanCmd);

    if (cleanCmd.includes('nexus') || cleanCmd.includes('system')) {
       if (cleanCmd.includes('security') || cleanCmd.includes('log')) {
          setFeedback('ACCESSING_SECURITY_ENCLAVE');
          setTimeout(() => navigate('/security'), 1000);
       } else if (cleanCmd.includes('dashboard') || cleanCmd.includes('home')) {
          setFeedback('RETURNING_TO_DASHBOARD');
          setTimeout(() => navigate('/'), 1000);
       } else if (cleanCmd.includes('diagnostic')) {
          setFeedback('INITIATING_CORE_DIAGNOSTICS');
          setTimeout(() => navigate('/diagnostics'), 1000);
       } else if (cleanCmd.includes('infrastructure')) {
          setFeedback('LOADING_INFRASTRUCTURE_MESH');
          setTimeout(() => navigate('/infrastructure'), 1000);
       } else if (cleanCmd.includes('research')) {
          setFeedback('OPENING_RESEARCH_ARCHITECT');
          setTimeout(() => navigate('/research-architect'), 1000);
       } else {
          setFeedback('COMMAND_NOT_RECOGNIZED');
       }
       
       setTimeout(() => setFeedback(''), 3000);
    }
  }, [navigate]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    
    recognition.onresult = (event: any) => {
      const current = event.resultIndex;
      const resultTranscript = event.results[current][0].transcript;
      setTranscript(resultTranscript);
      
      if (event.results[current].isFinal) {
        handleCommand(resultTranscript);
      }
    };

    if (isListening) {
      recognition.start();
    }

    return () => recognition.stop();
  }, [isListening, handleCommand]);

  return (
    <div className="fixed bottom-24 right-8 z-[1000] flex flex-col items-end gap-3 pointer-events-none">
      <AnimatePresence>
        {feedback && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-black/80 border border-[#00f0ff]/50 px-4 py-2 rounded-lg text-[#00f0ff] font-mono text-[10px] tracking-widest glow-text shadow-[0_0_20px_rgba(0,240,255,0.3)]"
          >
            {feedback}
          </motion.div>
        )}
        
        {transcript && isListening && (
           <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-[#00f0ff]/10 text-[#00f0ff]/70 text-[9px] font-mono px-3 py-1 rounded border border-[#00f0ff]/20 italic"
          >
            "{transcript}"
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsListening(!isListening)}
        className={`pointer-events-auto p-4 rounded-full border transition-all duration-500 shadow-2xl relative group ${
          isListening 
            ? 'bg-[#ff0044]/20 border-[#ff0044] text-[#ff0044] shadow-[0_0_30px_rgba(255,0,68,0.4)]' 
            : 'bg-[#00f0ff]/10 border-[#00f0ff]/20 text-[#00f0ff] hover:border-[#00f0ff]/50'
        }`}
      >
        {isListening ? <MessageSquareText className="animate-pulse" /> : <Mic size={24} />}
        
        {/* Visual Ping when listening */}
        {isListening && (
          <div className="absolute inset-0 rounded-full border border-[#ff0044] animate-ping opacity-50" />
        )}
        
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 border border-white/10 px-2 py-1 rounded text-[8px] font-black uppercase whitespace-nowrap tracking-widest text-[#00f0ff]">
          Voice_Control: {isListening ? 'Active' : 'Standby'}
        </div>
      </button>
    </div>
  );
}
