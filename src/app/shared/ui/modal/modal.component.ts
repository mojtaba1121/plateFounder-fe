import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent {
  @Input() open = false;
  @Input() title = '';
  @Input() state: UiState = 'default';
  @Input() variant: 'default' | 'wide' = 'default';
  @Input() mode: 'overlay' | 'inline' = 'overlay';

  readonly stateClasses = stateClasses;
}
