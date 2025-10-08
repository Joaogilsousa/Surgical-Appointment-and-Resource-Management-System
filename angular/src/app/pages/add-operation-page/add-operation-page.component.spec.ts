import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AddOperationPageComponent } from './add-operation-page.component';
import { OperationService } from '../../services/operation.service';
import { OperationTypeService } from '../../services/operation-type.service';
import { PatientService } from '../../services/patient.service';
import { OperationType } from '../../model/OperationType';
import { Patient } from '../../model/Patient';
import { Operation } from '../../model/Operation';
import { of } from 'rxjs';

describe('AddOperationPageComponent', () => {
  let component: AddOperationPageComponent;
  let fixture: ComponentFixture<AddOperationPageComponent>;
  let operationServiceSpy: jasmine.SpyObj<OperationService>;
  let operationTypeServiceSpy: jasmine.SpyObj<OperationTypeService>;
  let patientServiceSpy: jasmine.SpyObj<PatientService>;

  beforeEach(async () => {
    const operationServiceMock = jasmine.createSpyObj('OperationService', ['register']);
    const operationTypeServiceMock = jasmine.createSpyObj('OperationTypeService', ['getAll']);
    const patientServiceMock = jasmine.createSpyObj('PatientService', ['getAll']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, AddOperationPageComponent],
      providers: [
        FormBuilder,
        { provide: OperationService, useValue: operationServiceMock },
        { provide: OperationTypeService, useValue: operationTypeServiceMock },
        { provide: PatientService, useValue: patientServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddOperationPageComponent);
    component = fixture.componentInstance;
    operationServiceSpy = TestBed.inject(OperationService) as jasmine.SpyObj<OperationService>;
    operationTypeServiceSpy = TestBed.inject(OperationTypeService) as jasmine.SpyObj<OperationTypeService>;
    patientServiceSpy = TestBed.inject(PatientService) as jasmine.SpyObj<PatientService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch operation types on init', async () => {
    const mockOperationTypes: OperationType[] = [
      {
        operationName: 'Type1',
        requiredStaff: [{ staffRole: 'Doctor', staffSpecialization: 'Cardiology' }],
        estimatedDuration: '20:00:00',
        operationTypeId: '1',
        isActive: true
      }
    ];
    operationTypeServiceSpy.getAll.and.returnValue(Promise.resolve(mockOperationTypes));

    await component.ngOnInit();
    expect(component.operationTypes).toEqual(mockOperationTypes);
    expect(operationTypeServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should fetch patients on init', async () => {
    const mockPatients: Patient[] = [
      {
        fullName: 'Patient1',
        birthDate: '01-01-1980',
        gender: 'Male',
        medicalRecordNumber: '001',
        phone: '1234567890',
        email: 'patient1@example.com',
        medicalConditions: ['Condition1'],
        emergencyContact: 'Emergency Contact1',
        appointmentHistory: ['Appointment1'],
        isActive: true
      }
    ];
    patientServiceSpy.getAll.and.returnValue(Promise.resolve(mockPatients));

    await component.ngOnInit();
    expect(component.patients).toEqual(mockPatients);
    expect(patientServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should not register operation when form is invalid', async () => {
    spyOn(window, 'alert');
    component.operationForm.setValue({
      patientId: '',
      operationTypeId: '1',
      deadline: '2023-12-31',
      priority: 'High'
    });

    await component.registerOperation();
    expect(operationServiceSpy.register).not.toHaveBeenCalled();
    expect(window.alert).toHaveBeenCalledWith('Please fill in all required fields.');
  });

  it('should handle error when registration fails', async () => {
    spyOn(window, 'alert');
    operationServiceSpy.register.and.returnValue(Promise.reject(new Error('Registration failed')));

    component.operationForm.setValue({
      patientId: '1',
      operationTypeId: '1',
      deadline: '2023-12-31',
      priority: 'ELECTIVE'
    });

    await component.registerOperation();
    expect(window.alert).toHaveBeenCalledWith('Failed to register operation.');
  });
});
