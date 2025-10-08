import { Injectable } from '@angular/core';
import axios from 'axios';
import {Patient} from '../model/Patient';
import {OperationType} from '../model/OperationType';


@Injectable({
  providedIn: 'root'
})
export class PatientService {

  private apiUrl = 'http://localhost:5265/api/patients';

  constructor() { }

  async register(patient: Patient) {
    try {
      const res = await axios.post(`${this.apiUrl}/create`, patient, {withCredentials: true});
      return res.data;
    } catch (e) {
      console.error('Failed to register operation:', e);
      throw e;
    }
  }

  async searchPatients(
    patientName?: string,
    medicalRecordNumber?: string,
    birthDate?: string
  ): Promise<Patient[]> {
    try {
      const res = await axios.get(`${this.apiUrl}/search`, {
        withCredentials: true,
        params: {
          patientName: patientName || '',
          medicalRecordNumber: medicalRecordNumber || '',
          birthDate: birthDate || ''
        }
      });
      return res.data as Patient[];
    } catch (e) {
      console.error('Error fetching patients:', e);
      throw e;
    }
  }

  async getData(): Promise<Patient> {
    try {
      const response = await axios.get<Patient>(`${this.apiUrl}/get-personal-data`, {withCredentials: true});
      return response.data;
    } catch (error) {
      console.error('Failed to fetch patient data:', error);
      throw error;
    }
  }

  async getAll(query?: string) {
    try {
      const res = await axios.get(this.apiUrl, {withCredentials: true});
      return res.data as Patient[];
    } catch (e) {
      console.error(e);
      throw e;
    }
  }

  async update(updatedData: Partial<Patient>) {
    try {
      const res = await axios.put(this.apiUrl, updatedData, {withCredentials: true}); // Patient data sent directly in the body
      return res.data;
    } catch (e) {
      console.error('Failed to update patient data:', e);
      throw e;
    }
  }

  async updatePatient(id: string, patient: Patient): Promise<Patient> {
    try {
      const url = `${this.apiUrl}/update/${id}`;
      const res = await axios.put(url, patient, { withCredentials: true });
      return res.data;
    } catch (e) {
      console.error('Failed to update patient:', e);
      throw e;
    }
  }



  async deleteMyData() {
    try {
      const res = await axios.delete(`${this.apiUrl}/delete-my-data`, {withCredentials: true});
      return res.data;
    } catch (e) {
      console.error('Failed to delete patient data:', e);
      throw e;
    }
  }



  async delete(email: string): Promise<void> {
    try {
      const url = `${this.apiUrl}/delete/${email}`;
      await axios.delete(url, { withCredentials: true });
    } catch (e) {
      console.error('Failed to delete patient:', e);
      throw e;
    }
  }
}
