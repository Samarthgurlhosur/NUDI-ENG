import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Question, getRandomQuestions } from '@/data/curriculum';
import { useAuthStore } from './useAuthStore';

export interface MistakeRecord {
  questionId: string;
  timesCorrect: number;
  timesIncorrect: number;
  lastReviewed: number; // timestamp
  nextReviewDate: number; // timestamp
  masteryPercentage: number;
}

export interface UserStats {
  xp: number;
  streak: number;
  currentDay: number; // Day 1 to 90
  vocabLearned: number;
  speakingScore: number;
  grammarScore: number;
  lastActiveDate: string;
}

export interface UserData {
  stats: UserStats;
  mistakes: Record<string, MistakeRecord>;
  todaySession: Question[] | null;
}

const DEFAULT_USER_DATA: UserData = {
  stats: {
    xp: 0,
    streak: 1,
    currentDay: 1,
    vocabLearned: 0,
    speakingScore: 10,
    grammarScore: 10,
    lastActiveDate: '',
  },
  mistakes: {},
  todaySession: null,
};

interface AppState {
  usersData: Record<string, UserData>;
  
  // Selectors for convenience (they derive from currentUser in AuthStore)
  // We can't really use selectors in zustand actions nicely without passing state,
  // so we'll just implement actions that implicitly use currentUser.

  // Actions
  addXP: (amount: number) => void;
  updateSpeakingScore: (score: number) => void;
  recordAnswer: (questionId: string, isCorrect: boolean) => void;
  generateDailySession: () => void;
  completeSession: () => void;
}

// Helper to get active user data safely
const getActiveUserData = (usersData: Record<string, UserData>, currentUser: string | null): UserData => {
  if (!currentUser) return DEFAULT_USER_DATA;
  return usersData[currentUser] || DEFAULT_USER_DATA;
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      usersData: {},

      addXP: (amount) => set((state) => {
        const currentUser = useAuthStore.getState().currentUser;
        if (!currentUser) return state;

        const userData = state.usersData[currentUser] || DEFAULT_USER_DATA;
        return {
          usersData: {
            ...state.usersData,
            [currentUser]: {
              ...userData,
              stats: { ...userData.stats, xp: userData.stats.xp + amount }
            }
          }
        };
      }),

      updateSpeakingScore: (score) => set((state) => {
        const currentUser = useAuthStore.getState().currentUser;
        if (!currentUser) return state;

        const userData = state.usersData[currentUser] || DEFAULT_USER_DATA;
        return {
          usersData: {
            ...state.usersData,
            [currentUser]: {
              ...userData,
              stats: { ...userData.stats, speakingScore: Math.min(100, Math.floor((userData.stats.speakingScore + score) / 2)) }
            }
          }
        };
      }),

      recordAnswer: (questionId, isCorrect) => set((state) => {
        const currentUser = useAuthStore.getState().currentUser;
        if (!currentUser) return state;

        const userData = state.usersData[currentUser] || DEFAULT_USER_DATA;
        const record = userData.mistakes[questionId] || {
          questionId,
          timesCorrect: 0,
          timesIncorrect: 0,
          lastReviewed: Date.now(),
          nextReviewDate: Date.now(),
          masteryPercentage: 0,
        };

        const now = Date.now();
        let nextReview = now;
        
        if (isCorrect) {
          record.timesCorrect += 1;
          const multiplier = Math.pow(2, record.timesCorrect);
          nextReview = now + (multiplier * 24 * 60 * 60 * 1000); 
          record.masteryPercentage = Math.min(100, record.masteryPercentage + 20);
        } else {
          record.timesIncorrect += 1;
          nextReview = now + (1 * 60 * 60 * 1000);
          record.masteryPercentage = Math.max(0, record.masteryPercentage - 15);
        }

        record.lastReviewed = now;
        record.nextReviewDate = nextReview;

        return {
          usersData: {
            ...state.usersData,
            [currentUser]: {
              ...userData,
              mistakes: { ...userData.mistakes, [questionId]: record }
            }
          }
        };
      }),

      generateDailySession: () => set((state) => {
        const currentUser = useAuthStore.getState().currentUser;
        if (!currentUser) return state;

        const userData = state.usersData[currentUser] || DEFAULT_USER_DATA;

        const now = Date.now();
        const dueReviews = Object.values(userData.mistakes)
          .filter(m => m.nextReviewDate <= now && m.masteryPercentage < 90)
          .sort((a, b) => a.nextReviewDate - b.nextReviewDate)
          .map(m => m.questionId);

        const reviewIds = dueReviews.slice(0, 3);
        const { curriculumPool, getRandomQuestions } = require('@/data/curriculum');
        const reviewQuestions = curriculumPool.filter((q: Question) => reviewIds.includes(q.id));
        
        const newQuestionsNeeded = 6 - reviewQuestions.length;
        const seenIds = Object.keys(userData.mistakes);
        const newQuestions = getRandomQuestions(newQuestionsNeeded, reviewIds, seenIds);

        return {
          usersData: {
            ...state.usersData,
            [currentUser]: {
              ...userData,
              todaySession: [...reviewQuestions, ...newQuestions]
            }
          }
        };
      }),

      completeSession: () => set((state) => {
        const currentUser = useAuthStore.getState().currentUser;
        if (!currentUser) return state;

        const userData = state.usersData[currentUser] || DEFAULT_USER_DATA;
        const todayStr = new Date().toISOString().split('T')[0];
        const isNewDay = userData.stats.lastActiveDate !== todayStr;
        
        return {
          usersData: {
            ...state.usersData,
            [currentUser]: {
              ...userData,
              todaySession: null,
              stats: {
                ...userData.stats,
                currentDay: isNewDay ? userData.stats.currentDay + 1 : userData.stats.currentDay,
                streak: isNewDay ? userData.stats.streak + 1 : userData.stats.streak,
                lastActiveDate: todayStr,
                vocabLearned: userData.stats.vocabLearned + 3,
              }
            }
          }
        };
      })
    }),
    {
      name: 'nudi-english-storage-v2', // Change key so it doesn't collide with v1 data
    }
  )
);

// Custom hook to cleanly get the current user's data and actions
export const useCurrentUserStore = () => {
  const usersData = useStore((state) => state.usersData);
  const addXP = useStore((state) => state.addXP);
  const recordAnswer = useStore((state) => state.recordAnswer);
  const generateDailySession = useStore((state) => state.generateDailySession);
  const completeSession = useStore((state) => state.completeSession);
  const updateSpeakingScore = useStore((state) => state.updateSpeakingScore);
  
  const currentUser = useAuthStore((state) => state.currentUser);
  
  const userData = getActiveUserData(usersData, currentUser);
  
  return {
    ...userData,
    addXP,
    recordAnswer,
    generateDailySession,
    completeSession,
    updateSpeakingScore
  };
};
