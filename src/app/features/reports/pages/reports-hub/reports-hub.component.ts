import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { TableComponent } from '../../../../shared/ui/table/table.component';

@Component({
  selector: 'app-reports-hub',
  standalone: true,
  imports: [CommonModule, TranslateModule, RouterModule, BreadcrumbComponent, CardComponent, TableComponent],
  templateUrl: './reports-hub.component.html',
  styleUrl: './reports-hub.component.css'
})
export class ReportsHubComponent {
  readonly headers = ['Report', 'Owner', 'Schedule', 'Status'];
  readonly rows = [
    ['Login History', 'Security', 'Daily', 'Active'],
    ['User Activity', 'Ops', 'Weekly', 'Active'],
    ['Security Alerts', 'Compliance', 'Monthly', 'Disabled']
  ];
}
