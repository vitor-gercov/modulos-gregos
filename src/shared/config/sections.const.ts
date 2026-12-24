import type { IconName } from 'shared/ui/icon/icon.component';
import { LESSONS_PATH } from './lessons.const';

/** Seção do site: um destino de navegação (header, barra inferior mobile e cards da Home). */
export interface SiteSection {
    /** Nome exibido no menu, nos cards, na barra inferior e no título da aba. */
    label: string;
    /** Caminho público, com barra inicial. */
    path: string;
    /** Nome de um arquivo em `src/assets/icons`. */
    icon: IconName;
    /** Texto do card da Home. */
    description: string;
    /** `true` = aparece na barra inferior mobile (RN-NAV-03). */
    inFooterNav: boolean;
}

/** Fonte única das seções. A ordem do array é a do menu do header; a da Home está em `HOME_SECTION_ORDER`. */
export const SECTIONS = {
    lessons: {
        label: 'Leituras',
        path: LESSONS_PATH,
        icon: 'book',
        description: 'Aulas de leitura sobre o instrumento e a teoria musical, passo a passo.',
        inFooterNav: false
    },
    shapes: {
        label: 'Shapes',
        path: '/shapes',
        icon: 'shapes',
        description: 'Veja os shapes de escalas no braço da guitarra, em qualquer tom.',
        inFooterNav: true
    },
    fretboardNotes: {
        label: 'Notas no braço',
        path: '/notas-no-braco',
        icon: 'fretboard-diagram',
        description: 'Aprenda onde cada nota fica no braço da guitarra.',
        inFooterNav: false
    },
    chordIntervals: {
        label: 'Intervalos nos acordes',
        path: '/intervalos-nos-acordes',
        icon: 'neck',
        description: 'Ache a tônica, a terça e a quinta em acordes maiores e menores.',
        inFooterNav: false
    },
    earTraining: {
        label: 'Treino de ouvido',
        path: '/treino-de-ouvido',
        icon: 'ear',
        description: 'Descubra notas, intervalos e mais apenas pelo som.',
        inFooterNav: false
    },
    metronome: {
        label: 'Metrônomo',
        path: '/metronomo',
        icon: 'metronome',
        description: 'Defina o andamento e pratique no tempo certo.',
        inFooterNav: true
    }
} as const satisfies Record<string, SiteSection>;

export type SectionId = keyof typeof SECTIONS;

/** Seções na ordem do menu do header. */
export const HEADER_SECTIONS: readonly SiteSection[] = Object.values(SECTIONS);

/** Seções da barra inferior mobile (as marcadas com `inFooterNav`). */
export const FOOTER_SECTIONS: readonly SiteSection[] = HEADER_SECTIONS.filter(section => section.inFooterNav);

/** Ordem dos cards da Home (RN-NAV-01). */
export const HOME_SECTION_ORDER: readonly SectionId[] = ['lessons', 'shapes', 'metronome', 'fretboardNotes', 'chordIntervals', 'earTraining'];
