import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-date-range',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './date-range.component.html',
  styleUrl: './date-range.component.css'
})
export class DateRangeComponent {
  @Input() label = 'Date Range';
  @Input() state: UiState = 'default';
  @Input() variant: 'default' | 'compact' = 'default';

  readonly stateClasses = stateClasses;
}
