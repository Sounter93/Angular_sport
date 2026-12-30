import { Directive, Input } from '@angular/core';

@Directive({
  selector: '[appTimeLimit]',
  host: {
    '[class.over-limit]': 'isOver',
    '[class.near-limit]': 'isNear',              // NOWE
  },
})
export class TimeLimit {
  @Input({ required: true }) appTimeLimit = 0;   // czas w sekundach
  @Input() limitMin = 0;                         // limit w minutach
  @Input() warningMin = 12;                      // ostrzenganie od ilu

  get isOver(): boolean {
    return this.appTimeLimit > this.limitMin * 60;
  }


  get isNear(): boolean {
    const secondsLeft = this.limitMin * 60 - this.appTimeLimit;
    return !this.isOver && secondsLeft < this.warningMin * 60;
  }
}