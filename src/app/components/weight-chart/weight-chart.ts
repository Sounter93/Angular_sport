import {
  AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, ViewChild,
} from '@angular/core';
import Chart from 'chart.js/auto';
import { WeightEntry } from '../../models/weight-entry';

@Component({
  selector: 'app-weight-chart',
  templateUrl: './weight-chart.html',
  styleUrl: './weight-chart.css',
})
export class WeightChart implements AfterViewInit, OnChanges, OnDestroy {
  @Input() entries: WeightEntry[] = [];
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;

  private chart?: Chart;

  // rysujemy
  ngAfterViewInit(): void {
    this.chart = new Chart(this.canvas.nativeElement, {
      type: 'line',
      data: {
        labels: [],
        datasets: [{
          label: 'Waga (kg)',
          data: [],
          borderColor: '#059669',
          backgroundColor: '#059669',
          tension: 0.2,
        }],
      },
      options: {
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
      },
    });
    this.updateChart();
  }

  // refresh po zmianie danych
  ngOnChanges(): void {
    this.updateChart();
  }

  // wwyjscie clean
  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  private updateChart(): void {
    if (!this.chart) return;
    this.chart.data.labels = this.entries.map(e => e.date.toLocaleDateString('pl-PL'));
    this.chart.data.datasets[0].data = this.entries.map(e => e.weight);
    this.chart.update();
  }
}