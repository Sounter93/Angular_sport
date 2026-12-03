export type TrainingType = 'silowy' | 'hipertrofia' | 'wytrzymalosc' | 'cardio';
export interface Exercise {
    id?: number;
    name: string;
    muscleGroup: string;
    category: TrainingType;
    secondsPerRep: number;
    description: string;
}
