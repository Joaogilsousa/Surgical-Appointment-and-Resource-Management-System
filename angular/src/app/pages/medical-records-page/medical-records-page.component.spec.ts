import { TestBed, ComponentFixture } from '@angular/core/testing';
import { MedicalRecordsPageComponent } from './medical-records-page.component';
import { MedicalRecordsServiceService } from '../../services/medical-records-service.service';
import { MedicalRecord } from '../../model/MedicalRecord';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';

describe('MedicalRecordsPageComponent', () => {
  let component: MedicalRecordsPageComponent;
  let fixture: ComponentFixture<MedicalRecordsPageComponent>;
  let recordServiceSpy: jasmine.SpyObj<MedicalRecordsServiceService>;

  beforeEach(async () => {
    const recordSpy = jasmine.createSpyObj('MedicalRecordsServiceService', ['getAll', 'update']);

    await TestBed.configureTestingModule({
      imports: [FormsModule, MedicalRecordsPageComponent],
      providers: [
        { provide: MedicalRecordsServiceService, useValue: recordSpy }
      ]
    }).compileComponents();

    recordServiceSpy = TestBed.inject(MedicalRecordsServiceService) as jasmine.SpyObj<MedicalRecordsServiceService>;
    fixture = TestBed.createComponent(MedicalRecordsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch medical records on init', async () => {
    const mockRecords: MedicalRecord[] = [
      { id: '1', patient: 'John Doe', allergies: [], conditions: [], oldEntries: [] }
    ];
    recordServiceSpy.getAll.and.returnValue(Promise.resolve(mockRecords));

    await component.fetchRecords();

    expect(component.records).toEqual(mockRecords);
    expect(recordServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should handle record selection', () => {
    const mockRecords: MedicalRecord[] = [
      { id: '1', patient: 'John Doe', allergies: [], conditions: [], oldEntries: [] }
    ];
    component.records = mockRecords;

    const event = { target: { value: '1' } } as unknown as Event;
    component.onRecordSelect(event);

    expect(component.selectedRecord).toEqual(mockRecords[0]);
  });

  it('should handle allergy selection', () => {
    const mockRecord: MedicalRecord = {
      id: '1', patient: 'John Doe', allergies: [{ id: '1', name: 'Allergy1', description: 'Description1' }], conditions: [], oldEntries: []
    };
    component.selectedRecord = mockRecord;

    const event = { target: { value: 'Allergy1' } } as unknown as Event;
    component.onAllergySelect(event);

    expect(component.selectedAllergy).toEqual(mockRecord.allergies[0]);
  });

  it('should handle condition selection', () => {
    const mockRecord: MedicalRecord = {
      id: '1', patient: 'John Doe', allergies: [], conditions: [{ id: '1', name: 'Condition1', description: 'Description1' }], oldEntries: []
    };
    component.selectedRecord = mockRecord;

    const event = { target: { value: 'Condition1' } } as unknown as Event;
    component.onConditionSelect(event);

    expect(component.selectedCondition).toEqual(mockRecord.conditions[0]);
  });

  it('should toggle edit mode', () => {
    const mockRecord: MedicalRecord = {
      id: '1', patient: 'John Doe', allergies: [{ id: '1', name: 'Allergy1', description: 'Description1' }], conditions: [{ id: '1', name: 'Condition1', description: 'Description1' }], oldEntries: []
    };
    component.selectedRecord = mockRecord;

    component.editRecord();

    expect(component.editing).toBeTrue();
  });

  it('should remove allergy and update record', async () => {
    const mockRecord: MedicalRecord = {
      id: '1', patient: 'John Doe', allergies: [{ id: '1', name: 'Allergy1', description: 'Description1' }], conditions: [], oldEntries: []
    };
    component.selectedRecord = mockRecord;
    component.selectedAllergy = mockRecord.allergies[0];
    recordServiceSpy.update.and.returnValue(Promise.resolve(mockRecord));

    await component.removeAllergy();

    expect(component.selectedRecord?.allergies.length).toBe(0);
    expect(component.selectedRecord?.oldEntries.length).toBe(1);
    expect(recordServiceSpy.update).toHaveBeenCalled();
  });

  it('should remove condition and update record', async () => {
    const mockRecord: MedicalRecord = {
      id: '1', patient: 'John Doe', allergies: [], conditions: [{ id: '1', name: 'Condition1', description: 'Description1' }], oldEntries: []
    };
    component.selectedRecord = mockRecord;
    component.selectedCondition = mockRecord.conditions[0];
    recordServiceSpy.update.and.returnValue(Promise.resolve(mockRecord));

    await component.removeCondition();

    expect(component.selectedRecord?.conditions.length).toBe(0);
    expect(component.selectedRecord?.oldEntries.length).toBe(1);
    expect(recordServiceSpy.update).toHaveBeenCalled();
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
      allergies: [{ id: '1', name: 'Allergy1', description: 'Description1' }],
      conditions: [{ id: '1', name: 'Condition1', description: 'Description2' }],
      oldEntries: []
    };
    const query = 'Allergy1';
    const hasResults = component.hasFilteredResults(selectedRecord, query);

    expect(hasResults).toBeTrue();
  });

  it('should cancel edit mode', () => {
    component.editing = true;

    component.cancelEdit();

    expect(component.editing).toBeFalse();
  });
});
