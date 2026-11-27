import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { CaseStudyPageComponent } from './case-study-page.component';
import { CASE_STUDIES } from '../../core/data/case-studies';

describe('CaseStudyPageComponent', () => {
  let fixture: ComponentFixture<CaseStudyPageComponent>;

  async function render(slug: string): Promise<HTMLElement> {
    fixture = TestBed.createComponent(CaseStudyPageComponent);
    fixture.componentRef.setInput('slug', slug);
    fixture.detectChanges();
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseStudyPageComponent],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  for (const study of CASE_STUDIES) {
    it(`renders ${study.slug} with facts, sections, tables and a repo link`, async () => {
      const element = await render(study.slug);

      expect(element.querySelector('.cs-title')?.textContent?.trim()).toBe(study.title);
      expect(element.querySelectorAll('.cs-fact').length).toBe(study.facts.length);
      expect(element.querySelectorAll('.cs-section').length).toBe(study.sections.length);
      expect(element.querySelectorAll('.cs-table table').length).toBe(
        study.sections.filter((section) => section.table).length
      );
      expect(element.querySelector('.cs-actions a.btn.primary')?.getAttribute('href')).toBe(
        study.repoUrl
      );
      expect(TestBed.inject(Title).getTitle()).toContain(study.title);
    });

    it(`keeps ${study.slug} copy honest: research-grade, no em dashes, no production claims`, async () => {
      const element = await render(study.slug);
      const text = element.textContent ?? '';

      expect(element.querySelector('.status-tag')?.textContent?.trim()).toBe('Research-grade');
      expect(text).not.toContain('—');
      // "production" may appear only to deny it ("not production-grade", "No production use").
      const productionClaims = text.match(/[^.]*\bproduction\b[^.]*/gi) ?? [];
      for (const sentence of productionClaims) {
        expect(sentence).toMatch(/\b(no|not)\b/i);
      }
      expect(text).not.toMatch(/\b(deployed to|enterprise-grade|compliant)\b/i);
    });
  }

  it('shows a not-found state for an unknown slug', async () => {
    const element = await render('does-not-exist');
    expect(element.querySelector('.cs-title')?.textContent?.trim()).toBe('Not found.');
  });
});
