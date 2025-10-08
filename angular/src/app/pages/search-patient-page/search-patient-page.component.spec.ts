import { ComponentFixture, TestBed } from '@angular/core/testing';
import {SearchPatientPageComponent} from './search-patient-page.component';

describe('SearchPatientPageComponent', () => {
  let component: SearchPatientPageComponent;
  let fixture: ComponentFixture<SearchPatientPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchPatientPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchPatientPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
