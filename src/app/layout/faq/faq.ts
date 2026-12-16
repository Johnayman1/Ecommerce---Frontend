import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IFaq } from '../../core/models/faq.model';
import { FaqService } from '../../core/services/faq-service';

@Component({
  selector: 'app-faq',
  imports: [],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq implements OnInit{
  private _faqService = inject(FaqService);
  private _cdr = inject(ChangeDetectorRef);

  activeFaq: number | null = null;
  faqs! : IFaq[]

  ngOnInit(): void {
    this._faqService.getAllFaqs().subscribe({
      next: (res) => {
        this.faqs = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    })
  }

  toggleFaq(index: number): void {
    this.activeFaq = this.activeFaq === index ? null : index;
  }
}
