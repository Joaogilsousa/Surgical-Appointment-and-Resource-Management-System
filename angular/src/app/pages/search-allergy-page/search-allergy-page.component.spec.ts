import { TestBed, ComponentFixture } from '@angular/core/testing';
import { SearchAllergyPageComponent } from './search-allergy-page.component';
import { AllergyServiceService } from '../../services/allergy-service.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { Allergy } from '../../model/Allergy';

describe('SearchAllergyPageComponent', () => {
  let component: SearchAllergyPageComponent;
  let fixture: ComponentFixture<SearchAllergyPageComponent>;
  let allergyServiceSpy: jasmine.SpyObj<AllergyServiceService>;

  beforeEach(async () => {
    const allergySpy = jasmine.createSpyObj('AllergyServiceService', ['getAll', 'update']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, BrowserAnimationsModule, SearchAllergyPageComponent],
      providers: [
        { provide: AllergyServiceService, useValue: allergySpy },
        FormBuilder
      ]
    }).compileComponents();

    allergyServiceSpy = TestBed.inject(AllergyServiceService) as jasmine.SpyObj<AllergyServiceService>;
    fixture = TestBed.createComponent(SearchAllergyPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch allergies on init', async () => {
    const mockAllergies: Allergy[] = [
      { id: '1', name: 'Allergy1', description: 'Description1' }
    ];
    allergyServiceSpy.getAll.and.returnValue(Promise.resolve(mockAllergies));

    await component.fetch();

    expect(component.allergies).toEqual(mockAllergies);
    expect(allergyServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should filter allergies based on search query', async () => {
    const mockAllergies: Allergy[] = [
      { id: '1', name: 'Allergy1', description: 'Description1' },
      { id: '2', name: 'Allergy2', description: 'Description2' }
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

  it('should activate the form for editing an allergy', () => {
    const mockAllergy: Allergy = { id: '1', name: 'Allergy1', description: 'Description1' };
    component.selectAllergy(mockAllergy);
    component.editAllergy();

    expect(component.isEditing).toBeTrue();
    expect(component.editForm.value.name).toBe('Allergy1');
    expect(component.editForm.value.description).toBe('Description1');
  });

  it('should save the edited allergy', async () => {
    const mockAllergy: Allergy = { id: '1', name: 'Allergy1', description: 'Description1' };
    component.selectAllergy(mockAllergy);
    component.editAllergy();
    component.editForm.setValue({ name: 'UpdatedAllergy', description: 'UpdatedDescription' });
    allergyServiceSpy.update.and.returnValue(Promise.resolve(mockAllergy));

    await component.saveEdit();

    expect(allergyServiceSpy.update).toHaveBeenCalled();
    expect(component.isEditing).toBeFalse();
    expect(component.selectedAllergy).toBeNull();
  });

  it('should cancel the edit process', () => {
    component.isEditing = true;
    component.selectedAllergy = { id: '1', name: 'Allergy1', description: 'Description1' };
    component.editForm.setValue({ name: 'Allergy1', description: 'Description1' });

    component.cancelEdit();

    expect(component.isEditing).toBeFalse();
    expect(component.selectedAllergy).toBeNull();
    expect(component.editForm.value.name).toBe('');
    expect(component.editForm.value.description).toBe('');
  });
});
