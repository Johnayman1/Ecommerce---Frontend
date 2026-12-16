import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { IProduct } from '../../core/models/product.model';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ITestimonial } from '../../core/models/testimonial';
import { TestimonialsService } from '../../core/services/testimonials-service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private _productService = inject(ProductService);
  private _testimonialService = inject(TestimonialsService);
  private cdr = inject(ChangeDetectorRef);
  newArrivals: IProduct[] = [];
  bestSellers: IProduct[] = [];
  testimonials: ITestimonial[] = [];
  loading = true;

  staticURL = 'http://localhost:3000/files/';

  ngOnInit(): void {
    this.getNewArrivals();
    this.getBestSellers();
    this.getTestimonials();
  }

  getNewArrivals(): void {
    this._productService.getNewArrivals().subscribe({
      next: (res) => {
        this.newArrivals = res.data;
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  getBestSellers(): void {
    this._productService.getBestSellers().subscribe({
      next: (res) => {
        this.bestSellers = res.data;
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }

  getTestimonials(): void {
    this._testimonialService.getApprovedTestimonials().subscribe({
      next: (res) => {
        this.testimonials = res.data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      },
    });
  }
}
