export type TrainingType = 'silowy' | 'hipertrofia' | 'wytrzymalosc' | 'cardio';
export interface Exercise {
    id?: number;
    name: string;
    muscleGroup: string;
    category: TrainingType;
    equipment: string;
    secondsPerRep: number;
    description: string;
}
