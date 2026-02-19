import { useGetWorkoutHistory } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Dumbbell, Loader2, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

const exerciseImageMap: Record<string, string> = {
  'Push-ups': '/assets/generated/pushup-exercise.dim_800x600.png',
  'Squats': '/assets/generated/squat-exercise.dim_800x600.png',
  'Lunges': '/assets/generated/lunge-exercise.dim_800x600.png',
  'Burpees': '/assets/generated/jumping-jacks-exercise.dim_800x600.png',
  'Planks': '/assets/generated/plank-exercise.dim_800x600.png',
};

export default function HistoryPage() {
  const { data: history, isLoading, error } = useGetWorkoutHistory();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground font-medium">Loading workout history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-destructive font-semibold mb-2">Failed to load history</p>
          <p className="text-sm text-muted-foreground">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  const sortedHistory = [...(history || [])].sort((a, b) => Number(b.completedAt - a.completedAt));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
          Workout History
        </h2>
        <p className="text-muted-foreground font-medium">Track your fitness journey</p>
      </div>

      <Card className="border-2 shadow-lg">
        <CardHeader className="bg-gradient-to-br from-primary/10 to-chart-1/10">
          <CardTitle className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span>Total Workouts Completed</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="text-5xl font-black text-primary">{history?.length || 0}</div>
          <p className="text-sm text-muted-foreground mt-2">Keep up the great work!</p>
        </CardContent>
      </Card>

      {sortedHistory.length === 0 ? (
        <Card className="border-2">
          <CardContent className="py-12 text-center">
            <Dumbbell className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-lg font-semibold text-muted-foreground mb-2">No workouts yet</p>
            <p className="text-sm text-muted-foreground">Complete your first workout to start tracking!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Completed Sessions
          </h3>
          <div className="grid gap-4">
            {sortedHistory.map((record, index) => {
              const date = new Date(Number(record.completedAt) / 1000000);
              const imageUrl = exerciseImageMap[record.name] || '/assets/generated/plank-exercise.dim_800x600.png';

              return (
                <Card key={index} className="border-2 hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="sm:w-32 h-32 sm:h-auto bg-gradient-to-br from-primary/10 to-chart-1/10 flex-shrink-0 overflow-hidden">
                      <img
                        src={imageUrl}
                        alt={record.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-4 flex flex-col justify-center">
                      <h4 className="text-xl font-bold mb-1">{record.name}</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {format(date, 'EEEE, MMMM d, yyyy')} at {format(date, 'h:mm a')}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
