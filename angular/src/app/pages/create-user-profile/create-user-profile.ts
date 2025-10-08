import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-register-user',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-user-profile.html',
  styleUrls: ['./create-user-profile.css']
})
export class RegisterUserComponent {
  userForm: FormGroup;
  isFormInvalid = false;

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  async registerUser() {
    if (this.userForm.valid) {
      const formValues = this.userForm.value;

      try {
        await this.userService.register(formValues);
        alert('User registered successfully!');
        this.userForm.reset();
        window.location.href = 'http://localhost:4200/patient';
      } catch (error) {
        console.error('Error registering user:', error);
        alert('Failed to register user.');
      }
    } else {
      this.isFormInvalid = true;
    }
  }
}
