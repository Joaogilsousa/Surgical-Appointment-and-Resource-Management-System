import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchStaffPageComponent } from './search-staff-page.component';

describe('SearchStaffPageComponent', () => {
  let component: SearchStaffPageComponent;
  let fixture: ComponentFixture<SearchStaffPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchStaffPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchStaffPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
