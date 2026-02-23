import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { ModalComponent } from '../../../../shared/ui/modal/modal.component';
import { TableComponent } from '../../../../shared/ui/table/table.component';

@Component({
  selector: 'app-api-keys',
  standalone: true,
  imports: [CommonModule, TranslateModule, BreadcrumbComponent, CardComponent, ModalComponent, TableComponent],
  templateUrl: './api-keys.component.html',
  styleUrl: './api-keys.component.css'
})
export class ApiKeysComponent {
  readonly headers = ['Key Name', 'Last Used', 'Status'];
  readonly rows = [
    ['Reporting Key', '2d ago', 'Active'],
    ['CI Pipeline', '5h ago', 'Active'],
    ['Legacy Export', '30d ago', 'Disabled']
  ];
}
