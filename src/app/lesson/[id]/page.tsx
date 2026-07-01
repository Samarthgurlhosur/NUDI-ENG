"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, cn } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';

const questions = [
  {
    type: 'translate',
    question: "ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ",
    options: ["I go home", "He goes to school", "I go to school", "She goes to school"],
    correctIndex: 2,
  },
  {
    type: 'translate',
    question: "ನಿನಗೆ ಏನು ಬೇಕು?",
    options: ["What do you want?", "Where are you?", "Who are you?", "How are you?"],
    correctIndex: 0,
  }
];

export default function LessonPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  const handleCheck = () => {
    if (selectedOption === null) return;
    
    if (selectedOption === currentQ.correctIndex) {
      setStatus('correct');
    } else {
      setStatus('incorrect');
    }
  };

  const handleContinue = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setStatus('idle');
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 space-y-8 text-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="text-8xl"
        >
          🏆
        </motion.div>
        <div>
          <h2 className="text-3xl font-extrabold text-[var(--color-warning)] mb-2">Lesson Complete!</h2>
          <p className="text-gray-500 font-bold">You earned +15 XP</p>
        </div>
        <Link href="/dashboard" className="w-full max-w-sm">
          <Button fullWidth size="lg">Continue</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[100dvh] bg-white absolute inset-0 z-50 px-4">
      
      {/* Header */}
      <div className="flex items-center space-x-4 py-4 max-w-3xl mx-auto w-full">
        <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 transition-colors">
          <X size={28} strokeWidth={2.5} />
        </Link>
        <ProgressBar progress={progress} className="flex-1" />
        <div className="flex items-center text-[var(--color-danger)] font-bold">
          <Heart size={24} className="mr-1 fill-current" />
          <span>5</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full pt-8 pb-32">
        <h1 className="text-2xl font-extrabold text-gray-800 mb-8">Translate this sentence</h1>
        
        <div className="flex items-center space-x-4 mb-12">
          {/* Mascot / Avatar placeholder */}
          <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center text-4xl border-2 border-green-200">
            🦉
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 relative">
            <span className="text-lg font-medium text-gray-800">{currentQ.question}</span>
            {/* Bubble arrow */}
            <div className="absolute w-4 h-4 bg-white border-l-2 border-b-2 border-gray-200 rotate-45 top-6 -left-[10px]"></div>
          </div>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-4">
          {currentQ.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = status === 'correct' && isSelected;
            const isWrong = status === 'incorrect' && isSelected;
            
            return (
              <button
                key={idx}
                disabled={status !== 'idle'}
                onClick={() => setSelectedOption(idx)}
                className={cn(
                  "p-4 rounded-2xl border-2 text-left font-medium text-lg transition-all",
                  "active:translate-y-1 active:shadow-none",
                  isSelected ? "border-[var(--color-secondary)] bg-blue-50 text-[var(--color-secondary-dark)]" : "border-gray-200 text-gray-700 hover:bg-gray-50 shadow-button",
                  isSelected && status === 'idle' && "border-b-4 border-[var(--color-secondary-dark)]",
                  !isSelected && status === 'idle' && "border-b-4",
                  isCorrect && "border-[var(--color-primary)] bg-green-50 text-[var(--color-primary-dark)] border-b-4",
                  isWrong && "border-[var(--color-danger)] bg-red-50 text-[var(--color-danger-dark)] border-b-4"
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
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
                  "absolute inset-0 top-auto bottom-0 w-full p-4 pb-safe flex flex-col justify-center",
                  status === 'correct' ? "bg-green-100" : "bg-red-100"
                )}
                style={{ height: '140px' }}
              >
                <div className="max-w-3xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className={cn(
                    "font-extrabold text-2xl flex items-center",
                    status === 'correct' ? "text-green-600" : "text-red-600"
                  )}>
                    {status === 'correct' ? "Excellent!" : "Correct solution:"}
                  </div>
                  {status === 'incorrect' && (
                    <div className="text-red-500 font-medium">
                      {currentQ.options[currentQ.correctIndex]}
                    </div>
                  )}
                  <Button 
                    size="lg" 
                    variant={status === 'correct' ? 'primary' : 'danger'} 
                    onClick={handleContinue}
                    className="w-full sm:w-48"
                  >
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
              variant={selectedOption !== null ? 'primary' : 'outline'}
              disabled={selectedOption === null}
              onClick={handleCheck}
            >
              Check
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
