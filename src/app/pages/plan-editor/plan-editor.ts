import { Component, OnInit, signal } from '@angular/core';                    
import { ReactiveFormsModule, FormArray, FormGroup, FormControl, Validators } from '@angular/forms'; 
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';
import { Exercise, TrainingType } from '../../models/exercise';               
import { WorkoutPlan } from '../../models/workout-plan';
import { createDayGroup } from '../../models/plan-form';                      
import { DayEditor } from '../../components/day-editor/day-editor';  
import { TrainingHint, WorkoutCalculatorService } from '../../services/workout-calculator';
import { atLeastOneTrainingDay } from '../../validators/at-least-one-training-day';

@Component({
  selector: 'app-plan-editor',
  imports: [ReactiveFormsModule, RouterLink, DayEditor],                      
  templateUrl: './plan-editor.html',
  styleUrl: './plan-editor.css',
})
export class PlanEditor implements OnInit {                                   
  exercises = signal<Exercise[]>([]);                                        
  editedPlan = signal<WorkoutPlan | null>(null);   // null = nowy plan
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
      [1, 2, 3, 4, 5, 6, 7].map(n => createDayGroup({ dayOfWeek: n, exercises: [] })),
      atLeastOneTrainingDay
    ),
  });

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private calculator: WorkoutCalculatorService,
  ) {}

  ngOnInit(): void {
    this.api.getExercises().subscribe(data => this.exercises.set(data));

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getPlan(Number(id)).subscribe(plan => this.loadPlan(plan));
    }
  }
  get hint(): TrainingHint {
    return this.calculator.getHint(this.form.controls.type.value);
  }
  // wpisuje dane planu do formularza
  private loadPlan(plan: WorkoutPlan): void {
    this.editedPlan.set(plan);
    this.form.patchValue({
      name: plan.name,
      type: plan.type,
      timeLimitMin: plan.timeLimitMin,
      warmupMin: plan.warmupMin,
    });
    this.form.setControl(
      'days',
      new FormArray(plan.days.map(day => createDayGroup(day)), atLeastOneTrainingDay)
    );
  }

  onSubmit(): void {
    const user = this.auth.currentUser();
    if (this.form.invalid || !user?.id) {
      this.form.markAllAsTouched();
      return;
    }

    const edited = this.editedPlan();
    const plan: WorkoutPlan = {
      ...this.form.getRawValue(),
      userId: user.id,
      createdAt: edited?.createdAt ?? new Date(),
    };

    const request = edited
      ? this.api.updatePlan({ ...plan, id: edited.id })   // edycja: PUT
      : this.api.addPlan(plan);                           // nowy: POST

    request.subscribe(() => this.router.navigate(['/plans']));
  }
}