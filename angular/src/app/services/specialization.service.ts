import { Injectable } from '@angular/core';
import axios from 'axios';
import { Specialization } from '../model/Specialization';
@Injectable({
  providedIn: 'root'
})
export class SpecializationService {
  private apiUrl = 'http://localhost:5265/api/Specialization';

  constructor() {}

  async getAll(query?: string) {
    try {
      const res = await axios.get(this.apiUrl);
      return res.data as Specialization[];
    } catch (e) {
      console.error(e);
      throw e;
    }
  }

  async getAllSpecializations(){
    try {
      const res = await axios.get(this.apiUrl);
      return res.data as Specialization[];
    } catch (e) {
      console.error(e);
      throw e;
    }
  }

  async createSpecialization(specialization: Specialization): Promise<Specialization> {
    try {
      const res = await axios.post(this.apiUrl, specialization);
      return res.data;
    } catch (e) {
      console.error('Failed to create operation type:', e);
      throw e;
    }
  }

  async update(selectedSpecialization: Specialization, specializationId: string) {

    try {
      const url = `${this.apiUrl}/update/${specializationId}`;
      const res = await axios.put(url, selectedSpecialization);
      return res.data;
    } catch (e) {
      console.error('Failed to update operation type:', e);
      throw e;
    }
  }

  async deleteSpecialization(specializationId: string): Promise<void> {
    try {
      const url = `${this.apiUrl}/delete/${specializationId}`;
      await axios.delete(url);
    } catch (e) {
      console.error('Failed to deactivate operation type:', e);
      throw e;
    }
  }

}
