import { Component, EventEmitter, inject, Input, OnChanges, Output } from '@angular/core';
import { ISection, ITermsAndConditions } from '../../../core/models/terms-conditions.model';
import { TermsService } from '../../../core/services/terms-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-edit-term',
  imports: [FormsModule],
  templateUrl: './add-edit-term.html',
  styleUrl: './add-edit-term.css',
})
export class AddEditTerm implements OnChanges {
  private _termsService = inject(TermsService);

  @Input() terms: ITermsAndConditions | null = null;

  @Output() saved = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  isEditMode = false;
  saving = false;

  form: ITermsAndConditions = {
    _id: '',
    title: '',
    version: '1.0',
    sections: [],
    isActive: false,
  };

  ngOnChanges(): void {
    this.isEditMode = !!this.terms;

    this.form = this.terms
      ? {
          ...this.terms,
          sections: this.terms.sections.map((section) => ({ ...section })),
        }
      : this.form;
  }

  addSection(): void {
    this.form.sections.push({
      _id: '',
      heading: '',
      content: '',
      order: this.form.sections.length + 1,
    });
  }

  removeSection(index: number): void {
    this.form.sections.splice(index, 1);

    this.form.sections.forEach((section, i) => {
      section.order = i + 1;
    });
  }

  moveSection(index: number, direction: number): void {
    const newIndex = index + direction;

    if (newIndex < 0 || newIndex >= this.form.sections.length) return;

    const sections = this.form.sections;

    [sections[index], sections[newIndex]] = [sections[newIndex], sections[index]];

    sections.forEach((section, i) => {
      section.order = i + 1;
    });
  }

  saveTerms(): void {
    if (!this.form.title.trim() || !this.form.version.trim() || this.form.sections.length === 0) {
      return;
    }

    if (this.form.sections.some((section) => !section.heading.trim() || !section.content.trim())) {
      return;
    }

    const termsData = {
      title: this.form.title.trim(),
      version: this.form.version.trim(),
      sections: this.form.sections.map((section, index) => ({
        ...(section._id ? { _id: section._id } : {}),
        heading: section.heading.trim(),
        content: section.content.trim(),
        order: index + 1,
      })),
    };

    this.saving = true;

    const request = this.isEditMode
      ? this._termsService.updateTerm(this.form._id, termsData)
      : this._termsService.addTerm(termsData);

    request.subscribe({
      next: () => {
        this.saving = false;
        this.saved.emit();
      },
      error: (err) => {
        console.log(err);
        this.saving = false;
      },
    });
  }
}
