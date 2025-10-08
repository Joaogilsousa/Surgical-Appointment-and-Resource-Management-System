import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchOperationTypePageComponent } from './search-operation-type-page.component';

describe('SearchOperationTypePageComponent', () => {
  let component: SearchOperationTypePageComponent;
  let fixture: ComponentFixture<SearchOperationTypePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchOperationTypePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchOperationTypePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
