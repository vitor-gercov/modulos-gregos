import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PreferencesSidebarComponent } from 'features/preferences/ui/preferences-sidebar/preferences-sidebar.component';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [PreferencesSidebarComponent, NgOptimizedImage, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  readonly navItems = [
    { label: 'Leituras', path: '/leituras' },
    { label: 'Shapes', path: '/shapes' },
    { label: 'Notas no braço', path: '/notas-no-braco' },
    { label: 'Metrônomo', path: '/metronomo' }
  ];
}
