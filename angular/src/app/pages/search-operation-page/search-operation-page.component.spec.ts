import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchOperationPageComponent } from './search-operation-page.component';

describe('SearchOperationPageComponent', () => {
  let component: SearchOperationPageComponent;
  let fixture: ComponentFixture<SearchOperationPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchOperationPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchOperationPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
