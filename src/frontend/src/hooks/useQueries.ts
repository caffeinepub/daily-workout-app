import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ExerciseRecord, ExerciseMeta } from '../backend';

export function useGetTodayExercise() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['todayExercise'],
    queryFn: async () => {
      if (!actor) return '';
      return actor.getTodayExercise();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetWorkoutHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<ExerciseRecord[]>({
    queryKey: ['workoutHistory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWorkoutHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetRoutineMeta() {
  const { actor, isFetching } = useActor();

  return useQuery<ExerciseMeta[]>({
    queryKey: ['routineMeta'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRoutineMeta();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCompleteExercise() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (exerciseName: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.completeExercise(exerciseName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workoutHistory'] });
    },
  });
}
