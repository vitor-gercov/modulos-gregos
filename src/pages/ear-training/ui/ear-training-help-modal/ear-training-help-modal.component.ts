import { Component } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';

/** "Como treinar": explica o exercício e dá um roteiro de estudo. O conteúdo teórico fica nos outros modais. */
@Component({
  selector: 'app-ear-training-help-modal',
  imports: [HelpModalComponent],
  templateUrl: './ear-training-help-modal.component.html',
  styleUrl: './ear-training-help-modal.component.css'
})
export class EarTrainingHelpModalComponent {}
