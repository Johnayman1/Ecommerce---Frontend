import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditFaq } from './add-edit-faq';

describe('AddEditFaq', () => {
  let component: AddEditFaq;
  let fixture: ComponentFixture<AddEditFaq>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditFaq],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditFaq);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
