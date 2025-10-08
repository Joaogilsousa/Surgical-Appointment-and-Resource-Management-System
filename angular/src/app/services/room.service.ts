import { Injectable } from '@angular/core';
import axios from 'axios';
import { Room } from '../model/Room';

@Injectable({
  providedIn: 'root'
})
export class RoomService {
  private apiUrl = 'http://localhost:5265/api/rooms';

  constructor() {
  }

  async createRoom(room: Room): Promise<Room> {
    try {
      const res = await axios.post(`${this.apiUrl}/create`, room, { withCredentials: true });
      return res.data;
    } catch (e) {
      console.error('Failed to create room:', e);
      throw e;
    }
  }

  async getRoomById(id: number): Promise<Room> {
    try {
      const res = await axios.get(`${this.apiUrl}/${id}`, { withCredentials: true });
      return res.data;
    } catch (e) {
      console.error('Failed to get room by id:', e);
      throw e;
    }
  }

  async getAllRooms(): Promise<Room[]> {
    try {
      const res = await axios.get(this.apiUrl, { withCredentials: true });

      return res.data;
    } catch (e) {
      console.error('Failed to get all rooms:', e);
      throw e;
    }
  }
}
