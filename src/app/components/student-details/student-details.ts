import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NotificationService } from '../../services/notification.service';
import { StudentService } from '../../services/student.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-student-details',
  imports: [RouterLink, ConfirmDialogComponent],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly studentService = inject(StudentService);
  private readonly notificationService = inject(NotificationService);

  private readonly studentId = signal(this.route.snapshot.paramMap.get('id') ?? '');
  protected readonly showDeleteDialog = signal(false);

  protected readonly student = computed(() =>
    this.studentId() ? this.studentService.getStudentById(this.studentId()) : undefined,
  );

  constructor() {
    this.route.paramMap.subscribe((params) => {
      this.studentId.set(params.get('id') ?? '');
    });
  }

  formatDate(isoDate: string): string {
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) {
      return isoDate;
    }
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(parsed);
  }

  openDeleteDialog(): void {
    this.showDeleteDialog.set(true);
  }

  closeDeleteDialog(): void {
    this.showDeleteDialog.set(false);
  }

  confirmDelete(): void {
    const current = this.student();
    if (!current) {
      return;
    }
    const deleted = this.studentService.deleteStudent(current.id);
    this.showDeleteDialog.set(false);
    if (deleted) {
      this.notificationService.success(
        'Student Removed',
        `${current.fullName} (${current.id}) has been deleted.`,
      );
      void this.router.navigate(['/students']);
    } else {
      this.notificationService.error('Delete Failed', 'Could not locate the student record.');
    }
  }
}
