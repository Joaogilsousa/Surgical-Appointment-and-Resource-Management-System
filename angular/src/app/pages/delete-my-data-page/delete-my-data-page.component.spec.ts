import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeleteMyDataPageComponent } from './delete-my-data-page.component';
import { PatientService } from '../../services/patient.service';
import { of, throwError } from 'rxjs';

describe('DeleteMyDataPageComponent', () => {
  let component: DeleteMyDataPageComponent;
  let fixture: ComponentFixture<DeleteMyDataPageComponent>;
  let patientServiceSpy: jasmine.SpyObj<PatientService>;

  beforeEach(async () => {
    const patientServiceMock = jasmine.createSpyObj('PatientService', ['deleteMyData']);

    await TestBed.configureTestingModule({
      imports: [DeleteMyDataPageComponent],
      providers: [
        { provide: PatientService, useValue: patientServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DeleteMyDataPageComponent);
    component = fixture.componentInstance;
    patientServiceSpy = TestBed.inject(PatientService) as jasmine.SpyObj<PatientService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should confirm and delete data successfully', async () => {
    spyOn(window, 'confirm').and.returnValue(true);
    patientServiceSpy.deleteMyData.and.returnValue(Promise.resolve());

    await component.confirmDelete();
    expect(patientServiceSpy.deleteMyData).toHaveBeenCalled();
    expect(component.deletionSuccess).toBeTrue();
  });

  it('should not delete data if confirmation is cancelled', async () => {
    spyOn(window, 'confirm').and.returnValue(false);

    await component.confirmDelete();
    expect(patientServiceSpy.deleteMyData).not.toHaveBeenCalled();
    expect(component.deletionSuccess).toBeNull();
  });

  it('should handle error when deletion fails', async () => {
    spyOn(window, 'confirm').and.returnValue(true);
    patientServiceSpy.deleteMyData.and.returnValue(Promise.reject(new Error('Deletion failed')));

    await component.confirmDelete();
    expect(patientServiceSpy.deleteMyData).toHaveBeenCalled();
    expect(component.deletionSuccess).toBeNull();
  });
});
