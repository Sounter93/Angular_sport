import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';
import { Exercise } from '../../models/exercise';
import { WorkoutPlan } from '../../models/workout-plan';
import { CategoryLabelPipe } from '../../pipes/category-label-pipe';
import { PlanCalendar } from '../../components/plan-calendar/plan-calendar';

@Component({
  selector: 'app-plan-details',
  imports: [RouterLink, CategoryLabelPipe, PlanCalendar],
  templateUrl: './plan-details.html',
  styleUrl: './plan-details.css',
})
export class PlanDetails implements OnInit {
  plan = signal<WorkoutPlan | null>(null);
  exercises = signal<Exercise[]>([]);

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getPlan(id).subscribe(plan => this.plan.set(plan));
    this.api.getExercises().subscribe(data => this.exercises.set(data));
  }

  print(): void {
    window.print();
  }
}