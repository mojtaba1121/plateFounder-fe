import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ProfileMenuComponent } from '../profile-menu/profile-menu.component';
import { UiState, stateClasses } from '../ui-state';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, TranslateModule, ProfileMenuComponent],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css'
})
export class TopbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() openAppearance = new EventEmitter<void>();
  @Input() variant: 'default' | 'dense' = 'default';
  @Input() state: UiState = 'default';

  readonly stateClasses = stateClasses;
}
