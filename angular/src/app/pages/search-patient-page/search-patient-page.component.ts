import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../model/Patient';
import {CommonModule, NgClass} from '@angular/common';

@Component({
  selector: 'app-search-patient-page',
  standalone: true,
  imports: [
    CommonModule,
    NgClass,
    FormsModule,
    ReactiveFormsModule
  ],  templateUrl: './search-patient-page.component.html',
  styleUrls: ['./search-patient-page.component.css']
})
export class SearchPatientPageComponent implements OnInit {
  patients: Patient[] = [];
  isFetching: boolean = false;
  searchTextControl: FormControl = new FormControl;
  selectedPatient: Patient | null = null;
  isEditing: boolean = false;
  editForm: FormGroup;

  constructor(private patientService: PatientService, private fb: FormBuilder) {
    this.editForm = this.fb.group({
      fullName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],  // Phone validation (numeric only)
      email: ['', [Validators.required, Validators.email]],
      medicalConditions: this.fb.array([]),
      emergencyContact: ['', Validators.required],
      appointmentHistory: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.fetch();
  }

  fetch(query?: string) {
    this.isFetching = true;
    this.patientService.getAll()
      .then((r: Patient[]) => {
        this.patients = r
          .filter(type => type.isActive)// Exclude "anonymous"
          .filter(type => this.matchSearch(type, query)); // Apply search filter
      })
      .catch((e: Error) => {
        console.error(e);


        alert('Error fetching data');
      })
      .finally(() => (this.isFetching = false));
  }

  search() {
    const searchText = this.searchTextControl.value;
    this.fetch(searchText);
  }

  private matchSearch(patient: Patient, query: string | undefined): boolean {
    if (!query) return true;
    query = query.toLowerCase();
    return (
      patient.fullName.toLowerCase().includes(query) || // Search by full name
      patient.medicalRecordNumber.toLowerCase().includes(query) // Search by medical record number
    );
  }

  selectPatient(patient: Patient): void {
    this.selectedPatient = patient;
    this.isEditing = false;
    this.editForm.reset();
  }

  startEdit(): void {
    if (this.selectedPatient) {
      this.isEditing = true;
      this.editForm.patchValue(this.selectedPatient);
    }
  }

  async saveEdit(): Promise<void> {
    if (this.editForm.valid && this.selectedPatient) {
      const updatedPatient: Patient = {
        ...this.selectedPatient,
        fullName: this.editForm.value.fullName,
        phone: this.editForm.value.phone,
        email: this.editForm.value.email,
        medicalConditions: this.editForm.value.medicalConditions.map((mc: any) => mc.condition),
        emergencyContact: this.editForm.value.emergencyContact
      };
      try {
        await this.patientService.updatePatient(this.selectedPatient.medicalRecordNumber, updatedPatient);
        this.isEditing = false;
        this.selectedPatient = null;
        this.search();
        alert('Patient updated successfully!');
      } catch (error) {
        console.error('Failed to save changes:', error);
        alert('Failed to save changes');
      }
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.selectedPatient = null;
    this.editForm.reset();
  }

  async removeSelectedPatient(): Promise<void> {
    if (this.selectedPatient) {
      try {
        await this.patientService.delete(this.selectedPatient.email);
        this.patients = this.patients.filter(patient => patient.email !== this.selectedPatient!.email);
        this.selectedPatient = null;
        alert('Patient deleted successfully!');
      } catch (error) {
        console.error('Error removing patient:', error);
        alert('Error removing patient');
      }
    }
  }

  addMedicalCondition(): void {
    const medicalConditions = this.editForm.get('medicalConditions') as FormArray;
    medicalConditions.push(this.fb.group({
      condition: ['', Validators.required]
    }));
  }

  removeMedicalCondition(index: number): void {
    const medicalConditions = this.editForm.get('medicalConditions') as FormArray;
    medicalConditions.removeAt(index);
  }

  get medicalConditionsControls() {
    return (this.editForm.get('medicalConditions') as FormArray).controls;
  }
}
