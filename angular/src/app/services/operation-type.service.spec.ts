import { TestBed } from '@angular/core/testing';
import axios from 'axios';
import { OperationTypeService } from './operation-type.service';
import { OperationType } from '../model/OperationType';

describe('OperationTypeService', () => {
  let service: OperationTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OperationTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('should fetch all operation types', async () => {
      const mockOperationTypes: OperationType[] = [
        {
          operationName: 'Surgery',
          requiredStaff: [{ staffRole: 'Surgeon', staffSpecialization: 'General Surgery' }],
          estimatedDuration: '2h',
          operationTypeId: '1',
          isActive: true,
        },
        {
          operationName: 'Checkup',
          requiredStaff: [{ staffRole: 'Doctor', staffSpecialization: 'General Medicine' }],
          estimatedDuration: '30m',
          operationTypeId: '2',
          isActive: true,
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockOperationTypes }));

      const result = await service.getAll();
      expect(result).toEqual(mockOperationTypes);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/OperationType');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getAll().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/OperationType');
    });
  });

  describe('getAllOperationTypes', () => {
    it('should fetch all operation types', async () => {
      const mockOperationTypes: OperationType[] = [
        {
          operationName: 'Surgery',
          requiredStaff: [{ staffRole: 'Surgeon', staffSpecialization: 'General Surgery' }],
          estimatedDuration: '2h',
          operationTypeId: '1',
          isActive: true,
        },
        {
          operationName: 'Checkup',
          requiredStaff: [{ staffRole: 'Doctor', staffSpecialization: 'General Medicine' }],
          estimatedDuration: '30m',
          operationTypeId: '2',
          isActive: true,
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockOperationTypes }));

      const result = await service.getAllOperationTypes();
      expect(result).toEqual(mockOperationTypes);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/OperationType');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getAllOperationTypes().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/OperationType');
    });
  });

  describe('createOperationType', () => {
    it('should create a new operation type', async () => {
      const newOperationType: OperationType = {
        operationName: 'Surgery',
        requiredStaff: [{ staffRole: 'Surgeon', staffSpecialization: 'General Surgery' }],
        estimatedDuration: '2h',
        operationTypeId: '1',
        isActive: true,
      };

      spyOn(axios, 'post').and.returnValue(Promise.resolve({ data: newOperationType }));

      const result = await service.createOperationType(newOperationType);
      expect(result).toEqual(newOperationType);
      expect(axios.post).toHaveBeenCalledWith('http://localhost:5265/api/OperationType', newOperationType);
    });

    it('should throw an error when API call fails', async () => {
      const newOperationType: OperationType = {
        operationName: 'Surgery',
        requiredStaff: [{ staffRole: 'Surgeon', staffSpecialization: 'General Surgery' }],
        estimatedDuration: '2h',
        operationTypeId: '1',
        isActive: true,
      };

      spyOn(axios, 'post').and.returnValue(Promise.reject(new Error('API Error')));

      await service.createOperationType(newOperationType).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.post).toHaveBeenCalledWith('http://localhost:5265/api/OperationType', newOperationType);
    });
  });

  describe('update', () => {
    it('should update an operation type', async () => {
      const updatedOperationType: OperationType = {
        operationName: 'Surgery',
        requiredStaff: [{ staffRole: 'Surgeon', staffSpecialization: 'General Surgery' }],
        estimatedDuration: '2h',
        operationTypeId: '1',
        isActive: true,
      };

      spyOn(axios, 'put').and.returnValue(Promise.resolve({ data: updatedOperationType }));

      const result = await service.update(updatedOperationType, '1');
      expect(result).toEqual(updatedOperationType);
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/OperationType/update/1', updatedOperationType);
    });

    it('should throw an error when API call fails', async () => {
      const updatedOperationType: OperationType = {
        operationName: 'Surgery',
        requiredStaff: [{ staffRole: 'Surgeon', staffSpecialization: 'General Surgery' }],
        estimatedDuration: '2h',
        operationTypeId: '1',
        isActive: true,
      };

      spyOn(axios, 'put').and.returnValue(Promise.reject(new Error('API Error')));

      await service.update(updatedOperationType, '1').catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/OperationType/update/1', updatedOperationType);
    });
  });

  describe('deactivateOperationType', () => {
    it('should deactivate an operation type', async () => {
      spyOn(axios, 'put').and.returnValue(Promise.resolve({}));

      await service.deactivateOperationType('1');
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/OperationType/1/deactivate');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'put').and.returnValue(Promise.reject(new Error('API Error')));

      await service.deactivateOperationType('1').catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/OperationType/1/deactivate');
    });
  });
});
