import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-report-user-activity',
  standalone: true,
  imports: [CommonModule, TranslateModule, BreadcrumbComponent, CardComponent],
  templateUrl: './report-user-activity.component.html',
  styleUrl: './report-user-activity.component.css'
})
export class ReportUserActivityComponent {}
