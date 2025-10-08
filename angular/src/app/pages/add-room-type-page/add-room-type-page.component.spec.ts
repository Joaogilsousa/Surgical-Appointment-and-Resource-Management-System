import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddOperationTypePageComponent } from './add-operation-type-page.component';
import { FormBuilder, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { OperationTypeService } from '../../services/operation-type.service';
import { OperationType } from '../../model/OperationType';
import { CommonModule } from '@angular/common';
import { provideNgxMask } from 'ngx-mask';
import { of } from 'rxjs';

describe('AddOperationTypePageComponent', () => {
  let component: AddOperationTypePageComponent;
  let fixture: ComponentFixture<AddOperationTypePageComponent>;
  let operationTypeServiceSpy: jasmine.SpyObj<OperationTypeService>;

  beforeEach(async () => {
    const operationTypeServiceMock = jasmine.createSpyObj('OperationTypeService', ['createOperationType']);

    await TestBed.configureTestingModule({
      imports: [FormsModule, ReactiveFormsModule, CommonModule, AddOperationTypePageComponent],
      providers: [
        FormBuilder,
        provideNgxMask(),
        { provide: OperationTypeService, useValue: operationTypeServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddOperationTypePageComponent);
    component = fixture.componentInstance;
    operationTypeServiceSpy = TestBed.inject(OperationTypeService) as jasmine.SpyObj<OperationTypeService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add a staff member', () => {
    component.addStaff();
    expect(component.requiredStaff.length).toBe(1);
  });

  it('should remove a staff member', () => {
    component.addStaff();
    component.removeStaff(0);
    expect(component.requiredStaff.length).toBe(0);
  });

  it('should not create operation type when form is invalid', async () => {
    spyOn(window, 'alert');
    component.operationTypeForm.setValue({
      operationName: '',
      estimatedDuration: '02:00:00',
      requiredStaff: []
    });

    await component.createOperationType();
    expect(operationTypeServiceSpy.createOperationType).not.toHaveBeenCalled();
  });

  it('should handle error when creation fails', async () => {
    spyOn(window, 'alert');
    operationTypeServiceSpy.createOperationType.and.returnValue(Promise.reject(new Error('Creation failed')));

    component.addStaff(); // Add a staff member to the FormArray

    component.operationTypeForm.setValue({
      operationName: 'Type1',
      estimatedDuration: '02:00:00',
      requiredStaff: [{ staffRole: 'Doctor', staffSpecialization: 'Cardiology' }]
    });

    await component.createOperationType();
    expect(window.alert).toHaveBeenCalledWith('Failed to create Operation Type.');
  });
});
