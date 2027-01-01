import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  form = new FormGroup({
    username: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^(?=.*\d).{8,}$/)],
    }),
    acceptTerms: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });
  usernameTaken = signal(false);
  constructor(private api: ApiService, private router: Router) {}

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();   // bledy przy wszystkich
      return;                         // 0
    }

    const { username, email, password } = this.form.getRawValue();

        this.api.getUsersByName(username).subscribe(users => {
      if (users.length > 0) {
        this.usernameTaken.set(true);     // nazwa zajęta: nie zapisuj
        return;
      }
      this.api.addUser({ username, email, password }).subscribe(() => {
        this.router.navigate(['/login']);
      });
    });

  }
}