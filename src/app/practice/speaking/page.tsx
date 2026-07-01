"use client";

import React, { useState, useEffect } from 'react';
import { Mic, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { useCurrentUserStore as useStore } from '@/store/useStore';

export default function SpeakingPracticePage() {
  const [isRecording, setIsRecording] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const { addXP, updateSpeakingScore } = useStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const phrase = "Where is the nearest hospital?";
  const kannadaTranslation = "ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆ ಎಲ್ಲಿದೆ?";

  const handleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      // Mock analyzing
      setTimeout(() => {
        const generatedScore = Math.floor(Math.random() * 20) + 75; // Random score 75-94
        setScore(generatedScore);
        
        // Update user stats
        addXP(generatedScore > 80 ? 15 : 5);
        updateSpeakingScore(generatedScore);
      }, 1000);
    } else {
      setIsRecording(true);
      setScore(null);
    }
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col items-center pt-8 pb-32 max-w-lg mx-auto w-full h-full text-center">
      <h1 className="text-2xl font-extrabold text-gray-800 mb-2">Speaking Practice</h1>
      <p className="text-gray-500 font-medium mb-12">Tap the mic and speak the phrase aloud.</p>

      {/* Card for the phrase */}
      <Card className="w-full mb-16 relative">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-100 p-3 rounded-full text-blue-500 shadow-sm border-2 border-white">
          <Volume2 size={24} />
        </div>
        <div className="pt-6 pb-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{phrase}</h2>
          <p className="text-gray-500 font-medium text-sm">{kannadaTranslation}</p>
        </div>
      </Card>

      {/* Mic Button and Animation */}
      <div className="flex flex-col items-center justify-center flex-1 w-full">
        <AnimatePresence>
          {isRecording && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex space-x-2 mb-8 h-12 items-center"
            >
              {[1, 2, 3, 4, 5].map((bar) => (
                <motion.div
                  key={bar}
                  animate={{ height: ['20%', '100%', '20%'] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 0.8, 
                    delay: bar * 0.1,
                    ease: "easeInOut"
                  }}
                  className="w-3 bg-[var(--color-secondary)] rounded-full"
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleRecord}
          className={`w-32 h-32 rounded-full flex items-center justify-center text-white shadow-button transition-colors border-4 border-white ${
            isRecording 
              ? 'bg-[var(--color-danger)] shadow-button-danger animate-pulse' 
              : 'bg-[var(--color-secondary)] shadow-button-secondary'
          }`}
        >
          <Mic size={48} strokeWidth={2.5} />
        </motion.button>
        <p className="text-sm font-bold text-gray-400 mt-6 uppercase tracking-wider">
          {isRecording ? "Tap to stop" : "Tap to speak"}
        </p>
      </div>

      {/* Score Modal / Result */}
      <AnimatePresence>
        {score !== null && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed bottom-[80px] left-4 right-4 md:left-auto md:right-auto md:w-full md:max-w-md bg-white border-2 border-green-200 rounded-3xl p-6 shadow-xl flex flex-col items-center z-50"
          >
            <div className="text-6xl mb-2">{score >= 80 ? '🎉' : '👍'}</div>
            <h3 className="text-xl font-extrabold text-green-600 mb-1">
              {score >= 80 ? 'Great Pronunciation!' : 'Good effort!'}
            </h3>
            <p className="text-gray-500 font-medium mb-2">You scored {score}% accuracy.</p>
            <p className="text-sm text-yellow-600 font-bold mb-6">+ {score > 80 ? 15 : 5} XP added</p>
            <Button fullWidth size="lg" onClick={() => setScore(null)}>Try Another</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
