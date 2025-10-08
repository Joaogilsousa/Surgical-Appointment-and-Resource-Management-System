import {ComponentFixture, TestBed} from '@angular/core/testing';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AddPatientPageComponent } from './add-patient-page.component';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../model/Patient';
import { of, throwError } from 'rxjs';

describe('AddPatientPageComponent', () => {
  let component: AddPatientPageComponent;
  let fixture: ComponentFixture<AddPatientPageComponent>;
  let patientServiceSpy: jasmine.SpyObj<PatientService>;

  beforeEach(async () => {
    const patientServiceMock = jasmine.createSpyObj('PatientService', ['register']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, AddPatientPageComponent],
      providers: [
        FormBuilder,
        { provide: PatientService, useValue: patientServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddPatientPageComponent);
    component = fixture.componentInstance;
    patientServiceSpy = TestBed.inject(PatientService) as jasmine.SpyObj<PatientService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not register patient when form is invalid', async () => {
    spyOn(window, 'alert');
    component.patientForm.setValue({
      fullName: '',
      birthDate: '',
      gender: '',
      phone: '',
      email: '',
      emergencyContact: ''
    });

    await component.registerPatient();
    expect(patientServiceSpy.register).not.toHaveBeenCalled();
    expect(window.alert).toHaveBeenCalledWith('Please fill in all required fields.');
  });

  it('should handle error when registration fails', async () => {
    spyOn(window, 'alert');
    patientServiceSpy.register.and.returnValue(Promise.reject(new Error('Registration failed')));

    component.patientForm.setValue({
      fullName: 'John Doe',
      birthDate: '1990-01-01',
      gender: 'Male',
      phone: '1234567890',
      email: 'john.doe@example.com',
      emergencyContact: 'Jane Doe'
    });

    await component.registerPatient();
    expect(window.alert).toHaveBeenCalledWith('Failed to register patient.');
  });
});
