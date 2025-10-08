import {Component, OnInit} from '@angular/core';
import {Patient} from '../../model/Patient';
import {MedicalRecord} from '../../model/MedicalRecord';
import {PatientService} from '../../services/patient.service';
import {MedicalRecordsServiceService} from '../../services/medical-records-service.service';
import {FormsModule} from '@angular/forms';
import {NgForOf, NgIf} from '@angular/common';
import { saveAs } from 'file-saver';


@Component({
  selector: 'app-get-medical-record-page',
  templateUrl: './get-medical-record-page.component.html',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    NgForOf
  ],
  styleUrl: './get-medical-record-page.component.css'
})
export class GetMedicalRecordPageComponent implements OnInit {
  patient: Patient | null = null;
  record: MedicalRecord | null = null;
  searchQuery: string = ''; // Query for filtering records


  constructor(private patientService: PatientService, private recordService: MedicalRecordsServiceService) {
  }


  ngOnInit(): void {
    this.fetchPatientData().then(() => {
      this.fetchRecord().then(() => {
        if (!this.record) {
          alert('No medical record found for the patient.');
        }
      });
    });
  }




  async fetchPatientData() {
    try {
      this.patient = await this.patientService.getData();
    } catch (error) {
      console.error('Error fetching patient data:', error);
      alert('Failed to fetch patient data');
    }
  }

  async fetchRecord() {
    try {
      if (!this.patient || !this.patient.fullName) {
        alert('Patient data not available or incomplete');
        return;
      }
      const fetchedRecord = await this.recordService.getMedicalRecordByPatient(this.patient.fullName);
      console.log('Fetched record:', fetchedRecord);
      this.record = fetchedRecord; // Assign fetched record to this.record
    } catch (error) {
      console.error('Error fetching medical record:', error);
      alert('Failed to fetch medical record');
    }
  }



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

  downloadRecord(): void {
    if (!this.record) {
      alert('No record to download');
      return;
    }
    // Destructure and filter the necessary properties
    const filteredRecord = {
      patient: this.record.patient,
      allergies: this.record.allergies,
      conditions: this.record.conditions,
      oldEntries: this.record.oldEntries
    };

    // Convert the filtered record to a JSON string
    const jsonString = JSON.stringify(filteredRecord, null, 2); // Pretty print with 2 spaces

    // Create a blob with the JSON string
    const blob = new Blob([jsonString], { type: 'application/json' });

    // Use FileSaver.js to trigger the download
    saveAs(blob, `${this.record.patient.replace(/\s+/g, '_')}_medical_record.json`);
  }
}
