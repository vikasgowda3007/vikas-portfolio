import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Project } from '../../../core/models/resume/resume.module';
import { RevealDirective } from '../../../core/reveal.directive';
import { DrawPathDirective } from '../../../core/draw-path.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective, DrawPathDirective],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  @Input({ required: true }) projects!: Project[];

  get featured(): Project[] {
    return this.projects.filter((project) => project.featured);
  }

  get others(): Project[] {
    return this.projects.filter((project) => !project.featured);
  }

  indexLabel(position: number): string {
    return String(position + 1).padStart(2, '0');
  }
}
