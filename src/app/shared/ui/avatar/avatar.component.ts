import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.css'
})
export class AvatarComponent {
  @Input() name = 'User';
  @Input() size = 40;
  @Input() imageSrc = '';
  @Input() state: UiState = 'default';
  @Input() variant: 'round' | 'square' = 'round';

  readonly stateClasses = stateClasses;

  initials(): string {
    return this.name
      .split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
}
