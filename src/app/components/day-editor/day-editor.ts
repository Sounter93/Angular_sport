import { Component, Input } from '@angular/core';
import { Exercise, TrainingType } from '../../models/exercise';
import { WorkoutCalculatorService } from '../../services/workout-calculator';
import { DayGroup, createExerciseGroup } from '../../models/plan-form';
import { ExerciseRow } from '../exercise-row/exercise-row';

@Component({
  selector: 'app-day-editor',
  imports: [ExerciseRow],
  templateUrl: './day-editor.html',
  styleUrl: './day-editor.css',
})
export class DayEditor {
  @Input({ required: true }) dayGroup!: DayGroup;
  @Input() exercises: Exercise[] = [];
  @Input() type: TrainingType = 'silowy';

  constructor(private calculator: WorkoutCalculatorService) {}

  dayNames = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];

  // lista ćwiczeń tego dnia (FormArray)
  get rows() {
    return this.dayGroup.controls.exercises;
  }

  get dayName(): string {
    return this.dayNames[this.dayGroup.controls.dayOfWeek.value - 1];
  }

  exerciseName(id: number): string {
    return this.exercises.find(e => e.id === id)?.name ?? '';
  }

  addExercise(value: string): void {
    if (value === '') return;
    const hint = this.calculator.getHint(this.type);
    this.rows.push(
      createExerciseGroup({
        exerciseId: Number(value),
        sets: hint.sets,
        reps: hint.reps,
        restSec: hint.restSec,
      })
    );
  }

  removeExercise(index: number): void {
    this.rows.removeAt(index);
  }
}