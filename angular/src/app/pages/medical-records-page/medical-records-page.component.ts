import {Component, OnInit} from '@angular/core';
import {MedicalRecordsServiceService} from '../../services/medical-records-service.service';
import {MedicalRecord} from '../../model/MedicalRecord';
import {NgForOf, NgIf} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Allergy} from '../../model/Allergy';
import {MedicalCondition} from '../../model/MedicalCondition';
import {Entry} from '../../model/Entry';

/**
 * Component for managing medical records.
 * Provides functionalities to view, search, edit, and manage allergies and medical conditions within records.
 */
@Component({
  selector: 'app-medical-records-page', // Selector to use this component in templates
  templateUrl: './medical-records-page.component.html', // Path to the HTML template
  standalone: true, // Indicates this component is standalone
  styleUrl: './medical-records-page.component.css', // Path to the CSS styles
  imports: [
    NgForOf,
    NgIf,
    FormsModule, // Imported Angular modules required for the component
  ],
})
export class MedicalRecordsPageComponent implements OnInit {

  isFetching = false; // Flag to indicate if data is being fetched
  records: MedicalRecord[] = []; // List of all medical records
  selectedRecord: MedicalRecord | null = null; // Currently selected medical record
  editing = false; // Flag for edit mode
  selectedAllergy: Allergy | null = null; // Currently selected allergy
  selectedCondition: MedicalCondition | null = null; // Currently selected medical condition

  searchQuery: string = ''; // Query for filtering records

  /**
   * Constructor initializes the component with the required service.
   * @param medicalRecordService - Service to handle medical record-related operations
   */
  constructor(private medicalRecordService: MedicalRecordsServiceService) {}

  /**
   * Lifecycle hook that runs when the component is initialized.
   * Fetches the medical records from the service.
   */
  ngOnInit(): void {
    this.fetchRecords();
  }

  /**
   * Fetches all medical records from the service.
   */
  async fetchRecords() {
    this.records = await this.medicalRecordService.getAll();
  }

  /**
   * Handles the selection of a medical record.
   * @param event - The selection event
   */
  onRecordSelect(event: Event): void {
    const selectedId = (event.target as HTMLSelectElement).value;
    this.selectedRecord = this.records.find(record => record.id === selectedId) || null;
  }

  /**
   * Handles the selection of an allergy from the selected record.
   * @param event - The selection event
   */
  onAllergySelect(event: Event): void {
    const selectedName = (event.target as HTMLSelectElement).value;
    this.selectedAllergy = this.selectedRecord?.allergies.find(allergy => allergy.name === selectedName) || null;
  }

  /**
   * Handles the selection of a medical condition from the selected record.
   * @param event - The selection event
   */
  onConditionSelect(event: Event): void {
    const selectedName = (event.target as HTMLSelectElement).value;
    this.selectedCondition = this.selectedRecord?.conditions.find(condition => condition.name === selectedName) || null;
  }

  /**
   * Toggles edit mode for the selected record.
   */
  editRecord() {
    if (this.selectedRecord?.allergies.length && this.selectedRecord?.conditions.length) {
      this.editing = !this.editing;
    }
  }

  /**
   * Removes the selected allergy from the current record.
   * Updates the record in the service and stores the removed entry in the old entries list.
   */
  async removeAllergy() {
    if (!this.selectedAllergy) {
      alert('Please select an allergy to remove.');
      return;
    }

    if (this.selectedRecord) {
      const removedAllergyEntry: Entry = {
        type: 'Allergy',
        name: this.selectedAllergy.name,
        description: this.selectedAllergy.description,
      };

      this.selectedRecord.oldEntries.push(removedAllergyEntry);
      this.selectedRecord.allergies = this.selectedRecord.allergies.filter(
        allergy => allergy.name !== this.selectedAllergy?.name
      );

      if (await this.medicalRecordService.update(this.selectedRecord)) {
        this.selectedAllergy = null;
      }
    }
  }

  /**
   * Removes the selected medical condition from the current record.
   * Updates the record in the service and stores the removed entry in the old entries list.
   */
  async removeCondition() {
    if (!this.selectedCondition) {
      alert('Please select a medical condition to remove.');
      return;
    }

    if (this.selectedRecord) {
      const removedConditionEntry: Entry = {
        type: 'Medical Condition',
        name: this.selectedCondition.name,
        description: this.selectedCondition.description,
      };

      this.selectedRecord.oldEntries.push(removedConditionEntry);
      this.selectedRecord.conditions = this.selectedRecord.conditions.filter(
        condition => condition.name !== this.selectedCondition?.name
      );

      if (await this.medicalRecordService.update(this.selectedRecord)) {
        this.selectedCondition = null;
      }
    }
  }

  /**
   * Filters the medical records based on the search query.
   * @param records - The array of records to filter
   * @param query - The search query
   * @returns Filtered array of records
   */
  filteredRecords(records: any[], query: string): any[] {
    if (!query) {
      return records;
    }
    return records.filter(record =>
      Object.values(record).some(value =>
        String(value).toLowerCase().includes(query.toLowerCase())
      )
    );
  }

  /**
   * Checks if there are filtered results for the selected record based on the query.
   * @param selectedRecord - The selected record
   * @param query - The search query
   * @returns Boolean indicating if results exist
   */
  hasFilteredResults(selectedRecord: any, query: string): boolean {
    const allRecords = [
      ...selectedRecord.allergies,
      ...selectedRecord.conditions,
      ...selectedRecord.oldEntries,
    ];
    return this.filteredRecords(allRecords, query).length > 0;
  }

  /**
   * Cancels edit mode for the selected record.
   */
  cancelEdit() {
    this.editing = false;
  }
}
