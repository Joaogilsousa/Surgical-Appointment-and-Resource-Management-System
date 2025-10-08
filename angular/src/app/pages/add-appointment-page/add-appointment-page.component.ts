import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppointmentService } from '../../services/appointment.service';
import { OperationService } from '../../services/operation.service';
import { Appointment } from '../../model/Appointment';
import {RoomService} from '../../services/room.service';
import {OperationTypeService} from '../../services/operation-type.service';
import {RequiredStaff} from '../../model/OperationType';
import {Slot, Staff} from '../../model/Staff';
import {Room} from '../../model/Room';

@Component({
  selector: 'app-add-appointment-page',
  templateUrl: './add-appointment-page.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule] ,// Incluindo módulos necessários

  styleUrls: ['./add-appointment-page.component.css']
})
export class AddAppointmentPageComponent implements OnInit {
  appointmentForm: FormGroup;
  patients: any[] = [];
  operations: any[] = ['', Validators.required];
  rooms: any[] = ['', Validators.required];
  staffOptions: any[] = [];
  selectedStaff: string[] = [];
  availableSlots: Slot[] = []; // Define the availableSlots property
  successMessage: string | null = null;
  errorMessage: string | null = null;
  requiredStaffSpecializations: RequiredStaff[] = [];
  estimatedDuration: string = '';

  constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentService,
    private operationService: OperationService,
    private roomService: RoomService,
    private operationTypeService: OperationTypeService
  ) {
    this.appointmentForm = this.fb.group({
      operationID :['', Validators.required],
      dateTime: ['', Validators.required],
      roomID: ['', Validators.required],
      operatingTeam: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.successMessage = null;
      this.errorMessage = null;
    }, 3000); // Mensagem some após 3 segundos

    this.loadRooms();
    this.loadOperations().then(r => console.log('Operations fetched'));;
  }


  async getAvailableSlots() {
    const roomID = this.appointmentForm.get('roomID')?.value;
    const operationID = this.appointmentForm.get('operationID')?.value;

    if (!roomID || !operationID) {
      this.errorMessage = 'Please select both room and operation.';
      return;
    }

    try {
      const room = await this.roomService.getRoomById(roomID);
      const operation = await this.operationService.getOperationById(operationID);
      const operationType = await this.operationTypeService.getOperationTypeById(operation.operationTypeId);
      const estimatedDuration = operationType.estimatedDuration;

      // Use the selected staff
      const staffList = this.staffOptions.filter(staff => this.selectedStaff.includes(staff.email));

      this.availableSlots = this.calculateAvailableSlots(room, staffList, estimatedDuration);
    } catch (e) {
      console.error('Error fetching available slots:', e);
    }
  }





  calculateAvailableSlots(room: Room, staffList: Staff[], estimatedDuration: string): Slot[] {
    const unavailableSlots = (room.eventSlots || []).concat(room.maintenanceSlots || []);
    console.log('Unavailable slots:', unavailableSlots);
    const duration = this.parseDuration(estimatedDuration);

    if (staffList.length === 0) {
      return [];
    }

    // Inicialize com os availability slots do primeiro staff
    let intersectedSlots = staffList[0].availabilitySlots.map(slot => ({ ...slot }));

    // Para cada staff adicional, faça a interseção dos slots disponíveis
    for (let i = 1; i < staffList.length; i++) {
      const currentStaffSlots = staffList[i].availabilitySlots;
      intersectedSlots = this.getSlotsIntersection(intersectedSlots, currentStaffSlots);
    }
    console.log('Intersected slots:', intersectedSlots);

    // Filtre os slots que não interceptam com os unavailable slots (event/maintenance)
    return intersectedSlots.filter(slot => this.isSlotAvailable(slot, unavailableSlots, duration));
  }

// Verifica se o slot está disponível (não intercepta com slots indisponíveis e tem a duração necessária)
  isSlotAvailable(slot: Slot, unavailableSlots: Slot[], duration: number): boolean {
    const slotDuration = new Date(slot.endTime).getTime() - new Date(slot.startTime).getTime();
    console.log('Slot duration:', slotDuration);
    console.log('Required duration:', duration);
    if (slotDuration < duration) return false;

    for (const unavailableSlot of unavailableSlots) {
      const unavailableStart = new Date(unavailableSlot.startTime);
      const unavailableEnd = new Date(unavailableSlot.endTime);

      if (!(new Date(slot.endTime) <= unavailableStart || new Date(slot.startTime) >= unavailableEnd)) {
        console.log('Unavailable slot:', unavailableSlot);
        console.log('Intersected slot:', slot);
        return false;
      }
    }

    return true;
  }

