import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {FormBuilder} from '@angular/forms';
import {MedicalConditionServiceService} from '../../services/medical-condition-service.service';
import {MedicalCondition} from '../../model/MedicalCondition';

/**
 * Component for adding new medical conditions.
 * Allows users to input medical condition details (name and description) and register them in the system.
 */
@Component({
  selector: 'app-add-medical-condition-page', // Selector to use this component in templates
  templateUrl: './add-medical-condition-page.component.html', // Path to the HTML template
  standalone: true, // Indicates this component is standalone
  styleUrl: './add-medical-condition-page.component.css', // Path to the CSS styles
  imports: [FormsModule, ReactiveFormsModule, CommonModule], // Imported Angular modules required for the component
})
export class AddMedicalConditionPageComponent implements OnInit {
  medicalConditionForm: FormGroup; // Form group to manage the input fields and validations
  registeredMedicalConditions: MedicalCondition[] = []; // Array to store registered medical conditions

  /**
   * Constructor initializes the form group and injects required services.
   * @param fb - FormBuilder for creating reactive forms
   * @param medicalConditionService - Service to handle medical condition-related operations
   */
  constructor(private fb: FormBuilder, private medicalConditionService: MedicalConditionServiceService) {
    this.medicalConditionForm = this.fb.group({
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
   * Method to handle the creation of a new medical condition.
   * Validates the form, sends the data to the service, and updates the list of registered medical conditions.
   */
  async createMedicalCondition(): Promise<void> {
    if (this.medicalConditionForm.valid) {
      const formValues = this.medicalConditionForm.value; // Get form values

      const newMedicalCondition: MedicalCondition = {
        ...formValues, // Spread operator to copy form values
        name: formValues.name,
        description: formValues.description
      };

      console.log('Registering Medical Condition:', newMedicalCondition); // Log the medical condition being registered
      try {
        const createdMedicalCondition = await this.medicalConditionService.createMedicalCondition(newMedicalCondition); // Call service to create the medical condition
        this.registeredMedicalConditions.push(createdMedicalCondition); // Add the new medical condition to the list

        alert('Medical Condition registered successfully!'); // Notify the user of success
        this.medicalConditionForm.reset(); // Reset the form fields
      } catch (error) {
        console.error('Error creating medical condition:', error); // Log any errors
        alert('Failed to create medical condition.'); // Notify the user of failure
      }
    } else {
      this.medicalConditionForm.markAllAsTouched(); // Mark all fields as touched to display validation errors
    }
  }

  /**
   * Method to retrieve the error message for a specific form field.
   * @param field - The name of the form field
   * @returns A string with the error message or null if no error exists
   */
  getFieldError(field: string): string | null {
    const control = this.medicalConditionForm.get(field); // Get the form control for the specified field
    if (control?.hasError('required')) {
      return 'This field is required.'; // Return error message for required validation
    }
    return null; // No errors
  }
}
