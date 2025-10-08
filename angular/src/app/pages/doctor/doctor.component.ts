import { Component } from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-doctor',
  standalone: true,
  imports: [],
  templateUrl: './doctor.component.html',
  styleUrl: './doctor.component.css'
})
export class DoctorComponent {

  constructor(private router: Router) {

  }

  redirectSearchOperationType() {
    this.router.navigate(['doctor/searchOperation']);
  }

  redirectAddOperationType() {
    this.router.navigate(['doctor/registerOperation']);
  }

  redirectAssignAllergy(){
    this.router.navigate(['doctor/searchAllergy']);
  }

  redirectAssignConditions() {
    this.router.navigate(['doctor/searchMedicalCondition']);
  }

  redirectMedicalRecords() {
    this.router.navigate(['doctor/medicalRecords']);
  }

  redirectTo3DModule() {
    window.open('http://localhost:4400', '_blank');
  }

  redirectCreateAppointment() {
    this.router.navigate(['doctor/addAppointment']);
  }



  /*redirectUpdateOperation() {
    this.router.navigate(['doctor/updateOperation']);
  }*/

}
