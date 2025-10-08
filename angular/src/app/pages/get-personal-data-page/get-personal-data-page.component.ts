import { Component, OnInit } from '@angular/core';
import { PatientService } from '../../services/patient.service';
import { CommonModule } from '@angular/common'; // For *ngIf and *ngFor
import { Patient } from '../../model/Patient';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormGroup, FormBuilder } from '@angular/forms';

@Component({
  standalone: true,
  imports: [
    CommonModule, // Import CommonModule for *ngIf and *ngFor
    FormsModule
  ],
  templateUrl: './get-personal-data-page.component.html',
  styleUrls: ['./get-personal-data-page.component.css']
})
export class GetPersonalDataPageComponent implements OnInit {
  patient: Patient | null = null;
  isFetching: boolean = false;
  editForm: FormGroup;

  constructor(private patientService: PatientService, private fb: FormBuilder) {
    // Initialize the reactive form
    this.editForm = this.fb.group({
      condition: [''],
      email: [''],
      phone: ['']
    });
  }

  ngOnInit(): void {
    this.fetch();
  }

  // Method to fetch authenticated patient
  fetch(): void {
    this.isFetching = true;
    this.patientService.getData()
      .then(patient => {
        this.patient = patient;
        this.editForm.patchValue({
          email: patient.email,
          phone: patient.phone
        });
      })
      .catch((e: Error) => {
        console.error(e);
        alert('Error fetching patient data');
      })
      .finally(() => {
        this.isFetching = false;
      });
  }
}
