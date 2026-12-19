import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { SpeechBubbleComponent } from 'shared/ui/speech-bubble/speech-bubble.component';

/** Página exibida para qualquer URL que não exista (rota curinga `**`). */
@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, SectionTitleDirective, SpeechBubbleComponent],
  templateUrl: './not-found-page.component.html',
  styleUrl: './not-found-page.component.css'
})
export class NotFoundPageComponent {}
