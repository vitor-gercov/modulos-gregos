import { Component, inject, input } from '@angular/core';
import { XpService } from 'shared/lib/xp.service';

/** Nível atual, XP ganho na sessão e progresso até o próximo nível (RN-XP-04). */
@Component({
  selector: 'app-xp-progress',
  templateUrl: './xp-progress.component.html',
  styleUrl: './xp-progress.component.css'
})
export class XpProgressComponent {
  /** XP ganho na sessão que acabou. */
  readonly gained = input.required<number>();

  protected readonly progress = inject(XpService).progress;
}
