import { TestBed, ComponentFixture } from '@angular/core/testing';
import { SearchMedicalConditionDoctorPageComponent } from './search-medical-condition-doctor-page.component';
import { MedicalConditionServiceService } from '../../services/medical-condition-service.service';
import { MedicalRecordsServiceService } from '../../services/medical-records-service.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { MedicalCondition } from '../../model/MedicalCondition';
import { MedicalRecord } from '../../model/MedicalRecord';

describe('SearchMedicalConditionDoctorPageComponent', () => {
  let component: SearchMedicalConditionDoctorPageComponent;
  let fixture: ComponentFixture<SearchMedicalConditionDoctorPageComponent>;
  let medicalConditionServiceSpy: jasmine.SpyObj<MedicalConditionServiceService>;
  let medicalRecordServiceSpy: jasmine.SpyObj<MedicalRecordsServiceService>;

  beforeEach(async () => {
    const conditionSpy = jasmine.createSpyObj('MedicalConditionServiceService', ['getAll', 'update']);
    const recordSpy = jasmine.createSpyObj('MedicalRecordsServiceService', ['getAll', 'update']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, BrowserAnimationsModule, SearchMedicalConditionDoctorPageComponent],
      providers: [
        { provide: MedicalConditionServiceService, useValue: conditionSpy },
        { provide: MedicalRecordsServiceService, useValue: recordSpy },
        FormBuilder
      ]
    }).compileComponents();

    medicalConditionServiceSpy = TestBed.inject(MedicalConditionServiceService) as jasmine.SpyObj<MedicalConditionServiceService>;
    medicalRecordServiceSpy = TestBed.inject(MedicalRecordsServiceService) as jasmine.SpyObj<MedicalRecordsServiceService>;
    fixture = TestBed.createComponent(SearchMedicalConditionDoctorPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch medical conditions on init', async () => {
    const mockConditions: MedicalCondition[] = [
      { id: '1', name: 'Condition1', description: 'Description1' }
    ];
    medicalConditionServiceSpy.getAll.and.returnValue(Promise.resolve(mockConditions));

    await component.fetch();

    expect(component.conditions).toEqual(mockConditions);
    expect(medicalConditionServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should fetch medical records on init', async () => {
    const mockRecords: MedicalRecord[] = [
      { id: '1', patient: 'John Doe', allergies: [], conditions: [], oldEntries: [] }
    ];
    medicalRecordServiceSpy.getAll.and.returnValue(Promise.resolve(mockRecords));

    await component.fetchRecords();

    expect(component.records).toEqual(mockRecords);
    expect(medicalRecordServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should filter medical conditions based on search query', async () => {
    const mockConditions: MedicalCondition[] = [
      { id: '1', name: 'Condition1', description: 'Description1' },
      { id: '2', name: 'Condition2', description: 'Description2' }
    ];
    medicalConditionServiceSpy.getAll.and.returnValue(Promise.resolve(mockConditions));
    component.searchTextControl.setValue('Condition1');

    await component.search();

    expect(component.conditions.length).toBe(1);
    expect(component.conditions[0].name).toBe('Condition1');
  });

  it('should select a medical condition', () => {
    const mockCondition: MedicalCondition = { id: '1', name: 'Condition1', description: 'Description1' };
    component.selectCondition(mockCondition);

    expect(component.selectedCondition).toEqual(mockCondition);
  });

  it('should activate the form for assigning a medical condition', () => {
    component.addToPatientRecord();

    expect(component.assign).toBeTrue();
  });

  it('should assign a medical condition to a patient record', async () => {
    const mockCondition: MedicalCondition = { id: '1', name: 'Condition1', description: 'Description1' };
    const mockRecord: MedicalRecord = { id: '1', patient: 'John Doe', allergies: [], conditions: [], oldEntries: [] };
    component.selectedCondition = mockCondition;
    component.assignForm.setValue({ patient: mockRecord });
    medicalRecordServiceSpy.update.and.returnValue(Promise.resolve(mockRecord));

    await component.assignCondition();

    expect(mockRecord.conditions.length).toBe(1);
    expect(mockRecord.conditions[0]).toEqual(mockCondition);
    expect(medicalRecordServiceSpy.update).toHaveBeenCalled();
  });

  it('should cancel the assignment process', () => {
    component.assign = true;
    component.selectedCondition = { id: '1', name: 'Condition1', description: 'Description1' };
    component.assignForm.setValue({ patient: 'John Doe' });

    component.cancelAssign();

    expect(component.assign).toBeFalse();
    expect(component.selectedCondition).toBeNull();
    expect(component.assignForm.value.patient).toBe('');
  });
});
