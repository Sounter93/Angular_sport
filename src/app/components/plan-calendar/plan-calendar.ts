import { Component, Input } from '@angular/core';
import { Exercise } from '../../models/exercise';
import { WorkoutPlan } from '../../models/workout-plan';
import { DayCard } from '../day-card/day-card';

@Component({
  selector: 'app-plan-calendar',
  imports: [DayCard],
  templateUrl: './plan-calendar.html',
  styleUrl: './plan-calendar.css',
})
export class PlanCalendar {
  @Input({ required: true }) plan!: WorkoutPlan;
  @Input() exercises: Exercise[] = [];
}