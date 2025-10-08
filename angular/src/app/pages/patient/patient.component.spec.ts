import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { PatientComponent } from './patient.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('PatientComponent', () => {
  let component: PatientComponent;
  let fixture: ComponentFixture<PatientComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, PatientComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(PatientComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to get personal data page', () => {
    spyOn(router, 'navigate');
    component.redirectGetPersonalData();
    expect(router.navigate).toHaveBeenCalledWith(['patient/get-personal-data']);
  });

  it('should navigate to update patient page', () => {
    spyOn(router, 'navigate');
    component.redirectUpdatePatient();
    expect(router.navigate).toHaveBeenCalledWith(['patient/updatePatient']);
  });

  it('should navigate to delete my data page', () => {
    spyOn(router, 'navigate');
    component.redirectDeleteMyData();
    expect(router.navigate).toHaveBeenCalledWith(['patient/delete-my-data']);
  });
});
