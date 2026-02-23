import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { TableComponent } from '../../../../shared/ui/table/table.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-roles-list',
  standalone: true,
  imports: [CommonModule, TranslateModule, RouterModule, BreadcrumbComponent, CardComponent, TableComponent],
  templateUrl: './roles-list.component.html',
  styleUrl: './roles-list.component.css'
})
export class RolesListComponent {
  readonly headers = ['Role', 'Users', 'Description'];
  readonly rows = [
    ['Admin', '8', 'Full access to the platform'],
    ['Manager', '24', 'Manage teams and reports'],
    ['Viewer', '120', 'Read-only access']
  ];
}
