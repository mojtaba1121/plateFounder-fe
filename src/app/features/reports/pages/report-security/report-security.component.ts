import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-report-security',
  standalone: true,
  imports: [CommonModule, TranslateModule, BreadcrumbComponent, CardComponent],
  templateUrl: './report-security.component.html',
  styleUrl: './report-security.component.css'
})
export class ReportSecurityComponent {}
