import { Injectable } from '@angular/core';
import axios from 'axios';
import { OperationType } from '../model/OperationType';
import {Operation} from '../model/Operation';

@Injectable({
  providedIn: 'root'
})
export class OperationTypeService {
  private apiUrl = 'http://localhost:5265/api/OperationType';

  constructor() {}

  async getAll(query?: string) {
    try {
      const res = await axios.get(this.apiUrl);
      return res.data as OperationType[];
    } catch (e) {
      console.error(e);
      throw e;
    }
  }

  async getAllOperationTypes(){
    try {
      const res = await axios.get(this.apiUrl);
      return res.data as OperationType[];
    } catch (e) {
      console.error(e);
      throw e;
    }
  }

  async getOperationTypeByName(name: string) {
    try {
      const res = await axios.get(`${this.apiUrl}/name/${name}`);
      return res.data as OperationType;
    } catch (e) {
      console.error('Failed to get operation type by name:', e);
      throw e;
    }
  }


  async getOperationTypeById(operationTypeId: string) {
    try {
      const res = await axios.get(`${this.apiUrl}/${operationTypeId}`);
      return res.data as OperationType;
    } catch (e) {
      console.error('Failed to get operation type by id:', e);
      throw e;
    }
  }


  async createOperationType(operationType: OperationType): Promise<OperationType> {
    try {
      const res = await axios.post(this.apiUrl, operationType);
      return res.data;
    } catch (e) {
      console.error('Failed to create operation type:', e);
      throw e;
    }
  }

  async update(selectedOperationType: OperationType, operationTypeId: string) {

    try {
      const url = `${this.apiUrl}/update/${operationTypeId}`;
      const res = await axios.put(url, selectedOperationType);
      return res.data;
    } catch (e) {
      console.error('Failed to update operation type:', e);
      throw e;
    }
  }

  async deactivateOperationType(operationTypeId: string): Promise<void> {
    try {
      const url = `${this.apiUrl}/${operationTypeId}/deactivate`;
      await axios.put(url);
    } catch (e) {
      console.error('Failed to deactivate operation type:', e);
      throw e;
    }
  }

}
