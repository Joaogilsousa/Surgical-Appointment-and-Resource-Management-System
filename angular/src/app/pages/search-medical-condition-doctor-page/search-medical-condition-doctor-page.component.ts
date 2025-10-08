import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, NgClass } from '@angular/common';
import { MedicalConditionServiceService } from '../../services/medical-condition-service.service';
import { MedicalRecordsServiceService } from '../../services/medical-records-service.service';
import { MedicalCondition } from '../../model/MedicalCondition';
import { MedicalRecord } from '../../model/MedicalRecord';

/**
 * Component for searching, viewing, and assigning medical conditions to patients.
 */
@Component({
  selector: 'app-search-medical-condition-doctor-page', // Component selector
  templateUrl: './search-medical-condition-doctor-page.component.html', // Template for this component
  standalone: true, // Standalone component indicator
  styleUrl: './search-medical-condition-doctor-page.component.css', // Styles for this component
  imports: [
    CommonModule,
    NgClass,
    FormsModule,
    ReactiveFormsModule, // Required modules for forms and directives
  ],
})
export class SearchMedicalConditionDoctorPageComponent implements OnInit {
  conditions: MedicalCondition[] = []; // List of medical conditions fetched from the service
  records: MedicalRecord[] = []; // List of medical records for patients
  isFetching: boolean = false; // Indicates if data is being fetched
  searchTextControl: FormControl = new FormControl(); // Form control for search input
  selectedCondition: MedicalCondition | null = null; // Currently selected medical condition
  assign: boolean = false; // Indicates if the assign action is active
  assignForm: FormGroup; // Form group for assigning a medical condition to a patient

  /**
   * Constructor initializes the services and form builder.
   * @param medicalConditionService - Service for managing medical conditions
   * @param medicalRecordService - Service for managing medical records
   * @param fb - FormBuilder for creating forms
   */
  constructor(
    private medicalConditionService: MedicalConditionServiceService,
    private medicalRecordService: MedicalRecordsServiceService,
    private fb: FormBuilder
  ) {
    this.assignForm = this.fb.group({
      patient: ['', Validators.required], // Patient field with required validation
    });
  }

  /**
   * Lifecycle hook for initializing the component.
   * Fetches medical conditions and patient records on component load.
   */
  ngOnInit(): void {
    this.fetch();
    this.fetchRecords();
  }

  /**
   * Fetches all medical conditions from the service and optionally filters them by a search query.
   * @param query - Optional search query for filtering medical conditions
   */
  fetch(query?: string) {
    this.isFetching = true;
    this.medicalConditionService
      .getAll()
      .then((conditions) => {
        this.conditions = conditions.filter((condition) =>
          this.matchSearch(condition, query)
        );
      })
      .catch((e: Error) => {
        console.error(e);
        alert('Error fetching conditions');
      })
      .finally(() => (this.isFetching = false));
  }

  /**
   * Executes the search for medical conditions based on the search input value.
   */
  search() {
    const searchText = this.searchTextControl.value;
    this.fetch(searchText);
  }

  /**
   * Checks if a medical condition matches the search query.
   * @param condition - The medical condition to check
   * @param query - The search query
   * @returns Boolean indicating if the condition matches the query
   */
  private matchSearch(condition: MedicalCondition, query: string | undefined): boolean {
    if (!query) return true;
    return condition.name.toLowerCase().includes(query.toLowerCase());
  }

  /**
   * Selects a medical condition for viewing or assigning.
   * @param condition - The medical condition to select
   */
  selectCondition(condition: MedicalCondition) {
    this.selectedCondition = condition;
  }

  /**
   * Activates the form for assigning the selected medical condition to a patient.
   */
  addToPatientRecord() {
    this.assign = true;
  }

  /**
   * Assigns the selected medical condition to the patient in the selected medical record.
   */
  assignCondition() {
    const record = this.assignForm.value.patient;
    if (this.selectedCondition) {
      record.conditions.push(this.selectedCondition);
      this.medicalRecordService
        .update(record)
        .then(() => {
          alert('Condition assigned successfully!');
          this.cancelAssign();
        })
        .catch((e) => {
          console.error('Failed to assign condition:', e);
          alert('Failed to assign condition');
        });
    }
  }

  /**
   * Cancels the assign action, resets the form, and refreshes the data.
   */
  cancelAssign() {
    this.assign = false;
    this.selectedCondition = null;
    this.assignForm.reset();
    this.fetch();
  }

  /**
   * Fetches all medical records for patients from the service.
   * @returns A promise resolving to the list of medical records
   */
  async fetchRecords() {
    return (this.records = await this.medicalRecordService.getAll());
  }
}
