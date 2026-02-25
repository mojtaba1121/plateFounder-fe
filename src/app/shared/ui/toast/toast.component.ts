import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css'
})
export class ToastComponent {
  @Input() message = '';
  @Input() variant: 'info' | 'success' | 'warning' | 'danger' = 'info';
  @Input() state: UiState = 'default';
  @Input() leaving = false;

  readonly stateClasses = stateClasses;
}
