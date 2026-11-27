import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CaseStudy, findCaseStudy } from '../../core/data/case-studies';
import { SeoService } from '../../core/seo.service';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-case-study-page',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './case-study-page.component.html',
  styleUrls: ['./case-study-page.component.scss']
})
export class CaseStudyPageComponent {
  private readonly seo = inject(SeoService);

  study: CaseStudy | undefined;

  /** Bound from the `:slug` route parameter (withComponentInputBinding). */
  @Input()
  set slug(value: string | undefined) {
    this.study = findCaseStudy(value);
    this.seo.apply(
      this.study
        ? {
            title: `${this.study.title} case study | Vikas Keshavamurthy`,
            description: `${this.study.tagline} ${this.study.status}.`,
            path: `/work/${this.study.slug}`
          }
        : {
            title: 'Case study not found | Vikas Keshavamurthy',
            description: 'This case study does not exist.',
            path: `/work/${value ?? ''}`
          }
    );
  }

  jumpTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
