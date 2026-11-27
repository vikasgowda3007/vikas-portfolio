import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './core/layout/navbar/navbar.component/navbar.component';
import { ResumeService } from './core/resume-service';
import { Resume } from './core/models/resume/resume.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  resume: Resume;
  readonly year = new Date().getFullYear();

  constructor(private resumeService: ResumeService) {
    this.resume = this.resumeService.getResume();
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
