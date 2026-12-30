import { Component, Input } from '@angular/core';
import { Exercise, TrainingType } from '../../models/exercise';
import { WorkoutCalculatorService } from '../../services/workout-calculator';
import { DayGroup, createExerciseGroup } from '../../models/plan-form';
import { ExerciseRow } from '../exercise-row/exercise-row';
import { DurationPipe } from '../../pipes/duration-pipe';
import { TimeLimit } from '../../directives/time-limit';
@Component({
  selector: 'app-day-editor',
  imports: [ExerciseRow, DurationPipe, TimeLimit],
  templateUrl: './day-editor.html',
  styleUrl: './day-editor.css',
})
export class DayEditor {
  @Input({ required: true }) dayGroup!: DayGroup;
  @Input() exercises: Exercise[] = [];
  @Input() type: TrainingType = 'silowy';
  @Input() timeLimitMin = 60;
  @Input() warmupMin = 10;
  constructor(private calculator: WorkoutCalculatorService) {}

  dayNames = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];

  // lista ćwiczeń tego dnia (FormArray)
  get rows() {
    return this.dayGroup.controls.exercises;
  }

  get dayName(): string {
    return this.dayNames[this.dayGroup.controls.dayOfWeek.value - 1];
  }

  get seconds(): number {
    return this.calculator.daySeconds(this.rows.getRawValue(), this.exercises, this.warmupMin);
  }

  get secondsLeft(): number {
    const roundedSeconds = Math.ceil(this.seconds / 60) * 60;   // do pełnych minut
    return this.timeLimitMin * 60 - roundedSeconds;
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