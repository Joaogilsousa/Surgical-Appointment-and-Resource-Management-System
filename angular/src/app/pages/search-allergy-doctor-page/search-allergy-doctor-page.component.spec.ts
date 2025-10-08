import { TestBed, ComponentFixture } from '@angular/core/testing';
import { SearchAllergyDoctorPageComponent } from './search-allergy-doctor-page.component';
import { AllergyServiceService } from '../../services/allergy-service.service';
import { MedicalRecordsServiceService } from '../../services/medical-records-service.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { Allergy } from '../../model/Allergy';
import { MedicalRecord } from '../../model/MedicalRecord';

describe('SearchAllergyDoctorPageComponent', () => {
  let component: SearchAllergyDoctorPageComponent;
  let fixture: ComponentFixture<SearchAllergyDoctorPageComponent>;
  let allergyServiceSpy: jasmine.SpyObj<AllergyServiceService>;
  let medicalRecordServiceSpy: jasmine.SpyObj<MedicalRecordsServiceService>;

  beforeEach(async () => {
    // Create spies for the services
    const allergySpy = jasmine.createSpyObj('AllergyServiceService', ['getAll', 'update']);
    const recordSpy = jasmine.createSpyObj('MedicalRecordsServiceService', ['getAll', 'update']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, BrowserAnimationsModule, SearchAllergyDoctorPageComponent],
      providers: [
        { provide: AllergyServiceService, useValue: allergySpy },
        { provide: MedicalRecordsServiceService, useValue: recordSpy },
        FormBuilder,
      ],
    }).compileComponents();

    allergyServiceSpy = TestBed.inject(AllergyServiceService) as jasmine.SpyObj<AllergyServiceService>;
    medicalRecordServiceSpy = TestBed.inject(MedicalRecordsServiceService) as jasmine.SpyObj<MedicalRecordsServiceService>;
    fixture = TestBed.createComponent(SearchAllergyDoctorPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch allergies on init', async () => {
    const mockAllergies: Allergy[] = [
      { id: '1', name: 'Allergy1', description: 'Description1' },
    ];
    allergyServiceSpy.getAll.and.returnValue(Promise.resolve(mockAllergies));

    await component.fetch();

    expect(component.allergies).toEqual(mockAllergies);
    expect(allergyServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should fetch medical records on init', async () => {
    const mockRecords: MedicalRecord[] = [
      { id: '1', patient: 'John Doe', allergies: [], conditions: [], oldEntries: [] },
    ];
    medicalRecordServiceSpy.getAll.and.returnValue(Promise.resolve(mockRecords));

    await component.fetchRecords();

    expect(component.records).toEqual(mockRecords);
    expect(medicalRecordServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should filter allergies based on search query', async () => {
    const mockAllergies: Allergy[] = [
      { id: '1', name: 'Allergy1', description: 'Description1' },
      { id: '2', name: 'Allergy2', description: 'Description2' },
    ];
    allergyServiceSpy.getAll.and.returnValue(Promise.resolve(mockAllergies));
    component.searchTextControl.setValue('Allergy1');

    await component.search();

    expect(component.allergies.length).toBe(1);
    expect(component.allergies[0].name).toBe('Allergy1');
  });

  it('should select an allergy', () => {
    const mockAllergy: Allergy = { id: '1', name: 'Allergy1', description: 'Description1' };
    component.selectAllergy(mockAllergy);

    expect(component.selectedAllergy).toEqual(mockAllergy);
  });

  it('should activate the form for assigning an allergy', () => {
    component.addToPatientRecord();

    expect(component.assign).toBeTrue();
  });

  it('should assign an allergy to a patient record', async () => {
    const mockAllergy: Allergy = { id: '1', name: 'Allergy1', description: 'Description1' };
    const mockRecord: MedicalRecord = { id: '1', patient: 'John Doe', allergies: [], conditions: [], oldEntries: [] };
    component.selectedAllergy = mockAllergy;
    component.assignForm.setValue({ patient: mockRecord });
    medicalRecordServiceSpy.update.and.returnValue(Promise.resolve(mockRecord));

    await component.assignAllergy();

    expect(mockRecord.allergies.length).toBe(1);
    expect(mockRecord.allergies[0]).toEqual(mockAllergy);
    expect(medicalRecordServiceSpy.update).toHaveBeenCalled();
  });

  it('should cancel the assignment process', () => {
    component.assign = true;
    component.selectedAllergy = { id: '1', name: 'Allergy1', description: 'Description1' };
    component.assignForm.setValue({ patient: 'John Doe' });

    component.cancelAssign();

    expect(component.assign).toBeFalse();
    expect(component.selectedAllergy).toBeNull();
    expect(component.assignForm.value.patient).toBe('');
  });
});
