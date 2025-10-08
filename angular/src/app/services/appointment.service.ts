import { Injectable } from '@angular/core';
import axios from 'axios';
import { Appointment } from '../model/Appointment';
import {Staff} from '../model/Staff';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private apiUrl = 'http://localhost:5265/api/appointments';

  constructor() {
  }

  async createAppointment(appointment: Appointment): Promise<Appointment> {
    try {
      const res = await axios.post(`${this.apiUrl}/create`, appointment, { withCredentials: true });
      return res.data;
    } catch (e) {
      console.error('Failed to create appointment:', e);
      throw e;
    }
  }

  async getStaffForOperation(operationId: number) {
    try {
      const res = await axios.get(`${this.apiUrl}/staff-for-operation/${operationId}`, { withCredentials: true });
      return res.data as Staff[];
    } catch (e: any) { // Explicitly type the error as 'any'
      console.error('Failed to get staff for operation:', e.response?.data || e.message);
      throw e;
    }
  }



}
