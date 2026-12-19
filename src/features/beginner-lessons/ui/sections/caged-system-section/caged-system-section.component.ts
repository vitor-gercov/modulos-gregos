import { Component, computed, inject } from '@angular/core';
import { CagedForm } from 'entities/theory/model/caged.model';
import { CagedService } from 'entities/theory/lib/caged.service';
import { Shape } from 'entities/scale/model/shape.model';
import { ShapeComponent } from 'entities/scale/ui/shape.component';
import { PreferencesService } from 'shared/lib/preferences.service';

/** Rótulo de cada corda, da 1ª (mais aguda) à 6ª; o diagrama não o exibe, é só o formato exigido por `Shape`. */
const STRING_LABELS = ['E', 'B', 'G', 'D', 'A', 'E'];

interface CagedDiagram {
  form: CagedForm;
  shape: Shape;
}

@Component({
  selector: 'app-caged-system-section',
  imports: [ShapeComponent],
  templateUrl: './caged-system-section.component.html',
  styleUrl: './caged-system-section.component.css'
})
export class CagedSystemSectionComponent {
  private readonly caged = inject(CagedService);
  private readonly preferences = inject(PreferencesService);

  protected readonly isLeft = this.preferences.isLeftHanded;
  protected readonly sequence = this.caged.sequence().join(' → ');

  /** Um diagrama por forma, no mesmo desenho de braço da página Shapes; canhotos veem o braço espelhado. */
  protected readonly diagrams = computed<CagedDiagram[]>(() => {
    const isLeft = this.isLeft();
    return this.caged.all().map(form => {
      const frets = Array.from({ length: form.toFret - form.fromFret + 1 }, (_, i) => form.fromFret + i);
      const ordered = isLeft ? [...frets].reverse() : frets;
      const strings = form.strings.map((note, index) => ({
        guitarString: STRING_LABELS[index],
        notes: ordered.map(fret => (note?.fret === fret ? note.degree : ''))
      }));
      return { form, shape: new Shape(`Forma de ${form.letter}`, ordered.map(String), strings) };
    });
  });
}
