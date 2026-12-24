import { Component, ElementRef, input, viewChild } from '@angular/core';
import { useDialogModal } from 'shared/lib/dialog-modal';
import { HelpModalLinkComponent } from '../help-modal-link/help-modal-link.component';

@Component({
  selector: 'app-help-modal',
  imports: [HelpModalLinkComponent],
  templateUrl: './help-modal.component.html',
  styleUrls: ['./help-modal.component.css', '../bottom-sheet/bottom-sheet.css']
})
export class HelpModalComponent {
  label = input.required<string>();
  ariaLabel = input<string>('');
  title = input.required<string>();
  subtitle = input<string>('');
  /** Mantém o texto do botão visível também no mobile (útil quando há mais de um botão de ajuda lado a lado). */
  alwaysShowLabel = input(false);
  /** Ícone do botão: "?" (ajuda, padrão), engrenagem (configurações) ou nenhum (botões de "Material de apoio"). */
  triggerIcon = input<'help' | 'settings' | 'none'>('help');
  /** Botão circular só com o ícone; o texto de `label` vira apenas o rótulo acessível (use `ariaLabel`). */
  iconOnly = input(false);
  /** Rota da aula relacionada: mostra o link "Ver aula completa" no rodapé (e fecha o modal ao seguir). */
  lessonPath = input<string | null>(null);

  private dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private readonly modal = useDialogModal(this.dialog);

  open = this.modal.open;
  close = this.modal.close;
  onBackdropClick = this.modal.onBackdropClick;
  /** Disparado pelo evento nativo `close` do <dialog> (inclui fechar com ESC). */
  onDialogClosed = this.modal.onDialogClosed;
}