// Calcula a interseção de dois arrays de slots
  getSlotsIntersection(slotsA: Slot[], slotsB: Slot[]): Slot[] {
    const intersectedSlots: Slot[] = [];

    for (const slotA of slotsA) {
      for (const slotB of slotsB) {
        const start = new Date(Math.max(new Date(slotA.startTime).getTime(), new Date(slotB.startTime).getTime()));
        const end = new Date(Math.min(new Date(slotA.endTime).getTime(), new Date(slotB.endTime).getTime()));

        if (start < end) {
          intersectedSlots.push({ startTime: start, endTime: end });
        }
      }
    }

    return intersectedSlots;
  }




  displayAvailableSlots(slots: Slot[]) {
    // Implement the logic to display the available slots in the HTML
    console.log('Available Slots:', slots);
  }

  async loadOperations() {
    try {
      this.operations= await this.operationService.getAll();
    } catch (e) {
      console.error('Error loading operation types:', e);
    }
  }
  async loadPatients() {
    try {
      this.patients = await this.operationService.getPatients();
    } catch (e) {
      console.error('Error loading patients:', e);
    }
  }

  async loadRooms() {
    try {
      this.rooms = await this.roomService.getAllRooms();
      console.log('Loaded rooms:', this.rooms); // Log para inspecionar os dados
    } catch (e) {
      console.error('Error loading rooms:', e);
    }
  }


  async onRoomSelected(event: any) {
    const roomID = event.target.value;
    this.appointmentForm.get('roomID')?.setValue(roomID);
    console.log('Selected Room ID:', roomID);
    await this.getAvailableSlots();
  }

  async onOperationSelected(event: any) {
    const operationID = event.target.value;
    console.log('Selected Operation ID:', operationID); // Log the selected operation ID
    try {
      const operation = await this.operationService.getOperationById(operationID);
      console.log('Operation ', operation);
      const operationType = await this.operationTypeService.getOperationTypeById(operation.operationTypeId);
      this.estimatedDuration = operationType.estimatedDuration; // Set the estimated duration
      this.requiredStaffSpecializations = operationType.requiredStaff;
      console.log('Required staff:', this.requiredStaffSpecializations);
      this.staffOptions = await this.appointmentService.getStaffForOperation(operationID);
      console.log('Staff options:', this.staffOptions);
    } catch (e: any) { // Explicitly type the error as 'any'
      console.error('Error fetching staff:', e.response?.data || e.message);
    }
  }

  onStaffSelected(event: any) {
    const staffEmail = event.target.value;
    if (event.target.checked) {
      this.selectedStaff.push(staffEmail);
    } else {
      this.selectedStaff = this.selectedStaff.filter(email => email !== staffEmail);
    }
    this.appointmentForm.get('operatingTeam')?.setValue(this.selectedStaff.join(', '));
    this.appointmentForm.get('operatingTeam')?.updateValueAndValidity(); // Adicionado
    this.getAvailableSlots();

  }

  async validateAppointmentTime(): Promise<boolean> {
    const startTime = new Date(this.appointmentForm.get('dateTime')?.value);
    const operationID = this.appointmentForm.get('operationID')?.value;
    const operation =  await this.operationService.getOperationById(operationID);
    const operationType =  await this.operationTypeService.getOperationTypeById(operation.operationTypeId);
    const estimatedDuration = operationType.estimatedDuration;
    if (!estimatedDuration) {
      this.errorMessage = 'Estimated duration is not set for the selected operation.';
      return false;
    }
    const duration = this.parseDuration(estimatedDuration);
    const endTime = new Date(startTime.getTime() + duration);
    console.log('endTime:', endTime);

    for (let i = 0; i < this.staffOptions.length; i++) {
      const staff = this.staffOptions[i];
      if (this.selectedStaff.includes(staff.email)) {
        let isValid = true;
        for (let j = 0; j < staff.availabilitySlots.length; j++) {
          const slot = staff.availabilitySlots[j];
          if (startTime < new Date(slot.startTime) || endTime > new Date(slot.endTime)) {
            isValid = false;
            break;
          }
        }
        if (!isValid) {
          this.errorMessage = 'Selected time is not within the availability of the selected staff.';
          return false;
        }
      }
    }
    return true;
  }

  validateOperatingTeam(): boolean {
    const requiredRolesCount: { [specialization: string]: number } = {};
    for (const role of this.requiredStaffSpecializations) {
      requiredRolesCount[role.staffSpecialization] = (requiredRolesCount[role.staffSpecialization] || 0) + 1;
    }

    const selectedRolesCount: { [specialization: string]: number } = {};
    for (const staffEmail of this.selectedStaff) {
      const staff = this.staffOptions.find(s => s.email === staffEmail);
      if (staff) {
        const specialization = staff.specialization;
        selectedRolesCount[specialization] = (selectedRolesCount[specialization] || 0) + 1;
      }
    }

    for (const specialization in requiredRolesCount) {
      if (requiredRolesCount[specialization] !== selectedRolesCount[specialization]) {
        return false;
      }
    }

    return true;
  }


  parseDuration(duration: string): number {
    const [hours, minutes, seconds] = duration.split(':').map(Number);
    return (hours * 3600 + minutes * 60 + seconds) * 1000;
  }

  get isStaffInvalid() {
    return this.staffOptions.length > 0 && this.selectedStaff.length === 0;
  }
  async registerAppointment() {
    if (this.appointmentForm.invalid) {
      this.errorMessage = 'Please fill out all required fields correctly.';
      return;
    }
    const isValid = await this.validateAppointmentTime();
    if (!isValid) {
      return;
    }

    if (!this.validateOperatingTeam()) {
      this.errorMessage = 'Selected staff does not match the required staff for the operation.';
      return;
    }
    const appointment: Appointment = this.appointmentForm.value;

    if (typeof appointment.operatingTeam === 'string') {
      appointment.operatingTeam = (appointment.operatingTeam as string).split(',').map((email: string) => email.trim());
    }
    try {
      await this.appointmentService.createAppointment(appointment);
      this.successMessage = 'Appointment registered successfully!';
      this.errorMessage = null;
      this.appointmentForm.reset(); // Reset the form if needed
    } catch (e) {
      this.errorMessage = 'Failed to register appointment. Please try again.';
      this.successMessage = null;
      console.error('Failed to create appointment:', e);
    }
  }


}
