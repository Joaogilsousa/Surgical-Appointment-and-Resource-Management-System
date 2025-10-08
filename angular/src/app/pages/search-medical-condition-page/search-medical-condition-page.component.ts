import { Component, OnInit } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MedicalConditionServiceService } from '../../services/medical-condition-service.service';
import { MedicalCondition } from '../../model/MedicalCondition';

/**
 * Component for searching, viewing, and editing medical conditions.
 */
@Component({
  selector: 'app-search-medical-condition-page', // Component selector
  templateUrl: './search-medical-condition-page.component.html', // Template for this component
  standalone: true, // Standalone component indicator
  styleUrl: './search-medical-condition-page.component.css', // Styles for this component
  imports: [
    CommonModule,
    NgClass,
    FormsModule,
    ReactiveFormsModule, // Required modules for forms and directives
  ],
})
export class SearchMedicalConditionPageComponent implements OnInit {
  medicalConditions: MedicalCondition[] = []; // List of medical conditions fetched from the service
  isFetching: boolean = false; // Indicates if data is being fetched
  searchTextControl: FormControl = new FormControl(); // Form control for search input
  selectedMedicalCondition: MedicalCondition | null = null; // Currently selected medical condition
  isEditing: boolean = false; // Indicates if the edit action is active
  editForm: FormGroup; // Form group for editing a medical condition

  /**
   * Constructor initializes the services and form builder.
   * @param medicalConditionService - Service for managing medical conditions
   * @param fb - FormBuilder for creating forms
   */
  constructor(
    private medicalConditionService: MedicalConditionServiceService,
    private fb: FormBuilder
  ) {
    this.editForm = this.fb.group({
      name: ['', Validators.required], // Name field with required validation
      description: ['', Validators.required], // Description field with required validation
    });
  }

  /**
   * Lifecycle hook for initializing the component.
   * Fetches medical conditions on component load.
   */
  ngOnInit(): void {
    this.fetch();
  }

  /**
   * Fetches all medical conditions from the service and optionally filters them by a search query.
   * @param query - Optional search query for filtering medical conditions
   */
  fetch(query?: string) {
    this.isFetching = true;
    this.medicalConditionService
      .getAll()
      .then((medicalConditions) => {
        this.medicalConditions = medicalConditions.filter((condition) =>
          this.matchSearch(condition, query)
        );
      })
      .catch((e: Error) => {
        console.error('Error fetching medical conditions:', e);
        alert('Error fetching medical conditions');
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
   * @param medicalCondition - The medical condition to check
   * @param query - The search query
   * @returns Boolean indicating if the condition matches the query
   */
  private matchSearch(medicalCondition: MedicalCondition, query: string | undefined): boolean {
    if (!query) return true;
    return medicalCondition.name.toLowerCase().includes(query.toLowerCase());
  }

  /**
   * Selects a medical condition for viewing or editing.
   * @param medicalCondition - The medical condition to select
   */
  selectMedicalCondition(medicalCondition: MedicalCondition) {
    this.selectedMedicalCondition = medicalCondition;

    // Populate the form with the selected medical condition's data
    this.editForm.patchValue({
      name: medicalCondition.name,
      description: medicalCondition.description,
    });

    this.isEditing = false;
  }

  /**
   * Activates the edit form for the selected medical condition.
   */
  editMedicalCondition() {
    if (this.selectedMedicalCondition) {
      this.editForm.patchValue({
        name: this.selectedMedicalCondition.name,
        description: this.selectedMedicalCondition.description,
      });

      this.isEditing = true;
    }
  }

  /**
   * Saves the edited medical condition to the service.
   */
  saveEdit() {
    if (this.editForm.valid && this.selectedMedicalCondition) {
      const updatedMedicalCondition = {
        ...this.selectedMedicalCondition,
        ...this.editForm.value,
      };

      this.medicalConditionService
        .update(updatedMedicalCondition)
        .then(() => {
          this.isEditing = false;
          this.selectedMedicalCondition = null;
          this.fetch();
        })
        .catch((e) => {
          console.error('Failed to save changes:', e);
          alert('Failed to save changes');
        });
    }
  }

  /**
   * Cancels the edit action and resets the form.
   */
  cancelEdit() {
    this.isEditing = false;
    this.selectedMedicalCondition = null;
    this.editForm.reset();
    this.fetch();
  }
}
