import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, FormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { OperationTypeService } from '../../services/operation-type.service';
import { SpecializationService } from '../../services/specialization.service';
import { OperationType } from '../../model/OperationType';
import { CommonModule } from '@angular/common';
import { provideNgxMask } from 'ngx-mask';
import {Specialization} from '../../model/Specialization';

function atLeastOneStaffMember(control: AbstractControl): ValidationErrors | null {
  const formArray = control as FormArray;
  return formArray && formArray.length > 0 ? null : { atLeastOneRequired: true };
}

function timeFormatValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  const isValid = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/.test(value);
  return isValid ? null : { invalidTimeFormat: true };
}

@Component({
  selector: 'app-add-operation-type-page',
  standalone: true,
  templateUrl: './add-operation-type-page.component.html',
  styleUrls: ['./add-operation-type-page.component.css'],
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  providers: [provideNgxMask()]
})
export class AddOperationTypePageComponent implements OnInit {
  operationTypeForm!: FormGroup;
  createdOperationTypes: OperationType[] = [];
  specializations: string[] = [];

  constructor(private fb: FormBuilder, private operationTypeService: OperationTypeService, private specializationsService: SpecializationService) {
    this.operationTypeForm = this.fb.group({
      operationName: ['', Validators.required],
      estimatedDuration: ['', [Validators.required, timeFormatValidator]],
      requiredStaff: this.fb.array([], atLeastOneStaffMember)
    });
  }

  ngOnInit(): void {
    this.specializationsService.getAll().then((data: Specialization[]) => {
      this.specializations = data.map(s => s.specializationName);
    });
  }

  get requiredStaff(): FormArray {
    return this.operationTypeForm.get('requiredStaff') as FormArray;
  }

  addStaff(): void {
    const staffGroup = this.fb.group({
      staffRole: ['', Validators.required],
      staffSpecialization: ['', Validators.required]
    });

    this.requiredStaff.push(staffGroup);
  }

  removeStaff(index: number): void {
    this.requiredStaff.removeAt(index);
  }

  async createOperationType(): Promise<void> {
    if (this.operationTypeForm.valid) {
      const formValues = this.operationTypeForm.value;

      const newOperationType: OperationType = {
        ...formValues,
        requiredStaff: formValues.requiredStaff.map((staff: any) => ({
          staffRole: staff.staffRole,
          staffSpecialization: staff.staffSpecialization
        }))
      };

      console.log('Creating Operation Type:', newOperationType);

      try {
        const createdType = await this.operationTypeService.createOperationType(newOperationType);
        alert('Operation Type created successfully!');
        this.createdOperationTypes.push(createdType);
        this.operationTypeForm.reset();
        this.requiredStaff.clear();
      } catch (error) {
        console.error('Error creating operation type:', error);
        alert('Failed to create Operation Type.');
      }
    } else {
      this.operationTypeForm.markAllAsTouched(); // Marca todos os campos como "tocados" para mostrar erros
    }
  }

  getFieldError(field: string): string | null {
    const control = this.operationTypeForm.get(field);
    if (control?.hasError('required')) {
      return 'This field is required.';
    }
    if (control?.hasError('invalidTimeFormat')) {
      return 'Invalid time format. Use HH:MM:SS.';
    }
    return null;
  }

  getStaffArrayError(): string | null {
    return this.requiredStaff.hasError('atLeastOneRequired') ? 'At least one staff member is required.' : null;
  }

  onDurationInput(event: any): void {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length >= 6) {
      value = value.substring(0, 6);
    }

    const formatted = value
      .replace(/(\d{2})(\d{2})(\d{2})/, '$1:$2:$3')
      .substring(0, 8);

    event.target.value = formatted;
    this.operationTypeForm.get('estimatedDuration')?.setValue(formatted, { emitEvent: false });
  }
}
