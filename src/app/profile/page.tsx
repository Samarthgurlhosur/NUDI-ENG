"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Flame, Zap, Shield, BookOpen, Brain, Clock, Mic, AlertCircle, LogOut } from 'lucide-react';
import { useCurrentUserStore as useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';
import { curriculumPool } from '@/data/curriculum';

export default function ProfilePage() {
  const router = useRouter();
  const { stats, mistakes } = useStore();
  const { currentUser, logout } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  // Calculate SRS stats
  const totalMistakesTracked = Object.keys(mistakes).length;
  const itemsDueForReview = Object.values(mistakes).filter(m => m.nextReviewDate <= Date.now() && m.masteryPercentage < 90).length;

  // Find weak speaking topics
  const weakSpeakingItems = Object.values(mistakes)
    .filter(m => m.masteryPercentage < 60)
    .map(m => {
      const q = curriculumPool.find(c => c.id === m.questionId);
      return q && q.type === 'speaking' ? q.tags.join(', ') : null;
    })
    .filter(Boolean);

  return (
    <div className="flex flex-col pt-8 pb-24 max-w-lg mx-auto w-full px-4 space-y-8">
      
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-blue-100 rounded-full border-4 border-blue-200 flex items-center justify-center text-4xl shadow-sm">
            👨‍🎓
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800 capitalize">{currentUser || 'Learner'}</h1>
            <p className="text-gray-500 font-medium">Adaptive Level: Day {stats.currentDay}</p>
          </div>
        </div>
        <Button variant="outline" onClick={handleLogout} className="p-2 border-2 border-gray-200 text-gray-500 hover:text-red-500 hover:bg-red-50 hover:border-red-200">
          <LogOut size={20} />
        </Button>
      </div>

      {/* Main Statistics */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Learning Profile</h2>
        <div className="grid grid-cols-2 gap-4">
          <Card className="flex flex-col !p-4">
            <div className="flex items-center space-x-2 text-[var(--color-warning)] font-bold mb-2">
              <Flame size={20} className="fill-[var(--color-warning)]" />
              <span>Day Streak</span>
            </div>
            <span className="text-2xl font-extrabold text-gray-800">{stats.streak}</span>
          </Card>

          <Card className="flex flex-col !p-4">
            <div className="flex items-center space-x-2 text-[var(--color-secondary)] font-bold mb-2">
              <Zap size={20} className="fill-[var(--color-secondary)]" />
              <span>Total XP</span>
            </div>
            <span className="text-2xl font-extrabold text-gray-800">{stats.xp}</span>
          </Card>

          <Card className="flex flex-col !p-4">
            <div className="flex items-center space-x-2 text-blue-500 font-bold mb-2">
              <BookOpen size={20} className="fill-blue-500 text-blue-500" />
              <span>Vocab Learned</span>
            </div>
            <span className="text-2xl font-extrabold text-gray-800">{stats.vocabLearned}</span>
          </Card>

          <Card className="flex flex-col !p-4">
            <div className="flex items-center space-x-2 text-yellow-500 font-bold mb-2">
              <Shield size={20} className="fill-yellow-500 text-yellow-500" />
              <span>Current League</span>
            </div>
            <span className="text-2xl font-extrabold text-gray-800">Gold</span>
          </Card>
        </div>
      </div>

      {/* Speaking Progress */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Speaking Progress</h2>
        <Card className="p-4 space-y-4">
           <div className="flex items-center justify-between">
              <div className="flex items-center font-bold text-orange-500">
                 <Mic size={24} className="mr-2" /> Pronunciation Score
              </div>
              <span className="text-2xl font-extrabold text-gray-800">{stats.speakingScore}%</span>
           </div>
           
           {weakSpeakingItems.length > 0 && (
              <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-3">
                 <div className="flex items-center text-sm font-bold text-orange-700 mb-1">
                    <AlertCircle size={16} className="mr-1" /> Words Requiring Practice:
                 </div>
                 <p className="text-sm text-gray-700 capitalize">{weakSpeakingItems.join(' • ')}</p>
              </div>
           )}
        </Card>
      </div>

      {/* Mistake Memory Engine Stats */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Memory Engine</h2>
        <div className="space-y-4">
          <Card className="flex items-center p-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 shrink-0 text-purple-500">
              <Brain size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">Concepts Tracked</h3>
              <p className="text-sm text-gray-500">The AI is monitoring {totalMistakesTracked} weak concepts</p>
            </div>
          </Card>

          <Card className="flex items-center p-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4 shrink-0 text-orange-500">
              <Clock size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">Pending Reviews</h3>
              <p className="text-sm text-gray-500">You have {itemsDueForReview} concepts due for spaced repetition review.</p>
            </div>
          </Card>
        </div>
      </div>

    </div>
  );
}
