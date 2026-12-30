import { Component, Input } from '@angular/core';
import { Exercise } from '../../models/exercise';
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
    this.rows.push(
      createExerciseGroup({ exerciseId: Number(value), sets: 3, reps: 10, restSec: 90 })
    );
  }

  removeExercise(index: number): void {
    this.rows.removeAt(index);
  }
}