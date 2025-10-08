import {Component, OnInit} from '@angular/core';
import {OperationTypeService} from '../../services/operation-type.service';
import {CommonModule, NgClass} from '@angular/common';
import {OperationType} from '../../model/OperationType';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {SpecializationService} from '../../services/specialization.service';
import {Specialization} from '../../model/Specialization';

@Component({
  selector: 'app-search-operation-type-page',
  standalone: true,
  imports: [
    CommonModule,
    NgClass,
    FormsModule,
    ReactiveFormsModule,

  ],
  templateUrl: './search-operation-type-page.component.html',
  styleUrl: './search-operation-type-page.component.css'
})
export class SearchOperationTypePageComponent implements OnInit {
  operationTypes: OperationType[] = [];
  isFetching: boolean = false;
  searchTextControl: FormControl = new FormControl;
  selectedOperationType: OperationType | null = null;
  isEditing: boolean = false;
  editForm: FormGroup;
  specializations: string[] = [''];


  constructor(private operationTypeService: OperationTypeService, private fb: FormBuilder, private specializationsService: SpecializationService) {
    this.editForm = this.fb.group({
      operationName: ['', Validators.required],
      requiredStaff: this.fb.array([], Validators.required),  // FormArray for staff members
      estimatedDuration: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.specializationsService.getAll().then((data: Specialization[]) => {
      this.specializations = data.map(s => s.specializationName);
    });
    this.fetch();
  }

  get requiredStaff(): FormArray {
    return this.editForm.get('requiredStaff') as FormArray;
  }

  private createStaffFormGroup(staff: { staffRole: string, staffSpecialization: string }) {
    return this.fb.group({
      staffRole: [staff.staffRole, Validators.required],
      staffSpecialization: [staff.staffSpecialization, Validators.required]
    });
  }

  fetch(query?: string) {
    this.isFetching = true;
    this.operationTypeService.getAll()
      .then(r => {
        this.operationTypes = r.filter(type => this.matchSearch(type, query) && type.isActive);
      })
      .catch((e: Error) => {
        console.error(e);
        alert('Error fetching data');
      })
      .finally(() => (this.isFetching = false));
  }

  getBadgeType(staffRole: string) {
    switch (staffRole) {
      case 'DOCTOR':
        return 'badge-primary text-primary-content';
      case 'NURSE':
        return 'badge-secondary text-secondary-content';
      default:
        return 'badge-neutral text-neutral-content';
    }
  }

  search() {
    const searchText = this.searchTextControl.value;
    this.fetch(searchText);
  }

  private matchSearch(type: OperationType, query: string | undefined) {
    if (!query) return true;
    return type.operationName.toLowerCase().includes(query.toLowerCase());
  }



  editSelectedOperationType() {
    if (this.selectedOperationType) {
      this.isEditing = true;
    }
  }

  get requiredStaffControls() {
    return (this.editForm.get('requiredStaff') as FormArray).controls;
  }

  addStaffMember() {
    const requiredStaff = this.editForm.get('requiredStaff') as FormArray;
    requiredStaff.push(this.fb.group({
      staffRole: ['', Validators.required],
      staffSpecialization: ['', Validators.required]
    }));
  }

  removeStaffMember(index: number) {
    const requiredStaff = this.editForm.get('requiredStaff') as FormArray;
    if (requiredStaff.length > 1) {
      requiredStaff.removeAt(index);
    }
  }

  selectOperationType(operationType: OperationType) {
    this.selectedOperationType = operationType;

    // Reset and populate the FormArray with selected operationType's staff
    const requiredStaffArray = this.editForm.get('requiredStaff') as FormArray;
    requiredStaffArray.clear();
    operationType.requiredStaff.forEach(staff => {
      requiredStaffArray.push(this.fb.group({
        staffRole: [staff.staffRole, Validators.required],
        staffSpecialization: [staff.staffSpecialization, Validators.required]
      }));
    });

    // Set other form values
    this.editForm.patchValue({
      operationName: operationType.operationName,
      estimatedDuration: operationType.estimatedDuration
    });
  }

  saveEdit() {
    if (this.editForm.valid && this.selectedOperationType) {
      const updatedOperationType = { ...this.selectedOperationType, ...this.editForm.value };
      this.operationTypeService.update(updatedOperationType, this.selectedOperationType.operationTypeId!)
        .then(() => {
          this.isEditing = false;
          this.selectedOperationType = null;
          this.fetch();
        })
        .catch(e => {
          console.error('Failed to save changes:', e);
          alert('Failed to save changes');
        });
    }
  }

  cancelEdit() {
    this.isEditing = false;
    this.selectedOperationType = null;
    this.editForm.reset();
    this.fetch();
  }

  async removeSelectedOperationType() {
    if (this.selectedOperationType) {
      try {
        await this.operationTypeService.deactivateOperationType(this.selectedOperationType.operationTypeId!);
        alert('Operation Type deactivated successfully!');
        this.selectedOperationType = null;
        this.fetch();
      } catch (e) {
        console.error('Failed to deactivate operation type:', e);
        alert('Failed to deactivate Operation Type.');
      }
    }
  }


}
