import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { TermsService } from '../../core/services/terms-service';
import { ITermsAndConditions } from '../../core/models/terms-conditions.model';
import { AddEditTerm } from './add-edit-term/add-edit-term';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-terms-and-conditions',
  imports: [CommonModule, AddEditTerm],
  templateUrl: './terms-and-conditions.html',
  styleUrl: './terms-and-conditions.css',
})
export class TermsAndConditions implements OnInit {
  private _termsService = inject(TermsService);
  private cdr = inject(ChangeDetectorRef);

  terms: ITermsAndConditions | null = null;

  showForm = false;
  loading = false;

  ngOnInit(): void {
    this.getTerms();
  }

  getTerms(): void {
    this.loading = true;

    this._termsService.getAllTerms().subscribe({
      next: (res) => {
        this.terms = res.data ?? null;

        if (this.terms) {
          this.terms.sections.sort((a, b) => a.order - b.order);
        }

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  openEditForm(): void {
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
  }

  onTermsSaved(): void {
    this.closeForm();
    this.getTerms();
  }

  toggleActivation(): void {
    if (!this.terms) return;

    this._termsService.activateTerm(this.terms._id).subscribe({
      next: () => this.getTerms(),
      error: (err) => console.log(err),
    });
  }

  deleteTerms(): void {
    if (!this.terms) return;

    if (!confirm('Are you sure you want to delete these terms?')) {
      return;
    }

    this._termsService.deleteTerm(this.terms._id).subscribe({
      next: () => {
        this.terms = null;
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
