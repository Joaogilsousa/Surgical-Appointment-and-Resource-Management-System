import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { AddMedicalConditionPageComponent } from './add-medical-condition-page.component';
import { MedicalConditionServiceService } from '../../services/medical-condition-service.service';
import { MedicalCondition } from '../../model/MedicalCondition';

describe('AddMedicalConditionPageComponent', () => {
  let component: AddMedicalConditionPageComponent;
  let fixture: ComponentFixture<AddMedicalConditionPageComponent>;
  let medicalConditionServiceSpy: jasmine.SpyObj<MedicalConditionServiceService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('MedicalConditionServiceService', ['createMedicalCondition']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, AddMedicalConditionPageComponent],
      providers: [{ provide: MedicalConditionServiceService, useValue: spy }],
    }).compileComponents();

    medicalConditionServiceSpy = TestBed.inject(MedicalConditionServiceService) as jasmine.SpyObj<MedicalConditionServiceService>;
    fixture = TestBed.createComponent(AddMedicalConditionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with required fields', () => {
    expect(component.medicalConditionForm).toBeDefined();
    expect(component.medicalConditionForm.get('name')).toBeTruthy();
    expect(component.medicalConditionForm.get('description')).toBeTruthy();
  });

  it('should validate the form fields as required', () => {
    const nameControl = component.medicalConditionForm.get('name');
    const descriptionControl = component.medicalConditionForm.get('description');

    nameControl?.setValue('');
    descriptionControl?.setValue('');

    expect(nameControl?.valid).toBeFalse();
    expect(descriptionControl?.valid).toBeFalse();

    nameControl?.setValue('Asthma');
    descriptionControl?.setValue('Chronic respiratory condition');

    expect(nameControl?.valid).toBeTrue();
    expect(descriptionControl?.valid).toBeTrue();
  });

  it('should display an error message for required fields', () => {
    const nameControl = component.medicalConditionForm.get('name');
    nameControl?.setValue('');
    nameControl?.markAsTouched();

    const errorMessage = component.getFieldError('name');
    expect(errorMessage).toBe('This field is required.');
  });

  it('should call the service to create a new medical condition and update the list', async () => {
    const formValues = { name: 'Asthma', description: 'Chronic respiratory condition' };
    const createdMedicalCondition: MedicalCondition = { ...formValues, id: '1' };

    medicalConditionServiceSpy.createMedicalCondition.and.returnValue(Promise.resolve(createdMedicalCondition));

    component.medicalConditionForm.setValue(formValues);
    await component.createMedicalCondition();

    expect(medicalConditionServiceSpy.createMedicalCondition).toHaveBeenCalledWith(jasmine.objectContaining(formValues));
    expect(component.registeredMedicalConditions).toContain(createdMedicalCondition);
  });

  it('should handle service errors gracefully', async () => {
    spyOn(window, 'alert');
    medicalConditionServiceSpy.createMedicalCondition.and.returnValue(Promise.reject('Service error'));

    component.medicalConditionForm.setValue({ name: 'Asthma', description: 'Chronic respiratory condition' });
    await component.createMedicalCondition();

    expect(window.alert).toHaveBeenCalledWith('Failed to create medical condition.');
  });

  it('should mark all fields as touched if the form is invalid', async () => {
    spyOn(component.medicalConditionForm, 'markAllAsTouched');
    await component.createMedicalCondition();

    expect(component.medicalConditionForm.markAllAsTouched).toHaveBeenCalled();
  });
});
