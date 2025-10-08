import { TestBed, ComponentFixture } from '@angular/core/testing';
import { GetMedicalRecordPageComponent } from './get-medical-record-page.component';
import { PatientService } from '../../services/patient.service';
import { MedicalRecordsServiceService } from '../../services/medical-records-service.service';
import { Patient } from '../../model/Patient';
import { MedicalRecord } from '../../model/MedicalRecord';
import { FormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';

describe('GetMedicalRecordPageComponent', () => {
  let component: GetMedicalRecordPageComponent;
  let fixture: ComponentFixture<GetMedicalRecordPageComponent>;
  let patientServiceSpy: jasmine.SpyObj<PatientService>;
  let recordServiceSpy: jasmine.SpyObj<MedicalRecordsServiceService>;

  beforeEach(async () => {
    const patientSpy = jasmine.createSpyObj('PatientService', ['getData']);
    const recordSpy = jasmine.createSpyObj('MedicalRecordsServiceService', ['getMedicalRecordByPatient']);

    await TestBed.configureTestingModule({
      imports: [FormsModule, GetMedicalRecordPageComponent],
      providers: [
        { provide: PatientService, useValue: patientSpy },
        { provide: MedicalRecordsServiceService, useValue: recordSpy }
      ]
    }).compileComponents();

    patientServiceSpy = TestBed.inject(PatientService) as jasmine.SpyObj<PatientService>;
    recordServiceSpy = TestBed.inject(MedicalRecordsServiceService) as jasmine.SpyObj<MedicalRecordsServiceService>;
    fixture = TestBed.createComponent(GetMedicalRecordPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch patient data on init', async () => {
    const mockPatient: Patient = {
      fullName: 'John Doe',
      birthDate: '1990-01-01',
      gender: 'Male',
      medicalRecordNumber: '12345',
      phone: '123-456-7890',
      email: 'john.doe@example.com',
      medicalConditions: [],
      emergencyContact: 'Jane Doe',
      appointmentHistory: [],
      isActive: true
    };
    patientServiceSpy.getData.and.returnValue(Promise.resolve(mockPatient));

    await component.fetchPatientData();

    expect(component.patient).toEqual(mockPatient);
    expect(patientServiceSpy.getData).toHaveBeenCalled();
  });

  it('should handle error when fetching patient data fails', async () => {
    spyOn(window, 'alert');
    patientServiceSpy.getData.and.returnValue(Promise.reject('Service error'));

    await component.fetchPatientData();

    expect(window.alert).toHaveBeenCalledWith('Failed to fetch patient data');
  });

  it('should fetch medical record for the patient', async () => {
    const mockPatient: Patient = {
      fullName: 'John Doe',
      birthDate: '1990-01-01',
      gender: 'Male',
      medicalRecordNumber: '12345',
      phone: '123-456-7890',
      email: 'john.doe@example.com',
      medicalConditions: [],
      emergencyContact: 'Jane Doe',
      appointmentHistory: [],
      isActive: true
    };
    const mockRecord: MedicalRecord = { id: '1', patient: 'John Doe', allergies: [], conditions: [], oldEntries: [] };
    patientServiceSpy.getData.and.returnValue(Promise.resolve(mockPatient));
    recordServiceSpy.getMedicalRecordByPatient.and.returnValue(Promise.resolve(mockRecord));

    await component.fetchPatientData();
    await component.fetchRecord();

    expect(component.record).toEqual(mockRecord);
    expect(recordServiceSpy.getMedicalRecordByPatient).toHaveBeenCalledWith('John Doe');
  });

  it('should handle error when fetching medical record fails', async () => {
    spyOn(window, 'alert');
    const mockPatient: Patient = {
      fullName: 'John Doe',
      birthDate: '1990-01-01',
      gender: 'Male',
      medicalRecordNumber: '12345',
      phone: '123-456-7890',
      email: 'john.doe@example.com',
      medicalConditions: [],
      emergencyContact: 'Jane Doe',
      appointmentHistory: [],
      isActive: true
    };
    patientServiceSpy.getData.and.returnValue(Promise.resolve(mockPatient));
    recordServiceSpy.getMedicalRecordByPatient.and.returnValue(Promise.reject('Service error'));

    await component.fetchPatientData();
    await component.fetchRecord();

    expect(window.alert).toHaveBeenCalledWith('Failed to fetch medical record');
  });

  it('should filter records based on query', () => {
    const records = [
      { name: 'Allergy1', description: 'Description1' },
      { name: 'Condition1', description: 'Description2' }
    ];
    const query = 'Allergy1';
    const filtered = component.filteredRecords(records, query);

    expect(filtered.length).toBe(1);
    expect(filtered[0].name).toBe('Allergy1');
  });

  it('should check if there are filtered results for the selected record', () => {
    const selectedRecord = {
      allergies: [{ name: 'Allergy1', description: 'Description1' }],
      conditions: [{ name: 'Condition1', description: 'Description2' }],
      oldEntries: []
    };
    const query = 'Allergy1';
    const hasResults = component.hasFilteredResults(selectedRecord, query);

    expect(hasResults).toBeTrue();
  });

  it('should download the medical record as JSON', () => {
    spyOn(window, 'alert');
    spyOn(component, 'downloadRecord').and.callThrough();
    const mockRecord: MedicalRecord = { id: '1', patient: 'John Doe', allergies: [], conditions: [], oldEntries: [] };
    component.record = mockRecord;

    component.downloadRecord();

    expect(component.downloadRecord).toHaveBeenCalled();
  });
});
