import { Injectable, signal } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api';
import { User } from '../models/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // user albo null
  currentUser = signal<User | null>(this.loadUser());

  constructor(private api: ApiService) {}

  login(username: string, password: string): Observable<boolean> {
    return this.api.login(username, password).pipe(
      map(users => {
        if (users.length === 0) {
          return false;               // zle dane
        }
        this.saveUser(users[0]);      // dobre dane
        return true;
      })
    );
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('user');
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  private saveUser(user: User): void {
    this.currentUser.set(user);
    localStorage.setItem('user', JSON.stringify(user));
  }

  private loadUser(): User | null {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  }
}