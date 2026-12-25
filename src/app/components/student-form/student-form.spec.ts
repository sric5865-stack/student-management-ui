import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { StudentFormComponent } from './student-form';

describe('StudentFormComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentFormComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should reject empty form submission and validate required fields', () => {
    const fixture = TestBed.createComponent(StudentFormComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.onSubmit();
    expect(component['form'].invalid).toBe(true);
    expect(component['form'].controls.fullName.hasError('required')).toBe(true);
    expect(component['form'].controls.email.hasError('required')).toBe(true);
    expect(component['form'].controls.phone.hasError('required')).toBe(true);
    expect(component['form'].controls.course.hasError('required')).toBe(true);
    expect(component['form'].controls.department.hasError('required')).toBe(true);
  });

  it('should validate email format and exact 10-digit phone number', () => {
    const fixture = TestBed.createComponent(StudentFormComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const { email, phone } = component['form'].controls;
    email.setValue('invalid-email');
    expect(email.invalid).toBe(true);
    email.setValue('valid.user@example.com');
    expect(email.valid).toBe(true);

    phone.setValue('12345');
    expect(phone.invalid).toBe(true);
    phone.setValue('98765abc10');
    expect(phone.invalid).toBe(true);
    phone.setValue('9876543210');
    expect(phone.valid).toBe(true);
  });
});
