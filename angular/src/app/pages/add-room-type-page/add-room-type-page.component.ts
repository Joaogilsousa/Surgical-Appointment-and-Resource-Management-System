import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, FormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { SpecializationService } from '../../services/specialization.service';
import { Specialization } from '../../model/Specialization';
import { CommonModule } from '@angular/common';
import { provideNgxMask } from 'ngx-mask';
import {RoomService} from '../../services/room.service';

@Component({
  selector: 'app-add-operation-type-page',
  standalone: true,
  templateUrl: './add-room-type-page.component.html',
  styleUrls: ['./add-room-type-page.component.css'],
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  providers: [provideNgxMask()]
})
export class AddRoomTypePageComponent implements OnInit {
  roomTypesForm!: FormGroup;
  roomTypes: string[] = [];

  constructor(private fb: FormBuilder, private roomService: RoomService) {
    this.roomTypesForm = this.fb.group({
      specializationName: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadRoomTypes();
  }

  async createRoomType(): Promise<void> {
      const formValues = this.roomTypesForm.value;

      const newRoomType: string = formValues.specializationName;

      console.log('Creating Room Type:', newRoomType);

      this.roomTypes.push(newRoomType);

  }


  async loadRoomTypes(): Promise<void> {
      const rooms = await this.roomService.getAllRooms();
      const roomTypesSet = new Set<string>();

      rooms.forEach(room => {
        if (room.type) {
          roomTypesSet.add(room.type);
        }
      });

      this.roomTypes = Array.from(roomTypesSet);
  }
}
