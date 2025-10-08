import { Injectable } from '@angular/core';
import axios from 'axios';
import { OperationDTO } from '../model/OperationDTO';
import { Operation } from '../model/Operation';
@Injectable({
  providedIn: 'root'
})
export class OperationService {
  private apiUrl = 'http://localhost:5265/api/Operations';

  constructor() {}

  async getAll(): Promise<OperationDTO[]> {
    try {
      const res = await axios.get(`${this.apiUrl}`, { withCredentials: true });
      return res.data as OperationDTO[];
    } catch (e) {
      console.error(e);
      throw e;
    }
  }

  async searchOperations(
    patientName?: string,
    operationType?: string,
    priority?: string,
    isActive?: boolean
  ): Promise<OperationDTO[]> {
    try {
      const res = await axios.get(`${this.apiUrl}/search`, {
        withCredentials: true,
        params: {
          patientName: patientName || '',
          operationType: operationType || '',
          priority: priority || null,
          isActive: isActive?.toString() || ''
        }
      });
      return res.data as OperationDTO[];
    } catch (e) {
      console.error('Error fetching operations:', e);
      throw e;
    }
  }

  async register(operation: Operation): Promise<Operation> {
    try {
      const res = await axios.post(`${this.apiUrl}/create`, operation, { withCredentials: true });
      return res.data;
    } catch (e) {
      console.error('Failed to register operation:', e);
      throw e;
    }
  }


  async remove(id: string): Promise<void> {
    try {
      await axios.delete(`${this.apiUrl}?operationId=${id}`);
    } catch (e) {
      console.error(e);
      throw e;
    }
  }

  async updateOperation(operation: OperationDTO): Promise<OperationDTO> {
    try {
      const res = await axios.put(`${this.apiUrl}/update/${operation.operationId}`, operation, { withCredentials: true });
      return res.data;
    } catch (e) {
      console.error('Failed to update operation:', e);
      throw e;
    }
  }

  async getOperationById(operationId: string): Promise<Operation> {
    try {
      const res = await axios.get(`${this.apiUrl}/${operationId}`, { withCredentials: true });
      return res.data;
    } catch (e) {
      console.error('Failed to get operation by ID:', e);
      throw e;
    }
  }


  async getPatients(): Promise<any[]> {
    try {
      const res = await axios.get(`http://localhost:5265/api/patients`, { withCredentials: true });
      return res.data;
    } catch (e) {
      console.error('Error fetching patients:', e);
      throw e;
    }
  }

  // Fetch the list of operation types
  async getOperationTypes(): Promise<any[]> {
    try {
      const res = await axios.get(`http://localhost:5265/api/OperationType`, { withCredentials: true });
      return res.data;
    } catch (e) {
      console.error('Error fetching operation types:', e);
      throw e;
    }
  }
}
