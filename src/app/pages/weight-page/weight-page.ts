import { Component, OnInit, computed, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';
import { WeightEntry } from '../../models/weight-entry';
import { WeightChart } from '../../components/weight-chart/weight-chart';

@Component({
  selector: 'app-weight-page',
  imports: [ReactiveFormsModule, DatePipe, WeightChart],
  templateUrl: './weight-page.html',
  styleUrl: './weight-page.css',
})
export class WeightPage implements OnInit {
  entries = signal<WeightEntry[]>([]);

  // od najstarszego: do wykresu
  sorted = computed(() =>
    [...this.entries()].sort((a, b) => a.date.getTime() - b.date.getTime())
  );

  // od najnowszego: do listy
  newestFirst = computed(() => [...this.sorted()].reverse());

  form = new FormGroup({
    date: new FormControl(new Date().toLocaleDateString('sv-SE'), {
      nonNullable: true,
      validators: [Validators.required],
    }),
    weight: new FormControl<number | null>(null, [
      Validators.required, Validators.min(30), Validators.max(300),
    ]),
    notes: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(200)],
    }),
  });

  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit(): void {
    const user = this.auth.currentUser();
    if (!user?.id) return;
    this.api.getWeights(user.id).subscribe(data => this.entries.set(data));
  }

  onSubmit(): void {
    const user = this.auth.currentUser();
    if (this.form.invalid || !user?.id) {
      this.form.markAllAsTouched();
      return;
    }

    const { date, weight, notes } = this.form.getRawValue();
    const entry: WeightEntry = { userId: user.id, date: new Date(date), weight: weight!, notes };

    this.api.addWeight(entry).subscribe(saved => {
      this.entries.update(list => [...list, { ...saved, date: new Date(saved.date) }]);
      this.form.reset();
    });
  }

  deleteEntry(entry: WeightEntry): void {
    if (!confirm('Usunąć ten pomiar?')) return;

    this.api.deleteWeight(entry.id!).subscribe(() => {
      this.entries.update(list => list.filter(e => e.id !== entry.id));
    });
  }
}