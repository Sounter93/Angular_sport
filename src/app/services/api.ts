import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { User } from '../models/user';
import { Exercise } from '../models/exercise';
import { WorkoutPlan } from '../models/workout-plan';
import { WeightEntry } from '../models/weight-entry';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private url = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // ---------- USERS ----------
  login(username: string, password: string): Observable<User[]> {
    return this.http.get<User[]>(`${this.url}/users`, { params: { username, password } });
  }

  getUsersByName(username: string): Observable<User[]> {
    return this.http.get<User[]>(`${this.url}/users`, { params: { username } });
  }
  addUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.url}/users`, user);
  }

  // ---------- EXERCISES ----------
  getExercises(): Observable<Exercise[]> {
    return this.http.get<Exercise[]>(`${this.url}/exercises`);
  }

  getExercise(id: number): Observable<Exercise> {
    return this.http.get<Exercise>(`${this.url}/exercises/${id}`);
  }

  // ---------- PLANS ----------
  getPlans(userId: number): Observable<WorkoutPlan[]> {
    return this.http.get<WorkoutPlan[]>(`${this.url}/plans`, { params: { userId } })
      .pipe(map(plans => plans.map(p => this.toPlan(p))));
  }

  getPlan(id: number): Observable<WorkoutPlan> {
    return this.http.get<WorkoutPlan>(`${this.url}/plans/${id}`)
      .pipe(map(p => this.toPlan(p)));
  }

  addPlan(plan: WorkoutPlan): Observable<WorkoutPlan> {
    return this.http.post<WorkoutPlan>(`${this.url}/plans`, plan);
  }

  updatePlan(plan: WorkoutPlan): Observable<WorkoutPlan> {
    return this.http.put<WorkoutPlan>(`${this.url}/plans/${plan.id}`, plan);
  }

  deletePlan(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/plans/${id}`);
  }

  // ---------- WEIGHTS ----------
  getWeights(userId: number): Observable<WeightEntry[]> {
    return this.http.get<WeightEntry[]>(`${this.url}/weights`, { params: { userId } })
      .pipe(map(list => list.map(w => ({ ...w, date: new Date(w.date) }))));
  }

  addWeight(entry: WeightEntry): Observable<WeightEntry> {
    return this.http.post<WeightEntry>(`${this.url}/weights`, entry);
  }

  deleteWeight(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/weights/${id}`);
  }

  // tekst z JSON-a -> prawdziwy obiekt Date
  private toPlan(p: WorkoutPlan): WorkoutPlan {
    return { ...p, createdAt: new Date(p.createdAt) };
  }
}