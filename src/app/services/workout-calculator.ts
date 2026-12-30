import { Injectable } from '@angular/core';
import { Exercise, TrainingType } from '../models/exercise';
import { PlannedExercise } from '../models/workout-plan';

export interface TrainingHint {
  sets: number;
  reps: number;
  restSec: number;
  text: string;
}

@Injectable({ providedIn: 'root' })
export class WorkoutCalculatorService {
  private hints: Record<TrainingType, TrainingHint> = {
    silowy: {
      sets: 4, reps: 5, restSec: 180,
      text: '4–5 serii po 3–6 powtórzeń, przerwa 180 s, ciężar ok. 80–90% maksa (1RM)',
    },
    hipertrofia: {
      sets: 3, reps: 10, restSec: 90,
      text: '3–4 serie po 8–12 powtórzeń, przerwa 90 s, ciężar ok. 65–75% maksa (1RM)',
    },
    wytrzymalosc: {
      sets: 3, reps: 15, restSec: 45,
      text: '2–3 serie po 15–20 powtórzeń, przerwa 45 s, ciężar ok. 50–60% maksa (1RM)',
    },
    cardio: {
      sets: 1, reps: 20, restSec: 30,
      text: '1 seria na czas (np. 20 minut), przerwa 30 s',
    },
  };

  getHint(type: TrainingType): TrainingHint {
    return this.hints[type];
  }
    // czas jednego ćwiczenia w sekundach
  exerciseSeconds(planned: PlannedExercise, exercises: Exercise[]): number {
    const exercise = exercises.find(e => e.id === planned.exerciseId);
    const secondsPerRep = exercise?.secondsPerRep ?? 3;
    return planned.sets * (planned.reps * secondsPerRep + planned.restSec);
  }

  // czas całego dnia: rozgrzewka + wszystkie ćwiczenia
  daySeconds(plannedList: PlannedExercise[], exercises: Exercise[], warmupMin: number): number {
    if (plannedList.length === 0) return 0;
    const work = plannedList.reduce((sum, p) => sum + this.exerciseSeconds(p, exercises), 0);
    return warmupMin * 60 + work;
  }
}