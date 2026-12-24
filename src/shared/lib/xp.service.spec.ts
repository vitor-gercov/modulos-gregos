import { TestBed } from '@angular/core/testing';
import { XpService } from './xp.service';

describe('XpService', () => {
  let xp: XpService;

  beforeEach(() => {
    localStorage.removeItem('xp');
    TestBed.configureTestingModule({});
    xp = TestBed.inject(XpService);
  });

  afterEach(() => localStorage.removeItem('xp'));

  it('começa zerado e cada acerto soma 1 XP', () => {
    expect(xp.totalXp()).toBe(0);
    xp.addCorrectAnswer();
    xp.addCorrectAnswer();
    expect(xp.totalXp()).toBe(2);
    expect(xp.progress()).toEqual({ level: 1, current: 2, required: 100 });
  });
});
