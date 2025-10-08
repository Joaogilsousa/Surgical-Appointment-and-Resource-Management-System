import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-delete-my-data-page',
  standalone: true,
  templateUrl: './delete-my-data-page.component.html',
  imports: [
    CommonModule
  ],
  styleUrls: ['./delete-my-data-page.component.css']
})
export class DeleteMyDataPageComponent implements OnInit {
  deletionSuccess: boolean | null = null;

  constructor(private patientService: PatientService) { }

  ngOnInit(): void { }

  confirmDelete(): void {
    if (confirm('Are you sure you want to delete your data?')) {
      this.deleteMyData();
    }
  }

  deleteMyData(): void {
    this.patientService.deleteMyData()
      .then(() => {
        this.deletionSuccess = true;
      })
      .catch((error) => {
        console.error('Deletion failed:', error);
        this.deletionSuccess = false;
      });
  }
}
