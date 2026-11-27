import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { RESUME } from './core/data/resume-data';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the home page with the resume name in the hero section', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('.hero-title')?.textContent).toContain(
      RESUME.name
    );
  });

  it('renders a case study at /work/:slug', async () => {
    const harness = await RouterTestingHarness.create('/work/smsdesk');
    expect(harness.routeNativeElement?.querySelector('.cs-title')?.textContent?.trim()).toBe(
      'smsdesk'
    );
  });
});
