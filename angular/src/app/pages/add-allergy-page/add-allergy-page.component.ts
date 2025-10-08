import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {CommonModule} from "@angular/common";
import {AllergyServiceService} from "../../services/allergy-service.service";
import {Allergy} from "../../model/Allergy";

/**
 * Component for adding new allergies.
 * Allows users to input allergy details (name and description) and register them in the system.
 */
@Component({
  selector: 'app-add-allergy-page', // Selector for using this component in templates
  templateUrl: './add-allergy-page.component.html', // Path to the HTML template
  standalone: true, // Indicates this component is standalone
  styleUrls: ['./add-allergy-page.component.css'], // Path to the CSS styles
  imports: [FormsModule, ReactiveFormsModule, CommonModule], // Imported Angular modules required for the component
})
export class AddAllergyPageComponent implements OnInit {
  allergyForm!: FormGroup; // Form group to manage the input fields and validations
  registeredAllergies: Allergy[] = []; // Array to store registered allergies

  /**
   * Constructor initializes the form group and injects required services.
   * @param fb - FormBuilder for creating reactive forms
   * @param allergyService - Service to handle allergy-related operations
   */
  constructor(private fb: FormBuilder, private allergyService: AllergyServiceService) {
    this.allergyForm = this.fb.group({
      name: ['', Validators.required], // 'name' field with a required validation
      description: ['', Validators.required] // 'description' field with a required validation
    });
  }

  /**
   * Lifecycle hook that runs when the component is initialized.
   * Currently not performing any additional logic.
   */
  ngOnInit(): void {}

  /**
   * Method to handle the creation of a new allergy.
   * Validates the form, sends the data to the service, and updates the list of registered allergies.
   */
  async createAllergy(): Promise<void> {
    if (this.allergyForm.valid) {
      const formValues = this.allergyForm.value; // Get form values

      const newAllergy: Allergy = {
        ...formValues, // Spread operator to copy form values
        name: formValues.name,
        description: formValues.description
      };

      console.log('Registering Allergy:', newAllergy); // Log the allergy being registered
      try {
        const createdAllergy = await this.allergyService.createAllergy(newAllergy); // Call service to create allergy
        this.registeredAllergies.push(createdAllergy); // Add the new allergy to the list

        alert('Allergy registered successfully!'); // Notify the user of success
        this.allergyForm.reset(); // Reset the form fields
      } catch (error) {
        console.error('Error creating allergy:', error); // Log any errors
        alert('Failed to create allergy.'); // Notify the user of failure
      }
    } else {
      this.allergyForm.markAllAsTouched(); // Mark all fields as touched to display validation errors
    }
  }

  /**
   * Method to retrieve the error message for a specific form field.
   * @param field - The name of the form field
   * @returns A string with the error message or null if no error exists
   */
  getFieldError(field: string): string | null {
    const control = this.allergyForm.get(field); // Get the form control for the specified field
    if (control?.hasError('required')) {
      return 'This field is required.'; // Return error message for required validation
    }
    return null; // No errors
  }
}
