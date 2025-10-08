import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { debounceTime } from 'rxjs/operators';
import { OperationService } from '../../services/operation.service';
import { OperationDTO } from '../../model/OperationDTO';

@Component({
  selector: 'app-search-operation-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search-operation-page.component.html',
  styleUrls: ['./search-operation-page.component.css']
})
export class SearchOperationPageComponent implements OnInit {
  operations: OperationDTO[] = [];
  isFetching: boolean = false;
  isEditing: boolean = false;
  selectedOperation: OperationDTO | null = null;
  editForm: FormGroup;

  patientNameControl: FormControl = new FormControl('');
  operationTypeControl: FormControl = new FormControl('');
  priorityControl: FormControl = new FormControl('');
  isActiveControl = new FormControl(true);

  constructor(private fb: FormBuilder, private operationService: OperationService) {
    this.editForm = this.fb.group({
      operationId: [{ value: '', disabled: true }],
      patientId: ['', Validators.required],
      doctorId: ['', Validators.required],
      operationTypeId: ['', Validators.required],
      deadline: ['', Validators.required],
      priority: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.patientNameControl.valueChanges.pipe(debounceTime(300)).subscribe(() => this.search());
    this.operationTypeControl.valueChanges.pipe(debounceTime(300)).subscribe(() => this.search());
    this.priorityControl.valueChanges.pipe(debounceTime(300)).subscribe(() => this.search());
    this.isActiveControl.valueChanges.pipe(debounceTime(300)).subscribe(() => this.search());

    this.search();
  }

  async search(): Promise<void> {
    this.isFetching = true;
    const patientName = this.patientNameControl.value;
    const operationType = this.operationTypeControl.value;
    const priority = this.priorityControl.value;
    const isActive = this.isActiveControl.value ?? true;
    try {
      const operations = await this.operationService.searchOperations(patientName, operationType, priority, isActive);
      this.operations = operations;
    } catch (error) {
      console.error('Error fetching operations:', error);
      alert('Error fetching data');
    } finally {
      this.isFetching = false;
    }
  }

  selectOperation(operation: OperationDTO): void {
    this.selectedOperation = operation;
    this.editForm.patchValue(operation);
    this.isEditing = true;
  }

  async removeSelectedOperation(): Promise<void> {
    if (!this.selectedOperation) return;

    try {
      await this.operationService.remove(this.selectedOperation.operationId);
      this.operations = this.operations.filter(op => op !== this.selectedOperation);
      this.selectedOperation = null;
    } catch (error) {
      console.error('Error removing operation:', error);
      alert('Error removing operation');
    }
  }

  async saveEditChanges(){
    if (this.editForm.valid) {
      const updatedOperation = { ...this.selectedOperation, ...this.editForm.value };
      try {
        await this.operationService.updateOperation(updatedOperation);
        this.selectedOperation = null;
        window.location.reload();
      }catch (error) {
        console.error('Error updating operation:', error);
        alert('Error updating operation');
      }
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.selectedOperation = null;
  }
}
