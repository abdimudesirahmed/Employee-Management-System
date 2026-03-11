import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) },
  { path: '', loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [authGuard] },
  { path: 'employees', loadComponent: () => import('./employees/employee-list/employee-list.component').then(m => m.EmployeeListComponent), canActivate: [authGuard] },
  { path: 'employee/:id', loadComponent: () => import('./employees/employee-detail/employee-detail.component').then(m => m.EmployeeDetailComponent), canActivate: [authGuard] },
  { path: 'add', loadComponent: () => import('./employees/employee-form/employee-form.component').then(m => m.EmployeeFormComponent), canActivate: [authGuard] },
  { path: 'edit/:id', loadComponent: () => import('./employees/employee-form/employee-form.component').then(m => m.EmployeeFormComponent), canActivate: [authGuard] },
  { path: 'departments', loadComponent: () => import('./departments/department-list/department-list.component').then(m => m.DepartmentListComponent), canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
