import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';
import { TrainingType } from '../../models/exercise';
import { WorkoutPlan } from '../../models/workout-plan';

@Component({
  selector: 'app-plan-editor',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './plan-editor.html',
  styleUrl: './plan-editor.css',
})
export class PlanEditor {
  form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    type: new FormControl<TrainingType>('silowy', { nonNullable: true }),
    timeLimitMin: new FormControl(60, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(10), Validators.max(240)],
    }),
    warmupMin: new FormControl(10, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.max(60)],
    }),
  });

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router,
  ) {}

  onSubmit(): void {
    const user = this.auth.currentUser();
    if (this.form.invalid || !user?.id) {
      this.form.markAllAsTouched();
      return;
    }

    const plan: WorkoutPlan = {
      ...this.form.getRawValue(),
      userId: user.id,
      days: [1, 2, 3, 4, 5, 6, 7].map(n => ({ dayOfWeek: n, exercises: [] })),
      createdAt: new Date(),
    };

    this.api.addPlan(plan).subscribe(() => this.router.navigate(['/plans']));
  }
}