import { TestBed } from '@angular/core/testing';
import axios from 'axios';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('register', () => {
    it('should register a new user', async () => {
      const newUser = { name: 'John Doe', email: 'john.doe@example.com' };
      const mockResponse = { id: '1', ...newUser };

      spyOn(axios, 'post').and.returnValue(Promise.resolve({ data: mockResponse }));

      const result = await service.register(newUser);
      expect(result).toEqual(mockResponse);
      expect(axios.post).toHaveBeenCalledWith('http://localhost:5265/api/users/register/patient', newUser);
    });

    it('should throw an error when API call fails', async () => {
      const newUser = { name: 'John Doe', email: 'john.doe@example.com' };

      spyOn(axios, 'post').and.returnValue(Promise.reject(new Error('API Error')));

      await service.register(newUser).catch((error) => {
        expect(error.message).toBe('API Error');
      });
      expect(axios.post).toHaveBeenCalledWith('http://localhost:5265/api/users/register/patient', newUser);
    });
  });
});
