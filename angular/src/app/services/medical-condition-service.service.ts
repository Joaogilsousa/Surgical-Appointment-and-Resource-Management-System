import { Injectable } from '@angular/core';
import {MedicalCondition} from '../model/MedicalCondition';
import axios from 'axios';
import {Allergy} from '../model/Allergy';

@Injectable({
  providedIn: 'root'
})
export class MedicalConditionServiceService {
  private apiUrl = 'http://localhost:4000/api/medical-conditions';

  constructor() { }

  async createMedicalCondition(newMedicalCondition: MedicalCondition): Promise<MedicalCondition> {
    try {
      const res = await axios.post(this.apiUrl, newMedicalCondition);
      return res.data;
    } catch (e) {
      console.error('Failed to create allergy:', e);
      throw e;
    }
  }

  async getAll(): Promise<MedicalCondition[]> {
    try {
      const res = await axios.get(this.apiUrl);
      return res.data;
    } catch (e) {
      console.error('Failed to get allergies:', e);
      throw e;
    }
  }

  async update(medicalCondition: MedicalCondition): Promise<MedicalCondition> {
    try {
      const res = await axios.put(this.apiUrl, medicalCondition);
      return res.data;
    } catch (e) {
      console.error('Failed to update allergy:', e);
      throw e;
    }
  }

}
