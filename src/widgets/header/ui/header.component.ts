import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from 'shared/lib/theme.service';
import { PreferencesSidebarComponent } from 'features/preferences/ui/preferences-sidebar/preferences-sidebar.component';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [PreferencesSidebarComponent, NgOptimizedImage, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  protected readonly themeService = inject(ThemeService);

  readonly navItems = [
    { label: 'Iniciantes', path: '/iniciantes' },
    { label: 'Shapes', path: '/shapes' },
    { label: 'Notas no braço', path: '/notas-no-braco' },
    { label: 'Metrônomo', path: '/metronomo' }
  ];
}
