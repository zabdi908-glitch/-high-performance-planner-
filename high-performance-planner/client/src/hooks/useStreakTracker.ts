import { useState, useEffect, useCallback } from 'react';

export interface StreakData {
  meditation: number;
  study: number;
  lastMeditationDate: string | null;
  lastStudyDate: string | null;
}

const STREAK_STORAGE_KEY = 'planner_streaks';

export const useStreakTracker = (completedTasks: Set<string>, allTasks: any[]) => {
  const [streaks, setStreaks] = useState<StreakData>(() => {
    const stored = localStorage.getItem(STREAK_STORAGE_KEY);
    return stored
      ? JSON.parse(stored)
      : {
          meditation: 0,
          study: 0,
          lastMeditationDate: null,
          lastStudyDate: null,
        };
  });

  // Update streaks when tasks are completed
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];

    // Check meditation tasks
    const meditationTasks = allTasks.filter(
      (t) => t.category === 'meditation' && t.day !== 'Sunday'
    );
    const meditationCompleted = meditationTasks.some((t) =>
      completedTasks.has(t.id)
    );

    // Check study tasks
    const studyTasks = allTasks.filter(
      (t) => t.category === 'study' && t.day !== 'Sunday'
    );
    const studyCompleted = studyTasks.some((t) => completedTasks.has(t.id));

    setStreaks((prev) => {
      let updated = { ...prev };

      // Update meditation streak
      if (meditationCompleted) {
        if (prev.lastMeditationDate === today) {
          // Already counted today
        } else if (prev.lastMeditationDate === getYesterdayDate()) {
          // Continuing streak
          updated.meditation = prev.meditation + 1;
          updated.lastMeditationDate = today;
        } else {
          // New streak
          updated.meditation = 1;
          updated.lastMeditationDate = today;
        }
      }

      // Update study streak
      if (studyCompleted) {
        if (prev.lastStudyDate === today) {
          // Already counted today
        } else if (prev.lastStudyDate === getYesterdayDate()) {
          // Continuing streak
          updated.study = prev.study + 1;
          updated.lastStudyDate = today;
        } else {
          // New streak
          updated.study = 1;
          updated.lastStudyDate = today;
        }
      }

      // Save to localStorage
      localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, [completedTasks, allTasks]);

  const resetStreaks = useCallback(() => {
    const newStreaks: StreakData = {
      meditation: 0,
      study: 0,
      lastMeditationDate: null,
      lastStudyDate: null,
    };
    setStreaks(newStreaks);
    localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(newStreaks));
  }, []);

  return { streaks, resetStreaks };
};

const getYesterdayDate = (): string => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().split('T')[0];
};
