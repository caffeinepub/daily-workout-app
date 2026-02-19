import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useCompleteExercise } from '../hooks/useQueries';
import { toast } from 'sonner';

interface CompleteWorkoutButtonProps {
  exerciseName: string;
}

export default function CompleteWorkoutButton({ exerciseName }: CompleteWorkoutButtonProps) {
  const [isCompleted, setIsCompleted] = useState(false);
  const completeExercise = useCompleteExercise();

  const handleComplete = async () => {
    try {
      await completeExercise.mutateAsync(exerciseName);
      setIsCompleted(true);
      toast.success('Workout completed!', {
        description: 'Great job! Keep up the momentum.',
      });
    } catch (error) {
      toast.error('Failed to complete workout', {
        description: 'Please try again.',
      });
    }
  };

  return (
    <Card className="border-2 shadow-xl">
      <CardContent className="pt-6">
        {isCompleted ? (
          <div className="text-center py-6 space-y-3">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <div>
              <p className="font-bold text-lg">Workout Completed!</p>
              <p className="text-sm text-muted-foreground">Amazing work today 💪</p>
            </div>
          </div>
        ) : (
          <Button
            onClick={handleComplete}
            disabled={completeExercise.isPending}
            className="w-full font-bold text-lg py-6 shadow-lg"
            size="lg"
          >
            {completeExercise.isPending ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Completing...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 mr-2" />
                Complete Workout
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
