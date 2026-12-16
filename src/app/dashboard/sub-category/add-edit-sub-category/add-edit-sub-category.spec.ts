import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditSubCategory } from './add-edit-sub-category';

describe('AddEditSubCategory', () => {
  let component: AddEditSubCategory;
  let fixture: ComponentFixture<AddEditSubCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditSubCategory],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditSubCategory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
