import { Routes } from '@angular/router';
import { HomeComponent } from 'pages/home/ui/home.component';
import { ShapesComponent } from 'pages/shapes/ui/shapes.component';
import { LEGACY_LESSONS_ROUTE, LESSONS_ROUTE, LESSON_CATEGORY_ROUTE, LESSON_CATEGORY_SLUGS, LESSON_SLUGS } from 'shared/config';
import { ToolsLayoutComponent } from './layouts/tools-layout.component';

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
                data: { hideFooterNav: true },
                loadComponent: () =>
                    import('pages/beginners/ui/beginners-page.component').then(m => m.BeginnersPageComponent)
            },
            // Uma rota estática por categoria de aulas (prerenderizável, sem getPrerenderParams)
            ...Object.values(LESSON_CATEGORY_SLUGS).map(slug => ({
                path: `${LESSONS_ROUTE}/${LESSON_CATEGORY_ROUTE}/${slug}`,
                data: { slug, hideFooterNav: true },
                loadComponent: () =>
                    import('pages/beginner-category/ui/beginner-category-page.component').then(m => m.BeginnerCategoryPageComponent)
            })),
            // Uma rota estática por aula (prerenderizável, sem getPrerenderParams)
            ...Object.values(LESSON_SLUGS).map(slug => ({
                path: `${LESSONS_ROUTE}/${slug}`,
                data: { slug, hideFooterNav: true },
                loadComponent: () =>
                    import('pages/lesson/ui/lesson-page.component').then(m => m.LessonPageComponent)
            })),
            {
                path: 'shapes',
                component: ShapesComponent
            },
            {
                path: 'notas-no-braco',
                data: { hideFooterNav: true },
                loadComponent: () =>
                    import('pages/fretboard-notes/ui/fretboard-notes-page.component').then(m => m.FretboardNotesPageComponent)
            },
            {
                path: 'metronomo',
                loadComponent: () =>
                    import('pages/metronome/ui/metronome-page.component').then(m => m.MetronomePageComponent)
            }
        ]
    }
];
