import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  COURSE_OPTIONS,
  DEPARTMENT_OPTIONS,
  GENDER_OPTIONS,
  STATUS_OPTIONS,
  Student,
  StudentGender,
  StudentStatus,
  YEAR_OPTIONS,
} from '../../models/student.model';
import { NotificationService } from '../../services/notification.service';
import { StudentService } from '../../services/student.service';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\d{10}$/;

function trimmedRequiredValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '');
  return value.trim().length === 0 ? { required: true } : null;
}

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly studentService = inject(StudentService);
  private readonly notificationService = inject(NotificationService);

  protected readonly courseOptions = COURSE_OPTIONS;
  protected readonly departmentOptions = DEPARTMENT_OPTIONS;
  protected readonly yearOptions = YEAR_OPTIONS;
  protected readonly genderOptions = GENDER_OPTIONS;
  protected readonly statusOptions = STATUS_OPTIONS;

  protected readonly isEditMode = signal(false);
  protected readonly notFound = signal(false);
  protected readonly editingStudent = signal<Student | null>(null);
  protected readonly submittedAttempt = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fullName: ['', [trimmedRequiredValidator, Validators.minLength(2), Validators.maxLength(100)]],
    email: [
      '',
      [
        trimmedRequiredValidator,
        Validators.email,
        Validators.pattern(EMAIL_PATTERN),
        (control: AbstractControl) => this.duplicateEmailValidator(control),
      ],
    ],
    phone: ['', [trimmedRequiredValidator, Validators.pattern(PHONE_PATTERN)]],
    course: ['', [trimmedRequiredValidator]],
    department: ['', [trimmedRequiredValidator]],
    yearOfStudy: [1, [Validators.required, Validators.min(1), Validators.max(4)]],
    gender: ['Male' as StudentGender, [Validators.required]],
    status: ['Active' as StudentStatus, [Validators.required]],
  });

  constructor() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode.set(true);
      const existing = this.studentService.getStudentById(idParam);
      if (!existing) {
        this.notFound.set(true);
      } else {
        this.editingStudent.set(existing);
        this.form.patchValue({
          fullName: existing.fullName,
          email: existing.email,
          phone: existing.phone,
          course: existing.course,
          department: existing.department,
          yearOfStudy: existing.yearOfStudy,
          gender: existing.gender,
          status: existing.status,
        });
      }
    }
  }

  get phoneLength(): number {
    return this.form.controls.phone.value.replace(/\D/g, '').length;
  }

  get cancelLink(): string[] {
    const current = this.editingStudent();
    return current ? ['/students', current.id] : ['/students'];
  }

  onCourseSelectionChange(courseName: string): void {
    const matched = this.courseOptions.find((c) => c.name === courseName);
    if (matched && !this.form.controls.department.value) {
      this.form.controls.department.setValue(matched.defaultDepartment);
    }
  }

  showError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || control.dirty || this.submittedAttempt());
  }

  isValidField(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.valid && (control.touched || control.dirty) && String(control.value).trim().length > 0;
  }

  onSubmit(): void {
    this.submittedAttempt.set(true);
    this.form.controls.email.updateValueAndValidity();

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.notificationService.error(
        'Validation Error',
        'Please fix the highlighted fields before saving.',
      );
      return;
    }

    const raw = this.form.getRawValue();
    const payload = {
      fullName: raw.fullName.trim(),
      email: raw.email.trim(),
      phone: raw.phone.trim(),
      course: raw.course.trim(),
      department: raw.department.trim(),
      yearOfStudy: Number(raw.yearOfStudy),
      gender: raw.gender,
      status: raw.status,
    };

    const current = this.editingStudent();
    if (this.isEditMode() && current) {
      const updated = this.studentService.updateStudent(current.id, payload);
      if (updated) {
        this.notificationService.success(
          'Student Updated',
          `${updated.fullName} (${updated.id}) has been updated successfully.`,
        );
        void this.router.navigate(['/students', updated.id]);
      } else {
        this.notificationService.error('Update Failed', 'Could not locate the student record.');
      }
      return;
    }

    const created = this.studentService.addStudent(payload);
    this.notificationService.success(
      'Student Added',
      `${created.fullName} has been enrolled with ID ${created.id}.`,
    );
    void this.router.navigate(['/students', created.id]);
  }

  resetForm(): void {
    this.submittedAttempt.set(false);
    const current = this.editingStudent();
    if (current) {
      this.form.reset({
        fullName: current.fullName,
        email: current.email,
        phone: current.phone,
        course: current.course,
        department: current.department,
        yearOfStudy: current.yearOfStudy,
        gender: current.gender,
        status: current.status,
      });
    } else {
      this.form.reset({
        fullName: '',
        email: '',
        phone: '',
        course: '',
        department: '',
        yearOfStudy: 1,
        gender: 'Male',
        status: 'Active',
      });
    }
  }

  private duplicateEmailValidator(control: AbstractControl): ValidationErrors | null {
    const email = String(control.value ?? '').trim();
    if (!email || !EMAIL_PATTERN.test(email)) {
      return null;
    }
    const excludeId = this.editingStudent()?.id;
    return this.studentService.isEmailTaken(email, excludeId) ? { duplicateEmail: true } : null;
  }
}
