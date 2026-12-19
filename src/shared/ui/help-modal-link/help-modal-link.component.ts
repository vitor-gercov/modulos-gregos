import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Link de rodapé para dialogs de ajuda (ex.: "Ver aula completa"). */
@Component({
  selector: 'app-help-modal-link',
  imports: [RouterLink],
  templateUrl: './help-modal-link.component.html',
  styleUrl: './help-modal-link.component.css'
})
export class HelpModalLinkComponent {
  path = input.required<string>();
  label = input<string>('Ver aula completa');
}
