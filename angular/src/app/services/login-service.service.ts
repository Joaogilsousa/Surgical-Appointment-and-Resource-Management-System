import {Injectable} from '@angular/core';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {

  constructor() {
  }

  async login() {
    try {
      const res = await axios.get('https://localhost:7024/Login/login');
      return res.data as { token: string };
    } catch (e) {
      console.error(e);
      throw e;
    }
  }
}
