import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const SITE_URL = 'https://vikas-keshavamurthy.vercel.app';

export interface PageSeo {
  title: string;
  description: string;
  /** Path starting with '/', e.g. '/work/smsdesk'. */
  path: string;
}

export const HOME_SEO: PageSeo = {
  title: 'Vikas Keshavamurthy | Software Engineer Portfolio',
  description:
    'Vikas Keshavamurthy is a software engineer with 6 years of experience across data security and telecommunications, finishing an M.S. in Computer Science at Arizona State University in May 2027.',
  path: '/'
};

/**
 * Sets per-page title, description, canonical URL and social tags. Works during
 * prerendering, so each static page ships with its own metadata.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  apply(page: PageSeo): void {
    const url = SITE_URL + page.path;

    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:title', content: page.title });
    this.meta.updateTag({ name: 'twitter:description', content: page.description });

    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
  }
}
