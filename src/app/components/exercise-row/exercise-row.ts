import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ExerciseGroup } from '../../models/plan-form';

@Component({
  selector: 'app-exercise-row',
  imports: [ReactiveFormsModule],
  templateUrl: './exercise-row.html',
  styleUrl: './exercise-row.css',
})
export class ExerciseRow {
  @Input({ required: true }) group!: ExerciseGroup;
  @Input() name = '';
  @Output() remove = new EventEmitter<void>();
}