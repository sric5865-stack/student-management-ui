import { Injectable, computed, signal } from '@angular/core';
import { Student, StudentPayload } from '../models/student.model';

const INITIAL_STUDENTS: Student[] = [
  {
    id: 'STU-1001',
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@campusdesk.edu',
    phone: '9876543210',
    course: 'B.Tech Computer Science',
    department: 'Computer Science & Engineering',
    yearOfStudy: 3,
    gender: 'Male',
    status: 'Active',
    enrolledDate: '2024-07-15',
  },
  {
    id: 'STU-1002',
    fullName: 'Priya Nair',
    email: 'priya.nair@campusdesk.edu',
    phone: '9823456712',
    course: 'B.Tech Data Science',
    department: 'Computer Science & Engineering',
    yearOfStudy: 2,
    gender: 'Female',
    status: 'Active',
    enrolledDate: '2025-07-18',
  },
  {
    id: 'STU-1003',
    fullName: 'Rohan Verma',
    email: 'rohan.verma@campusdesk.edu',
    phone: '9712345608',
    course: 'BCA',
    department: 'Computer Applications',
    yearOfStudy: 1,
    gender: 'Male',
    status: 'Active',
    enrolledDate: '2026-07-22',
  },
  {
    id: 'STU-1004',
    fullName: 'Ananya Iyer',
    email: 'ananya.iyer@campusdesk.edu',
    phone: '9901234567',
    course: 'MCA',
    department: 'Computer Applications',
    yearOfStudy: 2,
    gender: 'Female',
    status: 'Active',
    enrolledDate: '2025-08-01',
  },
  {
    id: 'STU-1005',
    fullName: 'Vikram Reddy',
    email: 'vikram.reddy@campusdesk.edu',
    phone: '9654321098',
    course: 'B.Tech Electronics',
    department: 'Electronics & Communication',
    yearOfStudy: 4,
    gender: 'Male',
    status: 'Inactive',
    enrolledDate: '2023-07-10',
  },
  {
    id: 'STU-1006',
    fullName: 'Sneha Kulkarni',
    email: 'sneha.kulkarni@campusdesk.edu',
    phone: '9543210987',
    course: 'B.Sc Information Technology',
    department: 'Information Technology',
    yearOfStudy: 3,
    gender: 'Female',
    status: 'Active',
    enrolledDate: '2024-07-20',
  },
  {
    id: 'STU-1007',
    fullName: 'Kabir Mehta',
    email: 'kabir.mehta@campusdesk.edu',
    phone: '9432109876',
    course: 'MBA',
    department: 'Management Studies',
    yearOfStudy: 1,
    gender: 'Male',
    status: 'Active',
    enrolledDate: '2026-08-04',
  },
  {
    id: 'STU-1008',
    fullName: 'Meera Joshi',
    email: 'meera.joshi@campusdesk.edu',
    phone: '9321098765',
    course: 'B.Tech Mechanical',
    department: 'Mechanical Engineering',
    yearOfStudy: 4,
    gender: 'Female',
    status: 'Inactive',
    enrolledDate: '2023-07-12',
  },
  {
    id: 'STU-1009',
    fullName: 'Siddharth Gupta',
    email: 'siddharth.gupta@campusdesk.edu',
    phone: '9210987654',
    course: 'B.Tech Computer Science',
    department: 'Computer Science & Engineering',
    yearOfStudy: 2,
    gender: 'Male',
    status: 'Active',
    enrolledDate: '2025-07-14',
  },
  {
    id: 'STU-1010',
    fullName: 'Divya Menon',
    email: 'divya.menon@campusdesk.edu',
    phone: '9109876543',
    course: 'B.Tech Data Science',
    department: 'Computer Science & Engineering',
    yearOfStudy: 1,
    gender: 'Female',
    status: 'Active',
    enrolledDate: '2026-07-29',
  },
];

