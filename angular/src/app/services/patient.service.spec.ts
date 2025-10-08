import { TestBed } from '@angular/core/testing';
import axios from 'axios';
import { PatientService } from './patient.service';
import { Patient } from '../model/Patient';

describe('PatientService', () => {
  let service: PatientService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatientService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('register', () => {
    it('should register a new patient', async () => {
      const newPatient: Patient = {
        fullName: 'John Doe',
        birthDate: '1990-01-01',
        gender: 'Male',
        medicalRecordNumber: '12345',
        phone: '123-456-7890',
        email: 'john.doe@example.com',
        medicalConditions: ['Condition1'],
        emergencyContact: 'Jane Doe',
        appointmentHistory: ['Appointment1'],
        isActive: true,
      };

      spyOn(axios, 'post').and.returnValue(Promise.resolve({ data: newPatient }));

      const result = await service.register(newPatient);
      expect(result).toEqual(newPatient);
      expect(axios.post).toHaveBeenCalledWith('http://localhost:5265/api/patients/create', newPatient);
    });

    it('should throw an error when API call fails', async () => {
      const newPatient: Patient = {
        fullName: 'John Doe',
        birthDate: '1990-01-01',
        gender: 'Male',
        medicalRecordNumber: '12345',
        phone: '123-456-7890',
        email: 'john.doe@example.com',
        medicalConditions: ['Condition1'],
        emergencyContact: 'Jane Doe',
        appointmentHistory: ['Appointment1'],
        isActive: true,
      };

      spyOn(axios, 'post').and.returnValue(Promise.reject(new Error('API Error')));

      await service.register(newPatient).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.post).toHaveBeenCalledWith('http://localhost:5265/api/patients/create', newPatient);
    });
  });

  describe('searchPatients', () => {
    it('should fetch patients based on search parameters', async () => {
      const mockPatients: Patient[] = [
        {
          fullName: 'John Doe',
          birthDate: '1990-01-01',
          gender: 'Male',
          medicalRecordNumber: '12345',
          phone: '123-456-7890',
          email: 'john.doe@example.com',
          medicalConditions: ['Condition1'],
          emergencyContact: 'Jane Doe',
          appointmentHistory: ['Appointment1'],
          isActive: true,
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockPatients }));

      const result = await service.searchPatients('John Doe', '12345', '1990-01-01');
      expect(result).toEqual(mockPatients);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/patients/search', {
        withCredentials: true,
        params: {
          patientName: 'John Doe',
          medicalRecordNumber: '12345',
          birthDate: '1990-01-01',
        },
      });
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.searchPatients('John Doe', '12345', '1990-01-01').catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/patients/search', {
        withCredentials: true,
        params: {
          patientName: 'John Doe',
          medicalRecordNumber: '12345',
          birthDate: '1990-01-01',
        },
      });
    });
  });

  describe('getData', () => {
    it('should fetch patient data', async () => {
      const mockPatient: Patient = {
        fullName: 'John Doe',
        birthDate: '1990-01-01',
        gender: 'Male',
        medicalRecordNumber: '12345',
        phone: '123-456-7890',
        email: 'john.doe@example.com',
        medicalConditions: ['Condition1'],
        emergencyContact: 'Jane Doe',
        appointmentHistory: ['Appointment1'],
        isActive: true,
      };

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockPatient }));

      const result = await service.getData();
      expect(result).toEqual(mockPatient);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/patients/get-personal-data', { withCredentials: true });
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getData().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/patients/get-personal-data', { withCredentials: true });
    });
  });

  describe('getAll', () => {
    it('should fetch all patients', async () => {
      const mockPatients: Patient[] = [
        {
          fullName: 'John Doe',
          birthDate: '1990-01-01',
          gender: 'Male',
          medicalRecordNumber: '12345',
          phone: '123-456-7890',
          email: 'john.doe@example.com',
          medicalConditions: ['Condition1'],
          emergencyContact: 'Jane Doe',
          appointmentHistory: ['Appointment1'],
          isActive: true,
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockPatients }));

      const result = await service.getAll();
      expect(result).toEqual(mockPatients);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/patients', { withCredentials: true });
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getAll().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/patients', { withCredentials: true });
    });
  });

  describe('update', () => {
    it('should update patient data', async () => {
      const updatedData: Partial<Patient> = {
        fullName: 'John Doe Updated',
      };

      spyOn(axios, 'put').and.returnValue(Promise.resolve({ data: updatedData }));

      const result = await service.update(updatedData);
      expect(result).toEqual(updatedData);
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/patients', updatedData, { withCredentials: true });
    });

    it('should throw an error when API call fails', async () => {
      const updatedData: Partial<Patient> = {
        fullName: 'John Doe Updated',
      };

      spyOn(axios, 'put').and.returnValue(Promise.reject(new Error('API Error')));

      await service.update(updatedData).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/patients', updatedData, { withCredentials: true });
    });
  });

  describe('updatePatient', () => {
    it('should update a patient by ID', async () => {
      const updatedPatient: Patient = {
        fullName: 'John Doe Updated',
        birthDate: '1990-01-01',
        gender: 'Male',
        medicalRecordNumber: '12345',
        phone: '123-456-7890',
        email: 'john.doe@example.com',
        medicalConditions: ['Condition1'],
        emergencyContact: 'Jane Doe',
        appointmentHistory: ['Appointment1'],
        isActive: true,
      };

      spyOn(axios, 'put').and.returnValue(Promise.resolve({ data: updatedPatient }));

      const result = await service.updatePatient('1', updatedPatient);
      expect(result).toEqual(updatedPatient);
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/patients/update/1', updatedPatient, { withCredentials: true });
    });

    it('should throw an error when API call fails', async () => {
      const updatedPatient: Patient = {
        fullName: 'John Doe Updated',
        birthDate: '1990-01-01',
        gender: 'Male',
        medicalRecordNumber: '12345',
        phone: '123-456-7890',
        email: 'john.doe@example.com',
        medicalConditions: ['Condition1'],
        emergencyContact: 'Jane Doe',
        appointmentHistory: ['Appointment1'],
        isActive: true,
      };

      spyOn(axios, 'put').and.returnValue(Promise.reject(new Error('API Error')));

      await service.updatePatient('1', updatedPatient).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/patients/update/1', updatedPatient, { withCredentials: true });
    });
  });

  describe('deleteMyData', () => {
    it('should delete patient data', async () => {
      spyOn(axios, 'delete').and.returnValue(Promise.resolve({}));

      await service.deleteMyData();
      expect(axios.delete).toHaveBeenCalledWith('http://localhost:5265/api/patients/delete-my-data', { withCredentials: true });
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'delete').and.returnValue(Promise.reject(new Error('API Error')));

      await service.deleteMyData().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.delete).toHaveBeenCalledWith('http://localhost:5265/api/patients/delete-my-data', { withCredentials: true });
    });
  });

  describe('delete', () => {
    it('should delete a patient by email', async () => {
      spyOn(axios, 'delete').and.returnValue(Promise.resolve({}));

      await service.delete('john.doe@example.com');
      expect(axios.delete).toHaveBeenCalledWith('http://localhost:5265/api/patients/delete/john.doe@example.com');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'delete').and.returnValue(Promise.reject(new Error('API Error')));

      await service.delete('john.doe@example.com').catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.delete).toHaveBeenCalledWith('http://localhost:5265/api/patients/delete/john.doe@example.com');
    });
  });
});
