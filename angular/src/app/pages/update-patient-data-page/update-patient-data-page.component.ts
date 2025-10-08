import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Patient} from '../../model/Patient';
import {PatientService} from '../../services/patient.service';

@Component({
  selector: 'app-update-patient-data-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './update-patient-data-page.component.html',
  styleUrls: ['./update-patient-data-page.component.css']
})
export class UpdatePatientDataPageComponent implements OnInit {
  patientForm!: FormGroup;

  constructor(private patientService: PatientService, private fb: FormBuilder) {
  }

  ngOnInit(): void {
    this.patientForm = this.fb.group({
      fullName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      medicalConditions: [[]],  // Initialized as an empty array to match string[] type
      emergencyContact: ['', Validators.required],
    });
  }

  updatePatientData(): void {
    if (this.patientForm.valid) {
      const updatedData: Patient = {
        ...this.patientForm.value,
        birthDate: '',                // Add defaults or pull in data if needed
        gender: '',
        medicalRecordNumber: '',
        appointmentHistory: [],
        isActive: true
      };

      this.patientService.update(updatedData)
        .then(() => {
          alert('Patient data updated successfully.');
        })
        .catch((error) => {
          console.error('Update failed:', error);
          alert('Failed to update patient data.');
        });

    } else {
      alert('Form is invalid');
    }
  }

}
