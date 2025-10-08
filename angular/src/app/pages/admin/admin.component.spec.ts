import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AdminComponent } from './admin.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('AdminComponent', () => {
  let component: AdminComponent;
  let fixture: ComponentFixture<AdminComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, AdminComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to add patient page', () => {
    spyOn(router, 'navigate');
    component.redirectAddPatient();
    expect(router.navigate).toHaveBeenCalledWith(['admin/addPatient']);
  });

  it('should navigate to add operation type page', () => {
    spyOn(router, 'navigate');
    component.redirectAddOperationType();
    expect(router.navigate).toHaveBeenCalledWith(['admin/addOperationType']);
  });

  it('should navigate to add staff page', () => {
    spyOn(router, 'navigate');
    component.redirectAddStaff();
    expect(router.navigate).toHaveBeenCalledWith(['admin/addStaff']);
  });

  it('should navigate to search staff page', () => {
    spyOn(router, 'navigate');
    component.redirectSearchStaff();
    expect(router.navigate).toHaveBeenCalledWith(['admin/searchStaff']);
  });

  it('should navigate to search patients page', () => {
    spyOn(router, 'navigate');
    component.redirectSearchPatients();
    expect(router.navigate).toHaveBeenCalledWith(['admin/searchPatient']);
  });

  it('should navigate to search operation type page', () => {
    spyOn(router, 'navigate');
    component.redirectSearchOperationType();
    expect(router.navigate).toHaveBeenCalledWith(['admin/searchOperationType']);
  });
});
