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
  { path: 'login', component: Login, data: { title: 'Logowanie' } },
  { path: 'register', component: Register, data: { title: 'Rejestracja' } },

  { path: 'plans', component: PlanList, canActivate: [authGuard], data: { title: 'Moje plany' } },
  { path: 'plans/new', component: PlanEditor, canActivate: [authGuard], data: { title: 'Nowy plan' } },
  { path: 'plans/:id', component: PlanDetails, canActivate: [authGuard], data: { title: 'Plan' } },
  { path: 'plans/:id/edit', component: PlanEditor, canActivate: [authGuard], data: { title: 'Edycja planu' } },

  { path: 'exercises', component: ExerciseList, canActivate: [authGuard], data: { title: 'Baza ćwiczeń' } },
  { path: 'exercises/:id', component: ExerciseDetails, canActivate: [authGuard], data: { title: 'Ćwiczenie' } },

  { path: 'weights', component: WeightPage, canActivate: [authGuard], data: { title: 'Waga' } },

  { path: '', redirectTo: 'plans', pathMatch: 'full' },
  { path: '**', redirectTo: 'plans' },
];