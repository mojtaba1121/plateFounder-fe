import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css'
})
export class InputComponent {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type: 'text' | 'password' | 'email' = 'text';
  @Input() state: UiState = 'default';
  @Input() variant: 'default' | 'compact' = 'default';
  @Input() model = '';
  @Output() modelChange = new EventEmitter<string>();

  readonly stateClasses = stateClasses;

  onModelChange(value: string): void {
    this.model = value;
    this.modelChange.emit(value);
  }
}
