import { Injectable } from '@angular/core';
import {
  AccidentalsSectionComponent,
  FretboardMapSectionComponent,
  FretsSemitonesSectionComponent,
  IntervalsTableSectionComponent,
  NaturalNotesSectionComponent,
  OpenStringsSectionComponent,
  ScaleConceptSectionComponent,
  ScaleIntervalsSectionComponent,
  TonesSemitonesSectionComponent,
  TonicSectionComponent
} from 'entities/theory/ui';
import { IntervalShapesSectionComponent } from 'entities/scale/ui/interval-shapes-section/interval-shapes-section.component';
import {
  BridgeSectionComponent,
  ControlsSectionComponent,
  FretBasicsSectionComponent,
  FretMarkersSectionComponent,
  GuitarPartsSectionComponent,
  HandsSectionComponent,
  InstrumentComparisonSectionComponent,
  PickupPositionSectionComponent,
  PickupsSectionComponent,
  PostureSectionComponent,
  SetupSectionComponent,
  SharedConceptsSectionComponent,
  StringNumbersSectionComponent,
  TunersSectionComponent,
  TuningByEarSectionComponent,
  TuningSectionComponent
} from 'entities/instrument/ui';
import { LESSON_SLUGS } from 'shared/config';
import { ReadingShapesSectionComponent } from '../ui/sections/reading-shapes-section/reading-shapes-section.component';
import { UsingShapesSectionComponent } from '../ui/sections/using-shapes-section/using-shapes-section.component';
import { Lesson, LessonGroup, LessonGroupWithLessons } from './lesson.model';

/**
 * Catálogo das lições de iniciantes: o que existe, em que ordem e como navegar entre elas.
 * Os dados são imutáveis e não há estado do usuário: as lições são conteúdo de leitura.
 */
@Injectable({ providedIn: 'root' })
export class LessonsService {
  /**
   * Grupos da trilha, na ordem em que aparecem (e em que as lições são numeradas).
   * Um grupo sem lições não é exibido.
   */
  private readonly lessonGroups: readonly LessonGroup[] = [
    { id: 'instrument', title: 'O instrumento' },
    { id: 'theory', title: 'Teoria musical' }
  ];

