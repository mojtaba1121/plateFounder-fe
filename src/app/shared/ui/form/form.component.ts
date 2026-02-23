import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  @Input() title = '';
  @Input() state: UiState = 'default';
  @Input() variant: 'default' | 'compact' = 'default';

  readonly stateClasses = stateClasses;
}
