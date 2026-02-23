import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { FormComponent } from '../../../../shared/ui/form/form.component';
import { InputComponent } from '../../../../shared/ui/input/input.component';
import { SelectComponent } from '../../../../shared/ui/select/select.component';

@Component({
  selector: 'app-settings-home',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule,
    BreadcrumbComponent,
    CardComponent,
    FormComponent,
    InputComponent,
    SelectComponent
  ],
  templateUrl: './settings-home.component.html',
  styleUrl: './settings-home.component.css'
})
export class SettingsHomeComponent {}