  /** Lições na ordem de escrita. Dentro de cada grupo, esta é a ordem de estudo sugerida. */
  private readonly catalog: readonly Lesson[] = [
    {
      slug: LESSON_SLUGS.parts,
      group: 'instrument',
      icon: 'guitar',
      title: 'Partes da guitarra',
      summary: 'Cabeça, braço, corpo, captadores, ponte e controles',
      intro:
        'Antes de tocar, vale conhecer o instrumento. Veja o nome e a função de cada parte da guitarra, ' +
        'para entender o que as próximas lições vão explicar com mais detalhe.',
      sections: [GuitarPartsSectionComponent]
    },
    {
      slug: LESSON_SLUGS.neck,
      group: 'instrument',
      icon: 'neck',
      title: 'O braço: trastes e casas',
      summary: 'Pestana, trastes, casas e as marcações do braço',
      intro:
        'O braço é onde você passa a maior parte do tempo. Aqui você aprende a diferença entre traste e casa, ' +
        'e como as marcações ajudam a se localizar.',
      sections: [FretBasicsSectionComponent, FretMarkersSectionComponent]
    },
    {
      slug: LESSON_SLUGS.tuning,
      group: 'instrument',
      icon: 'guitar-head',
      title: 'Cordas e afinação',
      summary: 'Numeração das cordas, afinação padrão e como afinar',
      intro:
        'Uma guitarra desafinada soa errado mesmo com tudo certo nas mãos. Veja como as cordas são numeradas, ' +
        'qual é a afinação padrão e como chegar nela.',
      sections: [StringNumbersSectionComponent, TuningSectionComponent, TuningByEarSectionComponent]
    },
    {
      slug: LESSON_SLUGS.pickups,
      group: 'instrument',
      icon: 'pickup',
      title: 'Captadores e controles',
      summary: 'Single coil, humbucker, posição do captador e botões',
      intro:
        'Na guitarra elétrica, boa parte do timbre vem dos captadores e dos controles. ' +
        'Veja o que cada um faz.',
      sections: [PickupsSectionComponent, PickupPositionSectionComponent, ControlsSectionComponent]
    },
    {
      slug: LESSON_SLUGS.bridge,
      group: 'instrument',
      icon: 'bridge',
      title: 'Ponte e mecânicas',
      summary: 'Tipos de ponte, tensão das cordas e noções de regulagem',
      intro:
        'A ponte e as mecânicas ficam nas pontas das cordas e controlam a tensão, a afinação e a precisão das notas.',
      sections: [BridgeSectionComponent, TunersSectionComponent, SetupSectionComponent]
    },
    {
      slug: LESSON_SLUGS.posture,
      group: 'instrument',
      icon: 'hand',
      title: 'Postura e mãos',
      summary: 'Como sentar, como segurar e quais dedos usar',
      intro:
        'Tocar com boa postura evita dor e ajuda a progredir mais rápido. Veja também como numerar os dedos e usar a palheta.',
      sections: [PostureSectionComponent, HandsSectionComponent]
    },
    {
      slug: LESSON_SLUGS.family,
      group: 'instrument',
      icon: 'guitar',
      title: 'Guitarra, violão e baixo',
      summary: 'O que muda e o que é igual entre os três instrumentos',
      intro:
        'Este site foi pensado para guitarra, mas boa parte do conteúdo vale também para violão e baixo. ' +
        'Veja o que eles têm em comum e no que se diferenciam.',
      sections: [InstrumentComparisonSectionComponent, SharedConceptsSectionComponent]
    },
    {
      slug: LESSON_SLUGS.reading,
      group: 'instrument',
      icon: 'book',
      title: 'Lendo os diagramas',
      summary: 'Como interpretar e usar os shapes do site',
      intro:
        'Para encerrar o grupo do instrumento, aprenda a ler os diagramas de escala deste site e a levá-los para o braço.',
      sections: [ReadingShapesSectionComponent, UsingShapesSectionComponent]
    },
    {
      slug: LESSON_SLUGS.notes,
      group: 'theory',
      icon: 'note',
      title: 'Notas e cifras',
      summary: 'Nomes das notas, cifras e acidentes (sustenido e bemol)',
      intro:
        'Cada nota tem dois nomes: o nome em sílabas (Dó, Ré, Mi…) e a cifra, que usa letras (C, D, E…). ' +
        'Aqui você vê a equivalência entre os dois e aprende o que são sustenidos e bemóis.',
      sections: [NaturalNotesSectionComponent, AccidentalsSectionComponent]
    },
    {
      slug: LESSON_SLUGS.semitones,
      group: 'theory',
      icon: 'ruler',
      title: 'Tons e semitons',
      summary: 'A menor distância entre duas notas e como medi-la',
      intro:
        'Antes de falar em intervalos e escalas, você precisa saber medir a distância entre duas notas. ' +
        'Essa medida é feita em tons e semitons.',
      sections: [TonesSemitonesSectionComponent]
    },
    {
      slug: LESSON_SLUGS.strings,
      group: 'theory',
      icon: 'strings',
      title: 'Notas nas cordas',
      summary: 'Como cada corda solta e cada traste definem uma nota',
      intro:
        'Na afinação padrão, cada corda solta produz uma nota de referência. A partir dela, cada traste ' +
        'sobe 1 semitom — e com isso você consegue descobrir qualquer nota no braço.',
      sections: [OpenStringsSectionComponent, FretsSemitonesSectionComponent]
    },
    {
      slug: LESSON_SLUGS.fretboardMap,
      group: 'theory',
      icon: 'shapes',
      title: 'Mapa do braço',
      summary: 'Onde está cada nota nos 12 primeiros trastes',
      intro:
        'Você já sabe que cada traste sobe um semitom. Agora veja tudo junto, em um mapa dos 12 primeiros ' +
        'trastes, e use-o sempre que precisar localizar uma nota.',
      sections: [FretboardMapSectionComponent]
    },
    {
      slug: LESSON_SLUGS.intervals,
      group: 'theory',
      icon: 'stopwatch',
      title: 'Intervalos',
      summary: 'A distância entre duas notas, em semitons',
      intro:
        'Um intervalo é a distância entre duas notas. Na guitarra ou baixo, cada traste equivale a meio tom (½T). ' +
        'Os símbolos desta tabela são os mesmos que aparecem sob as notas da escala na tela de Shapes.',
      sections: [IntervalsTableSectionComponent]
    },
    {
      slug: LESSON_SLUGS.toneAndScale,
      group: 'theory',
      icon: 'treble-clef',
      title: 'Tom e escala',
      summary: 'Tônica e tipos de escala: maior, pentatônica e penta blues',
      intro:
        'Escolher um tom e uma escala é o primeiro passo para tocar qualquer shape. ' +
        'Veja o que cada um significa.',
      sections: [TonicSectionComponent, ScaleConceptSectionComponent]
    },
    {
      slug: LESSON_SLUGS.scaleIntervals,
      group: 'theory',
      icon: 'shapes',
      title: 'Intervalos nas escalas',
      summary: 'Quais intervalos formam cada escala e como achá-los no braço',
      intro:
        'Cada escala é formada por um conjunto de intervalos a partir da tônica. ' +
        'Veja quais são e como encontrá-los no braço usando um shape de 3 cordas.',
      sections: [ScaleIntervalsSectionComponent, IntervalShapesSectionComponent]
    }
  ];

  /** Todas as lições, ordenadas por grupo (define a numeração, a trilha e a "próxima lição"). */
  readonly lessons: readonly Lesson[] = this.lessonGroups.flatMap(group =>
    this.catalog.filter(lesson => lesson.group === group.id)
  );

  /** Grupos que têm ao menos uma lição, já com as lições de cada um. */
  readonly groups: readonly LessonGroupWithLessons[] = this.lessonGroups
    .map(group => ({ ...group, lessons: this.lessons.filter(lesson => lesson.group === group.id) }))
    .filter(group => group.lessons.length > 0);

  get(slug: string): Lesson | undefined {
    return this.lessons.find(lesson => lesson.slug === slug);
  }

  /** Posição da lição na trilha, começando em 1; 0 quando o slug não existe. */
  numberOf(slug: string): number {
    return this.indexOf(slug) + 1;
  }

  next(slug: string): Lesson | undefined {
    const index = this.indexOf(slug);
    return index === -1 ? undefined : this.lessons[index + 1];
  }

  /** Lição anterior na trilha; `undefined` na primeira lição ou se o slug não existe. */
  previous(slug: string): Lesson | undefined {
    const index = this.indexOf(slug);
    return index > 0 ? this.lessons[index - 1] : undefined;
  }

  private indexOf(slug: string): number {
    return this.lessons.findIndex(lesson => lesson.slug === slug);
  }
}
