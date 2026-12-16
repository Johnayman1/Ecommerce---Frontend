import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { IProduct } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private _productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  newArrivals: IProduct[] = [];
  bestSellers: IProduct[] = [];

  staticURL = 'http://localhost:3000/files/';

  ngOnInit(): void {
    this.getNewArrivals();
    this.getBestSellers();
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
}
