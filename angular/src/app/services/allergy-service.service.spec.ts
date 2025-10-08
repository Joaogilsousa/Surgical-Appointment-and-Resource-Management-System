import { TestBed } from '@angular/core/testing';
import axios from 'axios';
import { AllergyServiceService } from './allergy-service.service';
import { Allergy } from '../model/Allergy';

describe('AllergyServiceService', () => {
  let service: AllergyServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AllergyServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createAllergy', () => {
    it('should create a new allergy', async () => {
      const newAllergy: Allergy = {
        id: '1',
        name: 'Peanuts',
        description: 'Hives, Swelling, High severity',
      };

      spyOn(axios, 'post').and.returnValue(Promise.resolve({ data: newAllergy }));

      const result = await service.createAllergy(newAllergy);
      expect(result).toEqual(newAllergy);
      expect(axios.post).toHaveBeenCalledWith('http://localhost:4000/api/allergies', newAllergy);
    });

    it('should throw an error when API call fails', async () => {
      const newAllergy: Allergy = {
        id: '1',
        name: 'Peanuts',
        description: 'Hives, Swelling, High severity',
      };

      spyOn(axios, 'post').and.returnValue(Promise.reject(new Error('API Error')));

      await service.createAllergy(newAllergy).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.post).toHaveBeenCalledWith('http://localhost:4000/api/allergies', newAllergy);
    });
  });

  describe('getAll', () => {
    it('should fetch all allergies', async () => {
      const mockAllergies: Allergy[] = [
        {
          id: '1',
          name: 'Peanuts',
          description: 'Hives, Swelling, High severity',
        },
        {
          id: '2',
          name: 'Dust',
          description: 'Sneezing, Coughing, Medium severity',
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockAllergies }));

      const result = await service.getAll();
      expect(result).toEqual(mockAllergies);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:4000/api/allergies');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getAll().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:4000/api/allergies');
    });
  });

  describe('update', () => {
    it('should update an allergy', async () => {
      const updatedAllergy: Allergy = {
        id: '1',
        name: 'Peanuts',
        description: 'Hives, Swelling, High severity',
      };

      spyOn(axios, 'put').and.returnValue(Promise.resolve({ data: updatedAllergy }));

      const result = await service.update(updatedAllergy);
      expect(result).toEqual(updatedAllergy);
      expect(axios.put).toHaveBeenCalledWith('http://localhost:4000/api/allergies', updatedAllergy);
    });

    it('should throw an error when API call fails', async () => {
      const updatedAllergy: Allergy = {
        id: '1',
        name: 'Peanuts',
        description: 'Hives, Swelling, High severity',
      };

      spyOn(axios, 'put').and.returnValue(Promise.reject(new Error('API Error')));

      await service.update(updatedAllergy).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.put).toHaveBeenCalledWith('http://localhost:4000/api/allergies', updatedAllergy);
    });
  });
});
