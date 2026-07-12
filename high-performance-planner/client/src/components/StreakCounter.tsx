import { Card } from '@/components/ui/card';
import { Flame } from 'lucide-react';
import { StreakData } from '@/hooks/useStreakTracker';

interface StreakCounterProps {
  streaks: StreakData;
}

export default function StreakCounter({ streaks }: StreakCounterProps) {
  const getMilestoneMessage = (count: number): string => {
    if (count === 0) return 'Start your streak';
    if (count === 7) return '🔥 One week!';
    if (count === 14) return '🔥🔥 Two weeks!';
    if (count === 30) return '🔥🔥🔥 One month!';
    if (count === 60) return '🔥🔥🔥🔥 Two months!';
    if (count === 100) return '👑 Century!';
    return 'Keep it up!';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Meditation Streak */}
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 relative overflow-hidden">
        <div className="absolute top-2 right-2 opacity-10">
          <Flame className="w-12 h-12 text-purple-600" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🧘</span>
            <h3 className="font-semibold text-slate-900">Meditation Streak</h3>
          </div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-4xl font-bold text-purple-600">{streaks.meditation}</span>
            <span className="text-sm text-slate-600">days</span>
          </div>
          <p className="text-sm text-slate-700 font-medium">
            {getMilestoneMessage(streaks.meditation)}
          </p>
          {streaks.lastMeditationDate && (
            <p className="text-xs text-slate-500 mt-2">
              Last completed: {new Date(streaks.lastMeditationDate).toLocaleDateString()}
            </p>
          )}
        </div>
      </Card>

      {/* Islamic Study Streak */}
      <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 relative overflow-hidden">
        <div className="absolute top-2 right-2 opacity-10">
          <Flame className="w-12 h-12 text-emerald-600" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">📖</span>
            <h3 className="font-semibold text-slate-900">Islamic Study Streak</h3>
          </div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-4xl font-bold text-emerald-600">{streaks.study}</span>
            <span className="text-sm text-slate-600">days</span>
          </div>
          <p className="text-sm text-slate-700 font-medium">
            {getMilestoneMessage(streaks.study)}
          </p>
          {streaks.lastStudyDate && (
            <p className="text-xs text-slate-500 mt-2">
              Last completed: {new Date(streaks.lastStudyDate).toLocaleDateString()}
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
