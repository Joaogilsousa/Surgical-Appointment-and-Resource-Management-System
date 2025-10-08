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

/**
 * Component for searching, viewing, and editing allergy records.
 */
@Component({
  selector: 'app-search-allergy-page', // Selector for the component
  standalone: true, // Indicates a standalone component
  imports: [
    CommonModule,
    NgClass,
    FormsModule,
    ReactiveFormsModule, // Required modules for forms and common directives
  ],
  templateUrl: './search-allergy-page.component.html', // Template for this component
  styleUrl: './search-allergy-page.component.css', // Styles for this component
})
export class SearchAllergyPageComponent implements OnInit {
  allergies: Allergy[] = []; // List of allergies fetched from the service
  isFetching: boolean = false; // Indicates if data is currently being fetched
  searchTextControl: FormControl = new FormControl(); // Form control for search input
  selectedAllergy: Allergy | null = null; // Currently selected allergy for editing/viewing
  isEditing: boolean = false; // Indicates if an allergy is being edited
  editForm: FormGroup; // Form group for editing an allergy

  /**
   * Constructor initializes the allergy service and the form builder.
   * @param allergyService - Service for managing allergies
   * @param fb - FormBuilder for creating and managing forms
   */
  constructor(
    private allergyService: AllergyServiceService,
    private fb: FormBuilder
  ) {
    this.editForm = this.fb.group({
      name: ['', Validators.required], // Name field with required validation
      description: ['', Validators.required], // Description field with required validation
    });
  }

  /**
   * Lifecycle hook for initializing the component.
   * Fetches allergy records on component load.
   */
  ngOnInit(): void {
    this.fetch();
  }

  /**
   * Fetches all allergies from the service and optionally filters them by a search query.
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
   * Executes the search for allergies based on the search input value.
   */
  search() {
    const searchText = this.searchTextControl.value;
    this.fetch(searchText);
  }

  /**
   * Checks if an allergy matches the search query.
   * @param allergy - The allergy to check
   * @param query - The search query
   * @returns Boolean indicating if the allergy matches the query
   */
  private matchSearch(allergy: Allergy, query: string | undefined): boolean {
    if (!query) return true;
    return allergy.name.toLowerCase().includes(query.toLowerCase());
  }

  /**
   * Selects an allergy for viewing or editing.
   * Populates the form with the selected allergy's details.
   * @param allergy - The allergy to select
   */
  selectAllergy(allergy: Allergy) {
    this.selectedAllergy = allergy;

    this.editForm.patchValue({
      name: allergy.name,
      description: allergy.description,
    });

    this.isEditing = false;
  }

  /**
   * Activates the edit mode for the selected allergy.
   */
  editAllergy() {
    if (this.selectedAllergy) {
      this.editForm.patchValue({
        name: this.selectedAllergy.name,
        description: this.selectedAllergy.description,
      });

      this.isEditing = true;
    }
  }

  /**
   * Saves the changes made to the selected allergy and updates it in the service.
   */
  saveEdit() {
    if (this.editForm.valid && this.selectedAllergy) {
      const updatedAllergy = { ...this.selectedAllergy, ...this.editForm.value };
      this.allergyService
        .update(updatedAllergy)
        .then(() => {
          this.isEditing = false;
          this.selectedAllergy = null;
          this.fetch(); // Refresh the allergy list
        })
        .catch((e) => {
          console.error('Failed to save changes:', e);
          alert('Failed to save changes');
        });
    }
  }

  /**
   * Cancels the edit operation and resets the form and state.
   */
  cancelEdit() {
    this.isEditing = false;
    this.selectedAllergy = null;
    this.editForm.reset();
    this.fetch(); // Refresh the allergy list
  }

  // async deleteAllergy(allergyId: string) {
  //   try {
  //     await this.allergyService.delete(allergyId);
  //     alert('Allergy deleted successfully!');
  //     this.fetch();
  //   } catch (e) {
  //     console.error('Failed to delete allergy:', e);
  //     alert('Failed to delete allergy');
  //   }
  // }
}
