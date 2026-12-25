export type StudentStatus = 'Active' | 'Inactive';

export type StudentGender = 'Male' | 'Female' | 'Other';

export interface Student {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  course: string;
  department: string;
  yearOfStudy: number;
  gender: StudentGender;
  status: StudentStatus;
  enrolledDate: string;
}

export type StudentPayload = Omit<Student, 'id' | 'enrolledDate'>;

export interface CourseOption {
  name: string;
  defaultDepartment: string;
}

export const COURSE_OPTIONS: CourseOption[] = [
  { name: 'B.Tech Computer Science', defaultDepartment: 'Computer Science & Engineering' },
  { name: 'B.Tech Data Science', defaultDepartment: 'Computer Science & Engineering' },
  { name: 'B.Tech Electronics', defaultDepartment: 'Electronics & Communication' },
  { name: 'B.Tech Mechanical', defaultDepartment: 'Mechanical Engineering' },
  { name: 'BCA', defaultDepartment: 'Computer Applications' },
  { name: 'MCA', defaultDepartment: 'Computer Applications' },
  { name: 'B.Sc Information Technology', defaultDepartment: 'Information Technology' },
  { name: 'MBA', defaultDepartment: 'Management Studies' },
];

export const DEPARTMENT_OPTIONS: string[] = [
  'Computer Science & Engineering',
  'Information Technology',
  'Computer Applications',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Management Studies',
];

export const YEAR_OPTIONS: { value: number; label: string }[] = [
  { value: 1, label: '1st Year' },
  { value: 2, label: '2nd Year' },
  { value: 3, label: '3rd Year' },
  { value: 4, label: '4th Year' },
];

export const GENDER_OPTIONS: StudentGender[] = ['Male', 'Female', 'Other'];

export const STATUS_OPTIONS: StudentStatus[] = ['Active', 'Inactive'];
