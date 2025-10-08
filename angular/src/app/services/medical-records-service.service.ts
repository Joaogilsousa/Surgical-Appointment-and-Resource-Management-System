import {Injectable} from '@angular/core';
import {MedicalRecord} from '../model/MedicalRecord';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class MedicalRecordsServiceService {

  private apiUrl = 'http://localhost:4000/api/medicalRecords';

  constructor() {
  }

  async getAll(): Promise<MedicalRecord[]> {
    try {
      const res = await axios.get(this.apiUrl);
      return res.data;
    } catch (e) {
      console.error('Failed to get medical records:', e);
      throw e;
    }
  }

  async update(record: MedicalRecord): Promise<MedicalRecord> {
    try {
      const res = await axios.put(this.apiUrl, record);
      alert('Medical record updated successfully');
      return res.data;
    } catch (e) {
      console.error('Failed to update medical record:', e);
      throw e;
    }
  }

  async getMedicalRecordByPatient(patientName: string): Promise<MedicalRecord> {
    try {
      const res = await axios.get(`${this.apiUrl}/byPatient?patient=${patientName}`);
      return res.data;
    } catch (e) {
      console.error('Failed to get medical record:', e);
      throw e;
    }
  }
}

