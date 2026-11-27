import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Leadership } from '../../../core/models/resume/resume.module';
import { RevealDirective } from '../../../core/reveal.directive';
import { DrawPathDirective } from '../../../core/draw-path.directive';

@Component({
  selector: 'app-leadership',
  standalone: true,
  imports: [CommonModule, RevealDirective, DrawPathDirective],
  templateUrl: './leadership.component.html',
  styleUrls: ['./leadership.component.scss']
})
export class LeadershipComponent {
  @Input({ required: true }) leadership!: Leadership[];
}
