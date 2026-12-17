import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, OnDestroy, inject, viewChild } from '@angular/core';
import { PreferencesService, STRING_COUNT_OPTIONS } from 'shared/lib/preferences.service';
import { Theme, ThemeService } from 'shared/lib/theme.service';
import { DominantHand } from 'shared/types/preferences.type';

/** Sidebar de preferências (mão dominante, quantidade de cordas, tema), aberta pelo botão do header. */
@Component({
  selector: 'app-preferences-sidebar',
  templateUrl: './preferences-sidebar.component.html',
  styleUrl: './preferences-sidebar.component.css'
})
export class PreferencesSidebarComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  protected readonly preferences = inject(PreferencesService);
  protected readonly themeService = inject(ThemeService);

  protected readonly hands: readonly { value: DominantHand; icon: string; label: string }[] = [
    { value: 'right_handed', icon: '👉', label: 'Sou destro' },
    { value: 'left_handed', icon: '👈', label: 'Sou canhoto' }
  ];
  protected readonly stringCounts = STRING_COUNT_OPTIONS;
  protected readonly themes: readonly { value: Theme; icon: string; label: string }[] = [
    { value: 'dark', icon: '🌙', label: 'Escuro' },
    { value: 'light', icon: '☀️', label: 'Claro' }
  ];

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(): void {
    this.dialog().nativeElement.showModal();
    this.document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.dialog().nativeElement.close();
    this.document.body.style.overflow = '';
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }

  /** Disparado pelo evento nativo `close` do <dialog> (inclui fechar com ESC). */
  onDialogClosed(): void {
    this.document.body.style.overflow = '';
  }

  ngOnDestroy(): void {
    this.document.body.style.overflow = '';
  }
}
