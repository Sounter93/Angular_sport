import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { TrainingDay } from '../models/workout-plan';

export const atLeastOneTrainingDay: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const days: TrainingDay[] = control.value;
  const hasTraining = days.some(day => day.exercises.length > 0);
  return hasTraining ? null : { noTrainingDay: true };
};