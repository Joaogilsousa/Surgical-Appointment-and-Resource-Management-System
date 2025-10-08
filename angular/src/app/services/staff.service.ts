import { Injectable } from '@angular/core';
import axios from 'axios';
import { Staff } from '../model/Staff';

@Injectable({
  providedIn: 'root'
})
export class StaffService {

  private apiUrl = 'http://localhost:5265/api/Staff';

  constructor() {}

  async register(staff: Staff) {
    try {
      const res = await axios.post(`${this.apiUrl}/create`, staff);
      return res.data;
    } catch (e) {
      console.error('Failed to register operation:', e);
      throw e;
    }
  }

  async getAll(query?: string) {
    try {
      const res = await axios.get(this.apiUrl);
      return res.data as Staff[];
    } catch (e) {
      console.error(e);
      throw e;
    }
  }

  // Novo método para remover um membro baseado no licenseNumber
  async deleteStaffByLicenseNumber(licenseNumber: string): Promise<void> {
    try {
      await axios.delete(`${this.apiUrl}/${licenseNumber}`);
    } catch (e) {
      console.error('Failed to delete staff member:', e);
      throw e;
    }
  }

  // Método para atualizar um membro do staff
  async updateStaff(staff: Staff) {
    try {
      const res = await axios.put(`${this.apiUrl}/update/${staff.licenseNumber}`, staff); // Usando licenseNumber para identificar
      return res.data;
    } catch (e) {
      console.error('Error updating staff:', e);
      throw e;
    }
  }
}
