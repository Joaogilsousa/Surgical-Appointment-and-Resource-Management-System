import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../model/Patient';

@Component({
  selector: 'app-add-patient-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-patient-page.component.html',
  styleUrls: ['./add-patient-page.component.css']
})
export class AddPatientPageComponent {
  patientForm: FormGroup;

  constructor(private fb: FormBuilder, private patientService: PatientService) {
    // Initialize the form with validators
    this.patientForm = this.fb.group({
      fullName: ['', Validators.required],
      birthDate: ['', Validators.required],
      gender: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],  // Phone validation (numeric only)
      email: ['', [Validators.required, Validators.email]],  // Email validation
      emergencyContact: ['', Validators.required]
    });
  }

  async registerPatient() {
    if (this.patientForm.valid) {
      const newPatient: Patient = this.patientForm.value;

      try {
        await this.patientService.register(newPatient);
        alert('Patient registered successfully!');
        this.patientForm.reset();  // Reset the form after successful registration
      } catch (error) {
        console.error('Error registering patient:', error);
        alert('Failed to register patient.');
      }
    } else {
      alert('Please fill in all required fields.');
    }
  }
}
