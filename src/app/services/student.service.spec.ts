import { TestBed } from '@angular/core/testing';
import { StudentService } from './student.service';

describe('StudentService', () => {
  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  it('should initialize with seeded in-memory students', () => {
    expect(service.totalCount()).toBe(10);
    expect(service.activeCount()).toBe(8);
    expect(service.inactiveCount()).toBe(2);
  });

  it('should add a new student with an auto-generated ID', () => {
    const created = service.addStudent({
      fullName: 'Karan Patel',
      email: 'KARAN.PATEL@CAMPUSDESK.EDU',
      phone: '9876501234',
      course: 'BCA',
      department: 'Computer Applications',
      yearOfStudy: 2,
      gender: 'Male',
      status: 'Active',
    });

    expect(created.id).toBe('STU-1011');
    expect(created.email).toBe('karan.patel@campusdesk.edu');
    expect(service.totalCount()).toBe(11);
    expect(service.getStudentById(created.id)?.fullName).toBe('Karan Patel');
  });

  it('should detect duplicate emails excluding the current student', () => {
    expect(service.isEmailTaken('aarav.sharma@campusdesk.edu')).toBe(true);
    expect(service.isEmailTaken('aarav.sharma@campusdesk.edu', 'STU-1001')).toBe(false);
    expect(service.isEmailTaken('new.student@campusdesk.edu')).toBe(false);
  });

  it('should update an existing student record', () => {
    const updated = service.updateStudent('STU-1001', {
      fullName: 'Aarav Sharma Updated',
      email: 'aarav.sharma@campusdesk.edu',
      phone: '9876543210',
      course: 'B.Tech Data Science',
      department: 'Computer Science & Engineering',
      yearOfStudy: 4,
      gender: 'Male',
      status: 'Inactive',
    });

    expect(updated?.fullName).toBe('Aarav Sharma Updated');
    expect(updated?.status).toBe('Inactive');
    expect(service.inactiveCount()).toBe(3);
  });

  it('should delete a student by ID', () => {
    const removed = service.deleteStudent('STU-1002');
    expect(removed).toBe(true);
    expect(service.totalCount()).toBe(9);
    expect(service.getStudentById('STU-1002')).toBeUndefined();
    expect(service.deleteStudent('STU-9999')).toBe(false);
  });
});
