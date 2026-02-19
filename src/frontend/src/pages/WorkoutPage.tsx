import { useGetTodayExercise } from '../hooks/useQueries';
import ExerciseDisplay from '../components/ExerciseDisplay';
import WorkoutTimer from '../components/WorkoutTimer';
import CompleteWorkoutButton from '../components/CompleteWorkoutButton';
import ProgressTracker from '../components/ProgressTracker';
import { Loader2 } from 'lucide-react';

export default function WorkoutPage() {
  const { data: exerciseName, isLoading, error } = useGetTodayExercise();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground font-medium">Loading today's workout...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-destructive font-semibold mb-2">Failed to load workout</p>
          <p className="text-sm text-muted-foreground">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
          Today's Challenge
        </h2>
        <p className="text-muted-foreground font-medium">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {exerciseName && <ExerciseDisplay exerciseName={exerciseName} />}
        </div>

        <div className="space-y-6">
          <WorkoutTimer />
          {exerciseName && <CompleteWorkoutButton exerciseName={exerciseName} />}
        </div>
      </div>

      <ProgressTracker />
    </div>
  );
}
