import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditTerm } from './add-edit-term';

describe('AddEditTerm', () => {
  let component: AddEditTerm;
  let fixture: ComponentFixture<AddEditTerm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditTerm],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditTerm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
