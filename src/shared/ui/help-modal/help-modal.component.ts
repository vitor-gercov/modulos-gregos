import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, OnDestroy, inject, input, viewChild } from '@angular/core';

@Component({
  selector: 'app-help-modal',
  templateUrl: './help-modal.component.html',
  styleUrl: './help-modal.component.css'
})
export class HelpModalComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);

  label = input.required<string>();
  ariaLabel = input<string>('');
  title = input.required<string>();
  subtitle = input<string>('');
  /** Mantém o texto do botão visível também no mobile (útil quando há mais de um botão de ajuda lado a lado). */
  alwaysShowLabel = input(false);
  /** Ícone do botão: "?" (ajuda, padrão) ou engrenagem (configurações). */
  triggerIcon = input<'help' | 'settings'>('help');
  /** Botão circular só com o ícone; o texto de `label` vira apenas o rótulo acessível (use `ariaLabel`). */
  iconOnly = input(false);

  private dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  open(): void {
    this.dialog()?.nativeElement.showModal();
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.dialog()?.nativeElement.close();
    document.body.style.overflow = '';
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) {
      this.close();
    }
  }

  /** Disparado pelo evento nativo `close` do <dialog> (inclui fechar com ESC). */
  onDialogClosed(): void {
    this.document.body.style.overflow = '';
  }

  ngOnDestroy(): void {
    // Evita deixar a página travada se o modal for destruído aberto (ex.: navegação por link interno).
    this.document.body.style.overflow = '';
  }
}
