import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PercentageOfCategoryPins } from './percentage-of-category-pins';

describe('PercentageOfCategoryPins', () => {
  let component: PercentageOfCategoryPins;
  let fixture: ComponentFixture<PercentageOfCategoryPins>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PercentageOfCategoryPins]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PercentageOfCategoryPins);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
