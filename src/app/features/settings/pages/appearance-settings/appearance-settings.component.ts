import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { AppearanceControlsComponent } from '../../../../shared/ui/appearance-drawer/appearance-controls.component';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-appearance-settings',
  standalone: true,
  imports: [CommonModule, TranslateModule, BreadcrumbComponent, CardComponent, AppearanceControlsComponent],
  templateUrl: './appearance-settings.component.html',
  styleUrl: './appearance-settings.component.css'
})
export class AppearanceSettingsComponent {}
