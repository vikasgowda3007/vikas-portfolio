import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectsComponent } from './projects.component';
import { RESUME } from '../../../core/data/resume-data';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('projects', RESUME.projects);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders each project with its tech list as mono text', () => {
    const element: HTMLElement = fixture.nativeElement;
    const projectTitles = Array.from(
      element.querySelectorAll('.project-copy h3, .featured-card h3')
    ).map((title) => title.textContent?.trim());
    const techLines = Array.from(element.querySelectorAll('.project-tech')).map(
      (line) => line.textContent ?? ''
    );

    expect(projectTitles).toContain('pseudonymbench');
    expect(projectTitles).toContain('smsdesk');
    expect(projectTitles).toContain('AI Resume Generator');
    expect(projectTitles).not.toContain('Self-Tracking Telescope');
    expect(techLines.some((line) => line.includes('Python'))).toBe(true);
    expect(techLines.some((line) => line.includes('Angular'))).toBe(true);
  });

  it('features the research projects with a research-grade tag, metrics and repo links', () => {
    const element: HTMLElement = fixture.nativeElement;
    const cards = Array.from(element.querySelectorAll<HTMLElement>('.featured-card'));

    expect(cards.map((card) => card.querySelector('h3')?.textContent?.trim())).toEqual([
      'pseudonymbench',
      'smsdesk'
    ]);
    for (const card of cards) {
      expect(card.querySelector('.status-tag')?.textContent?.trim()).toBe('Research-grade');
      expect(card.querySelectorAll('.project-metric').length).toBe(3);
      expect(card.querySelector('.project-link')?.getAttribute('href')).toMatch(
        /^https:\/\/github\.com\/vikasgowda3007\//
      );
      expect(card.textContent).not.toMatch(/\bproduction\b|\bdeployed\b/i);
      const name = card.querySelector('h3')?.textContent?.trim();
      expect(card.querySelector('.case-study-link')?.getAttribute('href')).toBe(`/work/${name}`);
    }
  });

  it('labels team projects with team size and only my part', () => {
    const element: HTMLElement = fixture.nativeElement;
    const teamLines = Array.from(element.querySelectorAll('.team-line')).map(
      (line) => line.textContent?.trim() ?? ''
    );

    expect(teamLines.length).toBe(2);
    expect(teamLines[0]).toContain('Team of 4');
    expect(teamLines[1]).toContain('Team of 6');
  });
});