const AVATAR_PALETTE = [
  '#4f46e5',
  '#0284c7',
  '#059669',
  '#7c3aed',
  '#db2777',
  '#d97706',
  '#0d9488',
  '#2563eb',
];

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  // Pure in-memory store (resets on page reload)
  private readonly studentsState = signal<Student[]>(INITIAL_STUDENTS.map((s) => ({ ...s })));
  private nextIdNumber = 1011;

  readonly students = this.studentsState.asReadonly();

  readonly totalCount = computed(() => this.studentsState().length);

  readonly activeCount = computed(
    () => this.studentsState().filter((s) => s.status === 'Active').length,
  );

  readonly inactiveCount = computed(
    () => this.studentsState().filter((s) => s.status === 'Inactive').length,
  );

  readonly activeRate = computed(() => {
    const total = this.totalCount();
    return total === 0 ? 0 : Math.round((this.activeCount() / total) * 100);
  });

  readonly uniqueCourses = computed(() => {
    const courses = new Set(this.studentsState().map((s) => s.course));
    return Array.from(courses).sort((a, b) => a.localeCompare(b));
  });

  readonly uniqueDepartments = computed(() => {
    const departments = new Set(this.studentsState().map((s) => s.department));
    return Array.from(departments).sort((a, b) => a.localeCompare(b));
  });

  readonly courseBreakdown = computed(() => {
    const counts = new Map<string, number>();
    for (const student of this.studentsState()) {
      counts.set(student.course, (counts.get(student.course) ?? 0) + 1);
    }
    const total = this.totalCount() || 1;
    return Array.from(counts.entries())
      .map(([course, count]) => ({
        course,
        count,
        percentage: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count || a.course.localeCompare(b.course));
  });

  readonly yearBreakdown = computed(() => {
    const counts = [0, 0, 0, 0];
    for (const student of this.studentsState()) {
      if (student.yearOfStudy >= 1 && student.yearOfStudy <= 4) {
        counts[student.yearOfStudy - 1] += 1;
      }
    }
    const maxCount = Math.max(...counts, 1);
    return counts.map((count, index) => ({
      year: index + 1,
      label: `Year ${index + 1}`,
      count,
      heightPercent: Math.round((count / maxCount) * 100),
    }));
  });

  readonly recentStudents = computed(() =>
    [...this.studentsState()]
      .sort((a, b) => b.enrolledDate.localeCompare(a.enrolledDate) || b.id.localeCompare(a.id))
      .slice(0, 5),
  );

  getAllStudents(): Student[] {
    return this.studentsState();
  }

  getStudentById(id: string): Student | undefined {
    const normalized = id.trim().toLowerCase();
    return this.studentsState().find((s) => s.id.toLowerCase() === normalized);
  }

  isEmailTaken(email: string, excludeId?: string): boolean {
    const normalized = email.trim().toLowerCase();
    const excludeNormalized = excludeId?.trim().toLowerCase();
    return this.studentsState().some(
      (s) =>
        s.email.toLowerCase() === normalized &&
        (!excludeNormalized || s.id.toLowerCase() !== excludeNormalized),
    );
  }

  addStudent(payload: StudentPayload): Student {
    const id = this.generateNextId();
    const enrolledDate = new Date().toISOString().slice(0, 10);
    const newStudent: Student = {
      id,
      fullName: payload.fullName.trim(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone.trim(),
      course: payload.course.trim(),
      department: payload.department.trim(),
      yearOfStudy: Number(payload.yearOfStudy),
      gender: payload.gender,
      status: payload.status,
      enrolledDate,
    };
    this.studentsState.update((list) => [newStudent, ...list]);
    return newStudent;
  }

  updateStudent(id: string, payload: StudentPayload): Student | undefined {
    const existing = this.getStudentById(id);
    if (!existing) {
      return undefined;
    }
    const updatedStudent: Student = {
      ...existing,
      fullName: payload.fullName.trim(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone.trim(),
      course: payload.course.trim(),
      department: payload.department.trim(),
      yearOfStudy: Number(payload.yearOfStudy),
      gender: payload.gender,
      status: payload.status,
    };
    this.studentsState.update((list) =>
      list.map((s) => (s.id === existing.id ? updatedStudent : s)),
    );
    return updatedStudent;
  }

  deleteStudent(id: string): boolean {
    const beforeCount = this.studentsState().length;
    this.studentsState.update((list) => list.filter((s) => s.id !== id));
    return this.studentsState().length < beforeCount;
  }

  getInitials(fullName: string): string {
    const parts = fullName.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
      return '?';
    }
    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  getAvatarColor(seed: string): string {
    let hash = 0;
    for (let i = 0; i < seed.length; i += 1) {
      hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
    }
    return AVATAR_PALETTE[hash % AVATAR_PALETTE.length];
  }

  formatYear(year: number): string {
    const suffixes: Record<number, string> = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
    return `${suffixes[year] ?? `${year}th`} Year`;
  }

  formatPhone(phone: string): string {
    const digits = phone.replace(/\D/g, '');
    if (digits.length === 10) {
      return `${digits.slice(0, 5)} ${digits.slice(5)}`;
    }
    return phone;
  }

  private generateNextId(): string {
    const existingIds = new Set(this.studentsState().map((s) => s.id));
    while (existingIds.has(`STU-${this.nextIdNumber}`)) {
      this.nextIdNumber += 1;
    }
    const id = `STU-${this.nextIdNumber}`;
    this.nextIdNumber += 1;
    return id;
  }
}
