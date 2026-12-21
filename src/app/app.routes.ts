import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { PlanList } from './pages/plan-list/plan-list';
import { PlanEditor } from './pages/plan-editor/plan-editor';
import { PlanDetails } from './pages/plan-details/plan-details';
import { ExerciseList } from './pages/exercise-list/exercise-list';
import { ExerciseDetails } from './pages/exercise-details/exercise-details';
import { WeightPage } from './pages/weight-page/weight-page';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'plans', component: PlanList, canActivate: [authGuard] },
  { path: 'plans/new', component: PlanEditor, canActivate: [authGuard] },
  { path: 'plans/:id', component: PlanDetails, canActivate: [authGuard] },
  { path: 'plans/:id/edit', component: PlanEditor, canActivate: [authGuard] },
  { path: 'exercises', component: ExerciseList, canActivate: [authGuard] },
  { path: 'exercises/:id', component: ExerciseDetails, canActivate: [authGuard] },
  { path: 'weights', component: WeightPage, canActivate: [authGuard] },
  { path: '', redirectTo: 'plans', pathMatch: 'full' },
  { path: '**', redirectTo: 'plans' },
];