import { Component, OnInit, signal, computed } from '@angular/core';   
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';
import { Exercise } from '../../models/exercise';

@Component({
  selector: 'app-exercise-list',
  imports: [RouterLink],              
  templateUrl: './exercise-list.html',
  styleUrl: './exercise-list.css',
})
export class ExerciseList implements OnInit {
  exercises = signal<Exercise[]>([]);
  search = signal('');
  muscleGroup = signal('');
  category = signal('');

  // 1) lista partii do selecta
  muscleGroups = computed(() =>
    [...new Set(this.exercises().map(e => e.muscleGroup))].sort()
  );

  // 2) filtr cwiczen do kafelkow
  filtered = computed(() =>
    this.exercises().filter(e =>
      e.name.toLowerCase().includes(this.search().toLowerCase()) &&
      (this.muscleGroup() === '' || e.muscleGroup === this.muscleGroup()) &&
      (this.category() === '' || e.category === this.category())
    )
  );

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getExercises().subscribe(data => this.exercises.set(data));
  }
}