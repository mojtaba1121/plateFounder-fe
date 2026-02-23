import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.css'
})
export class BreadcrumbComponent {
  @Input() items: string[] = [];
  @Input() state: UiState = 'default';
  @Input() variant: 'default' | 'compact' = 'default';

  readonly stateClasses = stateClasses;
}
