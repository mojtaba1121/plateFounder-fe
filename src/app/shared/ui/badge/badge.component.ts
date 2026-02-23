import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.css'
})
export class BadgeComponent {
  @Input() label = '';
  @Input() variant: 'default' | 'success' | 'warning' | 'danger' = 'default';
  @Input() state: UiState = 'default';

  readonly stateClasses = stateClasses;
}
