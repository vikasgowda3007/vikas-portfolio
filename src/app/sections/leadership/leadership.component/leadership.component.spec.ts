import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadershipComponent } from './leadership.component';
import { RESUME } from '../../../core/data/resume-data';

describe('LeadershipComponent', () => {
  let fixture: ComponentFixture<LeadershipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadershipComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LeadershipComponent);
    fixture.componentRef.setInput('leadership', RESUME.leadership ?? []);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('renders the sunhacks role with its metrics', () => {
    const element: HTMLElement = fixture.nativeElement;
    const role = element.querySelector('.leadership-id h3')?.textContent?.trim();
    const values = Array.from(element.querySelectorAll('.leadership-metric dt')).map((dt) =>
      dt.textContent?.trim()
    );

    expect(role).toBe('Director of Industry');
    expect(values).toEqual(['15', '$20K', '591']);
  });
});
