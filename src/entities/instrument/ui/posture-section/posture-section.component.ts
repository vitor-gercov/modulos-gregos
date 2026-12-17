import { Component, computed, inject } from '@angular/core';
import { PreferencesService } from 'shared/lib/preferences.service';

@Component({
  selector: 'app-posture-section',
  templateUrl: './posture-section.component.html',
  styleUrl: './posture-section.component.css'
})
export class PostureSectionComponent {
  private readonly preferences = inject(PreferencesService);

  /** Destros apoiam o corpo na coxa direita; canhotos, na esquerda. */
  readonly thigh = computed(() => (this.preferences.dominantHand() === 'left_handed' ? 'esquerda' : 'direita'));
}
