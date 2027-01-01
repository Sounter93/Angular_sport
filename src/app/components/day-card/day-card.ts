import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Exercise } from '../../models/exercise';
import { TrainingDay } from '../../models/workout-plan';
import { WorkoutCalculatorService } from '../../services/workout-calculator';
import { DurationPipe } from '../../pipes/duration-pipe';
import { TimeLimit } from '../../directives/time-limit';

@Component({
  selector: 'app-day-card',
  imports: [RouterLink, DurationPipe, TimeLimit],
  templateUrl: './day-card.html',
  styleUrl: './day-card.css',
})
export class DayCard {
  @Input({ required: true }) day!: TrainingDay;
  @Input() exercises: Exercise[] = [];
  @Input() timeLimitMin = 60;
  @Input() warmupMin = 10;

  dayNames = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];

  constructor(private calculator: WorkoutCalculatorService) {}

  get dayName(): string {
    return this.dayNames[this.day.dayOfWeek - 1];
  }

  get seconds(): number {
    return this.calculator.daySeconds(this.day.exercises, this.exercises, this.warmupMin);
  }

  exerciseName(id: number): string {
    return this.exercises.find(e => e.id === id)?.name ?? '';
  }
}