import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ITestimonial } from '../../core/models/testimonial';
import { TestimonialsService } from '../../core/services/testimonials-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials implements OnInit {
  testimonials: ITestimonial[] = [];
  loading = false;

  private _testimonialService = inject(TestimonialsService);
  private cdr = inject(ChangeDetectorRef)

  ngOnInit(): void {
    this.getTestimonials();
  }

  getTestimonials(): void {
    this.loading = true;

    this._testimonialService.getAllTestimonials().subscribe({
      next: (res) => {
        this.testimonials = res.data;
        this.loading = false;
        this.cdr.detectChanges()
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      },
    });
  }

  toggleApproval(id: string): void {
    this._testimonialService.toggleApproval(id).subscribe({
      next: () => {
        this.getTestimonials();
      },
      error: (err) => console.log(err),
    });
  }

  deleteTestimonial(id: string): void {
    this._testimonialService.deleteTestimonial(id).subscribe({
      next: () => {
        this.testimonials = this.testimonials.filter((t) => t._id !== id);
      },
      error: (err) => console.log(err),
    });
  }

  get approvedCount(): number {
    return this.testimonials.filter((t) => t.isApproved).length;
  }

  get pendingCount(): number {
    return this.testimonials.filter((t) => !t.isApproved).length;
  }
}
