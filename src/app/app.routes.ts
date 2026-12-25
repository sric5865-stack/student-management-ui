import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { StudentDetailsComponent } from './components/student-details/student-details';
import { StudentFormComponent } from './components/student-form/student-form';
import { StudentListComponent } from './components/student-list/student-list';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard — CampusDesk' },
  { path: 'students', component: StudentListComponent, title: 'Students — CampusDesk' },
  { path: 'students/new', component: StudentFormComponent, title: 'Add Student — CampusDesk' },
  { path: 'students/:id/edit', component: StudentFormComponent, title: 'Edit Student — CampusDesk' },
  { path: 'students/:id', component: StudentDetailsComponent, title: 'Student Details — CampusDesk' },
  { path: '**', redirectTo: 'dashboard' },
];
