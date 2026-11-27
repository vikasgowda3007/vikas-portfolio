import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../sections/hero/hero.component/hero.component';
import { AboutComponent } from '../../sections/about/about.component/about.component';
import { ExperienceComponent } from '../../sections/experience/experience.component/experience.component';
import { ProjectsComponent } from '../../sections/projects/projects.component/projects.component';
import { LeadershipComponent } from '../../sections/leadership/leadership.component/leadership.component';
import { SkillsComponent } from '../../sections/skills/skills.component/skills.component';
import { ContactComponent } from '../../sections/contact/contact.component/contact.component';
import { ResumeService } from '../../core/resume-service';
import { HOME_SEO, SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    ProjectsComponent,
    LeadershipComponent,
    SkillsComponent,
    ContactComponent
  ],
  template: `
    <app-hero [resume]="resume"></app-hero>
    <app-about [resume]="resume"></app-about>
    <app-experience [experience]="resume.experience"></app-experience>
    <app-projects [projects]="resume.projects"></app-projects>
    <app-leadership *ngIf="resume.leadership?.length" [leadership]="resume.leadership!"></app-leadership>
    <app-skills [skills]="resume.skills"></app-skills>
    <app-contact [contact]="resume.contact" [links]="resume.links"></app-contact>
  `
})
export class HomePageComponent {
  readonly resume = inject(ResumeService).getResume();

  constructor() {
    inject(SeoService).apply(HOME_SEO);
  }
}
