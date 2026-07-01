"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Play, Calendar, BrainCircuit, Mic, BookOpen } from 'lucide-react';
import { cn, Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useCurrentUserStore as useStore } from '@/store/useStore';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const router = useRouter();
  const { stats, generateDailySession, mistakes } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleStartLesson = () => {
    generateDailySession();
    router.push('/session');
  };

  // Calculate SRS items due
  const dueItemsCount = Object.values(mistakes).filter(
    (m) => m.nextReviewDate <= Date.now() && m.masteryPercentage < 90
  ).length;

  if (!mounted) return null; // Hydration fix

  const todayStr = new Date().toISOString().split('T')[0];
  const hasCompletedToday = stats.lastActiveDate === todayStr;

  return (
    <div className="flex flex-col items-center pt-8 pb-24 space-y-8 max-w-md mx-auto w-full px-4">
      
      {/* Header */}
      <div className="text-center w-full">
        <h1 className="text-3xl font-extrabold text-gray-800">Your Journey</h1>
        <p className="text-gray-500 font-medium mt-1">Adaptive 90-Day Curriculum</p>
      </div>

      {/* Main Call to Action */}
      <Card className="w-full relative overflow-hidden bg-[var(--color-primary)] border-[var(--color-primary-dark)] text-white p-6 shadow-button-primary">
        <div className="relative z-10 flex flex-col items-center text-center space-y-4">
          <div className="bg-white/20 p-2 rounded-xl mb-2 backdrop-blur-sm">
            <span className="font-bold tracking-widest uppercase text-sm">Day {stats.currentDay} of 90</span>
          </div>
          <h2 className="text-2xl font-extrabold">{hasCompletedToday ? "Practice More!" : "Today's Personalized Lesson"}</h2>
          <p className="text-green-50 font-medium">
            20 minutes • {dueItemsCount} reviews • New Vocabulary
          </p>
          <motion.div whileTap={{ scale: 0.95 }} className="w-full mt-4">
            <Button 
              size="lg" 
              fullWidth 
              onClick={handleStartLesson}
              className="bg-white text-[var(--color-primary-dark)] hover:bg-green-50 shadow-none border-b-4 border-green-200"
            >
              <Play className="mr-2" size={20} fill="currentColor" /> {hasCompletedToday ? "Continue Practicing" : "Start Lesson"}
            </Button>
          </motion.div>
        </div>
        {/* Decorative background element */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/10 rounded-full blur-xl"></div>
      </Card>

      {/* Mastery Stats */}
      <div className="w-full space-y-4">
        <h3 className="font-bold text-gray-700 text-lg flex items-center">
          <BrainCircuit className="mr-2 text-purple-500" size={20} />
          Your Mastery Profile
        </h3>
        
        <Card className="p-4 space-y-4">
          <div>
            <div className="flex justify-between text-sm font-bold text-gray-700 mb-1">
              <span className="flex items-center"><BookOpen size={16} className="mr-1 text-blue-500"/> Vocabulary</span>
              <span>{Math.min(100, Math.floor((stats.vocabLearned / 500) * 100))}%</span>
            </div>
            <ProgressBar progress={(stats.vocabLearned / 500) * 100} className="h-3" />
          </div>

          <div>
            <div className="flex justify-between text-sm font-bold text-gray-700 mb-1">
              <span className="flex items-center"><Mic size={16} className="mr-1 text-orange-500"/> Speaking Confidence</span>
              <span>{stats.speakingScore}%</span>
            </div>
            <ProgressBar progress={stats.speakingScore} className="h-3" />
          </div>

          <div>
            <div className="flex justify-between text-sm font-bold text-gray-700 mb-1">
              <span className="flex items-center"><Calendar size={16} className="mr-1 text-red-500"/> Grammar Level</span>
              <span>{stats.grammarScore}%</span>
            </div>
            <ProgressBar progress={stats.grammarScore} className="h-3" />
          </div>
        </Card>
      </div>

    </div>
  );
}
