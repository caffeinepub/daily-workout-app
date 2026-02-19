import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetWorkoutHistory } from '../hooks/useQueries';
import { Award, Calendar, Flame, Loader2 } from 'lucide-react';

export default function ProgressTracker() {
  const { data: history, isLoading } = useGetWorkoutHistory();

  if (isLoading) {
    return (
      <Card className="border-2 shadow-xl">
        <CardContent className="py-12 text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
        </CardContent>
      </Card>
    );
  }

  const totalWorkouts = history?.length || 0;
  const thisWeek = history?.filter((record) => {
    const date = new Date(Number(record.completedAt) / 1000000);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return date >= weekAgo;
  }).length || 0;

  const thisMonth = history?.filter((record) => {
    const date = new Date(Number(record.completedAt) / 1000000);
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    return date >= monthAgo;
  }).length || 0;

  return (
    <Card className="border-2 shadow-xl">
      <CardHeader className="bg-gradient-to-br from-chart-2/10 to-chart-3/10">
        <CardTitle className="flex items-center gap-2">
          <div className="bg-chart-2 p-2 rounded-lg">
            <Award className="w-5 h-5 text-white" />
          </div>
          <span>Your Progress</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
              <Flame className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-black text-primary">{totalWorkouts}</div>
            <p className="text-sm text-muted-foreground font-medium mt-1">Total Workouts</p>
          </div>

          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-chart-1/10 to-chart-1/5">
            <div className="w-12 h-12 rounded-full bg-chart-1/20 flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-6 h-6 text-chart-1" />
            </div>
            <div className="text-3xl font-black text-chart-1">{thisWeek}</div>
            <p className="text-sm text-muted-foreground font-medium mt-1">This Week</p>
          </div>

          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-chart-2/10 to-chart-2/5">
            <div className="w-12 h-12 rounded-full bg-chart-2/20 flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-chart-2" />
            </div>
            <div className="text-3xl font-black text-chart-2">{thisMonth}</div>
            <p className="text-sm text-muted-foreground font-medium mt-1">This Month</p>
          </div>
        </div>

        {totalWorkouts > 0 && (
          <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-chart-1/5 border border-primary/20">
            <p className="text-center text-sm font-semibold">
              {totalWorkouts >= 30
                ? '🏆 Incredible dedication! You\'re a fitness champion!'
                : totalWorkouts >= 10
                ? '🔥 You\'re on fire! Keep the streak going!'
                : totalWorkouts >= 5
                ? '💪 Great start! Building strong habits!'
                : '🌟 Every workout counts! Keep it up!'}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
