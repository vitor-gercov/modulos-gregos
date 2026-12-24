import { Component, computed, inject, input } from '@angular/core';
import { levelProgress } from 'shared/lib/xp';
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

  private readonly xp = inject(XpService);
  protected readonly progress = this.xp.progress;
  /** O XP desta sessão fez a pessoa passar de nível (RN-XP-05). */
  protected readonly leveledUp = computed(
    () => this.progress().level > levelProgress(this.xp.totalXp() - this.gained()).level
  );
}
