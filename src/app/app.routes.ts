import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { PlanList } from './pages/plan-list/plan-list';
import { PlanEditor } from './pages/plan-editor/plan-editor';
import { PlanDetails } from './pages/plan-details/plan-details';
import { ExerciseList } from './pages/exercise-list/exercise-list';
import { ExerciseDetails } from './pages/exercise-details/exercise-details';
import { WeightPage } from './pages/weight-page/weight-page';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'plans', component: PlanList },
  { path: 'plans/new', component: PlanEditor },
  { path: 'plans/:id', component: PlanDetails },
  { path: 'plans/:id/edit', component: PlanEditor },
  { path: 'exercises', component: ExerciseList },
  { path: 'exercises/:id', component: ExerciseDetails },
  { path: 'weights', component: WeightPage },
  { path: '', redirectTo: 'plans', pathMatch: 'full' },
  { path: '**', redirectTo: 'plans' },
];