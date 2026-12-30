import { Component, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';
import { WorkoutPlan } from '../../models/workout-plan';
import { CategoryLabelPipe } from '../../pipes/category-label-pipe';

@Component({
  selector: 'app-plan-list',
  imports: [RouterLink, DatePipe, CategoryLabelPipe],
  templateUrl: './plan-list.html',
  styleUrl: './plan-list.css',
})
export class PlanList implements OnInit {
  plans = signal<WorkoutPlan[]>([]);

  sortBy = signal<'date' | 'name'>('date');
  sortDir = signal<'asc' | 'desc'>('desc');

  sorted = computed(() => {
    const list = [...this.plans()];
    list.sort((a, b) => {
      const result = this.sortBy() === 'name'
        ? a.name.localeCompare(b.name)
        : a.createdAt.getTime() - b.createdAt.getTime();
      return this.sortDir() === 'asc' ? result : -result;
    });
    return list;
  });

  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit(): void {
    const user = this.auth.currentUser();
    if (!user?.id) return;
    this.api.getPlans(user.id).subscribe(data => this.plans.set(data));
  }

  toggleDir(): void {
    this.sortDir.set(this.sortDir() === 'asc' ? 'desc' : 'asc');
  }

  trainingDays(plan: WorkoutPlan): number {
    return plan.days.filter(d => d.exercises.length > 0).length;
  }

  deletePlan(plan: WorkoutPlan): void {
    if (!confirm(`Usunąć plan "${plan.name}"?`)) return;

    this.api.deletePlan(plan.id!).subscribe(() => {
      this.plans.update(list => list.filter(p => p.id !== plan.id));
    });
  }
}