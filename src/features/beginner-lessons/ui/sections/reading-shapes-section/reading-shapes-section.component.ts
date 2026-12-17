import { Component, computed, inject } from '@angular/core';
import { CAGED } from 'entities/scale/model';
import { ShapeComponent } from 'entities/scale/ui/shape.component';
import { PreferencesService } from 'shared/lib/preferences.service';

@Component({
  selector: 'app-reading-shapes-section',
  imports: [ShapeComponent],
  templateUrl: './reading-shapes-section.component.html',
  styleUrl: './reading-shapes-section.component.css'
})
export class ReadingShapesSectionComponent {
  private readonly preferences = inject(PreferencesService);

  protected readonly tonic = 'C';
  protected readonly isLeft = computed(() => this.preferences.dominantHand() === 'left_handed');
  /** Diagrama no sentido da mão escolhida: espelhado para canhotos. */
  protected readonly shape = computed(() => new CAGED('major', this.preferences.dominantHand()).shapes[0]);
  /** Sentido de leitura das colunas (traste mais perto da cabeça → mais perto do corpo). */
  protected readonly direction = computed(() => (this.isLeft() ? 'da direita para a esquerda' : 'da esquerda para a direita'));
}
