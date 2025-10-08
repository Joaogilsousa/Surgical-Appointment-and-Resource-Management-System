import { Injectable } from '@angular/core';
import {OperationType} from '../model/OperationType';
import axios from 'axios';
import {Allergy} from '../model/Allergy';

@Injectable({
  providedIn: 'root'
})
export class AllergyServiceService {

  private apiUrl = 'http://localhost:4000/api/allergies';


  constructor() { }

  async createAllergy(allergy: Allergy): Promise<Allergy> {
    try {
      const res = await axios.post(this.apiUrl, allergy);
      return res.data;
    } catch (e) {
      console.error('Failed to create allergy:', e);
      throw e;
    }
  }

  async getAll(): Promise<Allergy[]> {
    try {
      const res = await axios.get(this.apiUrl);
      return res.data;
    } catch (e) {
      console.error('Failed to get allergies:', e);
      throw e;
    }
  }

  async update(allergy: Allergy): Promise<Allergy> {
    try {
      const res = await axios.put(this.apiUrl, allergy);
      return res.data;
    } catch (e) {
      console.error('Failed to update allergy:', e);
      throw e;
    }
  }


}
