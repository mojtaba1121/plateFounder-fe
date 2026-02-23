import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {
  @Input() headers: string[] = [];
  @Input() rows: string[][] = [];
  @Input() state: UiState = 'default';
  @Input() variant: 'default' | 'compact' = 'default';

  readonly stateClasses = stateClasses;
}
