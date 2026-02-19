import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

interface ExerciseDisplayProps {
  exerciseName: string;
}

const exerciseData: Record<string, { instructions: string[]; image: string }> = {
  'Push-ups': {
    instructions: [
      'Start in a plank position with hands shoulder-width apart',
      'Keep your body in a straight line from head to heels',
      'Lower your body until your chest nearly touches the floor',
      'Push back up to the starting position',
      'Repeat for the duration of your workout',
    ],
    image: '/assets/generated/pushup-exercise.dim_800x600.png',
  },
  'Squats': {
    instructions: [
      'Stand with feet shoulder-width apart',
      'Keep your chest up and core engaged',
      'Lower your body by bending your knees and hips',
      'Go down until thighs are parallel to the floor',
      'Push through your heels to return to standing',
    ],
    image: '/assets/generated/squat-exercise.dim_800x600.png',
  },
  'Lunges': {
    instructions: [
      'Stand tall with feet hip-width apart',
      'Step forward with one leg',
      'Lower your hips until both knees are bent at 90 degrees',
      'Push back to the starting position',
      'Alternate legs and repeat',
    ],
    image: '/assets/generated/lunge-exercise.dim_800x600.png',
  },
  'Burpees': {
    instructions: [
      'Start standing with feet shoulder-width apart',
      'Drop into a squat and place hands on the floor',
      'Jump feet back into a plank position',
      'Jump feet forward back to squat position',
      'Explosively jump up with arms overhead',
    ],
    image: '/assets/generated/jumping-jacks-exercise.dim_800x600.png',
  },
  'Planks': {
    instructions: [
      'Start in a forearm plank position',
      'Keep your body in a straight line',
      'Engage your core and glutes',
      'Hold the position without letting hips sag',
      'Breathe steadily throughout',
    ],
    image: '/assets/generated/plank-exercise.dim_800x600.png',
  },
};

export default function ExerciseDisplay({ exerciseName }: ExerciseDisplayProps) {
  const exercise = exerciseData[exerciseName] || exerciseData['Planks'];

  return (
    <Card className="border-2 shadow-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-primary/10 to-chart-1/10 pb-4">
        <CardTitle className="text-3xl font-black tracking-tight">{exerciseName}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="aspect-video w-full bg-gradient-to-br from-accent/20 to-accent/5 overflow-hidden">
          <img
            src={exercise.image}
            alt={`${exerciseName} demonstration`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            Instructions
          </h3>
          <ol className="space-y-3">
            {exercise.instructions.map((instruction, index) => (
              <li key={index} className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="flex-1 text-foreground/90 leading-relaxed pt-0.5">{instruction}</span>
              </li>
            ))}
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}
