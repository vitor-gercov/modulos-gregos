import { Injectable, PLATFORM_ID, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PreferencesService } from 'shared/lib/preferences.service';
import { QuizQuestionKind } from './note-quiz.model';
import { NoteQuizService } from './note-quiz.service';

const STORAGE_KEY = 'note-quiz-setup';

/**
 * Cordas e casas escolhidas na configuração do quiz "Notas no braço" (modal de engrenagem). Ficam no
 * localStorage para que as próximas práticas já comecem com a última escolha do usuário. Quem escolhe
 * (modal) e quem usa (quiz) compartilham este estado.
 */
@Injectable({ providedIn: 'root' })
export class NoteQuizSetupService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly quiz = inject(NoteQuizService);
  private readonly preferences = inject(PreferencesService);

  /** Ids fixos das cordas (numeração original de 6 cordas); inicialmente só a 6ª (a mais grave), por onde se recomenda começar. */
  readonly selectedStringIds = signal<ReadonlySet<string>>(new Set([this.quiz.allStrings[this.quiz.allStrings.length - 1].id]));
  /** Casas selecionadas (0–12); inicialmente todas. */
  readonly selectedFrets = signal<ReadonlySet<number>>(new Set(this.quiz.allFrets));

  /** Só as cordas da preferência "Quantidade de cordas" (mesma regra dos Shapes), renumeradas. */
  readonly availableStrings = computed(() => this.quiz.stringsFor(this.preferences.stringCount()));
  readonly chosenStrings = computed(() =>
    this.availableStrings().filter(s => this.selectedStringIds().has(s.id))
  );
  readonly chosenFrets = computed(() => this.quiz.allFrets.filter(fret => this.selectedFrets().has(fret)));
  readonly allStringsSelected = computed(() => this.chosenStrings().length === this.availableStrings().length);
  readonly allFretsSelected = computed(() => this.chosenFrets().length === this.quiz.allFrets.length);
  readonly chosenKinds = computed(() => this.quiz.questionKinds.map(k => k.kind).filter(kind => this.selectedKinds().has(kind)));
  readonly allKindsSelected = computed(() => this.chosenKinds().length === this.quiz.questionKinds.length);
  /** Só dá para começar com ao menos uma corda, uma casa e um tipo de pergunta (RN-QZ-04, RN-QZ-15). */
  readonly canStart = computed(
    () => this.chosenStrings().length > 0 && this.chosenFrets().length > 0 && this.chosenKinds().length > 0
  );

  /** Easter egg: recordes só aparecem e são registrados com todas as cordas em uso, todas as casas e todos os tipos de pergunta ativos (RN-QZ-14). */
  readonly recordsEnabled = computed(
    () => this.allStringsSelected() && this.allFretsSelected() && this.allKindsSelected()
  );

  /** Tipos de pergunta selecionados (RN-QZ-15); inicialmente só o original: ver a posição e dizer a nota. */
  readonly selectedKinds = signal<ReadonlySet<QuizQuestionKind>>(new Set<QuizQuestionKind>(['note']));

  /** Só persiste depois de ler o que já estava salvo (evita sobrescrever com o padrão). */
  private readonly restored = signal(false);

  constructor() {
    // Lê o localStorage só depois da hidratação, para o HTML do cliente bater com o do servidor.
    afterNextRender(() => {
      this.restore();
      this.restored.set(true);
    });

    effect(() => {
      const stringIds = [...this.selectedStringIds()];
      const frets = [...this.selectedFrets()];
      const kinds = [...this.selectedKinds()];
      if (this.isBrowser && this.restored()) this.save({ stringIds, frets, kinds });
    });
  }

  toggleKind(kind: QuizQuestionKind): void {
    this.selectedKinds.update(current => {
      const next = new Set(current);
      if (next.has(kind)) next.delete(kind);
      else next.add(kind);
      return next;
    });
  }

  /** Seleciona todos os tipos de pergunta; se já estão todos marcados, limpa a seleção. */
  toggleAllKinds(): void {
    this.selectedKinds.set(this.allKindsSelected() ? new Set() : new Set(this.quiz.questionKinds.map(k => k.kind)));
  }

  toggleString(id: string): void {
    this.selectedStringIds.update(current => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  /** Seleciona todas as cordas em uso; se já estão todas marcadas, limpa a seleção. */
  toggleAllStrings(): void {
    const visible = this.availableStrings().map(s => s.id);
    const select = !this.allStringsSelected();
    this.selectedStringIds.update(current => {
      const next = new Set(current);
      for (const id of visible) {
        if (select) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  }

  toggleFret(fret: number): void {
    this.selectedFrets.update(current => {
      const next = new Set(current);
      if (next.has(fret)) next.delete(fret);
      else next.add(fret);
      return next;
    });
  }

  /** Seleciona todas as casas; se já estão todas marcadas, limpa a seleção. */
  toggleAllFrets(): void {
    this.selectedFrets.set(this.allFretsSelected() ? new Set() : new Set(this.quiz.allFrets));
  }

  private restore(): void {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
      if (typeof stored !== 'object' || stored === null) return;
      const { stringIds, frets, kinds } = stored as Record<string, unknown>;
      const validStrings = new Set(this.quiz.allStrings.map(s => s.id));
      const validFrets = new Set(this.quiz.allFrets);
      if (Array.isArray(stringIds)) {
        this.selectedStringIds.set(new Set(stringIds.filter(id => validStrings.has(id))));
      }
      if (Array.isArray(frets)) {
        this.selectedFrets.set(new Set(frets.filter(fret => validFrets.has(fret))));
      }
      if (Array.isArray(kinds)) {
        const validKinds = new Set<unknown>(this.quiz.questionKinds.map(k => k.kind));
        this.selectedKinds.set(new Set(kinds.filter(kind => validKinds.has(kind))));
      }
    } catch {
      // armazenamento indisponível ou JSON inválido: mantém os padrões
    }
  }

  private save(setup: { stringIds: string[]; frets: number[]; kinds: QuizQuestionKind[] }): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(setup));
    } catch {
      // armazenamento indisponível (modo privado, cota…): vale só até recarregar
    }
  }
}
