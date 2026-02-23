import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { DateRangeComponent } from '../../../../shared/ui/date-range/date-range.component';
import { InputComponent } from '../../../../shared/ui/input/input.component';
import { ModalComponent } from '../../../../shared/ui/modal/modal.component';
import { SelectComponent } from '../../../../shared/ui/select/select.component';
import { TableComponent } from '../../../../shared/ui/table/table.component';

@Component({
  selector: 'app-audit-logs-list',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    BreadcrumbComponent,
    CardComponent,
    DateRangeComponent,
    InputComponent,
    ModalComponent,
    SelectComponent,
    TableComponent
  ],
  templateUrl: './audit-logs-list.component.html',
  styleUrl: './audit-logs-list.component.css'
})
export class AuditLogsListComponent {
  readonly headers = ['Actor', 'Action', 'Target', 'Time'];
  readonly rows = [
    ['Ariana C.', 'Role updated', 'Manager', '2m ago'],
    ['Omid A.', 'User disabled', 'sara@plate.com', '18m ago'],
    ['System', 'Policy changed', 'Password', '1h ago']
  ];
}
