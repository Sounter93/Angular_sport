import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'duration' })
export class DurationPipe implements PipeTransform {
  transform(seconds: number): string {
    const totalMin = Math.ceil(seconds / 60);
    const hours = Math.floor(totalMin / 60);
    const minutes = totalMin % 60;

    if (hours === 0) {
      return `${minutes} min`;
    }
    return `${hours} h ${String(minutes).padStart(2, '0')} min`;
  }
}