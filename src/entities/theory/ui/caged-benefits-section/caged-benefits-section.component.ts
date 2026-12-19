import { Component } from '@angular/core';
import { HelpModalLinkComponent } from 'shared/ui/help-modal-link/help-modal-link.component';

interface CagedBenefit {
  tag: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-caged-benefits-section',
  imports: [HelpModalLinkComponent],
  templateUrl: './caged-benefits-section.component.html',
  styleUrl: './caged-benefits-section.component.css'
})
export class CagedBenefitsSectionComponent {
  protected readonly benefits: readonly CagedBenefit[] = [
    {
      tag: 'Visão geral',
      title: 'Enxergar o braço inteiro',
      text: 'Em vez de decorar desenhos soltos, você passa a ver cinco posições conectadas que cobrem o braço de ponta a ponta e se repetem na casa 12.'
    },
    {
      tag: 'Menos decoreba',
      title: 'Partir do que você já sabe',
      text: 'As cinco formas nascem de acordes abertos que a maioria já toca. É um mapa novo feito com peças conhecidas.'
    },
    {
      tag: 'Qualquer tom',
      title: 'Um mapa, doze tons',
      text: 'A ordem das formas não muda. Para trocar de tom, basta achar a tônica e deslizar o mesmo conjunto de posições.'
    },
    {
      tag: 'Harmonia e melodia',
      title: 'Acorde e escala no mesmo lugar',
      text: 'Cada forma de acorde mora dentro de uma posição da escala. Dá para solar sabendo onde estão as notas do acorde (tônica, terça e quinta) e mirar nelas.'
    },
    {
      tag: 'Liberdade',
      title: 'O mesmo acorde em vários lugares',
      text: 'Você escolhe a região do braço: mais grave ou mais aguda, perto do acorde anterior ou do próximo, evitando saltos grandes com a mão.'
    },
    {
      tag: 'Estudo',
      title: 'Uma base para o resto',
      text: 'Escalas, arpejos e inversões se organizam sobre as mesmas cinco posições, o que torna o estudo mais ordenado.'
    }
  ];
}
