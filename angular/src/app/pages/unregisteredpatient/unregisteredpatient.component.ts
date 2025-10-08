import { Component } from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-unregisteredpatient',
  standalone: true,
  imports: [],
  templateUrl: './unregisteredpatient.component.html',
  styleUrl: './unregisteredpatient.component.css'
})
export class UnregisteredpatientComponent {

  constructor(private router: Router) {

  }

  redirectCreateUserProfile() {
    this.router.navigate(['unregisteredpatient/createUserProfile']);
  }
}
