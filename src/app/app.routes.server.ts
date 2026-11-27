import { RenderMode, ServerRoute } from '@angular/ssr';
import { CASE_STUDIES } from './core/data/case-studies';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'work/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => CASE_STUDIES.map((study) => ({ slug: study.slug }))
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
