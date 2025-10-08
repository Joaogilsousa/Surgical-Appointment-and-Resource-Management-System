import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { UpdatePatientDataPageComponent } from './update-patient-data-page.component';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../model/Patient';

describe('UpdatePatientDataPageComponent', () => {
  let component: UpdatePatientDataPageComponent;
  let fixture: ComponentFixture<UpdatePatientDataPageComponent>;
  let patientService: jasmine.SpyObj<PatientService>;

  beforeEach(async () => {
    const patientServiceSpy = jasmine.createSpyObj('PatientService', ['update']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, UpdatePatientDataPageComponent],
      providers: [
        FormBuilder,
        { provide: PatientService, useValue: patientServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UpdatePatientDataPageComponent);
    component = fixture.componentInstance;
    patientService = TestBed.inject(PatientService) as jasmine.SpyObj<PatientService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form on init', () => {
    expect(component.patientForm).toBeDefined();
    expect(component.patientForm.controls['fullName']).toBeDefined();
    expect(component.patientForm.controls['phone']).toBeDefined();
    expect(component.patientForm.controls['email']).toBeDefined();
    expect(component.patientForm.controls['medicalConditions']).toBeDefined();
    expect(component.patientForm.controls['emergencyContact']).toBeDefined();
  });

  it('should update patient data when form is valid', async () => {
    const updatedPatient: Patient = {
      fullName: 'John Doe',
      phone: '1234567890',
      email: 'john@example.com',
      medicalConditions: [],
      emergencyContact: 'Jane Doe',
      birthDate: '',
      gender: '',
      medicalRecordNumber: '',
      appointmentHistory: [],
      isActive: true
    };

    component.patientForm.setValue({
      fullName: 'John Doe',
      phone: '1234567890',
      email: 'john@example.com',
      medicalConditions: [],
      emergencyContact: 'Jane Doe'
    });

    patientService.update.and.returnValue(Promise.resolve());

    await component.updatePatientData();

    expect(patientService.update).toHaveBeenCalledWith(updatedPatient);
  });

  it('should handle error when update fails', async () => {
    component.patientForm.setValue({
      fullName: 'John Doe',
      phone: '1234567890',
      email: 'john@example.com',
      medicalConditions: [],
      emergencyContact: 'Jane Doe'
    });

    patientService.update.and.returnValue(Promise.reject('Error'));

    await component.updatePatientData();

    expect(patientService.update).toHaveBeenCalled();
  });

  it('should alert when form is invalid', () => {
    spyOn(window, 'alert');
    component.patientForm.setValue({
      fullName: '',
      phone: '1234567890',
      email: 'john@example.com',
      medicalConditions: [],
      emergencyContact: 'Jane Doe'
    });

    component.updatePatientData();

    expect(window.alert).toHaveBeenCalledWith('Form is invalid');
  });
});
