import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ThemeService } from '../../../core/services/theme.service';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Input() variant: 'default' | 'compact' = 'default';
  @Input() state: UiState = 'default';
  @Input() mode: 'app' | 'inline' = 'app';
  @Output() toggleRequested = new EventEmitter<void>();

  constructor(public theme: ThemeService) {}

  readonly stateClasses = stateClasses;
}
