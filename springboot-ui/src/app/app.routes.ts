import { Routes } from '@angular/router';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { EmployeeManagementComponent } from './employee-management/employee-management.component';
import { ViewEmployeeComponent } from './view-employee/view-employee.component';

export const routes: Routes = [
  { path: 'employees', component: EmployeeListComponent },
  { path: 'add-employees', component: EmployeeManagementComponent },
  { path: 'edit-employees/:id', component: EmployeeManagementComponent },
  { path: 'view-employees/:id', component: ViewEmployeeComponent },
  { path: '', redirectTo: '/employees', pathMatch: 'full' },
];
