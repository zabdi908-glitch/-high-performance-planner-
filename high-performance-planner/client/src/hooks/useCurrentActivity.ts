import { useState, useEffect } from 'react';
import { ScheduleItem } from '@/lib/scheduleData';

export interface CurrentActivityData {
  current: ScheduleItem | null;
  next: ScheduleItem | null;
  timeUntilNext: string;
  progress: number; // 0-100, how far through current activity
}

export const useCurrentActivity = (
  allTasks: ScheduleItem[],
  selectedDay: string
): CurrentActivityData => {
  const [activityData, setActivityData] = useState<CurrentActivityData>({
    current: null,
    next: null,
    timeUntilNext: '',
    progress: 0,
  });

  useEffect(() => {
    const updateCurrentActivity = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentTimeInMinutes = currentHour * 60 + currentMinute;

      // Get today's tasks
      const today = new Date();
      const dayName = getDayName(today.getDay());
      const todayTasks = allTasks.filter((t) => t.day === dayName);

      // Find current and next activity
      let current: ScheduleItem | null = null;
      let next: ScheduleItem | null = null;

      for (let i = 0; i < todayTasks.length; i++) {
        const task = todayTasks[i];
        const [startHour, startMinute] = task.startTime.split(':').map(Number);
        const [endHour, endMinute] = task.endTime.split(':').map(Number);

        const startTimeInMinutes = startHour * 60 + startMinute;
        const endTimeInMinutes = endHour * 60 + endMinute;

        // Check if current time is within this task
        if (
          currentTimeInMinutes >= startTimeInMinutes &&
          currentTimeInMinutes < endTimeInMinutes
        ) {
          current = task;
          // Find next task
          if (i + 1 < todayTasks.length) {
            next = todayTasks[i + 1];
          }
          break;
        }
      }

      // Calculate time until next activity
      let timeUntilNext = '';
      if (next) {
        const [nextHour, nextMinute] = next.startTime.split(':').map(Number);
        const nextTimeInMinutes = nextHour * 60 + nextMinute;
        const minutesUntil = nextTimeInMinutes - currentTimeInMinutes;

        if (minutesUntil > 0) {
          const hours = Math.floor(minutesUntil / 60);
          const mins = minutesUntil % 60;
          if (hours > 0) {
            timeUntilNext = `${hours}h ${mins}m`;
          } else {
            timeUntilNext = `${mins}m`;
          }
        }
      }

      // Calculate progress through current activity
      let progress = 0;
      if (current) {
        const [startHour, startMinute] = current.startTime.split(':').map(Number);
        const [endHour, endMinute] = current.endTime.split(':').map(Number);

        const startTimeInMinutes = startHour * 60 + startMinute;
        const endTimeInMinutes = endHour * 60 + endMinute;
        const totalDuration = endTimeInMinutes - startTimeInMinutes;
        const elapsedTime = currentTimeInMinutes - startTimeInMinutes;

        progress = Math.min(100, Math.max(0, (elapsedTime / totalDuration) * 100));
      }

      setActivityData({
        current,
        next,
        timeUntilNext,
        progress,
      });
    };

    updateCurrentActivity();
    const interval = setInterval(updateCurrentActivity, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [allTasks]);

  return activityData;
};

const getDayName = (dayIndex: number): string => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[dayIndex];
};
