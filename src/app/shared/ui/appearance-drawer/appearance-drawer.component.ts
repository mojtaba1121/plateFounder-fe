import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { A11yModule } from '@angular/cdk/a11y';
import { TranslateModule } from '@ngx-translate/core';
import { ThemeService } from '../../../core/services/theme.service';
import { AppearanceControlsComponent } from './appearance-controls.component';

@Component({
  selector: 'app-appearance-drawer',
  standalone: true,
  imports: [CommonModule, TranslateModule, A11yModule, AppearanceControlsComponent],
  templateUrl: './appearance-drawer.component.html',
  styleUrl: './appearance-drawer.component.css'
})
export class AppearanceDrawerComponent {
  @Input() open = false;
  @Output() closed = new EventEmitter<void>();

  constructor(public theme: ThemeService) {}

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) {
      this.close();
    }
  }

  close(): void {
    this.closed.emit();
  }

  panelClasses(): Record<string, boolean> {
    const fromRight = this.theme.dir() === 'ltr';
    return {
      'right-0': fromRight,
      'left-0': !fromRight,
      'translate-x-0': this.open,
      'translate-x-full': !this.open && fromRight,
      '-translate-x-full': !this.open && !fromRight
    };
  }
}
