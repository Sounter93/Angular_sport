import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';
import { Exercise } from '../../models/exercise';

@Component({
  selector: 'app-exercise-details',
  imports: [RouterLink],
  templateUrl: './exercise-details.html',
  styleUrl: './exercise-details.css',
})
export class ExerciseDetails implements OnInit {
  exercise = signal<Exercise | null>(null);

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getExercise(id).subscribe(ex => this.exercise.set(ex));
  }
}