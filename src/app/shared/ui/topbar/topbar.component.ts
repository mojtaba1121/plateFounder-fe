import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { I18nService } from '../../../core/services/i18n.service';
import { Palette, ThemeService } from '../../../core/services/theme.service';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css'
})
export class TopbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  @Input() variant: 'default' | 'dense' = 'default';
  @Input() state: UiState = 'default';

  readonly palettes: { value: Palette; label: string }[] = [
    { value: 'blue', label: 'Blue' },
    { value: 'emerald', label: 'Emerald' },
    { value: 'purple', label: 'Purple' },
    { value: 'amber', label: 'Amber' }
  ];

  constructor(public theme: ThemeService, public i18n: I18nService) {}

  readonly stateClasses = stateClasses;

  setLanguage(lang: 'en' | 'fa'): void {
    this.i18n.setLanguage(lang);
  }

  toggleTheme(): void {
    this.theme.setDark(!this.theme.isDark());
  }

  setPalette(value: Palette): void {
    this.theme.setPalette(value);
  }

  toggleWireframe(): void {
    this.theme.setWireframe(!this.theme.wireframe());
  }
}
