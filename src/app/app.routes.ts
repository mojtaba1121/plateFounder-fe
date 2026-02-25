import { Routes } from '@angular/router';
import { ShellComponent } from './shared/ui/shell/shell.component';
import { LoginPageComponent } from './features/auth/pages/login-page/login-page.component';
import { OtpPageComponent } from './features/auth/pages/otp-page/otp-page.component';
import { ForgotPasswordComponent } from './features/auth/pages/forgot-password/forgot-password.component';
import { ChangePasswordComponent } from './features/auth/pages/change-password/change-password.component';
import { DashboardHomeComponent } from './features/dashboard/pages/dashboard-home/dashboard-home.component';
import { UsersListComponent } from './features/users/pages/users-list/users-list.component';
import { UserDetailComponent } from './features/users/pages/user-detail/user-detail.component';
import { UserEditComponent } from './features/users/pages/user-edit/user-edit.component';
import { RolesListComponent } from './features/roles/pages/roles-list/roles-list.component';
import { PermissionsMatrixComponent } from './features/roles/pages/permissions-matrix/permissions-matrix.component';
import { ReportsHubComponent } from './features/reports/pages/reports-hub/reports-hub.component';
import { ReportLoginHistoryComponent } from './features/reports/pages/report-login-history/report-login-history.component';
import { ReportUserActivityComponent } from './features/reports/pages/report-user-activity/report-user-activity.component';
import { ReportSecurityComponent } from './features/reports/pages/report-security/report-security.component';
import { AuditLogsListComponent } from './features/audit-logs/pages/audit-logs-list/audit-logs-list.component';
import { SettingsHomeComponent } from './features/settings/pages/settings-home/settings-home.component';
import { ApiKeysComponent } from './features/settings/pages/api-keys/api-keys.component';
import { SecuritySettingsComponent } from './features/settings/pages/security-settings/security-settings.component';
import { UiKitComponent } from './features/settings/pages/ui-kit/ui-kit.component';
import { AppearanceSettingsComponent } from './features/settings/pages/appearance-settings/appearance-settings.component';
import { ProfileSettingsComponent } from './features/settings/pages/profile-settings/profile-settings.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'app/dashboard' },
  {
    path: 'auth',
    children: [
      { path: 'login', component: LoginPageComponent },
      { path: 'otp', component: OtpPageComponent },
      { path: 'forgot', component: ForgotPasswordComponent },
      { path: 'change-password', component: ChangePasswordComponent }
    ]
  },
  {
    path: 'app',
    component: ShellComponent,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardHomeComponent },
      { path: 'users', component: UsersListComponent },
      { path: 'users/new', component: UserEditComponent },
      { path: 'users/:id', component: UserDetailComponent },
      { path: 'roles', component: RolesListComponent },
      { path: 'roles/permissions', component: PermissionsMatrixComponent },
      { path: 'reports', component: ReportsHubComponent },
      { path: 'reports/login-history', component: ReportLoginHistoryComponent },
      { path: 'reports/user-activity', component: ReportUserActivityComponent },
      { path: 'reports/security', component: ReportSecurityComponent },
      { path: 'audit-logs', component: AuditLogsListComponent },
      { path: 'security', component: SecuritySettingsComponent },
      { path: 'settings', component: SettingsHomeComponent },
      { path: 'settings/appearance', component: AppearanceSettingsComponent },
      { path: 'settings/api-keys', component: ApiKeysComponent },
      { path: 'settings/profile', component: ProfileSettingsComponent },
      { path: 'settings/security', component: SecuritySettingsComponent },
      { path: 'settings/ui-kit', component: UiKitComponent },
      { path: 'components', component: UiKitComponent }
    ]
  },
  { path: '**', redirectTo: 'app/dashboard' }
];
