import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.css'
})
export class TabsComponent {
  @Input() tabs: string[] = [];
  @Input() active = 0;
  @Input() state: UiState = 'default';
  @Input() variant: 'default' | 'underline' = 'default';

  readonly stateClasses = stateClasses;
}
