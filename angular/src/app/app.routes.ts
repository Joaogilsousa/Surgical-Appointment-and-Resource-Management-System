import {Routes} from '@angular/router';
import {AdminComponent} from './pages/admin/admin.component';
import {HomeComponent} from './pages/home/home.component';
import {
  SearchOperationTypePageComponent
} from './pages/search-operation-type-page/search-operation-type-page.component';
import {DoctorComponent} from './pages/doctor/doctor.component';
import {SearchOperationPageComponent} from './pages/search-operation-page/search-operation-page.component';
import {AddOperationPageComponent} from './pages/add-operation-page/add-operation-page.component';
import {AddPatientPageComponent} from './pages/add-patient-page/add-patient-page.component';
import {UnregisteredpatientComponent} from './pages/unregisteredpatient/unregisteredpatient.component';
import {RegisterUserComponent} from './pages/create-user-profile/create-user-profile';
import {AddOperationTypePageComponent} from './pages/add-operation-type-page/add-operation-type-page.component';
import {AddStaffPageComponent} from './pages/add-staff-page/add-staff-page.component';
import {SearchStaffPageComponent} from './pages/search-staff-page/search-staff-page.component';
import {PatientComponent} from './pages/patient/patient.component';
import {GetPersonalDataPageComponent} from './pages/get-personal-data-page/get-personal-data-page.component';
import {UpdatePatientDataPageComponent} from './pages/update-patient-data-page/update-patient-data-page.component';
import {DeleteMyDataPageComponent} from './pages/delete-my-data-page/delete-my-data-page.component';
import {SearchPatientPageComponent} from './pages/search-patient-page/search-patient-page.component';
import {SearchAllergyPageComponent} from './pages/search-allergy-page/search-allergy-page.component';
import {AddAllergyPageComponent} from './pages/add-allergy-page/add-allergy-page.component';
import {
  AddMedicalConditionPageComponent
} from './pages/add-medical-condition-page/add-medical-condition-page.component';
import {
  SearchMedicalConditionPageComponent
} from './pages/search-medical-condition-page/search-medical-condition-page.component';
import {
  SearchAllergyDoctorPageComponent
} from './pages/search-allergy-doctor-page/search-allergy-doctor-page.component';
import {
  SearchMedicalConditionDoctorPageComponent
} from './pages/search-medical-condition-doctor-page/search-medical-condition-doctor-page.component';
import {MedicalRecordsPageComponent} from './pages/medical-records-page/medical-records-page.component';
import {GetMedicalRecordPageComponent} from './pages/get-medical-record-page/get-medical-record-page.component';
import {PrivacyPolicyComponent} from './pages/privacy-policy/privacy-policy.component';
import {AddAppointmentPageComponent} from './pages/add-appointment-page/add-appointment-page.component';
import {AddSpecializationPageComponent} from './pages/add-specialization-page/add-specialization-page.component';
import {
  SearchSpecializationPageComponent
} from './pages/search-specialization-page/search-specialization-page.component';
import {AddRoomTypePageComponent} from './pages/add-room-type-page/add-room-type-page.component';

export const routes: Routes = [
  {
    path: '',
    title: 'Home Page',
    component: HomeComponent,
  },
  {
    path: 'doctor',
    title: 'Doctor Page',
    component: DoctorComponent,
  },
  {
    path: 'doctor/searchOperation',
    title: 'Operations',
    component: SearchOperationPageComponent
  },
  {
    path: 'doctor/registerOperation',
    title: 'Register Operation',
    component: AddOperationPageComponent
  },

  {
    path: 'doctor/searchAllergy',
    title: 'Search Allergy',
    component: SearchAllergyDoctorPageComponent
  },

  {
    path: 'doctor/searchMedicalCondition',
    title: 'Search Medical Condition',
    component: SearchMedicalConditionDoctorPageComponent
  },

  {
    path: 'doctor/medicalRecords',
    title: 'Medical Records',
    component: MedicalRecordsPageComponent
  },

  {
    path: 'admin',
    title: 'Admin Page',
    component: AdminComponent,
  },
  {
    path: 'admin/searchOperationType',
    title: 'Search Operation Type',
    component: SearchOperationTypePageComponent,
  },
  {
    path: 'admin/addPatient',
    title: 'Add Patient',
    component: AddPatientPageComponent,
  },

  {
    path: 'unregisteredpatient',
    title: 'Unregistered Patient Page',
    component: UnregisteredpatientComponent,
  },

  {
    path: 'unregisteredpatient/createUserProfile',
    title: 'Create User Profile',
    component: RegisterUserComponent,
  },

  {
    path: 'admin/addStaff',
    title: 'Register Staff Member Page',
    component: AddStaffPageComponent,
  },
  {
    path: 'admin/searchStaff',
    title: 'Search Staff Member Page',
    component: SearchStaffPageComponent,
  }, {

    path: 'admin/addOperationType',
    title: 'Add Operation Type',
    component: AddOperationTypePageComponent,
  },

  {
    path: 'patient',
    title: 'Patient Page',
    component: PatientComponent
  },

  {
    path: 'patient/get-personal-data',
    title: 'Get Personal Data',
    component: GetPersonalDataPageComponent
  },
  {
    path: 'patient/updatePatient',
    title: 'Update Personal Data',
    component: UpdatePatientDataPageComponent
  },

  {
    path: 'patient/delete-my-data',
    title: 'Delete My Data',
    component: DeleteMyDataPageComponent
  },

  {
    path:'patient/get-medical-record',
    title: 'Get Medical Record',
    component: GetMedicalRecordPageComponent
  },

  {
    path: 'admin/searchPatient',
    title: 'Search Patient',
    component: SearchPatientPageComponent
  },

  {
    path: 'admin/addAllergy',
    title: 'Add Allergy',
    component: AddAllergyPageComponent
  },

  {
    path: 'admin/searchAllergy',
    title: 'Search Allergy',
    component: SearchAllergyPageComponent
  },

  {
    path: 'admin/addMedicalCondition',
    title: 'Add Medical Condition',
    component: AddMedicalConditionPageComponent
  },

  {
  path: 'doctor/addAppointment',
    title: 'Add Appointment',
    component: AddAppointmentPageComponent
},

  {
    path: 'admin/searchMedicalCondition',
    title: 'Search Medical Condition',
    component: SearchMedicalConditionPageComponent
  },

  {
    path: 'privacy-policy',
    title: 'Privacy Policy',
    component: PrivacyPolicyComponent
  },

  {
    path: 'admin/addSpecialization',
    title: 'Add Specialization',
    component: AddSpecializationPageComponent
  },

  {
    path: 'admin/searchSpecialization',
    title: 'Search Specialization',
    component: SearchSpecializationPageComponent
  },

  {
    path: 'admin/addRoomType',
    title: 'Add Room Type',
    component: AddRoomTypePageComponent
  }
];
