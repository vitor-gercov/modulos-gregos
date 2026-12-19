import { Component } from '@angular/core';
import { HOME_SECTION_ORDER, SECTIONS } from 'shared/config';
import { IconName } from 'shared/ui/icon/icon.component';
import { NavCardComponent } from 'shared/ui/nav-card/nav-card.component';
import { SpeechBubbleComponent } from 'shared/ui/speech-bubble/speech-bubble.component';

interface HomeCard {
  title: string;
  description: string;
  /** Nome de um arquivo em `src/assets/icons`. */
  icon: IconName;
  /** Ausente = card ainda indisponível (não navegável). */
  path?: string;
}

@Component({
  selector: 'app-home',
  imports: [NavCardComponent, SpeechBubbleComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  /** Um card por seção, na ordem de `HOME_SECTION_ORDER`; textos, ícones e caminhos vêm de `sections.const.ts`. */
  readonly cards: HomeCard[] = HOME_SECTION_ORDER.map(id => {
    const { label, description, icon, path } = SECTIONS[id];
    return { title: label, description, icon, path };
  });
}
