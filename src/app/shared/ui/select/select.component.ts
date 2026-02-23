import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './select.component.html',
  styleUrl: './select.component.css'
})
export class SelectComponent {
  @Input() label = '';
  @Input() options: string[] = [];
  @Input() state: UiState = 'default';
  @Input() variant: 'default' | 'compact' = 'default';
  @Input() model = '';

  readonly stateClasses = stateClasses;
}
