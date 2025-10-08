import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { AddAllergyPageComponent } from './add-allergy-page.component';
import { AllergyServiceService } from '../../services/allergy-service.service';
import { Allergy } from '../../model/Allergy';

describe('AddAllergyPageComponent', () => {
  let component: AddAllergyPageComponent;
  let fixture: ComponentFixture<AddAllergyPageComponent>;
  let allergyServiceSpy: jasmine.SpyObj<AllergyServiceService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('AllergyServiceService', ['createAllergy']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, AddAllergyPageComponent],
      providers: [{ provide: AllergyServiceService, useValue: spy }],
    }).compileComponents();

    allergyServiceSpy = TestBed.inject(AllergyServiceService) as jasmine.SpyObj<AllergyServiceService>;
    fixture = TestBed.createComponent(AddAllergyPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with required fields', () => {
    expect(component.allergyForm).toBeDefined();
    expect(component.allergyForm.get('name')).toBeTruthy();
    expect(component.allergyForm.get('description')).toBeTruthy();
  });

  it('should validate the form fields as required', () => {
    const nameControl = component.allergyForm.get('name');
    const descriptionControl = component.allergyForm.get('description');

    nameControl?.setValue('');
    descriptionControl?.setValue('');

    expect(nameControl?.valid).toBeFalse();
    expect(descriptionControl?.valid).toBeFalse();

    nameControl?.setValue('Pollen');
    descriptionControl?.setValue('Causes sneezing and irritation');

    expect(nameControl?.valid).toBeTrue();
    expect(descriptionControl?.valid).toBeTrue();
  });

  it('should display an error message for required fields', () => {
    const nameControl = component.allergyForm.get('name');
    nameControl?.setValue('');
    nameControl?.markAsTouched();

    const errorMessage = component.getFieldError('name');
    expect(errorMessage).toBe('This field is required.');
  });

  it('should call the service to create a new allergy and update the list', async () => {
    const formValues = { name: 'Dust', description: 'Causes asthma' };
    const createdAllergy: Allergy = { ...formValues, id: '1' };

    allergyServiceSpy.createAllergy.and.returnValue(Promise.resolve(createdAllergy));

    component.allergyForm.setValue(formValues);
    await component.createAllergy();

    expect(allergyServiceSpy.createAllergy).toHaveBeenCalledWith(jasmine.objectContaining(formValues));
    expect(component.registeredAllergies).toContain(createdAllergy);
  });

  it('should handle service errors gracefully', async () => {
    spyOn(window, 'alert');
    allergyServiceSpy.createAllergy.and.returnValue(Promise.reject('Service error'));

    component.allergyForm.setValue({ name: 'Dust', description: 'Causes asthma' });
    await component.createAllergy();

    expect(window.alert).toHaveBeenCalledWith('Failed to create allergy.');
  });

  it('should mark all fields as touched if the form is invalid', async () => {
    spyOn(component.allergyForm, 'markAllAsTouched');
    await component.createAllergy();

    expect(component.allergyForm.markAllAsTouched).toHaveBeenCalled();
  });
});
