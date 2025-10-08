import { TestBed } from '@angular/core/testing';
import axios from 'axios';
import { MedicalRecordsServiceService } from './medical-records-service.service';
import { MedicalRecord } from '../model/MedicalRecord';

describe('MedicalRecordsServiceService', () => {
  let service: MedicalRecordsServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MedicalRecordsServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('should fetch all medical records', async () => {
      const mockRecords: MedicalRecord[] = [
        {
          id: '1',
          patient: 'John Doe',
          allergies: [],
          conditions: [],
          oldEntries: [],
        },
        {
          id: '2',
          patient: 'Jane Doe',
          allergies: [],
          conditions: [],
          oldEntries: [],
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockRecords }));

      const result = await service.getAll();
      expect(result).toEqual(mockRecords);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:4000/api/medicalRecords');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getAll().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:4000/api/medicalRecords');
    });
  });

  describe('update', () => {
    it('should update a medical record', async () => {
      const updatedRecord: MedicalRecord = {
        id: '1',
        patient: 'John Doe',
        allergies: [],
        conditions: [],
        oldEntries: [],
      };

      spyOn(axios, 'put').and.returnValue(Promise.resolve({ data: updatedRecord }));

      const result = await service.update(updatedRecord);
      expect(result).toEqual(updatedRecord);
      expect(axios.put).toHaveBeenCalledWith('http://localhost:4000/api/medicalRecords', updatedRecord);
    });

    it('should throw an error when API call fails', async () => {
      const updatedRecord: MedicalRecord = {
        id: '1',
        patient: 'John Doe',
        allergies: [],
        conditions: [],
        oldEntries: [],
      };

      spyOn(axios, 'put').and.returnValue(Promise.reject(new Error('API Error')));

      await service.update(updatedRecord).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.put).toHaveBeenCalledWith('http://localhost:4000/api/medicalRecords', updatedRecord);
    });
  });

  describe('getMedicalRecordByPatient', () => {
    it('should fetch a medical record by patient name', async () => {
      const mockRecord: MedicalRecord = {
        id: '1',
        patient: 'John Doe',
        allergies: [],
        conditions: [],
        oldEntries: [],
      };

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockRecord }));

      const result = await service.getMedicalRecordByPatient('John Doe');
      expect(result).toEqual(mockRecord);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:4000/api/medicalRecords/byPatient?patient=John Doe');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getMedicalRecordByPatient('John Doe').catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:4000/api/medicalRecords/byPatient?patient=John Doe');
    });
  });
});
