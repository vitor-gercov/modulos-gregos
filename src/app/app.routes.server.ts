import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Redirecionamentos das URLs antigas (/iniciantes…): resolvidos no cliente, não há o que prerenderizar
  {
    path: 'iniciantes',
    renderMode: RenderMode.Client
  },
  {
    path: 'iniciantes/**',
    renderMode: RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
