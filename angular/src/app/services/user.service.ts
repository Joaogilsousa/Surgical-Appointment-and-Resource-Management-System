import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private apiUrl = 'http://localhost:5265/api/users';

    constructor() {}

    async register(user: {name: string; email: string;}) {
        try {
            const res = await axios.post(`${this.apiUrl}/register/patient`, user);
            return res.data;
        } catch (e) {
            console.error('Failed to register user:', e);
            throw e;
        }
    }
}
