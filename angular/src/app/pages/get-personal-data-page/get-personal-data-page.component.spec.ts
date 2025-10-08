import { TestBed, ComponentFixture, waitForAsync } from '@angular/core/testing';
import { GetPersonalDataPageComponent } from './get-personal-data-page.component';
import { PatientService } from '../../services/patient.service';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';

// Mock data
const mockPatient = {
  fullName: 'John Doe',
  birthDate: '1980-01-01',
  gender: 'Male',
  medicalRecordNumber: '123456',
  phone: '123-456-7890',
  email: 'john.doe@example.com',
  medicalConditions: ['Diabetes'],
  emergencyContact: 'Jane Doe',
  appointmentHistory: ['2023-10-01'],
  isActive: true
};

// Mock PatientService
class MockPatientService {
  getData(): Promise<any> {
    return Promise.resolve(mockPatient);
  }
}

describe('GetPersonalDataPageComponent', () => {
  let component: GetPersonalDataPageComponent;
  let fixture: ComponentFixture<GetPersonalDataPageComponent>;
  let patientService: PatientService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        GetPersonalDataPageComponent // Import the standalone component here
      ],
      providers: [
        { provide: PatientService, useClass: MockPatientService }
      ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GetPersonalDataPageComponent);
    component = fixture.componentInstance;
    patientService = TestBed.inject(PatientService);
    fixture.detectChanges(); // Trigger initial data binding
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch patient data on initialization', async () => {
    spyOn(patientService, 'getData').and.callThrough();
    await component.ngOnInit();
    expect(patientService.getData).toHaveBeenCalled();
    expect(component.patient).toEqual(mockPatient);
  });

  it('should populate the form with fetched patient data', async () => {
    await component.ngOnInit();
    expect(component.editForm.value).toEqual({
      email: mockPatient.email,
      phone: mockPatient.phone,
      condition: '' // Default value
    });
  });

  it('should display loading state when fetching data', async () => {
    spyOn(patientService, 'getData').and.callFake(() =>
      new Promise(resolve => setTimeout(() => resolve(mockPatient), 100))
    );
    component.fetch();
    expect(component.isFetching).toBeTrue();
    await fixture.whenStable();
    expect(component.isFetching).toBeFalse();
  });
});
