import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IFaq } from '../../core/models/faq.model';
import { FaqService } from '../../core/services/faq-service';
import { AddEditFaq } from './add-edit-faq/add-edit-faq';

@Component({
  selector: 'app-faq',
  imports: [CommonModule, AddEditFaq],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq implements OnInit {
  private _faqService = inject(FaqService);
  private cdr = inject(ChangeDetectorRef);

  faqs: IFaq[] = [];
  selectedFaq: IFaq | null = null;
  showForm = false;
  loading = false;

  ngOnInit(): void {
    this.getAllFaqs();
  }

  getAllFaqs(): void {
    this.loading = true;

    this._faqService.getAllFaqs().subscribe({
      next: (res) => {
        this.faqs = res.data.sort((a, b) => a.order - b.order);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      },
    });
  }

  openAddForm(): void {
    this.selectedFaq = null;
    this.showForm = true;
  }

  openEditForm(faq: IFaq): void {
    this.selectedFaq = faq;
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.selectedFaq = null;
  }

  onFaqSaved(): void {
    this.closeForm();
    this.getAllFaqs();
  }

  deleteFaq(id: string): void {
    if (!confirm('Are you sure you want to delete this FAQ?')) return;

    this._faqService.deleteFaq(id).subscribe({
      next: () => {
        this.faqs = this.faqs.filter((f) => f._id !== id);
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
