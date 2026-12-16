import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { IFaq } from '../../../core/models/faq.model';
import { FaqService } from '../../../core/services/faq-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-edit-faq',
  imports: [FormsModule],
  templateUrl: './add-edit-faq.html',
  styleUrl: './add-edit-faq.css',
})
export class AddEditFaq implements OnChanges {
   private _faqService = inject(FaqService);

  @Input() selectedFaq: IFaq | null = null;
  @Input() nextOrder = 1;
  
  @Output() saved = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  isEditMode = false;
  faq: IFaq = this.emptyFaq();

  emptyFaq(): IFaq {
    return { _id: '', question: '', answer: '', order: 1 };
  }

  ngOnChanges(): void {
    this.isEditMode = !!this.selectedFaq;
    this.faq = this.selectedFaq
      ? { ...this.selectedFaq }
      : { ...this.emptyFaq(), order: this.nextOrder };
  }

  saveFaq(): void {
    if (!this.faq.question.trim() || !this.faq.answer.trim() || this.faq.order < 1) return;

    const data = {
      question: this.faq.question.trim(),
      answer: this.faq.answer.trim(),
      order: Number(this.faq.order),
    };

    const request = this.isEditMode
      ? this._faqService.updateFaq(this.faq._id, data)
      : this._faqService.addFaq(data);

    request.subscribe({
      next: () => this.saved.emit(),
      error: (err) => console.log(err),
    });
  }
}
