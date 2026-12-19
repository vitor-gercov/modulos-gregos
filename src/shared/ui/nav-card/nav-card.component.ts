import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '../icon/icon.component';

/**
 * Card de navegação: ícone, texto e seta. Usado nas categorias e na trilha de Leituras e na Home.
 * Sem `link` vira um card desabilitado (ex.: "Em breve"). `variant="tile"` é o card da Home: na tela larga
 * fica na vertical, com a seta no canto.
 *
 * Uso: `<app-nav-card [link]="path" [icon]="icon" title="Aula" description="…" meta="Aula 3" />`
 */
@Component({
  selector: 'app-nav-card',
  imports: [NgTemplateOutlet, RouterLink, IconComponent],
  templateUrl: './nav-card.component.html',
  styleUrl: './nav-card.component.css'
})
export class NavCardComponent {
  readonly icon = input.required<IconName>();
  readonly title = input.required<string>();
  readonly description = input<string>();
  /** Linha pequena acima do título (ex.: "3 aulas", "Aula 4"). */
  readonly meta = input<string>();
  /** Selo ao lado do texto (ex.: "Em breve"). */
  readonly badge = input<string>();
  /** Destino do card; ausente = card desabilitado. */
  readonly link = input<string>();
  readonly variant = input<'list' | 'tile'>('list');
  /** Nível de título (aria) do nome do card, quando ele deve aparecer na estrutura da página. */
  readonly headingLevel = input<number>();
}
