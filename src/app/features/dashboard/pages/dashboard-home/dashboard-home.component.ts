import { CommonModule } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ThemeService } from '../../../../core/services/theme.service';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { ChartComponent } from '../../../../shared/ui/chart/chart.component';
import { TableComponent } from '../../../../shared/ui/table/table.component';
import { BadgeComponent } from '../../../../shared/ui/badge/badge.component';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import type { EChartsOption } from 'echarts';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    CardComponent,
    ChartComponent,
    TableComponent,
    BadgeComponent,
    BreadcrumbComponent
  ],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css'
})
export class DashboardHomeComponent {
  readonly lineOptions = signal<EChartsOption>({});
  readonly barOptions = signal<EChartsOption>({});
  readonly donutOptions = signal<EChartsOption>({});

  readonly kpis = [
    { label: 'Active Users', value: '12,480', trend: '+8.2%' },
    { label: 'New Signups', value: '1,320', trend: '+3.1%' },
    { label: 'Sessions', value: '48,900', trend: '+12.5%' },
    { label: 'Errors', value: '38', trend: '-4.8%' }
  ];

  readonly recentHeaders = ['User', 'Action', 'Status', 'Time'];
  readonly recentRows = [
    ['Ariana C.', 'Login', 'Success', '2m ago'],
    ['Omid A.', 'Password change', 'Success', '12m ago'],
    ['Sara K.', 'OTP failed', 'Warning', '1h ago'],
    ['Hamed F.', 'Export report', 'Success', '3h ago']
  ];

  constructor(private theme: ThemeService) {
    effect(() => {
      this.theme.isDark();
      this.theme.palette();
      this.theme.wireframe();
      this.theme.dir();
      this.buildCharts();
    });
  }

  get isRtl(): boolean {
    return this.theme.dir() === 'rtl';
  }

  private cssVar(name: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  private buildCharts(): void {
    const primary = this.cssVar('--primary');
    const info = this.cssVar('--info');
    const success = this.cssVar('--success');
    const text = this.cssVar('--text');

    this.lineOptions.set({
      color: [primary],
      xAxis: {
        type: 'category',
        data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        axisLabel: { color: text },
        inverse: this.isRtl
      },
      yAxis: { type: 'value', axisLabel: { color: text }, position: this.isRtl ? 'right' : 'left' },
      series: [{ type: 'line', data: [120, 200, 150, 280, 260, 300, 340], smooth: true }]
    });

    this.barOptions.set({
      color: [info],
      xAxis: {
        type: 'category',
        data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        axisLabel: { color: text },
        inverse: this.isRtl
      },
      yAxis: { type: 'value', axisLabel: { color: text }, position: this.isRtl ? 'right' : 'left' },
      series: [{ type: 'bar', data: [320, 180, 260, 360, 300, 280, 400] }]
    });

    this.donutOptions.set({
      color: [primary, success, info],
      series: [
        {
          type: 'pie',
          radius: ['45%', '70%'],
          label: { color: text },
          data: [
            { value: 52, name: 'Admin' },
            { value: 28, name: 'Manager' },
            { value: 20, name: 'Viewer' }
          ]
        }
      ]
    });
  }
}
