/** Rota (sem barra inicial) e caminho da seção de iniciantes. */
export const LESSONS_ROUTE = 'iniciantes';
export const LESSONS_PATH = `/${LESSONS_ROUTE}`;

/** Slugs das lições — fonte única para rotas, trilha e links dos dialogs de ajuda. */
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
    scaleIntervals: 'intervalos-nas-escalas'
} as const;

export const lessonPath = (slug: string): string => `${LESSONS_PATH}/${slug}`;
