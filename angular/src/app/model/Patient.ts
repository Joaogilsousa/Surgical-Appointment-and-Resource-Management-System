// angular/src/app/model/Patient.ts
export interface Patient {
  fullName: string;
  birthDate: string;
  gender: string;
  medicalRecordNumber: string;
  phone: string;
  email: string;
  medicalConditions: string[];
  emergencyContact: string;
  appointmentHistory: string[];
  isActive: boolean;
}
