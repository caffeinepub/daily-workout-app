import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';

export default function WorkoutTimer() {
  const [duration, setDuration] = useState(15);
  const [timeRemaining, setTimeRemaining] = useState(15 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeRemaining(duration * 60);
  };

  const handleDurationChange = (value: string) => {
    const newDuration = parseInt(value);
    setDuration(newDuration);
    setTimeRemaining(newDuration * 60);
    setIsRunning(false);
  };

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const progress = ((duration * 60 - timeRemaining) / (duration * 60)) * 100;

  return (
    <Card className="border-2 shadow-xl">
      <CardHeader className="bg-gradient-to-br from-chart-1/10 to-chart-2/10">
        <CardTitle className="flex items-center gap-2">
          <div className="bg-chart-1 p-2 rounded-lg">
            <Timer className="w-5 h-5 text-white" />
          </div>
          <span>Workout Timer</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-muted-foreground">Duration</label>
          <Select value={duration.toString()} onValueChange={handleDurationChange} disabled={isRunning}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[15, 16, 17, 18, 19, 20].map((min) => (
                <SelectItem key={min} value={min.toString()}>
                  {min} minutes
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="relative">
          <div className="text-center py-8">
            <div className="text-6xl font-black tabular-nums tracking-tight bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            <p className="text-sm text-muted-foreground mt-2 font-medium">
              {timeRemaining === 0 ? 'Time\'s up!' : isRunning ? 'Keep going!' : 'Ready to start'}
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-accent/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary via-chart-1 to-chart-2 transition-all duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {!isRunning ? (
            <Button
              onClick={handleStart}
              disabled={timeRemaining === 0}
              className="col-span-2 font-bold shadow-lg"
              size="lg"
            >
              <Play className="w-4 h-4 mr-2" />
              Start
            </Button>
          ) : (
            <Button onClick={handlePause} variant="secondary" className="col-span-2 font-bold" size="lg">
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </Button>
          )}
          <Button onClick={handleReset} variant="outline" className="font-bold" size="lg">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
