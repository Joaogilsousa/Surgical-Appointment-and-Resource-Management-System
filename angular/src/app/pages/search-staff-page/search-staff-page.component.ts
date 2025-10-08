import { Component, OnInit } from '@angular/core';
import { StaffService } from '../../services/staff.service';
import { CommonModule } from '@angular/common'; // Para *ngIf e *ngFor
import { Staff } from '../../model/Staff';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { FormGroup, FormBuilder } from '@angular/forms';
import {Specialization} from '../../model/Specialization';
import {SpecializationService} from '../../services/specialization.service';

@Component({
  selector: 'app-search-staff-page',
  standalone: true,
  imports: [
    CommonModule, // Importa CommonModule para *ngIf e *ngFor
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './search-staff-page.component.html',
  styleUrls: ['./search-staff-page.component.css']
})
export class SearchStaffPageComponent implements OnInit {
  staffMembers: Staff[] = [];
  isFetching: boolean = false;
  searchTextControl: FormControl = new FormControl();
  selectedStaffMember: Staff | null = null;
  editForm: FormGroup;
  specializations: string[] = [''];


  constructor(private staffService: StaffService, private fb: FormBuilder, private specializationsService: SpecializationService) {
      // Inicialize o formulário reativo
      this.editForm = this.fb.group({
        specialization: [''],
        email: [''],
        phone: ['']
      });
    }


  ngOnInit(): void {
    this.specializationsService.getAll().then((data: Specialization[]) => {
      this.specializations = data.map(s => s.specializationName);
    });
    this.fetch();
  }

  // Método para buscar membros
  fetch(query?: string) {
    this.isFetching = true;
    this.staffService.getAll()
      .then(staff => {
        this.staffMembers = staff.filter(member => this.matchSearch(member, query));
      })
      .catch((e: Error) => {
        console.error(e);
        alert('Error fetching staff data');
      })
      .finally(() => this.isFetching = false);
  }

  // Método para determinar o tipo de badge com base na especialização
  getBadgeType(specialization: string) {
    switch (specialization) {
      case 'Pediatrics':
        return 'badge-primary text-primary-content';
      case 'Cardiology':
        return 'badge-secondary text-secondary-content';
      case 'Neurology':
        return 'badge-accent text-accent-content';
      default:
        return 'badge-neutral text-neutral-content';
    }
  }

  // Método de busca acionado pelo campo de texto
  search() {
    const searchText = this.searchTextControl.value;
    this.fetch(searchText);
  }

  // Método privado para filtrar os membros com base no texto de busca
  private matchSearch(member: Staff, query: string | undefined) {
    if (!query) return true;
    return member.fullName.toLowerCase().includes(query.toLowerCase()) ||
      member.specialization.toLowerCase().includes(query.toLowerCase());
  }

  // Método para selecionar um membro
  selectStaffMember(member: Staff) {
    this.selectedStaffMember = member;
    // Preenche o formulário com os dados do membro selecionado, exceto o fullName
    this.editForm.patchValue({
      specialization: member.specialization,
      email: member.email,
      phone: member.phone
    });
  }

  // Método de edição de membro (ainda não implementado)
  editSelectedStaffMember() {
    console.log('Edit:', this.selectedStaffMember);
  }

  // Método de remoção de membro (agora usando o phone)
  async removeSelectedStaffMember() {
    try {
      if (this.selectedStaffMember?.licenseNumber) {
        // Remover o membro no backend
        await this.staffService.deleteStaffByLicenseNumber(this.selectedStaffMember.licenseNumber);

        // Limpar a seleção
        this.selectedStaffMember = null;

        // Dar reload na página para refletir as mudanças
        window.location.reload(); // ou location.reload();
      }
    } catch (e) {
      console.error('Failed to remove staff:', e);
      alert('Failed to remove staff');
    }
  }



  // Método para limpar a seleção de um membro
  clearSelection(event: MouseEvent) {
    this.selectedStaffMember = null;
  }

  // Método trackBy, usando phone como identificador único
  trackByStaff(index: number, member: Staff): string {
    return member.phone;
  }

  // Método para formatar data/hora
  formatDate(date: Date): string {
    return new Date(date).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
  }

  async saveEditChanges() {
    if (this.editForm.valid) {
      const updatedStaff = { ...this.selectedStaffMember, ...this.editForm.value };
      try {
        await this.staffService.updateStaff(updatedStaff); // Chama o método de update
        this.selectedStaffMember = null; // Após salvar, limpa a seleção

        // Recarrega a página para refletir as mudanças
        window.location.reload(); // Recarrega a página inteira
      } catch (e) {
        console.error('Failed to save staff changes:', e);
        alert('Failed to save changes');
      }
    }
  }

}

