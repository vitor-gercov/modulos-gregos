import { ComponentFixture, TestBed } from '@angular/core/testing';
import { XpService } from 'shared/lib/xp.service';
import { XpProgressComponent } from './xp-progress.component';

describe('XpProgressComponent', () => {
  let fixture: ComponentFixture<XpProgressComponent>;

  /** Junta `total` XP e mostra o resultado de uma sessão que rendeu `gained` deles. */
  const show = (total: number, gained: number) => {
    const xp = TestBed.inject(XpService);
    for (let i = 0; i < total; i++) xp.addCorrectAnswer();
    fixture = TestBed.createComponent(XpProgressComponent);
    fixture.componentRef.setInput('gained', gained);
    fixture.detectChanges();
  };
  const notice = () => (fixture.nativeElement as HTMLElement).querySelector('.xp__up')?.textContent?.trim();

  beforeEach(() => localStorage.removeItem('xp'));
  afterEach(() => localStorage.removeItem('xp'));

  it('avisa quando a sessão fez passar de nível', () => {
    show(103, 8);
    expect(notice()).toBe('Você subiu para o nível 2!');
  });

  it('avisa também quando a sessão completa o nível exatamente', () => {
    show(100, 1);
    expect(notice()).toBe('Você subiu para o nível 2!');
  });

  it('não avisa se o nível já tinha sido alcançado antes da sessão', () => {
    show(105, 5);
    expect(notice()).toBeUndefined();
  });
});
