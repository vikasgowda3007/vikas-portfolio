import { RESUME } from './resume-data';

describe('RESUME', () => {
  it('should export the resume data used by the app', () => {
    expect(RESUME.name).toBe('Vikas Keshavamurthy');
    expect(RESUME.experience.length).toBeGreaterThan(0);
    expect(RESUME.links.some((link) => link.label === 'Resume PDF')).toBe(true);
  });

  it('targets new-grad roles, not the retired internship/CPT track', () => {
    const jobSearchCopy = [
      RESUME.profileStatement,
      RESUME.contact.availability,
      RESUME.contact.authorization,
      ...(RESUME.currentFocus ?? [])
    ].join(' ');

    expect(jobSearchCopy).not.toMatch(/internship|\bCPT\b/i);
    expect(RESUME.contact.email).toBe('vikasgowda3007@gmail.com');
  });
});
