import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { PlannedExercise, TrainingDay } from './workout-plan';

// formularz jednego ćwiczenia
export function createExerciseGroup(ex: PlannedExercise) {
  return new FormGroup({
    exerciseId: new FormControl(ex.exerciseId, { nonNullable: true }),
    sets: new FormControl(ex.sets, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(50)],
    }),
    reps: new FormControl(ex.reps, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(300)],
    }),
    restSec: new FormControl(ex.restSec, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.max(600)],
    }),
  });
}

// formularz jednego dnia: numer dnia + lista ćwiczeń
export function createDayGroup(day: TrainingDay) {
  return new FormGroup({
    dayOfWeek: new FormControl(day.dayOfWeek, { nonNullable: true }),
    exercises: new FormArray(day.exercises.map(ex => createExerciseGroup(ex))),
  });
}

export type ExerciseGroup = ReturnType<typeof createExerciseGroup>;
export type DayGroup = ReturnType<typeof createDayGroup>;