import { Injectable } from '@angular/core';
import {
  AccidentalsSectionComponent,
  AnchorNotesSectionComponent,
  CagedBenefitsSectionComponent,
  ChordBuildingSectionComponent,
  ChordProgressionsSectionComponent,
  CagedTriadsSectionComponent,
  ChordDegreesPracticeSectionComponent,
  OpenChordShapesSectionComponent,
  ChordTypesSectionComponent,
  CycleFretboardSectionComponent,
  FifthsCycleSectionComponent,
  Fret12SectionComponent,
  Fret5SectionComponent,
  Fret7SectionComponent,
  FindAnyNoteSectionComponent,
  FretboardMapSectionComponent,
  FretboardMethodSectionComponent,
  FourthsCycleSectionComponent,
  FretsSemitonesSectionComponent,
  HarmonicFieldSectionComponent,
  HarmonicFunctionsSectionComponent,
  IntervalsTableSectionComponent,
  KeySignaturesSectionComponent,
  MajorMinorSectionComponent,
  NaturalNotesSectionComponent,
  OctaveShapesSectionComponent,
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
import { LESSON_CATEGORY_SLUGS, LESSON_SLUGS } from 'shared/config';
import { CagedSystemSectionComponent } from '../ui/sections/caged-system-section/caged-system-section.component';
import { ReadingShapesSectionComponent } from '../ui/sections/reading-shapes-section/reading-shapes-section.component';
import { UsingShapesSectionComponent } from '../ui/sections/using-shapes-section/using-shapes-section.component';
import { Lesson, LessonGroup, LessonGroupWithLessons } from './lesson.model';

/**
 * Catálogo das aulas de Leituras: o que existe, em que ordem e como navegar entre elas.
 * Os dados são imutáveis e não há estado do usuário: as aulas são conteúdo de leitura.
 */
@Injectable({ providedIn: 'root' })
export class LessonsService {
  /**
   * Categorias de aulas, na ordem em que aparecem (e em que as aulas são numeradas).
   * Uma categoria sem aulas não é exibida.
   */
  private readonly lessonGroups: readonly LessonGroup[] = [
    {
      id: 'instrument',
      slug: LESSON_CATEGORY_SLUGS.instrument,
      icon: 'guitar',
      title: 'O instrumento',
      description: 'Conheça a guitarra: partes, afinação, postura e como ler os diagramas do site.'
    },
    {
      id: 'theory',
      slug: LESSON_CATEGORY_SLUGS.theory,
      icon: 'treble-clef',
      title: 'Teoria musical',
      description: 'Notas, tons e semitons, intervalos, escalas, acordes, campo harmônico e os ciclos das quintas e das quartas.'
    },
    {
      id: 'fretboard',
      slug: LESSON_CATEGORY_SLUGS.fretboard,
      icon: 'fretboard-diagram',
      title: 'Se achando no braço',
      description: 'Atalhos para encontrar qualquer nota sem decorar o braço inteiro: casas 12, 5 e 7, oitavas e notas âncora, e o sistema CAGED.'
    }
  ];

  /** Aulas na ordem de escrita. Dentro de cada grupo, esta é a ordem de estudo sugerida. */
  private readonly catalog: readonly Lesson[] = [
    {
      slug: LESSON_SLUGS.parts,
      group: 'instrument',
      icon: 'guitar',
      title: 'Partes da guitarra',
      summary: 'Cabeça, braço, corpo, captadores, ponte e controles',
      intro:
        'Antes de tocar, vale conhecer o instrumento. Veja o nome e a função de cada parte da guitarra, ' +
        'para entender o que as próximas aulas vão explicar com mais detalhe.',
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
    },
    {
      slug: LESSON_SLUGS.chords,
      group: 'theory',
      icon: 'shapes',
      title: 'Como se monta um acorde',
      summary: 'Tríades, acorde maior e menor e os tipos de acorde',
      intro:
        'Antes de falar em harmonia, você precisa saber o que é um acorde. Veja como ele é montado a partir de uma escala, ' +
        'o que diferencia o maior do menor e quais são os tipos de acorde mais usados.',
      sections: [
        ChordBuildingSectionComponent, MajorMinorSectionComponent, CagedTriadsSectionComponent, ChordTypesSectionComponent
      ]
    },
    {
      slug: LESSON_SLUGS.harmonicField,
      group: 'theory',
      icon: 'treble-clef',
      title: 'Campo harmônico e funções',
      summary: 'Tônica, subdominante e dominante, e como combinar acordes para dar o clima',
      intro:
        'Os acordes de uma música não aparecem ao acaso: eles formam uma família, o campo harmônico, e cada um tem um papel. ' +
        'Entenda tônica, subdominante e dominante e veja como combiná-los para criar o clima que você quer.',
      sections: [HarmonicFieldSectionComponent, HarmonicFunctionsSectionComponent, ChordProgressionsSectionComponent]
    },
    {
      slug: LESSON_SLUGS.fifthsCycle,
      group: 'theory',
      icon: 'cycle',
      title: 'Ciclo das quintas',
      summary: 'O círculo das 12 notas, as armaduras de clave e os tons vizinhos',
      intro:
        'Existe um mapa que organiza as 12 notas e as tonalidades de quinta em quinta. Veja como lê-lo, ' +
        'de onde vêm os sustenidos e bemóis de cada tom e por que tons vizinhos têm quase as mesmas notas.',
      sections: [FifthsCycleSectionComponent, KeySignaturesSectionComponent]
    },
    {
      slug: LESSON_SLUGS.fourthsCycle,
      group: 'theory',
      icon: 'cycle',
      title: 'Ciclo das quartas',
      summary: 'O mesmo círculo no sentido contrário e como percorrê-lo no braço',
      intro:
        'O ciclo das quartas é o ciclo das quintas lido ao contrário. Veja onde as quartas aparecem na música ' +
        'e como percorrê-las na guitarra.',
      sections: [FourthsCycleSectionComponent, CycleFretboardSectionComponent]
    },
    {
      slug: LESSON_SLUGS.startFromOpen,
      group: 'fretboard',
      icon: 'strings',
      title: 'Partindo da corda solta',
      summary: 'O método para se achar no braço e a casa 12',
      intro:
        'Decorar o braço inteiro não é o caminho. Aqui você aprende a achar qualquer nota partindo da corda solta, ' +
        'e vê o primeiro atalho: a casa 12 repete a corda solta.',
      sections: [FretboardMethodSectionComponent, Fret12SectionComponent],
      miniQuiz: { frets: [0, 12] }
    },
    {
      slug: LESSON_SLUGS.fifthAndSeventh,
      group: 'fretboard',
      icon: 'ruler',
      title: 'Cordas vizinhas: casas 5 e 7',
      summary: 'A nota da casa 5 e da casa 7 é a de uma corda vizinha solta',
      intro:
        'Cada corda tem duas vizinhas: uma mais aguda e uma mais grave. Duas casas guardam a nota da corda solta ' +
        'de cada uma delas: a 5 e a 7.',
      sections: [Fret5SectionComponent, Fret7SectionComponent],
      miniQuiz: { frets: [5, 7] }
    },
    {
      slug: LESSON_SLUGS.octaves,
      group: 'fretboard',
      icon: 'shapes',
      title: 'Oitavas entre cordas',
      summary: 'Duas cordas acima, duas casas à frente (três, se passar pela B)',
      intro:
        'A mesma nota aparece em vários lugares do braço. O jeito mais prático de pular entre eles é o desenho da oitava: ' +
        'duas cordas acima e duas casas à frente.',
      sections: [OctaveShapesSectionComponent]
    },
    {
      slug: LESSON_SLUGS.anchors,
      group: 'fretboard',
      icon: 'note',
      title: 'Notas âncora',
      summary: 'Decore a 6ª e a 5ª cordas e deduza o resto',
      intro:
        'Com os atalhos, basta conhecer bem duas cordas para se achar em todas as outras. ' +
        'Veja quais notas decorar e em que casas elas ficam.',
      sections: [AnchorNotesSectionComponent],
      miniQuiz: { stringIds: ['6ª', '5ª'], frets: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }
    },
    {
      slug: LESSON_SLUGS.combineShortcuts,
      group: 'fretboard',
      icon: 'fretboard-diagram',
      title: 'Juntando os atalhos',
      summary: 'Passo a passo para achar qualquer nota, com exemplos',
      intro:
        'Hora de combinar tudo: um roteiro simples para encontrar qualquer nota no braço, com dois exemplos resolvidos. ' +
        'Lembre que os atalhos valem para a afinação padrão.',
      sections: [FindAnyNoteSectionComponent],
      miniQuiz: { frets: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }
    },
    {
      slug: LESSON_SLUGS.caged,
      group: 'fretboard',
      icon: 'shapes',
      title: 'Sistema CAGED',
      summary: 'Cinco formas de acorde que mapeiam o braço inteiro, e o que você ganha com isso',
      intro:
        'Com os atalhos você acha qualquer nota. O CAGED vai além: organiza o braço em cinco posições encadeadas, ' +
        'nascidas dos acordes C, A, G, E e D. Veja como funciona e por que vale a pena estudá-lo.',
      sections: [
        CagedSystemSectionComponent, OpenChordShapesSectionComponent, ChordDegreesPracticeSectionComponent,
        CagedBenefitsSectionComponent
      ]
    }
  ];

  /** Todas as aulas, ordenadas por grupo (define a numeração, a trilha e a "próxima aula"). */
  readonly lessons: readonly Lesson[] = this.lessonGroups.flatMap(group =>
    this.catalog.filter(lesson => lesson.group === group.id)
  );

  /** Categorias que têm ao menos uma aula, já com as aulas de cada uma. */
  readonly groups: readonly LessonGroupWithLessons[] = this.lessonGroups
    .map(group => ({ ...group, lessons: this.lessons.filter(lesson => lesson.group === group.id) }))
    .filter(group => group.lessons.length > 0);

  get(slug: string): Lesson | undefined {
    return this.lessons.find(lesson => lesson.slug === slug);
  }

  /** Categoria pelo slug da rota; `undefined` se não existe (ou está sem aulas). */
  getGroup(slug: string): LessonGroupWithLessons | undefined {
    return this.groups.find(group => group.slug === slug);
  }

  /** Categoria à qual a aula pertence; `undefined` se o slug da aula não existe. */
  groupOf(lessonSlug: string): LessonGroupWithLessons | undefined {
    const lesson = this.get(lessonSlug);
    return lesson && this.groups.find(group => group.id === lesson.group);
  }

  /** Posição da aula na trilha, começando em 1; 0 quando o slug não existe. */
  numberOf(slug: string): number {
    return this.indexOf(slug) + 1;
  }

  next(slug: string): Lesson | undefined {
    const index = this.indexOf(slug);
    return index === -1 ? undefined : this.lessons[index + 1];
  }

  /** Aula anterior na trilha; `undefined` na primeira aula ou se o slug não existe. */
  previous(slug: string): Lesson | undefined {
    const index = this.indexOf(slug);
    return index > 0 ? this.lessons[index - 1] : undefined;
  }

  private indexOf(slug: string): number {
    return this.lessons.findIndex(lesson => lesson.slug === slug);
  }
}
