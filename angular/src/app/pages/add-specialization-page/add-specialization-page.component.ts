import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, FormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { SpecializationService } from '../../services/specialization.service';
import { Specialization } from '../../model/Specialization';
import { CommonModule } from '@angular/common';
import { provideNgxMask } from 'ngx-mask';

function atLeastOneStaffMember(control: AbstractControl): ValidationErrors | null {
  const formArray = control as FormArray;
  return formArray && formArray.length > 0 ? null : { atLeastOneRequired: true };
}

@Component({
  selector: 'app-add-operation-type-page',
  standalone: true,
  templateUrl: './add-specialization-page.component.html',
  styleUrls: ['./add-specialization-page.component.css'],
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  providers: [provideNgxMask()]
})
export class AddSpecializationPageComponent implements OnInit {
  specializationForm!: FormGroup;
  createdSpecializations: Specialization[] = [];
  specializations: Specialization[] = [];

  constructor(private fb: FormBuilder, private specializationService: SpecializationService) {
    this.specializationForm = this.fb.group({
      specializationName: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadSpecializations();
  }

  async createSpecialization(): Promise<void> {
    if (this.specializationForm.valid) {
      const formValues = this.specializationForm.value;

      const newSpecialization: Specialization = {
        ...formValues
      };

      console.log('Creating Specialization:', newSpecialization);

      try {
        const createdSpecialization = await this.specializationService.createSpecialization(newSpecialization);
        alert('Specialization created successfully!');
        this.createdSpecializations.push(createdSpecialization);
        await this.loadSpecializations();
        this.specializationForm.reset();
      } catch (error) {
        console.error('Error creating Specialization:', error);
        alert('Failed to create Specialization.');
      }
    } else {
      this.specializationForm.markAllAsTouched(); // Marca todos os campos como "tocados" para mostrar erros
    }
  }

  getFieldError(field: string): string | null {
    const control = this.specializationForm.get(field);
    if (control?.hasError('required')) {
      return 'This field is required.';
    }
    return null;
  }

  async loadSpecializations(): Promise<void> {
    try {
      this.specializations = await this.specializationService.getAllSpecializations();
    } catch (error) {
      console.error('Error loading specializations:', error);
    }
  }
}
