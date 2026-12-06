import { TrainingType } from "./exercise";
export interface PlannedExercise {
    exerciseID: number;
    sets: number;
    reps: number;
    restSec: number;
}

export interface TrainingDay {
    dayOfWeek: number;            // 1 = poniedzialek...  7 = niedziela
    exercises: PlannedExercise[]; //pusta tablica = przerwa
}

export interface WorkoutPlan {
    id?: number;
    userId: number;
    name: string;
    type: TrainingType;
    timeLimitMin: number;
    warmupMin: number;
    days: TrainingDay[];
    createdAt: Date;
}

