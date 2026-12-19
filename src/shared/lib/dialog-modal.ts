import { DOCUMENT } from '@angular/common';
import { DestroyRef, ElementRef, Signal, inject } from '@angular/core';

/** Controle de um `<dialog>` modal nativo: abrir, fechar, clicar no fundo e trava de scroll da página. */
export interface DialogModal {
  open(): void;
  close(): void;
  /** Fecha ao clicar no fundo (o clique que atinge o próprio `<dialog>`, não o conteúdo). */
  onBackdropClick(event: MouseEvent): void;
  /** Ligar ao evento nativo `close` do `<dialog>` (inclui fechar com ESC): destrava o scroll. */
  onDialogClosed(): void;
}

/**
 * Lógica comum dos modais feitos com `<dialog>` (ajuda, configurações, preferências): `showModal()`, trava de scroll
 * do `body` enquanto aberto, fechar pelo fundo e destravar ao destruir o componente aberto (ex.: navegação por link interno).
 * Chamar no construtor/inicializador de campo, passando o `viewChild` do `<dialog>`.
 */
export function useDialogModal(dialog: Signal<ElementRef<HTMLDialogElement> | undefined>): DialogModal {
  const body = inject(DOCUMENT).body;
  const unlock = () => (body.style.overflow = '');
  inject(DestroyRef).onDestroy(unlock);

  const close = () => {
    dialog()?.nativeElement.close();
    unlock();
  };

  return {
    open: () => {
      dialog()?.nativeElement.showModal();
      body.style.overflow = 'hidden';
    },
    close,
    onBackdropClick: event => {
      if (event.target === dialog()?.nativeElement) close();
    },
    onDialogClosed: unlock
  };
}
