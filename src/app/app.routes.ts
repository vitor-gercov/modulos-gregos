import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { LessonsService } from 'features/beginner-lessons/model/lessons.service';
import { HomeComponent } from 'pages/home/ui/home.component';
import { ShapesComponent } from 'pages/shapes/ui/shapes.component';
import { LEGACY_LESSONS_ROUTE, LESSONS_ROUTE, LESSON_CATEGORY_ROUTE, LESSON_CATEGORY_SLUGS, LESSON_SLUGS, SECTIONS } from 'shared/config';
import { ToolsLayoutComponent } from './layouts/tools-layout.component';

/** Título da aba de uma aula ou categoria, lido do catálogo pelo `slug` da rota. */
const lessonTitle = (slug: string): ResolveFn<string> => () => inject(LessonsService).get(slug)?.title ?? 'Aula';
const categoryTitle = (slug: string): ResolveFn<string> => () => inject(LessonsService).getGroup(slug)?.title ?? 'Categoria';
/** Descrição da página (`<meta name="description">`): resumo da aula e descrição da categoria, do catálogo. */
const lessonDescription = (slug: string): ResolveFn<string> => () => inject(LessonsService).get(slug)?.summary ?? '';
const categoryDescription = (slug: string): ResolveFn<string> => () => inject(LessonsService).getGroup(slug)?.description ?? '';

export const routes: Routes = [
    // URLs antigas da seção (antes "Iniciantes") redirecionam para as de Leituras
    { path: LEGACY_LESSONS_ROUTE, pathMatch: 'full', redirectTo: LESSONS_ROUTE },
    { path: `${LEGACY_LESSONS_ROUTE}/${LESSON_CATEGORY_ROUTE}/:slug`, redirectTo: `${LESSONS_ROUTE}/${LESSON_CATEGORY_ROUTE}/:slug` },
    { path: `${LEGACY_LESSONS_ROUTE}/:slug`, redirectTo: `${LESSONS_ROUTE}/:slug` },
    {
        path: '',
        pathMatch: 'full',
        component: HomeComponent
    },
    {
        // Sessões de estudo: compartilham a navegação inferior (mobile)
        path: '',
        component: ToolsLayoutComponent,
        children: [
            {
                path: LESSONS_ROUTE,
                title: SECTIONS.lessons.label,
                data: { hideFooterNav: true, description: 'Aulas de guitarra para ler no seu ritmo: o instrumento, teoria musical e como se achar no braço.' },
                loadComponent: () =>
                    import('pages/beginners/ui/beginners-page.component').then(m => m.BeginnersPageComponent)
            },
            // Uma rota estática por categoria de aulas (prerenderizável, sem getPrerenderParams)
            ...Object.values(LESSON_CATEGORY_SLUGS).map(slug => ({
                path: `${LESSONS_ROUTE}/${LESSON_CATEGORY_ROUTE}/${slug}`,
                title: categoryTitle(slug),
                resolve: { description: categoryDescription(slug) },
                data: { slug, hideFooterNav: true },
                loadComponent: () =>
                    import('pages/beginner-category/ui/beginner-category-page.component').then(m => m.BeginnerCategoryPageComponent)
            })),
            // Uma rota estática por aula (prerenderizável, sem getPrerenderParams)
            ...Object.values(LESSON_SLUGS).map(slug => ({
                path: `${LESSONS_ROUTE}/${slug}`,
                title: lessonTitle(slug),
                resolve: { description: lessonDescription(slug) },
                data: { slug, hideFooterNav: true },
                loadComponent: () =>
                    import('pages/lesson/ui/lesson-page.component').then(m => m.LessonPageComponent)
            })),
            {
                path: 'shapes',
                title: SECTIONS.shapes.label,
                data: { description: 'Veja os shapes das escalas maior, pentatônica e penta blues no braço da guitarra, em qualquer tom, para destros e canhotos.' },
                component: ShapesComponent
            },
            {
                path: 'notas-no-braco',
                title: SECTIONS.fretboardNotes.label,
                data: { hideFooterNav: true, description: 'Quiz para treinar a achar as notas no braço da guitarra, com recorde de tempo.' },
                loadComponent: () =>
                    import('pages/fretboard-notes/ui/fretboard-notes-page.component').then(m => m.FretboardNotesPageComponent)
            },
            {
                path: 'intervalos-nos-acordes',
                title: SECTIONS.chordIntervals.label,
                data: { hideFooterNav: true, description: 'Quiz para achar a tônica, a terça e a quinta nos desenhos CAGED de acordes maiores e menores.' },
                loadComponent: () =>
                    import('pages/chord-intervals/ui/chord-intervals-page.component').then(m => m.ChordIntervalsPageComponent)
            },
            {
                path: 'treino-de-ouvido',
                title: SECTIONS.earTraining.label,
                data: { hideFooterNav: true, description: 'Treine o ouvido identificando intervalos musicais, com intervalos configuráveis e recorde.' },
                loadComponent: () =>
                    import('pages/ear-training/ui/ear-training-page.component').then(m => m.EarTrainingPageComponent)
            },
            {
                path: 'metronomo',
                title: SECTIONS.metronome.label,
                data: { description: 'Metrônomo para estudar guitarra no andamento certo.' },
                loadComponent: () =>
                    import('pages/metronome/ui/metronome-page.component').then(m => m.MetronomePageComponent)
            }
        ]
    },
    {
        // Qualquer URL inexistente: fora do ToolsLayout (sem barra inferior)
        path: '**',
        title: 'Página não encontrada',
        data: { description: 'A página que você procura não existe. Volte ao início do Scales and Shapes.' },
        loadComponent: () =>
            import('pages/not-found/ui/not-found-page.component').then(m => m.NotFoundPageComponent)
    }
];
