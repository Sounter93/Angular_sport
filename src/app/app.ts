import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiService } from './services/api';
import { Exercise } from './models/exercise';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  exercises = signal<Exercise[]>([]);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getExercises().subscribe(data => this.exercises.set(data));
  }
}