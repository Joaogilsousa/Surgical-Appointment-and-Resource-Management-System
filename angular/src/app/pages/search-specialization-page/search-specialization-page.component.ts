import {Component, OnInit} from '@angular/core';
import {SpecializationService} from '../../services/specialization.service';
import {CommonModule, NgClass} from '@angular/common';
import {Specialization} from '../../model/Specialization';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-search-specialization-page',
  standalone: true,
  imports: [
    CommonModule,
    NgClass,
    FormsModule,
    ReactiveFormsModule,

  ],
  templateUrl: './search-specialization-page.component.html',
  styleUrl: './search-specialization-page.component.css'
})
export class SearchSpecializationPageComponent implements OnInit {
  specializations: Specialization[] = [];
  isFetching: boolean = false;
  searchTextControl: FormControl = new FormControl;
  selectedSpecialization: Specialization | null = null;
  isEditing: boolean = false;
  editForm: FormGroup;


  constructor(private specializationService: SpecializationService, private fb: FormBuilder) {
    this.editForm = this.fb.group({
      specializationName: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.fetch();
  }


  fetch(query?: string) {
    this.isFetching = true;
    this.specializationService.getAll()
      .then(r => {
        this.specializations = r.filter(type => this.matchSearch(type, query));
      })
      .catch((e: Error) => {
        console.error(e);
        alert('Error fetching data');
      })
      .finally(() => (this.isFetching = false));
  }


  search() {
    const searchText = this.searchTextControl.value;
    this.fetch(searchText);
  }

  private matchSearch(type: Specialization, query: string | undefined) {
    if (!query) return true;
    return type.specializationName.toLowerCase().includes(query.toLowerCase());
  }



  editSelectedSpecialization() {
    if (this.selectedSpecialization) {
      this.isEditing = true;
    }
  }

  selectSpecialization(specialization: Specialization) {
    this.selectedSpecialization = specialization;
    // Set other form values
    this.editForm.patchValue({
      specializationName: specialization.specializationName,
    });
  }

  saveEdit() {
    if (this.editForm.valid && this.selectedSpecialization) {
      const updatedSpecialization = { ...this.selectedSpecialization, ...this.editForm.value };
      this.specializationService.update(updatedSpecialization, this.selectedSpecialization.specializationId)
        .then(() => {
          this.isEditing = false;
          this.selectedSpecialization = null;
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
    this.selectedSpecialization = null;
    this.editForm.reset();
    this.fetch();
  }

  async removeSelectedSpecialization() {
    if (this.selectedSpecialization) {
      try {
        await this.specializationService.deleteSpecialization(this.selectedSpecialization.specializationId!);
          alert('Specialization deleted successfully!');
          this.selectedSpecialization = null;
          this.fetch();
      } catch (e) {
        console.error('Failed to delete Specialization:', e);
        alert('Failed to delete Specialization.');
      }
    }
  }


}
