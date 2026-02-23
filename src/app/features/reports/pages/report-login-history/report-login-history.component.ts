import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { TableComponent } from '../../../../shared/ui/table/table.component';

@Component({
  selector: 'app-report-login-history',
  standalone: true,
  imports: [CommonModule, TranslateModule, BreadcrumbComponent, CardComponent, TableComponent],
  templateUrl: './report-login-history.component.html',
  styleUrl: './report-login-history.component.css'
})
export class ReportLoginHistoryComponent {
  readonly headers = ['User', 'IP', 'Location', 'Result'];
  readonly rows = [
    ['Ariana C.', '10.2.1.20', 'Tehran', 'Success'],
    ['Omid A.', '10.2.1.22', 'Dubai', 'Success'],
    ['Sara K.', '10.2.1.25', 'Berlin', 'Failed']
  ];
}
