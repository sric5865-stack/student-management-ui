import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { STATUS_OPTIONS, Student } from '../../models/student.model';
import { NotificationService } from '../../services/notification.service';
import { StudentService } from '../../services/student.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, RouterLink, ConfirmDialogComponent],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentListComponent {
  protected readonly studentService = inject(StudentService);
  private readonly notificationService = inject(NotificationService);
  private readonly route = inject(ActivatedRoute);

  protected readonly statusOptions = STATUS_OPTIONS;

  protected readonly searchQuery = signal('');
  protected readonly selectedCourse = signal('');
  protected readonly selectedStatus = signal('');
  protected readonly studentToDelete = signal<Student | null>(null);

  protected readonly hasActiveFilters = computed(
    () =>
      this.searchQuery().trim().length > 0 ||
      this.selectedCourse().length > 0 ||
      this.selectedStatus().length > 0,
  );

  protected readonly filteredStudents = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const course = this.selectedCourse();
    const status = this.selectedStatus();

    return this.studentService.students().filter((student) => {
      const matchesSearch =
        !query ||
        student.fullName.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query);

      const matchesCourse = !course || student.course === course;
      const matchesStatus = !status || student.status === status;

      return matchesSearch && matchesCourse && matchesStatus;
    });
  });

  constructor() {
    const params = this.route.snapshot.queryParamMap;
    const initialStatus = params.get('status');
    const initialCourse = params.get('course');
    if (initialStatus === 'Active' || initialStatus === 'Inactive') {
      this.selectedStatus.set(initialStatus);
    }
    if (initialCourse) {
      this.selectedCourse.set(initialCourse);
    }
  }

  onSearchChange(value: string): void {
    this.searchQuery.set(value);
  }

  onCourseChange(value: string): void {
    this.selectedCourse.set(value);
  }

  onStatusChange(value: string): void {
    this.selectedStatus.set(value);
  }

  clearSearch(): void {
    this.searchQuery.set('');
  }

  clearFilters(): void {
    this.searchQuery.set('');
    this.selectedCourse.set('');
    this.selectedStatus.set('');
  }

  requestDelete(student: Student): void {
    this.studentToDelete.set(student);
  }

  cancelDelete(): void {
    this.studentToDelete.set(null);
  }

  confirmDelete(): void {
    const target = this.studentToDelete();
    if (!target) {
      return;
    }
    const deleted = this.studentService.deleteStudent(target.id);
    this.studentToDelete.set(null);
    if (deleted) {
      this.notificationService.success(
        'Student Removed',
        `${target.fullName} (${target.id}) has been deleted.`,
      );
    } else {
      this.notificationService.error(
        'Delete Failed',
        'Could not locate the selected student record.',
      );
    }
  }
}
