import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface ExerciseMeta {
    name: string;
    recommendedSets: bigint;
}
export interface ExerciseRecord {
    completedAt: Time;
    name: string;
}
export interface backendInterface {
    completeExercise(name: string): Promise<void>;
    getRoutineMeta(): Promise<Array<ExerciseMeta>>;
    getTodayExercise(): Promise<string>;
    getWorkoutHistory(): Promise<Array<ExerciseRecord>>;
}
