import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HEADER_SECTIONS } from 'shared/config';
import { PreferencesSidebarComponent } from 'features/preferences/ui/preferences-sidebar/preferences-sidebar.component';

@Component({
  selector: 'app-header',
  imports: [PreferencesSidebarComponent, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  readonly navItems = HEADER_SECTIONS;
}
