import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterNavComponent } from 'widgets/footer-nav/ui/footer-nav.component';

/**
 * Layout das sessões de estudo (Shapes, Metrônomo…).
 * Exibe a navegação inferior no mobile; a Home fica fora dele, sem a barra.
 */
@Component({
  selector: 'app-tools-layout',
  imports: [RouterOutlet, FooterNavComponent],
  template: `
    <router-outlet />
    <app-footer-nav />
  `,
  styles: `
    :host {
      display: block;
      /* folga para o footer-nav fixo no mobile */
      padding-bottom: 4.5rem;
    }

    @media screen and (min-width: 700px) {
      :host {
        padding-bottom: 0;
      }
    }
  `
})
export class ToolsLayoutComponent {}
