// Sorteio e resumo comuns às sessões de quiz. Funções puras, sem estado.

/** Cópia embaralhada (Fisher-Yates). `random` existe para os testes serem determinísticos. */
export function shuffled<T>(list: readonly T[], random: () => number = Math.random): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Sorteia exatamente `total` itens em rodadas embaralhadas: com `total` ou mais itens nenhum se repete; com menos,
 * cada um aparece o mesmo número de vezes (±1) e o mesmo item não vem duas vezes seguidas quando há mais de um.
 */
export function drawInRounds<T>(items: readonly T[], total: number, random: () => number = Math.random): T[] {
  if (!items.length) return [];
  const picked: T[] = [];
  while (picked.length < total) {
    const round = shuffled(items, random);
    if (round.length > 1 && round[0] === picked.at(-1)) {
      const swap = 1 + Math.floor(random() * (round.length - 1));
      [round[0], round[swap]] = [round[swap], round[0]];
    }
    picked.push(...round);
  }
  return picked.slice(0, total);
}

/** O mínimo que uma resposta precisa ter para entrar no resumo. */
export interface ScoredAnswer {
  correct: boolean;
  /** Tempo de resposta, em segundos. */
  seconds: number;
}

export interface SessionSummary<A extends ScoredAnswer> {
  correctCount: number;
  /** Tempo médio de resposta, em segundos; 0 quando não há respostas. */
  averageSeconds: number;
  mistakes: A[];
}

export function summarizeAnswers<A extends ScoredAnswer>(answers: readonly A[]): SessionSummary<A> {
  const totalSeconds = answers.reduce((sum, answer) => sum + answer.seconds, 0);
  return {
    correctCount: answers.filter(answer => answer.correct).length,
    averageSeconds: answers.length ? totalSeconds / answers.length : 0,
    mistakes: answers.filter(answer => !answer.correct)
  };
}
