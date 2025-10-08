import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {PatientService} from '../../services/patient.service';
import {MedicalRecordsServiceService} from '../../services/medical-records-service.service';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [],
  templateUrl: './patient.component.html',
  styleUrl: './patient.component.css'
})
export class PatientComponent {

  constructor(private router: Router) { }

  redirectGetPersonalData() {
    this.router.navigate(['patient/get-personal-data']);
  }

  redirectUpdatePatient() {
    this.router.navigate(['patient/updatePatient']);
  }

  redirectDeleteMyData() {
    this.router.navigate(['patient/delete-my-data']);
  }

  getMedicalRecord() {
    this.router.navigate(['patient/get-medical-record']);
  }

  redirectPrivacyPolicy() {
    this.router.navigate(['privacy-policy']);
  }
}
