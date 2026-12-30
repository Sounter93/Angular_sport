import { Pipe, PipeTransform } from '@angular/core';
import { TrainingType } from '../models/exercise';

@Pipe({ name: 'categoryLabel' })
export class CategoryLabelPipe implements PipeTransform {
  transform(value: TrainingType): string {
    const labels: Record<TrainingType, string> = {
      silowy: 'Siłowy',
      hipertrofia: 'Hipertrofia',
      wytrzymalosc: 'Wytrzymałość',
      cardio: 'Cardio',
    };
    return labels[value];
  }
}