import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { UnregisteredpatientComponent } from './unregisteredpatient.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('UnregisteredPatientComponent', () => {
  let component: UnregisteredpatientComponent;
  let fixture: ComponentFixture<UnregisteredpatientComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnregisteredpatientComponent, RouterTestingModule]
    })
      .compileComponents();

    fixture = TestBed.createComponent(UnregisteredpatientComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to create user profile on redirectCreateUserProfile', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.redirectCreateUserProfile();
    expect(navigateSpy).toHaveBeenCalledWith(['unregisteredpatient/createUserProfile']);
  });
});
