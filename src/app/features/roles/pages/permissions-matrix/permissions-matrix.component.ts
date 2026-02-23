import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbComponent } from '../../../../shared/ui/breadcrumb/breadcrumb.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-permissions-matrix',
  standalone: true,
  imports: [CommonModule, TranslateModule, BreadcrumbComponent, CardComponent],
  templateUrl: './permissions-matrix.component.html',
  styleUrl: './permissions-matrix.component.css'
})
export class PermissionsMatrixComponent {
  readonly roles = ['Admin', 'Manager', 'Viewer'];
  readonly permissions = ['Read', 'Write', 'Export', 'Manage Users', 'Security'];
}
