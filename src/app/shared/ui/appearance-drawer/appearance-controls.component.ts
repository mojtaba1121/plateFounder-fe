import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { I18nService } from '../../../core/services/i18n.service';
import { Palette, ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-appearance-controls',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './appearance-controls.component.html',
  styleUrl: './appearance-controls.component.css'
})
export class AppearanceControlsComponent {
  readonly palettes: { value: Palette; label: string }[] = [
    { value: 'blue', label: 'APPEARANCE.PALETTE_BLUE' },
    { value: 'emerald', label: 'APPEARANCE.PALETTE_EMERALD' },
    { value: 'purple', label: 'APPEARANCE.PALETTE_PURPLE' },
    { value: 'amber', label: 'APPEARANCE.PALETTE_AMBER' }
  ];

  constructor(public theme: ThemeService, public i18n: I18nService) {}

  setLanguage(lang: 'en' | 'fa'): void {
    this.i18n.setLanguage(lang);
  }

  setDir(dir: 'ltr' | 'rtl'): void {
    this.theme.setDir(dir);
  }

  setDark(isDark: boolean): void {
    this.theme.setDark(isDark);
  }

  setPalette(value: Palette): void {
    this.theme.setPalette(value);
  }

  toggleWireframe(): void {
    this.theme.setWireframe(!this.theme.wireframe());
  }
}
