import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LESSONS_PATH } from 'shared/config';
import { IconComponent, IconName } from 'shared/ui/icon/icon.component';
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
  imports: [NgTemplateOutlet, RouterLink, IconComponent, SpeechBubbleComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  readonly cards: HomeCard[] = [
    {
      title: 'Leituras',
      description: 'Aulas de leitura sobre o instrumento e a teoria musical, passo a passo.',
      icon: 'book',
      path: LESSONS_PATH
    },
    {
      title: 'Shapes',
      description: 'Veja os shapes de escalas no braço da guitarra, em qualquer tom.',
      icon: 'shapes',
      path: '/shapes'
    },
    {
      title: 'Metrônomo',
      description: 'Defina o andamento e pratique no tempo certo.',
      icon: 'metronome',
      path: '/metronomo'
    },
    {
      title: 'Notas no braço',
      description: 'Aprenda onde cada nota fica no braço da guitarra.',
      icon: 'fretboard-diagram',
      path: '/notas-no-braco'
    },
    {
      title: 'Treino de ouvido',
      description: 'Descubra notas, intervalos e mais apenas pelo som.',
      icon: 'ear'
    }
  ];
}
