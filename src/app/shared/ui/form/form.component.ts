import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  @Output() submitted = new EventEmitter<void>();

  readonly stateClasses = stateClasses;

  onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.emit();
  }
}
