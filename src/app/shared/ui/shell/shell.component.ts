import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ThemeService } from '../../../core/services/theme.service';
import { AppearanceDrawerComponent } from '../appearance-drawer/appearance-drawer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, TranslateModule, SidebarComponent, TopbarComponent, AppearanceDrawerComponent],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.css'
})
export class ShellComponent {
  readonly collapsed = signal(false);
  readonly appearanceOpen = signal(false);

  constructor(public theme: ThemeService) {}

  toggleSidebar(): void {
    this.collapsed.update((value) => !value);
  }

  openAppearance(): void {
    this.appearanceOpen.set(true);
  }

  closeAppearance(): void {
    this.appearanceOpen.set(false);
  }
}
