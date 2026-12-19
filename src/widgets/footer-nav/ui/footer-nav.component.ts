import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FOOTER_SECTIONS } from 'shared/config';
import { IconComponent } from 'shared/ui/icon/icon.component';

@Component({
  selector: 'app-footer-nav',
  imports: [RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './footer-nav.component.html',
  styleUrl: './footer-nav.component.css'
})
export class FooterNavComponent {
  /** Destinos da barra: as seções marcadas com `inFooterNav` em `sections.const.ts`. */
  protected readonly items = FOOTER_SECTIONS;
}
