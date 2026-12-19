/** Rota (sem barra inicial) e caminho da seção de leituras. */
export const LESSONS_ROUTE = 'leituras';
/** Rota antiga da seção (antes "Iniciantes"): só redireciona para `LESSONS_ROUTE`, para não quebrar links já compartilhados. */
export const LEGACY_LESSONS_ROUTE = 'iniciantes';
export const LESSONS_PATH = `/${LESSONS_ROUTE}`;

/** Slugs das aulas — fonte única para rotas, trilha e links dos dialogs de ajuda. */
export const LESSON_SLUGS = {
    parts: 'partes-da-guitarra',
    neck: 'braco-e-trastes',
    tuning: 'cordas-e-afinacao',
    pickups: 'captadores-e-controles',
    bridge: 'ponte-e-mecanicas',
    posture: 'postura-e-maos',
    family: 'guitarra-violao-e-baixo',
    reading: 'lendo-os-diagramas',
    notes: 'notas-e-cifras',
    semitones: 'tons-e-semitons',
    strings: 'cordas-e-trastes',
    fretboardMap: 'mapa-do-braco',
    intervals: 'intervalos',
    toneAndScale: 'tom-e-escala',
    scaleIntervals: 'intervalos-nas-escalas',
    chords: 'como-se-monta-um-acorde',
    harmonicField: 'campo-harmonico-e-funcoes',
    fifthsCycle: 'ciclo-das-quintas',
    fourthsCycle: 'ciclo-das-quartas',
    startFromOpen: 'partindo-da-corda-solta',
    fifthAndSeventh: 'casas-5-e-7',
    octaves: 'oitavas-entre-cordas',
    anchors: 'notas-ancora',
    combineShortcuts: 'juntando-os-atalhos',
    caged: 'sistema-caged'
} as const;

export const lessonPath = (slug: string): string => `${LESSONS_PATH}/${slug}`;

/** Segmento de rota das categorias de aulas: `/leituras/categoria/<slug>` (nunca colide com o slug de uma aula). */
export const LESSON_CATEGORY_ROUTE = 'categoria';

/** Slugs das categorias de aulas (um por `LessonGroupId`) — fonte única para rotas e links. */
export const LESSON_CATEGORY_SLUGS = {
    instrument: 'instrumento',
    theory: 'teoria-musical',
    fretboard: 'se-achando-no-braco'
} as const;

export const lessonCategoryPath = (slug: string): string => `${LESSONS_PATH}/${LESSON_CATEGORY_ROUTE}/${slug}`;
