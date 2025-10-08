import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { OperationService } from '../../services/operation.service';
import { Operation } from '../../model/Operation';
import {OperationType} from '../../model/OperationType';
import {Patient} from '../../model/Patient';
import {PatientService} from '../../services/patient.service';
import {OperationTypeService} from '../../services/operation-type.service';

@Component({
  selector: 'app-add-operation-page',
  standalone: true,
  imports: [ReactiveFormsModule],  // Ensure you include ReactiveFormsModule in your imports if not done already
  templateUrl: './add-operation-page.component.html',
  styleUrls: ['./add-operation-page.component.css']
})
export class AddOperationPageComponent implements OnInit{
  operationForm: FormGroup;
  operationTypes: OperationType[] = [];
  patients: Patient[] = [];


  ngOnInit(): void {
    this.fetchOperationTypes().then(r => console.log('Operation types fetched'));
    this.fetchPatients().then( r => console.log('Patients fetched'));
  }


  constructor(private fb: FormBuilder, private operationService: OperationService, private operationTypeService: OperationTypeService, private patientService: PatientService) {
    // Initialize the form with validators
    this.operationForm = this.fb.group({
      patientId: ['', Validators.required],
      operationTypeId: ['', Validators.required],
      deadline: ['', Validators.required],  // Keep deadline as a string
      priority: ['', Validators.required],
    });
  }

  async registerOperation() {
    if (this.operationForm.valid) {
      const formValues = this.operationForm.value;

      // Format deadline to MM/DD/YYYY
      const formattedDeadline = this.formatDate(formValues.deadline);

      const newOperation: Operation = {
        ...formValues,
        deadline: formattedDeadline,  // Use the formatted date
      };

      try {
        await this.operationService.register(newOperation);
        alert('Operation registered successfully!');
        this.operationForm.reset();  // Reset the form after successful registration
      } catch (error) {
        console.error('Error registering operation:', error);
        alert('Failed to register operation.');
      }
    } else {
      alert('Please fill in all required fields.');
    }
  }

  // Helper function to format the date as MM/DD/YYYY
  private formatDate(date: string): string {
    const dateObj = new Date(date);
    const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // Add 1 to month since it’s 0-indexed
    const day = String(dateObj.getDate()).padStart(2, '0');
    const year = dateObj.getFullYear();
    return `${month}/${day}/${year}`;
  }

  async fetchOperationTypes() {

      return this.operationTypes = await this.operationTypeService.getAll();
  }

  async fetchPatients() {
    return this.patients = await this.patientService.getAll();
  }


}
