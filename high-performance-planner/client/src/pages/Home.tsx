import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { SCHEDULE, getCategoryColor, getCategoryIcon } from '@/lib/scheduleData';
import { CheckCircle2, Circle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStreakTracker } from '@/hooks/useStreakTracker';
import { useCurrentActivity } from '@/hooks/useCurrentActivity';
import StreakCounter from '@/components/StreakCounter';
import CurrentActivityCard from '@/components/CurrentActivityCard';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Home() {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
  const { streaks } = useStreakTracker(completedTasks, SCHEDULE);
  const activityData = useCurrentActivity(SCHEDULE, selectedDay);

  // Get tasks for selected day
  const dayTasks = useMemo(() => {
    return SCHEDULE.filter(task => task.day === selectedDay);
  }, [selectedDay]);

  // Calculate daily progress
  const dailyProgress = useMemo(() => {
    const completed = dayTasks.filter(task => completedTasks.has(task.id)).length;
    return dayTasks.length > 0 ? (completed / dayTasks.length) * 100 : 0;
  }, [dayTasks, completedTasks]);

  // Calculate weekly stats
  const weeklyStats = useMemo(() => {
    const allTasks = SCHEDULE;
    const footballCount = allTasks.filter(t => t.category === 'football').length;
    const gymCount = allTasks.filter(t => t.category === 'gym').length;
    const studyCount = allTasks.filter(t => t.category === 'study').length;
    const clientCount = allTasks.filter(t => t.category === 'client').length;

    return {
      football: footballCount,
      gym: gymCount,
      study: studyCount,
      client: clientCount,
    };
  }, []);

  const toggleTaskCompletion = (taskId: string) => {
    const newCompleted = new Set(completedTasks);
    if (newCompleted.has(taskId)) {
      newCompleted.delete(taskId);
    } else {
      newCompleted.add(taskId);
    }
    setCompletedTasks(newCompleted);
  };

  const handlePrevDay = () => {
    const currentIndex = DAYS.indexOf(selectedDay);
    const newIndex = (currentIndex - 1 + DAYS.length) % DAYS.length;
    setSelectedDay(DAYS[newIndex]);
  };

  const handleNextDay = () => {
    const currentIndex = DAYS.indexOf(selectedDay);
    const newIndex = (currentIndex + 1) % DAYS.length;
    setSelectedDay(DAYS[newIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
              <img src="/manus-storage/logo-planner_2bdd5cf2.png" alt="Logo" className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">High-Performance Planner</h1>
              <p className="text-xs text-slate-500">Track your elite routine</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="today" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="today">Today's Schedule</TabsTrigger>
            <TabsTrigger value="week">Weekly Overview</TabsTrigger>
          </TabsList>

          {/* Today's Schedule Tab */}
          <TabsContent value="today" className="space-y-6">
            {/* Current Activity Highlight */}
            <CurrentActivityCard activityData={activityData} />

            {/* Streak Counters */}
            <StreakCounter streaks={streaks} />
            {/* Day Selector */}
            <Card className="p-6 bg-white border-slate-200 mt-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-900">Select Day</h2>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePrevDay}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleNextDay}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {DAYS.map((day, index) => (
                  <Button
                    key={day}
                    variant={selectedDay === day ? 'default' : 'outline'}
                    className={`h-auto py-2 px-1 flex flex-col items-center gap-1 transition-all ${
                      selectedDay === day
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'hover:bg-slate-100'
                    }`}
                    onClick={() => setSelectedDay(day)}
                  >
                    <span className="text-xs font-semibold">{DAYS_SHORT[index]}</span>
                  </Button>
                ))}
              </div>
            </Card>

            {/* Daily Progress */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-teal-50 border-blue-200">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-slate-900">Daily Progress</h3>
                    <span className="text-sm font-bold text-blue-600">
                      {Math.round(dailyProgress)}%
                    </span>
                  </div>
                  <Progress value={dailyProgress} className="h-3" />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-600">Tasks Completed</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {completedTasks.size} / {dayTasks.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-600">Remaining</p>
                    <p className="text-2xl font-bold text-slate-900">
                      {dayTasks.length - completedTasks.size}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Schedule Items */}
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900 text-lg">{selectedDay}'s Tasks</h3>
              {dayTasks.map((task) => {
                const isCompleted = completedTasks.has(task.id);
                return (
                  <Card
                    key={task.id}
                    className={`p-4 border-l-4 transition-all cursor-pointer hover:shadow-md ${
                      isCompleted
                        ? `${getCategoryColor(task.category)} border-opacity-50 bg-slate-50`
                        : `${getCategoryColor(task.category)} border-opacity-100 bg-white`
                    }`}
                    onClick={() => toggleTaskCompletion(task.id)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="pt-1">
                        {isCompleted ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        ) : (
                          <Circle className="w-6 h-6 text-slate-300" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">{getCategoryIcon(task.category)}</span>
                          <h4
                            className={`font-semibold ${
                              isCompleted
                                ? 'text-slate-500 line-through'
                                : 'text-slate-900'
                            }`}
                          >
                            {task.activity}
                          </h4>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">{task.description}</p>
                        <div className="flex items-center gap-4 text-xs text-slate-500">
                          <span className="font-mono">{task.time}</span>
                          <span>⏱️ {task.duration} min</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Weekly Overview Tab */}
          <TabsContent value="week" className="space-y-6">
            {/* Streak Counters */}
            <StreakCounter streaks={streaks} />
            {/* Weekly Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <Card className="p-6 bg-gradient-to-br from-orange-50 to-red-50 border-orange-200 hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <p className="text-3xl mb-2">⚽</p>
                  <p className="text-sm text-slate-600 mb-1">Football</p>
                  <p className="text-3xl font-bold text-orange-600">
                    {weeklyStats.football}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">sessions/week</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-red-50 to-pink-50 border-red-200 hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <p className="text-3xl mb-2">💪</p>
                  <p className="text-sm text-slate-600 mb-1">Gym</p>
                  <p className="text-3xl font-bold text-red-600">
                    {weeklyStats.gym}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">sessions/week</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <p className="text-3xl mb-2">📖</p>
                  <p className="text-sm text-slate-600 mb-1">Islamic Study</p>
                  <p className="text-3xl font-bold text-emerald-600">
                    {weeklyStats.study}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">sessions/week</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-violet-50 to-purple-50 border-violet-200 hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <p className="text-3xl mb-2">🤖</p>
                  <p className="text-sm text-slate-600 mb-1">Client Work</p>
                  <p className="text-3xl font-bold text-violet-600">
                    {weeklyStats.client}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">sessions/week</p>
                </div>
              </Card>
            </div>

            {/* Weekly Schedule Grid */}
            <Card className="p-6 bg-white border-slate-200">
              <h3 className="font-semibold text-slate-900 text-lg mb-4">Weekly Schedule</h3>
              <div className="overflow-x-auto">
                <div className="grid grid-cols-7 gap-2 min-w-max">
                  {DAYS.map((day) => {
                    const daySchedule = SCHEDULE.filter(t => t.day === day);
                    const dayCompleted = daySchedule.filter(t => completedTasks.has(t.id)).length;
                    const dayProgress = daySchedule.length > 0 ? (dayCompleted / daySchedule.length) * 100 : 0;

                    return (
                      <div key={day} className="flex flex-col gap-2">
                        <div className="text-center">
                          <p className="text-sm font-semibold text-slate-900">{day.slice(0, 3)}</p>
                          <p className="text-xs text-slate-500">{daySchedule.length} tasks</p>
                        </div>
                        <div className="flex flex-col gap-1">
                          {daySchedule.slice(0, 5).map((task) => (
                            <div
                              key={task.id}
                              className={`w-12 h-12 rounded-lg flex items-center justify-center text-xs font-semibold cursor-pointer transition-all hover:shadow-md ${
                                completedTasks.has(task.id)
                                  ? 'bg-green-500 text-white'
                                  : getCategoryColor(task.category) + ' text-white'
                              }`}
                              onClick={() => toggleTaskCompletion(task.id)}
                              title={task.activity}
                            >
                              {getCategoryIcon(task.category)}
                            </div>
                          ))}
                          {daySchedule.length > 5 && (
                            <div className="text-xs text-slate-500 text-center">
                              +{daySchedule.length - 5}
                            </div>
                          )}
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-1.5">
                          <div
                            className="bg-blue-600 h-1.5 rounded-full transition-all"
                            style={{ width: `${dayProgress}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>

            {/* Key Metrics */}
            <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 text-white">
              <h3 className="font-semibold text-lg mb-4">Weekly Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-slate-400 mb-1">Total Tasks</p>
                  <p className="text-2xl font-bold">{SCHEDULE.length}</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Completed</p>
                  <p className="text-2xl font-bold text-green-400">{completedTasks.size}</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Remaining</p>
                  <p className="text-2xl font-bold text-amber-400">
                    {SCHEDULE.length - completedTasks.size}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Overall Progress</p>
                  <p className="text-2xl font-bold text-blue-400">
                    {SCHEDULE.length > 0
                      ? Math.round((completedTasks.size / SCHEDULE.length) * 100)
                      : 0}
                    %
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-slate-600">
          <p>
            Built for high-performance athletes • Track your discipline, master your routine
          </p>
        </div>
      </footer>
    </div>
  );
}
