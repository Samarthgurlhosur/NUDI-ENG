"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X, Heart, AlertCircle, RefreshCw, Mic, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Button, cn } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useCurrentUserStore as useStore } from '@/store/useStore';
import { Question } from '@/data/curriculum';
import { analyzeSpeech, SpeechAnalysisResult } from '@/utils/speechAnalysis';

export default function SessionPage() {
  const router = useRouter();
  const { todaySession, recordAnswer, completeSession, addXP, stats, generateDailySession } = useStore();
  const [mounted, setMounted] = useState(false);

  const [queue, setQueue] = useState<Question[]>([]);
  const [originalLength, setOriginalLength] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [isFinished, setIsFinished] = useState(false);

  // Speech Recognition States
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [analysisResult, setAnalysisResult] = useState<SpeechAnalysisResult | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setMounted(true);
    if (!todaySession) {
      generateDailySession();
    }
    
    // Initialize Web Speech API
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            currentTranscript += event.results[i][0].transcript;
          }
          setTranscript(currentTranscript);
        };

        recognitionRef.current.onend = () => {
          setIsRecording(false);
        };
      }
    }
  }, [todaySession, generateDailySession]);

  useEffect(() => {
    if (todaySession && queue.length === 0 && !isFinished && currentIndex === 0) {
      setQueue(todaySession);
      setOriginalLength(todaySession.length);
    }
  }, [todaySession, queue.length, isFinished, currentIndex]);

  const currentQ = queue[currentIndex];
  const progress = originalLength > 0 ? Math.min(99, (currentIndex / originalLength) * 100) : 0;

  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);

  // Cleanup effect when moving to next question
  useEffect(() => {
    setTranscript('');
    setAnalysisResult(null);
    setSelectedOption(null);
    setStatus('idle');
    if (currentQ?.options) {
      setShuffledOptions([...currentQ.options].sort(() => 0.5 - Math.random()));
    } else {
      setShuffledOptions([]);
    }
  }, [currentIndex, currentQ]);


  const startRecording = () => {
    setTranscript('');
    if (recognitionRef.current) {
      recognitionRef.current.start();
      setIsRecording(true);
    } else {
      alert("Speech Recognition is not supported in this browser.");
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSpeechSubmit = () => {
    if (!currentQ || !transcript) return;
    
    const analysis = analyzeSpeech(currentQ.correctAnswer, transcript);
    setAnalysisResult(analysis);
    
    const isPass = analysis.accuracy >= 70;
    recordAnswer(currentQ.id, isPass);

    if (isPass) {
      setStatus('correct');
      addXP(15); // Bonus XP for speaking
    } else {
      setStatus('incorrect');
      setQueue(prev => [...prev, currentQ]);
    }
  };

  const handleCheck = () => {
    if (!selectedOption || !currentQ) return;
    
    const isCorrect = selectedOption === currentQ.correctAnswer;
    recordAnswer(currentQ.id, isCorrect);

    if (isCorrect) {
      setStatus('correct');
      addXP(10);
    } else {
      setStatus('incorrect');
      setQueue(prev => [...prev, currentQ]);
    }
  };

  const handleContinue = () => {
    if (currentIndex < queue.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      completeSession();
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#58cc02', '#1cb0f6', '#ffc800', '#ff4b4b']
      });
    }
  };

  if (!mounted || !currentQ) return null;

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 space-y-8 text-center">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-8xl">
          🏆
        </motion.div>
        <div>
          <h2 className="text-3xl font-extrabold text-[var(--color-warning)] mb-2">Session Complete!</h2>
          <p className="text-gray-500 font-bold mb-4">You reviewed old mistakes and learned new topics.</p>
          <div className="bg-yellow-100 p-4 rounded-2xl border-2 border-yellow-200 font-bold text-yellow-600 mb-8 inline-block">
            + {originalLength * 10} XP
          </div>
        </div>
        <Link href="/dashboard" className="w-full max-w-sm">
          <Button fullWidth size="lg">Return to Journey</Button>
        </Link>
      </div>
    );
  }

  const isSpeaking = currentQ.type === 'speaking';

  return (
    <div className="flex flex-col h-[100dvh] bg-white absolute inset-0 z-50 px-4">
      {/* Header */}
      <div className="flex items-center space-x-4 py-4 max-w-3xl mx-auto w-full">
        <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 transition-colors">
          <X size={28} strokeWidth={2.5} />
        </Link>
        <ProgressBar progress={progress} className="flex-1" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full pt-4 pb-32 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-extrabold text-gray-800">
            {isSpeaking ? 'Speak this aloud' : (currentQ.type === 'grammar' ? 'Grammar Practice' : 'Translate this sentence')}
          </h1>
          {currentIndex >= originalLength && (
             <span className="text-xs font-bold text-orange-500 bg-orange-100 px-3 py-1 rounded-full flex items-center">
               <RefreshCw size={12} className="mr-1" /> Reviewing Mistake
             </span>
          )}
        </div>
        
        <div className="flex items-center space-x-4 mb-8">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl border-2 border-green-200 shrink-0">
            🦉
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 relative w-full flex items-center justify-between">
            <div>
              <span className="text-base sm:text-lg font-medium text-gray-800">{currentQ.prompt}</span>
              {isSpeaking && <div className="text-sm font-bold text-gray-500 mt-2 block">{currentQ.correctAnswer}</div>}
            </div>
            {currentQ.audioText && (
              <button 
                onClick={() => {
                  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                    // Cancel any ongoing speech
                    window.speechSynthesis.cancel();
                    
                    const utterance = new SpeechSynthesisUtterance(currentQ.audioText);
                    utterance.lang = 'en-US';
                    utterance.rate = 0.9; // Slightly slower for better clarity
                    utterance.pitch = 1.0;
                    
                    // Try to pick a clear, natural English voice if available
                    const voices = window.speechSynthesis.getVoices();
                    const preferredVoice = voices.find(v => 
                      v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Premium'))
                    );
                    if (preferredVoice) {
                      utterance.voice = preferredVoice;
                    }
                    
                    window.speechSynthesis.speak(utterance);
                  }
                }}
                className="ml-4 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center shrink-0 hover:bg-blue-200 transition-colors shadow-sm border-2 border-blue-200"
              >
                <Volume2 size={32} />
              </button>
            )}
            <div className="absolute w-4 h-4 bg-white border-l-2 border-b-2 border-gray-200 rotate-45 top-6 -left-[10px]"></div>
          </div>
        </div>

        {/* Options / Speaking Interface */}
        {isSpeaking ? (
          <div className="flex flex-col items-center justify-center space-y-8 mt-4">
             {analysisResult ? (
                <div className="w-full text-center space-y-4">
                   <div className="text-xl font-bold flex flex-wrap justify-center gap-2">
                     {analysisResult.wordAnalysis.map((w, i) => (
                       <span key={i} className={cn(
                         "px-2 py-1 rounded-lg",
                         w.status === 'correct' && "bg-green-100 text-green-700 border-2 border-green-200",
                         w.status === 'incorrect' && "bg-orange-100 text-orange-700 border-2 border-orange-200",
                         w.status === 'missing' && "bg-gray-100 text-gray-400 border-2 border-gray-200",
                         w.status === 'extra' && "bg-red-100 text-red-700 border-2 border-red-200 line-through"
                       )}>
                         {w.word}
                       </span>
                     ))}
                   </div>
                   <div className="flex justify-center space-x-4 text-sm font-bold text-gray-500">
                     <span>Accuracy: {analysisResult.accuracy}%</span>
                     <span>Fluency: {analysisResult.fluency}%</span>
                   </div>
                </div>
             ) : (
                <>
                  <div className="min-h-[40px] text-lg font-medium text-blue-600 text-center w-full bg-blue-50 p-4 rounded-2xl border-2 border-blue-100 italic">
                    {transcript || "Listening..."}
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onPointerDown={startRecording}
                    onPointerUp={stopRecording}
                    onPointerLeave={stopRecording}
                    className={cn(
                      "w-32 h-32 rounded-full flex items-center justify-center text-white shadow-button transition-all border-4 border-white",
                      isRecording ? "bg-red-500 shadow-button-danger animate-pulse scale-105" : "bg-[var(--color-secondary)] shadow-button-secondary"
                    )}
                  >
                    <Mic size={48} strokeWidth={2.5} />
                  </motion.button>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                    {isRecording ? "Release to stop" : "Hold to speak"}
                  </p>
                </>
             )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {shuffledOptions.map((option, idx) => {
              const isSelected = selectedOption === option;
              const isCorrect = status === 'correct' && isSelected;
              const isWrong = status === 'incorrect' && isSelected;
              
              return (
                <button
                  key={idx}
                  disabled={status !== 'idle'}
                  onClick={() => setSelectedOption(option)}
                  className={cn(
                    "p-4 rounded-2xl border-2 text-left font-medium text-lg transition-all flex items-center",
                    "active:translate-y-1 active:shadow-none",
                    isSelected ? "border-[var(--color-secondary)] bg-blue-50 text-[var(--color-secondary-dark)]" : "border-gray-200 text-gray-700 hover:bg-gray-50 shadow-button",
                    isSelected && status === 'idle' && "border-b-4 border-[var(--color-secondary-dark)]",
                    !isSelected && status === 'idle' && "border-b-4",
                    isCorrect && "border-[var(--color-primary)] bg-green-50 text-[var(--color-primary-dark)] border-b-4",
                    isWrong && "border-[var(--color-danger)] bg-red-50 text-[var(--color-danger-dark)] border-b-4"
                  )}
                >
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center shrink-0 transition-colors",
                    isSelected ? "border-[var(--color-secondary)] bg-blue-100" : "border-gray-300 bg-white",
                    isCorrect && "border-[var(--color-primary)] bg-green-200",
                    isWrong && "border-[var(--color-danger)] bg-red-200"
                  )}>
                    {isSelected && (
                      <div className={cn(
                        "w-3 h-3 rounded-full",
                        status === 'idle' ? "bg-[var(--color-secondary)]" : "",
                        isCorrect ? "bg-[var(--color-primary-dark)]" : "",
                        isWrong ? "bg-[var(--color-danger-dark)]" : ""
                      )} />
                    )}
                  </div>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t-2 border-gray-200 bg-white p-4 pb-safe z-50">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence>
            {status !== 'idle' && (
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={cn(
                  "absolute inset-0 top-auto bottom-0 w-full p-4 pb-safe flex flex-col justify-center border-t-2",
                  status === 'correct' ? "bg-green-100 border-green-200" : "bg-red-100 border-red-200"
                )}
                style={{ height: 'auto', minHeight: '160px' }}
              >
                <div className="max-w-3xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex-1 w-full">
                    <div className={cn("font-extrabold text-2xl flex items-center mb-2", status === 'correct' ? "text-green-600" : "text-red-600")}>
                      {status === 'correct' ? "Excellent!" : "Correct solution:"}
                    </div>
                    {status === 'incorrect' && (
                      <div className="text-red-600 font-medium text-lg mb-2">
                        {currentQ.correctAnswer}
                      </div>
                    )}
                    <div className="flex flex-col text-sm text-gray-700 bg-white/50 p-3 rounded-xl mt-2 w-full border-2 border-white/40">
                       <div className="flex items-start">
                         <AlertCircle size={16} className="mt-0.5 mr-2 shrink-0 opacity-70" />
                         <span><span className="font-bold opacity-70">Explanation:</span> {currentQ.explanation}</span>
                       </div>
                       {isSpeaking && analysisResult && (
                          <div className="mt-2 pt-2 border-t border-gray-300/30 font-bold text-gray-800">
                             🤖 AI: {analysisResult.kannadaExplanation}
                          </div>
                       )}
                    </div>
                  </div>
                  <Button size="lg" variant={status === 'correct' ? 'primary' : 'danger'} onClick={handleContinue} className="w-full sm:w-48 shrink-0">
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {status === 'idle' && (
            <Button 
              size="lg" 
              fullWidth 
              variant={(selectedOption !== null || transcript.length > 0) ? 'primary' : 'outline'}
              disabled={(selectedOption === null && transcript.length === 0)}
              onClick={isSpeaking ? handleSpeechSubmit : handleCheck}
            >
              Check
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
