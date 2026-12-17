import { Component, computed, input } from '@angular/core';

/** Selo de novo recorde de tempo médio, mostrado na tela de resultado do quiz. */
@Component({
  selector: 'app-record-badge',
  templateUrl: './record-badge.component.html',
  styleUrl: './record-badge.component.css'
})
export class RecordBadgeComponent {
  /** Novo tempo médio, em segundos. */
  readonly seconds = input.required<number>();
  /** Recorde anterior, em segundos. */
  readonly previous = input.required<number>();

  protected readonly current = computed(() => this.format(this.seconds()));
  protected readonly before = computed(() => this.format(this.previous()));

  private format(value: number): string {
    return value.toFixed(1).replace('.', ',');
  }
}
