import { Component, inject } from '@angular/core';
import { ChordService } from '../../lib/chord.service';

interface Progression {
  numerals: string;
  style: string;
  text: string;
  inC: string;
}

@Component({
  selector: 'app-chord-progressions-section',
  templateUrl: './chord-progressions-section.component.html',
  styleUrl: './chord-progressions-section.component.css'
})
export class ChordProgressionsSectionComponent {
  private readonly chords = inject(ChordService);

  readonly progressions: readonly Progression[] = [
    {
      numerals: 'I – IV – V',
      style: 'Rock, country, blues',
      text: 'Só os três acordes principais: tônica, subdominante e dominante. Direto, firme e aberto.',
      inC: this.show([1, 4, 5])
    },
    {
      numerals: 'I – V – vi – IV',
      style: 'Pop',
      text: 'Uma das sequências mais usadas do pop. Alterna casa, tensão e uma pitada de melancolia no vi.',
      inC: this.show([1, 5, 6, 4])
    },
    {
      numerals: 'vi – IV – I – V',
      style: 'Pop emotivo',
      text: 'Os mesmos acordes da anterior, mas começando pelo vi. Só trocar o ponto de partida já deixa tudo mais melancólico.',
      inC: this.show([6, 4, 1, 5])
    },
    {
      numerals: 'I – vi – IV – V',
      style: 'Anos 50 e baladas',
      text: 'Sequência clássica dos anos 50: passa pelo vi, vai ao IV e termina no V, que pede para recomeçar do I.',
      inC: this.show([1, 6, 4, 5])
    },
    {
      numerals: 'ii – V – I',
      style: 'Jazz e bossa nova',
      text: 'Subdominante, dominante, tônica. Costuma ser tocada com acordes de 4 notas, que dão mais cor.',
      inC: this.chords.progression('C', [2, 5, 1], true).join(' – ')
    }
  ];

  /** A mesma progressão I – V – vi – IV em outro tom, para mostrar que os graus se transportam. */
  readonly popInG = this.chords.progression('G', [1, 5, 6, 4]).join(' – ');
  readonly popInC = this.chords.progression('C', [1, 5, 6, 4]).join(' – ');

  private show(degrees: readonly number[]): string {
    return this.chords.progression('C', degrees).join(' – ');
  }
}
