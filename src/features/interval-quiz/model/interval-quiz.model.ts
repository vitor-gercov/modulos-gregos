/** Intervalo treinável: símbolo, nome e distância em semitons (1 = 2ª menor … 12 = oitava justa). */
export interface IntervalOption {
  symbol: string;
  name: string;
  semitones: number;
}

/** Pergunta: toca-se `rootMidi` e, depois, a nota `interval.semitones` acima dela. */
export interface IntervalQuestion {
  /** Nota de partida, em número MIDI (60 = C4). */
  rootMidi: number;
  interval: IntervalOption;
}

export interface IntervalAnswer {
  question: IntervalQuestion;
  chosen: IntervalOption;
  correct: boolean;
  /** Tempo entre a pergunta aparecer e a resposta, em segundos. */
  seconds: number;
}

export interface IntervalSummary {
  correctCount: number;
  /** Tempo médio de resposta, em segundos; 0 quando não há respostas. */
  averageSeconds: number;
  mistakes: IntervalAnswer[];
}
