import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { useDialogModal } from 'shared/lib/dialog-modal';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';
import { PreferencesService, STRING_COUNT_OPTIONS } from 'shared/lib/preferences.service';
import { Theme, ThemeService } from 'shared/lib/theme.service';
import { DominantHand } from 'shared/types/preferences.type';

/** Sidebar de preferências (mão dominante, quantidade de cordas, tema, volume), aberta pelo botão do header. */
@Component({
  selector: 'app-preferences-sidebar',
  templateUrl: './preferences-sidebar.component.html',
  styleUrls: ['./preferences-sidebar.component.css', '../../../../shared/ui/bottom-sheet/bottom-sheet.css']
})
export class PreferencesSidebarComponent {
  protected readonly preferences = inject(PreferencesService);
  protected readonly themeService = inject(ThemeService);
  private readonly feedback = inject(FeedbackSoundService);

  protected readonly hands: readonly { value: DominantHand; icon: string; label: string }[] = [
    { value: 'right_handed', icon: '👉', label: 'Sou destro' },
    { value: 'left_handed', icon: '👈', label: 'Sou canhoto' }
  ];
  protected readonly stringCounts = STRING_COUNT_OPTIONS;
  protected readonly themes: readonly { value: Theme; icon: string; label: string }[] = [
    { value: 'dark', icon: '🌙', label: 'Escuro' },
    { value: 'light', icon: '☀️', label: 'Claro' }
  ];

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private readonly modal = useDialogModal(this.dialog);

  protected onVolumeInput(event: Event): void {
    this.preferences.volume.set(Number((event.target as HTMLInputElement).value));
  }

  /** O iOS só libera o áudio dentro de um toque; o `change` do slider pode não contar como um. */
  unlockAudio(): void {
    this.feedback.unlock();
  }

  /** Ao soltar o slider, toca o jingle de acerto para a pessoa ouvir o volume escolhido. */
  protected previewVolume(): void {
    this.feedback.playCorrect();
  }

  open = this.modal.open;
  close = this.modal.close;
  onBackdropClick = this.modal.onBackdropClick;
  /** Disparado pelo evento nativo `close` do <dialog> (inclui fechar com ESC). */
  onDialogClosed = this.modal.onDialogClosed;
}
