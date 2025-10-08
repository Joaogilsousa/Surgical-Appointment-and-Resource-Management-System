import { TestBed } from '@angular/core/testing';
import { OperationService } from './operation.service';
import axios from 'axios';
import { Operation } from '../model/Operation';
import { OperationDTO } from '../model/OperationDTO';

describe('OperationService', () => {
  let service: OperationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OperationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('should fetch all operations', async () => {
      const mockOperations: OperationDTO[] = [
        {
          operationId: '1',
          patientName: 'John Doe',
          doctorName: 'Dr. Smith',
          operationTypeName: 'Surgery',
          deadline: '2024-12-01',
          priority: 'ELECTIVE',
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockOperations }));

      const result = await service.getAll();
      expect(result).toEqual(mockOperations);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/Operations', { withCredentials: true });
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getAll().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/Operations', { withCredentials: true });
    });
  });

  describe('register', () => {
    it('should register a new operation', async () => {
      const newOperation: Operation = {
        operationId: '1',
        patientId: '1',
        doctorId: '1',
        operationTypeId: '1',
        deadline: '2024-12-01',
        priority: 'ELECTIVE',
      };

      spyOn(axios, 'post').and.returnValue(Promise.resolve({ data: newOperation }));

      const result = await service.register(newOperation);
      expect(result).toEqual(newOperation);
      expect(axios.post).toHaveBeenCalledWith(
        'http://localhost:5265/api/Operations/create',
        newOperation,
        { withCredentials: true }
      );
    });

    it('should throw an error when API call fails', async () => {
      const newOperation: Operation = {
        operationId: '1',
        patientId: '1',
        doctorId: '1',
        operationTypeId: '1',
        deadline: '2024-12-01',
        priority: 'ELECTIVE',
      };

      spyOn(axios, 'post').and.returnValue(Promise.reject(new Error('API Error')));

      await service.register(newOperation).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.post).toHaveBeenCalledWith(
        'http://localhost:5265/api/Operations/create',
        newOperation,
        { withCredentials: true }
      );
    });
  });

  describe('remove', () => {
    it('should remove an operation by ID', async () => {
      spyOn(axios, 'delete').and.returnValue(Promise.resolve({}));

      await service.remove('1');
      expect(axios.delete).toHaveBeenCalledWith('http://localhost:5265/api/Operations?operationId=1');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'delete').and.returnValue(Promise.reject(new Error('API Error')));

      await service.remove('1').catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.delete).toHaveBeenCalledWith('http://localhost:5265/api/Operations?operationId=1');
    });
  });

  describe('searchOperations', () => {
    it('should fetch operations based on search parameters', async () => {
      const mockOperations: OperationDTO[] = [
        {
          operationId: '1',
          patientName: 'John Doe',
          doctorName: 'Dr. Smith',
          operationTypeName: 'Surgery',
          deadline: '2024-12-01',
          priority: 'ELECTIVE',
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockOperations }));

      const result = await service.searchOperations('John Doe', 'Surgery', 'ELECTIVE', true);
      expect(result).toEqual(mockOperations);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/Operations/search', {
        withCredentials: true,
        params: {
          patientName: 'John Doe',
          operationType: 'Surgery',
          priority: 'ELECTIVE',
          isActive: 'true',
        },
      });
    });
  });

  describe('updateOperation', () => {
    it('should update an operation', async () => {
      const updatedOperation: OperationDTO = {
        operationId: '1',
        patientName: 'John Doe',
        doctorName: 'Dr. Smith',
        operationTypeName: 'Surgery',
        deadline: '2024-12-01',
        priority: 'ELECTIVE',
      };

      spyOn(axios, 'put').and.returnValue(Promise.resolve({ data: updatedOperation }));

      const result = await service.updateOperation(updatedOperation);
      expect(result).toEqual(updatedOperation);
      expect(axios.put).toHaveBeenCalledWith(
        `http://localhost:5265/api/Operations/update/1`,
        updatedOperation,
        { withCredentials: true }
      );
    });

    it('should throw an error when API call fails', async () => {
      const updatedOperation: OperationDTO = {
        operationId: '1',
        patientName: 'John Doe',
        doctorName: 'Dr. Smith',
        operationTypeName: 'Surgery',
        deadline: '2024-12-01',
        priority: 'ELECTIVE',
      };

      spyOn(axios, 'put').and.returnValue(Promise.reject(new Error('API Error')));

      await service.updateOperation(updatedOperation).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.put).toHaveBeenCalledWith(
        `http://localhost:5265/api/Operations/update/1`,
        updatedOperation,
        { withCredentials: true }
      );
    });
  });
});
