import { Component, model } from '@angular/core';
import { DominantHand } from 'shared/types/preferences.type';

export type { DominantHand };

@Component({
  selector: 'app-hand-toggle',
  templateUrl: './hand-toggle.component.html',
  styleUrl: './hand-toggle.component.css'
})
export class HandToggleComponent {
  hand = model<DominantHand>('right_handed');
}
