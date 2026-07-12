import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { getCategoryColor, getCategoryIcon } from '@/lib/scheduleData';
import { Clock, ChevronRight } from 'lucide-react';
import { CurrentActivityData } from '@/hooks/useCurrentActivity';

interface CurrentActivityCardProps {
  activityData: CurrentActivityData;
}

export default function CurrentActivityCard({ activityData }: CurrentActivityCardProps) {
  const { current, next, timeUntilNext, progress } = activityData;

  if (!current) {
    return (
      <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 text-white">
        <div className="text-center">
          <p className="text-sm text-slate-400 mb-2">No active session</p>
          <p className="text-lg font-semibold">Rest time</p>
          {next && (
            <div className="mt-4 pt-4 border-t border-slate-700">
              <p className="text-xs text-slate-400 mb-2">Next up:</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-xl">{getCategoryIcon(next.category)}</span>
                <p className="font-semibold">{next.activity}</p>
              </div>
              <p className="text-sm text-slate-400 mt-2">{next.startTime}</p>
            </div>
          )}
        </div>
      </Card>
    );
  }

  return (
    <Card className={`p-6 border-l-4 ${getCategoryColor(current.category)} text-white relative overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
      <div className="relative z-10">
        {/* Current Activity Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{getCategoryIcon(current.category)}</span>
            <div>
              <p className="text-xs font-semibold text-white/70 uppercase tracking-wide">
                Currently Active
              </p>
              <h3 className="text-2xl font-bold">{current.activity}</h3>
            </div>
          </div>
        </div>

        {/* Time and Duration */}
        <div className="flex items-center gap-4 mb-4 text-sm">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{current.time}</span>
          </div>
          <div className="flex items-center gap-1">
            <span>⏱️</span>
            <span>{current.duration} min</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold">Progress</span>
            <span className="text-xs font-semibold">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-white/20" />
        </div>

        {/* Description */}
        <p className="text-sm text-white/90 mb-4">{current.description}</p>

        {/* Next Activity */}
        {next && (
          <div className="pt-4 border-t border-white/20 mt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-white/70 uppercase tracking-wide font-semibold mb-2">
                  Next Activity
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getCategoryIcon(next.category)}</span>
                  <div>
                    <p className="font-semibold">{next.activity}</p>
                    <p className="text-xs text-white/70">{next.startTime}</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/70 mb-1">In</p>
                <p className="text-lg font-bold">{timeUntilNext}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
