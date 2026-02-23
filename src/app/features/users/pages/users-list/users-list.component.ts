import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { DateRangeComponent } from '../../../../shared/ui/date-range/date-range.component';
import { InputComponent } from '../../../../shared/ui/input/input.component';
import { PaginationComponent } from '../../../../shared/ui/pagination/pagination.component';
import { SelectComponent } from '../../../../shared/ui/select/select.component';
import { TableComponent } from '../../../../shared/ui/table/table.component';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    BreadcrumbComponent,
    CardComponent,
    DateRangeComponent,
    InputComponent,
    PaginationComponent,
    SelectComponent,
    TableComponent
  ],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent {
  readonly headers = ['Name', 'Email', 'Role', 'Status', 'Last Seen'];
  readonly rows = [
    ['Ariana C.', 'ariana@plate.com', 'Admin', 'Active', '2m ago'],
    ['Omid A.', 'omid@plate.com', 'Manager', 'Disabled', '1h ago'],
    ['Sara K.', 'sara@plate.com', 'Viewer', 'Active', '3h ago'],
    ['Hamed F.', 'hamed@plate.com', 'Manager', 'Active', '1d ago']
  ];
}
