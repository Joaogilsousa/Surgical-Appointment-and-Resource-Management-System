import { Component } from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {

  constructor(private router: Router) {

  }

  redirectSearchOperationType() {
    this.router.navigate(['admin/searchOperationType']);
  }

  redirectAddPatient() {
    this.router.navigate(['admin/addPatient']);
  }

  redirectAddOperationType() {
    this.router.navigate(['admin/addOperationType']);
  }

  redirectAddStaff(){
    this.router.navigate(['admin/addStaff']);
  }
  redirectSearchStaff(){
    this.router.navigate(['admin/searchStaff']);
  }

  redirectSearchPatients() {
    this.router.navigate(['admin/searchPatient']);
  }

  redirectAddAllergy() {
    this.router.navigate(['admin/addAllergy']);
  }

  redirectSearchAllergies() {
    this.router.navigate(['admin/searchAllergy']);
  }

  redirectAddCondition() {
    this.router.navigate(['admin/addMedicalCondition']);
  }

  redirectSearchConditions() {
    this.router.navigate(['admin/searchMedicalCondition']);
  }

  redirectAddSpecialization() {
    this.router.navigate(['admin/addSpecialization']);
  }

  redirectSearchSpecializations() {
    this.router.navigate(['admin/searchSpecialization']);
  }

  redirectAddRoomType() {
    this.router.navigate(['admin/addRoomType']);
  }
}
