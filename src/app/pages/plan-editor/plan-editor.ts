import { Component, OnInit, signal } from '@angular/core';                    
import { ReactiveFormsModule, FormArray, FormGroup, FormControl, Validators } from '@angular/forms'; 
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';
import { Exercise, TrainingType } from '../../models/exercise';               
import { WorkoutPlan } from '../../models/workout-plan';
import { createDayGroup } from '../../models/plan-form';                      
import { DayEditor } from '../../components/day-editor/day-editor';           

@Component({
  selector: 'app-plan-editor',
  imports: [ReactiveFormsModule, RouterLink, DayEditor],                      
  templateUrl: './plan-editor.html',
  styleUrl: './plan-editor.css',
})
export class PlanEditor implements OnInit {                                   
  exercises = signal<Exercise[]>([]);                                        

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
    days: new FormArray(                                                      
      [1, 2, 3, 4, 5, 6, 7].map(n => createDayGroup({ dayOfWeek: n, exercises: [] }))
    ),
  });

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {                                                       
    this.api.getExercises().subscribe(data => this.exercises.set(data));
  }

  onSubmit(): void {
    const user = this.auth.currentUser();
    if (this.form.invalid || !user?.id) {
      this.form.markAllAsTouched();
      return;
    }

    const plan: WorkoutPlan = {
      ...this.form.getRawValue(),   
      userId: user.id,
      createdAt: new Date(),        
    };

    this.api.addPlan(plan).subscribe(() => this.router.navigate(['/plans']));
  }
}