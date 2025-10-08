import { TestBed } from '@angular/core/testing';
import axios from 'axios';
import { MedicalConditionServiceService } from './medical-condition-service.service';
import { MedicalCondition } from '../model/MedicalCondition';

describe('MedicalConditionServiceService', () => {
  let service: MedicalConditionServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MedicalConditionServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createMedicalCondition', () => {
    it('should create a new medical condition', async () => {
      const newMedicalCondition: MedicalCondition = {
        id: '1',
        name: 'Asthma',
        description: 'Chronic respiratory condition',
      };

      spyOn(axios, 'post').and.returnValue(Promise.resolve({ data: newMedicalCondition }));

      const result = await service.createMedicalCondition(newMedicalCondition);
      expect(result).toEqual(newMedicalCondition);
      expect(axios.post).toHaveBeenCalledWith('http://localhost:4000/api/medical-conditions', newMedicalCondition);
    });

    it('should throw an error when API call fails', async () => {
      const newMedicalCondition: MedicalCondition = {
        id: '1',
        name: 'Asthma',
        description: 'Chronic respiratory condition',
      };

      spyOn(axios, 'post').and.returnValue(Promise.reject(new Error('API Error')));

      await service.createMedicalCondition(newMedicalCondition).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.post).toHaveBeenCalledWith('http://localhost:4000/api/medical-conditions', newMedicalCondition);
    });
  });

  describe('getAll', () => {
    it('should fetch all medical conditions', async () => {
      const mockMedicalConditions: MedicalCondition[] = [
        {
          id: '1',
          name: 'Asthma',
          description: 'Chronic respiratory condition',
        },
        {
          id: '2',
          name: 'Diabetes',
          description: 'Chronic condition affecting blood sugar',
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockMedicalConditions }));

      const result = await service.getAll();
      expect(result).toEqual(mockMedicalConditions);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:4000/api/medical-conditions');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getAll().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:4000/api/medical-conditions');
    });
  });

  describe('update', () => {
    it('should update a medical condition', async () => {
      const updatedMedicalCondition: MedicalCondition = {
        id: '1',
        name: 'Asthma',
        description: 'Chronic respiratory condition',
      };

      spyOn(axios, 'put').and.returnValue(Promise.resolve({ data: updatedMedicalCondition }));

      const result = await service.update(updatedMedicalCondition);
      expect(result).toEqual(updatedMedicalCondition);
      expect(axios.put).toHaveBeenCalledWith('http://localhost:4000/api/medical-conditions', updatedMedicalCondition);
    });

    it('should throw an error when API call fails', async () => {
      const updatedMedicalCondition: MedicalCondition = {
        id: '1',
        name: 'Asthma',
        description: 'Chronic respiratory condition',
      };

      spyOn(axios, 'put').and.returnValue(Promise.reject(new Error('API Error')));

      await service.update(updatedMedicalCondition).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.put).toHaveBeenCalledWith('http://localhost:4000/api/medical-conditions', updatedMedicalCondition);
    });
  });
});
