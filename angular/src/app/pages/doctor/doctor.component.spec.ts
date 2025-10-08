import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { DoctorComponent } from './doctor.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('DoctorComponent', () => {
  let component: DoctorComponent;
  let fixture: ComponentFixture<DoctorComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, DoctorComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DoctorComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to search operation type page', () => {
    spyOn(router, 'navigate');
    component.redirectSearchOperationType();
    expect(router.navigate).toHaveBeenCalledWith(['doctor/searchOperation']);
  });

  it('should navigate to add operation type page', () => {
    spyOn(router, 'navigate');
    component.redirectAddOperationType();
    expect(router.navigate).toHaveBeenCalledWith(['doctor/registerOperation']);
  });

  it('should open 3D module in a new tab', () => {
    spyOn(window, 'open');
    component.redirectTo3DModule();
    expect(window.open).toHaveBeenCalledWith('http://localhost:4300', '_blank');
  });
});
