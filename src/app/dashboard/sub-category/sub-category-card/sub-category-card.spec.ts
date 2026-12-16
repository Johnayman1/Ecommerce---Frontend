import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubCategoryCard } from './sub-category-card';

describe('SubCategoryCard', () => {
  let component: SubCategoryCard;
  let fixture: ComponentFixture<SubCategoryCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubCategoryCard],
    }).compileComponents();

    fixture = TestBed.createComponent(SubCategoryCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
