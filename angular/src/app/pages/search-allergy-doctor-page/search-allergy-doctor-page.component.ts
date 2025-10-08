import { Component, OnInit } from '@angular/core';
import { AllergyServiceService } from '../../services/allergy-service.service';
import { CommonModule, NgClass } from '@angular/common';
import { Allergy } from '../../model/Allergy';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MedicalRecord } from '../../model/MedicalRecord';
import { MedicalRecordsServiceService } from '../../services/medical-records-service.service';

/**
 * Component for searching and managing allergies.
 * Allows filtering allergies by search query, selecting allergies, and assigning them to patient records.
 */
@Component({
  selector: 'app-search-allergy-page', // Selector for the component
  standalone: true, // Indicates that this is a standalone component
  imports: [
    CommonModule,
    NgClass,
    FormsModule,
    ReactiveFormsModule, // Required modules for forms and common directives
  ],
  templateUrl: './search-allergy-doctor-page.component.html', // Template for the component
  styleUrl: './search-allergy-doctor-page.component.css', // Styles for the component
})
export class SearchAllergyDoctorPageComponent implements OnInit {
  allergies: Allergy[] = []; // List of allergies fetched from the service
  records: MedicalRecord[] = []; // List of medical records
  isFetching: boolean = false; // Indicates whether data is currently being fetched
  searchTextControl: FormControl = new FormControl(); // Form control for search input
  selectedAllergy: Allergy | null = null; // Currently selected allergy
  assign: boolean = false; // Flag indicating whether an allergy is being assigned
  assignForm: FormGroup; // Form group for assigning an allergy to a patient

  /**
   * Constructor initializes services and the assign form.
   * @param allergyService - Service for managing allergies
   * @param medicalRecordService - Service for managing medical records
   * @param fb - FormBuilder for creating forms
   */
  constructor(
    private allergyService: AllergyServiceService,
    private medicalRecordService: MedicalRecordsServiceService,
    private fb: FormBuilder
  ) {
    this.assignForm = this.fb.group({
      patient: ['', Validators.required], // Patient selection is required
    });
  }

  /**
   * Lifecycle hook that initializes the component.
   * Fetches allergies and medical records.
   */
  ngOnInit(): void {
    this.fetch();
    this.fetchRecords();
  }

  /**
   * Fetches all allergies from the service, filtered by an optional query.
   * @param query - Optional search query for filtering allergies
   */
  fetch(query?: string) {
    this.isFetching = true;
    this.allergyService
      .getAll()
      .then((allergies) => {
        this.allergies = allergies.filter((allergy) =>
          this.matchSearch(allergy, query)
        );
      })
      .catch((e: Error) => {
        console.error(e);
        alert('Error fetching allergies');
      })
      .finally(() => (this.isFetching = false));
  }

  /**
   * Executes the search for allergies based on the search text.
   */
  search() {
    const searchText = this.searchTextControl.value;
    this.fetch(searchText);
  }

  /**
   * Matches an allergy against the search query.
   * @param allergy - The allergy to match
   * @param query - The search query
   * @returns Boolean indicating if the allergy matches the query
   */
  private matchSearch(allergy: Allergy, query: string | undefined): boolean {
    if (!query) return true;
    return allergy.name.toLowerCase().includes(query.toLowerCase());
  }

  /**
   * Selects an allergy to be assigned or viewed.
   * @param allergy - The allergy to select
   */
  selectAllergy(allergy: Allergy) {
    this.selectedAllergy = allergy;
  }

  /**
   * Activates the form for assigning an allergy to a patient's record.
   */
  addToPatientRecord() {
    this.assign = true;
  }

  /**
   * Assigns the selected allergy to the specified patient record.
   * Updates the record using the service.
   */
  assignAllergy() {
    const record = this.assignForm.value.patient; // Selected patient record
    record.allergies.push(this.selectedAllergy); // Add the selected allergy
    this.medicalRecordService.update(record); // Update the record in the service
  }

  /**
   * Cancels the assignment process.
   * Resets the form and fetches the updated allergies.
   */
  cancelAssign() {
    this.assign = false;
    this.selectedAllergy = null;
    this.assignForm.reset();
    this.fetch();
  }

  /**
   * Fetches all medical records from the service.
   * @returns A promise that resolves to the fetched medical records
   */
  async fetchRecords(): Promise<MedicalRecord[]> {
    return (this.records = await this.medicalRecordService.getAll());
  }
}
