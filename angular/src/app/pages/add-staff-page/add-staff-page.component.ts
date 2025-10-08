import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importando CommonModule
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SpecializationService } from '../../services/specialization.service';
import {Staff} from '../../model/Staff';
import {StaffService} from '../../services/staff.service';
import {Specialization} from '../../model/Specialization';

@Component({
  selector: 'app-add-staff-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], // Inclua CommonModule
  templateUrl: './add-staff-page.component.html',
  styleUrls: ['./add-staff-page.component.css']
})
export class AddStaffPageComponent {
  staffForm: FormGroup;

  registeredStaff: Staff[] = []; // Armazena membros do staff registrados para referência futura

  specializations: string[] = [];

  constructor(private fb: FormBuilder, private staffService: StaffService, private specializationsService: SpecializationService) {
    this.staffForm = this.fb.group({
      fullName: ['', Validators.required],
      specialization: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
      availabilitySlots: this.fb.array([]),
    });
  }

  ngOnInit(): void {
    this.specializationsService.getAll().then((data: Specialization[]) => {
      this.specializations = data.map(s => s.specializationName);
    });
    console.log(this.staffForm.value);  // Verifique os valores do formulário no console
  }

  // Getter para o FormArray de availabilitySlots
  get availabilitySlots(): FormArray {
    return this.staffForm.get('availabilitySlots') as FormArray;
  }

  // Adiciona um novo slot de disponibilidade
  addAvailabilitySlot(): void {
    const slotForm = this.fb.group({
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
    });
    this.availabilitySlots.push(slotForm);
  }

  // Remove um slot de disponibilidade pelo índice
  removeAvailabilitySlot(index: number): void {
    this.availabilitySlots.removeAt(index);
  }

  // Método para registrar um novo membro do staff
  async registerStaff() {
    if (this.staffForm.valid) {
      const formValues = this.staffForm.value;
      const availabilitySlots = formValues.availabilitySlots.map((slot: any) => ({
        startTime: new Date(slot.startTime),
        endTime: new Date(slot.endTime),
      }));

      const newStaff: Staff = {
        fullName: formValues.fullName,
        specialization: formValues.specialization,
        email: formValues.email,
        phone: formValues.phone,
        availabilitySlots: availabilitySlots
      };

      try {
        await this.staffService.register(newStaff);
        alert('Staff member registered successfully!');
        this.staffForm.reset();
      } catch (error) {
        console.error('Error registering staff:', error);
        alert('Failed to register staff.');
      }
    } else {
      alert('Please fill in all required fields.');
    }
  }


  // Método para remover um membro do staff usando o licenseNumber
  async removeStaff(licenseNumber: string) {
    try {
      await this.staffService.deleteStaffByLicenseNumber(licenseNumber);
      this.registeredStaff = this.registeredStaff.filter(staff => staff.licenseNumber !== licenseNumber); // Atualiza a lista local
      alert('Staff member removed successfully');
    } catch (error) {
      console.error('Error removing staff:', error);
      alert('Failed to remove staff.');
    }
  }
}
