import { TestBed } from '@angular/core/testing';
import axios from 'axios';
import { StaffService } from './staff.service';
import { Staff } from '../model/Staff';

describe('StaffService', () => {
  let service: StaffService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('register', () => {
    it('should register a new staff member', async () => {
      const newStaff: Staff = {
        fullName: 'John Doe',
        specialization: 'Cardiology',
        email: 'john.doe@example.com',
        phone: '123-456-7890',
        availabilitySlots: [{ startTime: new Date(), endTime: new Date() }],
      };

      spyOn(axios, 'post').and.returnValue(Promise.resolve({ data: newStaff }));

      const result = await service.register(newStaff);
      expect(result).toEqual(newStaff);
      expect(axios.post).toHaveBeenCalledWith('http://localhost:5265/api/Staff/create', newStaff);
    });

    it('should throw an error when API call fails', async () => {
      const newStaff: Staff = {
        fullName: 'John Doe',
        specialization: 'Cardiology',
        email: 'john.doe@example.com',
        phone: '123-456-7890',
        availabilitySlots: [{ startTime: new Date(), endTime: new Date() }],
      };

      spyOn(axios, 'post').and.returnValue(Promise.reject(new Error('API Error')));

      await service.register(newStaff).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.post).toHaveBeenCalledWith('http://localhost:5265/api/Staff/create', newStaff);
    });
  });

  describe('getAll', () => {
    it('should fetch all staff members', async () => {
      const mockStaff: Staff[] = [
        {
          fullName: 'John Doe',
          specialization: 'Cardiology',
          email: 'john.doe@example.com',
          phone: '123-456-7890',
          availabilitySlots: [{ startTime: new Date(), endTime: new Date() }],
        },
      ];

      spyOn(axios, 'get').and.returnValue(Promise.resolve({ data: mockStaff }));

      const result = await service.getAll();
      expect(result).toEqual(mockStaff);
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/Staff');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'get').and.returnValue(Promise.reject(new Error('API Error')));

      await service.getAll().catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.get).toHaveBeenCalledWith('http://localhost:5265/api/Staff');
    });
  });

  describe('deleteStaffByLicenseNumber', () => {
    it('should delete a staff member by license number', async () => {
      spyOn(axios, 'delete').and.returnValue(Promise.resolve({}));

      await service.deleteStaffByLicenseNumber('12345');
      expect(axios.delete).toHaveBeenCalledWith('http://localhost:5265/api/Staff/12345');
    });

    it('should throw an error when API call fails', async () => {
      spyOn(axios, 'delete').and.returnValue(Promise.reject(new Error('API Error')));

      await service.deleteStaffByLicenseNumber('12345').catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.delete).toHaveBeenCalledWith('http://localhost:5265/api/Staff/12345');
    });
  });

  describe('updateStaff', () => {
    it('should update a staff member', async () => {
      const updatedStaff: Staff = {
        licenseNumber: '12345',
        fullName: 'John Doe Updated',
        specialization: 'Cardiology',
        email: 'john.doe@example.com',
        phone: '123-456-7890',
        availabilitySlots: [{ startTime: new Date(), endTime: new Date() }],
      };

      spyOn(axios, 'put').and.returnValue(Promise.resolve({ data: updatedStaff }));

      const result = await service.updateStaff(updatedStaff);
      expect(result).toEqual(updatedStaff);
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/Staff/update/12345', updatedStaff);
    });

    it('should throw an error when API call fails', async () => {
      const updatedStaff: Staff = {
        licenseNumber: '12345',
        fullName: 'John Doe Updated',
        specialization: 'Cardiology',
        email: 'john.doe@example.com',
        phone: '123-456-7890',
        availabilitySlots: [{ startTime: new Date(), endTime: new Date() }],
      };

      spyOn(axios, 'put').and.returnValue(Promise.reject(new Error('API Error')));

      await service.updateStaff(updatedStaff).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.put).toHaveBeenCalledWith('http://localhost:5265/api/Staff/update/12345', updatedStaff);
    });
  });
});
