import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

export const SITE_TITLE = 'Scales and Shapes.com';
/** Mesmo texto do `<meta name="description">` de `index.html` (usado quando a rota não define `description`). */
export const SITE_DESCRIPTION = 'Estude guitarra: shapes de escalas no braço em qualquer tom, aulas de leitura, quiz de notas, treino de ouvido e metrônomo.';

/**
 * Título da aba ("<página> | Scales and Shapes.com") e `<meta name="description">` por rota.
 * Sem `title` na rota (Home) fica só o nome do site; sem `description` fica a descrição do site.
 * A descrição vem de `data.description` ou de um `resolve: { description }` da rota folha.
 */
@Injectable({ providedIn: 'root' })
export class PageTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot);
    this.title.setTitle(pageTitle ? `${pageTitle} | ${SITE_TITLE}` : SITE_TITLE);
    this.meta.updateTag({ name: 'description', content: this.descriptionOf(snapshot) });
  }

  private descriptionOf(snapshot: RouterStateSnapshot): string {
    let route: ActivatedRouteSnapshot = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const description = route.data['description'];
    return typeof description === 'string' && description ? description : SITE_DESCRIPTION;
  }
}
