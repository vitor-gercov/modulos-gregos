import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { FooterNavComponent } from 'widgets/footer-nav/ui/footer-nav.component';

/**
 * Layout das sessões de estudo (Shapes, Metrônomo…).
 * Exibe a navegação inferior no mobile; a Home fica fora dele, sem a barra. A rota que declara
 * `data: { hideFooterNav: true }` (ex.: Notas no braço) também não mostra a barra.
 */
@Component({
  selector: 'app-tools-layout',
  imports: [RouterOutlet, FooterNavComponent],
  template: `
    <router-outlet />
    @if (!hideFooterNav()) {
    <app-footer-nav />
    }
  `,
  styles: `
    :host {
      display: block;
      /* folga para o footer-nav fixo no mobile */
      padding-bottom: 4.5rem;
    }

    :host(.tools-layout--no-footer-nav) {
      padding-bottom: 0;
    }

    @media screen and (min-width: 700px) {
      :host {
        padding-bottom: 0;
      }
    }
  `,
  host: { '[class.tools-layout--no-footer-nav]': 'hideFooterNav()' }
})
export class ToolsLayoutComponent {
  private readonly router = inject(Router);

  /** A rota ativa mais profunda pede para esconder a barra inferior (`data.hideFooterNav`). */
  protected readonly hideFooterNav = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.isHidden(this.router.routerState.snapshot.root))
    ),
    { initialValue: this.isHidden(this.router.routerState.snapshot.root) }
  );

  private isHidden(route: ActivatedRouteSnapshot): boolean {
    let current: ActivatedRouteSnapshot | null = route;
    let hidden = false;
    while (current) {
      hidden = current.data['hideFooterNav'] === true;
      current = current.firstChild;
    }
    return hidden;
  }
}
