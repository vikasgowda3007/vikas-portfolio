import { Component, DestroyRef, Input, afterNextRender, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { DrawPathDirective } from '../../../draw-path.directive';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, DrawPathDirective],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @Input({ required: true }) name!: string;

  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);

  readonly progress = signal(0);
  readonly activeId = signal('');
  readonly isDark = signal(false);

  sections = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ];

  constructor() {
    afterNextRender(() => {
      this.syncThemeState();
      this.trackScrollProgress();
      this.trackActiveSection();
    });
  }

  scrollTo(id: string): void {
    // Sections only exist on the home page. From a case study, navigate home
    // with the fragment and let the router's anchor scrolling take over.
    const onHome = this.router.url.split(/[?#]/)[0] === '/';
    const el = onHome ? document.getElementById(id) : null;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      void this.router.navigate(['/'], id === 'top' ? {} : { fragment: id });
    }
  }

  scrollHome(): void {
    this.scrollTo('top');
  }

  toggleTheme(): void {
    const next = this.isDark() ? 'light' : 'dark';
    const root = document.documentElement;

    root.classList.toggle('dark', next === 'dark');
    root.classList.toggle('light', next === 'light');
    root.style.colorScheme = next;

    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode */
    }

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#0f0c09' : '#faf7f2');

    this.isDark.set(next === 'dark');
  }

  private syncThemeState(): void {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem('theme');
    } catch {
      /* private mode */
    }
    const prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.isDark.set(stored === 'dark' || (stored === null && prefersDark));
  }

  private trackScrollProgress(): void {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      this.progress.set(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    });
  }

  private trackActiveSection(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeId.set(entry.target.id);
          }
        }
      },
      // a narrow horizontal band around the viewport's upper-middle decides
      // which section is "current", so exactly one wins at a time
      { rootMargin: '-35% 0px -55% 0px' }
    );

    const observeSections = () => {
      observer.disconnect();
      this.activeId.set('');
      for (const { id } of [{ id: 'top' }, ...this.sections]) {
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
        }
      }
    };

    observeSections();

    // Sections are destroyed and recreated when moving between the home page
    // and a case study, so rebind after every navigation.
    const subscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => setTimeout(observeSections));

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
      observer.disconnect();
    });
  }
}
