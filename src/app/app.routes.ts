import { Routes } from '@angular/router';
import { HomeComponent } from 'pages/home/ui/home.component';
import { ShapesComponent } from 'pages/shapes/ui/shapes.component';
import { LESSONS_ROUTE, LESSON_SLUGS } from 'shared/config';
import { ToolsLayoutComponent } from './layouts/tools-layout.component';

export const routes: Routes = [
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
                loadComponent: () =>
                    import('pages/beginners/ui/beginners-page.component').then(m => m.BeginnersPageComponent)
            },
            // Uma rota estática por lição (prerenderizável, sem getPrerenderParams)
            ...Object.values(LESSON_SLUGS).map(slug => ({
                path: `${LESSONS_ROUTE}/${slug}`,
                data: { slug },
                loadComponent: () =>
                    import('pages/lesson/ui/lesson-page.component').then(m => m.LessonPageComponent)
            })),
            {
                path: 'shapes',
                component: ShapesComponent
            },
            {
                path: 'notas-no-braco',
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
