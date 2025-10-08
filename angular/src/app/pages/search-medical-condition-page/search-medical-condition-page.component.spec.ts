import { TestBed, ComponentFixture } from '@angular/core/testing';
import { SearchMedicalConditionPageComponent } from './search-medical-condition-page.component';
import { MedicalConditionServiceService } from '../../services/medical-condition-service.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { MedicalCondition } from '../../model/MedicalCondition';

describe('SearchMedicalConditionPageComponent', () => {
  let component: SearchMedicalConditionPageComponent;
  let fixture: ComponentFixture<SearchMedicalConditionPageComponent>;
  let medicalConditionServiceSpy: jasmine.SpyObj<MedicalConditionServiceService>;

  beforeEach(async () => {
    const medicalConditionSpy = jasmine.createSpyObj('MedicalConditionServiceService', ['getAll', 'update']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, BrowserAnimationsModule, SearchMedicalConditionPageComponent],
      providers: [
        { provide: MedicalConditionServiceService, useValue: medicalConditionSpy },
        FormBuilder
      ]
    }).compileComponents();

    medicalConditionServiceSpy = TestBed.inject(MedicalConditionServiceService) as jasmine.SpyObj<MedicalConditionServiceService>;
    fixture = TestBed.createComponent(SearchMedicalConditionPageComponent);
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

    expect(component.medicalConditions).toEqual(mockConditions);
    expect(medicalConditionServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should filter medical conditions based on search query', async () => {
    const mockConditions: MedicalCondition[] = [
      { id: '1', name: 'Condition1', description: 'Description1' },
      { id: '2', name: 'Condition2', description: 'Description2' }
    ];
    medicalConditionServiceSpy.getAll.and.returnValue(Promise.resolve(mockConditions));
    component.searchTextControl.setValue('Condition1');

    await component.search();

    expect(component.medicalConditions.length).toBe(1);
    expect(component.medicalConditions[0].name).toBe('Condition1');
  });

  it('should select a medical condition', () => {
    const mockCondition: MedicalCondition = { id: '1', name: 'Condition1', description: 'Description1' };
    component.selectMedicalCondition(mockCondition);

    expect(component.selectedMedicalCondition).toEqual(mockCondition);
  });

  it('should activate the form for editing a medical condition', () => {
    const mockCondition: MedicalCondition = { id: '1', name: 'Condition1', description: 'Description1' };
    component.selectMedicalCondition(mockCondition);
    component.editMedicalCondition();

    expect(component.isEditing).toBeTrue();
    expect(component.editForm.value.name).toBe('Condition1');
    expect(component.editForm.value.description).toBe('Description1');
  });

  it('should save the edited medical condition', async () => {
    const mockCondition: MedicalCondition = { id: '1', name: 'Condition1', description: 'Description1' };
    component.selectMedicalCondition(mockCondition);
    component.editMedicalCondition();
    component.editForm.setValue({ name: 'UpdatedCondition', description: 'UpdatedDescription' });
    medicalConditionServiceSpy.update.and.returnValue(Promise.resolve(mockCondition));

    await component.saveEdit();

    expect(medicalConditionServiceSpy.update).toHaveBeenCalled();
    expect(component.isEditing).toBeFalse();
    expect(component.selectedMedicalCondition).toBeNull();
  });

  it('should cancel the edit process', () => {
    component.isEditing = true;
    component.selectedMedicalCondition = { id: '1', name: 'Condition1', description: 'Description1' };
    component.editForm.setValue({ name: 'Condition1', description: 'Description1' });

    component.cancelEdit();

    expect(component.isEditing).toBeFalse();
    expect(component.selectedMedicalCondition).toBeNull();
    expect(component.editForm.value.name).toBe('');
    expect(component.editForm.value.description).toBe('');
  });
});
