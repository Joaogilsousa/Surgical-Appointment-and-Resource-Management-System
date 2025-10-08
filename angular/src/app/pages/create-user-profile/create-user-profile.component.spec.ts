import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RegisterUserComponent } from './create-user-profile';
import { UserService } from '../../services/user.service';
import { of, throwError } from 'rxjs';

describe('RegisterUserComponent', () => {
  let component: RegisterUserComponent;
  let fixture: ComponentFixture<RegisterUserComponent>;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    const userServiceMock = jasmine.createSpyObj('UserService', ['register']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, RegisterUserComponent],
      providers: [
        { provide: UserService, useValue: userServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterUserComponent);
    component = fixture.componentInstance;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should register user when form is valid', async () => {
    const formValues = {
      name: 'John Doe',
      email: 'john.doe@example.com'
    };
    userServiceSpy.register.and.returnValue(Promise.resolve(of(null)));

    component.userForm.setValue(formValues);

    await component.registerUser();
    expect(userServiceSpy.register).toHaveBeenCalledWith(formValues);
    expect(window.alert).toHaveBeenCalledWith('User registered successfully!');
  });

  it('should not register user when form is invalid', async () => {
    spyOn(window, 'alert');
    component.userForm.setValue({
      name: '',
      email: ''
    });

    await component.registerUser();
    expect(userServiceSpy.register).not.toHaveBeenCalled();
    expect(component.isFormInvalid).toBeTrue();
  });

  it('should handle error when registration fails', async () => {
    spyOn(window, 'alert');
    userServiceSpy.register.and.returnValue(Promise.reject(new Error('Registration failed')));

    component.userForm.setValue({
      name: 'John Doe',
      email: 'john.doe@example.com'
    });

    await component.registerUser();
    expect(window.alert).toHaveBeenCalledWith('Failed to register user.');
  });
});
