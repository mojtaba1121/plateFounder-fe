import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import type { EChartsOption } from 'echarts';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { TableComponent } from '../../../../shared/ui/table/table.component';
import { ModalComponent } from '../../../../shared/ui/modal/modal.component';
import { ToastComponent } from '../../../../shared/ui/toast/toast.component';
import { FormComponent } from '../../../../shared/ui/form/form.component';
import { InputComponent } from '../../../../shared/ui/input/input.component';
import { SelectComponent } from '../../../../shared/ui/select/select.component';
import { DateRangeComponent } from '../../../../shared/ui/date-range/date-range.component';
import { ChartComponent } from '../../../../shared/ui/chart/chart.component';
import { PaginationComponent } from '../../../../shared/ui/pagination/pagination.component';
import { TabsComponent } from '../../../../shared/ui/tabs/tabs.component';
import { BadgeComponent } from '../../../../shared/ui/badge/badge.component';
import { AvatarComponent } from '../../../../shared/ui/avatar/avatar.component';
import { SidebarComponent } from '../../../../shared/ui/sidebar/sidebar.component';
import { TopbarComponent } from '../../../../shared/ui/topbar/topbar.component';
import { UiState } from '../../../../shared/ui/ui-state';

@Component({
  selector: 'app-ui-kit',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    BreadcrumbComponent,
    CardComponent,
    TableComponent,
    ModalComponent,
    ToastComponent,
    FormComponent,
    InputComponent,
    SelectComponent,
    DateRangeComponent,
    ChartComponent,
    PaginationComponent,
    TabsComponent,
    BadgeComponent,
    AvatarComponent,
    SidebarComponent,
    TopbarComponent
  ],
  templateUrl: './ui-kit.component.html',
  styleUrl: './ui-kit.component.css'
})
export class UiKitComponent {
  readonly states: UiState[] = ['default', 'hover', 'active', 'disabled', 'loading', 'error', 'empty'];
  readonly headers = ['Header A', 'Header B', 'Header C'];
  readonly rows = [
    ['Row 1', 'Data', 'Info'],
    ['Row 2', 'Data', 'Info']
  ];

  readonly chartOptions: EChartsOption = {
    xAxis: { type: 'category', data: ['Q1', 'Q2', 'Q3', 'Q4'] },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: [12, 18, 9, 22] }]
  };
}
